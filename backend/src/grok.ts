import fetch from "node-fetch";

export async function callGrokTTS(text: string, apiKey: string): Promise<Buffer> {
  const url = "https://api.x.ai/v1/audio/speech";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "grok-tts",
      input: text,
      voice: "default"
    })
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("Grok TTS error:", res.status, body);
    throw new Error("Grok TTS request failed");
  }

  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}
