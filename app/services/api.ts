import type { TranscribeRequest, ApiResponse, TranscribeResponse } from '~/types/api';

const API_BASE_URL = '/api';

export async function transcribeAudio(request: TranscribeRequest): Promise<ApiResponse<TranscribeResponse>> {
  const formData = new FormData();
  formData.append('audio', request.audio);
  formData.append('mode', request.mode);
  if (request.language) formData.append('language', request.language);
  if (request.targetLanguage) formData.append('targetLanguage', request.targetLanguage);

  try {
    const response = await fetch(`${API_BASE_URL}/transcribe`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: 'Failed to process audio',
    };
  }
}

export async function translateAudio(request: TranscribeRequest): Promise<ApiResponse<TranscribeResponse>> {
  const formData = new FormData();
  formData.append('audio', request.audio);
  formData.append('targetLanguage', request.targetLanguage || 'en');

  try {
    const response = await fetch(`${API_BASE_URL}/translate`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: 'Failed to translate audio',
    };
  }
}

export async function summarizeAudio(audio: File): Promise<ApiResponse<TranscribeResponse>> {
  const formData = new FormData();
  formData.append('audio', audio);

  try {
    const response = await fetch(`${API_BASE_URL}/summarize`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: 'Failed to summarize audio',
    };
  }
}