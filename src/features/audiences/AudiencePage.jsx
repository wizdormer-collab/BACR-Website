import PageHero from '../../components/PageHero.jsx'
import CtaBand from '../../components/CtaBand.jsx'
import childrenPhoto from '../../assets/home/children-family.webp'
import adultsPhoto from '../../assets/home/adults-session.webp'

// One photo per audience page — the same honestly-attributed placeholders
// the home cards use, each chosen to match the page's content.
const PHOTOS = {
  'For Children': {
    src: childrenPhoto,
    alt: 'A smiling girl sitting on an examination table holding a yellow balloon',
    w: 1200,
    h: 1455,
  },
  'For Adults': {
    src: adultsPhoto,
    alt: 'A clinician treating an adult client during a rehabilitation session',
    w: 1200,
    h: 640,
  },
}

function splitList(items) {
  const mid = Math.ceil(items.length / 2)
  return [items.slice(0, mid), items.slice(mid)]
}

export default function AudiencePage({ data }) {
  const [left, right] = splitList(data.items)
  const bodyParagraphs = data.paragraphs.slice(1)
  const photo = PHOTOS[data.kicker]

  return (
    <>
      <PageHero
        variant="light"
        kicker={data.kicker}
        title={data.headline}
        subtitle={data.paragraphs[0]}
      />

      <section className="section">
        <div className="container">
          {photo ? (
            <figure className="page-figure">
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ) : null}

          <div className="section-head">
            {bodyParagraphs.map((text) => (
              <p key={text.slice(0, 24)} className="text-muted">
                {text}
              </p>
            ))}
          </div>

          <span className="kicker">{data.listLabel}</span>
          <div className="grid grid-2">
            <ul className="list-check">
              {left.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="list-check">
              {right.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
