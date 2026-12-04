import { FaArrowRight } from 'react-icons/fa';
import Icon from '@/components/common/Icon';
import styles from './Departments.module.css';

export default function DepartmentCard({ item }) {
  return (
    <a href={item.href} className={styles.card}>
      <div className={styles.media}>
        <Icon name={item.icon} />
      </div>
      <div className={styles.body}>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
        <span className={styles.explore}>
          Explore <FaArrowRight />
        </span>
      </div>
    </a>
  );
}
