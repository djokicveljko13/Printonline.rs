// Uvod pri otvaranju sajta: na tamnoj podlozi se znak P iscrta kao da ga
// seče ploter, zelena tačka "kapne" u sredinu, pa se sve izbledi. Ukupno 1 s.
// Ceo pokret je u CSS-u (globals.css, klase intro-...), pa ovde nema JavaScript-a:
// uvod se sam skloni i kad JavaScript ne radi. Prikazuje se pri svakom punom
// učitavanju stranice; pri prelasku na drugu stranicu preko linka se ne ponavlja,
// jer layout ostaje isti. Ako su na uređaju isključene animacije, uvoda nema.
export default function SiteIntro() {
  return (
    <div className="site-intro ink-surface">
      {/* Znak iz logoa (printonline-logo-belo.svg), samo bez natpisa. */}
      <svg viewBox="20 6 80 112" className="intro-mark">
        <defs>
          {/* Maska otkriva krug postepeno: debela linija po sredini kruga se "iscrtava". */}
          <mask id="intro-ring-mask">
            <circle
              className="intro-ring-draw"
              cx="60"
              cy="46"
              r="27"
              fill="none"
              stroke="#fff"
              strokeWidth="20"
              pathLength={100}
              transform="rotate(180 60 46)"
            />
          </mask>
        </defs>

        {/* Krug slova P */}
        <path
          className="fill-white"
          fillRule="evenodd"
          mask="url(#intro-ring-mask)"
          d="M24 46 A36 36 0 1 1 60 82 A36 36 0 0 1 24 46 Z M42 46 A18 18 0 1 0 78 46 A18 18 0 1 0 42 46 Z"
        />
        {/* Nožica slova P */}
        <path className="intro-stem fill-white" d="M24 46 H42 V108 L24 114 Z" />
        {/* Zelena tačka u sredini */}
        <circle className="intro-dot fill-brand-light" cx="60" cy="46" r="8" />
      </svg>
    </div>
  );
}
