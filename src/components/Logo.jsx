// The Alvida mark: a doorway (arch) with a small sun inside - a goodbye
// that is also a new beginning.
export function LogoMark({ size = 36 }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-[28%] bg-brand-gradient shadow-lg shadow-brand/30"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M6 27V16a10 10 0 0 1 20 0v11" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="16" cy="19" r="3.8" fill="#FFC15A" />
      </svg>
    </span>
  );
}

export default function Logo({ size = 36 }) {
  return (
    <span className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight">
      {/* <LogoMark size={size} /> */}
      {/* Alvida */}
      Vikram Farewell
    </span>
  );
}
