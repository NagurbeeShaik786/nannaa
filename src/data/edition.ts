export interface Chapter {
  number: string;
  title: string;
  year: string;
  plateLabel: string;
  subtitle: string;
  caption: string;
  note: string;
  image?: string;
  imageAlt?: string;
  imageKind: 'personal' | 'editorial' | 'archival-blank';
  aspectClass?: string;
}

export interface GamingExhibit {
  id: string;
  index: string;
  title: string;
  reference: string;
  mood: string;
  description: string;
  image?: string;
  customScene?: 'sanctuary';
  alt: string;
}

export interface TechFeature {
  id: string;
  index: string;
  category: string;
  title: string;
  reference: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  frame: string;
  title: string;
  sourceType: 'Personal Archive' | 'Editorial Study';
  aspect: 'square' | 'wide' | 'portrait';
  image: string;
  alt: string;
  caption: string;
  note: string;
}

export interface WishNote {
  id: number;
  numeral: string;
  title: string;
  message: string;
}

export const EDITION_META = {
  issue: "THE SPECIAL COLLECTOR'S EDITION — 2026",
  mainTitle: '22',
  editionName: 'THE ORIGINAL EDITION',
  tagline: 'NOT MADE TO FOLLOW. BORN TO BE DIFFERENT.',
  secondaryTagline: '22 YEARS OF LIFE. A MILLION POSSIBILITIES. ONE ORIGINAL STORY.',
  dob: '27 DECEMBER 2004',
  birthday: '27 DECEMBER 2026',
  coverQuote: 'Some people are difficult to describe. They are better experienced.',
  author: 'NANNA',
};

export const NAV_SECTIONS = [
  { id: 'person', index: '01', label: 'The Person' },
  { id: 'chapters', index: '02', label: 'Chapters' },
  { id: 'worlds', index: '03', label: 'His World' },
  { id: 'gallery', index: '04', label: 'Art of Seeing' },
  { id: 'human', index: '05', label: 'Behind It All' },
  { id: 'future', index: '06', label: 'Next 22 Years' },
  { id: 'letter', index: '07', label: 'The Letter' },
  { id: 'finale', index: '08', label: 'Finale' },
];

export const CHAPTERS: Chapter[] = [
  {
    number: '01',
    title: 'THE BEGINNING',
    year: '2004',
    plateLabel: 'ARCHIVE PLATE 01 · UNASSIGNED PHOTOGRAPH',
    subtitle: '27 December 2004',
    caption: 'The opening page of an original story — written quietly on a winter day in December.',
    note: 'Reserved for a childhood photograph from the family archive. No substitute image used.',
    imageKind: 'archival-blank',
  },
  {
    number: '02',
    title: 'LITTLE MOMENTS',
    year: '2010',
    plateLabel: 'ARCHIVE PLATE 02 · UNASSIGNED PHOTOGRAPH',
    subtitle: 'Early Years',
    caption: 'The small, unhurried seasons that shape a laugh, a gaze, and a sense of wonder.',
    note: 'Left intentionally open for real family prints — memories are meant to be real, never invented.',
    imageKind: 'archival-blank',
  },
  {
    number: '03',
    title: 'DISCOVERING THE WORLD',
    year: '2015',
    plateLabel: 'ARCHIVE PLATE 03 · UNASSIGNED PHOTOGRAPH',
    subtitle: 'Curiosity Takes Shape',
    caption: 'First questions, bigger horizons, and the quiet realization that the world is far wider than one room.',
    note: 'An archival frame held respectfully for an authentic photograph from this chapter.',
    imageKind: 'archival-blank',
  },
  {
    number: '04',
    title: 'A DIFFERENT PERSPECTIVE',
    year: '2020',
    plateLabel: 'EDITORIAL STUDY · ATMOSPHERIC PLATE',
    subtitle: 'Seeing Beyond the Surface',
    caption: 'A quiet study in light, rain, and reflection — representing a mind that pauses to notice what others walk past.',
    note: 'Illustrative editorial photograph used for visual atmosphere, not a dated personal photo.',
    image: '/images/photo-street.jpg',
    imageAlt: 'Atmospheric rain-lit cobblestone street with warm lantern reflections',
    imageKind: 'editorial',
  },
  {
    number: '05',
    title: 'FINDING HIS OWN WAY',
    year: '2024',
    plateLabel: 'EDITORIAL STUDY · CINEMA PLATE',
    subtitle: 'Perspective & Craft',
    caption: 'Every individual builds his own lens — choosing what deserves attention, passion, and quiet dedication.',
    note: 'Original studio study symbolizing perspective, cinema, and creative independence.',
    image: '/images/photo-portrait.jpg',
    imageAlt: 'Vintage cinema camera under a single warm studio beam against dark background',
    imageKind: 'editorial',
  },
  {
    number: '06',
    title: 'THE ORIGINAL EDITION',
    year: '2026',
    plateLabel: 'PERSONAL ARCHIVE · SUPPLIED PHOTOGRAPH',
    subtitle: '27 December 2026',
    caption: 'Twenty-two years in the making. Captured together in an authentic, unedited moment.',
    note: 'Real supplied photograph preserved intact without facial alteration or cropping.',
    image: '/photos/global-background.jpg',
    imageAlt: 'Personal outdoor photograph of both siblings together among sunlit trees',
    imageKind: 'personal',
  },
];

