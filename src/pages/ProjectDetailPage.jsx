import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProjectVisual from '../components/ProjectVisual.jsx'
import { PROJECTS } from '../data.js'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const idx = PROJECTS.findIndex((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  if (idx === -1) {
    return (
      <>
        <title>Project not found — Krish Sharma</title>
        <section className="mx-auto max-w-editorial px-5 py-36 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-wider text-amber">404</p>
          <h1 className="page-title mt-3 text-ink">Project not found</h1>
          <p className="mt-4 max-w-md text-secondary">
            The requested case study doesn&apos;t exist. Browse all projects instead.
          </p>
          <Link to="/projects" className="btn-primary mt-8">
            Back to work
          </Link>
        </section>
      </>
    )
  }

  const project = PROJECTS[idx]
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <>
      <title>{`${project.name} — Krish Sharma`}</title>

      <article className="mx-auto max-w-editorial px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-secondary no-underline transition-colors hover:text-amber"
        >
          ← All projects
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-rule pb-12">
          <p className="font-mono text-xs uppercase tracking-wider" style={{ color: project.color }}>
            {project.index} · {project.category} · {project.year}
          </p>
          <h1 className="hero-title mt-3 text-ink">{project.name}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary sm:text-xl">
            {project.line}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-rule pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Role</dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Stack</dt>
              <dd className="mt-1 text-sm text-secondary">{project.stack.join(', ')}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Links</dt>
              <dd className="mt-1 flex flex-wrap gap-4">
                {project.links?.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm font-medium"
                  >
                    {label} ↗
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </header>

        {/* Custom project-specific visualization */}
        <section className="my-14 rounded-2xl bg-[#0f1622]/75 p-6 sm:p-10">
          <ProjectVisual slug={project.slug} color={project.color} />
        </section>

        {/* Facts strip */}
        {project.facts?.length > 0 && (
          <section className="grid grid-cols-2 gap-6 border-y border-rule py-10 lg:grid-cols-4">
            {project.facts.map(([val, label]) => (
              <div key={label}>
                <p
                  className="font-display text-3xl font-bold sm:text-4xl"
                  style={{ color: project.color }}
                >
                  {val}
                </p>
                <p className="mt-1.5 text-sm text-secondary">{label}</p>
              </div>
            ))}
          </section>
        )}

        {/* Editorial prose sections */}
        <div className="divide-y divide-rule">
          {project.overview && (
            <section className="grid grid-cols-1 gap-4 py-12 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Overview
              </h2>
              <p className="max-w-[66ch] text-base leading-relaxed text-secondary lg:col-span-8">
                {project.overview}
              </p>
            </section>
          )}

          {(project.problem || project.whyItMatters) && (
            <section className="grid grid-cols-1 gap-4 py-12 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Problem &amp; Context
              </h2>
              <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.problem && <p>{project.problem}</p>}
                {project.whyItMatters && (
                  <p className="font-medium text-ink">{project.whyItMatters}</p>
                )}
              </div>
            </section>
          )}

          {project.implementation && (
            <section className="grid grid-cols-1 gap-4 py-12 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Technical Implementation
              </h2>
              <p className="max-w-[66ch] text-base leading-relaxed text-secondary lg:col-span-8">
                {project.implementation}
              </p>
            </section>
          )}

          {project.pipeline?.length > 0 && (
            <section className="grid grid-cols-1 gap-6 py-12 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Workflow Architecture
              </h2>
              <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {project.pipeline.map((step, i) => (
                  <li key={step.t} className="border-t border-rule pt-4">
                    <span className="font-mono text-xs" style={{ color: project.color }}>
                      0{i + 1}
                    </span>
                    <p className="mt-1 font-display text-lg font-semibold text-ink">
                      {step.t}
                    </p>
                    <p className="mt-1 text-sm text-secondary">{step.s}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.challenges?.length > 0 && (
            <section className="grid grid-cols-1 gap-4 py-12 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Challenges &amp; Trade-offs
              </h2>
              <ul className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.challenges.map((item) => (
                  <li key={item} className="border-l-2 pl-4" style={{ borderColor: project.color }}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.notes?.length > 0 && (
            <section className="grid grid-cols-1 gap-4 py-12 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Honest Notes
              </h2>
              <ul className="max-w-[66ch] space-y-3 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.notes.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.color }}
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Next / Previous navigation */}
        <nav
          aria-label="Adjacent projects"
          className="mt-8 grid grid-cols-1 gap-8 border-t border-rule pt-10 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group no-underline"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              ← Previous project
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-ink transition-colors group-hover:text-amber sm:text-3xl">
              {prevProject.name}
            </p>
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group no-underline sm:text-right"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Next project →
            </p>
            <p className="mt-2 font-display text-2xl font-bold text-ink transition-colors group-hover:text-amber sm:text-3xl">
              {nextProject.name}
            </p>
          </Link>
        </nav>
      </article>
    </>
  )
}
