import { useState } from 'react'

/* ----------------------------------------------------------------
   Project-specific, data-grounded visualizers.
   Every visual explains the real architecture or numbers of that
   project — zero decorative 3D objects or generic repeated cards.
   ---------------------------------------------------------------- */

function VerityVisual({ color }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Hybrid Retrieval Pipeline
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          RRF · k = 60
        </span>
      </div>

      {/* Dual retrieval merging into rank fusion */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        <div className="space-y-3 sm:col-span-5">
          <div className="rounded-xl bg-[#0f1622]/80 px-4 py-3.5 ring-1 ring-white/10">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Dense Vector
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-ink">
              ChromaDB Top 12
            </p>
            <p className="mt-0.5 text-xs text-secondary">mistral-embed</p>
          </div>
          <div className="rounded-xl bg-[#0f1622]/80 px-4 py-3.5 ring-1 ring-white/10">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Lexical Match
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-ink">
              BM25 Top 12
            </p>
            <p className="mt-0.5 text-xs text-secondary">Tenant-scoped subset</p>
          </div>
        </div>

        <div className="flex items-center justify-center sm:col-span-2">
          <svg viewBox="0 0 80 60" className="h-12 w-16 rotate-90 sm:rotate-0" fill="none" aria-hidden="true">
            <path d="M4 12 C34 12, 42 30, 74 30" stroke={color} strokeWidth="1.75" strokeOpacity="0.85" />
            <path d="M4 48 C34 48, 42 30, 74 30" stroke="rgba(241,236,228,0.45)" strokeWidth="1.75" />
            <circle cx="74" cy="30" r="3.5" fill={color} />
          </svg>
        </div>

        <div className="rounded-xl bg-surface px-5 py-5 ring-1 ring-white/15 sm:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color }}>
            Top 5 Passages
          </p>
          <p className="mt-1 font-display text-xl font-semibold text-ink">
            Cited Answer or Ticket
          </p>
          <p className="mt-2 text-xs leading-relaxed text-secondary">
            Binary escalation gate backed by Supabase. Chunks split at 700 chars with 100 overlap.
          </p>
        </div>
      </div>
    </div>
  )
}

function MemAgeVisual({ color }) {
  const ops = [
    { key: 'ADD', desc: 'Store a novel fact into STM (20 slots) or MTM (100 slots).' },
    { key: 'UPDATE', desc: 'Revise an existing memory when newer information contradicts it.' },
    { key: 'DELETE', desc: 'Prune stale or invalidated facts from persistent memory.' },
    { key: 'NOOP', desc: 'Leave memory untouched when the incoming fact adds no value.' },
  ]
  const [active, setActive] = useState('ADD')
  const current = ops.find((o) => o.key === active) || ops[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Memory Controller Decisions
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          4 Scoring Signals
        </span>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Memory operations">
        {ops.map((op) => {
          const isSelected = op.key === active
          return (
            <button
              key={op.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(op.key)}
              className={`min-h-[40px] rounded-full px-4 font-mono text-xs font-medium tracking-wider transition-colors ${
                isSelected
                  ? 'text-[#090d14]'
                  : 'bg-white/5 text-secondary hover:bg-white/10 hover:text-ink'
              }`}
              style={isSelected ? { backgroundColor: color } : undefined}
            >
              {op.key}
            </button>
          )
        })}
      </div>

      <p className="min-h-[48px] text-sm leading-relaxed text-ink">
        <span className="font-mono text-xs uppercase tracking-wider" style={{ color }}>
          {current.key} —{' '}
        </span>
        {current.desc}
      </p>

      {/* Tiered store progression */}
      <div className="grid grid-cols-3 gap-3 border-t border-rule pt-5">
        <div>
          <p className="font-display text-2xl font-bold text-ink">20</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">STM Slots</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-ink">100</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">MTM Slots</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold" style={{ color }}>3 uses</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Promote to LTM</p>
        </div>
      </div>
    </div>
  )
}

