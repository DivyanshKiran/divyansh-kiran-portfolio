// EDIT THIS FILE FIRST.
// Most portfolio text, links, images and videos live here so you can swap them
// without touching the page components. Use /media/your-file.jpg for local media.
// For YouTube, paste the video ID (not the full watch URL) into youtubeId.

export const profile = {
  name: 'Divyansh Kiran',
  shortName: 'Divyansh',
  // The short title sequence plays once when someone first opens the site in a browser tab.
  introVideo: '/media/sample-showreel.mp4', // Replace this path with your own intro MP4 whenever ready.
  heroImage: '/media/mirrorone.jpeg', // Replace with your preferred high-resolution portrait when ready.
  instagram: 'https://www.instagram.com/its_divyansh_kiran/',
  youtube: 'https://www.youtube.com/@its_divyansh_kiran',
  showreelYoutubeId: '', // Optional: add a YouTube video ID to replace the local sample reel.
  showreelVideo: '/media/sample-showreel.mp4', // Temporary motion placeholder; replace with your own MP4.
  roleLine: 'Technical product thinking. Engineering execution.',
  email: 'kirandivyansh0110@gmail.com',
  location: 'Ranchi, India',
  availability: 'Open to conversations',
  linkedin: 'https://www.linkedin.com/in/divyanshkiran',
  github: 'https://github.com/DivyanshKiran',
  resume: '/media/Divyansh-Kiran-Resume.pdf', // Add your latest PDF to public/media
  intro: "I turn ambiguous problems into clear product experiences, bringing together user needs, business context and technical execution. My background spans enterprise banking and trading systems at TCS and early-stage work across civic-tech and safety-tech products.",
  about: "I work at the intersection of product thinking and engineering. From enterprise banking and trading systems at TCS to early-stage products at Nirman, I have worked across stakeholder requirements, user journeys, technical execution and product decisions. Outside the build screen, I am into anime, filmmaking, visual storytelling and trying things just because they are interesting.",
}

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About me', path: '/about' },
  { label: 'Selected work', path: '/work' },
  { label: 'How I think', path: '/thinking' },
  { label: 'The playground', path: '/playground' },
  { label: 'Contact', path: '/contact' },
]

