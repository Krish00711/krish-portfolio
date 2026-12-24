import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { MemAgeNetworkSVG } from '../components/svg/SignatureSVGs.jsx'
import { PROJECTS } from '../data.js'

const SAMPLE_EVENTS = [
  {
    id: 'ev1',
    op: 'ADD',
    fact: 'User prefers FastAPI over Flask for async endpoints.',
    note: 'Novel fact scored high on importance → inserted into STM (slot 1/20).',
  },
  {
    id: 'ev2',
    op: 'UPDATE',
    fact: 'User switched primary vector store from FAISS to ChromaDB.',
    note: 'Contradiction detected with prior preference → existing record updated.',
  },
  {
    id: 'ev3',
    op: 'DELETE',
    fact: 'Temporary hackathon deadline note expired.',
    note: 'Low recency/relevance pressure → stale entry pruned from active store.',
  },
  {
    id: 'ev4',
    op: 'NOOP',
    fact: 'User said "thanks, that makes sense."',
    note: 'No durable factual change → memory state remains untouched.',
  },
]

const INITIAL_MEMORY = [
  { id: 'm1', text: 'Working on B.Tech CSE at VIT Chennai (2024–2028).', tier: 'LTM', uses: 4 },
  { id: 'm2', text: 'Primary vector store: FAISS.', tier: 'MTM', uses: 2 },
  { id: 'm3', text: 'Temporary hackathon deadline note.', tier: 'STM', uses: 1 },
]

