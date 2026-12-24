import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProjectVisual from '../components/ProjectVisual.jsx'
import {
  CoversPitchSVG,
  EdgeSignalSVG,
  GestaltPerceptionSVG,
  MemAgeNetworkSVG,
  SignalDispatchSVG,
  VerityFlowSVG,
} from '../components/svg/SignatureSVGs.jsx'
import {
  ABOUT,
  ACHIEVEMENTS,
  EXPERIENCE,
  EXPLORING,
  INTERESTS,
  PERSON,
  PROJECTS,
} from '../data.js'

const PRIMARY_SLUGS = ['verity', 'memage', 'edge', 'the-covers', 'gestalt']

export default function HomePage() {
  const heroBgRef = useRef(null)
  const timelineRef = useRef(null)
  const timelineFillRef = useRef(null)

  const primaryProjects = PRIMARY_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug),
  ).filter(Boolean)

  // Subtle restrained mouse-responsive depth on desktop hero background
  useEffect(() => {
    const el = heroBgRef.current
    if (!el) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (reducedMotion || !finePointer) return undefined

    let rafId = null
    let tx = 0
    let ty = 0
    let x = 0
    let y = 0

    const onMove = (e) => {
      tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * -14
      ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * -10
      if (rafId === null) rafId = window.requestAnimationFrame(tick)
    }

    const tick = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Scroll-linked timeline line fill
  useEffect(() => {
    const section = timelineRef.current
    const fill = timelineFillRef.current
    if (!section || !fill) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      fill.style.height = '100%'
      return undefined
    }

    let rafId = null
    const update = () => {
      const rect = section.getBoundingClientRect()
      const viewMid = window.innerHeight * 0.65
      const progress = Math.min(
        1,
        Math.max(0, (viewMid - rect.top) / Math.max(rect.height, 1)),
      )
      fill.style.height = `${(progress * 100).toFixed(1)}%`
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

  const [verity, memage, edge, covers, gestalt] = primaryProjects

  return (
    <>
      <title>Krish Sharma — AI &amp; Full-Stack Engineer</title>

      {/* ================================================================
          A. HERO — Preserved Exact Composition & Text + Subtle Drift
          ================================================================ */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden md:justify-center">
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 will-change-transform"
        >
          <img
            src="/hero-bg.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="hero-bg-img hero-bg-drift"
          />
        </div>
        <div className="hero-scrim-desktop absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-editorial px-5 pb-14 pt-36 sm:px-8 md:py-28 lg:px-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-sm font-medium text-amber">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              <span>{PERSON.availability}</span>
            </p>

            <h1 className="hero-title mt-5 text-ink">
              Krish
              <br />
              Sharma<span className="text-amber">.</span>
            </h1>

            <p className="mt-5 font-display text-xl font-medium text-[#f1ece4]/90 sm:text-2xl">
              {PERSON.role} — building grounded AI systems and dependable full-stack products.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary">
              {ABOUT.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/projects" className="btn-primary">
                Explore selected work →
              </Link>
              <a
                href={PERSON.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Resume ↗
              </a>
              <Link to="/contact" className="editorial-link ml-1 text-sm font-medium">
                Get in touch
              </Link>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Education
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  VIT Chennai · {PERSON.period}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  CGPA
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {PERSON.cgpa}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Highlight
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  2nd · Quantumard 2026
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ================================================================
          B. INTRODUCTION — Editorial Typography & Clipping Mask Reveal
          ================================================================ */}
      <section className="mx-auto max-w-editorial px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-amber">
            01 / Introduction
          </p>
          <h2 className="mt-5 max-w-4xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
            <span className="clip-reveal">
              <span className="clip-reveal-inner">
                Engineering intelligent systems
              </span>
            </span>
            <span className="clip-reveal">
              <span className="clip-reveal-inner" style={{ transitionDelay: '90ms' }}>
                with clarity, restraint, and
              </span>
            </span>
            <span className="clip-reveal">
              <span className="clip-reveal-inner text-amber" style={{ transitionDelay: '180ms' }}>
                measurable foundations.
              </span>
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 pt-4 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Mindset &amp; Focus
            </p>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {PERSON.degree}
              <br />
              {PERSON.university} ({PERSON.period})
            </p>
          </Reveal>

          <Reveal delay={80} className="space-y-6 text-base leading-relaxed text-secondary sm:text-lg lg:col-span-8 lg:max-w-[65ch]">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="pt-2">
              <Link to="/about" className="editorial-link text-sm font-semibold">
                Read full background →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          C. SELECTED WORK — 5 Distinct Editorial Compositions
          ================================================================ */}
      <section className="bg-[#0f1622]/25 py-20 lg:py-28">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-5 pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber">
                02 / Selected Work
              </p>
              <h2 className="section-title mt-3 text-ink">
                Five primary projects.
              </h2>
            </div>
            <Link to="/projects" className="editorial-link self-start text-sm font-medium md:self-auto">
              View complete index ({PROJECTS.length}) →
            </Link>
          </div>
        </Reveal>

        {/* 01 VERITY — Blue · Wide editorial split left */}
        {verity && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: verity.color }}>
                  01 · {verity.category}
                </p>
                <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link
                    to={`/projects/${verity.slug}`}
                    className="no-underline transition-colors group-hover:text-[#7fa6c9]"
                  >
                    {verity.name}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                  {verity.line}
                </p>
                <p className="mt-5 font-mono text-xs text-muted">
                  {verity.stack.join(' / ')}
                </p>
                <div className="mt-7 flex items-center gap-6">
                  <Link to={`/projects/${verity.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                  {verity.links?.[0] && (
                    <a
                      href={verity.links[0][1]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-secondary no-underline transition-colors hover:text-ink"
                    >
                      {verity.links[0][0]} ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#0b1629]/80 p-5 transition-colors group-hover:bg-[#0f1f38] sm:p-7">
                  <VerityFlowSVG />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 02 MEMAGE — Amber · Stacked centered visual stage */}
        {memage && (
          <Reveal>
            <article className="group py-16 lg:py-24">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-wider" style={{ color: memage.color }}>
                    02 · {memage.category}
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                    <Link
                      to={`/projects/${memage.slug}`}
                      className="no-underline transition-colors group-hover:text-[#e49e62]"
                    >
                      {memage.name}
                    </Link>
                  </h3>
                </div>
                <div className="lg:col-span-5 lg:text-right">
                  <p className="text-base leading-relaxed text-secondary">
                    {memage.line}
                  </p>
                  <Link to={`/projects/${memage.slug}`} className="editorial-link mt-5 text-sm font-semibold">
                    Explore memory controller →
                  </Link>
                </div>
              </div>

              <div className="mt-10 rounded-2xl bg-[#16110b]/80 p-5 sm:p-8">
                <MemAgeNetworkSVG />
              </div>
            </article>
          </Reveal>
        )}

        {/* 03 E.D.G.E — Coral · Reversed asymmetric split */}
        {edge && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="rounded-2xl bg-[#19100e]/85 p-5 sm:p-8">
                  <EdgeSignalSVG />
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5 lg:text-right">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: edge.color }}>
                  03 · {edge.category}
                </p>
                <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link
                    to={`/projects/${edge.slug}`}
                    className="no-underline transition-colors group-hover:text-[#d9785f]"
                  >
                    {edge.name}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-secondary lg:ml-auto lg:max-w-md">
                  {edge.line}
                </p>
                <p className="mt-5 font-mono text-xs text-muted">
                  {edge.stack.join(' / ')}
                </p>
                <div className="mt-7 flex items-center gap-6 lg:justify-end">
                  <Link to={`/projects/${edge.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 04 THE COVERS — Green · Pitch trajectory + stat showcase */}
        {covers && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: covers.color }}>
                  04 · {covers.category}
                </p>
                <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link
                    to={`/projects/${covers.slug}`}
                    className="no-underline transition-colors group-hover:text-[#7eb896]"
                  >
                    {covers.name}
                  </Link>
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-secondary">
                  {covers.line}
                </p>
                <div className="mt-6 flex flex-wrap gap-8">
                  <div>
                    <p className="font-display text-3xl font-bold text-[#7eb896]">73.8%</p>
                    <p className="text-xs text-muted">Match model (hold-out)</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl font-bold text-ink">1,025</p>
                    <p className="text-xs text-muted">Players indexed</p>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <Link to={`/projects/${covers.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                  {covers.links?.map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-secondary no-underline transition-colors hover:text-ink"
                    >
                      {label} ↗
                    </a>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#0b1912]/80 p-5 sm:p-7">
                  <CoversPitchSVG />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 05 GESTALT — Violet · Quiet wide closing plate */}
        {gestalt && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: gestalt.color }}>
                  05 · {gestalt.category}
                </p>
                <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link
                    to={`/projects/${gestalt.slug}`}
                    className="no-underline transition-colors group-hover:text-[#b895d6]"
                  >
                    {gestalt.name}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                  {gestalt.line}
                </p>
                <div className="mt-7 flex items-center gap-6">
                  <Link to={`/projects/${gestalt.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 items-center gap-6 rounded-2xl bg-[#140e1d]/80 p-6 sm:grid-cols-12 sm:p-8">
                  <div className="sm:col-span-6">
                    <GestaltPerceptionSVG />
                  </div>
                  <div className="sm:col-span-6">
                    <ProjectVisual slug={gestalt.slug} color={gestalt.color} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}
        </div>
      </section>

      {/* ================================================================
          D. ENGINEERING INTERESTS — Staggered Editorial Grid (No Lines)
          ================================================================ */}
      <section className="mx-auto max-w-editorial px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-wider text-amber">
            03 / Engineering Interests
          </p>
          <h2 className="section-title mt-3 max-w-xl text-ink">
            What I care about building.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {INTERESTS.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 45} className={idx % 2 === 1 ? 'md:mt-8' : ''}>
              <span className="font-mono text-xs text-amber">{item.index}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary sm:text-base">
                {item.note}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================
          E. EXPERIENCE & MILESTONES — Scroll-Linked Editorial Timeline
          ================================================================ */}
      <section className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber">
                04 / Experience &amp; Milestones
              </p>
              <h2 className="section-title mt-3 text-ink">
                Leadership, internships &amp; recognition.
              </h2>
            </div>
            <Link to="/experience" className="editorial-link self-start text-sm font-medium md:self-auto">
              Full timeline →
            </Link>
          </div>
        </Reveal>

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Background vertical track + scroll-filled amber line */}
          <div aria-hidden="true" className="absolute bottom-2 left-2 top-2 w-px bg-rule">
            <div
              ref={timelineFillRef}
              className="w-px bg-amber"
              style={{ height: '0%' }}
            />
          </div>

          <div className="divide-y divide-rule">
            {EXPERIENCE.map((item) => (
              <div key={item.org} className="relative py-9 first:pt-0 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-11 h-2.5 w-2.5 rounded-full border border-amber bg-bg sm:-left-[45px]"
                />
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-baseline">
                  <p className="font-mono text-xs uppercase tracking-wider text-amber lg:col-span-3">
                    {item.when}
                  </p>
                  <div className="lg:col-span-9">
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {item.title} <span className="font-normal text-secondary">— {item.org}</span>
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-rule pt-8 sm:grid-cols-2">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title}>
              <p className="font-mono text-xs uppercase tracking-wider text-steel">
                {a.year} · {a.context}
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold text-ink">
                {a.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================
          F. CURRENTLY EXPLORING — Light Editorial Contrast Band
          ================================================================ */}
      <section className="surface-editorial-light">
        <div className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#b56728]">
                  05 / Currently Exploring
                </p>
                <h2 className="section-title mt-3">{EXPLORING.heading}</h2>
                <p className="light-muted mt-4 text-sm leading-relaxed sm:text-base">
                  {EXPLORING.intro}
                </p>
              </div>

              <div className="divide-y light-rule lg:col-span-8">
                {EXPLORING.items.map((item) => (
                  <div key={item.topic} className="py-6 first:pt-0 last:pb-0">
                    <h3 className="font-display text-xl font-semibold sm:text-2xl">
                      {item.topic}
                    </h3>
                    <p className="light-muted mt-2 max-w-xl text-sm leading-relaxed sm:text-base">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          G. CLOSING — Expressive Typography & Signal SVG
          ================================================================ */}
      <section className="mx-auto max-w-editorial px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-wider text-amber">
                06 / Connect
              </p>
              <h2 className="hero-title mt-4 text-ink">
                Let&apos;s build something meaningful<span className="text-amber">.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {PERSON.availability}. Feel free to reach out directly by email or browse my code and profile below.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a href={`mailto:${PERSON.email}`} className="btn-primary">
                  {PERSON.email}
                </a>
                <a
                  href={PERSON.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  GitHub ↗
                </a>
                <a
                  href={PERSON.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <SignalDispatchSVG className="max-w-[240px]" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
