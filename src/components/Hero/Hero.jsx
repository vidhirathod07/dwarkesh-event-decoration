import { getWhatsAppUrl } from "../../data/siteData";
import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" />
      <div className="hero__overlay" />

      <div className="hero__content">
        <p className="hero__tagline animate-fade-up">Luxury Event Decoration</p>
        <h1 className="hero__title animate-fade-up animate-delay-1">
          Crafting Timeless
          <span> Celebrations</span>
        </h1>
        <div className="hero__line animate-fade-up animate-delay-2" />
        <p className="hero__subtitle animate-fade-up animate-delay-3">
          Premium wedding &amp; event décor that transforms your special moments
          into unforgettable masterpieces of elegance and beauty.
        </p>
        <div className="hero__actions animate-fade-up animate-delay-4">
          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--primary">
            Book Consultation
          </a>
          <a href="#gallery" className="hero__btn hero__btn--secondary">
            View Our Work
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}

export default Hero
