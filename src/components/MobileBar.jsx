import { Link } from 'react-router-dom'
import { contactConfig } from '../lib/site.config.js'

// Phone-only sticky action bar (CSS gates it to <=680px), rendered by App
// so every route except /book and /contact carries the same pair of actions.
// "Call" becomes a tel: link only when contactConfig carries a real number —
// otherwise it routes to the contact page, because fabricated digits fail
// the content tests.
export default function MobileBar() {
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
