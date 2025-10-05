export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
  }
  
  export interface TranscribeRequest {
    audio: File;
    mode: 'transcribe' | 'translate' | 'summary';
    language?: string;
    targetLanguage?: string;
    quality?: 'standard' | 'high';
  }
  
  export interface TranscribeResponse {
    result: {
      mode: string;
      content: string;
      duration: string;
      words: number;
      confidence: number;
      timestamp: string;
      language?: string;
      targetLanguage?: string;
    };
  }
  
  export interface TranslateRequest {
    audio: File;
    targetLanguage: string;
    sourceLanguage?: string;
  }
  
  export interface TranslateResponse {
    result: {
      mode: 'translate';
      content: string;
      duration: string;
      words: number;
      confidence: number;
      timestamp: string;
      sourceLanguage: string;
      targetLanguage: string;
    };
  }
  
  export interface SummarizeRequest {
    audio: File;
    summaryLength?: 'short' | 'medium' | 'long';
  }
  
  export interface SummarizeResponse {
    result: {
      mode: 'summary';
      content: string;
      duration: string;
      words: number;
      confidence: number;
      timestamp: string;
      keyPoints?: string[];
    };
  }
  
  export interface UploadProgress {
    loaded: number;
    total: number;
    percentage: number;
  }
  
  export interface ProcessingStatus {
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress?: number;
    estimatedTimeRemaining?: number;
  }
  
  export interface ApiError {
    code: string;
    message: string;
    details?: any;
  }
  
  export interface BatchProcessRequest {
    files: File[];
    mode: 'transcribe' | 'translate' | 'summary';
    options?: TranscribeRequest;
  }
  
  export interface BatchProcessResponse {
    results: TranscribeResponse[];
    failedCount: number;
    successCount: number;
  }