import BrandLogo from './BrandLogo'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Demo Impact', href: '#impact' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo-link" aria-label="WarmthLink Home">
              <BrandLogo size={32} />
            </a>
            <p className="footer__tagline">
              Connecting Winter Donations with People Who Need Them.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            <span className="footer__nav-heading">Explore</span>
            <ul className="footer__links">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} WarmthLink · Built for a Hackathon Prototype
          </p>
          <p className="footer__note">
            Sample statistics are demo data only — no real donations or authentication active.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
