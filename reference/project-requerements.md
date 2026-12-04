# Prime University Homepage Clone: React Build Guide

**Source:** https://primeuniversity.ac.bd/
**Purpose:** Demo clone of the homepage only (no inner pages, no backend).
**Stack:** Vite + React 18, CSS Modules, Swiper (carousels), react-icons.

> **Before you start:** this guide was written from the page's content and section order. Exact colors, fonts and pixel spacing were **not** available, so the design tokens in §4 are sensible placeholders. Open the live site → DevTools → Inspect, and copy the real values into `src/styles/tokens.css`. That one file controls the look of the whole clone.

---

## 1. Page Anatomy (top to bottom)

| # | Block | Type | Notes |
|---|-------|------|-------|
| 1 | Top bar | layout | Contact info + quick links + social icons |
| 2 | Header | layout | Logo, main nav with mega-menu dropdowns, "Apply Now" button |
| 3 | Latest News ticker | layout | Horizontally scrolling headlines |
| 4 | Hero slider | section | 6 full-width slides, headline + text, decorative shapes |
| 5 | Stats strip | section | 4 counters |
| 6 | Why Choose Us | section | Heading + 6 feature cards |
| 7 | About | section | Image with "24 Years" badge + text + checklist + 2 buttons |
| 8 | Departments | section | Heading + "View All" + 6 cards |
| 9 | Admissions CTA | section | Dark banner: text, 2 buttons, 3 info items |
| 10 | Latest News & Events | section | 3 cards (1 with image) + "All News" |
| 11 | Notice Board | section | Numbered list of 6 notices + "All Notices" |
| 12 | Testimonials | section | Carousel of 4 quotes |
| 13 | Campus Life | section | Image / gallery with "Student Life" label |
| 14 | Notable Alumni | section | Intro text + 5 alumni cards |
| 15 | Contact | section | 4 info cards + 2 buttons |
| 16 | Footer | layout | Brand + 3 link columns + bottom bar |
| 17 | Notice modal | overlay | "New website – testing phase" popup on load |

---

## 2. Project Setup

```bash
npm create vite@latest prime-university-clone -- --template react
cd prime-university-clone
npm install swiper react-icons
npm run dev
```

Delete the Vite boilerplate (`App.css`, `assets/react.svg`, the demo counter).

---

## 3. Folder Structure

```
prime-university-clone/
├─ index.html
├─ package.json
├─ vite.config.js
├─ public/
│  └─ images/
│     ├─ logo-header.png
│     ├─ logo-footer.png
│     ├─ hero/            # hero-1.jpg … hero-6.jpg
│     ├─ shapes/          # slider-1-1.png, slider-1-2.png, slider-1-3.png
│     ├─ about/           # about-1-1.jpg
│     ├─ news/            # final-exam.png
│     └─ campus/          # campus-3-1.jpg
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ styles/
   │  ├─ tokens.css       # colors, fonts, spacing, radii, shadows
   │  ├─ base.css         # reset + element defaults
   │  └─ utilities.css    # .container, .sr-only, etc.
   ├─ data/               # ALL content lives here, components stay dumb
   │  ├─ site.js
   │  ├─ navigation.js
   │  ├─ slides.js
   │  ├─ stats.js
   │  ├─ features.js
   │  ├─ departments.js
   │  ├─ news.js
   │  ├─ notices.js
   │  ├─ testimonials.js
   │  ├─ alumni.js
   │  └─ footer.js
   ├─ hooks/
   │  ├─ useCountUp.js
   │  ├─ useInView.js
   │  └─ useMediaQuery.js
   ├─ components/
   │  ├─ common/
   │  │  ├─ Button/            Button.jsx + Button.module.css
   │  │  ├─ Container/
   │  │  ├─ SectionHeading/
   │  │  ├─ Reveal/            (fade-up on scroll)
   │  │  └─ Modal/
   │  ├─ layout/
   │  │  ├─ TopBar/
   │  │  ├─ Header/
   │  │  ├─ MegaMenu/
   │  │  ├─ MobileMenu/
   │  │  ├─ NewsTicker/
   │  │  ├─ Footer/
   │  │  └─ Layout.jsx
   │  └─ sections/
   │     ├─ Hero/
   │     ├─ Stats/
   │     ├─ WhyChoose/
   │     ├─ About/
   │     ├─ Departments/
   │     ├─ Admissions/
   │     ├─ NewsEvents/
   │     ├─ NoticeBoard/
   │     ├─ Testimonials/
   │     ├─ CampusLife/
   │     ├─ Alumni/
   │     └─ Contact/
   ├─ pages/
   │  └─ Home.jsx
   └─ utils/
      └─ formatDate.js
```

**Conventions**
- One folder per component: `Name/Name.jsx`, `Name/Name.module.css`, `Name/index.js` (re-export).
- Components receive data via props; only `pages/Home.jsx` imports from `data/`.
- Use `@` alias for `src` (see `vite.config.js` below).

