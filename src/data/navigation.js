const B = 'https://primeuniversity.ac.bd';

export const navigation = [
  { label: 'Home', href: '/' },
  {
    label: 'Academic',
    mega: true,
    groups: [
      {
        title: 'Faculty of Science & Engineering',
        links: [
          { label: 'Department of CSE', href: `${B}/department/department-of-computer-science-engineering` },
          { label: 'Department of EEE', href: `${B}/department.php?slug=department-of-electrical-and-electronic-engineering-eee` },
          { label: 'Department of Civil Engineering', href: `${B}/department.php?slug=department-of-civil-engineering-ce` },
          { label: 'Department of Fashion Design & Apparel Engineering', href: `${B}/department.php?slug=department-of-fashion-design-and-apparel-engineering` },
        ],
      },
      {
        title: 'Faculty of Law',
        links: [{ label: 'Department of LAW', href: `${B}/department.php?slug=department-of-law` }],
      },
      {
        title: 'Faculty of Business Studies',
        links: [
          { label: 'Department of Business Administration', href: `${B}/department.php?slug=department-of-business-administration` },
        ],
      },
      {
        title: 'Faculty of Arts',
        links: [
          { label: 'Department of Bangla', href: `${B}/department-faculty.php?slug=department-of-bangla` },
          { label: 'Department of English', href: `${B}/department-faculty.php?slug=department-of-english` },
          { label: 'Department of Education', href: `${B}/department-faculty.php?slug=department-of-education` },
        ],
      },
      {
        title: 'Center & Institute',
        links: [
          { label: 'CRHP', href: '#' },
          { label: 'PULS', href: `${B}/department/language-school` },
        ],
      },
    ],
  },
  {
    label: 'About Us',
    mega: true,
    groups: [
      {
        title: 'About University',
        links: [
          { label: 'PU at a Glance', href: `${B}/pu-at-a-glance.php` },
          { label: 'Mission and Visions', href: `${B}/mission-and-vision.php` },
          { label: 'Governance & Leadership', href: `${B}/board-of-trustees.php` },
          { label: 'Code of Conduct', href: `${B}/code-of-conduct.php` },
          { label: 'Gallery', href: `${B}/gallery.php` },
        ],
      },
      {
        title: 'Administration',
        links: [
          { label: 'Office of the Chairman', href: `${B}/office-of-chairman.php` },
          { label: 'Office of the Vice Chancellor', href: `${B}/office-of-vc.php` },
          { label: 'Office of the Pro VC', href: `${B}/office-of-pro-vc.php` },
          { label: 'Office of the Treasurer', href: `${B}/office-of-treasurer.php` },
          { label: 'Office of the Registrar', href: `${B}/office-of-registrar.php` },
          { label: 'Law & Legal Affairs', href: `${B}/law-legal.php` },
        ],
      },
      {
        title: 'Offices & Services',
        links: [
          { label: 'Medical Center', href: `${B}/medical-center.php` },
          { label: 'Controller of Examinations (COE)', href: `${B}/office-of-coe.php` },
          { label: 'Office of IT', href: `${B}/office-of-it.php` },
          { label: 'Office of Accounts & Audit', href: `${B}/office-of-accounts-audit.php` },
          { label: 'Office of the Proctor', href: `${B}/office-of-proctor.php` },
          { label: "Students' Affairs", href: `${B}/students-affairs.php` },
          { label: 'Office of the CRHP', href: `${B}/office-of-crhp.php` },
          { label: 'Office of the Estate & Store', href: `${B}/students-affairs.php` },
        ],
      },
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
