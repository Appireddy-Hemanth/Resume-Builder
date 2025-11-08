import { Plus, Trash2 } from 'lucide-react';
import { Project } from '../lib/supabase';

type Props = {
  data: Project[];
  onChange: (data: Project[]) => void;
};

export default function ProjectsForm({ data, onChange }: Props) {
  const addProject = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        name: '',
        description: '',
        technologies: '',
        link: '',
      },
    ]);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onChange(
      data.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    );
  };

  const removeProject = (id: string) => {
    onChange(data.filter((proj) => proj.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">Projects</h2>
        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {data.map((proj) => (
        <div key={proj.id} className="p-4 border border-gray-300 rounded-lg space-y-3">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-1 gap-3 flex-1">
              <input
                type="text"
                placeholder="Project Name *"
                value={proj.name}
                onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Project Description (what it does, your role, impact)"
                value={proj.description}
                onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Technologies (e.g., React, Node.js, MongoDB)"
                value={proj.technologies}
                onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="url"
                placeholder="Project Link (GitHub, Demo, etc.)"
                value={proj.link}
                onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => removeProject(proj.id)}
              className="ml-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-8">No projects added yet. Click "Add Project" to get started.</p>
      )}
    </div>
  );
}
