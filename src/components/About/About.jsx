import { stats } from '../../data/siteData'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import './About.css'
import aboutImage from '../../assets/images/decoration1.jpg'

function About() {
  const textRef = useScrollReveal()
  const imageRef = useScrollReveal()
  const statsRef = useScrollReveal()

  return (
    <section id="about" className="about">
      <div className="about__inner">
        <div className="about__grid">
          <div ref={textRef} className="about__content reveal">
            <span className="section-label">About Us</span>
            <h2 className="section-title about__title">
              Where Dreams Meet Design
            </h2>
            <div className="gold-line about__line" />
            {/* <p className="about__text">
              At Dwarkesh Event Decoration, we believe every celebration deserves
              to be extraordinary. With over 8 years of experience crafting
              breathtaking wedding and event setups across Gujarat, our passionate
              team blends artistry with precision to bring your vision to life.
            </p>
            <p className="about__text">
              From intricate floral arrangements to grand stage designs, we handle
              every detail with the care and elegance your special day deserves.
              Your joy is our masterpiece.
            </p> */}
            <ul className="about__features">
              <li>Premium quality materials &amp; fresh flowers</li>
              <li>Custom theme design &amp; mood boards</li>
              <li>On-time setup &amp; professional team</li>
              <li>Affordable packages for every budget</li>
            </ul>
          </div>

          <div ref={imageRef} className="about__visual reveal reveal-delay-2">
            <div className="about__image-wrap">
            <img
  src={aboutImage}
  alt="Dwarkesh Event Decoration"
  loading="lazy"
/>
              <div className="about__image-frame" />
            </div>
          </div>
        </div>

        <div ref={statsRef} className="about__stats reveal">
          {stats.map((stat, index) => (
            <div key={stat.label} className={`about__stat reveal-delay-${index + 1}`}>
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
