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
