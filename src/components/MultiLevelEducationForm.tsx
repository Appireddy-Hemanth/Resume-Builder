import { Plus, Trash2, ChevronDown } from 'lucide-react';
import { useState } from 'react';

type EducationLevel = {
  id: string;
  level: 'primary' | 'intermediate' | 'secondary' | 'bachelors' | 'masters' | 'phd';
  institution: string;
  boardOrUniversity: string;
  streamOrField: string;
  gradeOrCGPA: string;
  startYear: number;
  endYear: number;
  description: string;
};

type Props = {
  data: EducationLevel[];
  onChange: (data: EducationLevel[]) => void;
};

const educationLevels = [
  { id: 'primary', label: 'Primary School (6-8)' },
  { id: 'intermediate', label: 'Intermediate/Middle School (9-10)' },
  { id: 'secondary', label: 'High School (11-12)' },
  { id: 'bachelors', label: "Bachelor's Degree" },
  { id: 'masters', label: "Master's Degree" },
  { id: 'phd', label: 'PhD' },
];

export default function MultiLevelEducationForm({ data, onChange }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const addEducation = (level: EducationLevel['level']) => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        level,
        institution: '',
        boardOrUniversity: '',
        streamOrField: '',
        gradeOrCGPA: '',
        startYear: new Date().getFullYear() - 4,
        endYear: new Date().getFullYear(),
        description: '',
      },
    ]);
  };

  const updateEducation = (id: string, field: keyof EducationLevel, value: any) => {
    onChange(
      data.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
  };

  const removeEducation = (id: string) => {
    onChange(data.filter((edu) => edu.id !== id));
  };

  const getGroupedEducation = () => {
    const grouped: { [key: string]: EducationLevel[] } = {};
    educationLevels.forEach((level) => {
      grouped[level.id] = data.filter((edu) => edu.level === level.id);
    });
    return grouped;
  };

  const grouped = getGroupedEducation();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Education History</h2>

      <div className="space-y-3">
        {educationLevels.map((level) => (
          <div key={level.id} className="border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedId(expandedId === level.id ? null : level.id)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition"
            >
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{level.label}</h3>
                <span className="text-sm text-gray-600">({grouped[level.id].length})</span>
              </div>
              <ChevronDown
                size={20}
                className={`transition ${expandedId === level.id ? 'rotate-180' : ''}`}
              />
            </button>

            {expandedId === level.id && (
              <div className="p-4 space-y-4 border-t border-gray-300">
                {grouped[level.id].map((edu) => (
                  <div key={edu.id} className="p-4 bg-gray-50 rounded-lg space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
                        <input
                          type="text"
                          placeholder="Institution/School Name *"
                          value={edu.institution}
                          onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="Board/University"
                          value={edu.boardOrUniversity}
                          onChange={(e) => updateEducation(edu.id, 'boardOrUniversity', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="Stream/Field/Subject"
                          value={edu.streamOrField}
                          onChange={(e) => updateEducation(edu.id, 'streamOrField', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="text"
                          placeholder="Grade/CGPA/Percentage"
                          value={edu.gradeOrCGPA}
                          onChange={(e) => updateEducation(edu.id, 'gradeOrCGPA', e.target.value)}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="number"
                          placeholder="Start Year"
                          value={edu.startYear}
                          onChange={(e) => updateEducation(edu.id, 'startYear', parseInt(e.target.value))}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="number"
                          placeholder="End Year"
                          value={edu.endYear}
                          onChange={(e) => updateEducation(edu.id, 'endYear', parseInt(e.target.value))}
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <button
                        onClick={() => removeEducation(edu.id)}
                        className="ml-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <textarea
                      placeholder="Achievements, relevant coursework, activities (optional)"
                      value={edu.description}
                      onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                ))}

                <button
                  onClick={() => addEducation(level.id as EducationLevel['level'])}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <Plus size={18} />
                  Add {level.label}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
