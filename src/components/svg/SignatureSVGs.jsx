/* Custom editorial SVG motion artwork — zero external animation dependencies. */

export function VerityFlowSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 720 240"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      {/* Subtle architectural coordinate guide */}
      <line x1="28" y1="120" x2="692" y2="120" stroke="rgba(127,166,201,0.12)" strokeWidth="1" />

      {/* Incoming documents (left) */}
      <g>
        <rect x="28" y="48" width="54" height="66" rx="4" stroke="#7fa6c9" strokeOpacity="0.65" strokeWidth="1.25" fill="rgba(127,166,201,0.06)" />
        <line x1="38" y1="66" x2="70" y2="66" stroke="#f1ece4" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="38" y1="78" x2="64" y2="78" stroke="#f1ece4" strokeOpacity="0.25" strokeWidth="1.2" />
        <line x1="38" y1="90" x2="68" y2="90" stroke="#7fa6c9" strokeOpacity="0.5" strokeWidth="1.2" />

        <rect x="42" y="128" width="54" height="66" rx="4" stroke="#7fa6c9" strokeOpacity="0.42" strokeWidth="1.25" fill="rgba(127,166,201,0.04)" />
        <line x1="52" y1="146" x2="84" y2="146" stroke="#f1ece4" strokeOpacity="0.32" strokeWidth="1.2" />
        <line x1="52" y1="158" x2="78" y2="158" stroke="#f1ece4" strokeOpacity="0.2" strokeWidth="1.2" />
        <text x="55" y="218" fill="#7f8ca3" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">DOCS</text>
      </g>

      {/* Chunking -> Dual Retrieval Paths */}
      <path d="M 82 81 C 140 81, 150 120, 198 120" stroke="rgba(127,166,201,0.35)" strokeWidth="1.2" />
      <path d="M 96 161 C 140 161, 150 120, 198 120" stroke="rgba(127,166,201,0.28)" strokeWidth="1.2" />
      <path d="M 82 81 C 140 81, 150 120, 198 120" stroke="#7fa6c9" strokeWidth="1.5" className="svg-flow" />

      {/* Chunking hub */}
      <rect x="198" y="96" width="84" height="48" rx="6" fill="#0f1c31" stroke="#7fa6c9" strokeWidth="1.4" />
      <text x="240" y="117" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">CHUNK</text>
      <text x="240" y="132" fill="#7fa6c9" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">700 / 100</text>

      {/* Branch to Dense ChromaDB + Lexical BM25 */}
      <path d="M 282 110 C 318 110, 326 64, 362 64" stroke="rgba(127,166,201,0.35)" strokeWidth="1.2" />
      <path d="M 282 110 C 318 110, 326 64, 362 64" stroke="#7fa6c9" strokeWidth="1.6" className="svg-flow" />

      <path d="M 282 130 C 318 130, 326 176, 362 176" stroke="rgba(241,236,228,0.25)" strokeWidth="1.2" />
      <path d="M 282 130 C 318 130, 326 176, 362 176" stroke="#f1ece4" strokeOpacity="0.65" strokeWidth="1.4" className="svg-flow-slow" />

      <rect x="362" y="38" width="102" height="52" rx="6" fill="#0f1c31" stroke="#7fa6c9" strokeWidth="1.25" />
      <text x="413" y="61" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">CHROMADB</text>
      <text x="413" y="76" fill="#7fa6c9" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">DENSE TOP 12</text>

      <rect x="362" y="150" width="102" height="52" rx="6" fill="#121826" stroke="rgba(241,236,228,0.45)" strokeWidth="1.2" />
      <text x="413" y="173" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">BM25</text>
      <text x="413" y="188" fill="#b7c0d0" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">LEXICAL TOP 12</text>

      {/* Convergence into RRF k=60 */}
      <path d="M 464 64 C 498 64, 502 120, 534 120" stroke="#7fa6c9" strokeOpacity="0.45" strokeWidth="1.2" />
      <path d="M 464 176 C 498 176, 502 120, 534 120" stroke="#f1ece4" strokeOpacity="0.3" strokeWidth="1.2" />
      <path d="M 464 64 C 498 64, 502 120, 534 120" stroke="#7fa6c9" strokeWidth="1.6" className="svg-flow" />

      <circle cx="552" cy="120" r="22" fill="#0f1c31" stroke="#7fa6c9" strokeWidth="1.5" />
      <circle cx="552" cy="120" r="28" stroke="#7fa6c9" strokeOpacity="0.28" strokeWidth="1" className="svg-pulse" />
      <text x="552" y="118" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">RRF</text>
      <text x="552" y="130" fill="#7fa6c9" fontFamily="IBM Plex Mono, monospace" fontSize="8" textAnchor="middle">k=60</text>

      {/* Output: Cited Answer OR Ticket Escalation */}
      <path d="M 574 112 L 626 78" stroke="#7fa6c9" strokeWidth="1.5" className="svg-flow" />
      <path d="M 574 128 L 626 164" stroke="#e49e62" strokeWidth="1.4" strokeDasharray="4 6" />

      <rect x="626" y="54" width="68" height="44" rx="5" fill="#10253f" stroke="#7fa6c9" strokeWidth="1.25" />
      <text x="660" y="74" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">CITED</text>
      <text x="660" y="87" fill="#7fa6c9" fontFamily="IBM Plex Mono, monospace" fontSize="8" textAnchor="middle">TOP 5</text>

      <rect x="626" y="142" width="68" height="44" rx="5" fill="#1d1812" stroke="#e49e62" strokeOpacity="0.7" strokeWidth="1.2" />
      <text x="660" y="162" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">TICKET</text>
      <text x="660" y="175" fill="#e49e62" fontFamily="IBM Plex Mono, monospace" fontSize="8" textAnchor="middle">ESCALATE</text>
    </svg>
  )
}

