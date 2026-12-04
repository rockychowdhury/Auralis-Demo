import { useEffect, useRef, useState } from 'react';
import { FaBars, FaChevronDown } from 'react-icons/fa';
import Button from '@/components/common/Button';
import MegaMenu from '@/components/layout/MegaMenu';
import MobileMenu from '@/components/layout/MobileMenu';
import useMediaQuery from '@/hooks/useMediaQuery';
import styles from './Header.module.css';

export default function Header({ site, navigation }) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 991px)');
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!navRef.current?.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!isMobile) setMobileOpen(false);
  }, [isMobile]);

  const toggleMenu = (label) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="/" className={styles.brand}>
          <img src={site.logoHeader} alt={site.name} />
        </a>

        {!isMobile && (
          <nav className={styles.nav} aria-label="Main" ref={navRef}>
            <ul className={styles.list}>
              {navigation.map((item) => {
                if (item.mega) {
                  const open = openMenu === item.label;
                  return (
                    <li
                      key={item.label}
                      className={styles.hasMenu}
                      onMouseEnter={() => setOpenMenu(item.label)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        className={styles.link}
                        aria-expanded={open}
                        onClick={() => toggleMenu(item.label)}
                      >
                        {item.label}
                        <FaChevronDown />
                      </button>
                      <MegaMenu groups={item.groups} open={open} />
                    </li>
                  );
                }

                if (item.links) {
                  const open = openMenu === item.label;
                  return (
                    <li
                      key={item.label}
                      className={styles.hasMenu}
                      onMouseEnter={() => setOpenMenu(item.label)}
                      onMouseLeave={() => setOpenMenu(null)}
                    >
                      <button
                        type="button"
                        className={styles.link}
                        aria-expanded={open}
                        onClick={() => toggleMenu(item.label)}
                      >
                        {item.label}
                        <FaChevronDown />
                      </button>
                      {open && (
                        <ul className={styles.dropdown}>
                          {item.links.map((link) => (
                            <li key={link.label}>
                              <a href={link.href}>{link.label}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <a className={styles.link} href={item.href}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        <div className={styles.actions}>
          {!isMobile && (
            <Button variant="accent" href={site.applyUrl} size="sm">
              Apply Now
            </Button>
          )}
          {isMobile && (
            <button
              type="button"
              className={styles.burger}
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <FaBars />
            </button>
          )}
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navigation={navigation}
        site={site}
      />
    </header>
  );
}
