import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, nav } from '../data/site.js'
import { contactConfig } from '../lib/site.config.js'
import Icon from './Icon.jsx'
import mark from '../assets/bacr-mark.svg'

const [CENTRE, SUFFIX] = brand.name.split(' for ')

// Calm Clinic header: dark top strip (location + call/hours), then a white
// 80px bar with the logo, the six centred nav links and a pill CTA. The
// mobile panel below 1160px is full width. It closes on route change,
// outside press, Escape and link click.
export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const panelId = useId()
  const panelRef = useRef(null)
  const toggleRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      // Phone-only reading progress (display-gated in CSS): scaled straight
      // onto the element so scrolling never re-renders the header tree.
      const bar = progressRef.current
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    // Lock the page behind the panel. The backdrop's touch-action also blocks
    // iOS momentum scrolling, which overflow: hidden on the root misses.
    document.documentElement.classList.add('nav-lock')
    // Growing past the hamburger breakpoint while open would strand the
    // panel behind a hidden toggle — close it outright instead.
    const onResize = () => {
      if (window.innerWidth > 1160) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointerDown = (e) => {
      if (panelRef.current?.contains(e.target) || toggleRef.current?.contains(e.target)) return
      setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.documentElement.classList.remove('nav-lock')
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <>
      {/* Dark top strip: location left, call/hours right. It sits outside
          the sticky header so it scrolls away, and the contact values stay
          bracketed until contactConfig is filled in — never a fake number. */}
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>
            <Icon name="pin" size={14} />
            {brand.location}
          </span>
          <span>
            <Icon name="phone" size={14} />
            {`Call or WhatsApp: ${contactConfig.phone || '[phone]'} · ${
              contactConfig.workingHours || '[opening hours]'
            }`}
          </span>
        </div>
      </div>

      {/* Dimmed layer behind the open panel: below the sticky header
          (z-index 60), so the bar and its text keep their real contrast
          while everything behind the panel darkens. aria-hidden, with
          Escape/toggle/outside-tap for dismissal. */}
      {open ? (
        <div className="mnav-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
      ) : null}
      <header className={`header ${scrolled ? 'scrolled' : ''}`.trim()}>
        <div className="container header-inner">
          {/* No aria-label: the visible wordmark IS the link's accessible name.
              An explicit label here tripped Lighthouse's label-content-name-
              mismatch (visible text not inside "BACR — home"). */}
          <Link to="/" className="brand">
            <img
              className="brand-mark"
              src={mark}
              alt=""
              width="40"
              height="40"
              fetchPriority="high"
            />
            <span className="brand-text">
              <strong className="brand-name">{CENTRE}</strong>
              <span className="brand-sub">for {SUFFIX}</span>
            </span>
          </Link>

          <nav className="desk-nav" aria-label="Main">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `desk-link ${isActive ? 'active' : ''}`.trim()}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/book" className="btn btn-primary btn-sm header-cta">
            Book an Assessment
          </Link>

          <button
            type="button"
            ref={toggleRef}
            className={`nav-toggle ${open ? 'open' : ''}`.trim()}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          {open ? (
            <nav id={panelId} ref={panelRef} className="mnav-panel" aria-label="Mobile">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `mnav-link ${isActive ? 'active' : ''}`.trim()}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link to="/book" className="btn btn-primary mnav-book" onClick={() => setOpen(false)}>
                Book an Assessment
              </Link>
            </nav>
          ) : null}
        </div>
        <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      </header>
    </>
  )
}
