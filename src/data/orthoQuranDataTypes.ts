export interface Word320Entry {
  rank: number;
  ar: string;
  pos: 'n' | 'v' | 'p' | 'pn' | 'adj';
  meaningBn: string;
  exampleAr: string;
  examplePronBn?: string;
  exampleTransBn: string;
  ref: string;
  count: number;
  cumPercent: string;
}

export interface BnArWordForm {
  ar: string;
  pos?: string;
  meaningBn: string;
  ref: string;
  count: string;
  noteBn?: string;
}

export interface BnArFamily {
  id: string;
  banglaWord: string;
  hintBn?: string;
  totalCount: number;
  volume: 1 | 2;
  forms: BnArWordForm[];
}

export interface ArabicRootDerived {
  ar: string;
  posNote?: string;
  meaningBn: string;
  exampleAr: string;
  exampleTransBn: string;
  ref: string;
  count: string;
}

export interface ArabicRootUnit {
  id: string;
  num: number;
  rootLetters: string;
  rootNamesBn: string;
  coreMeaningBn: string;
  totalCount: number;
  introBn?: string;
  derived: ArabicRootDerived[];
}

export interface GrammarCell {
  ar: string;
  pronBn?: string;
  meaningBn: string;
  tag?: string;
}

export interface WordByWordToken {
  ar: string;
  bn: string;
  clueBn?: string;
}

export interface WordByWordSegment {
  arabicFull: string;
  translationBn: string;
  grammarCluesBn: string[];
  tokens: WordByWordToken[];
}

export interface OrthoSurahNamazUnit {
  id: string;
  category: 'surah' | 'namaz';
  titleBn: string;
  titleAr?: string;
  refBn: string;
  introBn: string;
  vocabBefore?: { ar: string; meaningBn: string; count?: string }[];
  segments: WordByWordSegment[];
}

export interface PrepositionGroup {
  id: string;
  titleBn: string;
  subtitleBn: string;
  items: {
    ar: string;
    meaningBn: string;
    count?: string;
    noteBn?: string;
  }[];
}

export interface OrthoCourseOverview {
  titleBn: string;
  editionBn: string;
  authorBn: string;
  publisherBn: string;
  stats: { labelBn: string; valueBn: string; detailBn: string }[];
  methodologyPointsBn: string[];
  royalWeRuleBn: string;
  referencesBn: { titleBn: string; detailBn: string }[];
}

export interface VerbFormGuideItem {
  formNumBn: string;
  patternAr: string;
  meaningShiftBn: string;
  rootAr: string;
  baseVerbAr: string;
  baseMeaningBn: string;
  derivedVerbAr: string;
  derivedMeaningBn: string;
  quranRef: string;
}

export interface OrthoGrammarQuizQuestion {
  id: string;
  topicBn: string;
  promptBn: string;
  promptAr?: string;
  optionsBn: string[];
  correctIdx: number;
  explanationBn: string;
}

