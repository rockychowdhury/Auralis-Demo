import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import styles from './TopBar.module.css';

export default function TopBar({ site }) {
  return (
    <div className={styles.topBar}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <a href={site.phoneHref}>
            <FaPhoneAlt aria-hidden="true" /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`}>
            <FaEnvelope aria-hidden="true" /> {site.email}
          </a>
          <span>
            <FaMapMarkerAlt aria-hidden="true" /> {site.address}
          </span>
        </div>
        <div className={styles.right}>
          <div className={styles.links}>
            {site.topLinks.map((link, i) => (
              <span key={link.label}>
                {i > 0 && <span className={styles.sep}>/</span>}
                <a href={link.href}>{link.label}</a>
              </span>
            ))}
          </div>
          <div className={styles.social}>
            <span>Follow On:</span>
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
        </div>
      </div>
    </div>
  );
}
