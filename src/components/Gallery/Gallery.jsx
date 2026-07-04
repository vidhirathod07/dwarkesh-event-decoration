import { galleryImages } from '../../data/galleryData'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Gallery.css'

function GalleryItem({ image, index }) {
  const ref = useScrollReveal()
  const delayClass = `reveal-delay-${(index % 5) + 1}`

  return (
    <figure
      ref={ref}
      className={`gallery__item reveal ${delayClass} ${image.featured ? 'gallery__item--featured' : ''}`}
    >
      <div className="gallery__card">
        <img src={image.src} alt={image.alt} loading="lazy" />
        <div className="gallery__overlay">
          <span className="gallery__number">0{image.id}</span>
          <h3 className="gallery__title">{image.title}</h3>
          <span className="gallery__line" />
        </div>
      </div>
    </figure>
  )
}

function Gallery() {
  const headerRef = useScrollReveal()

  return (
    <section id="gallery" className="gallery">
      <div className="gallery__inner">
        <div ref={headerRef} className="gallery__header reveal">
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Decoration Gallery</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Real celebrations we&apos;ve styled — from housewarming ceremonies to
            grand wedding setups across Gujarat.
          </p>
        </div>

        <div className="gallery__grid">
          {galleryImages.map((image, index) => (
            <GalleryItem key={image.id} image={image} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
