"use client";

import { useState } from "react";
import { callBackendProcess } from "@/lib/api";

interface Props {
  apiKey: string;
}

export default function FileUploader({ apiKey }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");

  async function handleProcess() {
    if (!file) {
      setStatus("Please choose a file first.");
      return;
    }
    if (!apiKey) {
      setStatus("Please enter your Grok API key.");
      return;
    }

    setStatus("Uploading and processing…");

    const form = new FormData();
    form.append("file", file);
    form.append("grokKey", apiKey);

    try {
      const res = await callBackendProcess(form);
      if (!res.ok) {
        throw new Error("Backend error");
      }
      const data = await res.json();
      setStatus(`Done! Audio URL: ${data.audioUrl ?? "check backend logs"}`);
    } catch (e: any) {
      setStatus("Error: " + e.message);
    }
  }

  return (
    <div className="border border-slate-800 rounded-xl p-6 space-y-4">
      <h2 className="text-xl font-semibold">Upload PDF or EPUB</h2>
      <input
        type="file"
        accept=".pdf,.epub"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        className="block text-sm"
      />
      {file && <p className="text-sm text-slate-300">Selected: {file.name}</p>}
      <button
        onClick={handleProcess}
        className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
      >
        Generate Audiobook
      </button>
      {status && <p className="text-xs text-slate-400">{status}</p>}
    </div>
  );
}
