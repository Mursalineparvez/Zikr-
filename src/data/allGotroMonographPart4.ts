/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALL_40_APPENDIX_TRIBES } from './araberGotroData';
import type {
  AllGotroCategoryId,
  AllGotroChapter,
  AllGotroClanMappingEntry,
  AllGotroReferenceCard,
} from './allGotroMonographTypes';

const mapAppendixCategoryId = (idx: number, categoryBn: string): AllGotroCategoryId => {
  if ([1, 2, 3, 4, 5, 10].includes(idx) || categoryBn.includes('কুরাইশ')) return 'quraysh';
  if ([6, 7, 40].includes(idx) || categoryBn.includes('আনসার')) return 'ansar';
  if (idx === 9 || categoryBn.includes('ইহুদি')) return 'madinah_jewish';
  if ([8, 11, 22, 23, 29, 31, 38].includes(idx)) return 'hijaz_taif';
  if ([12, 13, 15, 16, 25, 26, 30, 33, 37].includes(idx)) return 'najd_central';
  if ([14, 19, 20, 21, 27, 28, 35, 39].includes(idx)) return 'south_yemen';
  return 'north_sham';
};

const mapAppendixRelatedChapterId = (idx: number): string => {
  switch (idx) {
    case 1:
      return 'sec-1-1';
    case 2:
      return 'sec-1-2';
    case 3:
      return 'sec-1-3';
    case 4:
      return 'sec-1-4';
    case 5:
      return 'sec-1-6';
    case 6:
      return 'sec-2-1';
    case 7:
      return 'sec-2-2';
    case 8:
      return 'sec-3-1';
    case 9:
      return 'sec-2-3';
    case 10:
      return 'sec-1-8';
    case 11:
      return 'sec-3-3';
    case 12:
      return 'sec-3-4';
    case 13:
      return 'sec-3-6';
    default:
      return 'ch3-overview';
  }
};

export const ALL_40_GOTRO_CARDS: AllGotroReferenceCard[] = ALL_40_APPENDIX_TRIBES.map((t) => {
  const card: AllGotroReferenceCard = {
    index: t.index,
    id: `gotro-card-${t.index}`,
    categoryId: mapAppendixCategoryId(t.index, t.categoryBn),
    categoryLabelBn: t.categoryBn,
    nameBn: t.nameBn,
    regionBn: t.regionBn,
    significanceBn: t.historicalSignificanceBn,
    sahabaBn: t.sahabaListBn,
    historicalBn: t.historicalFiguresBn,
    negativeBn: t.negativeFiguresBn,
    totalCountBn: t.totalPersonalitiesCount
      ? `${t.totalPersonalitiesCount.toLocaleString('bn-BD')} জন উল্লিখিত ব্যক্তিত্ব`
      : undefined,
    sourcesBn: t.referenceBn,
    relatedChapterId: mapAppendixRelatedChapterId(t.index),
  };

  if (t.index === 18) {
    card.subClansNoteBn = 'দ্রষ্টব্য : সূচির ১৩-কে পরবর্তীতে ৩.৫/৩.৬ আলোচনার সাথে সমন্বয় করে ১৮ নম্বরে বিস্তারিতভাবে উপস্থাপন করা হয়েছে।';
  }
  return card;
});

export const ALL_GOTRO_APPENDIX_STATS: AllGotroChapter = {
  id: 'appendix-stats',
  orderNo: 21,
  groupKey: 'appendix',
  groupLabelBn: 'সংযুক্তি : ৪০ গোত্র',
  badgeTextBn: 'সংযুক্তি · পরিসংখ্যান',
  kindLabelBn: 'পরিসংখ্যান চার্ট',
  titleBn: 'সংযুক্তি : গোত্রভিত্তিক ঐতিহাসিক ব্যক্তিত্বের বিস্তৃত তালিকা ও পরিসংখ্যান',
  subtitleAr: 'الملحق: الإحصائيات وقوائم القبائل الأربعين',
  pageRangeBn: '৬৪',
  introBlocks: [
    {
      type: 'paragraph',
      text: 'গ্রন্থের এই সংযুক্তি অংশে (পৃ. ৬৪–৮৩) মূল অধ্যায় ১ থেকে ৩ পর্যন্ত আলোচিত প্রধান ১৩টি গোত্রের উল্লিখিত মোট ব্যক্তিত্বের তুলনামূলক পরিসংখ্যান এবং সেই সাথে সমগ্র আরব উপদ্বীপের ৪০টি ঐতিহাসিক গোত্রের প্রামাণ্য রেফারেন্স তালিকা একত্রে সন্নিবেশিত হয়েছে।',
    },
    {
      type: 'diagram',
      diagramId: 'appendix_stats_bars',
      caption: 'পৃ. ৬৪ · গ্রন্থের প্রধান ১৩টি গোত্র-শ্রেণিতে উল্লিখিত মোট ব্যক্তিত্বের পরিসংখ্যান',
    },
    {
      type: 'category_legend',
    },
  ],
  sections: [],
  footnotes: [],
};

