export const PROFILE_META = {
  name: 'Evan Exanes',
  fullName: 'Evan Prens P. Exanes',
  role: 'Web Developer & SEO Specialist',
  shortRole: 'Web developer · SEO',
  location: 'Taguig City, Metro Manila',
  locationFull: 'Metro Manila, Philippines',
  hours: 'Mon-Fri · PHT (UTC+8)',
  replyWindow: 'Replies within one working day',
  email: 'exanesevan@gmail.com',
  calUrl: 'https://cal.com/evan-exanes/30min',
  cvPath: 'assets/Evan_Exanes_CV.pdf',
  githubUrl: 'https://github.com/evanexanes',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Taguig%20City%2C%20Metro%20Manila&z=12&output=embed',
  mapLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Taguig+City+Metro+Manila',
};

export const NAV_LINKS = [
  { id: 'work', label: 'Work', page: 'home', hash: '#work' },
  { id: 'about', label: 'About', page: 'about', hash: '#about' },
  { id: 'contact', label: 'Contact', page: 'contact', hash: '#contact' },
];

export const HERO_STATS = [
  {
    id: 'location',
    icon: 'map',
    label: 'Based in',
    value: 'Metro Manila, Philippines',
  },
  {
    id: 'build-stack',
    icon: 'code',
    label: 'Working in',
    value: 'WordPress, Elementor, ACF, HTML & CSS',
  },
  {
    id: 'seo-stack',
    icon: 'search',
    label: 'And in',
    value: 'Technical SEO, schema markup, AEO & GEO',
  },
  {
    id: 'education',
    icon: 'grad',
    label: 'Studying',
    value: 'Bachelor of Science in Information Technology, Asia Pacific College',
  },
];

export const HERO_SCHEMA_JSON = `{
  "@type": "Person",
  "name": "Evan Prens P. Exanes",
  "jobTitle": "Web Developer & SEO Specialist",
  "knowsAbout": [
    "Technical SEO",
    "JSON-LD structured data",
    "Generative Engine Optimization"
  ]
}`;

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn (opens in a new tab)',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/evan-prens-exanes-409434378/',
  },
  {
    id: 'github',
    label: 'GitHub (opens in a new tab)',
    name: 'GitHub',
    url: 'https://github.com/evanexanes',
  },
  {
    id: 'facebook',
    label: 'Facebook (opens in a new tab)',
    name: 'Facebook',
    url: 'https://www.facebook.com/eekswiii',
  },
];

export const EDUCATION_ITEMS = [
  {
    id: 'apc',
    period: '2025 to 2029',
    school: 'Asia Pacific College',
    program: 'Bachelor of Science in Information Technology',
    logo: 'assets/logo-apc.webp',
    url: 'https://apc.edu.ph/',
    ariaLabel: 'Asia Pacific College, official website (opens in a new tab)',
  },
  {
    id: 'mda',
    period: '2023 to 2025',
    school: 'Monlimar Development Academy Inc.',
    program: 'Senior High School, Information and Communications Technology Track',
    logo: 'assets/logo-mda.webp',
    url: 'https://www.facebook.com/Monlimar',
    ariaLabel: 'Monlimar Development Academy Inc., Facebook page (opens in a new tab)',
  },
];