export function MemAgeNetworkSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 680 240"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      {/* Tier rings (STM -> MTM -> LTM) */}
      <ellipse cx="340" cy="120" rx="280" ry="96" stroke="rgba(228,158,98,0.14)" strokeWidth="1" strokeDasharray="3 7" />
      <ellipse cx="340" cy="120" rx="184" ry="70" stroke="rgba(228,158,98,0.26)" strokeWidth="1" />
      <ellipse cx="340" cy="120" rx="84" ry="42" stroke="rgba(228,158,98,0.52)" strokeWidth="1.25" />

      {/* Organic flowing links */}
      <path d="M 88 120 Q 170 62, 260 98 T 340 120" stroke="#e49e62" strokeOpacity="0.55" strokeWidth="1.4" className="svg-flow" />
      <path d="M 118 168 Q 200 182, 276 134 T 340 120" stroke="#f1ece4" strokeOpacity="0.32" strokeWidth="1.1" className="svg-flow-slow" />
      <path d="M 340 120 Q 430 82, 512 94 T 592 120" stroke="#e49e62" strokeOpacity="0.45" strokeWidth="1.3" className="svg-flow" />
      <path d="M 210 64 Q 290 48, 340 120" stroke="rgba(228,158,98,0.28)" strokeWidth="1" />
      <path d="M 468 176 Q 398 188, 340 120" stroke="rgba(228,158,98,0.24)" strokeWidth="1" strokeDasharray="3 5" />

      {/* Outer STM nodes (drifting) */}
      <g className="svg-float-a">
        <circle cx="88" cy="120" r="8" fill="#1b140d" stroke="#e49e62" strokeWidth="1.4" />
        <text x="88" y="144" fill="#b7c0d0" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">ADD</text>
      </g>
      <g className="svg-float-b">
        <circle cx="118" cy="168" r="6" fill="#1b140d" stroke="rgba(241,236,228,0.45)" strokeWidth="1.2" />
        <text x="118" y="190" fill="#7f8ca3" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">NOOP</text>
      </g>

      {/* Mid MTM nodes */}
      <circle cx="210" cy="64" r="9" fill="#1f160d" stroke="#e49e62" strokeWidth="1.4" />
      <text x="210" y="47" fill="#e49e62" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">UPDATE</text>

      <circle cx="468" cy="176" r="8" fill="#211210" stroke="#d9785f" strokeWidth="1.3" strokeDasharray="2 2" />
      <text x="468" y="198" fill="#d9785f" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">DELETE</text>

      <circle cx="512" cy="94" r="7" fill="#1f160d" stroke="#e49e62" strokeWidth="1.2" className="svg-pulse" />
      <circle cx="592" cy="120" r="6" fill="#1f160d" stroke="rgba(228,158,98,0.45)" strokeWidth="1.2" />

      {/* Center LTM core */}
      <circle cx="340" cy="120" r="24" fill="#23170b" stroke="#e49e62" strokeWidth="1.8" />
      <circle cx="340" cy="120" r="32" stroke="#e49e62" strokeOpacity="0.3" strokeWidth="1" className="svg-pulse" />
      <text x="340" y="117" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">LTM</text>
      <text x="340" y="130" fill="#e49e62" fontFamily="IBM Plex Mono, monospace" fontSize="8" textAnchor="middle">3+ USES</text>

      {/* Tier captions */}
      <text x="340" y="226" fill="#7f8ca3" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">
        STM (20)  ·  MTM (100)  ·  LTM PROMOTION
      </text>
    </svg>
  )
}

