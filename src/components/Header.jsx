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

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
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
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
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
      </header>
    </>
  )
}
