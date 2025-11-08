import { useState, useEffect } from 'react';
import { Palette, RotateCcw } from 'lucide-react';

type Props = {
  colors: { primary: string; secondary: string; accent: string };
  onChange: (colors: { primary: string; secondary: string; accent: string }) => void;
};

const colorPresets = [
  { name: 'Blue', primary: '#1e40af', secondary: '#64748b', accent: '#0ea5e9' },
  { name: 'Green', primary: '#15803d', secondary: '#6b7280', accent: '#10b981' },
  { name: 'Red', primary: '#991b1b', secondary: '#64748b', accent: '#ef4444' },
  { name: 'Purple', primary: '#6d28d9', secondary: '#64748b', accent: '#a855f7' },
  { name: 'Slate', primary: '#1e293b', secondary: '#64748b', accent: '#475569' },
];

export default function ColorCustomizer({ colors, onChange }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const resetColors = () => {
    onChange(colorPresets[0]);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
      >
        <Palette size={18} />
        Colors
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 w-56">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Primary Color</label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={colors.primary}
                  onChange={(e) => onChange({ ...colors, primary: e.target.value })}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={colors.primary}
                  onChange={(e) => onChange({ ...colors, primary: e.target.value })}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Secondary Color</label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={colors.secondary}
                  onChange={(e) => onChange({ ...colors, secondary: e.target.value })}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={colors.secondary}
                  onChange={(e) => onChange({ ...colors, secondary: e.target.value })}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Accent Color</label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={colors.accent}
                  onChange={(e) => onChange({ ...colors, accent: e.target.value })}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={colors.accent}
                  onChange={(e) => onChange({ ...colors, accent: e.target.value })}
                  className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="border-t pt-3">
              <p className="text-xs font-semibold text-gray-600 mb-2">Presets</p>
              <div className="space-y-2">
                {colorPresets.map((preset) => (
                  <button
                    key={preset.name}
                    onClick={() => onChange({ primary: preset.primary, secondary: preset.secondary, accent: preset.accent })}
                    className="w-full flex items-center gap-2 p-2 rounded hover:bg-gray-100 transition text-sm"
                  >
                    <div className="flex gap-1">
                      <div
                        className="w-4 h-4 rounded border border-gray-300"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <div
                        className="w-4 h-4 rounded border border-gray-300"
                        style={{ backgroundColor: preset.secondary }}
                      />
                      <div
                        className="w-4 h-4 rounded border border-gray-300"
                        style={{ backgroundColor: preset.accent }}
                      />
                    </div>
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={resetColors}
              className="w-full flex items-center justify-center gap-2 p-2 text-sm bg-gray-100 hover:bg-gray-200 rounded transition"
            >
              <RotateCcw size={14} />
              Reset to Default
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