export function EdgeSignalSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 680 180"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      {/* Baseline grid */}
      <line x1="20" y1="90" x2="660" y2="90" stroke="rgba(217,120,95,0.14)" strokeWidth="1" />
      <line x1="20" y1="45" x2="660" y2="45" stroke="rgba(241,236,228,0.06)" strokeWidth="1" />
      <line x1="20" y1="135" x2="660" y2="135" stroke="rgba(241,236,228,0.06)" strokeWidth="1" />

      {/* Incoming behavioral waveform streams */}
      <path
        d="M 20 90 Q 70 30, 120 90 T 220 90 T 320 90 L 390 90"
        stroke="#d9785f"
        strokeWidth="1.8"
        className="svg-flow"
      />
      <path
        d="M 20 90 Q 65 130, 110 90 T 200 90 T 290 90 L 390 90"
        stroke="rgba(241,236,228,0.38)"
        strokeWidth="1.2"
        className="svg-flow-slow"
      />
      <path
        d="M 20 90 Q 85 52, 150 90 T 280 90 L 390 90"
        stroke="#e49e62"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />

      {/* Ensemble gate */}
      <rect x="390" y="54" width="110" height="72" rx="8" fill="#1e1210" stroke="#d9785f" strokeWidth="1.4" />
      <text x="445" y="84" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="10" textAnchor="middle">RF + XGB</text>
      <text x="445" y="100" fill="#d9785f" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor="middle">24 SIGNALS</text>

      {/* Output risk branches */}
      <path d="M 500 72 L 570 44" stroke="#7eb896" strokeWidth="1.4" />
      <path d="M 500 90 L 570 90" stroke="#e49e62" strokeWidth="1.4" />
      <path d="M 500 108 L 570 136" stroke="#d9785f" strokeWidth="1.8" className="svg-flow" />

      <circle cx="576" cy="44" r="5" fill="#7eb896" />
      <text x="592" y="48" fill="#b7c0d0" fontFamily="IBM Plex Mono, monospace" fontSize="10">LOW</text>

      <circle cx="576" cy="90" r="5" fill="#e49e62" />
      <text x="592" y="94" fill="#b7c0d0" fontFamily="IBM Plex Mono, monospace" fontSize="10">MODERATE</text>

      <circle cx="576" cy="136" r="6" fill="#d9785f" className="svg-pulse" />
      <text x="592" y="140" fill="#f1ece4" fontFamily="IBM Plex Mono, monospace" fontSize="10">HIGH RISK</text>
    </svg>
  )
}

export function CoversPitchSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 250"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      {/* Outfield boundary */}
      <ellipse
        cx="210"
        cy="125"
        rx="192"
        ry="110"
        stroke="#7eb896"
        strokeOpacity="0.42"
        strokeWidth="1.4"
        className="pitch-draw"
      />
      {/* 30-yard circle */}
      <ellipse
        cx="210"
        cy="125"
        rx="106"
        ry="62"
        stroke="#7eb896"
        strokeOpacity="0.52"
        strokeWidth="1"
        strokeDasharray="4 6"
        className="pitch-draw"
      />
      {/* 22-yard pitch */}
      <rect
        x="156"
        y="112"
        width="108"
        height="26"
        stroke="#f1ece4"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        className="pitch-draw"
      />
      <line x1="170" y1="106" x2="170" y2="144" stroke="#7eb896" strokeWidth="1.5" />
      <line x1="250" y1="106" x2="250" y2="144" stroke="#7eb896" strokeWidth="1.5" />

      {/* Fielder positioning dots */}
      {[
        [102, 86], [134, 170], [210, 48], [288, 76], [322, 146], [268, 196], [168, 192],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r="3.2"
          fill="#7eb896"
          fillOpacity="0.75"
        />
      ))}

      {/* Animated cricket ball trajectory arc */}
      <path
        d="M 164 125 Q 214 58, 344 92"
        stroke="#e49e62"
        strokeWidth="2"
        strokeLinecap="round"
        className="svg-ball-arc"
      />
      <circle cx="164" cy="125" r="3" fill="#e49e62" />
      <circle cx="256" cy="125" r="2.5" fill="#f1ece4" fillOpacity="0.7" />
      <circle cx="344" cy="92" r="4" fill="#e49e62" className="svg-pulse" />
    </svg>
  )
}

