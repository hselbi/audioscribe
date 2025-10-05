import { useState, useCallback } from 'react';

export type ProcessingStatus = 'idle' | 'processing' | 'success' | 'error';

export function useProcessing() {
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startProcessing = useCallback(() => {
    setStatus('processing');
    setProgress(0);
    setError(null);
  }, []);

  const updateProgress = useCallback((value: number) => {
    setProgress(Math.min(100, Math.max(0, value)));
  }, []);

  const completeProcessing = useCallback(() => {
    setStatus('success');
    setProgress(100);
  }, []);

  const failProcessing = useCallback((errorMessage: string) => {
    setStatus('error');
    setError(errorMessage);
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setProgress(0);
    setError(null);
  }, []);

  return {
    status,
    progress,
    error,
    startProcessing,
    updateProgress,
    completeProcessing,
    failProcessing,
    reset,
    isProcessing: status === 'processing',
    isSuccess: status === 'success',
    isError: status === 'error',
  };
}