`vite.config.js`

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});
```

---

## 4. Design Tokens (`src/styles/tokens.css`)

> Placeholders. Replace with the real values from DevTools.

```css
:root {
  /* Brand */
  --color-primary: #0b3d91;
  --color-primary-dark: #082a66;
  --color-accent: #f5a623;
  --color-accent-dark: #d98b0a;

  /* Neutrals */
  --color-text: #1f2937;
  --color-text-muted: #6b7280;
  --color-bg: #ffffff;
  --color-bg-soft: #f4f7fb;
  --color-border: #e5e7eb;
  --color-dark: #0a1f44;

  /* Type */
  --font-body: 'Poppins', system-ui, sans-serif;
  --font-heading: 'Poppins', system-ui, sans-serif;
  --fs-h1: clamp(2rem, 4vw, 3.5rem);
  --fs-h2: clamp(1.75rem, 3vw, 2.5rem);
  --fs-h3: 1.25rem;
  --fs-body: 1rem;
  --fs-small: 0.875rem;

  /* Layout */
  --container-max: 1200px;
  --section-gap: 96px;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --shadow-card: 0 8px 24px rgba(10, 31, 68, 0.08);
  --shadow-hover: 0 14px 32px rgba(10, 31, 68, 0.16);

  /* Breakpoints (reference only, CSS vars can't be used in @media) */
  /* sm 576 · md 768 · lg 992 · xl 1200 */
}
```

Add the font in `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
<title>A Home for Rendering Prime Knowledge – Prime University</title>
<meta name="description" content="One of the leading private universities in Bangladesh, Prime University was established in 2002 and offers affordable, quality education with expert faculty." />
```

`src/styles/utilities.css`

```css
.container { width: min(100% - 32px, var(--container-max)); margin-inline: auto; }
.section { padding-block: var(--section-gap); }
.section--soft { background: var(--color-bg-soft); }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
```

Import order in `main.jsx`: `tokens.css` → `base.css` → `utilities.css` → `swiper/css`.

---

## 5. Data Files (copy as-is)

Images that come from the live site's `/admin/uploads/...` can be downloaded into `public/images/` and referenced locally. For a quick demo you may hotlink the original URLs.

### `src/data/site.js`

```js
export const site = {
  name: 'Prime University',
  logoHeader: '/images/logo-header.png',
  logoFooter: '/images/logo-footer.png',
  phone: '01969-955566',
  phoneHref: 'tel:01969955566',
  email: 'info@primeuniversity.ac.bd',
  address: '114/116, Mazar Rd, Dhaka-1216',
  mapUrl: 'https://maps.google.com/?q=Prime+University+Dhaka',
  social: {
    facebook: 'https://www.facebook.com/Primevarsity',
    instagram: 'https://www.instagram.com/primeuniversityedu/',
    linkedin: 'https://www.linkedin.com/company/primeuniversitybd/',
  },
  topLinks: [
    { label: 'Student Portal', href: 'https://primeuniversity.ac.bd/admin' },
    { label: 'Certificate Verification', href: 'https://primeuniversity.ac.bd/certificate-verification' },
    { label: 'Student Enrollment Status', href: 'https://primeuniversity.ac.bd/student-enrollment-status' },
  ],
  applyUrl: 'https://primeuniversity.ac.bd/apply-now',
};
```

### `src/data/navigation.js`

```js
const B = 'https://primeuniversity.ac.bd';

export const navigation = [
  { label: 'Home', href: '/' },
  {
    label: 'Academic',
    mega: true,
    groups: [
      { title: 'Faculty of Science & Engineering', links: [
        { label: 'Department of CSE', href: `${B}/department/department-of-computer-science-engineering` },
        { label: 'Department of EEE', href: `${B}/department.php?slug=department-of-electrical-and-electronic-engineering-eee` },
        { label: 'Department of Civil Engineering', href: `${B}/department.php?slug=department-of-civil-engineering-ce` },
        { label: 'Department of Fashion Design & Apparel Engineering', href: `${B}/department.php?slug=department-of-fashion-design-and-apparel-engineering` },
      ]},
      { title: 'Faculty of Law', links: [
        { label: 'Department of LAW', href: `${B}/department.php?slug=department-of-law` },
      ]},
      { title: 'Faculty of Business Studies', links: [
        { label: 'Department of Business Administration', href: `${B}/department.php?slug=department-of-business-administration` },
      ]},
      { title: 'Faculty of Arts', links: [
        { label: 'Department of Bangla', href: `${B}/department-faculty.php?slug=department-of-bangla` },
        { label: 'Department of English', href: `${B}/department-faculty.php?slug=department-of-english` },
        { label: 'Department of Education', href: `${B}/department-faculty.php?slug=department-of-education` },
      ]},
      { title: 'Center & Institute', links: [
        { label: 'CRHP', href: '#' },
        { label: 'PULS', href: `${B}/department/language-school` },
      ]},
    ],
  },
  {
    label: 'About Us',
    mega: true,
    groups: [
      { title: 'About University', links: [
        { label: 'PU at a Glance', href: `${B}/pu-at-a-glance.php` },
        { label: 'Mission and Visions', href: `${B}/mission-and-vision.php` },
        { label: 'Governance & Leadership', href: `${B}/board-of-trustees.php` },
        { label: 'Code of Conduct', href: `${B}/code-of-conduct.php` },
        { label: 'Gallery', href: `${B}/gallery.php` },
      ]},
      { title: 'Administration', links: [
        { label: 'Office of the Chairman', href: `${B}/office-of-chairman.php` },
        { label: 'Office of the Vice Chancellor', href: `${B}/office-of-vc.php` },
        { label: 'Office of the Pro VC', href: `${B}/office-of-pro-vc.php` },
        { label: 'Office of the Treasurer', href: `${B}/office-of-treasurer.php` },
        { label: 'Office of the Registrar', href: `${B}/office-of-registrar.php` },
        { label: 'Law & Legal Affairs', href: `${B}/law-legal.php` },
      ]},
      { title: 'Offices & Services', links: [
        { label: 'Medical Center', href: `${B}/medical-center.php` },
        { label: 'Controller of Examinations (COE)', href: `${B}/office-of-coe.php` },
        { label: 'Office of IT', href: `${B}/office-of-it.php` },
        { label: 'Office of Accounts & Audit', href: `${B}/office-of-accounts-audit.php` },
        { label: 'Office of the Proctor', href: `${B}/office-of-proctor.php` },
        { label: "Students' Affairs", href: `${B}/students-affairs.php` },
        { label: 'Office of the CRHP', href: `${B}/office-of-crhp.php` },
        { label: 'Office of the Estate & Store', href: `${B}/students-affairs.php` },
      ]},
    ],
  },
  {
    label: 'Admissions',
    links: [
      { label: 'Apply Now', href: `${B}/apply-now` },
      { label: 'Admission Requirements', href: `${B}/admission.php` },
      { label: 'Credit Transfer Policy', href: `${B}/credit-transfer.php` },
      { label: 'Scholarships and Waivers', href: `${B}/scholarships-waivers.php` },
      { label: 'Tuition & Fees', href: 'https://fees.primeuniversity.ac.bd/' },
      { label: 'Important Dates & Deadlines', href: '#' },
    ],
  },
  { label: 'Contact', href: `${B}/contact.php` },
  { label: 'Jobs', href: `${B}/jobs.php` },
  { label: 'Library', href: `${B}/library.php` },
];
```

### `src/data/slides.js`

```js
const U = 'https://primeuniversity.ac.bd/admin/uploads/sliders';

