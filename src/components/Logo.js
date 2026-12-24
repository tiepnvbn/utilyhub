// The mark is a U and an H sharing the same two stems. The closed half below
// the crossbar is a lit window. src/app/icon.svg is the same drawing on a tile.
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 48 52" className={className} aria-hidden="true">
      <path d="M10 26h28v6a14 14 0 0 1-28 0z" fill="var(--accent)" />
      <path
        d="M10 4v28a14 14 0 0 0 28 0V4M10 24h28"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-9 w-auto" />
      <span className="font-sign text-[22px] leading-none">UtilyHub</span>
    </span>
  );
}
