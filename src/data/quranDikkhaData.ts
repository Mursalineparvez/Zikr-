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
} from './quranDikkhaDataPart3';
import {
  CORE_SIFAT_4_TPI,
  LESSON_ENRICHMENTS_MAP,
  LETTER_STROKE_FORMULAS,
  MAKHRAJ_TEST_WORDS,
  PDF_COURSE_OVERVIEW,
} from './quranDikkhaDataEnrichment';
import { EXPANDED_SURAH_PRACTICE_UNITS } from './quranDikkhaSurahsExpanded';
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
  PDF_COURSE_OVERVIEW,
  CORE_SIFAT_4_TPI,
  MAKHRAJ_TEST_WORDS,
  LETTER_STROKE_FORMULAS,
};

export const SURAH_PRACTICE_UNITS = EXPANDED_SURAH_PRACTICE_UNITS;

const RAW_LESSONS: DikkhaLesson[] = [
  ...DIKKHA_LESSONS_PART1,
  ...DIKKHA_LESSONS_PART2,
];

export const ALL_DIKKHA_LESSONS: DikkhaLesson[] = RAW_LESSONS.map((lesson) => {
  const patch = LESSON_ENRICHMENTS_MAP[lesson.id];
  if (!patch) return lesson;
  return {
    ...lesson,
    drillNoteBn: patch.drillNoteBn ?? lesson.drillNoteBn,
    keyTakeawaysBn: patch.keyTakeawaysBn
      ? [...(lesson.keyTakeawaysBn || []), ...patch.keyTakeawaysBn]
      : lesson.keyTakeawaysBn,
    tajweedRules: patch.tajweedRules ?? lesson.tajweedRules,
    comparisonRows: patch.comparisonRows ?? lesson.comparisonRows,
    quiz: patch.quiz ?? lesson.quiz,
  };
});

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
