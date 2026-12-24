import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { InterestsConstellationSVG } from '../components/svg/SignatureSVGs.jsx'
import { ABOUT, EXPLORING, INTERESTS, PERSON, PROJECTS, SKILLS } from '../data.js'

export default function AboutPage() {
  return (
    <>
      <title>About — Krish Sharma</title>

      {/* 1. Asymmetric Dark Editorial Opening (no conventional left-photo/right-text) */}
      <article>
        <section className="mx-auto max-w-editorial px-5 pb-20 pt-28 sm:px-8 lg:px-12 lg:pb-28 lg:pt-36">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-wider text-amber">
              About — Profile &amp; Narrative
            </p>
            <h1 className="page-title mt-5 max-w-4xl text-ink">
              <span className="clip-reveal">
                <span className="clip-reveal-inner">Curious about how</span>
              </span>
              <span className="clip-reveal">
                <span className="clip-reveal-inner" style={{ transitionDelay: '80ms' }}>
                  software thinks, scales,
                </span>
              </span>
              <span className="clip-reveal">
                <span className="clip-reveal-inner text-amber" style={{ transitionDelay: '160ms' }}>
                  and earns trust.
                </span>
              </span>
            </h1>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <Reveal delay={120} className="lg:col-span-7">
              <p className="max-w-2xl text-lg leading-relaxed text-secondary sm:text-xl">
                {ABOUT.lead}
              </p>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Program
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    B.Tech CSE
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Period
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {PERSON.period}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    CGPA
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-amber">
                    {PERSON.cgpa}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={180} className="lg:col-span-5 lg:flex lg:justify-end">
              <figure className="relative max-w-xs">
                <img
                  src="/hero-bg.jpg"
                  alt="Krish Sharma illustrated artwork"
                  className="aspect-square w-full rounded-sm object-cover object-top"
                />
                <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
                  <span>{PERSON.location}</span>
                  <span>2024—2028</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* 2. Warm Off-White Editorial Narrative Band */}
        <section className="surface-editorial-light">
          <div className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <Reveal>
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#b56728]">
                    01 / Story
                  </p>
                  <h2 className="section-title mt-3">
                    From curiosity to end-to-end systems.
                  </h2>
                </div>
                <div className="max-w-[66ch] space-y-6 text-base leading-relaxed text-[#2b3445] sm:text-lg lg:col-span-8">
                  {ABOUT.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  <p>
                    At <strong className="font-semibold text-[#090d14]">{PERSON.university}</strong>, coursework gives me the theoretical backbone in computer science, while shipping projects like Verity, MemAge, E.D.G.E, The Covers, and GestALT lets me test those ideas against real constraints — latency, tenant isolation, noisy inputs, deterministic evaluation, and clear interfaces.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-16 grid grid-cols-1 gap-8 border-t light-rule pt-12 md:grid-cols-3">
                {ABOUT.principles.map((p) => (
                  <div key={p.number}>
                    <span className="font-mono text-xs text-[#b56728]">{p.number}</span>
                    <h3 className="mt-2 font-display text-xl font-semibold">
                      {p.title}
                    </h3>
                    <p className="light-muted mt-2.5 text-sm leading-relaxed">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Academic & Focus Matrix (Dark Surface) */}
        <section className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-wider text-amber">
                  02 / Interests &amp; Focus
                </p>
                <h2 className="section-title mt-3 max-w-xl text-ink">
                  What pulls my attention across software and AI.
                </h2>
              </div>
              <div className="rounded-2xl bg-[#0f1622]/55 p-4 lg:col-span-6">
                <InterestsConstellationSVG />
              </div>
            </div>

            <div className="mt-12 divide-y divide-rule border-y border-rule">
              {INTERESTS.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-3 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                >
                  <span className="font-mono text-xs text-amber lg:col-span-1">
                    {item.index}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-ink lg:col-span-5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary sm:text-base lg:col-span-6">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Skills linked directly to verified projects */}
          <Reveal>
            <div className="mt-20">
              <p className="font-mono text-xs uppercase tracking-wider text-amber">
                03 / Applied Stack
              </p>
              <h2 className="section-title mt-3 text-ink">
                Skills tied to shipped work.
              </h2>

              <div className="mt-10 divide-y divide-rule border-y border-rule">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.id}
                    className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                  >
                    <h3 className="font-display text-xl font-semibold text-ink lg:col-span-3">
                      {skill.name}
                    </h3>
                    <div className="lg:col-span-6">
                      <p className="text-sm text-secondary">{skill.summary}</p>
                      <p className="mt-2 font-mono text-xs text-steel">
                        {skill.items.join(' · ')}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 lg:col-span-3 lg:justify-end">
                      {skill.projects.map((slug) => {
                        const proj = PROJECTS.find((p) => p.slug === slug)
                        if (!proj) return null
                        return (
                          <Link
                            key={slug}
                            to={`/projects/${slug}`}
                            className="text-xs font-medium text-ink no-underline transition-colors hover:text-amber"
                          >
                            {proj.name} ↗
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Currently exploring & Ambitions */}
          <Reveal>
            <div className="mt-20 grid grid-cols-1 gap-10 border-t border-rule pt-14 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-wider text-amber">
                  04 / Looking Ahead
                </p>
                <h2 className="section-title mt-3 text-ink">
                  Currently exploring &amp; next steps.
                </h2>
              </div>
              <div className="space-y-6 lg:col-span-8">
                <p className="max-w-[65ch] text-base leading-relaxed text-secondary">
                  I&apos;m looking for software engineering and AI/ML internships where I can contribute to production systems, learn from experienced engineers, and deepen my work across retrieval pipelines, agent architectures, backend reliability, and AI-native security.
                </p>
                <div className="grid grid-cols-1 gap-6 border-t border-rule pt-6 sm:grid-cols-2">
                  {EXPLORING.items.map((item) => (
                    <div key={item.topic}>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {item.topic}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link to="/experience" className="btn-primary">
                    View experience →
                  </Link>
                  <Link to="/projects" className="btn-secondary">
                    Explore projects
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </article>
    </>
  )
}
