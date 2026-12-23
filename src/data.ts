import { asset } from './lib'

export const profile = {
  name: 'Komal Raghorte',
  firstName: 'Komal',
  lastName: 'Raghorte',
  location: 'Bhandara, India',
  behance: 'https://www.behance.net/komalraghorte',
  linkedin: 'https://www.linkedin.com/in/komal-raghorte-69a35b1a4/',
  email: 'komalraghorte00@gmail.com',
  portrait: asset('images/komal_avatar.jpg'),
}

export const navItems = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'case-study', label: 'Case Study' },
  { id: 'web', label: 'Web' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const

export const roles = [
  'Graphics Designer',
  'UI/UX Designer',
  'Visual Designer',
  'Mobile & Web Designer',
]

export const heroStats = [
  '2+ Years Experience',
  '10 Featured Projects',
  '6 Core Design Tools',
  'Calm Companion UX',
]

export const aboutParagraphs = [
  'I am a Graphic Designer with hands-on experience of two years creating impactful digital designs, including social media creatives and brand-focused visuals. Currently working at Kika Tech, I design icons, stickers, and theme-based visuals for mobile applications, with a focus on clean, consistent, and user-focused work.',
  'I am transitioning into UI/UX design through structured training and real product projects. I combine strong visual craft with user-centered thinking, and I care about usability, accessibility, and interfaces that feel calm and intuitive — from mobile wellness apps to modern website concepts.',
]

export const aboutStats = [
  { value: 2, suffix: '+', label: 'Years Experience' },
  { value: 10, suffix: '+', label: 'Featured Projects' },
  { value: 6, suffix: '', label: 'Core Design Tools' },
  { value: 5, suffix: '', label: 'Degrees & Certifications' },
  { value: 2, suffix: '', label: 'Design Roles' },
  { value: 3, suffix: '', label: 'Web Concepts' },
]

export const experience = [
  {
    role: 'Graphics Designer',
    company: 'Kika Tech',
    period: 'Mar 2026 – Present',
    current: true,
    meta: 'Full-time · India',
    points: [
      'Design icons, stickers, and theme-based visuals for mobile applications.',
      'Focus on engaging, consistent designs that improve the user experience.',
      'Keep visual systems aligned so assets feel cohesive across screens and themes.',
    ],
  },
  {
    role: 'Graphic Designer',
    company: 'Growlogic Technologies Pvt. Ltd',
    period: 'Jul 2024 – 2026',
    current: false,
    meta: 'Full-time · Nagpur, India',
    points: [
      'Created Instagram posts and story templates for updates and campaigns.',
      'Worked in a startup setting with a focus on brand identity and engagement.',
      'Delivered social creatives that stayed consistent with the brand voice.',
    ],
  },
]

export const education = [
  {
    title: 'Certificate in UI/UX',
    school: 'DesignBoat UI/UX School',
    period: 'Aug 2025 – Jan 2026',
    place: 'Bangalore',
  },
  {
    title: 'Certificate in UI/UX',
    school: 'Google Coursera',
    period: 'Sep 2025 – Present',
    place: 'Online',
  },
  {
    title: 'Certificate in Graphics Design',
    school: 'Design Centre Institute of Creativity and Innovation (DCICI)',
    period: 'Apr 2023 – Feb 2024',
    place: 'Indore',
  },
  {
    title: 'Diploma in Fashion Design',
    school: 'Cadence Academy Fashion & Interior Designing',
    period: 'Dec 2021 – Jan 2023',
    place: 'Nagpur',
  },
  {
    title: 'Bachelors of Commerce',
    school: 'YCMOU',
    period: 'Apr 2020 – Dec 2023',
    place: 'Bhandara',
  },
]

export const caseStudy = {
  title: 'Calm Companion',
  kicker: 'Featured UX Case Study',
  summary:
    'A mental health and journaling app designed to support emotional well-being through mindful tools and a nurturing, low-pressure experience.',
  behance: 'https://www.behance.net/gallery/242372015/Calm-Companion-UX-Case-Study',
  screens: [
    { src: asset('images/case-study/phones/ios-home.webp'), label: 'iOS home', platform: 'iOS' },
    { src: asset('images/case-study/phones/android-relief.webp'), label: 'Android relief bundle', platform: 'Android' },
    { src: asset('images/case-study/phones/android-mood.webp'), label: 'Android mood check-in', platform: 'Android' },
    { src: asset('images/case-study/phones/android-sos.webp'), label: 'Android Quick Chat', platform: 'Android' },
    { src: asset('images/case-study/phones/android-community.webp'), label: 'Android community', platform: 'Android' },
    { src: asset('images/case-study/phones/ios-profile.webp'), label: 'iOS profile', platform: 'iOS' },
    { src: asset('images/case-study/phones/ios-growth.webp'), label: 'iOS growth', platform: 'iOS' },
  ],
  boards: [
    { src: asset('images/case-study/boards/ios-tab-bar.webp'), label: 'iOS tab bar presentation' },
    { src: asset('images/case-study/boards/android-homepage.webp'), label: 'Android homepage presentation' },
    { src: asset('images/case-study/boards/android-screens.webp'), label: 'Android key screens' },
    { src: asset('images/case-study/boards/ios-screens.webp'), label: 'iOS supporting screens' },
    { src: asset('images/case-study/cc_12.webp'), label: 'High-fidelity wireframes' },
  ],
  gallery: Array.from({ length: 15 }, (_, i) =>
    asset(`images/case-study/cc_${String(i).padStart(2, '0')}.webp`),
  ),
  accordion: [
    {
      id: '01',
      title: 'Problem Statement',
      body: '70% of users seeking emotional support feel overwhelmed by cluttered and complex mental wellness apps. The challenge is to design a calm, simple, and emotionally safe UX that supports users during vulnerable moments.',
      points: ['Reduce cognitive load', 'Emotion-first experience', 'Low-effort user flows'],
    },
    {
      id: '02',
      title: 'Role & Deliverables',
      body: 'I defined the UX direction, conducted research and competitive analysis, created user flows, and shaped the overall design strategy for Calm Companion.',
      points: ['User Flow', 'UX/UI', 'Wireframing', 'Research', 'Prototyping'],
    },
    {
      id: '03',
      title: 'Design Process',
      body: 'The work moved through Discover, Define, Ideate, Design, and Test — from stakeholder interviews and research to wireframes, visual design, prototypes, and usability feedback.',
      points: [
        'Discover: interviews, strategy, competitive analysis, user research',
        'Define: insights, problem statement, persona, empathy mapping',
        'Ideate: brainstorm, journey map, user flow, IA',
        'Design: lo-fi and hi-fi wireframes, visual design, interactive prototypes',
        'Test: usability testing, feedback, and final corrections',
      ],
    },
    {
      id: '04',
      title: 'Strategy',
      body: 'The strategy aligns user needs, business goals, and design decisions for students, working professionals, people aged 18–45, and emotionally stressed users. Core actions are sign up or login, mood check-ins, journaling and self-reflection, and expert consultation on iOS and Android.',
      points: [
        'Emotion-first experience with simple, guided flows',
        'AI-based instant support and community-based support',
        'Accessible, affordable, stigma-free mental health support',
        'Privacy, security compliance, and AI response accuracy as system limits',
      ],
    },
    {
      id: '05',
      title: 'Competitor Analysis',
      body: 'Headspace, Calm, and Wysa were compared on focus, emotional tone, first experience, UX complexity, cognitive load, and emotional safety. Calm Companion is positioned as emotion-first mental wellness with a gentle, low-pressure start and low complexity.',
      points: [
        'Headspace: mindfulness and meditation, guided and instructional',
        'Calm: relaxation and sleep, soothing but content-heavy',
        'Wysa: AI-based mental health support, clinical-supportive',
        'Calm Companion: empathetic, reassuring, safe, flexible, and nurturing',
      ],
    },
    {
      id: '06',
      title: 'Survey & Research Insights',
      body: 'Qualitative interviews and quantitative surveys showed that anxiety is mainly caused by overload, pressure, and lack of emotional support. Users described overthinking, physical discomfort, and difficulty focusing, and they preferred calm-first, empathetic support.',
      points: [
        'Anxiety often shows up as overthinking, work or study pressure, and family worries',
        'People feel it most in stressful situations, at night, and when alone',
        'Common coping includes music, breathing, scrolling, and talking to someone',
        'Users want reassurance, breathing guidance, and gentle validation before action',
      ],
    },
    {
      id: '07',
      title: 'Empathy & User Flows',
      body: 'Personas Vaishnavi Fating and Prajwal Nakhate, empathy maps, a journey map, and task flows shaped the product. Flows cover sign up, journaling, expert help, AI relief, and peer matching, with a full path from onboarding through home, growth, insights, and account.',
      points: [
        'Journey stages: sign up, emotional check-in, calm support, reflection, guidance, ongoing support',
        'Users asked for instant help during high-anxiety moments, not only booked sessions',
        'Lo-fi sketches defined layout before hi-fi screens and interaction detail',
      ],
    },
    {
      id: '08',
      title: 'Visual System & Outcomes',
      body: 'The visual system stays warm, quiet, and readable so the interface feels emotionally safe. Usability testing led to a Quick SOS option on every expert profile, giving users two clear paths: immediate support and planned consultation.',
      points: [
        'Quick SOS for immediate emotional support',
        'Book Session for planned, in-depth consultation',
        'Mood check-ins, journaling, calm tools, and growth insights',
        'A nurturing experience that balances urgency and structure',
      ],
    },
  ],
}

export const webConcepts = [
  {
    title: 'Planform — Modern Interior Design Website',
    url: 'planform.studio',
    status: 'Concept',
    category: 'Web Design',
    image: asset('images/projects/planform-modern-0.webp'),
    href: 'https://www.behance.net/gallery/245485771/Planform-Modern-Interior-Design-Website',
    blurb:
      'A modern website concept for an interior design studio focused on intelligent space planning and a minimal aesthetic.',
    chips: ['Figma', 'Glassmorphism', 'Landing page'],
  },
  {
    title: 'Contemporary Furniture Website Design',
    url: 'furniture.studio',
    status: 'Concept',
    category: 'Web Design',
    image: asset('images/projects/furniture-design-0.webp'),
    href: 'https://www.behance.net/gallery/244406667/Contemporary-Furniture-Website-Design',
    blurb:
      'A furniture website that reflects calm, intentional living, craftsmanship, natural materials, and timeless forms.',
    chips: ['Figma', 'Ecommerce', 'UI/UX'],
  },
  {
    title: 'Calm Companion Website Presentation',
    url: 'calmcompanion.app',
    status: 'Concept',
    category: 'Web Design',
    image: asset('images/projects/calm-web-0.webp'),
    href: 'https://www.behance.net/gallery/242685597/Calm-Companion-Website-Presentation',
    blurb:
      'A modern wellness website supporting stress management, emotional clarity, and mindful daily self-care habits.',
    chips: ['Figma', 'Photoshop', 'Landing page'],
  },
]

export const skillGroups = [
  {
    title: 'UI/UX & Prototyping',
    tools: [{ name: 'Figma', logo: 'figma' as const }],
    skills: ['User Flows', 'Wireframing', 'Prototyping', 'UX Research', 'Usability'],
  },
  {
    title: 'Visual & Brand Design',
    tools: [
      { name: 'Photoshop', logo: 'photoshop' as const },
      { name: 'Illustrator', logo: 'illustrator' as const },
      { name: 'CorelDRAW', logo: 'coreldraw' as const },
      { name: 'Canva', logo: 'canva' as const },
    ],
    skills: ['Social Creatives', 'Brand Visuals', 'Typography', 'Layout'],
  },
  {
    title: 'Motion & Production',
    tools: [{ name: 'Jitter', logo: 'jitter' as const }],
    skills: ['App Icons', 'Stickers', 'Theme Visuals', 'Presentations', 'Mobile UI'],
  },
]

export type WorkCategory = 'Theme Packs' | 'UI/UX' | 'Web Design' | 'Mobile Apps' | 'Graphic Design'

export type Project = {
  id: string
  title: string
  category: WorkCategory
  tags: string[]
  tools?: string[]
  description: string
  cover: string
  images: string[]
  href: string
}

const kikaPortfolioImages = Array.from({ length: 18 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  const gif = ['03', '04', '06', '07', '09', '10', '12', '13', '16'].includes(n)
  return asset(`images/kika-portfolio/${n}.${gif ? 'gif' : 'png'}`)
})

export const projects: Project[] = [
  {
    id: 'kika-portfolio',
    title: 'Graphic & UI Design Portfolio',
    category: 'Theme Packs',
    tags: [
      'ThemePacks',
      'Photowalls',
      'Battery GIFs',
      'Super Themes',
      'Icon Design',
      'Mobile UI',
      'Wallpaper Design',
    ],
    tools: ['Photoshop', 'Figma'],
    description:
      'A collection of my graphic and UI design work, showcasing creative visual concepts and digital customization. This portfolio features ThemePacks, Photowalls, Battery GIFs and Super Themes, highlighting my approach to colors, composition, icon design, and visual details.',
    cover: asset('images/kika-portfolio/01.png'),
    images: kikaPortfolioImages,
    href: 'https://www.behance.net/gallery/256716271/Graphic-UI-Design-Portfolio',
  },
  {
    id: 'calm-case',
    title: 'Calm Companion UX Case Study',
    category: 'UI/UX',
    tags: ['UI/UX', 'Case Study', 'Figma'],
    description:
      'A mental health and journaling app designed to support emotional well-being through mindful tools and a nurturing user experience.',
    cover: asset('images/covers/calm-companion-case.png'),
    images: [
      asset('images/covers/calm-companion-case.png'),
      ...Array.from({ length: 15 }, (_, i) =>
        asset(`images/case-study/cc_${String(i).padStart(2, '0')}.webp`),
      ),
    ],
    href: 'https://www.behance.net/gallery/242372015/Calm-Companion-UX-Case-Study',
  },
  {
    id: 'calm-ios',
    title: 'Calm Companion iOS Presentation',
    category: 'Mobile Apps',
    tags: ['Mobile Apps', 'UI/UX', 'iOS'],
    description:
      'An intuitive iOS wellness app helping users manage stress, emotions, and mental well-being daily.',
    cover: asset('images/covers/calm-companion-ios.png'),
    images: [
      asset('images/covers/calm-companion-ios.png'),
      asset('images/projects/calm-ios-0.webp'),
      asset('images/projects/calm-ios-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/242484349/Calm-Companion-iOS-Presentation',
  },
  {
    id: 'calm-android',
    title: 'Calm Companion Android Presentation',
    category: 'Mobile Apps',
    tags: ['Mobile Apps', 'UI/UX', 'Android'],
    description:
      'A nurturing Android app designed to support emotional well-being through journaling and mindful wellness tools.',
    cover: asset('images/covers/calm-companion-android.png'),
    images: [
      asset('images/covers/calm-companion-android.png'),
      asset('images/projects/calm-android-0.webp'),
      asset('images/projects/calm-android-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/242612121/Calm-Companion-Android-Presentation',
  },
  {
    id: 'calm-web',
    title: 'Calm Companion Website Presentation',
    category: 'Web Design',
    tags: ['Web Design', 'UI/UX', 'Landing page'],
    description:
      'A modern wellness website supporting stress management, emotional clarity, and mindful daily self-care habits.',
    cover: asset('images/covers/calm-companion-web.png'),
    images: [
      asset('images/covers/calm-companion-web.png'),
      asset('images/projects/calm-web-0.webp'),
      asset('images/projects/calm-web-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/242685597/Calm-Companion-Website-Presentation',
  },
  {
    id: 'planform-modern',
    title: 'Planform — Modern Interior Design Website',
    category: 'Web Design',
    tags: ['Web Design', 'UI/UX', 'Figma'],
    description:
      'A modern website concept for an interior design studio focused on intelligent space planning and a minimal aesthetic.',
    cover: asset('images/covers/planform-modern.png'),
    images: [
      asset('images/covers/planform-modern.png'),
      asset('images/projects/planform-modern-0.webp'),
      asset('images/projects/planform-modern-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/245485771/Planform-Modern-Interior-Design-Website',
  },
  {
    id: 'planform-minimal',
    title: 'Planform — Minimal Interior Design Website Presentation',
    category: 'Web Design',
    tags: ['Web Design', 'UI/UX', 'Glassmorphism'],
    description:
      'A website presentation for Planform Interiors, an interior design studio concept built around space planning and minimal aesthetics.',
    cover: asset('images/covers/planform-minimal.png'),
    images: [
      asset('images/covers/planform-minimal.png'),
      asset('images/projects/planform-minimal-0.webp'),
      asset('images/projects/planform-minimal-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/245484515/Planform-Minimal-Interior-Design-Website-Prsentation',
  },
  {
    id: 'furniture-design',
    title: 'Contemporary Furniture Website Design',
    category: 'Web Design',
    tags: ['Web Design', 'UI/UX', 'Ecommerce'],
    description:
      'A thoughtfully designed furniture website that reflects calm, intentional living, craftsmanship, and timeless forms.',
    cover: asset('images/covers/furniture-design.png'),
    images: [
      asset('images/covers/furniture-design.png'),
      asset('images/projects/furniture-design-0.webp'),
      asset('images/projects/furniture-design-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/244406667/Contemporary-Furniture-Website-Design',
  },
  {
    id: 'furniture-presentation',
    title: 'Contemporary Furniture Website Presentation',
    category: 'Web Design',
    tags: ['Web Design', 'Branding', 'UI/UX'],
    description:
      'A contemporary furniture brand website designed to communicate craftsmanship, material honesty, and timeless aesthetics.',
    cover: asset('images/covers/furniture-presentation.png'),
    images: [
      asset('images/covers/furniture-presentation.png'),
      asset('images/projects/furniture-presentation-0.webp'),
      asset('images/projects/furniture-presentation-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/244406005/Contemporary-Furniture-Website-Presentation',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    category: 'Graphic Design',
    tags: ['Graphic Design', 'Branding', 'Social Media'],
    description:
      'A graphic design portfolio covering logo concepts, branding, illustration, social media creatives, and fashion illustration.',
    cover: asset('images/covers/graphic-design.png'),
    images: [
      asset('images/covers/graphic-design.png'),
      asset('images/projects/graphic-design-0.webp'),
      asset('images/projects/graphic-design-1.webp'),
    ],
    href: 'https://www.behance.net/gallery/243053735/Graphic-Design',
  },
]

export const workFilters = ['All', 'Theme Packs', 'UI/UX', 'Web Design', 'Mobile Apps', 'Graphic Design'] as const