export const slides = [
  { id: 1, image: `${U}/c6550d995d5c24b02ec0620c.png`,
    title: 'Honoring the Remarkable Academic Journey of Our Graduates',
    text: 'We celebrate the dedication and academic milestones of our students, providing a prestigious platform where hard work meets recognition to inspire your next great achievement and career.' },
  { id: 2, image: `${U}/4a6346acefa4db040ea7f4ed.jpeg`,
    title: 'Honoring Excellence, Inspiring Futures: Celebrating the Achievements of Our Graduates',
    text: 'We celebrate the dedication and academic milestones of our students, providing a prestigious platform where hard work meets recognition to inspire your next great achievement and career.' },
  { id: 3, image: `${U}/cff5bdcc39bb1a30ffdfe345.jpg`,
    title: 'Empowering Excellence through Visionary Governance',
    text: 'Your education is guided by a Board of Trustees dedicated to fostering academic excellence and ensuring your long-term professional success through strategic innovation.' },
  { id: 4, image: `${U}/7a31b407781603af720f00b8.jpg`,
    title: 'Empowering the Next Generation of Global Professionals',
    text: 'We celebrate the hard work and shared success of our students as they step forward into the world, equipped with the knowledge and confidence to lead and excel in their chosen careers.' },
  { id: 5, image: `${U}/730c02d1075bdc0c6c745bac.jpg`,
    title: 'Embracing Heritage through Vibrant Cultural Expression',
    text: 'Life at Prime University extends beyond the classroom as students showcase their rich heritage and creative talents, fostering a diverse community built on artistic excellence and cultural pride.' },
  { id: 6, image: `${U}/a5e182cbc3b2568b9c8abc97.jpg`,
    title: 'Pursuing Success through Focused Learning and Assessment',
    text: 'Our students demonstrate their commitment to excellence in a dynamic environment, where rigorous learning and discipline prepare them for the challenges of a global professional career.' },
];

export const heroShapes = [
  '/images/shapes/slider-1-1.png',
  '/images/shapes/slider-1-2.png',
  '/images/shapes/slider-1-3.png',
];
```

### `src/data/stats.js`

```js
export const stats = [
  { value: 20000, suffix: '+', label: 'Students Enrolled' },
  { value: 100, suffix: '+', label: 'Expert Faculty' },
  { value: 20, suffix: '+', label: 'Academic Programs' },
  { value: 24, suffix: '+', label: 'Years of Excellence' },
];
```

### `src/data/features.js`

Icons are react-icons names (see §7 for the mapping).

```js
export const features = [
  { icon: 'FaGraduationCap', title: 'Bachelor Programs',
    text: 'Comprehensive undergraduate degrees across engineering, business, law, arts and social sciences to launch your professional career.' },
  { icon: 'FaUserTie', title: 'Masters Degrees',
    text: 'Advance your expertise with postgraduate programs in business administration, education, law and English literature designed for professional growth.' },
  { icon: 'FaFlask', title: 'Research Excellence',
    text: 'State-of-the-art laboratories and dedicated research centres empowering faculty and students to drive innovation and publish globally.' },
  { icon: 'FaBriefcase', title: 'Industry Placement',
    text: 'Strong industry ties and an active career centre connecting graduates with leading employers through internships and job placement programmes.' },
  { icon: 'FaGlobe', title: 'Global Network',
    text: 'International affiliations and exchange programmes giving students exposure to global academic communities and career opportunities abroad.' },
  { icon: 'FaCertificate', title: 'Accredited Quality',
    text: 'UGC-approved and internationally benchmarked programmes ensuring every degree meets the highest standards of academic quality and relevance.' },
];
```

### `src/data/departments.js`

```js
const B = 'https://primeuniversity.ac.bd/department';

