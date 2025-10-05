import { FileText, Languages, List } from 'lucide-react';

export type ProcessingMode = 'transcribe' | 'translate' | 'summary';

interface ModeSelectorProps {
  mode: ProcessingMode;
  onModeChange: (mode: ProcessingMode) => void;
}

export default function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  const modes = [
    { id: 'transcribe' as ProcessingMode, label: 'Transcribe', icon: FileText, description: 'Convert speech to text' },
    { id: 'translate' as ProcessingMode, label: 'Translate', icon: Languages, description: 'Translate to another language' },
    { id: 'summary' as ProcessingMode, label: 'Summary', icon: List, description: 'Get a brief summary' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-8 border border-slate-200">
      <h3 className="text-lg font-bold text-slate-900 mb-4">Processing Mode</h3>
      <div className="grid grid-cols-3 gap-3">
        {modes.map(({ id, label, icon: Icon, description }) => (
          <button
            key={id}
            onClick={() => onModeChange(id)}
            title={description}
            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
              mode === id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
            }`}
          >
            <Icon className={`w-6 h-6 mx-auto mb-2 ${mode === id ? 'text-blue-600' : 'text-slate-400'}`} />
            <p className={`text-sm font-medium ${mode === id ? 'text-blue-900' : 'text-slate-600'}`}>
              {label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}