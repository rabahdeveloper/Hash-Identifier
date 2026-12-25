import { useState, useMemo } from "react";
import { identifyHash } from "./data/hash_db";
import Header from "./components/Header";
import Title from "./components/Title";
import Footer from "./components/Footer";
import InfoFooter from "./components/InfoFooter";

export default function App() {
  const [hash, setHash] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => identifyHash(hash), [hash]);

  const handleIdentify = () => {
    setSubmitted(true);
  };

  const handleClear = () => {
    setHash("");
    setSubmitted(false);
  };

  const isValid = hash.trim().length > 0;
  const charCount = hash.trim().length;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans">
      {/* Header */}
      <Header />

      {/* Main */}
      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        {/* Title */}
        <Title />

        {/* Input card */}
        <div className="rounded-lg border border-neutral-800/80 bg-neutral-900/40 backdrop-blur-sm">
          <div className="p-4 border-b border-neutral-800/80 flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-neutral-500">
              Entrée
            </span>
            <span className="text-xs font-mono text-neutral-600">
              {charCount} caractères
            </span>
          </div>

          <textarea
            value={hash}
            onChange={(e) => {
              setHash(e.target.value);
              setSubmitted(false);
            }}
            placeholder="ex: 5d41402abc4b2a76b9719d911017c592"
            rows={4}
            spellCheck={false}
            className="w-full bg-transparent px-4 py-4 font-mono text-sm text-neutral-200 placeholder:text-neutral-700 resize-none outline-none"
          />

          <div className="px-4 py-3 border-t border-neutral-800/80 flex items-center justify-between gap-4">
            <button
              onClick={handleClear}
              className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
            >
              Effacer
            </button>
            <button
              onClick={handleIdentify}
              disabled={!isValid}
              className="px-4 py-2 text-xs font-medium rounded-md bg-neutral-100 text-neutral-950 hover:bg-white disabled:bg-neutral-800 disabled:text-neutral-600 disabled:cursor-not-allowed transition-colors"
            >
              Identifier
            </button>
          </div>
        </div>

        {/* Result */}
        {submitted && isValid && (
          <div className="mt-8 animate-[fadeIn_0.2s_ease-out]">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs uppercase tracking-widest text-neutral-500">
                Résultat
              </span>
              <div className="flex-1 h-px bg-neutral-800/80" />
            </div>

            {result.matches.length > 0 ? (
              <div className="space-y-2">
                {result.matches.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between px-4 py-3 rounded-lg border border-neutral-800/80 bg-neutral-900/40 hover:border-neutral-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-1 h-1 rounded-full bg-emerald-400/80" />
                      <span className="text-sm font-mono text-neutral-200">
                        {m.name}
                      </span>
                    </div>
                    <span className="text-xs text-neutral-500 font-mono">
                      {m.length} chars
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-4 py-6 rounded-lg border border-neutral-800/80 bg-neutral-900/40 text-center">
                <p className="text-sm text-neutral-500">
                  Aucun algorithme correspondant trouvé.
                </p>
                <p className="text-xs text-neutral-700 mt-1 font-mono">
                  Vérifiez le format ou la longueur du hash.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Info footer */}
        <InfoFooter />
      </main>

      {/* Footer */}
      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
