import raw from './nearby-guide.txt?raw';
import faqRaw from './nearby-faq.txt?raw';
import type { Lang } from '@/i18n/ui';

type Trilingual = Record<Lang, string>;
type Area = 'Armenian' | 'Cannon Square' | 'Acheh' | 'Harmony' | 'Farquhar' | 'Beach' | 'Weld' | 'Esplanade' | 'Carnarvon';
const translations = (en: string, ms: string, zh: string): Trilingual => ({ en, ms, zh });

export const guides = Object.fromEntries(raw.trim().split('\n').map((line) => {
  const [slug, next, area, historyEn, historyMs, historyZh, tipsEn, tipsMs, tipsZh] = line.split('|');
  return [slug, {
    next, area: area as Area,
    history: translations(historyEn, historyMs, historyZh),
    tips: translations(tipsEn, tipsMs, tipsZh),
  }];
}));

export const approach: Record<Area, Trilingual> = {
  Armenian: translations('From Weld Quay, enter the heritage streets towards Gat Lebuh Armenian and continue along Lebuh Armenian. Match the building number to the address below.', 'Dari Pengkalan Weld, masuk ke kawasan warisan melalui Gat Lebuh Armenian dan sambung di Lebuh Armenian. Padankan nombor bangunan dengan alamat di bawah.', '从海墘街经打铜仔街延伸段进入老城，继续走打铜仔街，按下方门牌号找到入口。'),
  'Cannon Square': translations('Walk inland towards Lebuh Armenian, then follow Lebuh Cannon to Cannon Square. Use the signed entrance from the street.', 'Berjalan ke arah Lebuh Armenian, kemudian ikut Lebuh Cannon ke Cannon Square. Masuk melalui pintu bertanda dari jalan.', '自海墘街向打铜仔街方向进入老城，再沿大铳巷到 Cannon Square，从有标识的街面入口进入。'),
  Acheh: translations('From Weld Quay, head inland towards Lebuh Acheh. Enter the street on foot and look for the minaret.', 'Dari Pengkalan Weld, menuju ke Lebuh Acheh. Masuk ke jalan itu dengan berjalan kaki dan cari menara masjid.', '从海墘街向内陆走到亚齐街，步行进街后以宣礼塔辨认清真寺。'),
  Harmony: translations('Head inland from Weld Quay towards Lebuh Chulia and Jalan Masjid Kapitan Keling. Use the address to find the correct entrance among the nearby places of worship.', 'Dari Pengkalan Weld, menuju ke Lebuh Chulia dan Jalan Masjid Kapitan Keling. Semak alamat agar menemui pintu yang betul di antara rumah ibadat berdekatan.', '从海墘街向牛干冬街和椰脚街方向进老城。附近宗教建筑多，请按下方地址辨认入口。'),
  Farquhar: translations('Head towards Lebuh Farquhar on the northern side of the heritage core. Follow the named destination for the last block; the churches, mansion and cemetery have separate entrances.', 'Berjalan menuju Lebuh Farquhar di utara kawasan warisan. Ikut nama destinasi untuk bahagian terakhir kerana gereja, rumah agam dan tanah perkuburan mempunyai pintu berasingan.', '向遗产核心区北侧的华盖街方向走，最后一段按景点名称导航。两座教堂、蓝屋与坟场各有独立入口。'),
  Beach: translations('From Weld Quay, walk inland to Lebuh Pantai. Check the named side street and building number before leaving Beach Street.', 'Dari Pengkalan Weld, berjalan ke Lebuh Pantai. Semak nama jalan sisi dan nombor bangunan sebelum meninggalkan Lebuh Pantai.', '从海墘街向内走到 Lebuh Pantai 一线，再以支路名和门牌找对应入口。'),
  Weld: translations('Stay on the Weld Quay waterfront towards the ferry terminal. Check the destination sign before entering any dock or boarding lane.', 'Ikut tepi laut Pengkalan Weld menuju terminal feri. Semak papan tanda destinasi sebelum masuk ke jeti atau lorong menaiki feri.', '沿海墘街岸线向渡轮站走。抵达码头区后先看目的地标识，再进入相应的登船或参观通道。'),
  Esplanade: translations('Follow Weld Quay towards Lebuh Light and Padang Kota Lama. Use the public crossings near the fort and clock tower.', 'Ikut Pengkalan Weld ke arah Lebuh Light dan Padang Kota Lama. Gunakan lintasan awam berhampiran kota dan menara jam.', '沿海墘街向莱特街和旧关仔角方向走，堡垒与钟楼一带走公共过街设施。'),
  Carnarvon: translations('Head inland from Weld Quay towards the market streets. For KOMTAR, use the pedestrian approach to the tower and the indoor signs; for the market or museum, use the street address.', 'Dari Pengkalan Weld, berjalan ke jalan-jalan pasar. Untuk KOMTAR, gunakan laluan pejalan kaki ke menara dan papan tanda dalaman. Untuk pasar atau muzium, ikut alamat jalan.', '从海墘街向内陆的市场街区走。前往光大时走步行通道并跟随室内指示，去市场或鬼怪博物馆则按门牌导航。'),
};

