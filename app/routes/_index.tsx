import { useState } from 'react';
import { json } from '@remix-run/node';
import type { MetaFunction } from '@remix-run/node';
import Header from '~/components/layout/Header';
import AudioUploader from '~/components/features/AudioUploader';
import AudioRecorder from '~/components/features/AudioRecorder';
import ModeSelector, { type ProcessingMode } from '~/components/features/ModeSelector';
import ResultsPanel, { type ProcessingResult } from '~/components/features/ResultsPanel';
import ProcessingLoader from '~/components/features/ProcessingLoader';
import { Loader2 } from 'lucide-react';

export const meta: MetaFunction = () => {
  return [
    { title: 'AudioScribe - AI-Powered Audio Transcription' },
    { name: 'description', content: 'Transcribe, translate, and summarize audio with AI' },
  ];
};

export default function Index() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [mode, setMode] = useState<ProcessingMode>('transcribe');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<ProcessingResult | null>(null);

  const handleSubmit = async () => {
    if (!audioFile) return;

    setIsProcessing(true);
    setResult(null);

    try {
      // Create FormData for API call
      const formData = new FormData();
      formData.append('audio', audioFile);
      formData.append('mode', mode);

      // Call our API route
      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult(data.result);
      } else {
        // Handle API errors
        console.error('API Error:', data.error);
        // Fallback to mock data for demo
        const mockResult: ProcessingResult = {
          mode,
          content: `Demo Mode: ${mode === 'transcribe'
            ? 'This is a sample transcription. To use real AI processing, add your API keys to the .env file.'
            : mode === 'translate'
            ? 'This is a sample translation. To use real AI processing, add your API keys to the .env file.'
            : 'This is a sample summary. To use real AI processing, add your API keys to the .env file.'
          }`,
          duration: '2:34',
          words: 156,
          confidence: 0.85,
        };
        setResult(mockResult);
      }
    } catch (error) {
      console.error('Network Error:', error);
      // Fallback to mock data
      const mockResult: ProcessingResult = {
        mode,
        content: 'Demo Mode: API connection failed. This is sample content. Please check your API configuration.',
        duration: '2:34',
        words: 156,
        confidence: 0.85,
      };
      setResult(mockResult);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Upload/Record */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-8 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Upload or Record Audio</h2>
              
              <AudioUploader 
                audioFile={audioFile} 
                onFileSelect={setAudioFile} 
              />
              
              <AudioRecorder 
                onRecordingComplete={(file) => {
                  setAudioFile(file);
                  setResult(null);
                }} 
              />
            </div>

            <ModeSelector mode={mode} onModeChange={setMode} />

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!audioFile || isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                !audioFile || isProcessing
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl shadow-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/50 transform hover:scale-[1.02]'
              }`}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Processing...
                </>
              ) : (
                `Process Audio`
              )}
            </button>
          </div>

          {/* Right Panel - Results */}
          <div className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-8 border border-slate-200 min-h-[600px]">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Results</h2>
            
            {isProcessing ? (
              <ProcessingLoader />
            ) : (
              <ResultsPanel result={result} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}