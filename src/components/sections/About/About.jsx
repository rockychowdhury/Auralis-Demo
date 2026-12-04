import { FaCheckCircle } from 'react-icons/fa';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import styles from './About.module.css';

const points = [
  'UGC-approved with internationally recognised degree programs',
  '100+ highly qualified and research-active faculty members',
  'Modern libraries, labs and digital learning infrastructure',
  'Dedicated career centre with industry placement programmes',
  'Active student clubs, sports and cultural programmes',
];

export default function About() {
  return (
    <section className="section section--soft" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <div className={styles.media}>
            <div className={styles.frame} />
            <img
              src="https://primeuniversity.ac.bd/admin/uploads/sliders/c6550d995d5c24b02ec0620c.png"
              alt="Prime University graduates celebrating"
              loading="lazy"
              className={styles.image}
            />
            <div className={styles.badge}>
              <strong>24</strong>
              <span>Years of Excellence</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={styles.content}>
            <span className={styles.eyebrow}>About the University</span>
            <h2 id="about-title">Shaping Leaders Since 2002</h2>
            <p>
              Enhance your knowledge and grow professionally by learning new skills anytime, anywhere.
              Access expert-led courses designed to help you succeed in your career, all from the
              comfort of your home.
            </p>
            <ul className={styles.list}>
              {points.map((point) => (
                <li key={point}>
                  <FaCheckCircle aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <Button variant="primary" href="https://primeuniversity.ac.bd/apply-now">
                Apply Now
              </Button>
              <Button variant="outline" href="https://primeuniversity.ac.bd/contact.php">
                Contact Us
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
