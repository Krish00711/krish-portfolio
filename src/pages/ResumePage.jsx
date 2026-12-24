import { Link } from 'react-router-dom'
import { ACHIEVEMENTS, EXPERIENCE, PERSON, PROJECTS, SKILLS } from '../data.js'

function getDriveId(url) {
  const match = url.match(/\/d\/([^/]+)/)
  return match ? match[1] : null
}

export default function ResumePage() {
  const fileId = getDriveId(PERSON.resume)
  const downloadUrl = fileId
    ? `https://drive.google.com/uc?export=download&id=${fileId}`
    : PERSON.resume

  const selectedProjects = PROJECTS.filter((p) =>
    ['verity', 'memage', 'edge', 'the-covers', 'gestalt', 'domelink'].includes(p.slug),
  )

  return (
    <>
      <title>Resume — Krish Sharma</title>

      <article className="resume-sheet mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 lg:pt-36">
        {/* Actions bar (hidden when printing) */}
        <div className="no-print flex flex-col gap-5 border-b border-rule pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-amber">
              Curriculum Vitae
            </p>
            <h1 className="page-title mt-2 text-ink">Resume</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Download PDF ↓
            </a>
            <a href={PERSON.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Open in Drive ↗
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-secondary"
            >
              Print
            </button>
          </div>
        </div>

        {/* ATS-friendly Editorial HTML Resume */}
        <div className="mt-10 space-y-10">
          {/* Header */}
          <header className="border-b border-rule pb-6">
            <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
              {PERSON.name}
            </h2>
            <p className="mt-1 text-base text-secondary">{PERSON.role}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted">
              <a href={`mailto:${PERSON.email}`} className="no-underline hover:text-ink">
                {PERSON.email}
              </a>
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-ink">
                github.com/Krish00711
              </a>
              <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="no-underline hover:text-ink">
                linkedin.com/in/krish-sharma-a4272b238
              </a>
              <span>{PERSON.location}</span>
            </div>
          </header>

          {/* Education */}
          <section>
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
              Education
            </h3>
            <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-display text-xl font-semibold text-ink">
                {PERSON.university}
              </p>
              <span className="font-mono text-xs text-muted">{PERSON.period}</span>
            </div>
            <p className="mt-1 text-sm text-secondary">
              {PERSON.degree} — CGPA: <strong className="text-ink">{PERSON.cgpa}</strong>
            </p>
          </section>

          {/* Experience */}
          <section className="border-t border-rule pt-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
              Experience &amp; Leadership
            </h3>
            <div className="mt-4 space-y-6">
              {EXPERIENCE.filter((e) => e.org !== 'VIT Chennai').map((item) => (
                <div key={item.org}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <p className="font-display text-lg font-semibold text-ink">
                      {item.title} — {item.org}
                    </p>
                    <span className="font-mono text-xs text-muted">{item.when}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="border-t border-rule pt-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
              Selected Projects
            </h3>
            <div className="mt-4 space-y-5">
              {selectedProjects.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link to={`/projects/${p.slug}`} className="font-display text-lg font-semibold text-ink no-underline hover:text-amber">
                      {p.name}
                    </Link>
                    <span className="font-mono text-xs text-muted">{p.stack.join(' · ')}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-secondary">{p.line}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="border-t border-rule pt-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
              Skills
            </h3>
            <dl className="mt-4 space-y-3">
              {SKILLS.map((s) => (
                <div key={s.id} className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                  <dt className="text-sm font-medium text-ink sm:col-span-4">{s.name}</dt>
                  <dd className="text-sm text-secondary sm:col-span-8">{s.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Achievements */}
          <section className="border-t border-rule pt-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber">
              Achievements
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-secondary">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title}>
                  <strong className="text-ink">{a.title}</strong> — {a.context} ({a.year})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </>
  )
}
