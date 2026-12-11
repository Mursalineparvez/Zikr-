/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type QurayshClanColorId =
  | 'hashim'
  | 'muttalib'
  | 'abde_shams'
  | 'nawfal'
  | 'asad'
  | 'abduddar'
  | 'zuhrah'
  | 'taym'
  | 'makhzum'
  | 'adi'
  | 'jumah'
  | 'sahm'
  | 'amir'
  | 'harith';

export interface QurayshClanLegendItem {
  id: QurayshClanColorId;
  nameBn: string;
  accentHex: string;
  dayBgHex: string;
  dayBorderHex: string;
  nightBgHex: string;
  nightBorderHex: string;
}

export interface QurayshBookMeta {
  titleBn: string;
  subtitleBn: string;
  taglineBn: string;
  seriesBn: string;
  authorBn: string;
  publisherBn: string;
  publishedDateBn: string;
  website: string;
  whatsapp: string;
  colophonNoteBn: string;
  pdfPath: string;
  totalPages: number;
}

export interface QurayshTocEntry {
  chapterId: string;
  labelBn: string;
  titleBn: string;
  pageBn: string;
}

export interface QurayshFootnote {
  num: number;
  numBn: string;
  text: string;
}

export type QurayshDiagramId =
  | 'genealogy_24'
  | 'fig_1_1'
  | 'fig_2_1'
  | 'fig_3_1'
  | 'fig_4_1'
  | 'alliance_split_5_3'
  | 'fig_6_1'
  | 'fig_7_1'
  | 'siqaya_chain'
  | 'hizaba_chain'
  | 'boycott_box'
  | 'fig_9_1';

export interface QurayshClanCard {
  id: QurayshClanColorId;
  nameBn: string;
  nameAr: string;
  ancestorBn: string;
  campBn?: string;
  neighborhoodBn?: string;
  positionOrFeatureBn: string;
  alliesBn?: string;
  rivalsBn?: string;
  muslimsBn: string;
  opponentsBn?: string;
  hanifBn?: string;
  badrKilledBn?: string;
  sourcesBn: string;
  relatedChapters: number[];
}

export interface QurayshQuoteBlock {
  type: 'quote';
  arabicParts?: string[];
  bengali: string;
}

export interface QurayshBoxBlock {
  type: 'box';
  variant: 'gold' | 'purple' | 'blue' | 'slate';
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface QurayshListBlock {
  type: 'list';
  style: 'bullet' | 'numbered';
  items: Array<{
    lead?: string;
    text: string;
  }>;
}

export interface QurayshTableBlock {
  type: 'table';
  variant?: 'default' | 'colophon' | 'timeline' | 'glossary' | 'bibliography';
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface QurayshDiagramBlock {
  type: 'diagram';
  diagramId: QurayshDiagramId;
  caption?: string;
}

export interface QurayshParagraphBlock {
  type: 'paragraph';
  text: string;
}

export interface QurayshSubheadingBlock {
  type: 'subheading';
  text: string;
}

export interface QurayshSummaryBlock {
  type: 'summary';
  title: string;
  bullets: string[];
}

export interface QurayshClanCardsBlock {
  type: 'clan_cards';
  cards: QurayshClanCard[];
}

export interface QurayshCaseStudiesBlock {
  type: 'case_studies';
  items: Array<{
    title: string;
    clanId: QurayshClanColorId;
    paragraphs: string[];
  }>;
}

export interface QurayshColorLegendBlock {
  type: 'color_legend';
}

export interface QurayshTocGridBlock {
  type: 'toc_grid';
}

export type QurayshContentBlock =
  | QurayshParagraphBlock
  | QurayshSubheadingBlock
  | QurayshQuoteBlock
  | QurayshBoxBlock
  | QurayshListBlock
  | QurayshTableBlock
  | QurayshDiagramBlock
  | QurayshSummaryBlock
  | QurayshClanCardsBlock
  | QurayshCaseStudiesBlock
  | QurayshColorLegendBlock
  | QurayshTocGridBlock;

export interface QurayshSection {
  id: string;
  numberLabelBn?: string;
  titleBn: string;
  blocks: QurayshContentBlock[];
}

export interface QurayshChapter {
  id: string;
  orderNo: number;
  badgeTextBn: string;
  kindLabelBn: string;
  titleBn: string;
  subtitleAr?: string;
  pageRangeBn: string;
  introBlocks: QurayshContentBlock[];
  sections: QurayshSection[];
  summary?: QurayshSummaryBlock;
  footnotes: QurayshFootnote[];
}
