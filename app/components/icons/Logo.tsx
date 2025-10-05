import { Volume2 } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-7 h-7',
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizes[size]} bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center`}>
        <Volume2 className={`${iconSizes[size]} text-white`} />
      </div>
      {showText && (
        <div>
          <h1 className={`font-bold text-slate-900 ${size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-xl' : 'text-lg'}`}>
            AudioScribe
          </h1>
          <p className="text-xs text-slate-500">AI-Powered Transcription</p>
        </div>
      )}
    </div>
  );
}