export function CeilingEmblem({className = 'h-6 w-6'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="5.5" width="27" height="21" stroke="currentColor" strokeWidth="1.25" />
      <rect x="7.5" y="10.5" width="17" height="11" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M2.5 5.5L7.5 10.5M29.5 5.5L24.5 10.5M2.5 26.5L7.5 21.5M29.5 26.5L24.5 21.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}
