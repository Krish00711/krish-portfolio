import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { GestaltPerceptionSVG } from '../components/svg/SignatureSVGs.jsx'
import { PROJECTS } from '../data.js'

export default function GestaltPage() {
  const project = PROJECTS.find((p) => p.slug === 'gestalt')
  const [highContrast, setHighContrast] = useState(true)
  const [relaxedSpacing, setRelaxedSpacing] = useState(true)
  const [strongWeight, setStrongWeight] = useState(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  // Deterministic demonstration reflecting GestALT's contrast/hierarchy concept
  const specimenScore =
    (highContrast ? 40 : 12) +
    (relaxedSpacing ? 30 : 14) +
    (strongWeight ? 30 : 16)

  return (
    <>
      <title>GestALT — Krish Sharma</title>

      <article className="min-h-screen" style={{ background: 'linear-gradient(180deg, #160f21 0%, #090d14 38%, #090d14 100%)' }}>
        <header className="mx-auto max-w-editorial px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-36">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-secondary no-underline transition-colors hover:text-[#b895d6]">
            ← All projects
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#b895d6]">
                05 · EdTech / UI &amp; UX · Browser-Only
              </p>
              <h1 className="hero-title mt-3 text-ink">
                GestALT<span className="text-[#b895d6]">.</span>
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary sm:text-2xl">
                {project.line}
              </p>
            </div>
            <div className="hidden lg:col-span-4 lg:block">
              <GestaltPerceptionSVG />
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#b895d6]/25 pt-7 sm:grid-cols-3">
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

        {/* Contrasting light editorial band: Perception in Motion */}
        <section className="surface-editorial-light">
          <div className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6f48a3]">
                  Perception in Motion
                </p>
                <h2 className="section-title mt-2">
                  Experience hierarchy, contrast &amp; spacing.
                </h2>
              </div>
              <p className="font-display text-4xl font-bold text-[#6f48a3]">
                {specimenScore} / 100
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: 'Contrast', active: highContrast, toggle: () => setHighContrast((v) => !v) },
                { label: 'Spacing', active: relaxedSpacing, toggle: () => setRelaxedSpacing((v) => !v) },
                { label: 'Weight Hierarchy', active: strongWeight, toggle: () => setStrongWeight((v) => !v) },
              ].map((ctrl) => (
                <button
                  key={ctrl.label}
                  type="button"
                  onClick={ctrl.toggle}
                  aria-pressed={ctrl.active}
                  className={`min-h-[42px] rounded-full px-4 text-sm font-medium transition-colors ${
                    ctrl.active
                      ? 'bg-[#6f48a3] text-white'
                      : 'border border-black/20 bg-transparent text-[#2b3445]'
                  }`}
                >
                  {ctrl.label}: {ctrl.active ? 'On' : 'Flawed'}
                </button>
              ))}
            </div>

            <div className="mt-8 border-t light-rule pt-8 transition-all duration-300">
              <p
                className="font-display text-3xl sm:text-5xl transition-all duration-300"
                style={{
                  fontWeight: strongWeight ? 700 : 400,
                  letterSpacing: relaxedSpacing ? '-0.025em' : '0.06em',
                  color: highContrast ? '#090d14' : '#b7b3ab',
                }}
              >
                Readable interfaces are built, not guessed.
              </p>
              <p
                className="mt-4 max-w-2xl text-base transition-all duration-300"
                style={{
                  lineHeight: relaxedSpacing ? 1.7 : 1.15,
                  color: highContrast ? '#2b3445' : '#c6c2ba',
                }}
              >
                Illustrative specimen showing how GestALT treats visual perception as deterministic checks across contrast, target size, and hierarchy.
              </p>
            </div>
          </div>
        </section>

        {/* Verified Numbers & Prose */}
        <section className="mx-auto max-w-editorial px-5 py-14 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-8 border-b border-rule pb-12 lg:grid-cols-4">
            {project.facts.map(([val, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-[#b895d6] sm:text-4xl">
                  {val}
                </p>
                <p className="mt-1.5 text-sm text-secondary">{label}</p>
              </div>
            ))}
          </div>

          <div className="divide-y divide-rule">
            <Reveal>
              <div className="grid grid-cols-1 gap-6 py-12 lg:grid-cols-12">
                <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                  Concept &amp; Motivation
                </h2>
                <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                  <p>{project.problem}</p>
                  <p>{project.whyItMatters}</p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid grid-cols-1 gap-6 py-12 lg:grid-cols-12">
                <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                  Architecture &amp; Notes
                </h2>
                <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                  <p>{project.implementation}</p>
                  <p className="border-l-2 border-[#b895d6] pl-4">{project.notes[0]}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <nav className="mx-auto grid max-w-editorial grid-cols-1 gap-8 border-t border-rule px-5 py-14 sm:grid-cols-2 sm:px-8 lg:px-12">
          <Link to="/projects/the-covers" className="group no-underline">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">← Previous</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#7eb896]">The Covers</p>
          </Link>
          <Link to="/projects/domelink" className="group no-underline sm:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Additional highlight →</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#e6b86a]">DomeLink</p>
          </Link>
        </nav>
      </article>
    </>
  )
}
