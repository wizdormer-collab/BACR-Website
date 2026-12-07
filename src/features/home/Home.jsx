import { Link } from 'react-router-dom'
import usePageTitle from '../../lib/usePageTitle.js'
import CtaBand from '../../components/CtaBand.jsx'
import Icon from '../../components/Icon.jsx'
import PullQuote from '../../components/PullQuote.jsx'
import { contactConfig } from '../../lib/site.config.js'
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
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <span className="kicker">{services.kicker}</span>
          <h2>{services.headline}</h2>
        </div>

        <div className="service-grid">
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
      </div>
    </section>
  )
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

// Phone-only sticky bar (CSS gates it to <=680px). "Call" becomes a tel:
// link only when contactConfig carries a real number — otherwise it routes
// to the contact page, because fabricated digits fail the content tests.
function MobileBar() {
  return (
    <div className="mobile-bar">
      {contactConfig.phone ? (
        <a className="btn btn-outline" href={`tel:${contactConfig.phone}`}>
          Call
        </a>
      ) : (
        <Link to="/contact" className="btn btn-outline">
          Call
        </Link>
      )}
      <Link to="/book" className="btn btn-primary">
        Book an Assessment
      </Link>
    </div>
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
      <MobileBar />
    </>
  )
}
