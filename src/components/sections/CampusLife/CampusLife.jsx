import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import styles from './CampusLife.module.css';

export default function CampusLife() {
  return (
    <section className="section" aria-labelledby="campus-title">
      <div className="container">
        <SectionHeading
          id="campus-title"
          eyebrow="Campus Life"
          title="Life at Prime University"
        />
        <Reveal>
          <a href="https://primeuniversity.ac.bd/students-affairs.php" className={styles.banner}>
            <img
              src="https://primeuniversity.ac.bd/admin/uploads/sliders/730c02d1075bdc0c6c745bac.jpg"
              alt="Students enjoying campus life at Prime University"
              loading="lazy"
            />
            <div className={styles.overlay}>
              <span>Student Life</span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
