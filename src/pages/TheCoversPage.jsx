import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { CoversPitchSVG } from '../components/svg/SignatureSVGs.jsx'
import { PROJECTS } from '../data.js'

export default function TheCoversPage() {
  const project = PROJECTS.find((p) => p.slug === 'the-covers')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <>
      <title>The Covers — Krish Sharma</title>

      <article className="min-h-screen" style={{ background: 'linear-gradient(180deg, #091a12 0%, #090d14 40%, #090d14 100%)' }}>
        <header className="mx-auto max-w-editorial px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-36">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-secondary no-underline transition-colors hover:text-[#7eb896]">
            ← All projects
          </Link>

          <p className="mt-8 font-mono text-xs uppercase tracking-wider text-[#7eb896]">
            04 · Data / ML Platform · Test Cricket Intelligence
          </p>
          <h1 className="hero-title mt-3 text-ink">
            The Covers<span className="text-[#7eb896]">.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary sm:text-2xl">
            {project.line}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#7eb896]/25 pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Role</dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Stack</dt>
              <dd className="mt-1 text-sm text-secondary">{project.stack.join(' · ')}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Links</dt>
              <dd className="mt-1 flex flex-wrap gap-5">
                {project.links.map(([label, href]) => (
                  <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="editorial-link text-sm font-medium">
                    {label} ↗
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        {/* Signature Visual: Cricket Pitch Geometry + Broadcast Scoreboard Stats */}
        <section className="border-y border-[#7eb896]/20 bg-[#0b1912]/55">
          <div className="mx-auto grid max-w-editorial grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#7eb896]">
                Match &amp; Pitch Geometry
              </p>
              <CoversPitchSVG className="mt-6" />
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:col-span-7">
              {project.facts.map(([val, label]) => (
                <div key={label} className="border-t border-[#7eb896]/35 pt-4">
                  <p className="font-display text-4xl font-bold text-[#7eb896] sm:text-5xl">
                    {val}
                  </p>
                  <p className="mt-1.5 text-sm text-secondary">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deep Editorial Sections */}
        <div className="mx-auto max-w-editorial divide-y divide-rule px-5 sm:px-8 lg:px-12">
          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Motivation &amp; User Needs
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
                Platform Architecture
              </h2>
              <div className="max-w-[66ch] space-y-6 text-base leading-relaxed text-secondary lg:col-span-8">
                <p>{project.implementation}</p>
                <ol className="grid grid-cols-1 gap-4 border-t border-rule pt-6 sm:grid-cols-2 lg:grid-cols-3">
                  {project.pipeline.map((step, i) => (
                    <li key={step.t}>
                      <span className="font-mono text-xs text-[#7eb896]">0{i + 1}</span>
                      <p className="mt-1 font-display text-lg font-semibold text-ink">{step.t}</p>
                      <p className="mt-0.5 text-xs text-muted">{step.s}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Data Quality &amp; Honest Notes
              </h2>
              <ul className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.challenges.map((c) => (
                  <li key={c} className="border-l-2 border-[#7eb896] pl-4">{c}</li>
                ))}
                {project.notes.map((n) => (
                  <li key={n} className="border-l-2 border-rule pl-4">{n}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <nav className="mx-auto grid max-w-editorial grid-cols-1 gap-8 border-t border-rule px-5 py-14 sm:grid-cols-2 sm:px-8 lg:px-12">
          <Link to="/projects/edge" className="group no-underline">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">← Previous</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#d9785f]">E.D.G.E</p>
          </Link>
          <Link to="/projects/gestalt" className="group no-underline sm:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Next case study →</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#b895d6]">GestALT</p>
          </Link>
        </nav>
      </article>
    </>
  )
}
