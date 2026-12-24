import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { EdgeSignalSVG } from '../components/svg/SignatureSVGs.jsx'
import { PROJECTS } from '../data.js'

const SIGNAL_STEPS = [
  { id: 'checkin', label: 'Student Check-in', meta: '24 input signals', desc: 'Expo mobile client collects structured student check-in signals across role-aware screens.' },
  { id: 'api', label: 'Express API Layer', meta: '202 route handlers · JWT', desc: 'Authenticates requests, enforces student/mentor/admin role permissions, and persists state in MongoDB.' },
  { id: 'predict', label: 'Flask /predict', meta: 'RF + XGBoost ensemble', desc: 'Dedicated Python ML service evaluates the 24 signals with a RandomForest + XGBoost voting ensemble.' },
  { id: 'classify', label: 'Risk Classification', meta: 'Low · Moderate · High', desc: 'Outputs a risk tier and dispatches real-time socket updates and push notifications to mentors.' },
]

export default function EdgePage() {
  const project = PROJECTS.find((p) => p.slug === 'edge')
  const [stepIdx, setStepIdx] = useState(0)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return undefined
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % SIGNAL_STEPS.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  const active = SIGNAL_STEPS[stepIdx]

  return (
    <>
      <title>E.D.G.E — Krish Sharma</title>

      <article className="min-h-screen" style={{ background: 'linear-gradient(180deg, #1b0e0b 0%, #090d14 38%, #090d14 100%)' }}>
        <header className="mx-auto max-w-editorial px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-36">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-secondary no-underline transition-colors hover:text-[#d9785f]">
            ← All projects
          </Link>

          <p className="mt-8 font-mono text-xs uppercase tracking-wider text-[#d9785f]">
            03 · Mobile / ML Systems · Early Detection &amp; Guidance Engine
          </p>
          <h1 className="hero-title mt-3 text-ink">
            E.D.G.E<span className="text-[#d9785f]">.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary sm:text-2xl">
            {project.line}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#d9785f]/25 pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Role</dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Stack</dt>
              <dd className="mt-1 text-sm text-secondary">{project.stack.join(' · ')}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Source</dt>
              <dd className="mt-1">
                <a href={project.links[0][1]} target="_blank" rel="noopener noreferrer" className="editorial-link text-sm font-medium">
                  GitHub ↗
                </a>
              </dd>
            </div>
          </dl>
        </header>

        {/* Big verified numerical readout */}
        <section className="border-y border-[#d9785f]/20 bg-[#1a0f0c]/45">
          <div className="mx-auto grid max-w-editorial grid-cols-2 gap-8 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:px-12">
            {project.facts.map(([val, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-[#d9785f] sm:text-5xl">
                  {val}
                </p>
                <p className="mt-2 text-sm text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Signature animation: Signal Analysis */}
        <section className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-12 rounded-2xl bg-[#19100e]/85 p-5 sm:p-8">
            <EdgeSignalSVG />
          </div>

          <p className="font-mono text-xs uppercase tracking-wider text-[#d9785f]">
            Signal Analysis Sequence
          </p>
          <h2 className="section-title mt-2 text-ink">
            From mobile check-in to risk classification.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
            {SIGNAL_STEPS.map((s, idx) => {
              const isCurrent = idx === stepIdx
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  aria-pressed={isCurrent}
                  className={`border-t-2 p-5 text-left transition-colors ${
                    isCurrent
                      ? 'border-[#d9785f] bg-[#211310]'
                      : 'border-rule bg-[#0f1622]/40 hover:bg-[#0f1622]/80'
                  }`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#d9785f]">
                    0{idx + 1} · {s.meta}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-ink">
                    {s.label}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-l-2 border-[#d9785f] bg-[#160d0b]/70 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#d9785f]">
                {active.label}
              </p>
              <p className="mt-2 text-base leading-relaxed text-secondary">
                {active.desc}
              </p>
            </div>
            <div className="space-y-2 lg:col-span-4">
              {['Low', 'Moderate', 'High'].map((tier, i) => (
                <div key={tier} className="flex items-center gap-3">
                  <span className="w-20 font-mono text-xs text-muted">{tier}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: i === 2 ? '89.2%' : i === 1 ? '62%' : '32%',
                        backgroundColor: i === 2 ? '#d9785f' : i === 1 ? '#e49e62' : '#7eb896',
                        opacity: stepIdx === 3 ? 1 : 0.45,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Editorial Prose */}
        <div className="mx-auto max-w-editorial divide-y divide-rule border-t border-rule px-5 sm:px-8 lg:px-12">
          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Problem &amp; Motivation
              </h2>
              <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                <p>{project.problem}</p>
                <p>{project.whyItMatters}</p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Architecture &amp; ML Pipeline
              </h2>
              <p className="max-w-[66ch] text-base leading-relaxed text-secondary lg:col-span-8">
                {project.implementation}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Challenges, Limitations &amp; Honest Notes
              </h2>
              <ul className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.challenges.map((c) => (
                  <li key={c} className="border-l-2 border-[#d9785f] pl-4">{c}</li>
                ))}
                {project.notes.map((n) => (
                  <li key={n} className="border-l-2 border-rule pl-4">{n}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <nav className="mx-auto grid max-w-editorial grid-cols-1 gap-8 border-t border-rule px-5 py-14 sm:grid-cols-2 sm:px-8 lg:px-12">
          <Link to="/projects/memage" className="group no-underline">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">← Previous</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#e49e62]">MemAge</p>
          </Link>
          <Link to="/projects/the-covers" className="group no-underline sm:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Next case study →</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#7eb896]">The Covers</p>
          </Link>
        </nav>
      </article>
    </>
  )
}
