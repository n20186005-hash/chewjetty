import type { Lang } from '@/i18n/ui';

const dailyHours: Partial<Record<string, string>> = {
  'khoo-kongsi': '09:00–17:00',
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
  'cheah-kongsi': {
    ms: '07:30–16:30 setiap hari, kecuali ketika ada acara.',
    en: '07:30–16:30 daily, with closures during events.',
    zh: '每日 07:30–16:30，举办活动时可能停开。',
  },
  'batik-painting-museum': {
    ms: '10:00–18:00 Selasa–Sabtu, tutup pada cuti umum.',
    en: '10:00–18:00 Tuesday–Saturday, closed on public holidays.',
    zh: '周二至周六 10:00–18:00，公共假日休馆。',
  },
  'blue-mansion': {
    ms: 'Lawatan berpandu dijadualkan pada 11:00 dan 15:30. Semak slot ketika membuat tempahan.',
    en: 'Guided tours are listed at 11:00 and 15:30. Check the available slots when booking.',
    zh: '导览通常为 11:00 和 15:30，预约时请核对可选场次。',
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
  'sun-yat-sen-museum': 'https://www.sunyatsenpenang.com/',
  'asia-camera-museum': 'https://asiacameramuseum.com/',
  'batik-painting-museum': 'https://www.batikpg.com/',
  'pinang-peranakan-mansion': 'https://www.pinangperanakanmansion.com.my/',
  'penang-ferry-museum': 'https://penangferrymuseum.com/ticket',
  'penang-3d-trick-art-museum': 'https://www.penangtrickart.com/',
  'blue-mansion': 'https://www.cheongfatttzemansion.com/',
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
  if (!statedHours) return;
  const reminder = {
    ms: 'Semak perubahan jadual dengan tempat lawatan.',
    en: 'Check schedule changes with the venue.',
    zh: '临时调整请以现场或场馆公告为准。',
  };
  return `${statedHours} ${reminder[lang]}`;
}

export const venueFees: Partial<Record<string, Record<Lang, string>>> = {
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

export const reviewSnapshots: Partial<Record<string, { score: number; count: number; source: string }>> = {
  'pinang-peranakan-mansion': { score: 4.5, count: 6355, source: 'https://www.visitpenang.com/attractions/pinang-peranakan-mansion' },
  'tech-dome-penang': { score: 4.4, count: 1058, source: 'https://www.visitpenang.com/attractions/tech-dome-penang' },
};
