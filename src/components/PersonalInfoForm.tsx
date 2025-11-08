import { PersonalInfo } from '../lib/supabase';

type Props = {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
};

export default function PersonalInfoForm({ data, onChange }: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Personal Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Full Name *"
          value={data.name}
          onChange={(e) => onChange({ ...data, name: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input
          type="email"
          placeholder="Email *"
          value={data.email}
          onChange={(e) => onChange({ ...data, email: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={data.phone}
          onChange={(e) => onChange({ ...data, phone: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input
          type="text"
          placeholder="Location (City, State)"
          value={data.location}
          onChange={(e) => onChange({ ...data, location: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <textarea
        placeholder="Professional Summary (Brief overview of your background and career objectives)"
        value={data.summary}
        onChange={(e) => onChange({ ...data, summary: e.target.value })}
        rows={4}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}
