export default function PricingTable() {
  return (
    <section id="pricing" className="border border-slate-800 rounded-xl p-6 space-y-4">
      <h2 className="text-2xl font-bold">Pricing</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-4">
        <div className="border border-slate-700 rounded-lg p-4">
          <h3 className="text-xl font-semibold">Free – BYOK</h3>
          <p className="text-sm text-slate-300 mt-2">
            Use your own Grok API key. We don&apos;t pay for TTS, you don&apos;t pay us.
          </p>
          <ul className="mt-3 text-sm list-disc list-inside space-y-1 text-slate-300">
            <li>PDF & EPUB uploads</li>
            <li>Single-book processing</li>
            <li>Basic audiobook export</li>
          </ul>
        </div>
        <div className="border border-emerald-500 rounded-lg p-4">
          <h3 className="text-xl font-semibold">Pro – $5/mo</h3>
          <p className="text-sm text-slate-300 mt-2">
            Pay for features, not compute. Keep BYOK, get premium tools.
          </p>
          <ul className="mt-3 text-sm list-disc list-inside space-y-1 text-slate-300">
            <li>Saved projects & library</li>
            <li>Chapter detection & metadata</li>
            <li>M4B export & playlists</li>
            <li>Priority processing queue</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
