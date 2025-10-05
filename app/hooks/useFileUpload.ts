import { useState, useCallback } from 'react';
import { validateAudioFile } from '~/utils/audioProcessing';

export function useFileUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = useCallback(async (selectedFile: File) => {
    setError(null);
    
    const validation = validateAudioFile(selectedFile);
    if (!validation.valid) {
      setError(validation.error || 'Invalid file');
      return false;
    }

    setFile(selectedFile);
    return true;
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setError(null);
  }, []);

  return {
    file,
    error,
    isUploading,
    uploadFile,
    removeFile,
  };
}