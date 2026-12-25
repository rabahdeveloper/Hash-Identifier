function Header() {
  return (
    <header className="border-b border-neutral-800/80">
      <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
          <span className="text-sm font-medium tracking-tight text-neutral-300">
            hash<span className="text-neutral-500">.id</span>
          </span>
        </div>
        <span className="text-xs text-neutral-600 font-mono">v1.0</span>
      </div>
    </header>
  );
}

export default Header;
