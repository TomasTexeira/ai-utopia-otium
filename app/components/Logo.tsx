// Wordmark "otium" — the dot of the "i" becomes a single, larger drop of light.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-display lowercase tracking-[0.08em] ${className}`}
      aria-label="otium"
    >
      <span>ot</span>
      <span className="relative inline-block" aria-hidden>
        <span style={{ visibility: "hidden" }}>i</span>
        <span className="absolute inset-x-0 bottom-0 text-center">ı</span>
        <span className="absolute left-1/2 top-[0.04em] h-[0.16em] w-[0.16em] -translate-x-1/2 rounded-full bg-oro" />
      </span>
      <span>um</span>
    </span>
  );
}

// Olive branch — two leaves and a stem, drawn in fine lines.
export function OliveBranch({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" stroke="currentColor" aria-hidden>
      <path d="M6 34C20 30 40 24 58 8" strokeWidth="1.1" strokeLinecap="round" />
      <path
        d="M40 19c4-7 11-9 11-9s-2 7-9 9c-1 .3-2 .1-2 0Z"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M26 25c2-7 9-10 9-10s-1 7-7 10c-1 .4-2 .2-2 0Z"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="58" cy="8" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
