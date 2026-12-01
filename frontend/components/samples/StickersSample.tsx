// Stikeri: tabak sa nalepnicama isečenim po konturi. Na hover se zvezda
// odlepi, a na tabaku ostane njen trag (samples.css).
// Svaka nalepnica je nacrtana tri puta, jedna preko druge: siva kontura reza,
// bela ivica i sama grafika.

const STAR =
  "M142 20 L149.35 37.89 L168.63 39.35 L153.89 51.86 L158.46 70.65 L142 60.5 L125.54 70.65 L130.11 51.86 L115.37 39.35 L134.65 37.89 Z";
const HEART =
  "M150 126 C126 110 128 88 142 90 C147 91 150 96 150 98 C150 96 153 91 158 90 C172 88 174 110 150 126 Z";

export default function StickersSample() {
  return (
    <div className="stickers-sheet">
      <svg viewBox="0 0 200 150">
        {/* Trag zvezde: ostaje na tabaku kad se zvezda odlepi. */}
        <path d={STAR} fill="none" stroke="#cfcfc8" strokeWidth="6.4" strokeLinejoin="round" />
        <path d={STAR} fill="#e7e7e2" stroke="#e7e7e2" strokeWidth="5" strokeLinejoin="round" />

        {/* Krug */}
        <g className="sticker">
          <circle cx="52" cy="46" r="27.6" fill="#cfcfc8" />
          <circle cx="52" cy="46" r="27" fill="#fff" />
          <circle cx="52" cy="46" r="22.5" fill="#0b7a3e" />
          <text x="52" y="51" fontSize="14" fill="#fff" textAnchor="middle">
            BIO
          </text>
        </g>

        {/* Pravougaonik */}
        <g className="sticker">
          <rect x="21.4" y="85.4" width="81.2" height="41.2" rx="10.6" fill="#cfcfc8" />
          <rect x="22" y="86" width="80" height="40" rx="10" fill="#fff" />
          <rect x="26" y="90" width="72" height="32" rx="7" fill="#ec5f86" />
          <text x="62" y="111" fontSize="15" fill="#fff" textAnchor="middle">
            NOVO
          </text>
        </g>

        {/* Srce */}
        <g className="sticker">
          <path d={HEART} fill="none" stroke="#cfcfc8" strokeWidth="6.4" strokeLinejoin="round" />
          <path d={HEART} fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
          <path d={HEART} fill="#e2483b" />
        </g>

        {/* Zvezda: ona se odlepi na hover. */}
        <g className="sticker sticker-star">
          <path d={STAR} fill="none" stroke="#cfcfc8" strokeWidth="6.4" strokeLinejoin="round" />
          <path d={STAR} fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
          <path d={STAR} fill="#f6c945" />
        </g>
      </svg>
    </div>
  );
}
