import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import DepartmentCard from './DepartmentCard';
import styles from './Departments.module.css';

export default function Departments({ items }) {
  return (
    <section className="section" aria-labelledby="departments-title">
      <div className="container">
        <SectionHeading
          id="departments-title"
          align="left"
          eyebrow="Our Departments"
          title="Explore Our Academic Programs"
          action={
            <Button variant="outline" href="https://primeuniversity.ac.bd/department.php" size="sm">
              View All Departments
            </Button>
          }
        />
        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <DepartmentCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
