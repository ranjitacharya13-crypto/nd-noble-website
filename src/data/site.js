// Editorial content for ND—NOBLE. Replace with approved copy, photography and
// partner assets as needed.

// The original photographs live in public/images with their exact filenames.
// encodeURIComponent keeps the spaces in those filenames safe in URLs.
const photo = (filename) => `/images/${encodeURIComponent(filename)}`;

// Scene labels describe where each photograph is placed; the mapping was
// chosen by each photo's framing so subjects stay visible in the existing crops.
export const photos = {
  workshop: photo('WhatsApp Image 2026-11-25 at 1.14.22 PM.jpeg'),
  training: photo('WhatsApp Image 2026-11-25 at 1.15.43 PM.jpeg'),
  seminar: photo('WhatsApp Image 2026-11-25 at 1.17.05 PM.jpeg'),
  classroom: photo('WhatsApp Image 2026-11-25 at 1.17.55 PM.jpeg'),
  auditorium: photo('WhatsApp Image 2026-11-25 at 1.18.25 PM.jpeg'),
};

export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Certification', id: 'certification' },
  { label: 'Approach', id: 'approach' },
  { label: 'Founder', id: 'founder' },
  { label: 'Insights', id: 'insights' },
  { label: 'Contact', id: 'contact' },
];

export const stats = [
  { value: 3, suffix: '+', eyebrow: 'AND COUNTING', label: 'DECENNIUM OF EXPERTISE' },
  { value: 150, suffix: '+', label: 'PROGRAMS DELIVERED' },
  { value: 50, suffix: '+', label: 'ORGANIZATIONS SUPPORTED' },
  { value: 98, suffix: '%', label: 'PARTICIPANT SATISFACTION' },
];

export const services = [
  {
    number: '01',
    kicker: 'People & Performance',
    title: 'Corporate Life Skills',
    displayLines: ['Corporate', 'Life Skills'],
    lead: 'The human architecture of high-performing organizations.',
    description:
      'Practical, workplace-relevant development in leadership, communication, collaboration and professional excellence — designed to turn capability into consistent behaviour.',
    topics: ['Leadership', 'Communication', 'Teamwork', 'Workplace Excellence'],
    imagePrimary: photos.training,
    imageSecondary: photos.classroom,
    altPrimary: 'ND-NOBLE corporate life skills training session',
    altSecondary: 'ND-NOBLE classroom learning session',
  },
  {
    number: '02',
    kicker: 'Digital & Future',
    title: 'Trending Tech Savvy',
    displayLines: ['Trending', 'Tech Savvy'],
    lead: 'Technology fluency for a world that will not stand still.',
    description:
      'Future-ready technology awareness and digital skill-building that demystifies emerging tools, strengthens confidence and helps teams make smarter decisions.',
    topics: ['Digital Skills', 'Emerging Tech', 'AI Awareness', 'Future Readiness'],
    imagePrimary: photos.seminar,
    imageSecondary: photos.workshop,
    altPrimary: 'ND-NOBLE technology seminar in progress',
    altSecondary: 'ND-NOBLE workshop session',
  },
  {
    number: '03',
    kicker: 'Experience & Growth',
    title: 'Outbound & Adventure',
    displayLines: ['Outbound', '& Adventure'],
    lead: 'Learning that happens beyond the conference room.',
    description:
      'Experiential outdoor programmes where adventure becomes a mirror for teamwork, leadership, resilience and personal discovery — with reflections that travel back to work.',
    topics: ['Experiential Learning', 'Outdoors', 'Resilience', 'Personal Growth'],
    imagePrimary: photos.classroom,
    imageSecondary: photos.auditorium,
    altPrimary: 'ND-NOBLE experiential learning session',
    altSecondary: 'ND-NOBLE auditorium programme',
  },
];

export const approachSteps = [
  {
    number: '01',
    title: 'Understand',
    text: 'We listen closely to people, goals, challenges and context before shaping the right learning path.',
    detail: 'Listening · Context · Clarity',
  },
  {
    number: '02',
    title: 'Strategize',
    text: 'We define clear objectives and design a purposeful roadmap aligned to meaningful outcomes.',
    detail: 'Planning · Objectives · Direction',
  },
  {
    number: '03',
    title: 'Develop',
    text: 'We create practical, engaging learning experiences that build relevant skills and confidence.',
    detail: 'Learning · Practice · Engagement',
  },
  {
    number: '04',
    title: 'Transform',
    text: 'We support real-world application so learning translates into stronger performance and growth.',
    detail: 'Application · Growth · Change',
  },
  {
    number: '05',
    title: 'Excel',
    text: 'We reinforce progress and continuous improvement, helping individuals and organizations excel.',
    detail: 'Reflection · Improvement · Excellence',
  },
];

