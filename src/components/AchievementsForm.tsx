import { Plus, X } from 'lucide-react';
import { useState } from 'react';

type Props = {
  data: string[];
  onChange: (data: string[]) => void;
};

export default function AchievementsForm({ data, onChange }: Props) {
  const [inputValue, setInputValue] = useState('');

  const addAchievement = () => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      onChange([...data, trimmed]);
      setInputValue('');
    }
  };

  const removeAchievement = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addAchievement();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Achievements & Awards</h2>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter an achievement or award"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={addAchievement}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {data.length > 0 && (
        <div className="space-y-2">
          {data.map((achievement, index) => (
            <div
              key={index}
              className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg group hover:bg-gray-100 transition"
            >
              <span className="flex-1 text-gray-700">{achievement}</span>
              <button
                onClick={() => removeAchievement(index)}
                className="p-1 text-red-600 hover:bg-red-50 rounded transition opacity-0 group-hover:opacity-100"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {data.length === 0 && (
        <p className="text-center text-gray-500 py-8">No achievements added yet. Add your accomplishments and awards.</p>
      )}
    </div>
  );
}
