// Fototapeta: zid sa slikom u četiri trake; na hover se poslednja traka lepi (samples.css).
// Pejzaž je nacrtan jednom (u <defs>), a svaka traka preko <use> prikazuje svoj deo
// (viewBox kaže koji deo: prva traka 0–100, druga 100–200...).
export default function WallpaperSample() {
  return (
    <div className="wall">
      {/* Nevidljiv SVG samo sa crtežima koje trake i biljka koriste. */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="wall-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9cc3d8" />
            <stop offset="0.7" stopColor="#ead9b6" />
          </linearGradient>
          <g id="wall-landscape">
            <rect width="400" height="300" fill="url(#wall-sky)" />
            <circle cx="300" cy="112" r="26" fill="#fff1cf" />
            <path d="M0 175 L60 118 L105 150 L170 82 L230 140 L290 105 L350 150 L400 128 V300 H0 Z" fill="#8fa2b3" />
            <path d="M0 205 L80 160 L140 196 L215 150 L290 200 L360 170 L400 188 V300 H0 Z" fill="#5d7a6c" />
            <path d="M0 232 Q100 214 200 226 T400 222 V300 H0 Z" fill="#3f6152" />
            <rect y="262" width="400" height="38" fill="#7fa9b9" />
            <path
              d="M40 262 l10 -34 l10 34 Z M70 262 l8 -26 l8 26 Z M330 262 l11 -38 l11 38 Z M360 262 l8 -26 l8 26 Z"
              fill="#2c4a3e"
            />
          </g>
          {/* Biljka u saksiji, ispred tapete, da se vidi koliki je zid. */}
          <g id="wall-plant-drawing">
            <ellipse cx="20" cy="20" rx="4" ry="15" fill="#3f7d55" />
            <ellipse cx="13" cy="25" rx="3.5" ry="12" fill="#4f9466" transform="rotate(-28 13 25)" />
            <ellipse cx="27" cy="25" rx="3.5" ry="12" fill="#4f9466" transform="rotate(28 27 25)" />
            <rect x="8" y="35" width="24" height="4" rx="1" fill="#c97a52" />
            <path d="M10 39 H30 L27 56 H13 Z" fill="#b4643f" />
          </g>
        </defs>
      </svg>

      <div className="wall-strips">
        <svg viewBox="0 0 100 300" preserveAspectRatio="none">
          <use href="#wall-landscape" />
        </svg>
        <svg viewBox="100 0 100 300" preserveAspectRatio="none">
          <use href="#wall-landscape" />
        </svg>
        <svg viewBox="200 0 100 300" preserveAspectRatio="none">
          <use href="#wall-landscape" />
        </svg>
        <svg viewBox="300 0 100 300" preserveAspectRatio="none">
          <use href="#wall-landscape" />
        </svg>
      </div>
      <span className="wall-skirting" />
      <svg className="wall-plant" viewBox="0 0 40 56">
        <use href="#wall-plant-drawing" />
      </svg>
    </div>
  );
}