export const heritageManager = 'https://gtwhi.com.my/about-us/about-gtwhi/';
export const localManagers: Partial<Record<string, { name: string; source: string }>> = {
  'acheen-street-mosque': { name: 'Wakaf Majlis Agama Islam Negeri Pulau Pinang (MAINPP)', source: 'https://wakafpenang.com.my/aset/' },
  'han-jiang-ancestral-temple': { name: 'Penang Teochew Association', source: 'https://www.frommers.com/destinations/penang/attractions/han-jiang-ancestral-temple-of-the-penang-teochew-association/' },
  'sri-maha-mariamman-temple': { name: 'Penang Hindu Endowments Board', source: 'https://hebpenang.gov.my/queen-street-sri-maha-mariamman/' },
  'kuan-yin-temple': { name: 'Kuan Yin Temple trustees', source: 'https://mypenang.gov.my/uploads/downloads/PTM-ENG2026-1.pdf' },
  'tech-dome-penang': { name: 'Penang Tech Centre', source: 'https://www.techdomepenang.org/' },
  'esplanade': { name: 'Majlis Bandaraya Pulau Pinang (MBPP)', source: 'https://www.mbpp.gov.my/images/age-friendly-city/document/Age-Friendly-City-Strategic-Action-Plan-Book-021224.pdf' },
};

export const localizedOperators: Partial<Record<string, Partial<Record<Lang, string>>>> = {
  'acheen-street-mosque': { en: 'Penang State Islamic Religious Council (MAINPP), Wakaf', zh: '槟城州伊斯兰宗教理事会（MAINPP）宗教慈善信托' },
  'han-jiang-ancestral-temple': { ms: 'Persatuan Teochew Pulau Pinang', zh: '槟城潮州会馆' },
  'sri-maha-mariamman-temple': { ms: 'Lembaga Wakaf Hindu Pulau Pinang', zh: '槟城兴都基金会' },
  'kuan-yin-temple': { ms: 'Pemegang amanah Tokong Kuan Yin', zh: '广福宫信托委员会' },
  'church-of-assumption': { ms: 'Keuskupan Katolik Roma Pulau Pinang', zh: '天主教槟城教区' },
  'tech-dome-penang': { zh: '槟城科技中心（Penang Tech Centre）' },
  'esplanade': { en: 'Penang Island City Council (MBPP)', zh: '槟岛市政厅（MBPP）' },
  'penang-city-hall': { en: 'Penang Island City Council (MBPP)', zh: '槟岛市政厅（MBPP）' },
  'penang-state-assembly': { en: 'Penang State Legislative Assembly', zh: '槟城州立法议会' },
};

export const detailCopy = {
  ms: { about: 'Tentang', history: 'Sejarah, seni bina dan perincian untuk dilihat', manager: 'Pengurusan tapak warisan', oversight: 'George Town World Heritage Incorporated mengurus pemuliharaan tapak Warisan Dunia George Town pada peringkat kawasan.', operator: 'Pengendali atau badan setempat', references: 'Sumber pengurusan', transport: 'Dari terminal feri, gunakan pintu keluar ke Pengkalan Weld. Untuk bas Rapid Penang, semak hentian hab Jetty atau KOMTAR mengikut laluan anda.', note: 'Apakah perincian yang patut saya perhatikan?', plan: 'Bagaimana merancang lawatan dan foto?', stop1: 'Ikut laluan masuk yang dinyatakan di atas.', stop2: 'Perhatikan ciri utama tapak sebelum bergerak ke hentian seterusnya.', stop3: 'Sambung berjalan ke', featured: 'Panduan tarikan berhampiran' },
  en: { about: 'About', history: 'History, architecture and details to look for', manager: 'World Heritage Site management', oversight: 'George Town World Heritage Incorporated manages conservation across the George Town World Heritage Site.', operator: 'Venue operator or local body', references: 'Management source', transport: 'From the ferry terminal, exit onto Weld Quay. For Rapid Penang buses, check the Jetty or KOMTAR hub against your route.', note: 'What details should I look for?', plan: 'How should I plan the visit and photos?', stop1: 'Follow the street approach above.', stop2: 'Take time to see the principal features before moving on.', stop3: 'Continue on foot to', featured: 'Nearby attraction guides' },
  zh: { about: '关于', history: '历史背景、建筑特色与观察重点', manager: '世界遗产片区管理', oversight: '乔治市世界遗产机构（GTWHI）负责乔治市世界遗产地的片区遗产管理与保护协调。', operator: '场馆运营或相关单位', references: '管理资料来源', transport: '乘渡轮到槟岛可由码头出口上到海墘街。搭 Rapid Penang 公交时，可按所乘线路核对 Jetty 或 KOMTAR 枢纽。', note: '到现场最值得观察什么？', plan: '怎么安排游览和拍照？', stop1: '按上方路线找到景点入口。', stop2: '在进入下一站前，留意这里最具辨识度的细节。', stop3: '下一站步行前往', featured: '周边游览指南' },
};


export const guideFaq = Object.fromEntries(faqRaw.trim().split('\n').map((line) => {
  const [slug, enQ, enA, msQ, msA, zhQ, zhA] = line.split('|');
  return [slug, { en: [enQ, enA], ms: [msQ, msA], zh: [zhQ, zhA] }];
}));
