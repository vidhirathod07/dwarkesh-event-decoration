import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">✦ Dwarkesh Event Decoration</span>
          <p>Making your special moments beautiful, one celebration at a time.</p>
        </div>
        <div className="footer__divider" />
        <p className="footer__copy">
          &copy; {year} Dwarkesh Event Decoration. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
