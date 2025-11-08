import { useState, useEffect, useCallback } from 'react';
import { Copy, Trash2, Plus } from 'lucide-react';
import { supabase, Resume } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';

type Props = {
  onSelectResume: (resume: Resume) => void;
  currentResumeId: string | null;
};

export default function ResumesManager({ onSelectResume, currentResumeId }: Props) {
  const { user } = useAuth();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const loadResumes = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .order('updated_at', { ascending: false });

    if (!error && data) {
      setResumes(data as Resume[]);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadResumes();
  }, [user, loadResumes]);

  const createNewResume = async () => {
    if (!user || !newTitle.trim()) return;

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: newTitle,
        template: 'modern',
        personal_info: { name: '', email: '', phone: '', location: '', summary: '' },
        education: [],
        experience: [],
        projects: [],
        skills: [],
        achievements: [],
      })
      .select()
      .single();

    if (!error && data) {
      setResumes([data as Resume, ...resumes]);
      onSelectResume(data as Resume);
      setNewTitle('');
      setShowCreate(false);
    }
  };

  const duplicateResume = async (resume: Resume) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        title: `${resume.title} (Copy)`,
        template: resume.template,
        personal_info: resume.personal_info,
        education: resume.education,
        experience: resume.experience,
        projects: resume.projects,
        skills: resume.skills,
        achievements: resume.achievements,
      })
      .select()
      .single();

    if (!error && data) {
      setResumes([data as Resume, ...resumes]);
      onSelectResume(data as Resume);
    }
  };

  const deleteResume = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    const { error } = await supabase.from('resumes').delete().eq('id', id);

    if (!error) {
      setResumes(resumes.filter((r) => r.id !== id));
      if (currentResumeId === id) {
        const nextResume = resumes.find((r) => r.id !== id);
        if (nextResume) onSelectResume(nextResume);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-900">My Resumes</h2>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          New Resume
        </button>
      </div>

      {showCreate && (
        <div className="mb-4 p-4 bg-blue-50 rounded-lg space-y-3">
          <input
            type="text"
            placeholder="Resume title (e.g., Software Engineer)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') createNewResume();
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              onClick={createNewResume}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Create
            </button>
            <button
              onClick={() => {
                setShowCreate(false);
                setNewTitle('');
              }}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="text-center text-gray-500 py-8">Loading resumes...</p>
      ) : resumes.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No resumes yet. Create your first one!</p>
      ) : (
        <div className="space-y-2">
          {resumes.map((resume) => (
            <div
              key={resume.id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                currentResumeId === resume.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onSelectResume(resume)}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{resume.title}</h3>
                  <p className="text-sm text-gray-600">{resume.template} template</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Updated {new Date(resume.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateResume(resume);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition"
                    title="Duplicate"
                  >
                    <Copy size={16} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteResume(resume.id);
                    }}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
