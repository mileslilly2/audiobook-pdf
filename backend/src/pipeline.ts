import type { Express } from "express";
import { extractPDFText } from "./pdf";
import { extractEPUBText } from "./epub";
import { callGrokTTS } from "./grok";
import { stitchAudio } from "./audio";

export async function processFileToAudio(file: Express.Multer.File, grokKey: string) {
  const mime = file.mimetype;
  let text: string;

  if (mime === "application/pdf" || file.originalname.endsWith(".pdf")) {
    text = await extractPDFText(file.buffer);
  } else if (mime === "application/epub+zip" || file.originalname.endsWith(".epub")) {
    text = await extractEPUBText(file.buffer);
  } else {
    throw new Error("Unsupported file type");
  }

  // naive chunking: in production, split on sentence boundaries
  const chunks: string[] = [];
  const maxLen = 2000;
  for (let i = 0; i < text.length; i += maxLen) {
    chunks.push(text.slice(i, i + maxLen));
  }

  const audioChunks: Buffer[] = [];
  for (const chunk of chunks) {
    if (!chunk.trim()) continue;
    const buf = await callGrokTTS(chunk, grokKey);
    audioChunks.push(buf);
  }

  const finalBuffer = await stitchAudio(audioChunks);

  // TODO: upload to Supabase storage or similar and return a public URL
  // For now, just log size and return placeholder.
  console.log("Generated audio bytes:", finalBuffer.length);
  return "https://example.com/audio-placeholder.mp3";
}
