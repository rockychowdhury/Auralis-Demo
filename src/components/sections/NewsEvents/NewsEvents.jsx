import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import NewsCard from './NewsCard';
import styles from './NewsEvents.module.css';

export default function NewsEvents({ items }) {
  return (
    <section className="section section--soft" aria-labelledby="news-title">
      <div className="container">
        <SectionHeading
          id="news-title"
          align="left"
          eyebrow="What's Happening"
          title="Latest News & Events"
          action={
            <Button variant="outline" href="https://primeuniversity.ac.bd/news.php" size="sm">
              All News
            </Button>
          }
        />
        <div className={styles.grid}>
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <NewsCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
