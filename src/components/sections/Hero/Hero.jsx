import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import Button from '@/components/common/Button';
import styles from './Hero.module.css';

export default function Hero({ slides }) {
  return (
    <section className={styles.hero} aria-label="Featured">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        className={styles.swiper}
      >
        {slides.map((s, index) => (
          <SwiperSlide key={s.id}>
            <div className={styles.slide} style={{ backgroundImage: `url(${s.image})` }}>
              <div className={styles.overlay} />
              <div className="container">
                <div className={styles.content}>
                  {index === 0 ? <h1>{s.title}</h1> : <h2 className={styles.asH1}>{s.title}</h2>}
                  <p>{s.text}</p>
                  <div className={styles.actions}>
                    <Button variant="accent" href="https://primeuniversity.ac.bd/apply-now">
                      Apply Now
                    </Button>
                    <Button variant="outline-light" href="https://primeuniversity.ac.bd/admission.php">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
