export function LogoMark({ size = 24, ...rest }: { size?: number } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      strokeWidth={3.2}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path className="mark-stroke" stroke="currentColor" d="M6 5 C5.6 12 6.6 20 6 27" />
      <path className="mark-stroke" stroke="currentColor" d="M12.8 4.5 C13.3 12 12.3 20 12.8 27" />
      <path className="mark-stroke" stroke="currentColor" d="M19.6 5 C19.1 12 20.1 20 19.6 27.5" />
      <path className="mark-stroke" stroke="currentColor" d="M26.4 4.5 C26.9 12 25.9 20 26.4 27" />
      <path className="mark-stroke mark-last" d="M2 21.5 C10 18.5 21 14.5 30 10" />
    </svg>
  );
}

export function Wordmark() {
  return <span className="brand-word">una más</span>;
}

export function Logo() {
  return (
    <span className="brand">
      <LogoMark className="brand-logo" size={28} />
      <Wordmark />
    </span>
  );
}
