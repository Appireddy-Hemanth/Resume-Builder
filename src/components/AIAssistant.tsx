import { useState } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';

type Props = {
  onApply: (text: string) => void;
  currentText?: string;
};

const suggestions = {
  experience: [
    'Led cross-functional team of 5+ engineers to deliver project on time and under budget',
    'Improved system performance by 40% through optimization and refactoring',
    'Mentored 3 junior developers and conducted technical interviews for hiring',
    'Implemented CI/CD pipeline reducing deployment time by 60%',
    'Designed and architected microservices reducing latency by 50%',
    'Drove adoption of new technologies across organization resulting in 30% productivity gain',
  ],
  education: [
    'Completed 400+ hours of coursework in advanced data structures and algorithms',
    'Maintained GPA of 3.8/4.0 while working 20 hours per week',
    'Received Dean\'s List recognition for academic excellence',
    'Completed capstone project focusing on machine learning applications',
    'Led study group helping 15+ students improve test scores',
  ],
  summary: [
    'Results-driven professional with 5+ years of experience in full-stack development and team leadership',
    'Passionate about creating scalable solutions and mentoring junior talent',
    'Strong track record of delivering high-impact projects on time and within budget',
    'Seeking challenging role to leverage technical expertise and leadership skills',
    'Detail-oriented developer with focus on clean code and best practices',
  ],
  skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Git', 'Agile'],
};

export default function AIAssistant({ onApply, currentText }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof suggestions>('experience');
  const [copied, setCopied] = useState<string | null>(null);

  const copySuggestion = (suggestion: string) => {
    navigator.clipboard.writeText(suggestion);
    setCopied(suggestion);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
      >
        <Sparkles size={18} />
        AI Suggestions
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 w-96 max-h-96 overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-3">Professional Suggestions</h3>

          <div className="flex gap-2 mb-4">
            {Object.keys(suggestions).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key as keyof typeof suggestions)}
                className={`px-3 py-1 text-sm rounded transition ${
                  selectedCategory === key
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {suggestions[selectedCategory].map((suggestion, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700 mb-2">{suggestion}</p>
                <button
                  onClick={() => copySuggestion(suggestion)}
                  className="text-xs text-purple-600 hover:text-purple-700 flex items-center gap-1"
                >
                  {copied === suggestion ? (
                    <>
                      <Check size={12} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-4 p-2 bg-blue-50 rounded">
            These are professional suggestion templates. Customize them with your specific details.
          </p>
        </div>
      )}
    </div>
  );
}
