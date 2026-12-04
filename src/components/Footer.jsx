import { Link } from 'react-router-dom'
import { brand, footerNav, contact, footer } from '../data/site.js'
import mark from '../assets/bacr-mark.svg'

const [CENTRE, SUFFIX] = brand.name.split(' for ')

// Darkest-surface footer: centre details and address on the left, then the
// routes the six-link header no longer fits across Explore / More. No
// social or legal placeholders.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-brand" aria-label={`${brand.short} — home`}>
            {/* Filtered to pure white so the mark reads on the darkest
                surface; the artwork file itself is untouched. */}
            <img
              src={mark}
              alt={`${brand.short} logo`}
              width="44"
              height="44"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <div className="footer-brand-text">
            {/* The header's two-line lockup: name over the tracked
                uppercase sub, then the address and the tagline. */}
            <strong className="brand-name">{CENTRE}</strong>
            <span className="brand-sub">for {SUFFIX}</span>
            <span>{brand.location}</span>
            <span>{brand.tagline}</span>
          </div>
          <p className="footer-hold">{contact.holdingNote}</p>
        </div>

        <div className="footer-links-col">
          {/* h2, not h4: the footer follows the page's h2/h3 headings and a
              level skip there is exactly what Lighthouse's heading-order audit
              flags. */}
          <h2>Explore</h2>
          <ul className="footer-links">
            {footerNav.explore.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links-col">
          <h2>More</h2>
          <ul className="footer-links">
            {footerNav.more.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/book">Book an Assessment</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{footer.copyright}</span>
        <span>Preview photography: Pexels. Not BACR staff or patients.</span>
      </div>
    </footer>
  )
}