export const ALL_GOTRO_APPENDIX_CARDS_1_13: AllGotroChapter = {
  id: 'appendix-cards-1-13',
  orderNo: 22,
  groupKey: 'appendix',
  groupLabelBn: 'সংযুক্তি : ৪০ গোত্র',
  badgeTextBn: 'কার্ড ১–১৩',
  kindLabelBn: 'গোত্র রেফারেন্স কার্ড',
  titleBn: 'সংযুক্তি কার্ড [১–১৩] : কুরাইশ, আনসার ও মূল অধ্যায়ের গোত্রসমূহ',
  subtitleAr: 'بطاقات القبائل (١–١٣)',
  pageRangeBn: '৬৫–৭৩',
  introBlocks: [
    {
      type: 'paragraph',
      text: 'এখানে ১ থেকে ১৩ নম্বর পর্যন্ত কুরাইশের প্রধান শাখাসমূহ, মদিনার খাযরাজ ও আওস আনসার গোত্র, তায়েফ-হাওয়াযিন, মদিনার ইহুদি গোত্র, খুযাআ-বকর, গিফার-দাওস এবং গাতফান-হানিফার পূর্ণাঙ্গ রেফারেন্স কার্ড প্রদত্ত হলো।',
    },
    {
      type: 'category_legend',
    },
    {
      type: 'gotro_cards',
      cards: ALL_40_GOTRO_CARDS.slice(0, 13),
    },
  ],
  sections: [],
  footnotes: [],
};

export const ALL_GOTRO_APPENDIX_CARDS_14_40: AllGotroChapter = {
  id: 'appendix-cards-14-40',
  orderNo: 23,
  groupKey: 'appendix',
  groupLabelBn: 'সংযুক্তি : ৪০ গোত্র',
  badgeTextBn: 'কার্ড ১৪–৪০',
  kindLabelBn: 'গোত্র রেফারেন্স কার্ড',
  titleBn: 'সংযুক্তি কার্ড [১৪–৪০] : আরব উপদ্বীপের ইয়েমেন, নজদ ও শাম সীমান্তের গোত্রসমূহ',
  subtitleAr: 'بطاقات القبائل (١٤–٤٠)',
  pageRangeBn: '৭৩–৮৪',
  introBlocks: [
    {
      type: 'paragraph',
      text: 'এখানে ১৪ থেকে ৪০ নম্বর পর্যন্ত ইয়েমেন, বাহরাইন, নজদ, শাম ও ইরাক সীমান্তবর্তী, খ্রিস্টান আরব ও প্রাচীন জুরহুম-হিমইয়ার-আযদ গোত্রসমূহের পূর্ণাঙ্গ তালিকা, সাহাবি, ঐতিহাসিক চরিত্র ও প্রামাণ্য উৎসসহ উপস্থাপন করা হয়েছে।',
    },
    {
      type: 'category_legend',
    },
    {
      type: 'gotro_cards',
      cards: ALL_40_GOTRO_CARDS.slice(13),
    },
  ],
  sections: [],
  footnotes: [],
};

