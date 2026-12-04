import { useRef } from 'react';
import useCountUp from '@/hooks/useCountUp';
import useInView from '@/hooks/useInView';
import styles from './Stats.module.css';

function StatItem({ value, suffix, label, start }) {
  const count = useCountUp(value, { start });

  return (
    <div className={styles.item}>
      <div className={styles.value}>
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
}

export default function Stats({ items }) {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section className={styles.stats} aria-label="University statistics">
      <div className={`container ${styles.band}`} ref={ref}>
        {items.map((item) => (
          <StatItem key={item.label} {...item} start={inView} />
        ))}
      </div>
    </section>
  );
}
