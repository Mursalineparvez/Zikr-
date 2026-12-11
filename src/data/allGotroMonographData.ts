/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from './allGotroMonographTypes';
export {
  ALL_GOTRO_BOOK_META,
  ALL_GOTRO_CATEGORY_LEGEND,
  ALL_GOTRO_CATEGORY_LEGEND_MAP,
  ALL_GOTRO_TOC_LIST,
  ALL_GOTRO_INTRO,
  ALL_GOTRO_CH1_OVERVIEW,
  ALL_GOTRO_SEC_1_1,
  ALL_GOTRO_SEC_1_2,
  ALL_GOTRO_SEC_1_3,
  ALL_GOTRO_SEC_1_4,
  ALL_GOTRO_SEC_1_5,
  ALL_GOTRO_SEC_1_6,
  ALL_GOTRO_SEC_1_7,
  ALL_GOTRO_SEC_1_8,
} from './allGotroMonographPart1';
export {
  ALL_GOTRO_CH2_OVERVIEW,
  ALL_GOTRO_SEC_2_1,
  ALL_GOTRO_SEC_2_2,
  ALL_GOTRO_SEC_2_3,
} from './allGotroMonographPart2';
export {
  ALL_GOTRO_CH3_OVERVIEW,
  ALL_GOTRO_SEC_3_1,
  ALL_GOTRO_SEC_3_2,
  ALL_GOTRO_SEC_3_3,
  ALL_GOTRO_SEC_3_4,
  ALL_GOTRO_SEC_3_5,
  ALL_GOTRO_SEC_3_6,
} from './allGotroMonographPart3';
export {
  ALL_40_GOTRO_CARDS,
  ALL_GOTRO_APPENDIX_STATS,
  ALL_GOTRO_APPENDIX_CARDS_1_13,
  ALL_GOTRO_APPENDIX_CARDS_14_40,
  ALL_GOTRO_CLAN_TO_MONOGRAPH_MAP,
} from './allGotroMonographPart4';

import {
  ALL_GOTRO_BOOK_META,
  ALL_GOTRO_INTRO,
  ALL_GOTRO_CH1_OVERVIEW,
  ALL_GOTRO_SEC_1_1,
  ALL_GOTRO_SEC_1_2,
  ALL_GOTRO_SEC_1_3,
  ALL_GOTRO_SEC_1_4,
  ALL_GOTRO_SEC_1_5,
  ALL_GOTRO_SEC_1_6,
  ALL_GOTRO_SEC_1_7,
  ALL_GOTRO_SEC_1_8,
} from './allGotroMonographPart1';
import {
  ALL_GOTRO_CH2_OVERVIEW,
  ALL_GOTRO_SEC_2_1,
  ALL_GOTRO_SEC_2_2,
  ALL_GOTRO_SEC_2_3,
} from './allGotroMonographPart2';
import {
  ALL_GOTRO_CH3_OVERVIEW,
  ALL_GOTRO_SEC_3_1,
  ALL_GOTRO_SEC_3_2,
  ALL_GOTRO_SEC_3_3,
  ALL_GOTRO_SEC_3_4,
  ALL_GOTRO_SEC_3_5,
  ALL_GOTRO_SEC_3_6,
} from './allGotroMonographPart3';
import {
  ALL_GOTRO_APPENDIX_STATS,
  ALL_GOTRO_APPENDIX_CARDS_1_13,
  ALL_GOTRO_APPENDIX_CARDS_14_40,
} from './allGotroMonographPart4';
import type { AllGotroChapter, AllGotroContentBlock } from './allGotroMonographTypes';

export const ALL_GOTRO_ALL_CHAPTERS: AllGotroChapter[] = [
  ALL_GOTRO_INTRO,
  ALL_GOTRO_CH1_OVERVIEW,
  ALL_GOTRO_SEC_1_1,
  ALL_GOTRO_SEC_1_2,
  ALL_GOTRO_SEC_1_3,
  ALL_GOTRO_SEC_1_4,
  ALL_GOTRO_SEC_1_5,
  ALL_GOTRO_SEC_1_6,
  ALL_GOTRO_SEC_1_7,
  ALL_GOTRO_SEC_1_8,
  ALL_GOTRO_CH2_OVERVIEW,
  ALL_GOTRO_SEC_2_1,
  ALL_GOTRO_SEC_2_2,
  ALL_GOTRO_SEC_2_3,
  ALL_GOTRO_CH3_OVERVIEW,
  ALL_GOTRO_SEC_3_1,
  ALL_GOTRO_SEC_3_2,
  ALL_GOTRO_SEC_3_3,
  ALL_GOTRO_SEC_3_4,
  ALL_GOTRO_SEC_3_5,
  ALL_GOTRO_SEC_3_6,
  ALL_GOTRO_APPENDIX_STATS,
  ALL_GOTRO_APPENDIX_CARDS_1_13,
  ALL_GOTRO_APPENDIX_CARDS_14_40,
];

export const getAllGotroChapterById = (chapterId: string): AllGotroChapter =>
  ALL_GOTRO_ALL_CHAPTERS.find((c) => c.id === chapterId) || ALL_GOTRO_INTRO;

export const stripAllGotroFootnoteTokens = (text: string): string =>
  text.replace(/\{\{fn:([০-৯\d]+)\}\}/g, '[$1]');

