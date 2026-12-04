import { FaCalendarAlt, FaGraduationCap, FaHandHoldingUsd } from 'react-icons/fa';
import Button from '@/components/common/Button';
import styles from './Admissions.module.css';

const info = [
  {
    icon: FaCalendarAlt,
    title: 'Application Deadline',
    text: 'Summer Semester 2026 – Rolling admissions',
  },
  {
    icon: FaGraduationCap,
    title: '20+ Programs Available',
    text: 'Undergraduate, Postgraduate & Diploma',
  },
  {
    icon: FaHandHoldingUsd,
    title: 'Scholarships Available',
    text: 'Merit-based & need-based financial aid',
  },
];

export default function Admissions({ applyUrl }) {
  return (
    <section className={styles.section} aria-labelledby="admissions-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Admissions Open</span>
          <h2 id="admissions-title">Begin Your Journey at Prime University</h2>
          <p>
            Applications for Summer 2026 are now open. Join thousands of students who have
            transformed their futures at Prime University — where academic excellence meets
            real-world opportunity.
          </p>
          <div className={styles.actions}>
            <Button variant="accent" href={applyUrl}>
              Apply Now
            </Button>
            <Button variant="outline-light" href="https://primeuniversity.ac.bd/scholarships-waivers.php">
              Scholarships
            </Button>
          </div>
        </div>

        <div className={styles.panel}>
          {info.map(({ icon: IconCmp, title, text }) => (
            <div key={title} className={styles.row}>
              <div className={styles.icon}>
                <IconCmp aria-hidden="true" />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
