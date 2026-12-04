import { FaArrowRight } from 'react-icons/fa';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import { formatDate } from '@/utils/formatDate';
import styles from './NoticeBoard.module.css';

export default function NoticeBoard({ items }) {
  const [featured, ...rest] = items;

  return (
    <section className="section" aria-labelledby="notices-title">
      <div className="container">
        <SectionHeading
          id="notices-title"
          align="left"
          eyebrow="Announcements"
          title="Notice Board"
          text="Stay informed with the latest institutional announcements and updates."
          action={
            <Button variant="outline" href="https://primeuniversity.ac.bd/notice.php" size="sm">
              All Notices
            </Button>
          }
        />

        <div className={styles.layout}>
          <Reveal>
            <article className={styles.featured}>
              <span className={styles.badge}>Latest</span>
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <h3>
                <a href={featured.href}>{featured.title}</a>
              </h3>
              <p>{featured.excerpt}</p>
              <a href={featured.href} className={styles.read}>
                Read Full Notice <FaArrowRight />
              </a>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <ol className={styles.list}>
              {rest.map((notice, index) => (
                <li key={notice.title} className={styles.row}>
                  <span className={styles.num}>{String(index + 2).padStart(2, '0')}</span>
                  <div>
                    <time dateTime={notice.date}>{formatDate(notice.date)}</time>
                    <a href={notice.href}>{notice.title}</a>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