export const projects = [
  {
    slug: 'safixo',
    number: '01',
    name: 'SAFIXO',
    category: 'Product execution · Safety tech',
    status: 'In progress',
    year: '2026',
    summary: 'A QR-based vehicle safety experience for the moments when communication matters.',
    problem: 'When a vehicle is parked illegally or involved in an accident, reaching the right person can take too long. Safixo explores how a simple QR scan can make that first connection easier.',
    role: 'Software developer / product execution',
    productBrief: { audience: 'Vehicle owners, people reporting a parking issue, and emergency contacts', job: 'Help someone start the right vehicle-related contact flow with one QR scan.', mvp: ['Vehicle QR identity', 'Parking vs accident paths', 'Incident photo/video capture', 'Privacy-conscious contact handoff'], signals: ['Successful QR-to-report completion rate', 'Time to reach the right contact', 'Drop-off by incident type'] },
    stack: ['React Native', 'Expo', 'Supabase', 'React'],
    cover: '/media/project-safixo.svg',
    accent: 'coral',
    highlights: ['Separate parking and accident reporting journeys', 'QR-based vehicle identification', 'Photo and video incident reporting', 'Privacy-conscious masked calling concept'],
    sections: [
      { title: 'The opportunity', body: 'Reduce friction between the person reporting a vehicle-related incident and the vehicle owner or emergency contacts.' },
      { title: 'The experience', body: 'A QR scan leads into a clear choice: report a parking issue or report an accident. Each path has a different level of urgency and a different next step.' },
      { title: 'What I am exploring', body: 'How to keep reporting quick, protect personal contact details, and make the experience understandable under stressful conditions.' }
    ],
    media: [
      { type: 'image', src: '/media/project-safixo.svg', caption: 'Temporary concept visual — replace with a Safixo screen or QR flow screenshot.' },
      { type: 'youtube', youtubeId: '', caption: 'VIDEO SLOT — add your Safixo walkthrough YouTube ID in siteContent.js.' }
    ]
  },
  {
    slug: 'janshikyat',
    number: '02',
    name: 'JANSHIKAYAT',
    category: 'Civic tech · Accessibility',
    status: 'In progress',
    year: '2026',
    summary: 'A Hindi-first public grievance support experience designed around clarity, access and trust.',
    problem: 'People can find grievance processes confusing, especially when digital access, language or documentation becomes a barrier.',
    role: 'Developer / product execution',
    productBrief: { audience: 'Citizens who need help understanding or submitting a public grievance', job: 'Help a citizen understand the process, submit the required information and know what happens next.', mvp: ['Hindi-first entry and navigation', 'Grievance category and details', 'Document upload and consent', 'Review status / case reference communication'], signals: ['Successful submission rate', 'Form completion time', 'Support questions resolved without confusion'] },
    stack: ['React', 'Supabase', 'Edge Functions', 'AI integration'],
    cover: '/media/project-janshikyat.svg',
    accent: 'blue',
    highlights: ['Hindi-first experience', 'Grievance category and submission flow', 'Document upload and consent', 'Case reference and review workflow', 'AI-assisted citizen support experiment'],
    sections: [
      { title: 'The user problem', body: 'The experience should help a citizen understand what information is needed and what happens after a grievance is submitted.' },
      { title: 'Design principles', body: 'Plain language, clear expectations, accessible navigation and honest communication. The platform should not promise a resolution it cannot guarantee.' },
      { title: 'The AI layer', body: 'An AI assistant is being explored to help users understand the portal and navigate common questions. It should support the service, not replace human review.' }
    ],
    media: [
      { type: 'image', src: '/media/project-janshikyat.svg', caption: 'Temporary concept visual — replace with a portal screen or grievance form screenshot.' },
      { type: 'youtube', youtubeId: '', caption: 'VIDEO SLOT — add your JanShikayt walkthrough YouTube ID in siteContent.js.' }
    ]
  },
  {
    slug: 'rescue-map',
    number: '03',
    name: 'RESCUE MAP',
    category: 'Concept to MVP · Emergency discovery',
    status: 'Concept / planned',
    year: '2026',
    summary: 'A local emergency resource finder to help people discover essential services during a crisis.',
    problem: 'During an emergency, people need to quickly find reliable nearby resources such as hospitals, shelters, fire stations and emergency support.',
    role: 'Independent product initiative',
    productBrief: { audience: 'Residents and visitors who need emergency or disaster support nearby', job: 'Find relevant local emergency resources with clear location and contact information.', mvp: ['Map and list views', 'Hospitals and emergency services categories', 'Contact and directions actions', 'Last-verified information label'], signals: ['Time to find a relevant resource', 'Resource detail-to-contact actions', 'Share of listings with recent verification'] },
    stack: ['React', 'Maps', 'Location data', 'Research'],
    cover: '/media/project-rescue.svg',
    accent: 'yellow',
    highlights: ['Nearby hospitals and emergency services', 'Shelter and relief-resource discovery', 'Location-aware map experience', 'Data freshness and reliability as core product questions'],
    sections: [
      { title: 'The question', body: 'How might we help someone identify and reach relevant emergency resources when time, connectivity and reliable information are limited?' },
      { title: 'The first version', body: 'Start with a focused location-based directory, clear categories, verified contact details and a map/list view.' },
      { title: 'Risks to solve', body: 'Outdated information can be harmful. Data verification, last-updated timestamps and clear source attribution must be treated as product requirements.' }
    ],
    media: [
      { type: 'image', src: '/media/project-rescue.svg', caption: 'Temporary concept visual — replace with a real map prototype or wireframe.' },
      { type: 'youtube', youtubeId: '', caption: 'VIDEO SLOT — add your Rescue Map demo YouTube ID in siteContent.js.' }
    ]
  },
  {
    slug: 'tcs-mcx',
    number: '04',
    name: 'TCS / MCX',
    category: 'Enterprise software · Trading systems',
    status: 'Professional experience',
    year: '2025–26',
    summary: 'Improving workflows and reliability in an enterprise commodity trading environment.',
    problem: 'Manual quantity-to-lot conversion and trading-limit workflows created opportunities for repetitive effort and operational errors.',
    role: 'System Engineer',
    productBrief: { audience: 'Trading operations users working with quantity, lots and trading limits', job: 'Reduce repetitive manual conversion work and improve consistency in trading workflows.', mvp: ['Automatic quantity-to-lot conversion', 'Business-rule validation', 'Clear handling of edge cases', 'Production support and monitoring'], signals: ['Manual conversion steps avoided', 'Conversion accuracy', 'Recurring incident trend'] },
    stack: ['PL/SQL', 'VB.NET', 'Java', 'Oracle'],
    cover: '/media/project-mcx.svg',
    accent: 'ink',
    highlights: ['Delivered 10+ change requests', 'Automated quantity-to-lot conversion for MCX', 'Worked with client stakeholders on requirements', 'Contributed to a reported 30% reduction in recurring production incidents'],
    sections: [
      { title: 'The context', body: 'Worked on enterprise banking and trading applications, translating client requirements into application changes and supporting production systems.' },
      { title: 'A workflow improvement', body: 'Built an automatic quantity-to-lot conversion feature to reduce manual changes for specific stocks.' },
      { title: 'What it taught me', body: 'Small workflow changes can matter in complex systems. Understanding business rules, edge cases and operational impact is as important as implementation.' }
    ],
    media: [
      { type: 'image', src: '/media/project-mcx.svg', caption: 'Illustrative workflow visual. Do not upload confidential client screens.' }
    ]
  }
]