function EdgeVisual({ color }) {
  const tiers = [
    { label: 'Low', width: '34%', tone: 'rgba(126,184,150,0.75)' },
    { label: 'Moderate', width: '64%', tone: 'rgba(228,158,98,0.85)' },
    { label: 'High', width: '89.2%', tone: color },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Ensemble Risk Classification
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          RF + XGBoost
        </span>
      </div>

      <div className="space-y-3.5">
        {tiers.map((tier) => (
          <div key={tier.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-ink">{tier.label} Risk Band</span>
              <span className="font-mono text-muted">Flask /predict</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full"
                style={{ width: tier.width, backgroundColor: tier.tone }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-rule pt-5">
        <div>
          <p className="font-display text-2xl font-bold text-ink">24</p>
          <p className="text-xs text-muted">Input signals</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-ink">202</p>
          <p className="text-xs text-muted">API handlers</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold" style={{ color }}>23</p>
          <p className="text-xs text-muted">Mobile screens</p>
        </div>
      </div>
    </div>
  )
}

function CoversVisual({ color }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Model &amp; Archive Footprint
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          Cricsheet Seeded
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-6">
        <div>
          <p className="font-display text-4xl font-bold" style={{ color }}>
            73.8%
          </p>
          <p className="mt-1 text-sm text-secondary">Match model accuracy (hold-out)</p>
        </div>
        <div>
          <p className="font-display text-4xl font-bold text-ink">1,025</p>
          <p className="mt-1 text-sm text-secondary">Players in similarity index</p>
        </div>
        <div>
          <p className="font-display text-3xl font-bold text-ink">9</p>
          <p className="mt-1 text-sm text-secondary">MongoDB models · 14 client pages</p>
        </div>
        <div>
          <p className="font-display text-3xl font-bold text-ink">R² 0.13</p>
          <p className="mt-1 text-sm text-secondary">Score model (rough estimate only)</p>
        </div>
      </div>
    </div>
  )
}

function GestaltVisual({ color }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Deterministic UI Scoring Engine
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          Browser-Only
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-secondary">Perception Score Range</span>
          <span className="font-display text-3xl font-bold" style={{ color }}>
            0 → 100
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[78%] rounded-full" style={{ backgroundColor: color }} />
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
          <span>Contrast check</span>
          <span>Target size</span>
          <span>Visual hierarchy</span>
          <span>10 s idle mentor</span>
        </div>
      </div>

      <div className="flex gap-10 border-t border-rule pt-5">
        <div>
          <p className="font-display text-2xl font-bold text-ink">27</p>
          <p className="text-xs text-muted">App routes</p>
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-ink">20</p>
          <p className="text-xs text-muted">Original JS games</p>
        </div>
      </div>
    </div>
  )
}

function DomeLinkVisual({ color }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Hackathon Recognition
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          CTO Role
        </span>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-5xl font-bold" style={{ color }}>
            2nd
          </p>
          <p className="mt-1 text-base font-medium text-ink">
            Quantumard National Hackathon 2026
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-5 text-sm text-secondary">
        <span>Homeowners</span>
        <span className="h-px w-8" style={{ backgroundColor: color }} />
        <span className="font-medium text-ink">DomeLink</span>
        <span className="h-px w-8" style={{ backgroundColor: color }} />
        <span>Architects</span>
      </div>
    </div>
  )
}

function ViscovaVisual({ color }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          Venture Status
        </span>
        <span className="font-mono text-xs" style={{ color }}>
          Private Repos
        </span>
      </div>
      <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
        AI-native application security.
      </p>
      <p className="text-sm leading-relaxed text-secondary">
        Co-founded startup with active product engineering hosted privately under the ViscovaAI organization on GitHub.
      </p>
    </div>
  )
}

export default function ProjectVisual({ slug, color }) {
  switch (slug) {
    case 'verity':
      return <VerityVisual color={color} />
    case 'memage':
      return <MemAgeVisual color={color} />
    case 'edge':
      return <EdgeVisual color={color} />
    case 'the-covers':
      return <CoversVisual color={color} />
    case 'gestalt':
      return <GestaltVisual color={color} />
    case 'domelink':
      return <DomeLinkVisual color={color} />
    case 'viscova':
      return <ViscovaVisual color={color} />
    default:
      return null
  }
}
