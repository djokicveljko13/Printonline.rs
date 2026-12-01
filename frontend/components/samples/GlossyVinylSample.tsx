// PVC folija, sjaj: grafika cvećare zalepljena na staklo izloga.
// Sjaj stoji stalno, a na hover preko stakla pređe odsjaj (samples.css).
export default function GlossyVinylSample() {
  return (
    <div className="glossy-window">
      <svg viewBox="0 0 300 260">
        <defs>
          <linearGradient id="glossy-shop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c241e" />
            <stop offset="1" stopColor="#5a4737" />
          </linearGradient>
          <radialGradient id="glossy-lamp">
            <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.8" />
            <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
          </radialGradient>
          <filter id="glossy-blur" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="1.3" />
          </filter>
        </defs>

        {/* Radnja iza stakla: malo mutna, kao da je dalje od oka. */}
        <rect width="300" height="260" fill="url(#glossy-shop)" />
        <g filter="url(#glossy-blur)">
          <rect x="10" y="98" width="118" height="4" fill="#211a15" />
          <rect x="10" y="148" width="118" height="4" fill="#211a15" />
          <rect x="22" y="80" width="12" height="18" fill="#8c7a66" />
          <rect x="44" y="85" width="10" height="13" fill="#a89580" />
          <rect x="68" y="78" width="14" height="20" fill="#7d6c5a" />
          <rect x="96" y="84" width="11" height="14" fill="#9a8770" />
          <rect x="28" y="132" width="13" height="16" fill="#8c7a66" />
          <rect x="58" y="135" width="10" height="13" fill="#a89580" />
          <rect x="88" y="130" width="14" height="18" fill="#7d6c5a" />
          <rect x="196" y="176" width="64" height="30" fill="#6b5847" />
          <circle cx="206" cy="160" r="17" fill="#d9a6a8" opacity="0.8" />
          <circle cx="228" cy="150" r="15" fill="#efd9cf" opacity="0.75" />
          <circle cx="248" cy="163" r="16" fill="#c98f95" opacity="0.75" />
          <circle cx="224" cy="172" r="13" fill="#e6c3bd" opacity="0.75" />
          <path d="M60 0 V24 M150 0 V14 M244 0 V28" stroke="#1a1512" strokeWidth="1.5" />
          <path
            d="M50 32 L54 24 H66 L70 32 Z M140 22 L144 14 H156 L160 22 Z M234 36 L238 28 H250 L254 36 Z"
            fill="#c9a060"
          />
          <circle cx="60" cy="38" r="24" fill="url(#glossy-lamp)" />
          <circle cx="150" cy="28" r="24" fill="url(#glossy-lamp)" />
          <circle cx="244" cy="42" r="24" fill="url(#glossy-lamp)" />
        </g>

        {/* Folija na staklu: talasi, grančice i ovalni znak sa imenom radnje. */}
        <path d="M0 188 C50 166 92 198 150 180 S252 158 300 174 V260 H0 Z" fill="#9fb8a8" />
        <path d="M0 204 C60 184 112 214 172 197 S262 181 300 195 V260 H0 Z" fill="#efe4d0" />
        <path d="M0 204 C60 184 112 214 172 197 S262 181 300 195" fill="none" stroke="#c9a45c" strokeWidth="1.2" />
        <path d="M0 220 C52 205 122 232 182 214 S272 203 300 213 V260 H0 Z" fill="#e3aeae" />
        <path d="M0 237 C72 222 132 247 202 232 S282 226 300 232 V260 H0 Z" fill="#3e6b60" />
        <g fill="#d8b66a">
          <circle cx="28" cy="246" r="1.3" />
          <circle cx="62" cy="240" r="1" />
          <circle cx="98" cy="251" r="1.3" />
          <circle cx="140" cy="244" r="1" />
          <circle cx="186" cy="240" r="1.3" />
          <circle cx="226" cy="248" r="1" />
          <circle cx="258" cy="241" r="1.3" />
          <circle cx="284" cy="250" r="1" />
          <circle cx="120" cy="226" r="1" />
          <circle cx="212" cy="224" r="1.2" />
        </g>
        <path d="M36 206 C33 174 40 144 56 116" fill="none" stroke="#6f8f7f" strokeWidth="1.4" strokeLinecap="round" />
        <g fill="#7d9c8b">
          <ellipse cx="30" cy="186" rx="7" ry="2.6" transform="rotate(-35 30 186)" />
          <ellipse cx="43" cy="171" rx="7" ry="2.6" transform="rotate(30 43 171)" />
          <ellipse cx="34" cy="154" rx="7" ry="2.6" transform="rotate(-40 34 154)" />
          <ellipse cx="50" cy="139" rx="7" ry="2.6" transform="rotate(35 50 139)" />
          <ellipse cx="45" cy="124" rx="6" ry="2.4" transform="rotate(-45 45 124)" />
        </g>
        <path d="M272 214 C274 196 268 182 258 170" fill="none" stroke="#c9a45c" strokeWidth="1.1" strokeLinecap="round" />
        <g fill="none" stroke="#c9a45c" strokeWidth="1">
          <ellipse cx="266" cy="196" rx="5.5" ry="2.2" transform="rotate(35 266 196)" />
          <ellipse cx="276" cy="186" rx="5.5" ry="2.2" transform="rotate(-30 276 186)" />
          <ellipse cx="262" cy="178" rx="5" ry="2" transform="rotate(40 262 178)" />
        </g>
        <ellipse cx="160" cy="92" rx="78" ry="60" fill="#f4ede1" stroke="#c9a45c" strokeWidth="2" />
        <text
          x="160"
          y="70"
          textAnchor="middle"
          className="font-heading"
          fontWeight="600"
          fontSize="9"
          letterSpacing="2.5"
          fill="#3f5a50"
        >
          CVEĆARA
        </text>
        <text x="160" y="106" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="38" fill="#2f4a42">
          Lala
        </text>
        <text x="160" y="125" textAnchor="middle" fontSize="8" letterSpacing="0.6" fill="#3f5a50">
          cveće · venčanja · pokloni
        </text>
        <path
          d="M160 144 C152 139 153 132 157 132.5 C158.6 132.7 159.6 134 160 135 C160.4 134 161.4 132.7 163 132.5 C167 132 168 139 160 144 Z"
          fill="#c9a45c"
        />

        {/* Ram izloga, preko svega. */}
        <rect x="5" y="5" width="290" height="250" fill="none" stroke="#2b2e31" strokeWidth="10" />
        <rect x="10.5" y="10.5" width="279" height="239" fill="none" stroke="#4a4e52" strokeWidth="1" />
      </svg>
      <span className="glossy-shine" />
      <span className="glossy-glare" />
    </div>
  );
}
