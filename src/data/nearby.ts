import raw from './nearby.txt?raw';
import { getLocalizedPath, type Lang } from '@/i18n/ui';

export const tourismMap = 'https://mypenang.gov.my/uploads/downloads/PTM-ENG2026-1.pdf';
export const heritageMap = 'https://www.mypenang.gov.my/uploads/downloads/0_170714_1650275027_gtwhi_map_web_pdf.pdf';

type Kind = 'clan' | 'worship' | 'museum' | 'outside' | 'street';

export const places = raw.trim().split('\n').map((line) => {
  const [slug, names, zh, address, kind, operator, mapName, msText, enText, zhText] = line.split('|');
  const [ms, en = ms] = names.split('~');
  const destination = `${mapName || en}, ${address}, George Town, Penang, Malaysia`;
  return {
    slug, address, destination, kind: kind as Kind, operator,
    name: { ms, en, zh },
    text: { ms: msText, en: enText, zh: zhText },
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(destination),
  };
});

export type NearbyPlace = (typeof places)[number];

export function localizedStreetAddress(place: NearbyPlace, lang: Lang): string {
  const level = { ms: 'Aras 4, ', en: 'Level 4, ', zh: '4 楼，' }[lang];
  return place.address.replace(/^Aras 4, /, level);
}

export function nearbyPath(lang: Lang, slug?: string) {
  return getLocalizedPath(lang, slug ? `/nearby/${slug}/` : '/nearby/');
}

export const nearbyCopy = {
  ms: {
    title: 'Tarikan Berhampiran Jeti Chew', intro: 'Terokai tepi laut George Town, rumah klan, muzium dan tempat ibadat. Mulakan di Jeti Chew dan pilih hentian mengikut jalan yang ingin diterokai.',
    all: 'Lihat semua tarikan berhampiran', info: 'Maklumat lawatan', address: 'Alamat', access: 'Akses dan waktu', tickets: 'Tiket', operator: 'Pengendali',
    transport: 'Cara ke sini', route: 'Laluan jalan kaki', reviews: 'Ulasan pelawat di Google Maps', source: 'Peta pelancongan Pulau Pinang', heritage: 'Peta warisan George Town',
    map: 'Buka peta', directions: 'Laluan dari Jeti Chew', questions: 'Soalan lazim', other: 'Sambung lawatan', tips: 'Panduan dan tempat bergambar',
    walk: 'Mulakan di pintu masuk Jeti Chew di Pengkalan Weld. Gunakan lintasan pejalan kaki dan ikut arahan berjalan kaki ke alamat di bawah.',
    entry: 'Bagaimana cara masuk?', time: 'Bilakah saya boleh datang?', photo: 'Di mana saya boleh mengambil gambar?', add: 'Apakah hentian seterusnya?', from: 'Bagaimana berjalan dari Jeti Chew?',
    publicTime: 'Datang pada waktu siang untuk melihat dari ruang awam.', publicFee: 'Percuma untuk melihat dari ruang awam.',
    museumTime: 'Semak waktu operasi, waktu masuk terakhir dan cuti sebelum bertolak.', museumFee: 'Semak harga tiket, pakej dan tempahan terus dengan tempat lawatan.',
    worshipTime: 'Ikut waktu lawatan di pintu masuk dan beri keutamaan kepada upacara ibadat.', worshipFee: 'Ikut peraturan masuk dan sumbangan yang tertera di pintu.',
    publicPhoto: 'Pilih sudut di kaki lima. Pastikan laluan terbuka kepada pejalan kaki.',
    museumPhoto: 'Semak peraturan fotografi sebelum mengambil gambar pameran. Untuk fasad, gunakan kaki lima.',
    worshipPhoto: 'Ambil gambar fasad dari ruang awam. Minta izin sebelum mengambil gambar di dalam ruang ibadat.',
  },
  en: {
    title: 'Attractions Near Chew Jetty', intro: 'Explore George Town’s waterfront, clan houses, museums and places of worship. Start at Chew Jetty and pick stops along the streets you want to explore.',
    all: 'See all nearby attractions', info: 'Visitor information', address: 'Address', access: 'Access and hours', tickets: 'Tickets', operator: 'Operator',
    transport: 'Getting here', route: 'Walking route', reviews: 'Visitor reviews on Google Maps', source: 'Penang tourism map', heritage: 'George Town heritage map',
    map: 'Open map', directions: 'Directions from Chew Jetty', questions: 'Frequently asked questions', other: 'Continue exploring', tips: 'Visiting and photography tips',
    walk: 'Start at the Chew Jetty entrance on Weld Quay. Use pedestrian crossings and follow the walking directions to the address below.',
    entry: 'How does entry work?', time: 'When can I visit?', photo: 'Where can I take photos?', add: 'Where can I go next?', from: 'How do I walk here from Chew Jetty?',
    publicTime: 'Visit during daylight for views from public areas.', publicFee: 'Free to view from public areas.',
    museumTime: 'Check opening hours, last admission and holiday closures before leaving.', museumFee: 'Check ticket prices, packages and reservations with the venue.',
    worshipTime: 'Follow the visitor hours at the entrance and give priority to worship services.', worshipFee: 'Follow the entry and donation notices at the entrance.',
    publicPhoto: 'Choose a spot on the pavement and keep the pedestrian route clear.',
    museumPhoto: 'Check the photography policy before photographing displays. Use the pavement for façade photos.',
    worshipPhoto: 'Photograph the façade from public space and ask permission before taking pictures inside the worship area.',
  },
  zh: {
    title: '姓周桥周边景点', intro: '从姓周桥出发，沿着乔治市的街巷走访海滨、宗祠、博物馆和宗教建筑。',
    all: '查看全部周边景点', info: '游览信息', address: '地址', access: '开放时间与参观安排', tickets: '门票', operator: '管理／运营主体',
    transport: '交通方式', route: '步行路线', reviews: '在 Google 地图查看游客评价', source: '槟城旅游局地图', heritage: '乔治市遗产地图',
    map: '打开地图', directions: '从姓周桥出发', questions: '常见问题', other: '继续游览', tips: '游览须知与拍照机位',
    walk: '从海墘街的姓周桥入口出发，过街时使用人行横道，按步行导航前往下方地址。',
    entry: '如何入场？', time: '什么时候适合到访？', photo: '在哪里拍照合适？', add: '下一站去哪里？', from: '怎么从姓周桥走过来？',
    publicTime: '白天可从开放的公共区域观赏。', publicFee: '在公共区域外观免费。',
    museumTime: '出发前向场馆查询开放时间、最晚入场及假期安排。', museumFee: '请向场馆查询票价、套票与预约方式。',
    worshipTime: '按入口公示的访客时段到访，优先保障宗教仪式。', worshipFee: '请遵循入口处的入场及捐献规定。',
    publicPhoto: '在人行道上选角度，给路人留出通道。',
    museumPhoto: '拍摄展品前先看馆内规定。拍外立面时可在人行道上取景。',
    worshipPhoto: '可从公共空间拍摄外立面，拍摄礼拜区域内部前须征得同意。',
  },
};
