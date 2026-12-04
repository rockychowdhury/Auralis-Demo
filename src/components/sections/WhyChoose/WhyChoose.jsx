import Icon from '@/components/common/Icon';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import styles from './WhyChoose.module.css';

export default function WhyChoose({ items }) {
  return (
    <section className="section" aria-labelledby="why-choose-title">
      <div className="container">
        <SectionHeading
          id="why-choose-title"
          eyebrow="Why Choose Us"
          title="A University Built for Your Success"
          text="Prime University offers a world-class learning environment with expert faculty, state-of-the-art facilities and an industry-connected curriculum designed to launch your career."
        />
        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className={styles.card}>
                <div className={styles.icon}>
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
