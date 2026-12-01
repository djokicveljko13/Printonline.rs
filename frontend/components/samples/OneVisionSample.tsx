// Perforirana folija (one vision): reklama picerije na zadnjem staklu dostavnog
// vozila. Rupice su prave (SVG maska). Spolja se kroz njih vidi tamna unutrašnjost;
// na hover se gleda iznutra: crna poleđina, a kroz rupice se vidi ulica (samples.css).
export default function OneVisionSample() {
  return (
    <>
      <div className="ov-van">
        <svg viewBox="0 0 300 240">
          <defs>
            <linearGradient id="ov-body" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#d9d9d4" />
              <stop offset="0.5" stopColor="#f7f7f4" />
              <stop offset="1" stopColor="#d3d3ce" />
            </linearGradient>
            <linearGradient id="ov-ad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a8231b" />
              <stop offset="1" stopColor="#e0562a" />
            </linearGradient>
            <clipPath id="ov-window">
              <rect x="56" y="42" width="188" height="82" rx="10" />
            </clipPath>
            {/* Rupice: crni krugovi u maski su mesta gde folije nema. */}
            <pattern id="ov-dots" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.15" fill="black" />
            </pattern>
            <mask id="ov-holes">
              <rect x="56" y="42" width="188" height="82" fill="white" />
              <rect x="56" y="42" width="188" height="82" fill="url(#ov-dots)" />
            </mask>
          </defs>

          {/* Senka i točkovi */}
          <ellipse cx="150" cy="226" rx="122" ry="7" fill="#000" opacity="0.16" />
          <rect x="54" y="198" width="34" height="27" rx="5" fill="#1f1f1f" />
          <rect x="212" y="198" width="34" height="27" rx="5" fill="#1f1f1f" />

          {/* Dostavno vozilo, pozadi */}
          <path d="M40 200 V72 C40 46 56 30 82 28 H218 C244 30 260 46 260 72 V200 Z" fill="url(#ov-body)" />
          <rect x="130" y="32" width="40" height="4" rx="2" fill="#c8362f" />
          <rect x="42" y="118" width="10" height="56" rx="4" fill="#c8362f" />
          <rect x="248" y="118" width="10" height="56" rx="4" fill="#c8362f" />
          <rect x="44" y="122" width="3" height="48" rx="1.5" fill="#e8746b" />
          <rect x="250" y="122" width="3" height="48" rx="1.5" fill="#e8746b" />
          <rect x="134" y="138" width="32" height="6" rx="3" fill="#bdbdb8" />
          <rect x="112" y="156" width="76" height="20" rx="2" fill="#fff" stroke="#b5b5b0" />
          <rect x="112" y="156" width="9" height="20" rx="2" fill="#1f4fa0" />
          <text x="155" y="170" textAnchor="middle" fontWeight="600" fontSize="10" fill="#2a2a2a">
            JA 2008-GD
          </text>
          <rect x="34" y="190" width="232" height="16" rx="5" fill="#3a3a3a" />

          {/* Zadnje staklo sa one vision folijom */}
          <g clipPath="url(#ov-window)">
            {/* Ulica iza vozila: vidi se samo iznutra, kroz rupice. */}
            <svg x="56" y="42" width="188" height="82" viewBox="0 0 300 200" preserveAspectRatio="xMidYMax slice">
              <rect width="300" height="200" fill="#cfe4f0" />
              <circle cx="238" cy="42" r="18" fill="#fff4cc" />
              <rect x="0" y="72" width="70" height="128" fill="#b4c2ca" />
              <rect x="74" y="38" width="60" height="162" fill="#9caeb9" />
              <rect x="138" y="90" width="80" height="110" fill="#c2ccd2" />
              <rect x="222" y="62" width="78" height="138" fill="#a8b7c0" />
              <circle cx="46" cy="148" r="26" fill="#5f9a6e" />
              <rect x="43" y="160" width="6" height="22" fill="#6b5a45" />
              <rect y="176" width="300" height="24" fill="#8d8d88" />
              <rect x="170" y="160" width="54" height="20" rx="6" fill="#d9533f" />
            </svg>
            {/* Spolja se kroz rupice vidi tamna unutrašnjost vozila. */}
            <rect className="ov-inside" x="56" y="42" width="188" height="82" fill="#2b2b2b" />
            <g mask="url(#ov-holes)">
              {/* Poleđina folije je crna. */}
              <rect x="56" y="42" width="188" height="82" fill="#111" />
              {/* Štampa: reklama picerije. */}
              <g className="ov-print">
                <rect x="56" y="42" width="188" height="82" fill="url(#ov-ad)" />
                <circle cx="210" cy="84" r="31" fill="#e7b25a" />
                <circle cx="210" cy="84" r="26" fill="#d0442a" />
                <g fill="#f5d88a">
                  <circle cx="202" cy="76" r="5" />
                  <circle cx="218" cy="80" r="6" />
                  <circle cx="208" cy="92" r="5.5" />
                  <circle cx="221" cy="94" r="4" />
                  <circle cx="198" cy="90" r="4" />
                </g>
                <g fill="#8f2219">
                  <circle cx="214" cy="71" r="3.6" />
                  <circle cx="200" cy="82" r="3.4" />
                  <circle cx="223" cy="87" r="3.2" />
                  <circle cx="209" cy="99" r="3.4" />
                </g>
                <ellipse cx="206" cy="84" rx="3.2" ry="1.6" transform="rotate(30 206 84)" fill="#3f8a3a" />
                <ellipse cx="217" cy="99" rx="3" ry="1.5" transform="rotate(-20 217 99)" fill="#3f8a3a" />
                <text x="68" y="69" className="font-heading" fontWeight="600" fontSize="9" letterSpacing="2" fill="#ffe9c7">
                  PICERIJA
                </text>
                <text x="67" y="96" className="font-heading" fontWeight="700" fontSize="25" fill="#fff">
                  Ognjište
                </text>
                <text x="68" y="112" fontWeight="600" fontSize="9" fill="#ffe9c7">
                  dostava do vrata
                </text>
              </g>
            </g>
            {/* Blag odsjaj stakla */}
            <path d="M56 42 H128 L92 124 H56 Z" fill="#fff" opacity="0.06" />
          </g>
          <rect x="56" y="42" width="188" height="82" rx="10" fill="none" stroke="#2a2a2a" strokeWidth="3" />
        </svg>
      </div>
      <span className="ov-label">pogled iznutra</span>
    </>
  );
}
