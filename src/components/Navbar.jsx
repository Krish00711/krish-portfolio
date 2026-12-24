import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV, PERSON } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-[#090d14]/90 border-b border-rule backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-editorial items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="font-display text-lg font-bold tracking-tight text-ink no-underline transition-colors hover:text-amber"
        >
          Krish Sharma<span className="text-amber">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium no-underline transition-colors ${
                  isActive
                    ? 'text-ink underline decoration-amber decoration-2 underline-offset-8'
                    : 'text-secondary hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PERSON.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[38px] items-center rounded-full border border-white/20 bg-white/5 px-4 text-sm font-medium text-ink no-underline transition-colors hover:border-amber hover:text-amber md:inline-flex"
          >
            Resume ↗
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#090d14]/60 text-ink md:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              {open ? (
                <>
                  <path d="M5 5l10 10" />
                  <path d="M15 5L5 15" />
                </>
              ) : (
                <>
                  <path d="M3.5 6.5h13" />
                  <path d="M3.5 13.5h13" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          style={{ backgroundColor: '#090d14' }}
          className="border-t border-rule px-5 pb-6 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-rule">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex min-h-[52px] items-center font-display text-2xl font-semibold text-ink no-underline"
            >
              Home
            </Link>
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[52px] items-center font-display text-2xl font-semibold no-underline ${
                    isActive ? 'text-amber' : 'text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <a
            href={PERSON.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5 w-full"
          >
            View Resume ↗
          </a>
        </nav>
      )}
    </header>
  )
}
