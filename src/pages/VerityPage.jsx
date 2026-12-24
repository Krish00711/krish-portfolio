import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { VerityFlowSVG } from '../components/svg/SignatureSVGs.jsx'
import { PROJECTS } from '../data.js'

const RETRIEVAL_STAGES = [
  {
    id: 'upload',
    step: '01',
    title: 'Knowledge Ingestion',
    label: 'Articles & Files',
    desc: 'Support teams upload company articles and documents. Content is scoped to that company tenant from the moment it enters the pipeline.',
  },
  {
    id: 'chunk',
    step: '02',
    title: 'Structured Chunking',
    label: '700 chars / 100 overlap',
    desc: 'Documents are split first along section headers to preserve meaning, then divided into 700-character chunks with 100-character overlap so context does not snap mid-thought.',
  },
  {
    id: 'index',
    step: '03',
    title: 'Dual Indexing',
    label: 'ChromaDB + BM25',
    desc: 'Each chunk is embedded using mistral-embed inside ChromaDB for semantic similarity while also being indexed for lexical BM25 keyword retrieval.',
  },
  {
    id: 'retrieve',
    step: '04',
    title: 'Tenant-Scoped Retrieval',
    label: 'Dense 12 + BM25 12',
    desc: 'On query, ChromaDB returns the top 12 dense candidates and BM25 returns the top 12 lexical matches — each strictly scoped to the company tenant.',
  },
  {
    id: 'fuse',
    step: '05',
    title: 'Reciprocal Rank Fusion',
    label: 'k = 60 → Top 5',
    desc: 'Reciprocal rank fusion (k = 60) combines both candidate lists without requiring raw score calibration, selecting the top 5 grounded passages.',
  },
  {
    id: 'answer',
    step: '06',
    title: 'Cited Answer or Escalation',
    label: 'Binary Gate · Supabase',
    desc: 'Mistral generates a cited reply strictly from the top 5 passages — or triggers a binary escalation creating a human support ticket in Supabase.',
  },
]

export default function VerityPage() {
  const project = PROJECTS.find((p) => p.slug === 'verity')
  const [activeIdx, setActiveIdx] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    if (!autoPlay) return undefined
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return undefined
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % RETRIEVAL_STAGES.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [autoPlay])

  const activeStage = RETRIEVAL_STAGES[activeIdx]

  return (
    <>
      <title>Verity — Krish Sharma</title>

      <article className="min-h-screen" style={{ background: 'linear-gradient(180deg, #071224 0%, #090d14 38%, #090d14 100%)' }}>
        {/* Dramatic Blue Opening */}
        <header className="mx-auto max-w-editorial px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-36">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-secondary no-underline transition-colors hover:text-[#7fa6c9]">
            ← All projects
          </Link>

          <p className="mt-8 font-mono text-xs uppercase tracking-wider text-[#7fa6c9]">
            01 · AI / RAG / Backend · Summer 2026 Internship
          </p>
          <h1 className="hero-title mt-3 text-ink">
            Verity<span className="text-[#7fa6c9]">.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary sm:text-2xl">
            {project.line}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#7fa6c9]/25 pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Role</dt>
              <dd className="mt-1 text-sm font-medium text-ink">AI/ML Intern — Quantumard</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Stack</dt>
              <dd className="mt-1 text-sm text-secondary">{project.stack.join(' · ')}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Source</dt>
              <dd className="mt-1">
                <a
                  href={project.links[0][1]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-sm font-medium"
                >
                  GitHub ↗
                </a>
              </dd>
            </div>
          </dl>
        </header>

        {/* Verified Numbers Strip */}
        <section className="border-y border-[#7fa6c9]/20 bg-[#0b1629]/50">
          <div className="mx-auto grid max-w-editorial grid-cols-2 gap-8 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:px-12">
            {project.facts.map(([val, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-[#7fa6c9] sm:text-4xl">
                  {val}
                </p>
                <p className="mt-1.5 text-sm text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Signature Interactive Animation: Knowledge Retrieval Journey */}
        <section className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-12 rounded-2xl bg-[#0b1629]/80 p-5 sm:p-8">
            <VerityFlowSVG />
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#7fa6c9]">
                Knowledge Retrieval Journey
              </p>
              <h2 className="section-title mt-2 text-ink">
                How a query moves through Verity.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="self-start rounded-full border border-[#7fa6c9]/40 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#7fa6c9] transition-colors hover:bg-[#7fa6c9]/10 md:self-auto"
            >
              {autoPlay ? 'Pause cycle' : 'Auto cycle'}
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {RETRIEVAL_STAGES.map((stage, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false)
                    setActiveIdx(idx)
                  }}
                  aria-pressed={isActive}
                  className={`flex flex-col items-start border-t-2 p-4 text-left transition-colors ${
                    isActive
                      ? 'border-[#7fa6c9] bg-[#10203a]'
                      : 'border-rule bg-[#0f1622]/40 hover:bg-[#0f1622]/80'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#7fa6c9]">{stage.step}</span>
                  <span className="mt-2 font-display text-base font-semibold leading-snug text-ink">
                    {stage.title}
                  </span>
                  <span className="mt-1 font-mono text-[11px] text-muted">
                    {stage.label}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-8 border-l-2 border-[#7fa6c9] bg-[#0b1629]/70 px-6 py-6 sm:px-8">
            <p className="font-mono text-xs uppercase tracking-wider text-[#7fa6c9]">
              Stage {activeStage.step} — {activeStage.label}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
              {activeStage.title}
            </h3>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-secondary">
              {activeStage.desc}
            </p>
          </div>
        </section>

        {/* Deep Editorial Sections */}
        <div className="mx-auto max-w-editorial divide-y divide-rule border-t border-rule px-5 sm:px-8 lg:px-12">
          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Problem &amp; Limitations of Conventional Bots
              </h2>
              <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                <p>{project.problem}</p>
                <p>{project.whyItMatters}</p>
                <p>
                  Conventional LLM wrappers often skip lexical matching (missing exact product codes or policy names) and fabricate confidence percentages when context is missing. Verity avoids both pitfalls by combining dense vectors with BM25 and keeping escalation strictly binary.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Technical Architecture &amp; Implementation
              </h2>
              <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                <p>{project.implementation}</p>
                <p>
                  <strong className="text-ink">Multi-tenant isolation:</strong> Retrieval is enforced per company in three places — directly inside the ChromaDB vector query filter, again during post-retrieval verification, and inside the BM25 candidate subset.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Trade-offs, Challenges &amp; Honest Notes
              </h2>
              <ul className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.notes.map((note) => (
                  <li key={note} className="border-l-2 border-[#7fa6c9] pl-4">
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Future Direction
              </h2>
              <p className="max-w-[66ch] text-base leading-relaxed text-secondary lg:col-span-8">
                A cross-encoder reranker already exists in the codebase outside the live retrieval path. Wiring it in behind latency benchmarks and expanding automated evaluation coverage beyond the current 19 backend tests are the clearest next engineering steps.
              </p>
            </section>
          </Reveal>
        </div>

        {/* Next / Previous */}
        <nav className="mx-auto max-w-editorial grid grid-cols-1 gap-8 border-t border-rule px-5 py-14 sm:grid-cols-2 sm:px-8 lg:px-12">
          <Link to="/projects/viscova" className="group no-underline">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">← Previous</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-amber">Viscova</p>
          </Link>
          <Link to="/projects/memage" className="group no-underline sm:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Next case study →</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#e49e62]">MemAge</p>
          </Link>
        </nav>
      </article>
    </>
  )
}
