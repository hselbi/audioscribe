import { Loader2 } from 'lucide-react';

interface ProcessingLoaderProps {
  message?: string;
  submessage?: string;
}

export default function ProcessingLoader({ 
  message = 'Processing your audio...', 
  submessage = 'This may take a few moments' 
}: ProcessingLoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center h-96 gap-4">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-blue-200 rounded-full"></div>
        <div className="w-20 h-20 border-4 border-blue-600 rounded-full border-t-transparent animate-spin absolute top-0"></div>
      </div>
      <div className="text-center">
        <p className="text-lg font-medium text-slate-600 flex items-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          {message}
        </p>
        <p className="text-sm text-slate-500 mt-1">{submessage}</p>
      </div>
    </div>
  );
}