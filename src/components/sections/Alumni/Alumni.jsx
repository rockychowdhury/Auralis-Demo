import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import styles from './Alumni.module.css';

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Alumni({ items }) {
  return (
    <section className="section section--soft" aria-labelledby="alumni-title">
      <div className="container">
        <SectionHeading
          id="alumni-title"
          eyebrow="Our Legacy"
          title="Notable Alumni"
          text="Our graduates are making a difference across industries, institutions and borders — carrying the Prime University legacy forward."
        />
        <div className={styles.grid}>
          {items.map((person, index) => (
            <Reveal key={person.name} delay={index * 80}>
              <article className={styles.card}>
                <div className={styles.avatar} aria-hidden="true">
                  {initials(person.name)}
                </div>
                <h3>{person.name}</h3>
                <p className={styles.role}>{person.role}</p>
                {person.org && <p className={styles.org}>{person.org}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
