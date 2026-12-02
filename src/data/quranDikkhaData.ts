import {
  BOOK_METADATA,
  WRITING_STROKES_12,
  HAND_FINGER_MAKHRAJ,
  HARAKAT_POEM_LINES,
  DIKKHA_LESSONS_PART1,
} from './quranDikkhaDataPart1';
import {
  DIKKHA_LESSONS_PART2,
  QURAN_STOP_SIGNS,
} from './quranDikkhaDataPart2';
import {
  CORE_128_WORDS_40_PERCENT,
  MAKHRAJ_AND_SIFAT_CHART,
  SURAH_PRACTICE_UNITS,
} from './quranDikkhaDataPart3';
import { DikkhaLesson } from './quranDikkhaTypes';

export * from './quranDikkhaTypes';
export {
  BOOK_METADATA,
  WRITING_STROKES_12,
  HAND_FINGER_MAKHRAJ,
  HARAKAT_POEM_LINES,
  QURAN_STOP_SIGNS,
  CORE_128_WORDS_40_PERCENT,
  MAKHRAJ_AND_SIFAT_CHART,
  SURAH_PRACTICE_UNITS,
};

export const ALL_DIKKHA_LESSONS: DikkhaLesson[] = [
  ...DIKKHA_LESSONS_PART1,
  ...DIKKHA_LESSONS_PART2,
];

export const DIKKHA_PARTS_META = [
  {
    id: 'all' as const,
    labelBn: 'সকল পাঠ (৫০)',
    labelEn: 'All Lessons (50)',
    descBn: 'বর্ণমালা, হারাকাত ও পূর্ণাঙ্গ তাজউঈদ কোর্স',
  },
  {
    id: 'part1' as const,
    labelBn: '১ম অংশ: বর্ণমালা (১–১২)',
    labelEn: 'Part 1: Alphabet (1–12)',
    descBn: 'মাখরাজ ভিত্তিক অক্ষর ও যুক্ত রূপ',
  },
  {
    id: 'part2' as const,
    labelBn: '২য় অংশ: হারাকাত (১৩–৩৭)',
    labelEn: 'Part 2: Harakat & Madd (13–37)',
    descBn: 'যবর-যের-পেশ, মাদ্দ, সুকূন, তানউইন, শাদ্দাহ',
  },
  {
    id: 'part3' as const,
    labelBn: '৩য় অংশ: তাজউঈদ (৩৮–৫০)',
    labelEn: 'Part 3: Tajweed Rules (38–50)',
    descBn: 'শামসী-কামারী, নূন-মীম সাকিন, রা, ওয়াকফ',
  },
];