export const ALL_GOTRO_CLAN_TO_MONOGRAPH_MAP: Record<string, AllGotroClanMappingEntry> = {
  'banu-hashim': {
    monographChapterId: 'sec-1-1',
    appendixCardIndex: 1,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু হাশিম : সিকায়া ও রিফাদা দায়িত্ব, ৯টি প্রামাণ্য টীকা ও সংযুক্তি কার্ড #১।',
    contextEn: 'Banu Hashim: Siqayah & Rifadah offices, 9 scholarly footnotes, and Appendix Card #1.',
  },
  'banu-umayya': {
    monographChapterId: 'sec-1-2',
    appendixCardIndex: 2,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু আবদে শামস / উমাইয়া : আল-উকাব রণপতাকা, ৭টি টীকা ও সংযুক্তি কার্ড #২।',
    contextEn: 'Banu Abd Shams / Umayya: Al-Uqab standard, 7 footnotes, and Appendix Card #2.',
  },
  'banu-makhzum': {
    monographChapterId: 'sec-1-3',
    appendixCardIndex: 3,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু মাখযুম : আল-আ’ইন্নাহ অশ্বশালা ও সমর শিবির, ৭টি টীকা ও সংযুক্তি কার্ড #৩।',
    contextEn: 'Banu Makhzum: Al-Ainnah cavalry & Al-Qubbah war tent, 7 footnotes, and Card #3.',
  },
  'banu-adi': {
    monographChapterId: 'sec-1-4',
    appendixCardIndex: 4,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু আদি : আস-সিফারাহ কূটনীতি ও হানিফ যায়েদ (রা.), ৭টি টীকা ও কার্ড #৪।',
    contextEn: 'Banu Adi: As-Sifarah diplomacy, Hanif Zayd, 7 footnotes, and Appendix Card #4.',
  },
  'banu-taym': {
    monographChapterId: 'sec-1-5',
    appendixCardIndex: 4,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু তাইম : আল-আশনাক রক্তপণ বিচার ও সিদ্দিক পরিবার, ৬টি টীকা ও কার্ড #৪।',
    contextEn: 'Banu Taym: Al-Ashnaq blood-money arbitration, 6 footnotes, and Appendix Card #4.',
  },
  'banu-asad-quraysh': {
    monographChapterId: 'sec-1-6',
    appendixCardIndex: 5,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু আসাদ : দারুন নাদওয়া ও বাণিজ্য, ৬টি টীকা ও সংযুক্তি কার্ড #৫।',
    contextEn: 'Banu Asad: Dar an-Nadwah counsel & commerce, 6 footnotes, and Card #5.',
  },
  'banu-zuhrah': {
    monographChapterId: 'sec-1-7',
    appendixCardIndex: 5,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু যোহরা : রাসূল (সা.)-এর মাতামহ বংশ, ৬টি টীকা ও সংযুক্তি কার্ড #৫।',
    contextEn: 'Banu Zuhrah: Maternal clan of the Prophet (PBUH), 6 footnotes, and Card #5.',
  },
  'quraysh-other-branches': {
    monographChapterId: 'sec-1-8',
    appendixCardIndex: 10,
    categoryId: 'quraysh',
    relatedChapterIds: ['ch1-overview', 'appendix-cards-1-13'],
    contextBn: 'আবদুদ দার, জুমাহ, সাহম, মুত্তালিব ও নওফেল : হিজাবা-লিওয়া-আযলাম ও কার্ড #১০।',
    contextEn: 'Abd ad-Dar, Jumah, Sahm, Muttalib & Nawfal: Hijabah, Liwa, Azlam & Card #10.',
  },
  'khazraj-tribe': {
    monographChapterId: 'sec-2-1',
    appendixCardIndex: 6,
    categoryId: 'ansar',
    relatedChapterIds: ['ch2-overview', 'sec-2-2', 'appendix-cards-1-13'],
    contextBn: 'খাযরাজ গোত্র : আজদ-আনসার বংশচিত্র, ৪টি উপশাখা, ৭টি প্রামাণ্য টীকা এবং সংযুক্তি কার্ড #৬ ও #৪০।',
    contextEn: 'Khazraj Tribe: Azd-Ansar genealogy diagram, 4 sub-clans, 7 footnotes & Cards #6, #40.',
  },
  'aus-tribe': {
    monographChapterId: 'sec-2-2',
    appendixCardIndex: 7,
    categoryId: 'ansar',
    relatedChapterIds: ['ch2-overview', 'sec-2-1', 'appendix-cards-1-13'],
    contextBn: 'আওস গোত্র : বনু আবদুল আশহালসহ ৩টি উপশাখা, ৬টি প্রামাণ্য টীকা এবং সংযুক্তি কার্ড #৭ ও #৪০।',
    contextEn: 'Aus Tribe: 3 sub-clans incl. Banu Abd al-Ashhal, 6 footnotes & Cards #7, #40.',
  },
  'aws-tribe': {
    monographChapterId: 'sec-2-2',
    appendixCardIndex: 7,
    categoryId: 'ansar',
    relatedChapterIds: ['ch2-overview', 'sec-2-1', 'appendix-cards-1-13'],
    contextBn: 'আওস গোত্র : বনু আবদুল আশহালসহ ৩টি উপশাখা, ৬টি প্রামাণ্য টীকা এবং সংযুক্তি কার্ড #৭।',
    contextEn: 'Aus Tribe: 3 sub-clans incl. Banu Abd al-Ashhal, 6 footnotes & Card #7.',
  },
  'madinah-jewish-tribes': {
    monographChapterId: 'sec-2-3',
    appendixCardIndex: 9,
    categoryId: 'madinah_jewish',
    relatedChapterIds: ['ch2-overview', 'appendix-cards-1-13'],
    contextBn: 'মদিনার ইহুদি গোত্রসমূহ : কায়নুকা, নাদির ও কুরাইজার দুর্গ-সনদ-চুক্তিভঙ্গ ও ৭টি টীকা (কার্ড #৯)।',
    contextEn: 'Madinah Jewish Tribes: Qaynuqa, Nadir & Qurayzah treaties & 7 footnotes (Card #9).',
  },
  'banu-thaqif': {
    monographChapterId: 'sec-3-1',
    appendixCardIndex: 8,
    categoryId: 'hijaz_taif',
    relatedChapterIds: ['ch3-overview', 'sec-3-2', 'appendix-cards-1-13'],
    contextBn: 'বনু সাকিফ (তায়েফ) : মিনজানিক-দাব্বাবা যুদ্ধাস্ত্র, লাত মূর্তি ধ্বংস ও ৬টি টীকা (কার্ড #৮)।',
    contextEn: 'Banu Thaqif (Taif): Siege engines, destruction of Al-Lat & 6 footnotes (Card #8).',
  },
  'hawazin-saad': {
    monographChapterId: 'sec-3-2',
    appendixCardIndex: 8,
    categoryId: 'hijaz_taif',
    relatedChapterIds: ['ch3-overview', 'sec-3-1', 'appendix-cards-1-13'],
    contextBn: 'বনু হাওয়াযিন ও বনু সা’দ : হুনাইনের ৬,০০০ বন্দী মুক্তি ও দুধমাতা হালিমা (রা.) — ৪টি টীকা (কার্ড #৮)।',
    contextEn: 'Banu Hawazin & Sa’d: Release of 6,000 captives, Halimah (RA) & 4 footnotes (Card #8).',
  },
  'khuzaa-bakr': {
    monographChapterId: 'sec-3-3',
    appendixCardIndex: 11,
    categoryId: 'hijaz_taif',
    relatedChapterIds: ['ch3-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু খুযাআ ও বনু বকর : হুদাইবিয়ার মিত্রতা ও আল-ওয়াতীর থেকে মক্কা বিজয় — ৫টি টীকা (কার্ড #১১)।',
    contextEn: 'Banu Khuzaa & Bakr: Hudaybiyyah pact, Al-Watir raid & Fath Makkah — 5 footnotes (Card #11).',
  },
  'ghifar-daws': {
    monographChapterId: 'sec-3-4',
    appendixCardIndex: 12,
    categoryId: 'najd_central',
    relatedChapterIds: ['ch3-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু গিফার ও বনু দাওস : আবু যর (রা.), তোফায়েল ‘যুন-নূর’ ও আবু হুরায়রা (রা.) — ৪টি টীকা (কার্ড #১২)।',
    contextEn: 'Banu Ghifar & Daws: Abu Dharr, Tufayl & Abu Hurayrah (RA) — 4 footnotes (Card #12).',
  },
  'tamim-kalb': {
    monographChapterId: 'sec-3-5',
    appendixCardIndex: 8,
    categoryId: 'north_sham',
    relatedChapterIds: ['ch3-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু তামিম ও বনু কালব : সূরা হুজুরাত, যায়েদ বিন হারিছা ও দিহয়া কালবী (রা.) — ৭টি টীকা।',
    contextEn: 'Banu Tamim & Kalb: Surah Hujurat, Zayd bin Harithah & Dihyah (RA) — 7 footnotes.',
  },
  'ghatafan-hanifa': {
    monographChapterId: 'sec-3-6',
    appendixCardIndex: 13,
    categoryId: 'najd_central',
    relatedChapterIds: ['ch3-overview', 'appendix-cards-1-13'],
    contextBn: 'বনু গাতফান ও বনু হানিফা : খন্দকের কৌশল, সুমামা (রা.)-এর অবরোধ ও ইয়ামামা — ৬টি টীকা (কার্ড #১৩)।',
    contextEn: 'Banu Ghatafan & Hanifa: Khandaq deception, Thumamah boycott & Yamamah — 6 footnotes (Card #13).',
  },
};
