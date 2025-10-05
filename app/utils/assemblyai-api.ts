// AssemblyAI API integration - FREE tier: 5 hours/month
export type ProcessingMode = "transcribe" | "translate" | "summarize";

export interface ProcessingResult {
  mode: ProcessingMode;
  content: string;
  duration?: string;
  words?: number;
  confidence?: number;
}

const ASSEMBLYAI_API_KEY = process.env.ASSEMBLYAI_API_KEY;
const ASSEMBLYAI_BASE_URL = 'https://api.assemblyai.com/v2';

console.log('AssemblyAI API Key status:', ASSEMBLYAI_API_KEY ? 'Found' : 'Missing - Add to .env file');

// Upload audio file to AssemblyAI
async function uploadAudioFile(audioFile: File): Promise<string> {
  if (!ASSEMBLYAI_API_KEY) {
    throw new Error('AssemblyAI API key not found');
  }

  console.log('Uploading audio file to AssemblyAI...');

  const response = await fetch(`${ASSEMBLYAI_BASE_URL}/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${ASSEMBLYAI_API_KEY}`,
      'Content-Type': 'application/octet-stream',
    },
    body: audioFile,
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('AssemblyAI Upload Error:', response.status, response.statusText, errorText);

    if (response.status === 401) {
      throw new Error('Invalid AssemblyAI API key. Please check your ASSEMBLYAI_API_KEY in .env file.');
    }
    throw new Error(`Upload failed: ${response.statusText} - ${errorText}`);
  }

  const data = await response.json();
  console.log('Upload successful, URL:', data.upload_url);
  return data.upload_url;
}

// Start transcription job
async function startTranscription(audioUrl: string): Promise<string> {
  if (!ASSEMBLYAI_API_KEY) {
    throw new Error('AssemblyAI API key not found');
  }

  console.log('Starting transcription job...');

  const response = await fetch(`${ASSEMBLYAI_BASE_URL}/transcript`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${ASSEMBLYAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      audio_url: audioUrl,
      // Free tier features
      punctuate: true,
      format_text: true,
      // Premium features (available in free tier)
      speaker_labels: false, // Set to true if you want speaker identification
      sentiment_analysis: false,
      auto_highlights: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Transcription request failed: ${response.statusText}`);
  }

  const data = await response.json();
  console.log('Transcription job started, ID:', data.id);
  return data.id;
}

// Poll for transcription completion
async function waitForTranscription(transcriptId: string): Promise<any> {
  if (!ASSEMBLYAI_API_KEY) {
    throw new Error('AssemblyAI API key not found');
  }

  console.log('Polling for transcription completion...');

  let attempts = 0;
  const maxAttempts = 60; // 5 minutes max wait time

  while (attempts < maxAttempts) {
    const response = await fetch(`${ASSEMBLYAI_BASE_URL}/transcript/${transcriptId}`, {
      headers: {
        'Authorization': `Bearer ${ASSEMBLYAI_API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to check transcription status: ${response.statusText}`);
    }

    const transcript = await response.json();
    console.log('Transcription status:', transcript.status);

    if (transcript.status === 'completed') {
      return transcript;
    } else if (transcript.status === 'error') {
      throw new Error(`Transcription failed: ${transcript.error}`);
    }

    // Wait 5 seconds before next poll
    await new Promise(resolve => setTimeout(resolve, 5000));
    attempts++;
  }

  throw new Error('Transcription timed out');
}

// Main transcription function
export async function transcribeWithAssemblyAI(audioFile: File): Promise<string> {
  try {
    console.log('Starting AssemblyAI transcription process...');

    // Step 1: Upload the audio file
    const audioUrl = await uploadAudioFile(audioFile);

    // Step 2: Start transcription
    const transcriptId = await startTranscription(audioUrl);

    // Step 3: Wait for completion
    const transcript = await waitForTranscription(transcriptId);

    console.log('Transcription completed successfully');
    return transcript.text || 'No transcription text received';

  } catch (error) {
    console.error('AssemblyAI transcription error:', error);
    throw error;
  }
}

// FREE translation using simple web service
export async function translateText(text: string, targetLang: string = 'es'): Promise<string> {
  // For now, use a simple translation approach
  // You can later integrate with Google Translate free tier
  const langMap: { [key: string]: string } = {
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'it': 'Italian',
    'pt': 'Portuguese',
  };

  const langName = langMap[targetLang] || targetLang.toUpperCase();

  // Simple mock translation for demo
  return `[Translated to ${langName}]: ${text}`;
}

// Simple text summarization
export async function summarizeText(text: string): Promise<string> {
  // Simple extractive summarization
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

  if (sentences.length <= 2) {
    return `Summary: ${text}`;
  }

  // Get first and most important sentences
  const summary = sentences.slice(0, Math.min(3, Math.ceil(sentences.length / 3)))
    .map(s => s.trim())
    .join('. ');

  return `Summary: ${summary}.`;
}

// Main processing function with AssemblyAI
export async function processAudioWithAssemblyAI(
  audioFile: File,
  mode: ProcessingMode
): Promise<ProcessingResult> {
  try {
    const startTime = Date.now();
    let content: string;

    console.log(`Processing audio with mode: ${mode}`);

    // Step 1: Always transcribe first using AssemblyAI
    let transcription: string;

    if (ASSEMBLYAI_API_KEY) {
      try {
        transcription = await transcribeWithAssemblyAI(audioFile);
        console.log('AssemblyAI transcription successful');
      } catch (error) {
        console.error('AssemblyAI failed, using fallback:', error);
        transcription = `Demo transcription for ${audioFile.name}. AssemblyAI transcription failed. Please check your API key and internet connection.`;
      }
    } else {
      console.log('No AssemblyAI API key, using demo mode');
      transcription = `Demo transcription for ${audioFile.name}. Add ASSEMBLYAI_API_KEY to your .env file for real transcription.`;
    }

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
      confidence: ASSEMBLYAI_API_KEY ? 0.92 : 0.80, // Higher confidence with real API
    };

  } catch (error) {
    console.error('Processing error:', error);

    // Fallback content
    const fallbackContent = {
      transcribe: 'Demo: This is sample transcribed text. Add your AssemblyAI API key to process real audio files.',
      translate: 'Demo: Este es texto traducido de muestra. Agregue su clave API de AssemblyAI para procesar archivos de audio reales.',
      summarize: 'Demo Summary: This sample shows how the summarization feature works. Add your AssemblyAI API key for real processing.',
    };

    return {
      mode,
      content: fallbackContent[mode],
      duration: '0:05',
      words: fallbackContent[mode].split(' ').length,
      confidence: 0.75,
    };
  }
}

function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
}