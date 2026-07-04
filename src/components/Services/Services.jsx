import { services } from '../../data/siteData'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Services.css'

function ServiceCard({ service, index }) {
  const ref = useScrollReveal()
  const delayClass = `reveal-delay-${(index % 6) + 1}`

  return (
    <article ref={ref} className={`service-card reveal ${delayClass}`}>
      <div className="service-card__icon">{service.icon}</div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.description}</p>
      <div className="service-card__line" />
    </article>
  )
}

function Services() {
  const headerRef = useScrollReveal()

  return (
    <section id="services" className="services">
      <div className="services__inner">
        <div ref={headerRef} className="services__header reveal">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Our Premium Services</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            From intimate gatherings to grand weddings, we deliver exquisite
            décor tailored to your vision and budget.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
