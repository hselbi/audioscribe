import { json, type ActionFunctionArgs } from '@remix-run/node';
import { processAudioMultiAPI, type ProcessingMode } from '~/utils/multi-api';

export async function action({ request }: ActionFunctionArgs) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;
    const mode = formData.get('mode') as ProcessingMode;

    if (!audioFile) {
      return json({ error: 'No audio file provided' }, { status: 400 });
    }

    if (!mode || !['transcribe', 'translate', 'summarize'].includes(mode)) {
      return json({ error: 'Invalid processing mode' }, { status: 400 });
    }

    // Check file size (25MB limit for OpenAI Whisper)
    if (audioFile.size > 25 * 1024 * 1024) {
      return json({ error: 'File too large. Maximum size is 25MB.' }, { status: 400 });
    }

    // Check file type
    const allowedTypes = ['audio/mp3', 'audio/wav', 'audio/m4a', 'audio/flac'];
    if (!allowedTypes.includes(audioFile.type)) {
      return json({ error: 'Unsupported file type. Please use MP3, WAV, M4A, or FLAC.' }, { status: 400 });
    }

    const result = await processAudioMultiAPI(audioFile, mode);

    return json({ success: true, result });
  } catch (error) {
    console.error('API Error:', error);
    return json(
      { error: 'Processing failed. Please try again.' },
      { status: 500 }
    );
  }
}