export default function MemAgePage() {
  const project = PROJECTS.find((p) => p.slug === 'memage')
  const [memories, setMemories] = useState(INITIAL_MEMORY)
  const [lastLog, setLastLog] = useState('Click any operation below to step through the MemAge controller logic.')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const applyEvent = (ev) => {
    if (ev.op === 'ADD') {
      setMemories((prev) => {
        if (prev.some((m) => m.id === 'm-new')) return prev
        return [{ id: 'm-new', text: 'Prefers FastAPI for async endpoints.', tier: 'STM', uses: 1 }, ...prev]
      })
    } else if (ev.op === 'UPDATE') {
      setMemories((prev) =>
        prev.map((m) =>
          m.id === 'm2'
            ? { ...m, text: 'Primary vector store: ChromaDB (updated).', uses: m.uses + 1, tier: m.uses + 1 >= 3 ? 'LTM' : m.tier }
            : m,
        ),
      )
    } else if (ev.op === 'DELETE') {
      setMemories((prev) => prev.filter((m) => m.id !== 'm3'))
    }
    setLastLog(`${ev.op}: ${ev.note}`)
  }

  const resetDemo = () => {
    setMemories(INITIAL_MEMORY)
    setLastLog('Memory space reset to initial state.')
  }

  return (
    <>
      <title>MemAge — Krish Sharma</title>

      <article className="min-h-screen" style={{ background: 'linear-gradient(180deg, #1b130a 0%, #090d14 38%, #090d14 100%)' }}>
        {/* Charcoal & Amber Opening */}
        <header className="mx-auto max-w-editorial px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-36">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-secondary no-underline transition-colors hover:text-[#e49e62]">
            ← All projects
          </Link>

          <p className="mt-8 font-mono text-xs uppercase tracking-wider text-[#e49e62]">
            02 · AI Agents / Selective Memory · BCSE306L
          </p>
          <h1 className="hero-title mt-3 text-ink">
            MemAge<span className="text-[#e49e62]">.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary sm:text-2xl">
            {project.line}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#e49e62]/25 pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">Role</dt>
              <dd className="mt-1 text-sm font-medium text-ink">Controller &amp; LLM Client (Team of 3)</dd>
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

        {/* Verified Numbers */}
        <section className="border-y border-[#e49e62]/20 bg-[#1a130b]/45">
          <div className="mx-auto grid max-w-editorial grid-cols-2 gap-8 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:px-12">
            {project.facts.map(([val, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-[#e49e62] sm:text-4xl">
                  {val}
                </p>
                <p className="mt-1.5 text-sm text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Signature Interactive: Living Memory Sandbox */}
        <section className="mx-auto max-w-editorial px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-12 rounded-2xl bg-[#16110b]/85 p-5 sm:p-8">
            <MemAgeNetworkSVG />
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#e49e62]">
                Living Memory — Interactive Simulation
              </p>
              <h2 className="section-title mt-2 text-ink">
                Test ADD, UPDATE, DELETE &amp; NOOP.
              </h2>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="self-start rounded-full border border-rule px-4 py-2 font-mono text-xs uppercase tracking-wider text-secondary transition-colors hover:border-[#e49e62] hover:text-ink md:self-auto"
            >
              Reset memory
            </button>
          </div>

          <p className="mt-3 max-w-2xl text-sm text-muted">
            Illustrative browser simulation modeling the real MemAge state transitions (STM 20 / MTM 100 / promotion to LTM after 3 uses). No live LLM API calls are made here.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Incoming candidate facts */}
            <div className="space-y-3 lg:col-span-5">
              {SAMPLE_EVENTS.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => applyEvent(ev)}
                  className="block w-full border-l-2 border-[#e49e62]/60 bg-[#0f1622]/65 p-4 text-left transition-colors hover:border-[#e49e62] hover:bg-surface"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[#e49e62]">
                    Trigger {ev.op}
                  </span>
                  <p className="mt-1 text-sm text-ink">{ev.fact}</p>
                </button>
              ))}
            </div>

            {/* Active memory space */}
            <div className="lg:col-span-7">
              <div className="border-t-2 border-[#e49e62] bg-[#14100b] p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">
                  Active Memory Space ({memories.length} entries)
                </p>

                <ul className="mt-5 divide-y divide-rule">
                  {memories.map((m) => (
                    <li key={m.id} className="flex items-center justify-between gap-4 py-3.5">
                      <span className="text-sm text-ink">{m.text}</span>
                      <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-[#e49e62]">
                        {m.tier} · {m.uses} use{m.uses === 1 ? '' : 's'}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-rule pt-4 font-mono text-xs leading-relaxed text-secondary">
                  {lastLog}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Editorial Sections */}
        <div className="mx-auto max-w-editorial divide-y divide-rule border-t border-rule px-5 sm:px-8 lg:px-12">
          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Motivation &amp; Core Approach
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
                Architecture &amp; Tiered Store
              </h2>
              <div className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                <p>{project.implementation}</p>
                <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-3">
                  <div className="border-t border-[#e49e62]/50 pt-3">
                    <p className="font-display text-2xl font-bold text-ink">STM (20)</p>
                    <p className="text-xs text-muted">Short-term working slots</p>
                  </div>
                  <div className="border-t border-[#e49e62]/50 pt-3">
                    <p className="font-display text-2xl font-bold text-ink">MTM (100)</p>
                    <p className="text-xs text-muted">Mid-term retention slots</p>
                  </div>
                  <div className="border-t border-[#e49e62] pt-3">
                    <p className="font-display text-2xl font-bold text-[#e49e62]">LTM</p>
                    <p className="text-xs text-muted">Promoted after 3 uses</p>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid grid-cols-1 gap-6 py-14 lg:grid-cols-12">
              <h2 className="font-display text-2xl font-semibold text-ink lg:col-span-4">
                Team, Testing &amp; Honest Notes
              </h2>
              <ul className="max-w-[66ch] space-y-4 text-base leading-relaxed text-secondary lg:col-span-8">
                {project.notes.map((note) => (
                  <li key={note} className="border-l-2 border-[#e49e62] pl-4">
                    {note}
                  </li>
                ))}
                <li className="border-l-2 border-rule pl-4">
                  82 offline controller and retry tests verify decision handling cleanly without burning LLM API quota; 582 total test functions live in the repository.
                </li>
              </ul>
            </section>
          </Reveal>
        </div>

        {/* Next / Previous */}
        <nav className="mx-auto max-w-editorial grid grid-cols-1 gap-8 border-t border-rule px-5 py-14 sm:grid-cols-2 sm:px-8 lg:px-12">
          <Link to="/projects/verity" className="group no-underline">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">← Previous</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#7fa6c9]">Verity</p>
          </Link>
          <Link to="/projects/edge" className="group no-underline sm:text-right">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Next case study →</p>
            <p className="mt-2 font-display text-3xl font-bold text-ink transition-colors group-hover:text-[#d9785f]">E.D.G.E</p>
          </Link>
        </nav>
      </article>
    </>
  )
}
