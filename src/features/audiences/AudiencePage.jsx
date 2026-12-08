import PageHero from '../../components/PageHero.jsx'
import CtaBand from '../../components/CtaBand.jsx'
import childrenPhoto from '../../assets/home/children-consultation.webp'
import adultsPhoto from '../../assets/home/adults-session.webp'

// One photo per audience page — honestly-attributed Pexels placeholders, each
// chosen to match the page's content. The band is full-bleed and flush to the
// page hero, so `pos` matters: the band's aspect ratio forces a vertical crop,
// and these offsets keep both subjects' faces inside it at every width.
const PHOTOS = {
  'For Children': {
    src: childrenPhoto,
    alt: 'A child high-fiving a therapist during a consultation, seated between their parents',
    w: 1600,
    h: 1067,
    // Top-anchored: the therapist's hair starts ~21% down the source.
    // Centering vertically (as the adults photo does) would crop his head at
    // desktop widths and drop the parents into the band's 56px dissolve;
    // anchoring to the top keeps every face clear of it at every width.
    pos: 'center top',
  },
  'For Adults': {
    src: adultsPhoto,
    alt: 'A clinician treating an adult client during a rehabilitation session',
    w: 1200,
    h: 640,
    pos: 'center 50%',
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

      {/* Full-bleed band flush against the page hero's base rule — the photo
          is the page's opening stage, not a card floated in the text column. */}
      {photo ? (
        <figure className="page-figure">
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: photo.pos }}
          />
        </figure>
      ) : null}

      <section className="section">
        <div className="container">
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