export const GAMING_EXHIBITS: GamingExhibit[] = [
  {
    id: 'sanctuary',
    index: '01',
    title: 'THE EVENING SANCTUARY',
    reference: 'PlayStation 5 · Console Craft',
    mood: 'Architectural Stillness',
    description:
      'Not loud screens or flashing rooms — a calm place where cinema, interactive storytelling, and late-evening focus quietly meet.',
    customScene: 'sanctuary',
    alt: 'Minimalist architectural gaming sanctuary illustration with sculptural console silhouette and warm cove lighting',
  },
  {
    id: 'open-world',
    index: '02',
    title: 'AFTER RAIN, OPEN ROADS',
    reference: 'Open-World Storytelling · GTA',
    mood: 'Nocturnal Freedom',
    description:
      'Rain-slicked avenues, glowing skylines, and the freedom of choosing your own direction without a script telling you where to turn.',
    image: '/images/world-gta.jpg',
    alt: 'Original cinematic illustration of a rain-wet modern city boulevard at night',
  },
  {
    id: 'mythology',
    index: '03',
    title: 'STONE, SNOW & MYTH',
    reference: 'Mythological Worlds · God of War',
    mood: 'Monumental Scale',
    description:
      'Ancient carved monoliths rising through mist — stories built around weight, endurance, discipline, and the quiet bond between generations.',
    image: '/images/world-gow.jpg',
    alt: 'Original cinematic illustration of misty northern stone ruins and ancient mountain temple',
  },
  {
    id: 'horizon-city',
    index: '04',
    title: 'ABOVE THE SKYLINE',
    reference: 'Urban Wonder · Spider-Man',
    mood: 'Golden Hour Elevation',
    description:
      'Seeing a city from its highest ledge — lightness, motion, responsibility, and the warmth of sunset turning concrete into gold.',
    image: '/images/world-spiderman.jpg',
    alt: 'Original cinematic illustration of a sweeping city skyline illuminated by golden sunset light',
  },
  {
    id: 'cosmic',
    index: '05',
    title: 'INFINITE UNIVERSES',
    reference: 'Heroic Mythology · Marvel',
    mood: 'Expansive Imagination',
    description:
      'Worlds that refuse to stay small — reminding us that imagination is strongest when it dares to think beyond the edge of the map.',
    image: '/images/world-marvel.jpg',
    alt: 'Original cinematic artwork of a luminous gold and deep wine cosmic nebula',
  },
];

