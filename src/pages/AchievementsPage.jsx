import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { MilestoneCurveSVG } from '../components/svg/SignatureSVGs.jsx'
import { ACHIEVEMENTS, PERSON } from '../data.js'

const EXHIBITS = [
  {
    number: '01',
    date: '2026',
    title: '2nd Place — Quantumard National Hackathon',
    role: 'Chief Technology Officer (CTO) · Team DomeLink',
    what: 'Team DomeLink placed second nationally with a marketplace connecting homeowners and architects.',
    contribution: 'Led technical direction across the React, TypeScript, Express, MongoDB, and React Three Fiber build.',
    why: 'Demonstrated product execution, full-stack architecture decisions, and team coordination under tight national competition timelines.',
    link: { label: 'Inspect DomeLink', to: '/projects/domelink' },
  },
  {
    number: '02',
    date: 'Summer 2026',
    title: 'AI/ML Engineering Internship — Quantumard',
    role: 'AI/ML Intern',
    what: 'Built Verity, a multi-tenant AI customer support and ticketing platform using hybrid RAG.',
    contribution: 'Implemented tenant-scoped dense + BM25 retrieval with reciprocal rank fusion (k = 60), cited Mistral answers, and Supabase escalation.',
    why: 'Delivered a grounded, production-oriented support architecture backed by 19 backend tests.',
    link: { label: 'Inspect Verity', to: '/projects/verity' },
  },
  {
    number: '03',
    date: '2024–2028',
    title: 'Academic Standing — 9.39 / 10 CGPA',
    role: 'B.Tech Computer Science & Engineering · VIT Chennai',
    what: 'Maintained a 9.39 / 10 CGPA across core computer science engineering coursework.',
    contribution: 'Balanced rigorous academics with applied engineering builds across AI/ML, mobile systems, and web platforms.',
    why: 'Reflects consistent engineering discipline and strong computer science fundamentals.',
    link: { label: 'About my journey', to: '/about' },
  },
]

export default function AchievementsPage() {
  return (
    <>
      <title>Achievements — Krish Sharma</title>

      <article className="mx-auto max-w-editorial px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <header className="pb-12">
          <p className="font-mono text-xs uppercase tracking-wider text-amber">
            Achievements — Curated Milestones
          </p>
          <h1 className="page-title mt-4 max-w-3xl text-ink">
            Verified recognition &amp; milestones.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary">
            Evidence-based outcomes from national hackathons, engineering internships, leadership, and academics — no filler badges.
          </p>
          <div className="mt-10 rounded-2xl bg-[#0f1622]/55 p-6">
            <MilestoneCurveSVG />
          </div>
        </header>

        <div className="divide-y divide-rule">
          {EXHIBITS.map((ex, idx) => (
            <Reveal key={ex.number} delay={idx * 60}>
              <section className="grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-amber">
                    {ex.number} · {ex.date}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {ex.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-steel">{ex.role}</p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      What happened
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                      {ex.what}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Contribution
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                      {ex.contribution}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Why it matters
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {ex.why}
                    </p>
                  </div>

                  <div className="sm:col-span-3">
                    <Link to={ex.link.to} className="editorial-link text-sm font-semibold">
                      {ex.link.label} →
                    </Link>
                  </div>
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        {/* Summary footer strip */}
        <section className="mt-6 flex flex-col gap-6 border-t border-rule pt-12 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-8">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.title}>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{a.year}</p>
                <p className="mt-0.5 text-sm font-medium text-ink">{a.title}</p>
              </div>
            ))}
          </div>
          <a href={PERSON.resume} target="_blank" rel="noopener noreferrer" className="btn-primary self-start sm:self-auto">
            Open Resume ↗
          </a>
        </section>
      </article>
    </>
  )
}
