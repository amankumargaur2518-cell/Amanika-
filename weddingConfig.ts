export type LookbookKey = 'haldi' | 'sangeet' | 'wedding' | 'gala';

export interface StoryChapter {
  index: string;
  headline: string;
  caption: string;
  imagePath: string;
}

export interface TimelineEvent {
  id: string;
  dayIndex: number;
  dayLabel: string;
  timeShort: string;
  title: string;
  tagline: string;
  description: string;
  dressLabel: string;
  lookbookKey: LookbookKey | null;
  dots: string[];
}

export interface LookbookEvent {
  key: LookbookKey;
  tabLabel: string;
  title: string;
  dateTime: string;
  dressCode: string;
  note: string;
  forHer: string;
  forHim: string;
  boards: { src: string; label: string }[];
  swatches: { name: string; hex: string }[];
}

export const weddingConfig = {
  couple: {
    groom: 'Dr. Aman Gaur',
    groomParents: 'Son of Dr. Dinesh Kumar Gaur & Dr. Shobha',
    groomFamily: 'The Gaur Family',
    bride: 'Dr. Malvika Kishore',
    brideParents: 'Daughter of Sh. Kamal Kishore & Smt. Vinita Kishore',
    brideFamily: 'The Kishore Family',
    hashtag: '#Amanika',
    monogram: 'A ♥ M',
    weddingDateISO: '2027-01-17T11:00:00+05:30',
    dateHeadline: '17 – 18 JANUARY 2027 · JIM CORBETT',
    checkoutNote: 'Tuesday, January 19, 2027 by 1:00 PM',
  },
  venue: {
    name: 'Corbett The Grand',
    address: 'Village Santoshpur Choi, Near Hanuman Dham, Ramnagar, Uttarakhand 263140',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Corbett+The+Grand,+Village+Santoshpur+Choi,+Near+Hanuman+Dham,+Ramnagar,+Uttarakhand+263140',
  },
  assets: {
    miniatureIntroVideo: '/assets/miniature-intro.mp4',
    musicTrack: '/assets/wedding-theme.mp3',
    venuePhoto: '/assets/venue.jpg',
    storyPhotos: [
      '/assets/story-1.jpg',
      '/assets/story-2.jpg',
      '/assets/story-3.jpg',
      '/assets/story-4.jpg',
      '/assets/story-5.jpg',
      '/assets/story-6.jpg',
    ],
    moodBoards: {
      haldiDress: '/assets/board-haldi-dress.jpg',
      haldiDecor: '/assets/board-haldi-decor.jpg',
      sangeetDress: '/assets/board-sangeet-dress.jpg',
      sangeetDecor: '/assets/board-sangeet-decor.jpg',
      weddingDress: '/assets/board-wedding-dress.jpg',
      weddingDecor: '/assets/board-wedding-decor.jpg',
      galaDress: '/assets/board-gala-dress.jpg',
      galaDecor: '/assets/board-gala-decor.jpg',
    },
  },
  concierge: {
    gaurFamilyWhatsApp: '919306778776',
    gaurFamilyPhone: '+91 93067 78776',
    kishoreFamilyPhone: '', // Add the Kishore family contact before launch
  },
  backend: {
    mode: 'localStorage' as 'supabase' | 'googleAppsScript' | 'localStorage',
    supabaseUrl: '',
    supabaseAnonKey: '',
    googleAppsScriptWebhookUrl: '',
  },
  story: [
    {
      index: '01 — MEET THE GROOM',
      headline: 'This is Aman.',
      caption: 'Dr. Aman Gaur — a dedicated pathologist with a calm mind, a sharp eye, and a heart rooted in family.',
      imagePath: '/assets/story-1.jpg',
    },
    {
      index: '02 — MEET THE BRIDE',
      headline: 'This is Malvika.',
      caption: 'Dr. Malvika Kishore — a compassionate doctor whose warmth, grace, and smile light up every room.',
      imagePath: '/assets/story-2.jpg',
    },
    {
      index: '03 — TWO FAMILIES UNITE',
      headline: 'Where Families Become One.',
      caption: 'When the Gaur and Kishore families met, what began as a traditional introduction felt effortlessly meant to be.',
      imagePath: '/assets/story-3.jpg',
    },
    {
      index: '04 — THE ROKA',
      headline: 'February 1, 2026 · Karnal.',
      caption: 'At Heritage Lawns, blessings were shared and a beautiful promise was sealed.',
      imagePath: '/assets/story-4.jpg',
    },
    {
      index: '05 — THE RING CEREMONY',
      headline: 'November 28, 2026 · Delhi.',
      caption: 'At Mezbaan Banquet, rings were exchanged amidst laughter, music, and loved ones.',
      imagePath: '/assets/story-5.jpg',
    },
    {
      index: '06 — THE GRAND CELEBRATION',
      headline: 'And now, the wedding begins.',
      caption: 'Two unforgettable days in the lap of Jim Corbett to celebrate #Amanika.',
      imagePath: '/assets/story-6.jpg',
    },
  ] as StoryChapter[],
  timeline: [
    {
      id: 'haldi',
      dayIndex: 0,
      dayLabel: 'Sunday, January 17, 2027',
      timeShort: '11:00 AM',
      title: 'Haldi — Pool Side',
      tagline: 'Same sun, Bigger dreams, Brighter colours · Haldi Vibes Only',
      description:
        'Poolside marigold & bougainvillea canopies, floating pink & marigold pool arrangements, brass urlis, rattan lamps, and vibrant dhol + dholki energy.',
      dressLabel: 'Pink & Orange',
      lookbookKey: 'haldi',
      dots: ['#E81E6E', '#EF5B5B', '#F77F1E', '#F9B934'],
    },
    {
      id: 'sangeet',
      dayIndex: 0,
      dayLabel: 'Sunday, January 17, 2027',
      timeShort: '7:00 PM',
      title: 'Evening Cocktail & Sangeet',
      tagline: "Bollywood Night Under the Stars · Let's sparkle together!",
      description:
        'Celestial starlight entrance tunnel, glowing hanging moons, mirrored disco-ball ceiling, midnight-blue starry dance floor, and silver & candlelit moonlit details.',
      dressLabel: 'Bling, Shimmer, Blitz',
      lookbookKey: 'sangeet',
      dots: ['#D4AF37', '#0F1B3D', '#C5CBD3', '#B1124B'],
    },
    {
      id: 'baraat',
      dayIndex: 1,
      dayLabel: 'Monday, January 18, 2027',
      timeShort: '10:00 AM',
      title: 'Ghudchadi & Baraat',
      tagline: 'Royal procession & celebratory dhol beats',
      description: 'Royal procession, celebratory dhol beats, and the grand welcome of the groom.',
      dressLabel: 'Pastels Only',
      lookbookKey: 'wedding',
      dots: ['#F4B6C2', '#CFAFD6', '#B8C7B4', '#F4E6D4'],
    },
    {
      id: 'pheras',
      dayIndex: 1,
      dayLabel: 'Monday, January 18, 2027',
      timeShort: '4:00 PM',
      title: 'The Day Wedding (Pheras)',
      tagline: 'Soft · Royal · Timeless — A beautiful beginning to our forever',
      description:
        'Sunlit pastel floral mandap with hanging brass bells, blush drapes & canopies, floral walkways, rattan & cushion lounges, and gold lanterns.',
      dressLabel: 'Pastels Only',
      lookbookKey: 'wedding',
      dots: ['#F4B6C2', '#CFAFD6', '#B8C7B4', '#BFD0E6'],
    },
    {
      id: 'gala',
      dayIndex: 1,
      dayLabel: 'Monday, January 18, 2027',
      timeShort: '7:00 PM',
      title: 'Gala Reception Dinner',
      tagline: 'Royal · Elegant · Intimate',
      description:
        'Deep crimson velvet drapes, crystal chandeliers, candlelit brass-lantern entrance, velvet lounge zones, and opulent royal dining.',
      dressLabel: 'Dark Royal Suits & Sarees',
      lookbookKey: 'gala',
      dots: ['#0D0D0F', '#5C0E18', '#0B3B24', '#0E1A36'],
    },
    {
      id: 'vidai',
      dayIndex: 2,
      dayLabel: 'Tuesday, January 19, 2027',
      timeShort: '12:00 PM',
      title: 'Vidai & Farewell',
      tagline: '12:00 PM to 1:00 PM · Heartfelt blessings & warm goodbyes',
      description: 'Heartfelt blessings, warm goodbyes, and guest checkout by 1:00 PM.',
      dressLabel: 'Travel Grace',
      lookbookKey: null,
      dots: ['#F4E6D4', '#C59B5F'],
    },
  ] as TimelineEvent[],
  lookbooks: {
    haldi: {
      key: 'haldi',
      tabLabel: 'Haldi · Pink & Orange',
      title: 'Haldi — Pool Side',
      dateTime: 'Sun, Jan 17 · 11:00 AM',
      dressCode: 'Pink & Orange',
      note: 'Think bright, festive, and fun!',
      forHer: 'Lehengas & Shararas, Sarees & Co-ords, Indo-Western',
      forHim: 'Pink or Orange Kurtas & Churidars, Bandi Sets, Indo-Western',
      boards: [
        { src: '/assets/board-haldi-dress.jpg', label: 'Haldi Dress Code Board' },
        { src: '/assets/board-haldi-decor.jpg', label: 'Haldi Poolside Decor Mood' },
      ],
      swatches: [
        { name: 'Fuchsia Pink', hex: '#E81E6E' },
        { name: 'Coral', hex: '#EF5B5B' },
        { name: 'Marigold Orange', hex: '#F77F1E' },
        { name: 'Sunburst Gold', hex: '#F9B934' },
        { name: 'Soft Peach', hex: '#FBC490' },
      ],
    },
    sangeet: {
      key: 'sangeet',
      tabLabel: 'Cocktail · Bling & Stars',
      title: 'Evening Cocktail & Sangeet',
      dateTime: 'Sun, Jan 17 · 7:00 PM',
      dressCode: 'Bling, Shimmer, Blitz — in any colour!',
      note: 'Think sequins, sparkle, metallics, shimmer & all things fabulous!',
      forHer: 'Sequins, Shimmer Sarees, Glitter Gowns, Metallic Lehengas & Jumpsuits',
      forHim: 'Sequinned Blazers, Shiny Kurtas, Metallic Shirts & Tailored Trousers',
      boards: [
        { src: '/assets/board-sangeet-dress.jpg', label: 'Cocktail Dress Code Board' },
        { src: '/assets/board-sangeet-decor.jpg', label: 'Bollywood Under The Stars Decor' },
      ],
      swatches: [
        { name: 'Champagne Gold', hex: '#D4AF37' },
        { name: 'Midnight Blue', hex: '#0F1B3D' },
        { name: 'Metallic Silver', hex: '#C5CBD3' },
        { name: 'Ruby Sequin', hex: '#B1124B' },
        { name: 'Jet Black', hex: '#111114' },
      ],
    },
    wedding: {
      key: 'wedding',
      tabLabel: 'Day Wedding · Pastels',
      title: 'The Day Wedding (Pheras)',
      dateTime: 'Mon, Jan 18 · 4:00 PM',
      dressCode: 'Pastels Only',
      note: 'Think soft hues, dreamy shades and elegant vibes!',
      forHer: 'Pastel Lehengas, Sarees, Sharara Sets, Gowns, Indo-Western',
      forHim: 'Pastel Kurtas, Sherwanis, Indo-Western Sets, Light Suits',
      boards: [
        { src: '/assets/board-wedding-dress.jpg', label: 'Day Wedding Dress Code Board' },
        { src: '/assets/board-wedding-decor.jpg', label: 'Pastel Mandap Decor Mood' },
      ],
      swatches: [
        { name: 'Blush Pink', hex: '#F4B6C2' },
        { name: 'Lavender', hex: '#CFAFD6' },
        { name: 'Sage Green', hex: '#B8C7B4' },
        { name: 'Powder Blue', hex: '#BFD0E6' },
        { name: 'Butter Yellow', hex: '#F7DF9C' },
        { name: 'Pastel Peach', hex: '#F7C5A8' },
        { name: 'Ivory', hex: '#F4E6D4' },
      ],
    },
    gala: {
      key: 'gala',
      tabLabel: 'Gala · Dark Royal',
      title: 'Gala Reception Dinner',
      dateTime: 'Mon, Jan 18 · 7:00 PM',
      dressCode: 'Suits for Men, Sarees for Women — in Dark Royal Shades',
      note: 'Dress to impress for an unforgettable evening!',
      forHer: 'Dark Royal Shimmer/Silk Sarees (Black, Burgundy, Emerald, Maroon, Navy)',
      forHim: 'Tuxedos, Velvet Blazers & Tailored Dark Suits',
      boards: [
        { src: '/assets/board-gala-dress.jpg', label: 'Gala Reception Dress Code Board' },
        { src: '/assets/board-gala-decor.jpg', label: 'Royal Candlelit Gala Decor' },
      ],
      swatches: [
        { name: 'Midnight Black', hex: '#0D0D0F' },
        { name: 'Royal Burgundy', hex: '#5C0E18' },
        { name: 'Emerald Green', hex: '#0B3B24' },
        { name: 'Deep Maroon', hex: '#6E101A' },
        { name: 'Navy Blue', hex: '#0E1A36' },
        { name: 'Antique Gold', hex: '#C59B5F' },
      ],
    },
  } as Record<LookbookKey, LookbookEvent>,
};
