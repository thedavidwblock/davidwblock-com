import importedPhotosData from './importedPhotos.json';

export type PhotoCategory =
  | 'Live Music'
  | 'Sports & Combat'
  | 'Stage & Performance'
  | 'Editorial & Portraits';

export interface PhotoItem {
  id: string;
  title: string;
  subtitle: string;
  category: PhotoCategory;
  src: string;
  featured?: boolean;
}

export const PHOTO_CATEGORIES: PhotoCategory[] = [
  'Live Music',
  'Sports & Combat',
  'Stage & Performance',
  'Editorial & Portraits',
];

const CURATED_PHOTOS: PhotoItem[] = [
  // Live Music
  {
    id: 'photo-28',
    title: 'Willie Nelson',
    subtitle: 'Live in Concert · Trigger & Spotlight',
    category: 'Live Music',
    src: '/media/photo/photo-28-Y4i8xjbn8YG8Ro74DKTlzOcJFq0.jpg',
    featured: true,
  },
  {
    id: 'photo-44',
    title: 'Stone Temple Pilots',
    subtitle: 'Chester Bennington · Live Stage',
    category: 'Live Music',
    src: '/media/photo/photo-44-ByqXkVANFQhCLB0VenMJ37O41Ro.jpg',
    featured: true,
  },
  {
    id: 'photo-40',
    title: 'Slash feat. Myles Kennedy',
    subtitle: 'Live Arena Performance',
    category: 'Live Music',
    src: '/media/photo/photo-40-JTVXNqYX6pGXaoXotX3d9WJmdSI.jpg',
    featured: true,
  },
  {
    id: 'photo-13',
    title: 'Aerosmith — Steven Tyler I',
    subtitle: 'Arena Tour Coverage',
    category: 'Live Music',
    src: '/media/photo/photo-13-5dagn34TuDbMDuRAITwA1QWP9g.png',
    featured: true,
  },
  {
    id: 'photo-25',
    title: 'Coheed and Cambria',
    subtitle: 'Claudio Sanchez · Live Lighting',
    category: 'Live Music',
    src: '/media/photo/photo-25-lKswBMUpgcjd4BkQ7CdY9KSacHY.jpg',
    featured: true,
  },
  {
    id: 'photo-06',
    title: 'Peter Murphy',
    subtitle: 'Monochrome Stage Portrait',
    category: 'Live Music',
    src: '/media/photo/photo-06-fJm3g9jo2QhIYAr2zpWVj5Q6o.png',
    featured: true,
  },
  {
    id: 'photo-24',
    title: 'Ice Cube',
    subtitle: 'Live Performance',
    category: 'Live Music',
    src: '/media/photo/photo-24-7Vg1TN65UUDiG0WMnhSqmjLxQY.jpg',
    featured: true,
  },
  {
    id: 'photo-39',
    title: 'Britney Spears',
    subtitle: 'Arena Tour Production',
    category: 'Live Music',
    src: '/media/photo/photo-39-yFUamzAIBeM0LsTrLEqafbDOFc.jpg',
    featured: true,
  },
  {
    id: 'photo-04',
    title: 'Chevelle',
    subtitle: 'Live Tour Coverage',
    category: 'Live Music',
    src: '/media/photo/photo-04-x6UqzSq30RL7HqIVpwId3HtCgXg.jpg',
  },
  {
    id: 'photo-37',
    title: 'Young the Giant',
    subtitle: 'Live in Concert',
    category: 'Live Music',
    src: '/media/photo/photo-37-y3dQpi9lktXWLICQvlTsjyfnQ10.png',
  },
  {
    id: 'photo-05',
    title: 'Papa Roach',
    subtitle: 'Jacoby Shaddix · Pit Perspective',
    category: 'Live Music',
    src: '/media/photo/photo-05-Yog0Vul3TwaLzW2gI3PGNZcAnUw.png',
  },
  {
    id: 'photo-09',
    title: 'Sick Puppies',
    subtitle: '88MilesWest · Wide Stage Angle',
    category: 'Live Music',
    src: '/media/photo/photo-09-XtNWI9a6Vi1xk4Rd0qcpfYtZ28.png',
  },
  {
    id: 'photo-14',
    title: 'Metric',
    subtitle: 'Emily Haines · Red LED Wall',
    category: 'Live Music',
    src: '/media/photo/photo-14-OF4zr5CqFMTjTeejhictvrpwtPc.png',
  },
  {
    id: 'photo-29',
    title: 'Aerosmith — Steven Tyler II',
    subtitle: 'Close-Up Stage Intensity',
    category: 'Live Music',
    src: '/media/photo/photo-29-7AQIaD9ILOcxmpCCyKwzlzLFrtg.png',
  },
  {
    id: 'photo-45',
    title: 'My Chemical Romance',
    subtitle: 'Frank Iero · Live Stage',
    category: 'Live Music',
    src: '/media/photo/photo-45-XbsfUkSLJrQShY6GuINUP9D4YOE.png',
  },
  {
    id: 'photo-10',
    title: 'Puddle of Mudd',
    subtitle: 'Mid-Air Stage Jump',
    category: 'Live Music',
    src: '/media/photo/photo-10-BqG58RvtnsPvHPiwn13Xzb34sOc.png',
  },
  {
    id: 'photo-11',
    title: 'Five Finger Death Punch',
    subtitle: 'Ivan Moody · Live',
    category: 'Live Music',
    src: '/media/photo/photo-11-uJMrzN9U1mIQ5pnu6KAAJnNSng.png',
  },
  {
    id: 'photo-18',
    title: 'In This Moment',
    subtitle: 'Maria Brink · Atmospheric Stage',
    category: 'Live Music',
    src: '/media/photo/photo-18-9ynzIHwx6CHC5MkmhivieGCt0.png',
  },
  {
    id: 'photo-23',
    title: 'Steel Panther',
    subtitle: 'Full-Stage Rock Show',
    category: 'Live Music',
    src: '/media/photo/photo-23-fe4dvwOnNCEXFJjabwBXIXu60.jpg',
  },
  {
    id: 'photo-38',
    title: "Jane's Addiction",
    subtitle: 'Live Theatrical Stage',
    category: 'Live Music',
    src: '/media/photo/photo-38-NxvJ5IiSAEiKV6twgrBpqbS1M.jpg',
  },
  {
    id: 'photo-50',
    title: 'Justin Bieber',
    subtitle: 'Arena Tour Spotlight',
    category: 'Live Music',
    src: '/media/photo/photo-50-iGwNQVtorpilM97zdFZe0OBHU.png',
  },
  {
    id: 'photo-12',
    title: 'The Crystal Method',
    subtitle: 'Electronic Live Set',
    category: 'Live Music',
    src: '/media/photo/photo-12-6vUYioGsZywmv3LsczZnIFwN7SU.png',
  },
  {
    id: 'photo-27',
    title: 'Lords of Acid',
    subtitle: 'Live Stage Color Wash',
    category: 'Live Music',
    src: '/media/photo/photo-27-Gp0ENIE2mytDm280lxN2102Cg.png',
  },
  {
    id: 'photo-43',
    title: 'Kottonmouth Kings',
    subtitle: 'Megaphone & Crowd Silhouette · Live Stage',
    category: 'Live Music',
    src: '/media/photo/photo-43-AvBiymysmUA3jH2E2A8RVfG3BQ.png',
  },
  {
    id: 'photo-07',
    title: '(hed) p.e. — Live Vocal',
    subtitle: 'Close-Range Pit Shot',
    category: 'Live Music',
    src: '/media/photo/photo-07-HppHCO9EZFJa5y0izSoj73seQ.png',
  },
  {
    id: 'photo-22',
    title: 'Live Stage — 88MilesWest',
    subtitle: 'Touring Club Performance',
    category: 'Live Music',
    src: '/media/photo/photo-22-cgTYpQbS7k6OHGLPCArVQ7mJPrA.png',
  },

  // Sports & Combat
  {
    id: 'photo-41',
    title: 'Championship Boxing',
    subtitle: 'Corner Exchange · Through the Ropes',
    category: 'Sports & Combat',
    src: '/media/photo/photo-41-7G4U2S6Fh05UBZTfBsztYC0Ka9c.jpg',
    featured: true,
  },
  {
    id: 'photo-21',
    title: 'Ascend Combat Madness II',
    subtitle: 'Post-Stoppage Victory Roar',
    category: 'Sports & Combat',
    src: '/media/photo/photo-21-VC0MXHxTgY46BCmxHC7OnpGeZ8I.jpg',
    featured: true,
  },
  {
    id: 'photo-08',
    title: 'NFL · Texans vs. Cowboys',
    subtitle: 'Sideline Action · Reliant Stadium',
    category: 'Sports & Combat',
    src: '/media/photo/photo-08-kOJJDJg8uRApfpdX0D1WAItMYaI.jpg',
    featured: true,
  },
  {
    id: 'photo-20',
    title: 'Seasons Beatings IV',
    subtitle: 'Cage Striking Exchange',
    category: 'Sports & Combat',
    src: '/media/photo/photo-20-lfso4HZUQSXEwPoHTEMgVAfYkE.jpg',
  },
  {
    id: 'photo-26',
    title: 'Texas Pride MMA',
    subtitle: 'Red Mat Submission Attempt',
    category: 'Sports & Combat',
    src: '/media/photo/photo-26-VWOcKnxH8QFfMD8ofYDyUEf5Yo.jpg',
  },
  {
    id: 'photo-36',
    title: 'G1: Sovereign Valor MMA',
    subtitle: 'After the Bell · Ringside Drama',
    category: 'Sports & Combat',
    src: '/media/photo/photo-36-7Y3FiRnjK7HeF3pY9bQ0V6HAoiU.jpg',
  },

  // Stage & Performance
  {
    id: 'photo-34',
    title: 'Dita Von Teese — Martini Glass',
    subtitle: 'Signature Burlesque Production',
    category: 'Stage & Performance',
    src: '/media/photo/photo-34-abM6UNoLQlXiHM8wUihdmLXKJhk.png',
    featured: true,
  },
  {
    id: 'photo-48',
    title: 'Red Aerial Silk',
    subtitle: 'AEE 2013 · Las Vegas Stage',
    category: 'Stage & Performance',
    src: '/media/photo/photo-48-kRNKmt39mYOPxoJQtJhVkVeAgAc.png',
    featured: true,
  },
  {
    id: 'photo-49',
    title: 'Dita Von Teese — Rhinestone Cowgirl',
    subtitle: 'Stage Portrait in Magenta Light',
    category: 'Stage & Performance',
    src: '/media/photo/photo-49-URvV40mfFL4qJ36udJOdrCEas.png',
  },
  {
    id: 'photo-33',
    title: 'Stage Ensemble in Monochrome',
    subtitle: 'AEE 2015 · Live Performance',
    category: 'Stage & Performance',
    src: '/media/photo/photo-33-Ujb3zvzs005ve3LcjcpAmq1U8.png',
  },
  {
    id: 'photo-17',
    title: 'Emerald Feather Fan',
    subtitle: 'Classic Burlesque Stage',
    category: 'Stage & Performance',
    src: '/media/photo/photo-17-tJj4g0KJHoIxaZynPJQkTx42fH4.png',
  },

  // Editorial & Portraits
  {
    id: 'photo-42',
    title: 'Rocklahoma 2013',
    subtitle: 'Next Generation · Festival Crowd',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-42-y2sZ1KiH9fHVhX3rdaPd7x6Wywg.png',
    featured: true,
  },
  {
    id: 'photo-30',
    title: 'Billy Bob Thornton',
    subtitle: 'High-Contrast Monochrome Stage Portrait',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-30-t2gK7BDaNsmsB8g1JcQJMpivqlQ.png',
    featured: true,
  },
  {
    id: 'photo-00',
    title: 'Mickey Avalon & Simon Rex',
    subtitle: 'Backstage Editorial Portrait',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-00-mickey-avalon-simon-rex.png',
    featured: true,
  },
  {
    id: 'photo-15',
    title: 'Dave Navarro',
    subtitle: 'Red Carpet · Las Vegas',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-15-43NK0EtrOzlIwVdcxGOVqQFmVk8.png',
  },
  {
    id: 'photo-32',
    title: 'Neon Lounge Portrait',
    subtitle: '88MilesWest Nightlife Editorial',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-32-zDHwc3c1Zg6HN2SQMkaALbNz460.png',
  },
  {
    id: 'photo-35',
    title: 'Andy Dick',
    subtitle: 'Las Vegas Expo Candid',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-35-6iTSGYMzlsMVKTynwxZ3ATR8No.png',
  },
  {
    id: 'photo-19',
    title: 'Backstage Portrait',
    subtitle: 'Shallow Depth Stage Candid',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-19-HTZw4IpIEOaQKynjMpLnhQnReA.png',
  },
  {
    id: 'photo-16',
    title: 'Red Carpet Arrival — 2015',
    subtitle: 'Las Vegas Press Line',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-16-TPUeJ5NDWfYJhSbS7Kprbc9C9q0.png',
  },
  {
    id: 'photo-47',
    title: 'Red Carpet Portrait — 2011',
    subtitle: 'Las Vegas Press Coverage',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-47-NeWhzv92lE6ntywkesJozYFUAqw.png',
  },
  {
    id: 'photo-31',
    title: 'Press Row Candid — 2016',
    subtitle: '88MilesWest · Las Vegas',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-31-z1Kg7FowhR6EL7erSLoHa8Q89I.png',
  },
  {
    id: 'photo-46',
    title: 'Red Carpet Group — 2013',
    subtitle: 'Las Vegas Press Coverage',
    category: 'Editorial & Portraits',
    src: '/media/photo/photo-46-u78NYgfNCrd0rcrVQAaIatYwdFw.png',
  },
];

export const PHOTOS: PhotoItem[] = [
  ...CURATED_PHOTOS,
  ...(importedPhotosData as PhotoItem[]),
];
