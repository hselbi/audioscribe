import { useState, useRef } from "react";
import { Upload, FileAudio, CheckCircle2, X } from "lucide-react";

interface AudioUploaderProps {
  onFileSelect: (file: File | null) => void;
  audioFile: File | null;
}

export default function AudioUploader({ onFileSelect, audioFile }: AudioUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('audio/')) {
      onFileSelect(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
        isDragging 
          ? 'border-blue-500 bg-blue-50' 
          : audioFile 
          ? 'border-green-500 bg-green-50' 
          : 'border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50'
      }`}
    >
      {audioFile ? (
        <div className="space-y-4">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
          <div>
            <p className="font-semibold text-slate-900">{audioFile.name}</p>
            <p className="text-sm text-slate-500 mt-1">
              {(audioFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={() => onFileSelect(null)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
            Remove
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <Upload className="w-16 h-16 text-slate-400 mx-auto" />
          <div>
            <p className="text-lg font-semibold text-slate-900">Drop your audio file here</p>
            <p className="text-sm text-slate-500 mt-1">or click to browse</p>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-all duration-300 shadow-lg shadow-blue-500/30"
          >
            <FileAudio className="w-5 h-5" />
            Choose File
          </button>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}