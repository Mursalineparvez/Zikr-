/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RichEventChronicle {
  y: number;
  backgroundBn: string;
  backgroundEn: string;
  detailedStoryBn: string;
  detailedStoryEn: string;
  impactBn: string;
  impactEn: string;
  stepsBn: string[];
  stepsEn: string[];
  figuresBn: string[];
  figuresEn: string[];
  exactSourceBn: string;
  exactSourceEn: string;
  quranRef?: {
    arabic: string;
    translationBn: string;
    translationEn: string;
    surah: string;
  };
  hadithRef?: {
    arabicSnippet?: string;
    textBn: string;
    textEn: string;
    source: string;
  };
  books?: Array<{
    titleBn: string;
    titleEn: string;
    authorBn: string;
    authorEn: string;
    eraBn: string;
    eraEn: string;
  }>;
  lessonsBn?: string[];
  lessonsEn?: string[];
  takeawayBn?: string;
  takeawayEn?: string;
}
