export interface AudioFile {
    name: string;
    type: string;
    size: number;
    url?: string;
    duration?: number;
  }
  
  export type ProcessingMode = 'transcribe' | 'translate' | 'summary';
  
  export interface ProcessingOptions {
    mode: ProcessingMode;
    language?: string;
    targetLanguage?: string;
    quality?: 'standard' | 'high';
  }