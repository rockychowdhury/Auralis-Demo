import { FaQuoteLeft } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import SectionHeading from '@/components/common/SectionHeading';
import styles from './Testimonials.module.css';

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export default function Testimonials({ items }) {
  return (
    <section className="section section--soft" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Student Voices"
          title="What Our Students Say"
        />
        <Swiper
          modules={[Autoplay, Pagination]}
          loop
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={24}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
          }}
          className={styles.swiper}
        >
          {items.map((item) => (
            <SwiperSlide key={item.name}>
              <article className={styles.card}>
                <FaQuoteLeft className={styles.quote} aria-hidden="true" />
                <p className={styles.text}>{item.quote}</p>
                <div className={styles.author}>
                  <div className={styles.avatar} aria-hidden="true">
                    {initials(item.name)}
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
