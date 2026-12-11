/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  BookChapter,
  BookContentBlock,
  BookPartMeta,
  RASULER_SOMOYE_PRITHIBI_META,
  RASULER_SOMOYE_PRITHIBI_PARTS,
} from './rasulerSomoyePrithibiTypes';
import { RASULER_SOMOYE_PRITHIBI_VOL1 } from './rasulerSomoyePrithibiVol1';
import { RASULER_SOMOYE_PRITHIBI_VOL2 } from './rasulerSomoyePrithibiVol2';
import { RASULER_SOMOYE_PRITHIBI_VOL3 } from './rasulerSomoyePrithibiVol3';
import { RASULER_SOMOYE_PRITHIBI_VOL4 } from './rasulerSomoyePrithibiVol4';

export { RASULER_SOMOYE_PRITHIBI_META, RASULER_SOMOYE_PRITHIBI_PARTS };
export * from './rasulerSomoyePrithibiTypes';

export const RASULER_SOMOYE_PRITHIBI_CHAPTERS: BookChapter[] = [
  ...RASULER_SOMOYE_PRITHIBI_VOL1,
  ...RASULER_SOMOYE_PRITHIBI_VOL2,
  ...RASULER_SOMOYE_PRITHIBI_VOL3,
  ...RASULER_SOMOYE_PRITHIBI_VOL4,
];

export function getBookChapterById(id: string): BookChapter | undefined {
  return RASULER_SOMOYE_PRITHIBI_CHAPTERS.find((c) => c.id === id);
}

export function getBookChapterByOrder(orderNo: number): BookChapter | undefined {
  return RASULER_SOMOYE_PRITHIBI_CHAPTERS.find((c) => c.orderNo === orderNo);
}

export function getPartForChapter(chapter: BookChapter): BookPartMeta {
  return (
    RASULER_SOMOYE_PRITHIBI_PARTS.find((p) => p.id === chapter.partId) ||
    RASULER_SOMOYE_PRITHIBI_PARTS[0]
  );
}

export function getFirstChapterForPart(partId: string): BookChapter | undefined {
  const part = RASULER_SOMOYE_PRITHIBI_PARTS.find((p) => p.id === partId);
  if (!part || part.chapterIds.length === 0) return undefined;
  return getBookChapterById(part.chapterIds[0]);
}

export function extractBlockPlainText(block: BookContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.text;
    case 'subheading':
      return `\n### ${block.text}`;
    case 'bullets': {
      const lines = block.items.map((item, idx) => {
        const prefix = block.ordered ? `${idx + 1}.` : '•';
        return item.lead ? `${prefix} ${item.lead} : ${item.text}` : `${prefix} ${item.text}`;
      });
      return (block.title ? `${block.title}\n` : '') + lines.join('\n');
    }
    case 'table': {
      const head = `| ${block.headers.join(' | ')} |`;
      const body = block.rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
      return [block.title, head, body, block.footnote].filter(Boolean).join('\n');
    }
    case 'scripture':
      return [block.arabic, block.translation, `— ${block.source}`].filter(Boolean).join('\n');
    case 'callout': {
      const parts: string[] = [];
      if (block.title) parts.push(`[${block.title}]`);
      if (block.arabicInline) parts.push(block.arabicInline);
      if (block.paragraphs) parts.push(...block.paragraphs);
      if (block.bullets) {
        parts.push(
          ...block.bullets.map((b) => (b.lead ? `• ${b.lead} : ${b.text}` : `• ${b.text}`))
        );
      }
      if (block.table) {
        parts.push(`| ${block.table.headers.join(' | ')} |`);
        parts.push(...block.table.rows.map((r) => `| ${r.join(' | ')} |`));
      }
      if (block.footnote) parts.push(block.footnote);
      return parts.join('\n');
    }
    case 'timeline':
      return block.items
        .map((it) =>
          [it.period, it.title, it.description].filter(Boolean).join(' — ')
        )
        .join('\n');
    case 'flowchain':
      return block.chains
        .map((ch) => {
          const steps = ch.nodes
            .map((n) => (n.subtitle ? `${n.title} (${n.subtitle})` : n.title))
            .join(' → ');
          return [ch.title, steps, ch.result ? `ফল : ${ch.result}` : '', ch.caption]
            .filter(Boolean)
            .join('\n');
        })
        .join('\n\n');
    case 'questions':
      return block.groups
        .map(
          (g) =>
            `${g.partTitle}\n` + g.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')
        )
        .join('\n\n');
    case 'note':
      return block.text;
    default:
      return '';
  }
}

export function formatBookChapterAsText(chapter: BookChapter): string {
  const parts: string[] = [
    `${chapter.codeBn} : ${chapter.titleBn}`,
    chapter.subtitleBn,
    chapter.pageRangeBn,
  ];
  if (chapter.coreSummaryBn) {
    parts.push(`\n[মূল কথা]\n${chapter.coreSummaryBn}`);
  }
  chapter.sections.forEach((sec) => {
    parts.push(`\n◆ ${sec.titleBn}`);
    sec.blocks.forEach((blk) => {
      const txt = extractBlockPlainText(blk);
      if (txt) parts.push(txt);
    });
  });
  if (chapter.closingNoteBn) {
    parts.push(`\n${chapter.closingNoteBn}`);
  }
  return parts.join('\n');
}

export function formatFullBookAsText(): string {
  const header = [
    RASULER_SOMOYE_PRITHIBI_META.elevatedTitleBn,
    RASULER_SOMOYE_PRITHIBI_META.bookSubtitleBn,
    RASULER_SOMOYE_PRITHIBI_META.spanDescriptionBn,
    RASULER_SOMOYE_PRITHIBI_META.publisherNoteBn,
    `ওয়েবসাইট: ${RASULER_SOMOYE_PRITHIBI_META.website} | যোগাযোগ: WhatsApp ${RASULER_SOMOYE_PRITHIBI_META.whatsapp}`,
    RASULER_SOMOYE_PRITHIBI_META.symbolLegendBn,
  ].join('\n');

  const body = RASULER_SOMOYE_PRITHIBI_CHAPTERS.map((ch) => formatBookChapterAsText(ch)).join(
    '\n\n========================================\n\n'
  );
  return `${header}\n\n========================================\n\n${body}`;
}

export function getBookSearchableText(chapter: BookChapter): string {
  return [
    chapter.codeBn,
    chapter.partLabelBn,
    chapter.titleBn,
    chapter.subtitleBn,
    chapter.pageRangeBn,
    chapter.coreSummaryBn || '',
    chapter.closingNoteBn || '',
    ...chapter.sections.flatMap((s) => [
      s.titleBn,
      ...s.blocks.map((b) => extractBlockPlainText(b)),
    ]),
  ]
    .join(' ')
    .toLowerCase();
}
