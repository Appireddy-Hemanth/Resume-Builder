import { Plus, Trash2, Star } from 'lucide-react';

type CollegeProject = {
  id: string;
  title: string;
  description: string;
  duration: string;
  teamSize: number;
  technologies: string;
  role: 'lead' | 'contributor' | 'solo';
  outcomes: string[];
  githubLink: string;
  demoLink: string;
  isFeatured: boolean;
};

type Props = {
  data: CollegeProject[];
  onChange: (data: CollegeProject[]) => void;
};

export default function CollegeProjectsForm({ data, onChange }: Props) {
  const addProject = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        title: '',
        description: '',
        duration: '',
        teamSize: 1,
        technologies: '',
        role: 'contributor',
        outcomes: [],
        githubLink: '',
        demoLink: '',
        isFeatured: false,
      },
    ]);
  };

  const updateProject = (id: string, field: keyof CollegeProject, value: any) => {
    onChange(
      data.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    );
  };

  const addOutcome = (projectId: string, outcome: string) => {
    onChange(
      data.map((proj) =>
        proj.id === projectId
          ? { ...proj, outcomes: [...proj.outcomes, outcome] }
          : proj
      )
    );
  };

  const removeOutcome = (projectId: string, index: number) => {
    onChange(
      data.map((proj) =>
        proj.id === projectId
          ? { ...proj, outcomes: proj.outcomes.filter((_, i) => i !== index) }
          : proj
      )
    );
  };

  const removeProject = (id: string) => {
    onChange(data.filter((proj) => proj.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">College Projects</h2>
        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {data.map((proj) => (
        <div key={proj.id} className="p-4 border border-gray-300 rounded-lg space-y-4">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
              <input
                type="text"
                placeholder="Project Title *"
                value={proj.title}
                onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={proj.role}
                onChange={(e) => updateProject(proj.id, 'role', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="solo">Solo Project</option>
                <option value="lead">Team Lead</option>
                <option value="contributor">Team Contributor</option>
              </select>
              <input
                type="number"
                placeholder="Team Size"
                value={proj.teamSize}
                onChange={(e) => updateProject(proj.id, 'teamSize', parseInt(e.target.value))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Duration (e.g., 3 months, Jan-Mar 2024)"
                value={proj.duration}
                onChange={(e) => updateProject(proj.id, 'duration', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateProject(proj.id, 'isFeatured', !proj.isFeatured)}
                className={`p-2 rounded-lg transition ${
                  proj.isFeatured
                    ? 'bg-yellow-100 text-yellow-600'
                    : 'text-gray-400 hover:bg-gray-100'
                }`}
                title="Mark as featured"
              >
                <Star size={18} fill={proj.isFeatured ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={() => removeProject(proj.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <textarea
            placeholder="Project Description *"
            value={proj.description}
            onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Technologies Used (comma separated)"
              value={proj.technologies}
              onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="url"
              placeholder="GitHub Repository Link"
              value={proj.githubLink}
              onChange={(e) => updateProject(proj.id, 'githubLink', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="url"
              placeholder="Live Demo / Website Link"
              value={proj.demoLink}
              onChange={(e) => updateProject(proj.id, 'demoLink', e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Project Outcomes/Impact</label>
            <div className="space-y-2">
              {proj.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <span className="flex-1 text-sm text-gray-700">{outcome}</span>
                  <button
                    onClick={() => removeOutcome(proj.id, idx)}
                    className="text-red-600 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Add an outcome (e.g., 'Improved performance by 40%')"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                  addOutcome(proj.id, e.currentTarget.value.trim());
                  e.currentTarget.value = '';
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      ))}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-8">No college projects added yet. Click "Add Project" to get started.</p>
      )}
    </div>
  );
}
