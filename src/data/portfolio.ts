import type { PortfolioData } from '../types/portfolio';

/**
 * CENTRALIZED PORTFOLIO DATA
 * 
 * Edit this file to customize your personal identity, contact details,
 * categories, and projects without touching any layout code.
 * 
 * All placeholders are clearly indicated with [EDITABLE: ...] tags.
 */
export const portfolioData: PortfolioData = {
  system: {
    name: 'PORTFOLIO/OS',
    code: 'SYS-2026',
    version: 'V2.6.4',
    manufacturer: 'RETRO DYNAMICS CORP.',
    status: 'READY',
    modelNumber: 'RD-8088',
  },

  identity: {
    // [EDITABLE]: Replace with your full name
    name: 'Swatha',
    // [EDITABLE]: Replace with your professional title
    title: 'Creative Frontend Engineer & Interaction Designer',
    // [EDITABLE]: Replace with your short one-line introduction
    tagline: 'Computer Science and Engineering student at KIIT University, interested in software engineering and building useful products.',
    // [EDITABLE]: Replace with your city / base location
    location: 'BHUBANESWAR, INDIA',
    // [EDITABLE]: Replace with your local timezone
    timezone: 'UTC+5:30',
    // [EDITABLE]: Replace with your expected response time
    responseWindow: 'REPLIES WITHIN 24-48H',
    // [EDITABLE]: Replace with your availability status
    statusNote: 'OPEN TO INTERNSHIPS & COLLABORATIONS',
  },

  about: {
    heading: 'About',
    bioIntro: 'Computer Science and Engineering student at KIIT University, interested in software engineering and building useful products.',
    bioParagraphs: [
      "I'm Swatha, a Computer Science and Engineering undergraduate at KIIT University. I enjoy turning ideas into working software and learning how products fit together.",
      "I've worked on projects across desktop software, healthcare, 3D, games, and playful web interfaces. I'm interested in software engineering and building useful products.",
    ],
    coursework: [
      'Data Structures',
      'Object-Oriented Programming',
      'Artificial Intelligence',
      'Systems Programming',
      'Software Methodology',
      'Database Management',
      'Operating Systems',
      'Computer Networks',
    ],
    skills: [
      { category: 'Languages', items: ['Java', 'Python', 'C/C++', 'JavaScript', 'Dart', 'SQL', 'HTML/CSS'] },
      { category: 'Developer tools', items: ['Git/GitHub', 'Docker', 'IntelliJ IDEA', 'VS Code', 'Android Studio', 'Maven', 'Linux'] },
      { category: 'Frameworks', items: ['Spring Boot', 'Spring Security', 'Hibernate/JPA', 'Flutter', 'Tauri'] },
      { category: 'Databases', items: ['PostgreSQL', 'Supabase'] },
    ],
    highlights: [
      { label: 'EDUCATION', value: 'B.TECH COMPUTER SCIENCE · KIIT UNIVERSITY' },
      { label: 'FOCUS', value: 'SOFTWARE ENGINEERING & PRODUCT BUILDING' },
      { label: 'LOCATION', value: 'BHUBANESWAR, INDIA' },
    ],
    statusStatement: 'SYSTEM STATUS: ACTIVE • CURRENT MODE: BUILDING & EXPERIMENTING • AVAILABILITY: OPEN TO INTERNSHIPS & COLLABORATIONS',
  },

  contact: {
    heading: 'Contact',
    locationMeta: 'GLOBAL • UTC+5:30 • REPLIES WITHIN 24-48H',
    subheading: 'Pick a channel. I read everything that lands. The clearer the ask, the faster the reply.',
    links: [
      {
        channel: 'EMAIL',
        handle: 'swathasingh123@gmail.com',
        url: 'mailto:swathasingh123@gmail.com',
      },
      {
        channel: 'LINKEDIN',
        handle: 'linkedin.com/in/swatha-ba1721385',
        url: 'https://www.linkedin.com/in/swatha-ba1721385/',
      },
      {
        channel: 'GITHUB',
        handle: 'github.com/spixcy',
        url: 'https://github.com/spixcy',
      },
      {
        channel: 'INSTAGRAM',
        handle: 'instagram.com/____maxin',
        url: 'https://www.instagram.com/____maxin/',
      },
    ],
    disclaimer: '',
  },

  categories: [
    {
      id: 'interface',
      lane: 1,
      title: 'INTERFACE',
      code: 'INTF',
      icon: 'monitor',
      description: 'Tactile UI components, expressive animation libraries, and design systems.',
    },
    {
      id: 'systems',
      lane: 2,
      title: 'SYSTEMS',
      code: 'SYST',
      icon: 'bot',
      description: 'Developer tooling, agent consoles, and high-performance software architectures.',
    },
    {
      id: 'worlds',
      lane: 3,
      title: '3D WORKS',
      code: 'WRLD',
      icon: 'box',
      description: 'Interactive WebGL simulations, 3D generative scenes, and spatial shaders.',
    },
    {
      id: 'games',
      lane: 4,
      title: 'GAMES',
      code: 'GAME',
      icon: 'gamepad',
      description: 'Browser games, retro mechanics, and physics-driven interactive playgrounds.',
    },
  ],

  projects: [
    // --- INTERFACE PROJECTS ---
    {
      id: 'animora',
      number: '01',
      title: 'ANIMORA',
      category: 'interface',
      categoryLabel: 'Interface',
      tagline: 'A cozy, frog-themed storefront for playful UI assets, designed to make browsing a little more delightful.',
      tags: ['React', 'Vite', 'UI Design'],
      thumbnail: '/images/animora-cover.png',
      heroImage: '/images/animora-cover.png',
      featured: true,
      featuredOrder: 3,
      actionLabel: 'VISIT ANIMORA',
      details: {
        overview: 'Animora is a live storefront concept built around a soft, frog-inspired visual world. The project explores how warm illustration, friendly type, and a clear browsing experience can give a small digital shop its own character.',
        features: [
          'A distinctive frog-and-puddle visual identity for a cozy storefront.',
          'A product browsing experience for playful interface assets.',
          'A responsive web experience published on Vercel.',
        ],
        techStack: ['React', 'Vite', 'CSS', 'Vercel'],
        links: [
          { label: 'Visit the live Animora store', url: 'https://animora-psi-neon.vercel.app/', type: 'live' },
        ],
      },
    },

    // --- 3D WORKS PROJECTS ---
    {
      id: 'bonevista',
      number: '01',
      title: 'BONEVISTA',
      category: 'worlds',
      categoryLabel: '3D Works',
      tagline: '3D anatomy, made explorable. A browser-based anatomy and biomechanics workspace for learning by seeing, moving, and testing ideas.',
      tags: ['React', 'Three.js', 'TypeScript'],
      thumbnail: 'https://raw.githubusercontent.com/spixcy/BoneVista/main/public/branding/bonevista-hero-banner.png',
      heroImage: 'https://raw.githubusercontent.com/spixcy/BoneVista/main/public/branding/bonevista-hero-banner.png',
      featured: true,
      featuredOrder: 1,
      actionLabel: 'EXPLORE PROJECT',
      details: {
        overview: 'BoneVista brings interactive anatomy models, guided study, physiology revision, radiograph viewing, and an educational biomechanics model into one browser workspace.',
        features: [
          'Explore and select structures across skeletal, muscle, brain, and nerve atlases.',
          'Study with guided anatomy paths and animated physiology revision.',
          'Use browser-based radiograph viewing and an educational axial stress model.',
          'For education and exploration; not for diagnosis or treatment decisions.',
        ],
        techStack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Vite'],
        links: [
          { label: 'Open BoneVista', url: 'https://bonevista.vercel.app/', type: 'live' },
          { label: 'View GitHub repository', url: 'https://github.com/spixcy/BoneVista', type: 'repo' },
          { label: 'Open Live App', url: 'https://bonevista.vercel.app/', type: 'live' },
        ],
      },
    },

    // --- GAMES PROJECTS ---
    {
      id: 'the-autis',
      number: '02',
      title: 'THE AUTIS',
      category: 'games',
      categoryLabel: 'Games',
      tagline: 'An independently published game built with Unity and C#. A personal project exploring game development, storytelling, and interactive design from scratch.',
      tags: ['Unity', 'C#', 'Game Dev', 'Indie'],
      thumbnail: '/the-autis.jpeg',
      heroImage: '/the-autis.jpeg',
      featured: true,
      featuredOrder: 2,
      actionLabel: 'PLAY ON ITCH.IO',
      details: {
        overview: 'The Autis is an independently published game built entirely with Unity and C#. It was designed, developed, and shipped as a solo project — covering everything from game mechanics and level design to art direction and publishing on itch.io.',
        features: [
          'Solo-developed from concept to release using Unity and C#.',
          'Covers core game mechanics, level design, and scene management.',
          'Published independently on itch.io.',
          'An exploration of game development as a creative and technical discipline.',
        ],
        techStack: ['Unity', 'C#', 'Game Development', 'itch.io'],
        links: [
          { label: 'Play The Autis on itch.io', url: 'https://spixcy.itch.io/the-autis', type: 'live' },
          { label: 'View source on GitHub', url: 'https://github.com/spixcy/Auti-the-game', type: 'repo' },
        ],
      },
    },
  ],
};
