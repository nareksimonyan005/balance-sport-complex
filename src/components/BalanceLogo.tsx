interface BalanceLogoProps {
  wordmarkAfterB: string;
  sublabel: string;
  ariaLabel: string;
  variant?: 'light' | 'dark';
}

export function BalanceLogo({
  wordmarkAfterB,
  sublabel,
  ariaLabel,
  variant = 'light',
}: BalanceLogoProps) {
  const isDark = variant === 'dark';
  const wordColor = isDark ? '#FFFFFF' : '#111111';
  const accentColor = isDark ? '#3DBE5C' : '#1F5A32';

  return (
    <a
      href="#top"
      aria-label={ariaLabel}
      className={`inline-flex flex-col items-start shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 ${
        isDark ? 'focus-visible:outline-[#3DBE5C]' : 'focus-visible:outline-[#1F5A32]'
      }`}
    >
      <span
        className={`inline-flex items-baseline leading-none select-none ${
          isDark ? 'text-[#FFFFFF]' : 'text-[#111111]'
        }`}
      >
        <svg
          width="19"
          height="23"
          viewBox="0 0 20 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0 relative top-[2px]"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 2.2C1 1.54 1.54 1 2.2 1H4.4C5.06 1 5.6 1.54 5.6 2.2V8.65C6.88 7.5 8.58 6.8 10.5 6.8C14.78 6.8 18.2 10.12 18.2 14.35C18.2 18.58 14.78 21.9 10.5 21.9C8.32 21.9 6.52 21.02 5.38 19.62V20.5C5.38 21.16 4.84 21.7 4.18 21.7H2.2C1.54 21.7 1 21.16 1 20.5V2.2ZM10.45 10.55C8.35 10.55 6.65 12.25 6.65 14.35C6.65 16.45 8.35 18.15 10.45 18.15C12.55 18.15 14.25 16.45 14.25 14.35C14.25 12.25 12.55 10.55 10.45 10.55Z"
            fill={wordColor}
          />
          <path d="M9.15 11.75L13.35 14.35L9.15 16.95V11.75Z" fill={accentColor} />
        </svg>
        <span className="text-[26px] font-extrabold tracking-[-0.04em] leading-none -ml-[1px]">
          {wordmarkAfterB}
        </span>
        <span
          aria-hidden="true"
          className={`inline-block w-[6px] h-[6px] rounded-full ml-[2px] mb-[1px] shrink-0 ${
            isDark ? 'bg-[#3DBE5C]' : 'bg-[#1F5A32]'
          }`}
        />
      </span>
      <span
        className={`text-[10px] font-medium tracking-[0.22em] leading-none mt-[4px] pl-[1px] lowercase ${
          isDark ? 'text-[#F2F0EB]/75' : 'text-[#111111]/70'
        }`}
      >
        {sublabel}
      </span>
    </a>
  );
}
