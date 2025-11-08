import { Plus, Trash2, Heart } from 'lucide-react';

type VolunteerWork = {
  id: string;
  organization: string;
  role: string;
  cause: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
};

type Props = {
  data: VolunteerWork[];
  onChange: (data: VolunteerWork[]) => void;
};

export default function VolunteerForm({ data, onChange }: Props) {
  const addVolunteer = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        organization: '',
        role: '',
        cause: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        description: '',
      },
    ]);
  };

  const updateVolunteer = (id: string, field: keyof VolunteerWork, value: any) => {
    onChange(
      data.map((vol) =>
        vol.id === id ? { ...vol, [field]: value } : vol
      )
    );
  };

  const removeVolunteer = (id: string) => {
    onChange(data.filter((vol) => vol.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Heart className="text-red-600" size={24} />
          <h2 className="text-xl font-semibold text-gray-800">Volunteer Work</h2>
        </div>
        <button
          onClick={addVolunteer}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          <Plus size={18} />
          Add Volunteer Experience
        </button>
      </div>

      {data.map((vol) => (
        <div key={vol.id} className="p-4 border border-red-200 bg-red-50 rounded-lg space-y-3">
          <div className="flex justify-between items-start">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
              <input
                type="text"
                placeholder="Organization Name *"
                value={vol.organization}
                onChange={(e) => updateVolunteer(vol.id, 'organization', e.target.value)}
                className="px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Volunteer Role/Position *"
                value={vol.role}
                onChange={(e) => updateVolunteer(vol.id, 'role', e.target.value)}
                className="px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Cause/Focus Area (e.g., Education, Environment)"
                value={vol.cause}
                onChange={(e) => updateVolunteer(vol.id, 'cause', e.target.value)}
                className="px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Start Date (e.g., Jan 2023)"
                value={vol.startDate}
                onChange={(e) => updateVolunteer(vol.id, 'startDate', e.target.value)}
                className="px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="End Date"
                value={vol.endDate}
                onChange={(e) => updateVolunteer(vol.id, 'endDate', e.target.value)}
                disabled={vol.isCurrent}
                className="px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
              />
            </div>
            <button
              onClick={() => removeVolunteer(vol.id)}
              className="ml-2 p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={vol.isCurrent}
              onChange={(e) => updateVolunteer(vol.id, 'isCurrent', e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm text-gray-700">Currently volunteering here</span>
          </label>

          <textarea
            placeholder="Description of volunteer work, impact, and responsibilities"
            value={vol.description}
            onChange={(e) => updateVolunteer(vol.id, 'description', e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
        </div>
      ))}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-8">No volunteer work added yet. Click "Add Volunteer Experience" to get started.</p>
      )}
    </div>
  );
}
