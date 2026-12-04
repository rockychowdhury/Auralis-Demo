import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import Button from '@/components/common/Button';
import styles from './Footer.module.css';

export default function Footer({ site, columns, bottomLinks, tagline }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <img src={site.logoFooter} alt={site.name} className={styles.logo} />
          <p>{tagline}</p>
          <div className={styles.social}>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
          <Button variant="accent" href="https://primeuniversity.ac.bd/contact.php" size="sm">
            Contact Us
          </Button>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className={styles.heading}>{col.title}</h4>
            <ul className={styles.links}>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className={styles.heading}>Get In Touch</h4>
          <ul className={styles.contact}>
            <li>
              <FaPhoneAlt aria-hidden="true" />
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>
              <FaEnvelope aria-hidden="true" />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <FaMapMarkerAlt aria-hidden="true" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>
            © 2026 {site.name}. All Rights Reserved. Designed with ❤ for Excellence in Education
          </p>
          <div className={styles.bottomLinks}>
            {bottomLinks.map((link, i) => (
              <span key={link.label}>
                {i > 0 && <span className={styles.pipe}>|</span>}
                <a href={link.href}>{link.label}</a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
