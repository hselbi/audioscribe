export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidAudioFile(file: File): boolean {
  const validTypes = [
    "audio/mp3",
    "audio/mpeg",
    "audio/wav",
    "audio/m4a",
    "audio/ogg",
    "audio/webm",
  ];
  return validTypes.includes(file.type);
}

export function isFileSizeValid(file: File, maxSizeMB: number = 50): boolean {
  const maxBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxBytes;
}

export function validateProcessingMode(
  mode: string
): mode is "transcribe" | "translate" | "summary" {
  return ["transcribe", "translate", "summary"].includes(mode);
}