export const departments = [
  { title: 'BSc in Electronics & Telecommunication Engg.', subtitle: 'BSc in Electronics & Telecommunication Engg.', href: `${B}/bsc-ete` },
  { title: 'Department of Bangla', subtitle: 'বাংলা বিভাগ', href: `${B}/department-of-bangla` },
  { title: 'Department of Business Administration', subtitle: 'Department of Business Administration', href: `${B}/department-of-business-administration` },
  { title: 'Department of Civil Engineering (CE)', subtitle: 'Department of Civil Engineering (CE)', href: `${B}/department-of-civil-engineering-ce` },
  { title: 'Department of Computer Science & Engineering', subtitle: 'Department of Computer Science & Engineering', href: `${B}/department-of-computer-science-engineering` },
  { title: 'Department of Education', subtitle: 'Department of Education', href: `${B}/department-of-education` },
];
```

### `src/data/news.js`

```js
const N = 'https://primeuniversity.ac.bd/news';

// Headlines for the ticker
export const tickerItems = [
  { title: 'Holiday Notice Janmashtami', href: `${N}/holiday-nootice-janmashtami` },
  { title: 'Holy Eid-E-Miladunnabi-2026', href: `${N}/holy-eid-e-miladunnabi-2026` },
  { title: 'Final Examination Notice – Spring Semester 2026', href: `${N}/final-examination-notice-spring-semester-2026` },
  { title: 'Prime University Announces Inter-Department Cricket Tournament 2026', href: `${N}/prime-university-announces-inter-department-cricket-tournament-2026` },
  { title: 'Prime University Set to Kick Off Indoor Games Competition 2026', href: `${N}/prime-university-set-to-kick-off-indoor-games-competition-2026` },
  { title: 'Prime University Invites Contributions for Annual Magazine "THE RAY"', href: `${N}/prime-university-invites-contributions-for-annual-magazine-the-ray` },
  { title: 'Call for Submissions: Share Your Voice in "THE RAY" 2026', href: `${N}/call-for-submissions-share-your-voice-in-the-ray-2026` },
  { title: 'Independence and National Day-2026 Celebration at Prime University', href: `${N}/independence-and-national-day-2026-celebration-at-prime-university` },
];

// Cards for the "Latest News & Events" section
export const newsCards = [
  { category: 'News', date: '2026-09-02', title: 'Holiday Notice Janmashtami',
    excerpt: 'This is notified for information of all concerned that the University shall remain closed on 04 Sept…',
    href: `${N}/holiday-nootice-janmashtami`, image: null },
  { category: 'News', date: '2026-08-25', title: 'Holy Eid-E-Miladunnabi-2026',
    excerpt: 'This is notified for information of all concerned that the University shall remain closed on 26 Augu…',
    href: `${N}/holy-eid-e-miladunnabi-2026`, image: null },
  { category: 'News', date: '2026-04-08', title: 'Final Examination Notice – Spring Semester 2026',
    excerpt: 'This is to inform all students that the Final Examination of Spring Semester 2026 will be held from …',
    href: `${N}/final-examination-notice-spring-semester-2026`,
    image: '/images/news/final-exam.png' },
];
```

### `src/data/notices.js`

```js
const N = 'https://primeuniversity.ac.bd/notice';