export function GestaltPerceptionSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full ${className}`}
    >
      {/* Closure circle implied by broken arcs */}
      <g className="svg-float-a">
        <path d="M 122 62 A 76 76 0 0 1 226 56" stroke="#b895d6" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g className="svg-float-b">
        <path d="M 244 148 A 76 76 0 0 1 132 164" stroke="#f1ece4" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Concentric alignment geometry */}
      <circle cx="180" cy="110" r="46" stroke="#b895d6" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 6" />
      <polygon
        points="180,72 214,132 146,132"
        stroke="#f1ece4"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        className="svg-draw-line"
      />
      <circle cx="180" cy="110" r="10" fill="#b895d6" fillOpacity="0.9" className="svg-pulse" />
      <line x1="68" y1="110" x2="292" y2="110" stroke="rgba(184,149,214,0.22)" strokeWidth="1" />
    </svg>
  )
}

export function InterestsConstellationSVG({ className = '' }) {
  const nodes = [
    { x: 90, y: 120, label: 'SWE' },
    { x: 195, y: 52, label: 'AI / ML' },
    { x: 310, y: 112, label: 'RAG & AGENTS' },
    { x: 225, y: 180, label: 'BACKEND' },
    { x: 420, y: 68, label: 'SECURITY' },
  ]
  return (
    <svg viewBox="0 0 500 220" fill="none" aria-hidden="true" className={`h-auto w-full ${className}`}>
      <path d="M90 120 L195 52 L310 112 L225 180 Z" stroke="rgba(228,158,98,0.25)" strokeWidth="1" />
      <path d="M195 52 L310 112 L420 68" stroke="#e49e62" strokeOpacity="0.55" strokeWidth="1.25" className="svg-flow-slow" />
      <path d="M90 120 L225 180 L310 112" stroke="#7fa6c9" strokeOpacity="0.45" strokeWidth="1.2" className="svg-flow" />
      {nodes.map((n, i) => (
        <g key={n.label}>
          <circle
            cx={n.x}
            cy={n.y}
            r={i === 2 ? 7 : 5}
            fill={i === 2 ? '#e49e62' : '#7fa6c9'}
            className={i === 2 ? 'svg-pulse' : ''}
          />
          <text
            x={n.x}
            y={n.y + (n.y > 140 ? 22 : -14)}
            fill="#b7c0d0"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            textAnchor="middle"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function MilestoneCurveSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 600 120" fill="none" aria-hidden="true" className={`h-auto w-full ${className}`}>
      <path
        d="M 20 96 C 160 92, 220 34, 340 48 C 440 58, 500 22, 580 26"
        stroke="rgba(228,158,98,0.25)"
        strokeWidth="1.5"
      />
      <path
        d="M 20 96 C 160 92, 220 34, 340 48 C 440 58, 500 22, 580 26"
        stroke="#e49e62"
        strokeWidth="1.8"
        className="svg-draw-line"
      />
      {[
        [20, 96, '2024'],
        [300, 46, 'SUMMER 2026'],
        [580, 26, '2026+'],
      ].map(([cx, cy, label], i) => (
        <g key={label}>
          <circle cx={cx} cy={cy} r={i === 2 ? 6 : 4.5} fill="#e49e62" className={i === 2 ? 'svg-pulse' : ''} />
          <text x={cx} y={cy + 20} fill="#7f8ca3" fontFamily="IBM Plex Mono, monospace" fontSize="9" textAnchor={i === 0 ? 'start' : i === 2 ? 'end' : 'middle'}>
            {label}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function SignalDispatchSVG({ className = '' }) {
  return (
    <svg viewBox="0 0 220 140" fill="none" aria-hidden="true" className={`h-auto w-full ${className}`}>
      <circle cx="110" cy="70" r="18" stroke="#e49e62" strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="110" cy="70" r="38" stroke="#e49e62" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5" className="svg-flow-slow" />
      <circle cx="110" cy="70" r="58" stroke="#7fa6c9" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="20" y1="70" x2="200" y2="70" stroke="rgba(241,236,228,0.1)" strokeWidth="1" />
      <circle cx="110" cy="70" r="5" fill="#e49e62" className="svg-pulse" />
    </svg>
  )
}
