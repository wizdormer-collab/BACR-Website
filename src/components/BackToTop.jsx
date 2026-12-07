import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'

// Phone-only (CSS gates it to <=680px) scroll affordance: fades in once the
// reader is 600px down and jumps back to the top. The scroll follows the
// sheet's html { scroll-behavior: smooth }, which the reduced-motion block
// already downgrades to instant. The .show class is toggled via
// the DOM (not state) so scrolling never re-renders the tree; the SSR HTML
// ships without it, so no-JS readers never see the control.
export default function BackToTop() {
  const ref = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      ref.current?.classList.toggle('show', window.scrollY > 600)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      ref={ref}
      className="back-top"
      aria-label="Back to top"
      onClick={() => window.scrollTo(0, 0)}
    >
      <Icon name="arrowUp" size={20} />
    </button>
  )
}
