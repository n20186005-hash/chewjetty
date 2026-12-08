import type { Lang } from '@/i18n/ui';

const dailyHours: Partial<Record<string, string>> = {
  'khoo-kongsi': '09:00–17:00',
  'sun-yat-sen-museum': '09:00–18:00',
  'asia-camera-museum': '10:00–18:00',
  'pinang-peranakan-mansion': '09:30–17:00',
  'wonderfood-museum': '09:00–18:00',
  'penang-ferry-museum': '09:00–18:00',
  'han-jiang-ancestral-temple': '08:00–18:00',
  'kuan-yin-temple': '08:00–18:00',
  'thai-pak-koong-king-street': '09:00–17:00',
  'ghost-museum': '10:00–19:00',
  'tech-dome-penang': '10:00–19:00',
  'sri-maha-mariamman-temple': '06:00–12:00 / 17:00–21:00',
};

const localHours: Partial<Record<string, Record<Lang, string>>> = {
  'teochew-puppet-opera-house': {
    ms: '09:00–17:00, Khamis–Selasa. Tutup pada hari Rabu.',
    en: '09:00–17:00, Thursday–Tuesday. Closed Wednesday.',
    zh: '周四至周二 09:00–17:00，周三闭馆。',
  },
  'st-georges-church': {
    ms: 'Lawatan Isnin–Khamis dan Sabtu 10:00–12:00, Ahad 08:00–12:30. Tutup pada hari Jumaat.',
    en: 'Public visits 10:00–12:00 Monday–Thursday and Saturday, 08:00–12:30 Sunday. Closed Friday.',
    zh: '访客时段为周一至周四及周六 10:00–12:00、周日 08:00–12:30。周五关闭。',
  },
  'church-of-assumption': {
    ms: 'Lawatan Isnin–Sabtu 09:00–16:00. Misa Ahad 10:00–11:00.',
    en: 'Public visits Monday–Saturday 09:00–16:00. Sunday Mass 10:00–11:00.',
    zh: '周一至周六 09:00–16:00 开放参观，周日弥撒 10:00–11:00。',
  },
  'cheah-kongsi': {
    ms: '09:30–16:30 setiap hari, kecuali ketika ada acara.',
    en: '09:30–16:30 daily, with closures during events.',
    zh: '每日 09:30–16:30，宗亲活动期间暂停参观。',
  },
  'batik-painting-museum': {
    ms: '10:00–18:00 Selasa–Sabtu, tutup pada cuti umum.',
    en: '10:00–18:00 Tuesday–Saturday, closed on public holidays.',
    zh: '周二至周六 10:00–18:00，公共假日休馆。',
  },
  'blue-mansion': {
    ms: 'Lawatan berpandu setiap hari pada 11:00 dan 15:30, selama 45 minit.',
    en: 'Daily guided tours at 11:00 and 15:30, lasting 45 minutes.',
    zh: '每日 11:00 和 15:30 各有一场导览，约 45 分钟。',
  },
  'kapitan-keling-mosque': {
    ms: '11:30–21:00, ditutup untuk solat Jumaat 12:00–15:00.',
    en: '11:30–21:00, with a Friday prayer closure from 12:00 to 15:00.',
    zh: '11:30–21:00，星期五 12:00–15:00 礼拜期间暂停参观。',
  },
  'penang-3d-trick-art-museum': {
    ms: '09:00–18:00 setiap hari, kemasukan terakhir 17:00.',
    en: '09:00–18:00 daily, last admission at 17:00.',
    zh: '每日 09:00–18:00，最晚 17:00 入馆。',
  },
};

export const venueSites: Partial<Record<string, string>> = {
  'khoo-kongsi': 'https://khookongsi.com.my/',
  'cheah-kongsi': 'https://atap.org.my/members/seh-tek-tong-cheah-kongsi/',
  'sun-yat-sen-museum': 'https://www.sunyatsenpenang.com/',
  'asia-camera-museum': 'https://asiacameramuseum.com/',
  'batik-painting-museum': 'https://www.batikpg.com/',
  'pinang-peranakan-mansion': 'https://www.pinangperanakanmansion.com.my/',
  'penang-ferry-museum': 'https://penangferrymuseum.com/ticket',
  'penang-3d-trick-art-museum': 'https://www.penangtrickart.com/',
  'blue-mansion': 'https://www.cheongfatttzemansion.com/thebluemansion/discover/daily-tours/',
  'tech-dome-penang': 'https://mail.techdomepenang.org/admission',
  'wonderfood-museum': 'https://wonderfoodmuseum.com.my/',
  'church-of-assumption': 'https://pgdiocese.org/church-of-the-assumption-penang',
};

