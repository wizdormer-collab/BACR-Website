import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../../lib/usePageTitle.js'
import CtaBand from '../../components/CtaBand.jsx'
import Icon from '../../components/Icon.jsx'
import PullQuote from '../../components/PullQuote.jsx'
import { hero, services, howItWorks, children, adults, careCoordinator } from '../../data/site.js'
import heroPhoto from '../../assets/home/hero-consultation.webp'
import childrenPhoto from '../../assets/home/children-family.webp'
import adultsPhoto from '../../assets/home/adults-session.webp'

// The brief's reassurance bar — three bordered items between the hero and
// the services grid. Copy is verbatim from the design brief.
const REASSURANCE = [
  { label: 'Children and adults', icon: 'users' },
  { label: 'Multidisciplinary team', icon: 'layers' },
  { label: 'One coordinator, one plan', icon: 'clipboard' },
]

// One icon per PRD service, in order. Decorative: the card title carries
// the meaning, so the tile is aria-hidden.
const SERVICE_ICONS = ['activity', 'hand', 'waves', 'smile', 'heart']

function Headline() {
  // "coordinated around you" carries the brand green — the promise the
  // headline lands on. The copy stays the single source of truth; this
  // only marks where the accent goes.
  // The period rides with the phrase so the punctuation is green too.
  const [before, after] = hero.headline.split('coordinated around you.')
  if (after === undefined) return <h1>{hero.headline}</h1>
  return (
    <h1>
      {before}
      <span className="hl">coordinated around you.</span>
      {after}
    </h1>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Headline />
          {hero.paragraphs.map((text) => (
            <p className="lead" key={text.slice(0, 24)}>
              {text}
            </p>
          ))}
          <div className="hero-actions">
            <Link to={hero.primaryCta.to} className="btn btn-primary">
              {hero.primaryCta.label}
            </Link>
            <Link to={hero.secondaryCta.to} className="btn btn-outline">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="hero-photo">
            <img
              src={heroPhoto}
              alt="A clinician in conversation with a client in a bright consulting room"
              width="1200"
              height="1500"
              fetchPriority="high"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

function ReassuranceBar() {
  return (
    <section className="trust" aria-label="What defines our care">
      <div className="container trust-grid">
        {REASSURANCE.map(({ label, icon }) => (
          <div key={label} className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Icon name={icon} size={20} />
            </span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

function ServicesSection() {
  const railRef = useRef(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // Phone-only slideshow (CSS gates the rail to <=680px): every scroll —
  // a user's swipe or the auto-advance itself — resets a 3s timer, so the
  // rail only moves on its own once the reader has been idle for 3s.
  // Reduced-motion readers, hidden tabs and the desktop grid (nothing to
  // advance) never arm the timer; resize re-checks via the same schedule.
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer = 0

    const schedule = () => {
      window.clearTimeout(timer)
      if (paused || reduce.matches || document.hidden) return
      if (rail.scrollWidth <= rail.clientWidth + 1) return
      timer = window.setTimeout(() => {
        const s = railStep(rail)
        if (s <= 0) return
        const next = Math.round(rail.scrollLeft / s) * s + s
        const wrap = next > rail.scrollWidth - rail.clientWidth + 1
        tweenRail(rail, wrap ? 0 : next)
        schedule()
      }, 3000)
    }

    const onScroll = () => {
      const s = railStep(rail)
      const i = s > 0 ? Math.round(rail.scrollLeft / s) : 0
      setActive((prev) => (prev === i ? prev : i))
      schedule()
    }

    // A touch mid-glide hands control straight back to the reader.
    const onTakeover = () => cancelTween(rail)

    rail.addEventListener('scroll', onScroll, { passive: true })
    rail.addEventListener('pointerdown', onTakeover, { passive: true })
    document.addEventListener('visibilitychange', schedule)
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      window.clearTimeout(timer)
      cancelTween(rail) // pausing also stops any glide in flight
      rail.removeEventListener('scroll', onScroll)
      rail.removeEventListener('pointerdown', onTakeover)
      document.removeEventListener('visibilitychange', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [paused])

  const goTo = (i) => {
    const rail = railRef.current
    const s = rail ? railStep(rail) : 0
    if (s <= 0) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    tweenRail(rail, i * s, reduce)
  }

  const slideCount = services.items.length + 1

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <span className="kicker">{services.kicker}</span>
          <h2>{services.headline}</h2>
        </div>

        <div className="service-grid" ref={railRef}>
          {/* Five PRD services as cards, each led by a tinted icon tile.
              No ordinals: services aren't a sequence, and the process
              section already owns the numbered-list treatment. */}
          {services.items.map((service, i) => (
            <article className="service-card card" key={service.slug}>
              <span className="service-icon" aria-hidden="true">
                <Icon name={SERVICE_ICONS[i]} size={24} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}

          {/* The brief's sixth card: solid brand primary, the section's
              catch-all for readers who don't yet know which service fits. */}
          <article className="service-card service-card-primary">
            <h3>Not sure which service you need?</h3>
            <Link to="/contact" className="service-card-link">
              Talk to our team <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>

        {/* Phone-only slideshow chrome (display-gated with the rail):
            dots jump between cards, the toggle pauses the 3s auto-advance. */}
        <div className="rail-controls">
          <div className="rail-dots">
            {Array.from({ length: slideCount }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`rail-dot${i === active ? ' active' : ''}`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="rail-toggle"
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            aria-pressed={paused}
            onClick={() => setPaused((p) => !p)}
          >
            <Icon name={paused ? 'play' : 'pause'} size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

// One card plus one gap, in px — the rail's snap step. Every slide shares
// the same 80% basis, so scrollLeft is always a multiple of this.
function railStep(rail) {
  const first = rail.firstElementChild
  if (!first) return 0
  const gap = parseFloat(getComputedStyle(rail).columnGap) || 0
  return first.getBoundingClientRect().width + gap
}

// One eased glide for every programmatic move (auto-advance, dots, wrap).
// Native smooth scroll + scroll-snap-type stutters mid-flight — measured
// on this rail: a dead frame and a 34px/frame velocity jump — and its
// easing varies by platform; the wrap used to be a hard teleport. The
// tween turns snap off while it runs and restores it on landing, exactly
// on a snap point so nothing yanks — or immediately if the reader takes
// over (pointerdown cancels) or motion is reduced (instant, no tween).
const TWEENS = new WeakMap()

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function cancelTween(rail) {
  const handle = TWEENS.get(rail)
  if (!handle) return
  cancelAnimationFrame(handle.raf)
  rail.style.scrollSnapType = ''
  TWEENS.delete(rail)
}

function tweenRail(rail, target, instant = false) {
  cancelTween(rail)
  const from = rail.scrollLeft
  const dist = target - from
  if (Math.abs(dist) < 1) return
  if (instant) {
    rail.scrollLeft = target
    return
  }
  // 400ms floor, ~0.35ms per pixel, 800ms ceiling for the long wrap.
  const duration = Math.min(800, Math.max(400, 400 + Math.abs(dist) * 0.35))
  const start = performance.now()
  rail.style.scrollSnapType = 'none'
  const handle = { raf: 0 }
  TWEENS.set(rail, handle)
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration)
    rail.scrollLeft = from + dist * easeInOutCubic(t)
    if (t < 1) {
      handle.raf = requestAnimationFrame(step)
    } else {
      rail.scrollLeft = target
      rail.style.scrollSnapType = ''
      TWEENS.delete(rail)
    }
  }
  handle.raf = requestAnimationFrame(step)
}

function HowItWorksSection() {
  return (
    <section className="section section-tint" id="process">
      <div className="container">
        {/* The intro paragraph was cut from the landing page; the headline
            now stands alone, so the row no longer needs a second column. */}
        <div className="process-intro">
          <div>
            <span className="kicker">{howItWorks.kicker}</span>
            <h2>{howItWorks.headline}</h2>
          </div>
        </div>

        <ol className="process-grid">
          {howItWorks.steps.map((step, i) => (
            <li className="process-step" key={step.title}>
              <span className="process-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const AUDIENCES = [
  {
    data: children,
    photo: childrenPhoto,
    alt: 'A smiling girl sitting on an examination table holding a yellow balloon',
    w: 1200,
    h: 1455,
  },
  {
    data: adults,
    photo: adultsPhoto,
    alt: 'A clinician treating an adult client during a rehabilitation session',
    w: 1200,
    h: 640,
  },
]

function AudiencesSection() {
  return (
    <section className="section">
      <div className="container audience-grid">
        {/* Two equal cards: image, eyebrow, heading, one paragraph and a
            secondary action — the brief's children/adults pair. The
            condition tick lists stay on /children and /adults. */}
        {AUDIENCES.map(({ data, photo, alt, w, h }) => (
          <article className="audience-card card" key={data.kicker}>
            <figure className="audience-photo">
              <img
                src={photo}
                alt={alt}
                width={w}
                height={h}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <span className="kicker">{data.kicker}</span>
            <h2>{data.headline}</h2>
            <p>{data.paragraphs[0]}</p>
            <Link to={data.exploreCta.to} className="btn btn-outline">
              {data.exploreCta.label}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

function CareCoordinator() {
  return (
    <section className="section" id="coordinator">
      <div className="container">
        {/* One framed panel: heading left, checklist right, note + quote
            in a footer row. 24px radius, 48px padding, no photo. */}
        <div className="coord-card">
          <div className="coord-body">
            <span className="kicker">{careCoordinator.kicker}</span>
            <h2>{careCoordinator.headline}</h2>
            {/* The two intro paragraphs ship on /how-it-works; the home
                card goes straight to the list so it reads as a summary,
                not a repeat of that page. */}
          </div>

          <div className="coord-side">
            <span className="coord-list-label">{careCoordinator.listLabel}</span>
            <ul className="check">
              {careCoordinator.items.slice(0, 6).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="coord-foot">
            <p className="coord-note">{careCoordinator.note}</p>
            <PullQuote className="coord-quote" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  usePageTitle(null)

  // Ten-section structure from the brief: the dark strip and white header
  // come from <Header/>, this is the body, then the shared CTA band and
  // <Footer/>. Sections the brief dropped from home — conditions card,
  // trust labels, referrers strip, photo overlays — live on their own
  // routes or not at all.
  return (
    <>
      <Hero />
      <ReassuranceBar />
      <ServicesSection />
      <HowItWorksSection />
      <AudiencesSection />
      <CareCoordinator />
      <CtaBand />
    </>
  )
}
