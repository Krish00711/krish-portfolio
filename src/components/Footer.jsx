import { Link } from 'react-router-dom'
import { NAV, PERSON } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-bg">
      <div className="mx-auto max-w-editorial px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-2xl font-bold tracking-tight text-ink no-underline"
            >
              Krish Sharma<span className="text-amber">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary">
              {PERSON.degree} at {PERSON.university} ({PERSON.period}). Building applied AI systems and full-stack software.
            </p>
            <a
              href={`mailto:${PERSON.email}`}
              className="editorial-link mt-5 text-sm font-medium"
            >
              {PERSON.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/" className="text-sm text-secondary no-underline transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-secondary no-underline transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/resume" className="text-sm text-secondary no-underline transition-colors hover:text-ink">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Connect
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={PERSON.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[42px] px-4 py-2 text-sm"
              >
                GitHub ↗
              </a>
              <a
                href={PERSON.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[42px] px-4 py-2 text-sm"
              >
                LinkedIn ↗
              </a>
              <a
                href={PERSON.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[42px] px-4 py-2 text-sm"
              >
                Resume ↗
              </a>
            </div>
            <p className="mt-6 text-xs text-muted">{PERSON.location}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-rule pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PERSON.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="self-start text-xs text-muted transition-colors hover:text-ink sm:self-auto"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