const extractBlockPlainText = (block: AllGotroContentBlock): string => {
  switch (block.type) {
    case 'paragraph':
    case 'subheading':
      return stripAllGotroFootnoteTokens(block.text);
    case 'quote':
      return [block.arabic, stripAllGotroFootnoteTokens(block.bengali), block.source].filter(Boolean).join('\n');
    case 'box':
      return [
        block.title,
        ...block.paragraphs.map(stripAllGotroFootnoteTokens),
        ...(block.bullets || []).map((b) => `• ${stripAllGotroFootnoteTokens(b)}`),
      ].join('\n');
    case 'list':
      return block.items
        .map((it, idx) =>
          `${block.style === 'numbered' ? `${idx + 1}. ` : '• '}${it.lead ? `${it.lead} ` : ''}${stripAllGotroFootnoteTokens(it.text)}`
        )
        .join('\n');
    case 'table':
      return [
        block.caption || '',
        block.headers.join(' | '),
        ...block.rows.map((r) => r.join(' | ')),
      ]
        .filter(Boolean)
        .join('\n');
    case 'diagram':
      return block.caption || '';
    case 'summary':
      return [block.title, ...block.bullets.map((b) => `• ${b}`)].join('\n');
    case 'gotro_cards':
      return block.cards
        .map((c) =>
          [
            `#${c.index} ${c.nameBn} (${c.categoryLabelBn} · ${c.regionBn})`,
            c.significanceBn,
            c.sahabaBn.length ? `সাহাবি: ${c.sahabaBn.join(', ')}` : '',
            c.historicalBn?.length ? `ঐতিহাসিক চরিত্র: ${c.historicalBn.join(', ')}` : '',
            c.negativeBn?.length ? `নেতিবাচক চরিত্র: ${c.negativeBn.join(', ')}` : '',
            `সূত্র: ${c.sourcesBn}`,
          ]
            .filter(Boolean)
            .join('\n')
        )
        .join('\n\n');
    default:
      return '';
  }
};

export const formatAllGotroChapterAsText = (chapter: AllGotroChapter): string => {
  const lines: string[] = [
    ALL_GOTRO_BOOK_META.titleBn,
    `${chapter.badgeTextBn} : ${chapter.titleBn} (পৃ. ${chapter.pageRangeBn})`,
    '='.repeat(48),
    '',
  ];
  chapter.introBlocks.forEach((b) => {
    const t = extractBlockPlainText(b);
    if (t) lines.push(t, '');
  });
  chapter.sections.forEach((sec) => {
    lines.push(`${sec.numberLabelBn ? `${sec.numberLabelBn} ` : ''}${sec.titleBn}`);
    sec.blocks.forEach((b) => {
      const t = extractBlockPlainText(b);
      if (t) lines.push(t, '');
    });
  });
  if (chapter.footnotes.length > 0) {
    lines.push('--- টীকা ও তথ্যসূত্র ---');
    chapter.footnotes.forEach((fn) => {
      lines.push(`[${fn.numBn}] ${fn.text}`);
    });
  }
  return lines.join('\n');
};

export const formatFullAllGotroBookAsText = (): string =>
  ALL_GOTRO_ALL_CHAPTERS.map(formatAllGotroChapterAsText).join('\n\n' + '='.repeat(60) + '\n\n');

export interface AllGotroSearchResult {
  chapterId: string;
  chapterBadgeBn: string;
  chapterTitleBn: string;
  sectionId?: string;
  sectionTitleBn?: string;
  cardIndex?: number;
  snippet: string;
}

export const searchAllGotroMonograph = (query: string): AllGotroSearchResult[] => {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const results: AllGotroSearchResult[] = [];

  for (const ch of ALL_GOTRO_ALL_CHAPTERS) {
    const scanText = (text: string, sectionId?: string, sectionTitleBn?: string, cardIndex?: number) => {
      const clean = stripAllGotroFootnoteTokens(text);
      const lower = clean.toLowerCase();
      const idx = lower.indexOf(q);
      if (idx !== -1) {
        const start = Math.max(0, idx - 45);
        const end = Math.min(clean.length, idx + q.length + 100);
        const snippet = `${start > 0 ? '...' : ''}${clean.slice(start, end)}${end < clean.length ? '...' : ''}`;
        results.push({
          chapterId: ch.id,
          chapterBadgeBn: ch.badgeTextBn,
          chapterTitleBn: ch.titleBn,
          sectionId,
          sectionTitleBn,
          cardIndex,
          snippet,
        });
      }
    };

    if (ch.titleBn.toLowerCase().includes(q)) {
      scanText(ch.titleBn);
    }

    for (const block of ch.introBlocks) {
      if (block.type === 'gotro_cards') {
        for (const c of block.cards) {
          const combined = [
            `#${c.index} ${c.nameBn}`,
            c.regionBn,
            c.significanceBn,
            c.sahabaBn.join(', '),
            c.historicalBn?.join(', ') || '',
            c.negativeBn?.join(', ') || '',
            c.sourcesBn,
          ].join(' ');
          if (combined.toLowerCase().includes(q)) {
            scanText(combined, undefined, c.nameBn, c.index);
          }
        }
      } else {
        const txt = extractBlockPlainText(block);
        if (txt) scanText(txt);
      }
      if (results.length >= 40) return results;
    }

    for (const sec of ch.sections) {
      for (const block of sec.blocks) {
        const txt = extractBlockPlainText(block);
        if (txt) scanText(txt, sec.id, sec.titleBn);
        if (results.length >= 40) return results;
      }
    }
  }
  return results;
};
