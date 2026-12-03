export type DikkhaPartId = 'part1' | 'part2' | 'part3';

export interface WritingStroke {
  id: number;
  nameBn: string;
  nameEn: string;
  symbol: string;
  descBn: string;
  examples: string[];
}

export interface FingerMakhrajGroup {
  id: string;
  fingerNumber: number;
  fingerNameBn: string;
  organBn: string;
  organEn: string;
  colorClass: string;
  accentHex: string;
  rhymeLineBn: string;
  letters: {
    char: string;
    nameBn: string;
    makhrajPointBn: string;
    tipBn: string;
  }[];
}

export interface LetterBreakdown {
  char: string;
  nameBn: string;
  nameAr: string;
  pronunciationBn: string;
  visualStoryBn: string;
  makhrajBn: string;
  fullForms: string[];
  connectedForms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  noLeftConnect?: boolean;
  heavyLetter?: boolean;
  strokesUsed?: string;
}

export interface WordDrillItem {
  ar: string;
  bn?: string;
  ruleTag?: string;
  highlight?: string;
}

export interface TajweedRuleCard {
  titleBn: string;
  subtitleBn?: string;
  badgeBn?: string;
  descriptionBn: string;
  triggerLetters?: string[];
  examples: WordDrillItem[];
}

export interface DikkhaQuizItem {
  questionBn: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationBn: string;
}

export interface DikkhaLesson {
  id: string;
  lessonNum: number;
  part: DikkhaPartId;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  pdfPageRef: string;
  cumulativeWords?: number;
  quranSharePercent?: number;
  summaryBn: string;
  keyTakeawaysBn?: string[];
  tpiCueBn?: string;
  letters?: LetterBreakdown[];
  wordDrills?: WordDrillItem[];
  drillNoteBn?: string;
  tajweedRules?: TajweedRuleCard[];
  comparisonRows?: {
    colA: string;
    colB: string;
    noteBn?: string;
  }[];
  quiz?: DikkhaQuizItem[];
}

export interface StopSignItem {
  id: string;
  symbol: string;
  nameBn: string;
  nameAr: string;
  actionBn: string;
  meaningBn: string;
  exampleAr?: string;
  exampleRef?: string;
}

export interface SurahWordAnalysis {
  wordAr: string;
  makhrajLetters?: string;
  makhrajNoteBn: string;
  tajweedRuleBn: string;
  threeSSNote?: string;
  ruleCategory: 'heavy' | 'madd' | 'ghunnah' | 'ikhfa' | 'idgham' | 'qalqalah' | 'izhar' | 'waqf' | 'normal';
}

export interface SurahAyahPractice {
  ayahNum: string;
  arabicFull: string;
  words: SurahWordAnalysis[];
}

export interface SurahPracticeUnit {
  id: string;
  order: number;
  surahNameBn: string;
  surahNameAr: string;
  surahRef: string;
  focusRuleBn: string;
  wordsCountBadge?: string;
  ayahs: SurahAyahPractice[];
}

export interface CoreWordGroup {
  id: string;
  titleBn: string;
  totalOccurrencesBn: string;
  words: { ar: string; bn: string }[];
}

export interface MakhrajSifaPoint {
  id: string;
  zoneBn: string;
  organBn: string;
  letters: string[];
  detailsBn: string;
}

export interface CoreSifaItem {
  id: string;
  termAr: string;
  termBn: string;
  meaningBn: string;
  letters: string[];
  actionTipBn: string;
  tpiGestureBn: string;
  examples: { ar: string; bn: string }[];
}

export interface PdfCourseOverview {
  titleBn: string;
  titleEn: string;
  editionBn: string;
  authorBn: string;
  bangladeshEditionBn: string;
  academyLinkLabel: string;
  hadiths: {
    sourceBn: string;
    arabic?: string;
    textBn: string;
  }[];
  roadmapMilestones: {
    labelBn: string;
    metricBn: string;
    detailBn: string;
  }[];
  historicalTimeline: {
    year: string;
    eventBn: string;
  }[];
  salientFeaturesCategories: {
    categoryBn: string;
    pointsBn: string[];
  }[];
  makhrajPoemFeaturesBn: string[];
  practicalLabTipBn: string;
}

export interface LessonEnrichmentPatch {
  drillNoteBn?: string;
  keyTakeawaysBn?: string[];
  tajweedRules?: TajweedRuleCard[];
  comparisonRows?: {
    colA: string;
    colB: string;
    noteBn?: string;
  }[];
  quiz?: DikkhaQuizItem[];
}

