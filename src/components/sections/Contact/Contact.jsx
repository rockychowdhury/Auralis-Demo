import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import styles from './Contact.module.css';

export default function Contact({ site }) {
  const cards = [
    {
      icon: FaPhoneAlt,
      label: 'Call Us',
      value: site.phone,
      href: site.phoneHref,
      sub: 'Sunday – Saturday, 9am – 5pm',
    },
    {
      icon: FaEnvelope,
      label: 'Email Us',
      value: site.email,
      href: `mailto:${site.email}`,
      sub: 'We reply within 24 hours',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Visit Campus',
      value: '114/116, Mazar Rd, Dhaka',
      href: site.mapUrl,
      sub: 'View on Google Maps',
      external: true,
    },
    {
      icon: FaClock,
      label: 'Office Hours',
      value: 'Sunday – Saturday',
      href: null,
      sub: '9:00 AM – 5:00 PM',
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          light
          eyebrow="Get In Touch"
          title="We're Here to Help You"
          text="Reach out to our admissions team or visit us on campus. We're happy to answer any questions about programmes, fees, scholarships or campus life."
        />

        <div className={styles.grid}>
          {cards.map((card, index) => {
            const IconCmp = card.icon;
            const ValueTag = card.href ? 'a' : 'span';
            const valueProps = card.href
              ? {
                  href: card.href,
                  ...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
                }
              : {};

            return (
              <Reveal key={card.label} delay={index * 80}>
                <article className={styles.card}>
                  <div className={styles.icon}>
                    <IconCmp aria-hidden="true" />
                  </div>
                  <h3>{card.label}</h3>
                  <ValueTag className={styles.value} {...valueProps}>
                    {card.value}
                  </ValueTag>
                  <p>{card.sub}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className={styles.actions}>
          <Button variant="accent" href="https://primeuniversity.ac.bd/contact.php">
            Send a Message
          </Button>
          <Button variant="outline-light" href="https://primeuniversity.ac.bd/admission.php">
            Apply Online
          </Button>
        </div>
      </div>
    </section>
  );
}
