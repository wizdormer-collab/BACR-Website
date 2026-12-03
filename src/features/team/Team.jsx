import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import CtaBand from '../../components/CtaBand.jsx'
import Icon from '../../components/Icon.jsx'
import { team } from '../../data/site.js'

const DISCIPLINE_ICONS = {
  Physiotherapy: 'activity',
  'Occupational Therapy': 'hand',
  'Speech & Language Therapy': 'chat',
  Audiology: 'waves',
  'Behavioural and Developmental Care': 'brain',
  'Behavioural Therapy': 'brain',
  'Psychological Support': 'heart',
  'Clinical Case Coordination': 'clipboard',
  'Medical and Rehabilitation Oversight': 'shield',
  'Medical & Rehabilitation Oversight': 'shield',
}

export default function Team() {
  return (
    <>
      <PageHero
        variant="light"
        kicker={team.kicker}
        title={team.headline}
        subtitle={team.intro}
      />

      {/* The old section-head here repeated /services verbatim — headline,
          paragraphs and note. What only the team page has is the roster, so
          the chips (labelled with team's own listLabel) carry the section. */}
      <section className="section">
        <div className="container">
          <p className="text-muted center" style={{ maxWidth: 720, margin: '0 auto 26px' }}>
            {team.listLabel}
          </p>

          <div className="center">
            <div className="chip-grid">
              {team.items.map((discipline) => (
                <span className="chip chip-lg" key={discipline}>
                  <Icon name={DISCIPLINE_ICONS[discipline] || 'users'} size={16} />
                  {discipline}
                </span>
              ))}
            </div>
          </div>

          <p className="center" style={{ margin: '32px auto 0' }}>
            <Link to="/services" className="btn btn-outline">
              How our services fit together
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
