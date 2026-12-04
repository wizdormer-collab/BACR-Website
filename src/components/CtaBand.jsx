import { Link } from 'react-router-dom'
import { journey } from '../data/site.js'

// Dark closing band: white heading, one white pill action, and the
// referral text link that folded the old referrers strip into the CTA.
export default function CtaBand() {
  return (
    <section className="cta" id="start-your-journey">
      <div className="container cta-inner">
        <div className="cta-copy">
          <span className="kicker">{journey.kicker}</span>
          <h2>{journey.headline}</h2>
          <p>{journey.text}</p>
        </div>
        <div className="cta-actions">
          <Link to={journey.primary.to} className="btn btn-white">
            {journey.primary.label}
          </Link>
          <Link to={journey.secondary.to} className="cta-referral">
            Are you a doctor or school? Make a referral{' '}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
