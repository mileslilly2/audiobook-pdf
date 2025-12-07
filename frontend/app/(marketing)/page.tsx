export default function LandingPage() {
  return (
    <section className="space-y-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold">
        Turn Any PDF or EPUB into an Audiobook
      </h1>
      <p className="text-lg text-slate-300">
        BYOK (Bring Your Own Grok API Key) for zero hosting cost. Pay only for features.
      </p>
      <a
        href="/dashboard"
        className="inline-block mt-6 rounded-xl bg-emerald-500 px-6 py-3 text-lg font-semibold text-slate-950 hover:bg-emerald-400"
      >
        Go to Dashboard
      </a>
    </section>
  );
}