export function venueHours(slug: string, lang: Lang) {
  const daily = dailyHours[slug];
  const statedHours = localHours[slug]?.[lang] ?? (daily && {
    ms: `Setiap hari ${daily}.`,
    en: `Daily ${daily}.`,
    zh: `每日 ${daily}。`,
  }[lang]);
  return statedHours;
}

export const venueFees: Partial<Record<string, Record<Lang, string>>> = {
  'cheah-kongsi': {
    ms: 'Dewasa 13 tahun ke atas RM10. Kanak-kanak 3–12 tahun RM5.',
    en: 'Adults aged 13 and over RM10. Children aged 3–12 RM5.',
    zh: '13 岁及以上 RM10，3 至 12 岁儿童 RM5。',
  },
  'blue-mansion': {
    ms: 'Lawatan berpandu RM25 untuk dewasa dan RM12.50 untuk kanak-kanak bawah 12 tahun. Tempah slot sebelum tiba.',
    en: 'Guided tour RM25 for adults and RM12.50 for children under 12. Book your time slot before arrival.',
    zh: '导览成人票 RM25，未满 12 岁儿童 RM12.50。到访前先预约场次。',
  },
  'penang-3d-trick-art-museum': {
    ms: 'Dewasa 13 tahun ke atas RM18 dengan MyKad atau RM28 tanpa MyKad. Kanak-kanak 4–12 tahun RM12 atau RM18.',
    en: 'Adults aged 13 and over RM18 with MyKad or RM28 without MyKad. Children aged 4–12 RM12 or RM18.',
    zh: '13 岁及以上持 MyKad 为 RM18，无 MyKad 为 RM28。4 至 12 岁儿童对应票价为 RM12 或 RM18。',
  },
  'wonderfood-museum': {
    ms: 'Dewasa RM20 bagi pelawat tempatan atau RM30 bagi pelawat asing. Kadar kanak-kanak 3–17 tahun, pelajar kolej dan warga emas ialah RM15 atau RM20.',
    en: 'Adult admission is RM20 for local visitors or RM30 for foreign visitors. Ages 3–17, college students and seniors pay RM15 or RM20.',
    zh: '本地访客成人票 RM20，外国访客成人票 RM30。3 至 17 岁、大学生及长者的对应票价为 RM15 或 RM20。',
  },
  'tech-dome-penang': {
    ms: 'Dewasa (13 tahun ke atas) RM28 dengan MyKad atau RM56 tanpa MyKad. Kanak-kanak 5–12 tahun RM16 atau RM32. Pameran khas tertentu dikenakan caj tambahan.',
    en: 'Adults aged 13+ pay RM28 with MyKad or RM56 without it. Children aged 5–12 pay RM16 or RM32. Some special exhibits cost extra.',
    zh: '13 岁及以上持 MyKad 为 RM28，无 MyKad 为 RM56。5 至 12 岁儿童为 RM16 或 RM32。部分特别展项另收费。',
  },
  'penang-ferry-museum': {
    ms: 'Pilih tarikh dan kategori tiket di laman tempahan. Tempahan dalam talian perlu dibuat sekurang-kurangnya 24 jam lebih awal.',
    en: 'Select a date and ticket category on the booking page. Online bookings require at least 24 hours’ notice.',
    zh: '请在购票页选择日期和票种。网上预约须至少提前 24 小时。',
  },
};

export const venuePhones: Partial<Record<string, string>> = {
  'cheah-kongsi': '+6042613837',
  'sun-yat-sen-museum': '+60162121910',
  'asia-camera-museum': '+601118599878',
  'teochew-puppet-opera-house': '+601113158477',
  'st-georges-church': '+6042260708',
  'church-of-assumption': '+6042261502',
  'sri-maha-mariamman-temple': '+6042624563',
  'penang-3d-trick-art-museum': '+6042631628',
  'blue-mansion': '+6042620006',
  'wonderfood-museum': '+6042519095',
};

