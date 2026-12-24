import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { ACHIEVEMENTS, EXPERIENCE, PERSON, PROJECTS } from '../data.js'

export default function ExperiencePage() {
  const trackRef = useRef(null)
  const fillRef = useRef(null)

  // Signature animation: fine vertical line constructs itself as you scroll
  useEffect(() => {
    const track = trackRef.current
    const fill = fillRef.current
    if (!track || !fill) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      fill.style.height = '100%'
      return undefined
    }

    let rafId = null
    const update = () => {
      const rect = track.getBoundingClientRect()
      const anchor = window.innerHeight * 0.6
      const pct = Math.min(1, Math.max(0, (anchor - rect.top) / Math.max(rect.height, 1)))
      fill.style.height = `${(pct * 100).toFixed(1)}%`
      rafId = null
    }

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <title>Experience — Krish Sharma</title>

      <article className="mx-auto max-w-editorial px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <header className="border-b border-rule pb-12">
          <p className="font-mono text-xs uppercase tracking-wider text-amber">
            Experience — Engineering Timeline
          </p>
          <h1 className="page-title mt-4 max-w-4xl text-ink">
            Roles, leadership &amp; what I built.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
            A chronological record of verified internships, leadership, startup engineering, and academic milestones.
          </p>
        </header>

        {/* Continuous Scroll-Linked Experimental Timeline */}
        <section ref={trackRef} className="relative mt-16 pl-8 sm:pl-12 lg:pl-16">
          <div aria-hidden="true" className="absolute bottom-2 left-2 top-2 w-px bg-rule lg:left-4">
            <div ref={fillRef} className="w-px bg-amber" style={{ height: '0%' }} />
          </div>

          <div className="divide-y divide-rule">
            {EXPERIENCE.map((item) => {
              const linked = item.projectSlug
                ? PROJECTS.find((p) => p.slug === item.projectSlug)
                : null

              return (
                <Reveal key={item.org}>
                  <article className="relative py-14 first:pt-0 last:pb-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-16 h-3 w-3 rounded-full border-2 border-amber bg-bg sm:-left-[45px] lg:-left-[53px]"
                      style={{ top: '2.25rem' }}
                    />

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                      {/* Large editorial date & role */}
                      <div className="lg:col-span-5">
                        <p className="font-display text-3xl font-bold tracking-tight text-amber sm:text-4xl">
                          {item.when}
                        </p>
                        <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
                          {item.title}
                        </h2>
                        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-steel">
                          {item.org}
                        </p>
                      </div>

                      {/* Detailed responsibilities, decisions & stack */}
                      <div className="space-y-5 lg:col-span-7">
                        <p className="max-w-[65ch] text-base leading-relaxed text-secondary">
                          {item.body}
                        </p>

                        {item.highlights?.length > 0 && (
                          <ul className="space-y-2.5 text-sm leading-relaxed text-ink sm:text-[15px]">
                            {item.highlights.map((h) => (
                              <li key={h} className="border-l border-[#e49e62]/70 pl-4">
                                {h}
                              </li>
                            ))}
                          </ul>
                        )}

                        {linked?.stack?.length > 0 && (
                          <p className="font-mono text-xs text-muted">
                            Stack: {linked.stack.join(' · ')}
                          </p>
                        )}

                        {linked && (
                          <div className="pt-2">
                            <Link
                              to={`/projects/${linked.slug}`}
                              className="editorial-link text-sm font-semibold"
                            >
                              Inspect {linked.name} case study →
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Recognition Band */}
        <section className="mt-16 border-t border-rule pt-16">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-amber">
                  Recognition
                </p>
                <h2 className="section-title mt-3 text-ink">
                  Verified achievements.
                </h2>
              </div>
              <Link to="/achievements" className="editorial-link self-start text-sm font-medium md:self-auto">
                Open achievements page →
              </Link>
            </div>

            <div className="mt-10 divide-y divide-rule border-y border-rule">
              {ACHIEVEMENTS.map((a) => (
                <div key={a.title} className="grid grid-cols-1 gap-3 py-8 lg:grid-cols-12 lg:items-baseline">
                  <p className="font-mono text-xs uppercase tracking-wider text-steel lg:col-span-3">
                    {a.year} · {a.context}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-ink lg:col-span-4">
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary lg:col-span-5">
                    {a.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href={PERSON.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Open Resume ↗
              </a>
              <Link to="/contact" className="btn-secondary">
                Get in touch
              </Link>
            </div>
          </Reveal>
        </section>
      </article>
    </>
  )
}
