import { describe, it, expect } from 'vitest'
import { render } from './helpers.jsx'

const allPages = ['/', '/about', '/how-it-works', '/services', '/children', '/adults', '/team', '/referrers', '/book', '/contact']

describe('PRD fidelity — content that must be present', () => {
  it('opens the home page on the PRD headline', () => {
    const home = render('/')
    expect(home).toContain('Rehabilitation, coordinated around you.')
    // The hero note was cut by request — it must not creep back.
    expect(home).not.toContain("You don't have to know which specialist you need.")
    expect(home).not.toContain('We help you find the right path.')
  })

  it('lists the five PRD rehabilitation services', () => {
    const html = render('/services')
    for (const title of [
      'Physical & Mobility Rehabilitation',
      'Occupational & Functional Rehabilitation',
      'Communication & Hearing Rehabilitation',
      'Developmental & Behavioural Rehabilitation',
      'Psychological Support',
    ]) {
      expect(html).toContain(title)
    }
  })

  it('uses the brief’s reassurance labels between hero and services', () => {
    const home = render('/')
    for (const label of [
      'Children and adults',
      'Multidisciplinary team',
      'One coordinator, one plan',
    ]) {
      expect(home).toContain(label)
    }
    // Paraphrases must not creep back (case-sensitive: the brief's copy
    // uses the lowercase "team").
    for (const paraphrase of [
      'Multidisciplinary Team',
      'Coordinated Care',
      'Measurable Progress',
    ]) {
      expect(home).not.toContain(paraphrase)
    }
  })

  it('renders the FAQ on the contact page', () => {
    const html = render('/contact')
    expect(html).toContain('Frequently Asked Questions')
    expect(html).toContain('Do I need a referral to come to BACR?')
    expect(html).toContain('faq__item')
  })

  it('drops the "done differently" block from the home page', () => {
    const home = render('/')
    // The whole band — kicker, headline, pull quote, About link and the
    // four principles — is gone by request; it duplicated /about.
    expect(home).not.toContain('Rehabilitation, Done Differently.')
    expect(home).not.toContain('Rehabilitation is more than a series of therapy sessions.')
    expect(home).not.toContain('class="principles"')
    expect(home).not.toContain('Learn more about BACR')
    // The approach itself still lives on /about; only home dropped it.
    const about = render('/about')
    expect(about).toContain('Safety')
    expect(about).toContain('Individualisation')
  })

  it('shows the holding state when no contact details are configured', () => {
    const html = render('/contact')
    expect(html).toContain('Contact details coming soon')
    // the address is the one thing that IS known
    expect(html).toContain('Bodija, Ibadan, Oyo State, Nigeria')
  })

  it('renders the booking form with its PRD fields', () => {
    const html = render('/book')
    for (const label of [
      'Full name',
      'Phone number',
      'Email address',
      'Service required',
      'Patient age group',
      'Preferred contact method',
      'What is happening?',
    ]) {
      expect(html).toContain(label)
    }
    expect(html).toContain('Submit Enquiry')
  })

  it('keeps every inner page opener on the light clinical surface', () => {
    for (const path of allPages.slice(1)) {
      expect(render(path)).toMatch(/class="page-hero light"/)
    }
  })

  it('closes most pages on the Start Your Journey band', () => {
    // /referrers opts out: its own closing section already ends with a
    // "Make a Referral" action, so the generic band would be redundant.
    for (const path of ['/about', '/services', '/children', '/adults', '/team']) {
      expect(render(path)).toContain('Start Your Journey')
    }
    expect(render('/referrers')).not.toContain('Start Your Journey')
  })
})

