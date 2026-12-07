import additions from './nearby-photo-sources.json';

const entries = [
  ['campbell-street-market', 'Campbell_Street_Market.jpg', 'LEE 003', 'by/4.0'],
  ['khoo-kongsi', 'Khoo_Kongsi_(I).jpg', 'Supanut Arunoprayote', 'by/4.0'],
  ['pinang-peranakan-mansion', 'Pinang_Peranakan_Mansion_(I).jpg', 'Supanut Arunoprayote', 'by/4.0'],
  ['sri-maha-mariamman-temple', 'Kuil_Sri_Maha_Mariamman,_Pulau_Pinang.jpg', 'Visnu92', 'by-sa/4.0'],
  ['kapitan-keling-mosque', 'Kapitan_Keling_Mosque.jpg', 'Mohammed Al-Naser', 'by/2.0'],
  ['fort-cornwallis', 'Fort_Cornwallis,_Penang_2023_01.jpg', 'Pangalau', 'by-sa/4.0'],
  ['penang-city-hall', 'Penang_City_Hall_(I).jpg', 'Supanut Arunoprayote', 'by/4.0'],
];

const originalPhotos = Object.fromEntries(entries.map(([slug, file, author, license]) => [slug, {
  src: `/nearby-photos/${slug}.jpg`,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
  author,
  provider: 'Wikimedia Commons',
  license: `https://creativecommons.org/licenses/${license}/`,
  label: `CC ${license.replace('/', ' ').toUpperCase()}`,
}]));

interface NearbyPhoto {
  src: string;
  source: string;
  author: string;
  provider?: string;
  license: string;
  label: string;
  width?: number;
  height?: number;
}

export const nearbyPhotos: Partial<Record<string, NearbyPhoto>> = { ...originalPhotos, ...additions };
