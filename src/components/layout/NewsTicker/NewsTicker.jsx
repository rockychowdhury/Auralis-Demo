import styles from './NewsTicker.module.css';

export default function NewsTicker({ items }) {
  const loop = [...items, ...items];

  return (
    <div className={styles.ticker} aria-label="Latest news">
      <div className={styles.badge}>Latest News</div>
      <div className={styles.trackWrap}>
        <div className={styles.track}>
          {loop.map((item, i) => (
            <a key={`${item.title}-${i}`} href={item.href} className={styles.item}>
              {item.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
