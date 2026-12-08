import highlightText from './nearby-highlights.txt?raw';
import raw from './nearby-experience.txt?raw';
import type { Lang } from '@/i18n/ui';

type Text = Record<Lang, string>;
const tr = (en: string, ms: string, zh: string): Text => ({ en, ms, zh });

export const experiences = Object.fromEntries(raw.trim().split('\n').map((line) => {
  const [slug, taglineEn, taglineMs, taglineZh, planEn, planMs, planZh] = line.split('|');
  return [slug, { tagline: tr(taglineEn, taglineMs, taglineZh), plan: tr(planEn, planMs, planZh) }];
}));

export const highlights = Object.fromEntries(highlightText.trim().split('\n').map((line) => {
  const [slug, en, ms, zh] = line.split('|');
  return [slug, tr(en, ms, zh)];
}));

export const labels = {
  intro: tr('Explore', 'Terokai', '探索'),
  advice: tr('Visit tips', 'Cadangan lawatan', '游览建议'),
  highlights: tr('Highlights', 'Tarikan utama', '景区特色'),
  phone: tr('Telephone', 'Telefon', '联系电话'),
  basic: tr('Basic information', 'Maklumat asas', '基础信息'),
  type: tr('Attraction type', 'Jenis tarikan', '景点类型'),
  district: tr('City and region', 'Bandar dan negeri', '城市与地区'),
  region: tr('George Town, Penang, Malaysia', 'George Town, Pulau Pinang, Malaysia', '马来西亚槟城州乔治市'),
  hours: tr('Opening hours', 'Waktu buka', '开放时间'),
  fee: tr('Admission and tickets', 'Kemasukan dan tiket', '门票与费用'),
  source: tr('Visitor information', 'Maklumat pelawat', '查看场馆访客信息'),
  notice: tr('Before you go', 'Perkara yang perlu diketahui', '游览须知'),
  photograph: tr('Photo spots', 'Sudut fotografi', '拍摄机位'),
  stay: tr('Where to stay', 'Cadangan penginapan', '住宿建议'),
  reviews: tr('Visitor reviews', 'Ulasan pelawat', '游客评价'),
  directions: tr('Address and map', 'Alamat dan peta', '交通指南'),
  planQuestion: tr('How should I make the most of this stop?', 'Bagaimana memanfaatkan masa di sini?', '这一站怎样逛更值得？'),
  transitQuestion: tr('Where should I arrive by bus or ferry?', 'Di manakah saya patut turun jika menaiki bas atau feri?', '坐公交或渡轮到哪里下车方便？'),
  stayQuestion: tr('Which area is convenient for staying overnight?', 'Kawasan manakah sesuai untuk bermalam?', '想在附近住一晚，选哪个街区？'),
};

export const placeTypes = {
  clan: tr('Clan hall and heritage site', 'Dewan klan dan tapak warisan', '宗祠与遗产建筑'),
  museum: tr('Museum or visitor exhibition', 'Muzium atau pameran pelawat', '博物馆或参观展陈'),
  worship: tr('Active place of worship', 'Rumah ibadat aktif', '使用中的宗教场所'),
  street: tr('Public space or neighbourhood', 'Ruang awam atau kejiranan', '公共空间或街区'),
  outside: tr('Heritage landmark, exterior visit', 'Mercu tanda warisan, lawatan luaran', '遗产地标，以外观游览为主'),
};

export const etiquette = {
  clan: tr('Keep clear of ancestral altars and allow ceremonies to finish before approaching. Take photographs from the visitor area.', 'Jangan halang altar leluhur dan tunggu upacara selesai sebelum menghampiri. Ambil gambar dari ruang pelawat.', '给宗祠祭祀空间留出通道，等仪式结束再靠近，从访客区域取景。'),
  museum: tr('Begin at the visitor entrance and leave the aisle clear while reading exhibit labels. Ask the staff before using flash or a tripod.', 'Mulakan di pintu pelawat dan kosongkan lorong ketika membaca label. Tanya petugas sebelum menggunakan denyar atau tripod.', '从访客入口入场，读展签时把过道留出来。使用闪光灯或三脚架前先问工作人员。'),
  worship: tr('Wear clothing that covers your shoulders and knees. Follow the entrance instructions for footwear and give worshippers room to pass and pray.', 'Pakai pakaian yang menutup bahu dan lutut. Ikut arahan kasut di pintu serta beri laluan dan ruang kepada jemaah.', '穿遮肩及过膝的衣物，按入口指引脱鞋或整理衣着，给礼拜者留出行走和仪式空间。'),
  street: tr('Keep the covered walkway clear for through traffic. After rain, take care on tiled sections and use marked crossings.', 'Pastikan kaki lima berbumbung tidak terhalang. Selepas hujan, berhati-hati di bahagian berjubin dan gunakan lintasan bertanda.', '在五脚基停留时靠边，保持步道通畅。雨后经过铺砖地面放慢脚步，过街走标线。'),
  outside: tr('View from the public pavement and keep the gateway clear. At the waterfront, stay behind railings and follow access signs.', 'Lihat dari kaki lima awam dan jangan halang pintu. Di tepi laut, kekal di belakang pagar dan ikut papan tanda.', '在公共人行道上观赏，给闸门和出入口留通道。临水一带留在栏杆内侧并按标识行走。'),
};

