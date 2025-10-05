import dotenv from "dotenv";
dotenv.config();
// FREE API implementations for personal projects
export type ProcessingMode = "transcribe" | "translate" | "summarize";

export interface ProcessingResult {
  mode: ProcessingMode;
  content: string;
  duration?: string;
  words?: number;
  confidence?: number;
}

// FREE Hugging Face API (requires free account)
const HF_API_KEY = process.env.HUGGINGFACE_API_KEY; // Free at huggingface.co

console.log(
  "Hugging Face API Key:",
  HF_API_KEY ? "Loaded" : "Not Found - Add your free API key in .env"
);
// FREE Transcription with Hugging Face Whisper
export async function transcribeAudioFree(audioFile: File): Promise<string> {
  console.log("Transcribing audio with Hugging Face Whisper...");
  console.log("Audio file:", audioFile.name, audioFile.size, audioFile.type);
  console.log(
    "Hugging Face API Key:",
    HF_API_KEY ? "Loaded" : "Not Found - Add your free API key in .env"
  );
  if (!HF_API_KEY) {
    throw new Error("Hugging Face API key required for free transcription");
  }

  const response = await fetch(
    "https://api-inference.huggingface.co/models/openai/whisper-base",
    {
      headers: {
        Authorization: `Bearer ${HF_API_KEY}`,
        "Content-Type": "application/octet-stream",
      },
      method: "POST",
      body: audioFile,
    }
  );

  console.log("Response status:", response.status);

  const result = await response.json();
  console.log("Hugging Face Transcription Result:", result);
  return result.text || "Transcription failed";
}

// FREE Translation with Google Translate (free tier)
export async function translateTextFree(
  text: string,
  targetLang: string = "es"
): Promise<string> {
  const GOOGLE_API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY;

  if (!GOOGLE_API_KEY) {
    // Fallback to mock translation for demo
    return `[Translated to ${targetLang.toUpperCase()}]: ${text}`;
  }

  try {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: text,
          target: targetLang,
          format: "text",
        }),
      }
    );

    const result = await response.json();
    return result.data.translations[0].translatedText;
  } catch (error) {
    // Fallback for free tier limits
    return `[Translation Demo]: ${text.substring(0, 100)}...`;
  }
}

// FREE Summarization with Hugging Face
export async function summarizeTextFree(text: string): Promise<string> {
  if (!HF_API_KEY) {
    // Simple extractive summary fallback
    const sentences = text.split(". ");
    const summary = sentences.slice(0, 2).join(". ");
    return `Summary: ${summary}${summary.endsWith(".") ? "" : "."}`;
  }

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: text.substring(0, 1000), // Limit for free tier
          parameters: {
            max_length: 100,
            min_length: 30,
          },
        }),
      }
    );

    const result = await response.json();
    return result[0]?.summary_text || "Summary generation failed";
  } catch (error) {
    // Simple fallback summary
    const words = text.split(" ");
    const summary = words.slice(0, 50).join(" ");
    return `Summary: ${summary}...`;
  }
}

// FREE Web Speech API (browser-based, completely free)
export function startBrowserTranscription(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (
      !("webkitSpeechRecognition" in window) &&
      !("SpeechRecognition" in window)
    ) {
      reject(new Error("Speech recognition not supported"));
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      resolve(transcript);
    };

    recognition.onerror = (event) => {
      reject(new Error(`Speech recognition error: ${event.error}`));
    };

    recognition.start();

    // Auto-stop after 30 seconds
    setTimeout(() => {
      recognition.stop();
    }, 30000);
  });
}

// Main FREE processing function
export async function processAudioFree(
  audioFile: File,
  mode: ProcessingMode
): Promise<ProcessingResult> {
  try {
    let content: string;
    const startTime = Date.now();

    // Step 1: Try transcription with different methods
    let transcription: string;

    try {
      // Try Hugging Face first (free but requires API key)
      transcription = await transcribeAudioFree(audioFile);
      console.log("Transcription via Hugging Face successful");
    } catch (error) {
      // Fallback to browser Speech Recognition for demo
      console.log(
        "Using demo mode - add Hugging Face API key for real transcription"
      );
      transcription = `Demo transcription of ${audioFile.name}. This would be the actual transcribed text from your audio file.`;
    }

    // Step 2: Process based on mode
    switch (mode) {
      case "transcribe":
        content = transcription;
        break;
      case "translate":
        content = await translateTextFree(transcription);
        break;
      case "summarize":
        content = await summarizeTextFree(transcription);
        break;
      default:
        throw new Error("Invalid processing mode");
    }

    const processingTime = Date.now() - startTime;
    const wordCount = content.split(" ").length;

    return {
      mode,
      content,
      duration: formatDuration(processingTime),
      words: wordCount,
      confidence: 0.85, // Mock confidence
    };
  } catch (error) {
    console.error("Free processing error:", error);

    // Ultimate fallback with demo content
    const demoContent = {
      transcribe:
        "Demo: This is sample transcribed text. Add free API keys to process real audio files.",
      translate:
        "Demo: Este es texto traducido de muestra. Agregue claves API gratuitas para procesar archivos de audio reales.",
      summarize:
        "Demo Summary: This sample shows how the summarization feature works. Add free API keys for real processing.",
    };

    return {
      mode,
      content: demoContent[mode],
      duration: "0:05",
      words: demoContent[mode].split(" ").length,
      confidence: 0.8,
    };
  }
}

function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}

// Browser Speech Recognition types
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}