describe('PRD fidelity — content that must NOT be present', () => {
  it('carries no fabricated service-level promise', () => {
    for (const path of allPages) {
      expect(render(path)).not.toContain('48 hours')
    }
  })

  it('carries no BHH ecosystem block (not in the PRD)', () => {
    for (const path of allPages) {
      const html = render(path)
      expect(html).not.toContain('BHH')
      expect(html).not.toContain('Bodija Health Hub')
    }
  })

  it('ships no dead placeholder links', () => {
    for (const path of allPages) {
      const html = render(path)
      expect(html).not.toContain('href="#"')
      expect(html).not.toContain('Instagram')
      expect(html).not.toContain('Privacy Policy')
    }
  })

  it('ships no dev notes or template placeholders', () => {
    for (const path of allPages) {
      const html = render(path)
      expect(html).not.toContain('placeholderNote')
      expect(html).not.toContain('Team profiles to be added')
      expect(html).not.toContain('Dev: set real details')
      expect(html).not.toContain('[Insert')
      expect(html).not.toContain('XXX')
    }
  })

  it('ships no invented contact details', () => {
    for (const path of allPages) {
      const html = render(path)
      expect(html).not.toContain('hello@example.com')
      expect(html).not.toContain('referrals@example.com')
      expect(html).not.toMatch(/tel:\+?\d{7,}/)
      expect(html).not.toMatch(/mailto:[^"]+@/)
    }
  })

  it('hides the WhatsApp button until a number is configured', () => {
    for (const path of allPages) {
      expect(render(path)).not.toContain('wa.me/')
    }
  })

  it('omits the /team "Meet Our Team" CTA — no profiles exist to meet', () => {
    const html = render('/team')
    expect(html).not.toContain('Meet Our Team')
    expect(html).not.toContain('Meet the team')
  })
})

describe('home art direction — Calm Clinic structure', () => {
  it('renders the five services as cards plus the talk-to-us card', () => {
    const home = render('/')
    expect(home).toContain('service-grid')
    // Five PRD services + the brief's solid sixth card. The trailing [ "]
    // keeps `service-card-link` (the sixth card's action) out of the count.
    expect(home.match(/class="service-card[ "]/g) || []).toHaveLength(6)
    expect(home).toContain('Not sure which service you need?')
    expect(home).toContain('Talk to our team')
    // No ordinals: services aren't a sequence, and the process section
    // already owns the numbered treatment.
    expect(home.match(/class="service-num"/g) || []).toHaveLength(0)
    // The old side-scroller is gone for good.
    expect(home).not.toContain('service-track')
    expect(home).not.toContain('Show previous service')
  })

  it('carries the brief’s chrome copy: referral link, phone bar', () => {
    const home = render('/')
    // The hero eyebrow "Rehabilitation · Bodija, Ibadan" was removed by
    // request; the top strip still carries the locality.
    expect(home).not.toContain('Rehabilitation · Bodija, Ibadan')
    expect(home).toContain('Are you a doctor or school? Make a referral')
    // The strip ships its bracketed placeholders until contactConfig is set.
    expect(home).toContain('Call or WhatsApp:')
    expect(home).toContain('[phone]')
    expect(home).toContain('[opening hours]')
    // Phone-only sticky action bar, rendered by App for every route except
    // the two conversion pages (/book, /contact).
    expect(home).toContain('class="mobile-bar"')
    expect(home).toMatch(/class="mobile-bar"[\s\S]{0,300}Call/)
  })

  it('carries the phone chrome on inner pages, not on the conversion pages', () => {
    // The sticky bar moved from Home to App: Call + Book an Assessment
    // follow the reader everywhere except the pages that ARE those actions.
    expect(render('/services')).toContain('class="mobile-bar"')
    expect(render('/about')).toContain('class="mobile-bar"')
    expect(render('/book')).not.toContain('class="mobile-bar"')
    expect(render('/contact')).not.toContain('class="mobile-bar"')
    // Back-to-top ships in every page's HTML; CSS gates it to phones and
    // JS only toggles the .show class.
    expect(render('/')).toContain('class="back-top"')
    expect(render('/')).toContain('aria-label="Back to top"')
  })

  it('ships the phone slideshow controls for the service rail', () => {
    // Six slides (five services + the catch-all card), dots to jump, and
    // a pause toggle for the 3s auto-advance.
    const home = render('/')
    // The trailing [ "] keeps the `rail-dots` wrapper out of the count.
    expect(home.match(/class="rail-dot[ "]/g) || []).toHaveLength(6)
    expect(home).toContain('aria-label="Go to slide 1"')
    expect(home).toContain('aria-label="Pause slideshow"')
  })

  it('uses labelled, honestly-attributed placeholder photography', () => {
    const home = render('/')
    for (const photo of [
      'hero-consultation',
      'children-family',
      'adults-session',
    ]) {
      expect(home).toContain(photo)
    }
    // The coordinator photo left with the old overlay treatment.
    expect(home).not.toContain('care-coordinator')
    // No floating photo tags anywhere on the home page.
    expect(home.match(/class="photo-tag"/g) || []).toHaveLength(0)
    expect(home).toMatch(/alt="A clinician in conversation with a client/)
    expect(home).toContain('Preview photography: Pexels. Not BACR staff or patients.')
  })

  it('renders the process as a five-step numbered grid', () => {
    const home = render('/')
    expect(home).toContain('process-grid')
    expect(home.match(/class="process-step"/g) || []).toHaveLength(5)
    expect(home.match(/class="process-num"/g) || []).toHaveLength(5)
  })

  it('keeps the audience headings and photos as PRD copy', () => {
    const home = render('/')
    expect(home).toContain('Helping children develop, participate and thrive.')
    expect(home).toContain('Supporting recovery, independence and participation.')
    expect(home.match(/class="audience-photo"/g) || []).toHaveLength(2)
  })
})

describe('care coordinator closing block', () => {
  it('puts the clinicians note and pull quote under the coordinator list', () => {
    const home = render('/')
    const list = home.indexOf('Understand your initial concerns')
    const note = home.indexOf('Your clinicians remain responsible')
    const quote = home.indexOf('The clinicians own the clinical care')
    expect(list).toBeGreaterThan(-1)
    expect(note).toBeGreaterThan(list)
    expect(quote).toBeGreaterThan(note)
  })
})

describe('footer brand block', () => {
  it('puts the address directly under the centre name, above the tagline', () => {
    const home = render('/')
    const footer = home.slice(home.indexOf('footer-brand-text'))
    // The lockup now splits like the header: name, tracked sub line, then
    // the address and the tagline in that order. The sub is located by its
    // closing tag — React SSR may insert a comment between "for" and the
    // interpolated suffix, so a contiguous phrase match is not reliable.
    const name = footer.indexOf('Bodija Advanced Centre')
    const sub = footer.indexOf('Rehabilitation</span>')
    const address = footer.indexOf('Bodija, Ibadan, Oyo State, Nigeria')
    const tagline = footer.indexOf('Rehabilitation, coordinated around you.')
    expect(name).toBeGreaterThan(-1)
    expect(sub).toBeGreaterThan(name)
    expect(address).toBeGreaterThan(sub)
    expect(tagline).toBeGreaterThan(address)
  })
})
