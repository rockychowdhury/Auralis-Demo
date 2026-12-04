import { useState } from 'react';
import { FaChevronDown, FaTimes } from 'react-icons/fa';
import Button from '@/components/common/Button';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ open, onClose, navigation, site }) {
  const [expanded, setExpanded] = useState(null);

  if (!open) return null;

  const toggle = (label) => {
    setExpanded((prev) => (prev === label ? null : label));
  };

  return (
    <div className={styles.drawer} role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className={styles.head}>
        <img src={site.logoHeader} alt={site.name} className={styles.logo} />
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
          <FaTimes />
        </button>
      </div>

      <nav className={styles.nav}>
        <ul>
          {navigation.map((item) => {
            if (item.mega || item.links) {
              const isOpen = expanded === item.label;
              const children = item.mega
                ? item.groups.flatMap((g) => g.links)
                : item.links;

              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className={styles.item}
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.label)}
                  >
                    {item.label}
                    <FaChevronDown className={isOpen ? styles.rotated : ''} />
                  </button>
                  {isOpen && (
                    <ul className={styles.sub}>
                      {children.map((link) => (
                        <li key={link.label}>
                          <a href={link.href} onClick={onClose}>
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={item.label}>
                <a className={styles.item} href={item.href} onClick={onClose}>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.cta}>
        <Button variant="accent" href={site.applyUrl} onClick={onClose}>
          Apply Now
        </Button>
      </div>
    </div>
  );
}
