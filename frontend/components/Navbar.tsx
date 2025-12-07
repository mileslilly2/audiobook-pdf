export default function Navbar() {
  return (
    <header className="border-b border-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="/" className="font-bold text-lg">
          Audiobookify
        </a>
        <nav className="space-x-4 text-sm">
          <a href="/dashboard" className="hover:underline">
            Dashboard
          </a>
          <a href="/login" className="hover:underline">
            Login
          </a>
          <a href="#pricing" className="hover:underline">
            Pricing
          </a>
        </nav>
      </div>
    </header>
  );
}