export const timeline = [
  { date: '2020 — 2024', title: 'Computer Science', detail: 'B.Tech, Birsa Institute of Technology, Sindri.' },
  { date: '2022', title: 'Database foundations', detail: 'Vocational training at MECON, working with Oracle and SQL.' },
  { date: '2025 — 2026', title: 'TCS', detail: 'Enterprise banking and trading applications, change requests and production support.' },
  { date: '2026 — Now', title: 'Nirman', detail: 'Building web and mobile experiences across safety and civic-tech problem spaces.' },
  { date: 'Now', title: 'Product thinking', detail: 'Learning product management and documenting how I approach problems, decisions and execution.' }
]

export const learning = [
  { title: 'Becoming an AI-native Product Manager', provider: 'Pendo × Mind the Product', date: '19 Nov 2026', image: '/media/certificate-ai-native.png', note: 'Course completion certificate' },
  { title: 'Product Management 101: Who is a Product Manager?', provider: 'Project Management 101', date: '18 Nov 2026', image: '', file: '/media/product-management-101-certificate.pdf', note: 'Course completion certificate' }
]

export const principles = [
  { number: '01', title: 'Start with the problem.', body: 'A feature is not a strategy. Understand the friction before reaching for a solution.' },
  { number: '02', title: 'Make complexity feel simple.', body: 'Good products respect people’s time, attention and context.' },
  { number: '03', title: 'Build, learn, improve.', body: 'A product is never just a launch. It is a loop of decisions and learning.' }
]

export const playground = [
  { title: 'Anime & animation', tag: 'Visual storytelling', body: 'I love the craft behind animation — expressive frames, world-building, motion and the emotion that can live inside a single scene.', image: '/media/play-anime.svg' },
  { title: 'Filmmaking', tag: 'Camera · Edit · Story', body: 'I enjoy the process of turning an idea into a sequence: framing, pacing, sound, editing and finding a story worth telling.', image: '/media/play-film.svg' },
  { title: 'Curiosity projects', tag: 'Experiments', body: 'Small experiments, new tools and ideas that do not always fit neatly into a job title. This is where I keep exploring.', image: '/media/play-lab.svg' }
]
