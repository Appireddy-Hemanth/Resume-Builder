import { Plus, X, Globe } from 'lucide-react';
import { useState } from 'react';

type Language = {
  language: string;
  proficiency: 'native' | 'fluent' | 'intermediate' | 'basic';
};

type Props = {
  data: Language[];
  onChange: (data: Language[]) => void;
};

const proficiencyLevels = [
  { value: 'native', label: 'Native' },
  { value: 'fluent', label: 'Fluent' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'basic', label: 'Basic' },
];

export default function LanguagesForm({ data, onChange }: Props) {
  const [newLanguage, setNewLanguage] = useState('');
  const [newProficiency, setNewProficiency] = useState<Language['proficiency']>('intermediate');

  const addLanguage = () => {
    if (newLanguage.trim()) {
      onChange([...data, { language: newLanguage.trim(), proficiency: newProficiency }]);
      setNewLanguage('');
      setNewProficiency('intermediate');
    }
  };

  const removeLanguage = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateLanguage = (index: number, language: string, proficiency: Language['proficiency']) => {
    onChange(
      data.map((lang, i) =>
        i === index ? { language, proficiency } : lang
      )
    );
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addLanguage();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Globe className="text-blue-600" size={24} />
        <h2 className="text-xl font-semibold text-gray-800">Languages</h2>
      </div>

      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-3">
        <div className="flex gap-2 flex-wrap">
          <input
            type="text"
            placeholder="Language name (e.g., English, Hindi)"
            value={newLanguage}
            onChange={(e) => setNewLanguage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 min-w-[150px] px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={newProficiency}
            onChange={(e) => setNewProficiency(e.target.value as Language['proficiency'])}
            className="px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {proficiencyLevels.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
          <button
            onClick={addLanguage}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <Plus size={18} />
            Add
          </button>
        </div>
      </div>

      {data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {data.map((lang, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2 p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200"
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900">{lang.language}</p>
                <p className="text-xs text-gray-600">
                  {proficiencyLevels.find((p) => p.value === lang.proficiency)?.label}
                </p>
              </div>
              <button
                onClick={() => removeLanguage(idx)}
                className="flex-shrink-0 p-1 text-red-600 hover:bg-red-50 rounded transition"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-6">No languages added yet. Add your language skills above.</p>
      )}
    </div>
  );
}