export const news = [
  {
    id: 'resume-building-job-readiness',
    category: 'Career Readiness',
    date: 'Bharathiar University',
    readTime: 'Professional Experience',
    title: 'Resume Building and Job Readiness',
    excerpt:
      'Supporting students with practical resume building and job readiness guidance to help them approach opportunities with clarity and confidence.',
    body: 'At Bharathiar University, ND—NOBLE contributed to resume building and job readiness initiatives focused on helping students present their strengths effectively and prepare for the transition from education to employment.',
    image: photos.seminar,
    alt: 'ND-NOBLE professional session photograph',
    featured: true,
  },
  {
    id: 'communication-skills-hindustan',
    category: 'Communication Skills',
    date: 'Hindustan College',
    readTime: 'Professional Experience',
    title: 'Communication Skills',
    excerpt:
      'Building confident communication through practical learning experiences that strengthen expression, clarity and professional presence.',
    body: 'At Hindustan College, ND—NOBLE facilitated communication skills development designed to help participants express themselves clearly, engage effectively and build confidence in academic and professional settings.',
    image: photos.training,
    alt: 'ND-NOBLE training session photograph',
  },
  {
    id: 'faculty-development-vv-vani',
    category: 'Faculty Development',
    date: 'VV Vani Vidyalaya',
    readTime: 'Professional Experience',
    title: 'Faculty Development',
    excerpt:
      'Empowering educators with development programs that support teaching effectiveness, professional growth and continuous improvement.',
    body: 'At VV Vani Vidyalaya, ND—NOBLE delivered faculty development initiatives focused on strengthening professional practice, reflective growth and impactful learning environments.',
    image: photos.classroom,
    alt: 'ND-NOBLE classroom photograph',
  },
  {
    id: 'creative-learning-geetha-nair',
    category: 'Creative Learning',
    date: 'Geetha Nair Interaction',
    readTime: 'Professional Experience',
    title: 'Creative Learning',
    excerpt:
      'Encouraging creative learning through meaningful interaction, fresh perspectives and people-centered development.',
    body: 'Through an interaction with Geetha Nair, ND—NOBLE highlighted the value of creative learning experiences that inspire curiosity, reflection and thoughtful personal growth.',
    image: photos.auditorium,
    alt: 'ND-NOBLE auditorium programme photograph',
  },
  {
    id: 'community-engagement-csr',
    category: 'Community Engagement',
    date: 'Education & CSR Initiatives',
    readTime: 'Professional Experience',
    title: 'Community Engagement',
    excerpt:
      'Contributing to education and CSR initiatives that create positive impact through purposeful learning and community connection.',
    body: 'ND—NOBLE participates in education and CSR initiatives that extend learning beyond conventional settings, supporting community engagement and meaningful social contribution.',
    image: photos.workshop,
    alt: 'ND-NOBLE workshop photograph',
  },
];

export const partners = [
  {
    name: 'Deltafy',
    label: 'OUR TECHNICAL PARTNER',
    logo: '/images/deltafy-logo.png',
    url: 'https://www.deltafyqa.com/',
  },
  {
    name: 'Bodhi Training Hub',
    label: 'OUR TRAINING PARTNER',
    logo: '/images/506310402_17873864658361516_7620495340221442794_n.jpg',
    logoSlotClassName: 'h-[4.375rem] sm:h-[5.375rem]',
    fluidLogo: true,
    linkLabel: 'Instagram profile',
    url: 'https://www.instagram.com/bodhitraininghub?knvt=YjZjc2UzZ2lqa3Fu',
  },
  {
    name: 'Empower India HR',
    label: 'OUR HR PARTNER',
    logo: '/images/empower-india-hr-logo.jpeg',
    logoSlotClassName: 'h-[4.375rem] sm:h-[5.375rem]',
    fluidLogo: true,
    linkLabel: 'LinkedIn profile',
    url: 'https://www.linkedin.com/in/empowerindiahr',
  },
  {
    name: 'Grammar Box English Hub',
    label: 'OUR TRAINING PARTNER',
    logo: '/images/Screenshot%202026-11-25%20194333.png',
    logoSlotClassName: 'h-[4.375rem] sm:h-[5.375rem]',
    fluidLogo: true,
  },
  {
    name: 'SECFORGTEK SOLUTIONS',
    label: 'OUR TECHNICAL TRAINING PARTNER',
    logo: '/images/secforgtek-logo.png',
    logoSlotClassName: 'h-[4.375rem] sm:h-[5.375rem]',
    fluidLogo: true,
    linkLabel: 'website',
    url: 'https://secforgtek.com/',
  },
];

export const reasons = [
  {
    number: '01',
    title: 'Experience-led development',
    text: 'Programs shaped by decades of professional experience across education, corporate and people development.',
  },
  {
    number: '02',
    title: 'Practical learning experiences',
    text: 'Learning designed around real-world application, practical tools and meaningful participation.',
  },
  {
    number: '03',
    title: 'People-focused approach',
    text: 'Recognize individual potential and organizational development needs with empathy and understanding.',
  },
  {
    number: '04',
    title: 'Innovative methodologies',
    text: 'Use relevant and engaging learning approaches that make development practical and impactful.',
  },
  {
    number: '05',
    title: 'Continuous development',
    text: 'Support sustainable learning and long-term improvement through reflection and refinement.',
  },
];
