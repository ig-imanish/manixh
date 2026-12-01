interface DecorationImage {
  filename: string;
  name: string;
  description: string;
  dayIndex: number;
}

// Array of decoration images for each day of the week
const decorationImages: DecorationImage[] = [
  {
    filename: '/images/decorations/soul_leaving_body.png',
    name: 'Soul Leaving Body',
    description: 'Sunday vibes - existential crisis mode',
    dayIndex: 0, // Sunday
  },
  {
    filename: '/images/decorations/cyber_katana.png',
    name: 'Cyber Katana',
    description: 'Monday motivation - ready to slice through code',
    dayIndex: 1, // Monday
  },
  {
    filename: '/images/decorations/candlelight_dark.png',
    name: 'Candlelight Dark',
    description: 'Tuesday focus - burning the midnight oil',
    dayIndex: 2, // Tuesday
  },
  {
    filename: '/images/decorations/cyber_katana.png',
    name: 'Cyber Katana',
    description: 'Wednesday weirdness - reality.exe has stopped working',
    dayIndex: 3, // Wednesday
  },
  {
    filename: '/images/decorations/candlelight_dark.png',
    name: 'Candlelight Dark',
    description: 'Thursday thinking - deep debugging mode',
    dayIndex: 4, // Thursday
  },
  {
    filename: '/images/decorations/shy.png',
    name: 'Shy',
    description: 'Friday flow - in the zone',
    dayIndex: 5, // Friday
  },
  {
    filename: '/images/decorations/blossomburst.png',
    name: 'Blossom Burst',
    description: 'Saturday style - weekend vibes activated',
    dayIndex: 6, // Saturday
  },
];

export const getTodaysDecoration = (): DecorationImage => {
  const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
  return decorationImages[today];
};

export const getDecorationFilename = (): string => {
  // Check for environment variable override first
  const envImage = import.meta.env.VITE_DECORATION_IMAGE;
  if (envImage && typeof envImage === 'string' && envImage.trim() !== '') {
    return envImage;
  }

  // Fall back to today's decoration
  return getTodaysDecoration().filename;
};

export const getDecorationByFilename = (filename: string): DecorationImage => {
  const found = decorationImages.find((img) => img.filename === filename);
  return found || getTodaysDecoration();
};
