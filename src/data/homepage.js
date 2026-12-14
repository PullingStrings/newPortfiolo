// Homepage content is deliberately hard-coded for now.
// Keep copy, image paths and motion settings here, away from component logic.
// A CMS can replace this module later without changing the page structure.
export const projects = [
  {
    index: '01',
    id: 'dreamzone',
    title: 'Volkswagen Dreamzone',
    caseStudyPath: '/case-studies/volkswagen-dreamzone',
    kicker: 'Volkswagen / Dreamzone / 2026',
    copy:
      'Scroll-driven storytelling engineered for production across ' +
      'ID. Polo, GTI 50 and ID. Cross — combining video, animation, ' +
      'product interaction and campaign-specific content.',
    meta: [
      'Creative development',
      'GSAP / ScrollTrigger',
      'Video systems',
      'Safari / iOS resilience',
    ],
    className: 'project-row--campaign project-row--dreamzone',
    accent: 'Prototype → system → production',
    // Loud artwork needs no extra type interruption.
    interruption: null,
    motion: {
      archetype: 'loud',
      mirror: true,
      canonical: true,
      intensity: 1,
      end: 1300,
      completeFrame: true,
      study: 'dreamzone-v2',
    },
    media: {
      src: '/projects/dreamzone/dreamzone.webp',
      alt:
        'Editorial illustration of three Volkswagen cars with diagonal racing graphics',
      label: 'GTI 50 / DREAMZONE',
      loading: 'eager',
      width: 820,
      height: 454,
    },
  },
  {
    index: '02',
    id: 'finance',
    title: 'Volkswagen Offers & Finance',
    caseStudyPath: '/case-studies/volkswagen-offers-finance',
    kicker: 'Volkswagen / Finance / 2026',
    copy:
      'A responsive finance journey for discovering vehicles, ' +
      'calculating PCP and PCH offers, comparing options and ' +
      'submitting customer enquiries against live vehicle and finance data.',
    meta: [
      'Transactional UI',
      'Filtering / comparison',
      'Responsive systems',
      'Accessibility',
    ],
    className: 'project-row--mirror project-row--finance',
    accent: 'Campaign pace. Production finance complexity.',
    motion: {
      archetype: 'quiet',
      mirror: true,
      canonical: true,
      intensity: 1,
      end: 1100,
      study: 'finance-v1',
    },
    media: {
      src: '/projects/offers-finance/offers-finance.webp',
      alt: 'Editorial illustration of a Volkswagen beside vehicle, percentage and calendar symbols',
      label: 'OFFERS / FINANCE / COMPARE',
      loading: 'lazy',
      width: 819,
      height: 454,
    },
  },
  {
    index: '03',
    id: 'contact',
    title: 'Samsung Contact',
    caseStudyPath: '/case-studies/samsung-contact',
    kicker: 'Samsung UK / Cheil / 2025',
    copy:
      'A reusable, data-driven contact journey inside Samsung’s AEM ' +
      'ecosystem, orchestrating nested navigation, contact methods, ' +
      'Sprinklr live chat, consent, analytics and accessibility.',
    meta: ['AEM', 'Sprinklr', 'Data-driven UI', 'CMP / analytics'],
    className: 'project-row--contact',
    accent: 'Help, made clear.',
    // Trial: the illustration supplies the expressive layer.
    interruption: null,
    motion: {
      archetype: 'quiet',
      mirror: false,
      canonical: true,
      intensity: 1,
      end: 1400,
      study: 'contact',
    },
    media: {
      src: '/projects/samsung-contact/samsung-contact.webp',
      alt:
        'Editorial illustration of a Samsung smartphone and a speech bubble',
      label: 'CONTACT / SUPPORT / SPRINKLR',
      loading: 'lazy',
      width: 820,
      height: 454,
    },
  },
  {
    index: '04',
    id: 'repair',
    title: 'Samsung Support / Repair',
    caseStudyPath: '/case-studies/samsung-repair',
    kicker: 'Samsung UK / Cheil / 2024—2025',
    copy:
      'Legacy support and repair journeys made clearer across booking, ' +
      'map and appointment screens, with vendor availability driven ' +
      'by service data across multiple repair types.',
    meta: [
      'Vanilla JavaScript',
      'PHP',
      'API-driven availability',
      'Legacy systems',
    ],
    className: 'project-row--mirror project-row--repair',
    accent: 'Complex systems made clear.',
    motion: {
      archetype: 'quiet',
      mirror: true,
      canonical: true,
      intensity: 1,
      end: 1100,
      study: 'repair-v2',
    },
    media: {
      src: '/projects/samsung-repair/samsung-repair.webp',
      alt:
        'Editorial illustration of an opened smartphone, repair tools and an appointment calendar',
      label: 'VENDOR / AVAILABILITY / BOOKING',
      loading: 'lazy',
      width: 819,
      height: 454,
    },
  },
];

export const featuredProjectsById = Object.fromEntries(
  projects.map((project) => [project.id, project]),
);

export const shipped = [
  {
    title: 'Galaxy Unpacked / flagship work',
    meta: 'Samsung / campaign delivery',
    copy:
      'Responsive campaign and production work within Samsung’s ' +
      'wider flagship and launch ecosystem.',
  },
  {
    title: 'Sprinklr live chat integrations',
    meta: 'Samsung / support',
    copy:
      'Consent-aware chat routing, conversation state, contextual ' +
      'behaviour and production integration.',
  },
  {
    title: 'Live chat wait-time service',
    meta: 'Samsung / AWS / Sprinklr',
    copy:
      'A frontend wait-time experience backed by API Gateway ' +
      'and Lambda to safely bridge Sprinklr data into Samsung.com.',
  },
  {
    title: 'Trade-in tooling',
    meta: 'Samsung / commerce',
    copy:
      'Data-driven comparison UI, SKU mapping, sticky table ' +
      'behaviour and resilient API fallbacks.',
  },
  {
    title: 'KX / Quidini journeys',
    meta: 'Samsung / retail experience',
    copy:
      'Store-selection and booking integrations built around ' +
      'existing Samsung and third-party systems.',
  },
  {
    title: 'Qualtrics / survey experiences',
    meta: 'Samsung / optimisation',
    copy:
      'Timed and consent-aware intercept experiences with controlled ' +
      'frequency and production-safe behaviour.',
  },
];