const centralStay = tr('Stay around Lebuh Armenian or Lebuh Chulia for a walking itinerary through the clan houses, museums and places of worship. Pick a room away from the street frontage if you prefer a quieter evening.', 'Menginap sekitar Lebuh Armenian atau Lebuh Chulia untuk berjalan kaki ke rumah klan, muzium dan tempat ibadat. Pilih bilik yang tidak menghadap jalan untuk suasana malam lebih tenang.', '把住宿放在打铜仔街或牛干冬街一带，步行串联宗祠、博物馆和宗教建筑。晚上想安静些，可以选不临街的房间。');
const coastalStay = tr('Stay around Weld Quay for an early start along the waterfront and a short walk to the ferry terminal. Around Lebuh Light, put the Esplanade and the civic buildings together on the same walk.', 'Menginap sekitar Pengkalan Weld untuk berjalan di pesisir pada awal pagi dan sampai ke terminal feri dengan mudah. Dari Lebuh Light, gabungkan Padang Kota Lama dengan bangunan sivik.', '想早点走海滨或搭渡轮，住海墘街沿线比较方便。住在莱特街附近，可把旧关仔角和两座市政建筑放进同一段散步路线。');
const northStay = tr('Choose the Farquhar Street or Leith Street area for a walk covering the churches and Blue Mansion. It also puts the northern seafront within the same outing.', 'Pilih kawasan Lebuh Farquhar atau Lebuh Leith untuk berjalan ke gereja dan Rumah Agam Biru. Pesisir utara juga boleh dimasukkan dalam lawatan yang sama.', '想把两座教堂和蓝屋排在一起，可住华盖街或莲花河街附近，同一天还可走到老城北侧海滨。');
const hubStay = tr('Choose the KOMTAR area if you plan to use buses for the next leg. For a market morning, stay closer to Campbell Street and walk to the trading lanes before continuing to the bus hub.', 'Pilih kawasan KOMTAR jika bas menjadi pengangkutan untuk perjalanan seterusnya. Untuk lawatan pasar pada waktu pagi, menginap dekat Lebuh Campbell dan berjalan ke lorong gerai sebelum ke hab bas.', '后续行程以搭公交为主，可以住光大一带。想早上逛巴刹，就住得更靠近新街，先步行到摊档再转往公交枢纽。');

export const lodging: Record<string, Text> = {
  Armenian: centralStay, 'Cannon Square': centralStay, Acheh: centralStay, Harmony: centralStay,
  Beach: coastalStay, Weld: coastalStay, Esplanade: coastalStay, Farquhar: northStay, Carnarvon: hubStay,
};

export const transport = {
  jetty: tr('From the ferry, exit at Pangkalan Raja Tun Uda onto Weld Quay. For the Rapid Penang CAT shuttle, use the Jetty Terminal stop and check the direction of travel on the route map.', 'Dari feri, keluar di Pangkalan Raja Tun Uda menuju Pengkalan Weld. Untuk bas Rapid Penang CAT, gunakan hentian Terminal Jeti dan lihat arah perjalanan pada peta laluan.', '从北海乘渡轮上岛，在 Pangkalan Raja Tun Uda 出站接海墘街。搭 Rapid Penang CAT 接驳巴士，可在 Jetty Terminal 下车，再按线路图核对行驶方向。'),
  hub: tr('If arriving by bus, use the KOMTAR hub for this part of town. From the ferry terminal, take Weld Quay towards the inland streets or connect to the CAT shuttle.', 'Jika menaiki bas, gunakan hab KOMTAR untuk bahagian bandar ini. Dari terminal feri, ikut Pengkalan Weld ke jalan pedalaman atau sambung dengan bas CAT.', '到老城这一带可在光大公交枢纽下车。若乘渡轮抵达，从客运码头走上海墘街，再步行进老城或换乘 CAT 接驳巴士。'),
};