export const TECH_FEATURES: TechFeature[] = [
  {
    id: 'iqoo',
    index: 'I',
    category: 'Mobile Performance',
    title: 'Precision in the Palm',
    reference: 'iQOO Flagship Philosophy',
    summary: 'Raw responsiveness engineered inside a calm, sculptural frame.',
    detail: 'High-refresh clarity, thermal discipline, and hardware built for those who notice milliseconds.',
    image: '/images/tech-iqoo.jpg',
    alt: 'Studio macro artwork of a sleek matte titanium flagship smartphone',
  },
  {
    id: 'xiaomi',
    index: 'II',
    category: 'Optics & Craft',
    title: 'Glass, Light & Detail',
    reference: 'Xiaomi Imaging Craft',
    summary: 'Where understated industrial design meets thoughtful optical engineering.',
    detail: 'Circular camera architecture framed like a classic rangefinder lens on carved stone.',
    image: '/images/tech-xiaomi.jpg',
    alt: 'Studio photograph of a camera-centric matte black smartphone resting on dark slate',
  },
  {
    id: 'nvidia',
    index: 'III',
    category: 'Compute Architecture',
    title: 'Engines of Possibility',
    reference: 'NVIDIA · Jensen Huang',
    summary: 'From silent silicon traces to worlds rendered in real time.',
    detail: 'Admiration for relentless ambition, parallel compute, and turning physics and light into interactive art.',
    image: '/images/tech-nvidia.jpg',
    alt: 'Macro editorial artwork of a high-performance processor board and precision circuit pathways',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'personal-evening',
    frame: 'FRAME 01A',
    title: 'Evening Together',
    sourceType: 'Personal Archive',
    aspect: 'square',
    image: '/photos/shared-memory.jpg',
    alt: 'Evening portrait of brother in a deep wine shirt and sister in a red and gold saree',
    caption: 'Warm light, honest smiles, and an unposed sense of belonging.',
    note: 'Original supplied photograph · Identities preserved untouched.',
  },
  {
    id: 'personal-grove',
    frame: 'FRAME 02A',
    title: 'Beneath Quiet Trees',
    sourceType: 'Personal Archive',
    aspect: 'wide',
    image: '/photos/global-background.jpg',
    alt: 'Outdoor selfie of both siblings together in a warm wooded grove',
    caption: 'Natural daylight and an unhurried afternoon kept exactly as it happened.',
    note: 'Original supplied photograph · Full wide composition preserved.',
  },
  {
    id: 'study-rain',
    frame: 'FRAME 03B',
    title: 'Lanterns After Rain',
    sourceType: 'Editorial Study',
    aspect: 'portrait',
    image: '/images/photo-street.jpg',
    alt: 'Editorial night street study with wet cobblestones and warm hanging lanterns',
    caption: 'Atmosphere, geometry, and the beauty of quiet evenings.',
    note: 'Curated editorial artwork complementing the exhibition.',
  },
  {
    id: 'study-camera',
    frame: 'FRAME 04B',
    title: 'The Quiet Lens',
    sourceType: 'Editorial Study',
    aspect: 'portrait',
    image: '/images/photo-portrait.jpg',
    alt: 'Studio still life of a vintage matte black film camera under soft gold beam',
    caption: 'Framing moments before they pass.',
    note: 'Curated editorial artwork complementing the exhibition.',
  },
];

export const HUMAN_PILLARS = [
  {
    index: '01',
    label: 'Personal Growth',
    note: 'Evolving quietly at your own pace — never rushing to match someone else’s clock.',
  },
  {
    index: '02',
    label: 'Relationships',
    note: 'Choosing depth over noise, and understanding over assumption.',
  },
  {
    index: '03',
    label: 'Friendship',
    note: 'Valuing the rare people who stay steady when seasons change.',
  },
  {
    index: '04',
    label: 'Family',
    note: 'The quiet anchor that remains long after every trend fades.',
  },
  {
    index: '05',
    label: 'Courage',
    note: 'Stepping forward honestly even when the road ahead isn’t fully mapped.',
  },
  {
    index: '06',
    label: 'Learning',
    note: 'Staying curious enough to keep discovering something new every year.',
  },
  {
    index: '07',
    label: 'Failure & Recovery',
    note: 'Knowing a setback is only a chapter — never the title of the book.',
  },
  {
    index: '08',
    label: 'Dreams & Ambitions',
    note: 'Building a future that actually feels like yours, one real step at a time.',
  },
];

export const BIRTHDAY_WISHES: WishNote[] = [
  {
    id: 1,
    numeral: 'I',
    title: 'Clarity',
    message:
      'May your 22nd year bring clarity in the moments that feel uncertain, and calm confidence in every decision you make.',
  },
  {
    id: 2,
    numeral: 'II',
    title: 'Discovery',
    message:
      'May you keep discovering new worlds, ideas, places, and pieces of yourself that surprise even you.',
  },
  {
    id: 3,
    numeral: 'III',
    title: 'Resilience',
    message:
      'Whenever something does not go as planned, may you always find the strength to pause, breathe, and rise steadier than before.',
  },
  {
    id: 4,
    numeral: 'IV',
    title: 'Real People',
    message:
      'May you be surrounded by honest friendships, grounded love, and relationships where you never have to pretend.',
  },
  {
    id: 5,
    numeral: 'V',
    title: 'Joy in Small Things',
    message:
      'Between big milestones and ambitions, may there always be laughter, quiet evenings, great drives, and genuine peace.',
  },
  {
    id: 6,
    numeral: 'VI',
    title: 'Your Own Story',
    message:
      'May every dream you carry find its moment — and may you always stay true to the original person you are.',
  },
];
