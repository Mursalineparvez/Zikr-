/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AllGotroCategoryId =
  | 'quraysh'
  | 'ansar'
  | 'madinah_jewish'
  | 'hijaz_taif'
  | 'najd_central'
  | 'south_yemen'
  | 'north_sham';

export interface AllGotroCategoryLegendItem {
  id: AllGotroCategoryId;
  nameBn: string;
  nameEn: string;
  accentHex: string;
  dayBgHex: string;
  dayBorderHex: string;
  nightBgHex: string;
  nightBorderHex: string;
}

export interface AllGotroBookMeta {
  titleBn: string;
  titleAr: string;
  subtitleBn: string;
  taglineBn: string;
  seriesBn: string;
  authorBn: string;
  publisherBn: string;
  publishedDateBn: string;
  website: string;
  whatsapp: string;
  pdfPath: string;
  totalPages: number;
}

export interface AllGotroTocEntry {
  chapterId: string;
  groupBn: string;
  labelBn: string;
  titleBn: string;
  pageBn: string;
}

export interface AllGotroFootnote {
  num: number;
  numBn: string;
  text: string;
}

export type AllGotroDiagramId =
  | 'makkah_10_table'
  | 'banu_hashim_tree'
  | 'azd_ansar_tree'
  | 'madinah_jewish_forts'
  | 'ch3_regional_overview'
  | 'appendix_stats_bars';

export interface AllGotroReferenceCard {
  index: number;
  id: string;
  categoryId: AllGotroCategoryId;
  categoryLabelBn: string;
  nameBn: string;
  regionBn: string;
  roleOrContextBn?: string;
  significanceBn: string;
  subClansNoteBn?: string;
  sahabaBn: string[];
  historicalBn?: string[];
  negativeBn?: string[];
  totalCountBn?: string;
  sourcesBn: string;
  relatedChapterId: string;
}

export interface AllGotroParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface AllGotroSubheadingBlock {
  type: 'subheading';
  text: string;
}

export interface AllGotroQuoteBlock {
  type: 'quote';
  arabic?: string;
  bengali: string;
  source?: string;
}

export interface AllGotroBoxBlock {
  type: 'box';
  variant: 'gold' | 'emerald' | 'blue' | 'slate';
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AllGotroListBlock {
  type: 'list';
  style: 'bullet' | 'numbered';
  items: Array<{
    lead?: string;
    text: string;
  }>;
}

export interface AllGotroTableBlock {
  type: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface AllGotroDiagramBlock {
  type: 'diagram';
  diagramId: AllGotroDiagramId;
  caption?: string;
}

export interface AllGotroCardsBlock {
  type: 'gotro_cards';
  cards: AllGotroReferenceCard[];
}

export interface AllGotroCategoryLegendBlock {
  type: 'category_legend';
}

export interface AllGotroTocGridBlock {
  type: 'toc_grid';
}

export interface AllGotroSummaryBlock {
  type: 'summary';
  title: string;
  bullets: string[];
}

export type AllGotroContentBlock =
  | AllGotroParagraphBlock
  | AllGotroSubheadingBlock
  | AllGotroQuoteBlock
  | AllGotroBoxBlock
  | AllGotroListBlock
  | AllGotroTableBlock
  | AllGotroDiagramBlock
  | AllGotroCardsBlock
  | AllGotroCategoryLegendBlock
  | AllGotroTocGridBlock
  | AllGotroSummaryBlock;

export interface AllGotroSection {
  id: string;
  numberLabelBn?: string;
  titleBn: string;
  titleAr?: string;
  blocks: AllGotroContentBlock[];
}

export interface AllGotroChapter {
  id: string;
  orderNo: number;
  groupKey: 'intro' | 'ch1' | 'ch2' | 'ch3' | 'appendix';
  groupLabelBn: string;
  badgeTextBn: string;
  kindLabelBn: string;
  titleBn: string;
  subtitleAr?: string;
  pageRangeBn: string;
  introBlocks: AllGotroContentBlock[];
  sections: AllGotroSection[];
  summary?: AllGotroSummaryBlock;
  footnotes: AllGotroFootnote[];
}

export interface AllGotroClanMappingEntry {
  monographChapterId: string;
  appendixCardIndex?: number;
  categoryId: AllGotroCategoryId;
  relatedChapterIds: string[];
  contextBn: string;
  contextEn: string;
}
