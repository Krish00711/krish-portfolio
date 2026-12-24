import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import {
  CoversPitchSVG,
  EdgeSignalSVG,
  GestaltPerceptionSVG,
  MemAgeNetworkSVG,
  VerityFlowSVG,
} from '../components/svg/SignatureSVGs.jsx'
import { PROJECTS } from '../data.js'

const PRIMARY_SLUGS = ['verity', 'memage', 'edge', 'the-covers', 'gestalt']
const EXTRA_SLUGS = ['domelink', 'viscova']

export default function ProjectsPage() {
  const primary = PRIMARY_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(Boolean)
  const extras = EXTRA_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(Boolean)
  const [verity, memage, edge, covers, gestalt] = primary

  return (
    <>
      <title>Work — Krish Sharma</title>

      <section className="mx-auto max-w-editorial px-5 pb-24 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        {/* Exhibition Header */}
        <header className="pb-12">
          <p className="font-mono text-xs uppercase tracking-wider text-amber">
            Projects Archive — Curated Exhibition
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="page-title text-ink lg:col-span-7">
              Selected engineering work.
            </h1>
            <p className="text-base leading-relaxed text-secondary lg:col-span-5">
              Five primary systems presented with distinct visual identities, followed by additional venture highlights.
            </p>
          </div>
        </header>

        {/* 01 VERITY — Blue wide lead */}
        {verity && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: verity.color }}>
                  01 · {verity.category}
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link to={`/projects/${verity.slug}`} className="no-underline transition-colors group-hover:text-[#7fa6c9]">
                    {verity.name}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                  {verity.line}
                </p>
                <p className="mt-4 text-sm text-muted">
                  <span className="text-ink">Problem:</span> {verity.problem}
                </p>
                <p className="mt-4 font-mono text-xs text-muted">
                  {verity.stack.join(' / ')}
                </p>
                <div className="mt-7 flex flex-wrap gap-6">
                  <Link to={`/projects/${verity.slug}`} className="editorial-link text-sm font-semibold">
                    Open case study →
                  </Link>
                  {verity.links?.[0] && (
                    <a href={verity.links[0][1]} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary no-underline hover:text-ink">
                      {verity.links[0][0]} ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-7">
                <Link
                  to={`/projects/${verity.slug}`}
                  className="block rounded-2xl bg-[#0b1629]/80 p-5 no-underline transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#0f1f38] sm:p-8"
                >
                  <VerityFlowSVG />
                </Link>
              </div>
            </article>
          </Reveal>
        )}

        {/* 02 MEMAGE — Amber full-width typography-led stage */}
        {memage && (
          <Reveal>
            <article className="group py-16 lg:py-24">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-6">
                  <p className="font-mono text-xs uppercase tracking-wider" style={{ color: memage.color }}>
                    02 · {memage.category}
                  </p>
                  <h2 className="mt-3 font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
                    <Link to={`/projects/${memage.slug}`} className="no-underline transition-colors group-hover:text-[#e49e62]">
                      {memage.name}
                    </Link>
                  </h2>
                </div>
                <div className="lg:col-span-6 lg:text-right">
                  <p className="text-base leading-relaxed text-secondary lg:ml-auto lg:max-w-lg">
                    {memage.line}
                  </p>
                  <p className="mt-3 font-mono text-xs text-muted">
                    {memage.role}
                  </p>
                </div>
              </div>

              <div className="mt-10 rounded-2xl bg-[#16110b]/85 p-5 sm:p-8">
                <MemAgeNetworkSVG />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-muted">{memage.stack.join(' / ')}</p>
                <Link to={`/projects/${memage.slug}`} className="editorial-link text-sm font-semibold">
                  Explore interactive memory study →
                </Link>
              </div>
            </article>
          </Reveal>
        )}

        {/* 03 E.D.G.E — Coral asymmetric reversed */}
        {edge && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <Link
                  to={`/projects/${edge.slug}`}
                  className="block rounded-2xl bg-[#19100e]/85 p-5 no-underline transition-all duration-300 group-hover:bg-[#221411] sm:p-8"
                >
                  <EdgeSignalSVG />
                </Link>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-6">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: edge.color }}>
                  03 · {edge.category}
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link to={`/projects/${edge.slug}`} className="no-underline transition-colors group-hover:text-[#d9785f]">
                    {edge.name}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                  {edge.line}
                </p>
                <p className="mt-4 text-sm text-muted">
                  <span className="text-ink">Contribution:</span> {edge.role}. {edge.stack.join(' · ')}.
                </p>
                <div className="mt-7 flex flex-wrap gap-6">
                  <Link to={`/projects/${edge.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                  {edge.links?.[0] && (
                    <a href={edge.links[0][1]} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary no-underline hover:text-ink">
                      {edge.links[0][0]} ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 04 THE COVERS — Green data-forward split */}
        {covers && (
          <Reveal>
            <article className="group grid grid-cols-1 items-start gap-10 border-b border-rule py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: covers.color }}>
                  04 · {covers.category}
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link to={`/projects/${covers.slug}`} className="no-underline transition-colors group-hover:text-[#7eb896]">
                    {covers.name}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                  {covers.line}
                </p>
                <p className="mt-4 font-mono text-xs text-muted">
                  {covers.stack.join(' / ')}
                </p>
                <div className="mt-7 flex flex-wrap gap-6">
                  <Link to={`/projects/${covers.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                  {covers.links?.map(([label, href]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary no-underline hover:text-ink">
                      {label} ↗
                    </a>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#0b1912]/80 p-5 sm:p-8">
                  <CoversPitchSVG />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 05 GESTALT — Violet minimal editorial band */}
        {gestalt && (
          <Reveal>
            <article className="group grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: gestalt.color }}>
                  05 · {gestalt.category}
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  <Link to={`/projects/${gestalt.slug}`} className="no-underline transition-colors group-hover:text-[#b895d6]">
                    {gestalt.name}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                  {gestalt.line}
                </p>
                <div className="mt-7 flex flex-wrap gap-6">
                  <Link to={`/projects/${gestalt.slug}`} className="editorial-link text-sm font-semibold">
                    Case study →
                  </Link>
                  {gestalt.links?.[0] && (
                    <a href={gestalt.links[0][1]} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary no-underline hover:text-ink">
                      {gestalt.links[0][0]} ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#140e1d]/80 p-6">
                  <GestaltPerceptionSVG />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Additional Venture Highlights — DomeLink & Viscova */}
        <Reveal>
          <div className="pt-20">
            <p className="font-mono text-xs uppercase tracking-wider text-amber">
              Additional Highlights
            </p>
            <h2 className="section-title mt-3 text-ink">
              Ventures &amp; leadership builds.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-10 border-t border-rule pt-10 md:grid-cols-2">
              {extras.map((item) => (
                <article key={item.slug} className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-wider" style={{ color: item.color }}>
                    {item.role} · {item.year}
                  </p>
                  <h3 className="font-display text-3xl font-bold text-ink">
                    <Link to={`/projects/${item.slug}`} className="no-underline transition-colors hover:text-amber">
                      {item.name}
                    </Link>
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-secondary sm:text-base">
                    {item.line}
                  </p>
                  <div className="flex flex-wrap gap-5 pt-1">
                    <Link to={`/projects/${item.slug}`} className="editorial-link text-sm font-medium">
                      View summary →
                    </Link>
                    {item.links?.[0] && (
                      <a href={item.links[0][1]} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary no-underline hover:text-ink">
                        {item.links[0][0]} ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
