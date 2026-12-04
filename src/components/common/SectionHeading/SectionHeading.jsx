import styles from './SectionHeading.module.css';

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'center',
  action,
  light = false,
  id,
}) {
  return (
    <div className={`${styles.wrap} ${styles[align]} ${light ? styles.light : ''}`}>
      <div className={styles.copy}>
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        {text && <p className={styles.text}>{text}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