export const notices = [
  { date: '2026-10-23', title: 'Quotation Notice- Leaflet',
    excerpt: 'Sealed quotations are invited from the bonafide printers to print and supply the following items as per specifications and quantity noted below. The intending …',
    href: `${N}/quotation-notice-leaflet`, featured: true },
  { date: '2026-10-16', title: 'Holiday Notice “Durga Puja-2026”', href: `${N}/holiday-notice-durga-puja-2026` },
  { date: '2026-10-15', title: 'Tender Notice- Computer Purchase Quotation', href: `${N}/tender-notice-computer-purchase-quotation` },
  { date: '2026-10-13', title: 'NOTICE - Mid Term Examination of Fall Semester-2026', href: `${N}/notice-mid-term-examination-of-fall-semester-2026` },
  { date: '2026-10-05', title: 'Spring Excellence Scholarship Admission Open Spring 2027', href: `${N}/notice-5` },
  { date: '2026-10-01', title: 'Admission Open Spring 2027', href: `${N}/notice-4` },
];
```

> The live site renders the last two titles in Unicode bold letters. Plain text is fine for the demo.

### `src/data/testimonials.js`

```js
export const testimonials = [
  { quote: 'Prime University gave me the tools and confidence to launch my career. The faculty are incredibly supportive and the campus environment is truly inspiring.',
    name: 'Rahim Uddin', role: 'BBA Graduate, Batch 2023' },
  { quote: 'Studying Computer Science here was life-changing. The hands-on labs and industry connections helped me land my dream job right after graduation.',
    name: 'Sumaya Khanam', role: 'CSE Graduate, Batch 2022' },
  { quote: 'The law faculty at Prime University are exceptional. The moot court practice and internship placements are outstanding compared to any other university.',
    name: 'Mehedi Hasan', role: 'LLB Student, 3rd Year' },
  { quote: 'The MBA program is rigorous and practical. I was able to immediately apply what I learned to real business challenges. Highly recommend!',
    name: 'Fatema Akter', role: 'MBA Graduate, Batch 2024' },
];
```

### `src/data/alumni.js`

```js
export const alumni = [
  { name: 'Mohammad Imran Hayat Khan', role: 'FAVP', org: 'Al-Arafa Islami Bank' },
  { name: 'Dr Foisal Ahmed', role: 'Assistant Professor', org: 'Prime University' },
  { name: 'Syed Saidul Islam Khan', role: 'Captain Bangladesh Navy (Retd)', org: '' },
  { name: 'Kh Hasanuzzaman', role: 'Director', org: 'Dania Mechinaries' },
  { name: 'Md Zane Alam', role: 'CEO', org: 'Mec Tech Corporation' },
];
```

### `src/data/footer.js`

```js
export const footerColumns = [
  { title: 'Quick Links', links: [
    { label: 'Admission', href: 'https://primeuniversity.ac.bd/admission.php' },
    { label: 'Departments', href: 'https://primeuniversity.ac.bd/department.php' },
    { label: 'Faculty', href: 'https://primeuniversity.ac.bd/faculty-profile.php' },
    { label: 'Career Opportunities', href: 'https://primeuniversity.ac.bd/jobs.php' },
    { label: 'Scholarships', href: 'https://primeuniversity.ac.bd/scholarships-waivers.php' },
  ]},
  { title: 'Student Services', links: [
    { label: 'Student Portal', href: '#' },
    { label: 'Library', href: 'https://primeuniversity.ac.bd/library.php' },
    { label: 'Results', href: '#' },
    { label: 'Campus Map', href: '#' },
    { label: 'Contact', href: 'https://primeuniversity.ac.bd/contact.php' },
  ]},
];

export const footerBottomLinks = [
  { label: 'Academic Calendar', href: '#' },
  { label: 'Prime ERP', href: '#' },
  { label: 'Webmail', href: '#' },
  { label: 'Admin', href: 'https://primeuniversity.ac.bd/admin/' },
  { label: 'Alumni', href: 'https://www.pualumni.org/' },
  { label: 'Contact', href: 'https://primeuniversity.ac.bd/contact.php' },
];

export const footerTagline =
  'Empowering future leaders through quality education, research and vibrant campus life since 2002.';
```

> The live footer says "since 1993", which contradicts "Shaping Leaders Since 2002" and the meta description. The clone uses 2002.

---

## 6. Entry Files

### `src/main.jsx`

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/utilities.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `src/App.jsx`

```jsx
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';

export default function App() {
  return (
    <Layout>
      <Home />
    </Layout>
  );
}
```

### `src/components/layout/Layout.jsx`

```jsx
import TopBar from './TopBar';
import Header from './Header';
import NewsTicker from './NewsTicker';
import Footer from './Footer';
import Modal from '@/components/common/Modal';
import { site } from '@/data/site';
import { navigation } from '@/data/navigation';
import { tickerItems } from '@/data/news';
import { footerColumns, footerBottomLinks, footerTagline } from '@/data/footer';

export default function Layout({ children }) {
  return (
    <>
      <TopBar site={site} />
      <Header site={site} navigation={navigation} />
      <NewsTicker items={tickerItems} />
      <main>{children}</main>
      <Footer site={site} columns={footerColumns} bottomLinks={footerBottomLinks} tagline={footerTagline} />
      <Modal
        storageKey="pu-notice-dismissed"
        title="Launch of Prime University New Website (Testing Phase)"
        actionLabel="Take me to old website"
        actionHref="https://old.primeuniversity.ac.bd"
      >
        Notice: You are now viewing the new Prime University website, which is currently in a testing
        phase. Some features may not work as expected or might have errors. If you encounter any
        issues, please report them to the IT department.
      </Modal>
    </>
  );
}
```

### `src/pages/Home.jsx`

```jsx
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
import { slides, heroShapes } from '@/data/slides';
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
      <Hero slides={slides} shapes={heroShapes} />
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
```

---

## 7. Common Components

### `Button`

Props: `variant` (`'primary' | 'accent' | 'outline' | 'outline-light'`), `href`, `children`, `size`.
Renders `<a>` when `href` is given, otherwise `<button>`. Pill or slightly rounded shape, bold text, hover darkens + lifts 2px.

```jsx
import styles from './Button.module.css';

