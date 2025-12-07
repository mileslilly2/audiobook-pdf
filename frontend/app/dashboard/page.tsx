"use client";

import { useState } from "react";
import FileUploader from "@/components/FileUploader";
import PricingTable from "@/components/PricingTable";

export default function Dashboard() {
  const [apiKey, setApiKey] = useState("");

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-slate-300">
        Enter your Grok API key (BYOK) to generate audiobooks without using our credits.
      </p>

      <div className="space-y-4">
        <label className="block text-sm font-semibold">
          Grok API Key
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="mt-1 w-full rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-sm"
            placeholder="sk-..."
          />
        </label>
        <p className="text-xs text-slate-400">
          Your key is only used client-side to talk directly to Grok or securely proxied to the backend.
        </p>
      </div>

      <FileUploader apiKey={apiKey} />

      <PricingTable />
    </div>
  );
}
