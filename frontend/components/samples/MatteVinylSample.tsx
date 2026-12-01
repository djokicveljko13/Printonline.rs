// PVC folija, mat: meni kafeterije na zidu. Bez sjaja;
// na hover svetlo pređe preko samo kao meka mrlja (samples.css).
export default function MatteVinylSample() {
  return (
    <div className="matte-menu">
      <svg viewBox="0 0 210 280">
        {/* Šolja sa parom */}
        <g fill="none" stroke="#efe6d2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M88 52 H118 V60 C118 70 112 76 103 76 C94 76 88 70 88 60 Z" />
          <path d="M118 56 C126 56 126 66 117 66" />
          <path d="M84 82 H122" />
          <path d="M97 44 C94 40 100 37 97 32 M105 44 C102 40 108 37 105 32" />
        </g>
        <text
          x="105"
          y="104"
          textAnchor="middle"
          className="font-heading"
          fontWeight="600"
          fontSize="10"
          letterSpacing="3"
          fill="#efe6d2"
          opacity="0.8"
        >
          KAFETERIJA
        </text>
        <text
          x="105"
          y="134"
          textAnchor="middle"
          className="font-heading"
          fontWeight="700"
          fontSize="32"
          letterSpacing="5"
          fill="#efe6d2"
        >
          ZRNO
        </text>
        <path d="M40 152 H95 M115 152 H170" stroke="#c9a45c" strokeWidth="1" />
        <rect x="101.5" y="148.5" width="7" height="7" transform="rotate(45 105 152)" fill="#c9a45c" />
        <g fontSize="11" fill="#efe6d2">
          <text x="34" y="182">Espreso</text>
          <text x="176" y="182" textAnchor="end">160</text>
          <text x="34" y="204">Kapućino</text>
          <text x="176" y="204" textAnchor="end">220</text>
          <text x="34" y="226">Topla čokolada</text>
          <text x="176" y="226" textAnchor="end">250</text>
          <text x="34" y="248">Limunada</text>
          <text x="176" y="248" textAnchor="end">230</text>
        </g>
        <text x="105" y="270" textAnchor="middle" fontSize="8" fill="#efe6d2" opacity="0.65">
          radno vreme 7–22 h
        </text>
      </svg>
      <span className="matte-light" />
    </div>
  );
}
