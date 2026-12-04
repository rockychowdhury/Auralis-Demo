import { FaArrowRight, FaNewspaper } from 'react-icons/fa';
import { formatDate } from '@/utils/formatDate';
import styles from './NewsEvents.module.css';

export default function NewsCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" />
        ) : (
          <div className={styles.placeholder}>
            <FaNewspaper aria-hidden="true" />
          </div>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.pill}>{item.category}</span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </div>
        <h3>
          <a href={item.href}>{item.title}</a>
        </h3>
        <p>{item.excerpt}</p>
        <a href={item.href} className={styles.more}>
          Read More <FaArrowRight />
        </a>
      </div>
    </article>
  );
}
