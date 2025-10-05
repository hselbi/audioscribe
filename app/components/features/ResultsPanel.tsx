import { FileText, Languages, List, FileAudio, Download, Copy, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export interface ProcessingResult {
  mode: 'transcribe' | 'translate' | 'summary';
  content: string;
  duration: string;
  words: number;
  confidence: number;
  provider?: string;
}

interface ResultsPanelProps {
  result: ProcessingResult | null;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (result) {
      const blob = new Blob([result.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `audioscribe_${result.mode}_${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
          <FileAudio className="w-12 h-12 text-blue-600" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-900">No results yet</p>
          <p className="text-sm text-slate-500 mt-1">Upload or record audio to get started</p>
        </div>
      </div>
    );
  }

  const getIcon = () => {
    switch (result.mode) {
      case 'transcribe': return FileText;
      case 'translate': return Languages;
      case 'summary': return List;
    }
  };
  const Icon = getIcon();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <p className="text-xs font-medium text-blue-600 uppercase mb-1">Duration</p>
          <p className="text-2xl font-bold text-slate-900">{result.duration}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
          <p className="text-xs font-medium text-purple-600 uppercase mb-1">Words</p>
          <p className="text-2xl font-bold text-slate-900">{result.words}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
          <p className="text-xs font-medium text-green-600 uppercase mb-1">Accuracy</p>
          <p className="text-2xl font-bold text-slate-900">{(result.confidence * 100).toFixed(0)}%</p>
        </div>
      </div>

      {/* Mode Badge & Provider */}
      <div className="flex gap-3 flex-wrap">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          <Icon className="w-4 h-4" />
          {result.mode.charAt(0).toUpperCase() + result.mode.slice(1)}
        </div>
        {result.provider && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            🤖 {result.provider}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 max-h-96 overflow-y-auto">
        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{result.content}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button 
          onClick={handleDownload}
          className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
        <button 
          onClick={handleCopy}
          className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Text
            </>
          )}
        </button>
      </div>
    </div>
  );
}