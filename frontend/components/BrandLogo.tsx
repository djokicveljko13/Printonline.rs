type BrandLogoProps = {
  variant?: "light" | "dark";
};

// Čist vektorski logo PrintOnline (znak P sa zelenom rolnom u oznakama za sečenje + natpis).
export default function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";
  const inkColor = isDark ? "#FFFFFF" : "#121212";

  return (
    <span className="flex items-center gap-3">
      <svg width="42" height="39" viewBox="0 0 56 52" fill="none" className="shrink-0">
        <path
          d="M4 13V4H13M43 4H52V13M4 39V48H13M43 48H52V39"
          stroke={inkColor}
          strokeWidth="2.6"
          strokeLinecap="square"
        />
        <rect x="33" y="9" width="12.5" height="26.5" fill="#0B7A3E" />
        <path d="M21.5 36H31L32.2 38H46.5V41A4 4 0 0 1 42.5 45H21.5Z" fill="#0B7A3E" />
        <path d="M23 16.2H30.5A4.9 4.9 0 0 1 30.5 25.6H23Z" fill="#45C97C" />
        <path
          d="M11.2 45V35.2C11.2 31.4 12.8 28.8 15.5 27.6V31.2C14.1 32.2 13.5 33.6 13.5 35.4V45Z"
          fill="#45C97C"
        />
        <path
          d="M15 25.5V9H30.5A12 12 0 0 1 30.5 33H22V45H15V34A7 7 0 0 1 22 27H30.5A6 6 0 0 0 30.5 15H22V25.5Z"
          fill={inkColor}
        />
      </svg>

      <span className="flex flex-col">
        <span
          className={`font-heading text-[24px] leading-6 font-bold tracking-tight ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          Print<span className={isDark ? "text-brand-light" : "text-brand"}>Online</span>
        </span>
        <span
          className={`mt-1 text-[11px] leading-3 ${
            isDark ? "text-on-dark-subtle" : "text-ink-muted"
          }`}
        >
          by Grafo dizajn
        </span>
      </span>
    </span>
  );
}
