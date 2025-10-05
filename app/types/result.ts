export interface ProcessingResult {
    id?: string;
    mode: 'transcribe' | 'translate' | 'summary';
    content: string;
    duration: string;
    words: number;
    confidence: number;
    timestamp?: string;
    metadata?: {
      language?: string;
      targetLanguage?: string;
      speakers?: number;
    };
  }
  
  export interface TranscriptionHistory {
    id: string;
    fileName: string;
    result: ProcessingResult;
    createdAt: string;
    fileSize: number;
  }