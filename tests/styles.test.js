import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const css = readFileSync(path.join(ROOT, 'src/styles/global.css'), 'utf8')
const block = (selector) => (css.match(new RegExp(`${selector}\\s*\\{[^}]*\\}`)) || [''])[0]

// First @media block matching query, brace-matched — block() can't nest.
const mediaBlock = (query) => {
  const start = css.indexOf(query)
  if (start < 0) return ''
  let depth = 0
  for (let i = css.indexOf('{', start); i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}') {
      depth--
      if (depth === 0) return css.slice(start, i + 1)
    }
  }
  return ''
}

describe('brand tokens are the logo values', () => {
  it('uses the sampled navy, indigo and green', () => {
    expect(css).toMatch(/--navy:\s*#160958/)
    expect(css).toMatch(/--indigo:\s*#534cea/)
    expect(css).toMatch(/--green:\s*#00e24b/)
    // Headline ink: the brand green darkened to pass text contrast.
    expect(css).toMatch(/--green-ink:\s*#00a133/)
  })

  it('keeps one Plus Jakarta Sans family for display and body', () => {
    // The brief specifies a single self-hosted family at 400/600/800. Inter
    // stays self-hosted as the stack's fallback and its preload.
    expect(css).toMatch(/--font-display:\s*'Plus Jakarta Sans'/)
    expect(css).toMatch(/--font-body:\s*'Plus Jakarta Sans',\s*'Inter'/)
  })
})

describe('type never shrinks below a readable mobile size', () => {
  it('sets body text to 16px and ships no root font-size shrink', () => {
    // The previous sheet dropped html to 13.6px on mobile, which made every
    // rem-based rule smaller than the platform default.
    expect(css).toMatch(/body\s*\{[^}]*font-size:\s*16px/)
    expect(css).not.toMatch(/html\s*\{[^}]*font-size:\s*13\.6px/)
    expect(css).not.toMatch(/@media[^{]*\{[^@]*html\s*\{[^}]*font-size:\s*1[0-5](?:\.\d+)?px/)
  })

  it('caps the reading measure so long PRD paragraphs stay legible', () => {
    expect(block('\\.lead')).toMatch(/max-width:\s*62ch/)
    expect(css).toMatch(/\.section-head\s*\{[^}]*max-width:\s*780px/)
  })
})

describe('the shell cannot scroll sideways', () => {
  it('clips horizontal overflow without turning the page into a scroll box', () => {
    expect(css).toMatch(/html,\s*\nbody\s*\{[^}]*overflow-x:\s*clip/)
  })

  it('uses fluid container gutters rather than a fixed desktop width', () => {
    expect(block('\\.container')).toMatch(/max-width:\s*var\(--max\)/)
    expect(css).toMatch(/--gutter:\s*clamp\(20px,\s*4vw,\s*32px\)/)
  })
})

describe('buttons keep their own foregrounds', () => {
  it('the CTA band never repaints buttons through a bare link rule', () => {
    // `.cta a` would outrank `.btn-ghost` and turn the label navy on navy.
    expect(css).not.toMatch(/\.cta\s+a\s*\{/)
    expect(css).not.toMatch(/\.cta\s+a:hover\s*\{/)
  })

  it('ghost buttons stay white on the navy band', () => {
    expect(block('\\.btn-ghost')).toMatch(/color:\s*#fff/)
    expect(block('\\.btn-ghost')).toMatch(/border-color:\s*rgba\(255,\s*255,\s*255/)
  })

  it('the on-dark action is a white pill with a navy label', () => {
    expect(block('\\.btn-white')).toMatch(/background:\s*#fff/)
    expect(block('\\.btn-white')).toMatch(/color:\s*var\(--navy\)/)
  })

  it('buttons are pills with a 44px minimum touch target', () => {
    expect(block('\\.btn')).toMatch(/border-radius:\s*var\(--radius-pill\)/)
    expect(block('\\.btn')).toMatch(/min-height:\s*48px/)
    expect(block('\\.btn-sm')).toMatch(/min-height:\s*44px/)
    // The secondary action carries a real 2px boundary, not a hairline.
    expect(block('\\.btn-outline')).toMatch(/border:\s*2px solid/)
  })
})

describe('Calm Clinic home art direction', () => {
  it('the hero pairs one large headline with a photo that dissolves into the page', () => {
    const h1 = block('\\.hero h1')
    expect(h1).toMatch(/font-size:\s*var\(--step-h1\)/)
    expect(h1).toMatch(/font-weight:\s*800/)
    expect(h1).toMatch(/letter-spacing:\s*-1\.5px/)
    // The accent moved from an underline bar to the words themselves.
    expect(block('\\.hero h1 \\.hl')).toMatch(/color:\s*var\(--green-ink\)/)
    // The brief's height, not a 4/5 portrait — and no frame: the photo
    // runs off the right edge with a 56px top dissolve, the phone's
    // blend treatment, instead of the old 24px-radius panel.
    expect(block('\\.hero-photo')).toMatch(/height:\s*clamp\(320px/)
    expect(block('\\.hero-photo')).toMatch(/border-radius:\s*0/)
    expect(block('\\.hero-photo')).toMatch(/mask-image:\s*linear-gradient\(to bottom/)
    expect(block('\\.hero-photo img')).toMatch(/object-fit:\s*cover/)
  })

  it('ships no hero overlays — photo tags, quote card or index line', () => {
    expect(css).not.toContain('hero-quote')
    expect(css).not.toContain('photo-tag')
    expect(css).not.toContain('hero-index')
    expect(css).not.toContain('hero-panel')
    expect(css).not.toContain('approach-row')
  })

  it('services are a three-up card grid on desktop, a snap rail on phones', () => {
    expect(block('\\.service-grid')).toMatch(
      /grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/,
    )
    expect(block('\\.service-icon')).toMatch(/width:\s*48px/)
    expect(css).not.toContain('service-num')
    expect(css).not.toContain('mini-list')
    expect(css).not.toContain('service-track')
    // The old always-on side-scroller stays gone: snapping lives only in
    // the 680px block, where the rail is user-swipeable with a 3s
    // auto-advance (Home.jsx ServicesSection).
    const phone = mediaBlock('@media (max-width: 680px)')
    expect(phone).toContain('scroll-snap-type')
    expect(css.match(/scroll-snap-type/g)).toHaveLength(1)
  })

  it('the trust strip is a three-column band with centred pairs', () => {
    expect(block('\\.trust-grid')).toMatch(/grid-template-columns:\s*repeat\(3,\s*1fr\)/)
    expect(block('\\.trust-item')).toMatch(/align-items:\s*center/)
    expect(css).not.toMatch(/\.trust-item\s*\{[^}]*align-items:\s*flex-start/)
  })

  it('the process is a five-step numbered grid, not a scroll rail', () => {
    expect(block('\\.process-grid')).toMatch(/grid-template-columns:\s*repeat\(5,\s*minmax\(0,\s*1fr\)\)/)
    expect(block('\\.process-num')).toMatch(/border-radius:\s*50%/)
    expect(css).not.toContain('--process-fill')
    expect(css).not.toContain('process-list')
  })

  it('drops decorative SVG artwork from the stylesheet', () => {
    const home = readFileSync(path.join(ROOT, 'src/features/home/Home.jsx'), 'utf8')
    expect(home).not.toContain('AudienceArt')
    expect(home).not.toContain('HeroBloom')
    expect(css).not.toContain('hero-bloom')
    expect(css).not.toContain('audience-svg')
  })
})

describe('inner pages share the quiet clinical surface', () => {
  it('page heroes are white with a rule, not a gradient band', () => {
    expect(block('\\.page-hero')).toMatch(/background:\s*#fff/)
    expect(block('\\.page-hero')).toMatch(/border-bottom:\s*1px solid var\(--line\)/)
    expect(block('\\.page-hero-inner h1')).toMatch(/font-size:\s*clamp\(2\.05rem/)
  })

  it('cards are flat bordered surfaces', () => {
    expect(block('\\.card')).toMatch(/border:\s*1px solid var\(--line\)/)
    expect(block('\\.card')).toMatch(/background:\s*#fff/)
    expect(block('\\.card')).not.toMatch(/box-shadow/)
  })

  it('the body logo is not boxed in a bordered card', () => {
    const logo = block('\\.about-logo')
    expect(logo).not.toMatch(/border:/)
    expect(logo).not.toMatch(/background:/)
    expect(logo).not.toMatch(/box-shadow:/)
  })

  it('the footer mark keeps its aspect ratio', () => {
    expect(block('\\.footer-brand img')).toMatch(/height:\s*44px/)
    expect(block('\\.footer-brand img')).toMatch(/width:\s*auto/)
  })
})

describe('forms and responsive behaviour are mobile-first safe', () => {
  it('fields fill their column and stack below 680px', () => {
    expect(block('\\.field input,\\s*\\n\\.field select,\\s*\\n\\.field textarea')).toMatch(/width:\s*100%/)
    expect(css).toMatch(/@media \(max-width:\s*680px\)[\s\S]*\.form-grid\s*\{\s*grid-template-columns:\s*1fr/)
  })

  it('the mobile menu replaces the desktop nav before the header can overflow', () => {
    // The nine nav links plus the CTA need ~1100px; collapsing at 1160 keeps
    // the CTA inside the gutter on small laptops and tablets.
    expect(css).toMatch(/@media \(max-width:\s*1160px\)[\s\S]*\.desk-nav,[\s\S]*?\.header-cta\s*\{\s*display:\s*none/)
    expect(css).toMatch(/@media \(max-width:\s*1160px\)[\s\S]*\.nav-toggle\s*\{\s*display:\s*grid/)
  })

  it('motion is opt-outable', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion:\s*reduce\)[\s\S]*transition:\s*none !important/)
  })
})

describe('phone-only chrome never leaks onto desktop', () => {
  const phone = mediaBlock('@media (max-width: 680px)')

  it('back-to-top is hidden by default and shown in the 680px block', () => {
    expect(block('\\.back-top')).toMatch(/display:\s*none/)
    expect(phone).toMatch(/\.back-top\s*\{\s*display:\s*grid/)
    // The sticky action bar was removed by request: no :has(.mobile-bar)
    // offsets remain, so the button keeps its base bottom inset.
    expect(css).not.toContain('mobile-bar')
  })

  it('the scroll progress line is display-gated the same way', () => {
    expect(block('\\.scroll-progress')).toMatch(/display:\s*none/)
    expect(phone).toMatch(/\.scroll-progress\s*\{\s*display:\s*block/)
  })

  it('locks the page behind the open menu and dims the rest', () => {
    expect(css).toMatch(/html\.nav-lock,\s*body\.nav-lock\s*\{\s*overflow:\s*hidden/)
    expect(block('\\.mnav-backdrop')).toMatch(/position:\s*fixed/)
    // The panel scrolls itself instead of chaining to the locked page.
    expect(block('\\.mnav-panel')).toMatch(/overscroll-behavior:\s*contain/)
  })

  it('hides the location/call strip on phones', () => {
    // The sticky bar carries Call below680px; the address repeats in the
    // footer. The copy itself stays in the DOM (content pins).
    expect(phone).toMatch(/\.top-strip\s*\{\s*display:\s*none/)
  })

  it('keeps the reassurance band three-across like the desktop', () => {
    // Stacked rows were reverted by request: phones keep the PC's three
    // cells with vertical dividers — tile over label, so each copy block
    // wraps to two even lines instead of breaking words mid-cell.
    expect(phone).toMatch(/\.trust-grid\s*\{\s*grid-template-columns:\s*repeat\(3/)
    expect(phone).toMatch(/\.trust-item \+ \.trust-item\s*\{[^}]*border-left/)
  })

  it('gates the services slideshow to phones with the rail', () => {
    // No controls by request — the rail just glides. The snap rail and
    // its 80% cards live only in the 680px block.
    expect(phone).toMatch(/\.service-card\s*\{\s*flex:\s*0 0 80%/)
    expect(css).not.toContain('rail-controls')
    expect(css).not.toContain('rail-dot')
    expect(css).not.toContain('rail-toggle')
  })
})
