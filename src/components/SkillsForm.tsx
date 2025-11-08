import { Plus, X } from 'lucide-react';
import { useState } from 'react';

type Props = {
  data: string[];
  onChange: (data: string[]) => void;
};

export default function SkillsForm({ data, onChange }: Props) {
  const [inputValue, setInputValue] = useState('');

  const addSkill = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed]);
      setInputValue('');
    }
  };

  const removeSkill = (skill: string) => {
    onChange(data.filter((s) => s !== skill));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Skills</h2>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter a skill (e.g., JavaScript, Team Leadership)"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={addSkill}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {data.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full"
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="hover:bg-blue-200 rounded-full p-0.5 transition"
              >
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-8">No skills added yet. Type a skill and click "Add".</p>
      )}
    </div>
  );
}
