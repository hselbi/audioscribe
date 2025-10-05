// Unified API service for AudioScribe
export type ProcessingMode = 'transcribe' | 'translate' | 'summarize';

export interface ProcessingResult {
  mode: ProcessingMode;
  content: string;
  duration?: string;
  words?: number;
  confidence?: number;
}

// OpenAI Whisper Transcription
export async function transcribeAudio(audioFile: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', audioFile);
  formData.append('model', 'whisper-1');

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: formData,
  });

  const result = await response.json();
  return result.text;
}

// DeepL Translation
export async function translateText(text: string, targetLang: string = 'ES'): Promise<string> {
  const response = await fetch('https://api-free.deepl.com/v2/translate', {
    method: 'POST',
    headers: {
      'Authorization': `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      text: text,
      target_lang: targetLang,
    }),
  });

  const result = await response.json();
  return result.translations[0].text;
}

// OpenAI GPT Summarization
export async function summarizeText(text: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that creates concise, accurate summaries.',
        },
        {
          role: 'user',
          content: `Please summarize the following text in 2-3 sentences:\n\n${text}`,
        },
      ],
      max_tokens: 150,
    }),
  });

  const result = await response.json();
  return result.choices[0].message.content;
}

// Main processing function
export async function processAudio(
  audioFile: File,
  mode: ProcessingMode
): Promise<ProcessingResult> {
  try {
    let content: string;
    const startTime = Date.now();

    // Step 1: Always transcribe first
    const transcription = await transcribeAudio(audioFile);

    // Step 2: Process based on mode
    switch (mode) {
      case 'transcribe':
        content = transcription;
        break;
      case 'translate':
        content = await translateText(transcription);
        break;
      case 'summarize':
        content = await summarizeText(transcription);
        break;
      default:
        throw new Error('Invalid processing mode');
    }

    const processingTime = Date.now() - startTime;
    const wordCount = content.split(' ').length;

    return {
      mode,
      content,
      duration: formatDuration(processingTime),
      words: wordCount,
      confidence: 0.95, // Mock confidence for now
    };
  } catch (error) {
    console.error('Processing error:', error);
    throw new Error('Failed to process audio');
  }
}

function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
}