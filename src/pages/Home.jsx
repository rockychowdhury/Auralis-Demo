import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import WhyChoose from '@/components/sections/WhyChoose';
import About from '@/components/sections/About';
import Departments from '@/components/sections/Departments';
import Admissions from '@/components/sections/Admissions';
import NewsEvents from '@/components/sections/NewsEvents';
import NoticeBoard from '@/components/sections/NoticeBoard';
import Testimonials from '@/components/sections/Testimonials';
import CampusLife from '@/components/sections/CampusLife';
import Alumni from '@/components/sections/Alumni';
import Contact from '@/components/sections/Contact';

import { site } from '@/data/site';
import { slides } from '@/data/slides';
import { stats } from '@/data/stats';
import { features } from '@/data/features';
import { departments } from '@/data/departments';
import { newsCards } from '@/data/news';
import { notices } from '@/data/notices';
import { testimonials } from '@/data/testimonials';
import { alumni } from '@/data/alumni';

export default function Home() {
  return (
    <>
      <Hero slides={slides} />
      <Stats items={stats} />
      <WhyChoose items={features} />
      <About />
      <Departments items={departments} />
      <Admissions applyUrl={site.applyUrl} />
      <NewsEvents items={newsCards} />
      <NoticeBoard items={notices} />
      <Testimonials items={testimonials} />
      <CampusLife />
      <Alumni items={alumni} />
      <Contact site={site} />
    </>
  );
}