export const reviewSnapshots: Partial<Record<string, { score: number; count: number; source: string; date?: string }>> = {
  'blue-mansion': { score: 4.4, count: 5545, source: 'https://www.visitpenang.com/attractions/cheong-fatt-tze-blue-mansion', date: '2026-12-08' },
  'pinang-peranakan-mansion': { score: 4.5, count: 6355, source: 'https://www.visitpenang.com/attractions/pinang-peranakan-mansion' },
  'tech-dome-penang': { score: 4.4, count: 1058, source: 'https://www.visitpenang.com/attractions/tech-dome-penang' },
  'acheen-street-mosque': { score: 4.6, count: 339, source: 'https://www.google.com/maps?cid=745062772043047663', date: '2026-12-08' },
  'asia-camera-museum': { score: 4.7, count: 965, source: 'https://www.google.com/maps?cid=17999214801455944550', date: '2026-12-08' },
  'batik-painting-museum': { score: 4.6, count: 172, source: 'https://www.google.com/maps?cid=2090009762497560821', date: '2026-12-08' },
  'campbell-street-market': { score: 4.1, count: 351, source: 'https://www.google.com/maps?cid=13733095274141741405', date: '2026-12-08' },
  'cheah-kongsi': { score: 4.2, count: 361, source: 'https://www.google.com/maps?cid=8188457564820278252', date: '2026-12-08' },
  'church-of-assumption': { score: 4.6, count: 549, source: 'https://www.google.com/maps?cid=16241083170461942202', date: '2026-12-08' },
  'esplanade': { score: 4.7, count: 95, source: 'https://www.google.com/maps?cid=6667038703794011399', date: '2026-12-08' },
  'fort-cornwallis': { score: 3.7, count: 5093, source: 'https://www.google.com/maps?cid=15331881961419334878', date: '2026-12-08' },
  'ghost-museum': { score: 4.5, count: 4717, source: 'https://www.google.com/maps?cid=17598774817229156689', date: '2026-12-08' },
  'han-jiang-ancestral-temple': { score: 4.3, count: 106, source: 'https://www.google.com/maps?cid=15530706834089314966', date: '2026-12-08' },
  'kapitan-keling-mosque': { score: 4.6, count: 3475, source: 'https://www.google.com/maps?cid=4991979889864863075', date: '2026-12-08' },
  'khoo-kongsi': { score: 4.4, count: 2135, source: 'https://www.google.com/maps?cid=3170870964036788662', date: '2026-12-08' },
  'kuan-yin-temple': { score: 4.5, count: 2698, source: 'https://www.google.com/maps?cid=4638966581875834393', date: '2026-12-08' },
  'little-india': { score: 4.3, count: 17195, source: 'https://www.google.com/maps?cid=14249762389598674727', date: '2026-12-08' },
  'penang-3d-trick-art-museum': { score: 4.3, count: 4454, source: 'https://www.google.com/maps?cid=15012139190211472040', date: '2026-12-08' },
  'penang-city-hall': { score: 4.3, count: 274, source: 'https://www.google.com/maps?cid=10124964439785426420', date: '2026-12-08' },
  'penang-ferry-museum': { score: 4.9, count: 2952, source: 'https://www.google.com/maps?cid=13268529038307202476', date: '2026-12-08' },
  'penang-state-assembly': { score: 4.3, count: 15, source: 'https://www.google.com/maps?cid=11702084556146411762', date: '2026-12-08' },
  'penang-town-hall': { score: 4.5, count: 273, source: 'https://www.google.com/maps?cid=12939666025900813619', date: '2026-12-08' },
  'protestant-cemetery': { score: 4.5, count: 85, source: 'https://www.google.com/maps?cid=976624015137286366', date: '2026-12-08' },
  'sri-maha-mariamman-temple': { score: 4.4, count: 518, source: 'https://www.google.com/maps?cid=15958688151434523766', date: '2026-12-08' },
  'st-georges-church': { score: 4.4, count: 852, source: 'https://www.google.com/maps?cid=16292459224923092284', date: '2026-12-08' },
  'sun-yat-sen-museum': { score: 4.6, count: 1369, source: 'https://www.google.com/maps?cid=2381485401952454123', date: '2026-12-08' },
  'tanjung-city-marina': { score: 3.8, count: 24, source: 'https://www.google.com/maps?cid=17789626904713952404', date: '2026-12-08' },
  'teochew-puppet-opera-house': { score: 4.9, count: 743, source: 'https://www.google.com/maps?cid=10880148838327162393', date: '2026-12-08' },
  'thai-pak-koong-king-street': { score: 4.8, count: 8, source: 'https://www.google.com/maps?cid=16391994550331842409', date: '2026-12-08' },
  'victoria-clock-tower': { score: 4.2, count: 1555, source: 'https://www.google.com/maps?cid=1134899026224418975', date: '2026-12-08' },
  'wonderfood-museum': { score: 4.6, count: 5289, source: 'https://www.google.com/maps?cid=9883812152234383346', date: '2026-12-08' },
};
