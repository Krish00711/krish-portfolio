import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SignalDispatchSVG } from '../components/svg/SignatureSVGs.jsx'
import { PERSON } from '../data.js'

export default function ContactPage() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PERSON.email}`
    }
  }

  return (
    <>
      <title>Contact — Krish Sharma</title>

      <section className="mx-auto max-w-editorial px-5 pb-28 pt-28 sm:px-8 lg:px-12 lg:pt-40">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-wider text-amber">
              Contact — Connect
            </p>

            <h1 className="hero-title mt-5 max-w-4xl text-ink">
              Let&apos;s build something solid<span className="text-amber">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary">
              {PERSON.availability}. Direct email is the fastest way to reach me regarding software engineering, AI/ML internships, or collaborative builds.
            </p>
          </div>
          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <SignalDispatchSVG className="max-w-[260px]" />
          </div>
        </div>

        {/* Signature accent line draw */}
        <div className="my-12 h-px w-full bg-rule">
          <div className="accent-line-draw h-px w-full bg-amber" />
        </div>

        <div className="divide-y divide-rule border-b border-rule">
          <div className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:items-center">
            <span className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-3">
              Email
            </span>
            <a
              href={`mailto:${PERSON.email}`}
              className="break-all font-display text-xl font-semibold text-ink no-underline transition-colors hover:text-amber sm:text-3xl md:col-span-6"
            >
              {PERSON.email}
            </a>
            <div className="md:col-span-3 md:text-right">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-secondary min-h-[44px] px-5 py-2 text-sm"
              >
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:items-center">
            <span className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-3">
              GitHub
            </span>
            <a
              href={PERSON.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xl font-semibold text-ink no-underline transition-colors hover:text-amber sm:text-2xl md:col-span-9"
            >
              github.com/Krish00711 ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:items-center">
            <span className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-3">
              LinkedIn
            </span>
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xl font-semibold text-ink no-underline transition-colors hover:text-amber sm:text-2xl md:col-span-9"
            >
              linkedin.com/in/krish-sharma-a4272b238 ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:items-center">
            <span className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-3">
              Resume
            </span>
            <div className="flex flex-wrap items-center gap-4 md:col-span-9">
              <a
                href={PERSON.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-[44px] px-5 py-2 text-sm"
              >
                Open PDF in Drive ↗
              </a>
              <Link to="/resume" className="editorial-link text-sm font-medium">
                View HTML resume →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