export default function Button({ variant = 'primary', href, children, ...rest }) {
  const cls = `${styles.btn} ${styles[variant]}`;
  return href
    ? <a className={cls} href={href} {...rest}>{children}</a>
    : <button className={cls} {...rest}>{children}</button>;
}
```

### `SectionHeading`

Props: `eyebrow`, `title`, `text`, `align` (`'left' | 'center'`), `action` (optional node, e.g. a "View All" button).
Markup: small uppercase accent-colored eyebrow → `<h2>` → optional muted paragraph. Used by 9 of the sections, so build it first.

### `Reveal`

Wraps children and adds a fade-up when scrolled into view (IntersectionObserver via `useInView`). Respect `prefers-reduced-motion`.

### `Modal`

Overlay with centered card, ✕ close button, title (`h3`), body text, outlined action link. Opens on first load, closes on ✕, backdrop click or Esc. Remember dismissal in `sessionStorage` using `storageKey`. Trap focus and set `role="dialog" aria-modal="true"`.

### Icon mapping (react-icons/fa)

`FaGraduationCap`, `FaUserTie`, `FaFlask`, `FaBriefcase`, `FaGlobe`, `FaCertificate`, plus `FaPhoneAlt`, `FaEnvelope`, `FaMapMarkerAlt`, `FaClock`, `FaFacebookF`, `FaInstagram`, `FaLinkedinIn`, `FaChevronDown`, `FaArrowRight`, `FaBars`, `FaTimes`, `FaQuoteLeft`, `FaCheckCircle`.

For data-driven icons, build a small lookup in `components/common/Icon.jsx`:

```jsx
import * as Fa from 'react-icons/fa';
export default function Icon({ name, ...props }) {
  const Cmp = Fa[name];
  return Cmp ? <Cmp aria-hidden="true" {...props} /> : null;
}
```

### Hooks

- `useInView(ref, { threshold: 0.2, once: true })` → boolean.
- `useCountUp(target, { duration: 1800, start })` → animated number; easing `easeOutCubic`; format with `toLocaleString()`.
- `useMediaQuery('(max-width: 991px)')` → boolean (to switch desktop nav ↔ mobile menu).

---

## 8. Layout Components

### TopBar
- Thin dark/primary strip, hidden below 768px.
- **Left:** `FaPhoneAlt` phone (tel link), `FaEnvelope` email (mailto link), `FaMapMarkerAlt` address.
- **Right:** the 3 `topLinks` separated by `/`, then "Follow On:" with Facebook, Instagram, LinkedIn icon links (`target="_blank" rel="noopener noreferrer"`).

### Header
- White, sticky on scroll with a soft shadow; logo left (`site.logoHeader`, ~48–56px high), nav center/right, **Apply Now** accent button far right.
- Desktop (≥992px): `<nav>` with a `<ul>` of top-level items.
  - Items with `mega: true` open `MegaMenu` on hover/focus (and click for touch).
  - Items with `links` open a simple dropdown list.
  - Plain items are links.
- Mobile (<992px): logo + `FaBars` toggle → `MobileMenu` slide-in drawer with accordion sections.

### MegaMenu
- Absolutely positioned panel under the nav item, white, `--shadow-hover`, radius `--radius-md`.
- CSS grid: one column per group (`repeat(auto-fit, minmax(220px, 1fr))`), group title in bold primary color with accent underline, links below with hover color change.
- "Academic" has 5 groups, "About Us" has 3.
- Accessibility: button with `aria-expanded`, close on Esc and on outside click.

### NewsTicker
- Slim bar directly under the header. Left badge **"Latest News"** (accent background), right side a continuously scrolling marquee of `tickerItems` links.
- CSS-only marquee: duplicate the list once, animate `translateX(0 → -50%)` linear infinite (~40s); pause on hover; disable animation under `prefers-reduced-motion` and let it scroll manually.

### Footer
- Dark background (`--color-dark`), white text.
- **Row 1 (4 columns):**
  1. Footer logo, `footerTagline`, social icon buttons, "Contact Us" button.
  2. Quick Links
  3. Student Services
  4. Get In Touch: phone, email, address with icons.
- **Row 2 (bottom bar):** `© 2026 Prime University. All Rights Reserved.` + "Designed with ❤ for Excellence in Education" on the left; `footerBottomLinks` separated by `|` on the right.
- Stacks to 2 columns at ≤992px and 1 column at ≤576px.

---

## 9. Section Specs

Common wrapper for every section: `<section className="section">` containing `<div className="container">`. Alternate white and `section--soft` backgrounds as noted. Wrap cards in `<Reveal>` with a small stagger delay (`index * 80ms`).

### 9.1 Hero (`Hero`)
- Swiper with `Autoplay` (5s), `EffectFade`, `Navigation` (prev/next arrows) and `Pagination` (bullets), loop on.
- Each slide: full-width background image, ~`min-height: 85vh` (≈520px on mobile), dark gradient overlay on the left so text is readable.
- Content (left aligned, max-width ~680px): `<h1>` (`slide.title`), paragraph (`slide.text`), optional buttons (Apply Now + Learn More).
- Three decorative shape images (`shapes`) absolutely positioned at different corners with a gentle float animation (`translateY` ±12px, 6s ease-in-out infinite). `pointer-events: none`, hidden on mobile.
- Animate heading/text in on the active slide (fade-up).

```jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import Button from '@/components/common/Button';
import styles from './Hero.module.css';

