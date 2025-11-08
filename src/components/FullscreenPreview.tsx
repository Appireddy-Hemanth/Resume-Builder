import { X, ZoomOut, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { Resume } from '../lib/supabase';
import ModernTemplate from './templates/ModernTemplate';
import ProfessionalTemplate from './templates/ProfessionalTemplate';
import MinimalTemplate from './templates/MinimalTemplate';

const templates: { [key: string]: React.ComponentType<any> } = {
  modern: ModernTemplate,
  professional: ProfessionalTemplate,
  minimal: MinimalTemplate,
};

type Props = {
  resume: Resume;
  colors?: { primary: string; secondary: string; accent: string };
  onClose: () => void;
};

export default function FullscreenPreview({ resume, colors, onClose }: Props) {
  const [scale, setScale] = useState(0.85);

  const TemplateComponent = templates[resume.template] || ModernTemplate;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex flex-col">
      <div className="flex justify-between items-center p-4 bg-white border-b">
        <h2 className="text-lg font-semibold text-gray-900">Resume Preview</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setScale(Math.max(0.5, scale - 0.1))}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-sm text-gray-600 w-12 text-center">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale(Math.min(1.2, scale + 0.1))}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            >
              <ZoomIn size={18} />
            </button>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-gray-100 p-8 flex justify-center">
        <div style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
          <TemplateComponent data={resume} colors={colors} />
        </div>
      </div>
    </div>
  );
}
