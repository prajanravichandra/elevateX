// Elevate X wordmark — recreates the "EX" signature monogram + name + tagline.
export default function Logo({ compact = false, className = "" }) {
  return (
    <a href="#top" className={`group flex items-center gap-3 ${className}`}>
      {/* EX signature monogram */}
      <svg
        viewBox="0 0 64 56"
        className="h-9 w-9 shrink-0 text-cream transition-colors group-hover:text-ember"
        fill="none"
      >
        <text
          x="2"
          y="44"
          fontFamily="'Playfair Display', Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="46"
          fill="currentColor"
        >
          EX
        </text>
      </svg>
      <div className="leading-none">
        <div className="font-serif text-xl font-semibold tracking-tight text-cream">
          Elevate X
        </div>
        {!compact && (
          <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.35em] text-white/40">
            Build · Brand · Scale
          </div>
        )}
      </div>
    </a>
  );
}