export default function Hero({ slides, shapes }) {
  return (
    <section className={styles.hero} aria-label="Featured">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
      >
        {slides.map((s) => (
          <SwiperSlide key={s.id}>
            <div className={styles.slide} style={{ backgroundImage: `url(${s.image})` }}>
              <div className={styles.overlay} />
              {shapes.map((src, i) => (
                <img key={src} src={src} alt="" className={`${styles.shape} ${styles[`shape${i + 1}`]}`} />
              ))}
              <div className="container">
                <div className={styles.content}>
                  <h1>{s.title}</h1>
                  <p>{s.text}</p>
                  <Button variant="accent" href="https://primeuniversity.ac.bd/apply-now">Apply Now</Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
```

> Only the first slide should use `<h1>` in a real build; for the demo, keep `<h1>` on each slide or switch the rest to `<h2>`.

### 9.2 Stats (`Stats`)
- Overlaps the bottom of the hero (`margin-top: -60px`, `position: relative; z-index: 2`) as a white card/band with 4 equal columns and vertical dividers (2×2 grid on mobile).
- Each item: large bold number (`useCountUp`, starts when in view, shows `+` suffix) in primary color, muted label below.

### 9.3 Why Choose Us (`WhyChoose`), white background
- `SectionHeading`: eyebrow **Why Choose Us**, title **A University Built for Your Success**, centered paragraph: "Prime University offers a world-class learning environment with expert faculty, state-of-the-art facilities and an industry-connected curriculum designed to launch your career."
- 3×2 grid (2 cols tablet, 1 col mobile) of feature cards: circular icon badge, `h3` title, text.
- Card: white, `--radius-md`, `--shadow-card`, 32px padding. Hover: lift −6px, shadow grows, icon badge flips to primary background with white icon.

### 9.4 About (`About`), soft background
- Two columns (stacked on mobile). Content is static (not data-driven).
- **Left:** image `/images/about/about-1-1.jpg` with rounded corners, and an overlapping badge in the bottom-right corner: **24** (large) + "Years of Excellence". A decorative offset border/shape behind the image is a nice touch.
- **Right:**
  - Eyebrow **About the University**
  - `h2` **Shaping Leaders Since 2002**
  - Paragraph: "Enhance your knowledge and grow professionally by learning new skills anytime, anywhere. Access expert-led courses designed to help you succeed in your career, all from the comfort of your home."
  - Checklist (`FaCheckCircle` icons):
    - UGC-approved with internationally recognised degree programs
    - 100+ highly qualified and research-active faculty members
    - Modern libraries, labs and digital learning infrastructure
    - Dedicated career centre with industry placement programmes
    - Active student clubs, sports and cultural programmes
  - Buttons: **Apply Now** (primary) → `/apply-now`, **Contact Us** (outline) → `/contact.php`

### 9.5 Departments (`Departments`), white background
- Header row: `SectionHeading` (left aligned): eyebrow **Our Departments**, title **Explore Our Academic Programs**; **View All Departments** button on the right (stacks below on mobile).
- 3×2 grid of `DepartmentCard` (create `Departments/DepartmentCard.jsx`):
  - Top: image or colored gradient block with a department icon (the live page shows none in text form, so use a gradient + icon).
  - Body: title (`h3`), subtitle (small muted), "Explore →" link.
  - Whole card is a link; hover raises and shows arrow motion.
- The live data has a junk subtitle on Business Administration (random keyboard text). The clone fixes it.

### 9.6 Admissions CTA (`Admissions`), dark/primary background
- Full-width band with a dark overlay or pattern, white text, two columns.
- **Left:** eyebrow **Admissions Open**, `h2` **Begin Your Journey at Prime University**, paragraph "Applications for Summer 2026 are now open. Join thousands of students who have transformed their futures at Prime University — where academic excellence meets real-world opportunity.", buttons **Apply Now** (accent) → `applyUrl` and **Scholarships** (outline-light) → `/scholarships-waivers.php`.
- **Right:** a stacked glass-style card with 3 rows, each with an icon, bold title and muted description:
  1. **Application Deadline**: Summer Semester 2026 – Rolling admissions
  2. **20+ Programs Available**: Undergraduate, Postgraduate & Diploma
  3. **Scholarships Available**: Merit-based & need-based financial aid

> Copy says "Summer 2026" while the notice board advertises Spring 2027. Keep as on the live site, or update both for the demo.

### 9.7 Latest News & Events (`NewsEvents`), soft background
- Header: eyebrow **What's Happening**, title **Latest News & Events**; **All News** button on the right.
- 3-column grid of `NewsCard`: optional top image (16:9, cover; cards without an image get a gradient placeholder with an icon), category pill ("News"), date formatted `02 Sep 2026` (`utils/formatDate.js`), title link (2-line clamp), excerpt (3-line clamp), **Read More →** link.

```js
// utils/formatDate.js
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
```

### 9.8 Notice Board (`NoticeBoard`), white background
- Header: eyebrow **Announcements**, title **Notice Board**, text "Stay informed with the latest institutional announcements and updates."; **All Notices** button.
- Layout: left **featured** notice card (index 0, with a "Latest" badge, date, title, excerpt, **Read Full Notice** link), right a vertical numbered list for the remaining notices, numbered `02`…`06`, each row showing the number in a large muted/accent font, date (small) and title link. Rows separated by borders and highlight on hover.
- Stacks vertically on mobile.

### 9.9 Testimonials (`Testimonials`), soft background
- Header (centered): eyebrow **Student Voices**, title **What Our Students Say**.
- Swiper: 2 slides per view on desktop, 1 on mobile, autoplay 6s, clickable pagination bullets, loop.
- Card: large `FaQuoteLeft` in accent, quote text (italic), divider, avatar circle with initials (no photos on the live page), bold name, muted role.

### 9.10 Campus Life (`CampusLife`), white background
- Header (centered): eyebrow **Campus Life**, title **Life at Prime University**.
- One large rounded image `/images/campus/campus-3-1.jpg` (aspect ~21:9) with a gradient overlay and a bottom-left label/link **Student Life**. Zoom image slightly (scale 1.05) on hover.
- If you want a richer demo, turn this into a 3-image mosaic. Keep the single image for fidelity.

### 9.11 Notable Alumni (`Alumni`), soft background
- Left or top: eyebrow **Our Legacy**, `h2` **Notable Alumni**, text "Our graduates are making a difference across industries, institutions and borders — carrying the Prime University legacy forward."
- 5 `AlumniCard`s (3 + 2 grid, or horizontal row/scroll): avatar circle with initials, name (bold), role (primary color), organization (muted, omitted when empty).

### 9.12 Contact (`Contact`), primary background or gradient
- Header: eyebrow **Get In Touch**, title **We're Here to Help You**, text "Reach out to our admissions team or visit us on campus. We're happy to answer any questions about programmes, fees, scholarships or campus life."
- 4 info cards (grid 4 → 2 → 1):

| Icon | Label | Value | Sub-text |
|------|-------|-------|----------|
| `FaPhoneAlt` | Call Us | 01969-955566 (tel link) | Sunday – Saturday, 9am – 5pm |
| `FaEnvelope` | Email Us | info@primeuniversity.ac.bd (mailto) | We reply within 24 hours |
| `FaMapMarkerAlt` | Visit Campus | 114/116, Mazar Rd, Dhaka (map link) | View on Google Maps |
| `FaClock` | Office Hours | Sunday – Saturday | 9:00 AM – 5:00 PM |

- Below the cards: **Send a Message** (accent) → `/contact.php` and **Apply Online** (outline-light) → `/admission.php`.
- The live phone link points to a different number than the text shows. The clone uses `01969-955566` consistently.

---

## 10. Responsive Behavior

| Breakpoint | Changes |
|------------|---------|
| ≥1200px | Full layout, container 1200px |
| 992–1199px | Slightly tighter nav spacing |
| <992px | Desktop nav → hamburger + `MobileMenu`; 2-col grids; About stacks |
| <768px | TopBar hidden; hero text smaller, shapes hidden; most grids 1 column; stats 2×2 |
| <576px | Footer 1 column; buttons full width in CTA groups |

Use `clamp()` for headings (already in tokens) and `min-height` rather than fixed heights for the hero.

---

## 11. Accessibility & Quality Checklist

- [ ] Semantic landmarks: `header`, `nav aria-label="Main"`, `main`, `footer`, `section aria-labelledby`
- [ ] Every image has meaningful `alt` (decorative shapes use `alt=""`)
- [ ] Visible `:focus-visible` outlines; all menus keyboard-operable
- [ ] Color contrast ≥ 4.5:1 (check white text on hero overlay and Admissions band)
- [ ] `prefers-reduced-motion` disables marquee, float and autoplay
- [ ] External links have `rel="noopener noreferrer"`
- [ ] Images below the fold use `loading="lazy"`; hero first image is eager
- [ ] No console warnings; Lighthouse performance ≥ 85 on desktop

---

## 12. Suggested Build Order

1. Scaffold project, folders, `tokens.css`, `base.css`, `utilities.css`
2. Data files (§5), pure copy/paste
3. Common components: `Button`, `Container`, `SectionHeading`, `Reveal`, `Icon`
4. `Layout` shell: `TopBar` → `Header` (desktop nav first) → `MegaMenu` → `NewsTicker` → `Footer`
5. `Hero` + `Stats`
6. `WhyChoose`, `About`, `Departments`
7. `Admissions`, `NewsEvents`, `NoticeBoard`
8. `Testimonials`, `CampusLife`, `Alumni`, `Contact`
9. `MobileMenu` + `Modal`
10. Responsive pass, a11y pass, replace placeholder tokens with real values from DevTools
11. `npm run build && npm run preview` to verify the production bundle

---

## 13. Content Quirks Found on the Live Site

These are errors on the original page. Decide whether to copy or fix them in your demo.

- Footer says "since **1993**", while the About section and meta description say **2002**.
- Business Administration card has keyboard-mash placeholder text as its subtitle.
- Contact phone link (`tel:+8801710996196`) differs from the displayed number (`01969-955566`).
- First department card is a degree title ("BSc in Electronics & Telecommunication Engg.") rather than "Department of …".
- The first two testimonials/alumni may appear duplicated in the raw markup because of carousel cloning. Use each once in data.
- The site's own banner says it is in a **testing phase**; the modal in this clone reproduces that notice.

---

## 14. Legal Note

This is a demo clone of a public university website. Prime University's logo, photos and text are its own property. For a portfolio or demo, label it clearly as a **UI clone for demonstration**, don't deploy it as if it were the official site, and swap in your own images where possible.