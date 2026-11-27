import { useEffect, useMemo, useState } from 'react'
import './BrollGallery.css'

// Replace these local paths with your own photos as you prepare the media.
// Put files in public/media/playground/ and use paths like /media/playground/photo.jpg.
const brollItems = [
  { src: '/media/goa.jpeg', caption: 'A little time away', alt: 'Travel moment in Goa' },
  { src: '/media/mirrorone.jpeg', caption: 'A frame from the camera roll', alt: 'Mirror portrait' },
  { src: '/media/bikelook.jpeg', caption: 'Out and about', alt: 'Personal outdoor photograph' },
  { src: '/media/mirrortwo.jpeg', caption: 'Off-script moments', alt: 'Mirror photograph' },
  { src: '/media/divyansh-portrait-preview.jpg', caption: 'The human behind the build', alt: 'Portrait photograph' },
]

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const handleKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  if (!item) return null
  return (
    <div className="playground-lightbox" role="dialog" aria-modal="true" aria-label={item.caption} onClick={onClose}>
      <button className="playground-lightbox__close" onClick={onClose} aria-label="Close image">×</button>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption>{item.caption}</figcaption>
      </figure>
    </div>
  )
}

export default function BrollGallery({
  eyebrow = 'THE OTHER 50% / 04',
  title = 'THE PLAYGROUND.',
  description = 'Not everything needs a roadmap. A moving moodboard of the places, frames, experiments and little side quests that keep me curious.',
}) {
  const [selected, setSelected] = useState(null)
  const columns = useMemo(() => {
    const result = [[], [], [], []]
    brollItems.forEach((item, index) => result[index % 4].push(item))
    return result
  }, [])

  return (
    <section className="playground-gallery" aria-label="Personal photo playground">
      <header className="playground-gallery__header">
        <div>
          <span className="playground-gallery__eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
        </div>
        <p>{description}</p>
      </header>

      <div className="playground-gallery__mosaic">
        {columns.map((column, index) => (
          <div className={`playground-gallery__column playground-gallery__column--${index + 1}`} key={index}>
            <div className="playground-gallery__track" style={{ '--duration': `${28 + index * 7}s`, '--delay': `${index * -4}s` }}>
              {[...column, ...column, ...column].map((item, itemIndex) => (
                <button
                  className={`playground-gallery__tile playground-gallery__tile--${itemIndex % 3}`}
                  key={`${item.src}-${itemIndex}`}
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`View ${item.caption}`}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <span>{item.caption}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <footer className="playground-gallery__footer">
        <span>PERSONAL ARCHIVE · ALWAYS A WORK IN PROGRESS</span>
        <span>HOVER TO PAUSE · SELECT A FRAME TO VIEW</span>
      </footer>
      <Lightbox item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
