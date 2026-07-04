import { useState } from 'react'
import { contactInfo, getWhatsAppUrl } from '../../data/siteData'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './Contact.css'

function Contact() {
  const headerRef = useScrollReveal()
  const formRef = useScrollReveal()
  const infoRef = useScrollReveal()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    event: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = `Hi! I'm ${form.name}.\nPhone: ${form.phone}\nEvent: ${form.event}\n\n${form.message}`
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <div ref={headerRef} className="contact__header reveal">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Ready to create something beautiful? Reach out and let&apos;s plan your perfect event.
          </p>
        </div>

        <div className="contact__grid">
          <form ref={formRef} className="contact__form reveal" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact__field">
              <label htmlFor="event">Event Type</label>
              <select id="event" name="event" value={form.event} onChange={handleChange} required>
                <option value="">Select event type</option>
                <option value="Wedding">Wedding</option>
                <option value="Reception">Reception</option>
                <option value="Birthday">Birthday</option>
                <option value="Corporate">Corporate Event</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us about your event..."
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="contact__submit">
              Send via WhatsApp
            </button>
          </form>

          <div ref={infoRef} className="contact__info reveal reveal-delay-2">
            <div className="contact__card">
              <span className="contact__card-icon">📞</span>
              <h3>Phone</h3>
              <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}>{contactInfo.phone}</a>
            </div>
           
            <div className="contact__card">
              <span className="contact__card-icon">📍</span>
              <h3>Location</h3>
              <p>{contactInfo.address}</p>
            </div>
            <div className="contact__card">
              <span className="contact__card-icon">🕐</span>
              <h3>Working Hours</h3>
              <p>{contactInfo.hours}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
