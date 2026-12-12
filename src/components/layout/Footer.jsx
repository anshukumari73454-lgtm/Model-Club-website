import logo from "../../assets/images/logo.png";
import { navLinks } from "../../data/navLinks";
import { contactInfo } from "../../data/contactInfo";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Column 1: about the club */}
        <div className="footer__brand">
          <div className="footer__logo-row">
            <img src={logo} alt="Model Club logo" className="footer__logo" />
            <h3>Model Club</h3>
          </div>
          <p>Be technical by technique.</p>
        </div>

        {/* Column 2: quick links (same data as the Navbar) */}
        <div>
          <h3 className="footer__title">Quick Links</h3>
          <ul className="footer__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: contact and social links */}
        <div>
          <h3 className="footer__title">Get In Touch</h3>
          <ul className="footer__list">
            <li>{contactInfo.email}</li>
            <li>{contactInfo.address}</li>
          </ul>
          <ul className="footer__socials">
            {contactInfo.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href}>{social.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* new Date().getFullYear() always gives the current year */}
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Model Club. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;