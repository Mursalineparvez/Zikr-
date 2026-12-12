export * from './sahabiderHajjTypes';
export * from './sahabiderHajjIntroAndAppendices';
import { SAHABIDER_HAJJ_EVENTS_PART_1 } from './sahabiderHajjEventsPart1';
import { SAHABIDER_HAJJ_EVENTS_PART_2 } from './sahabiderHajjEventsPart2';
import { SAHABIDER_HAJJ_EVENTS_PART_3 } from './sahabiderHajjEventsPart3';
import {
  SAHABIDER_HAJJ_CHAPTERS,
  SAHABIDER_HAJJ_METADATA,
} from './sahabiderHajjIntroAndAppendices';
import type { SahabiHajjEvent } from './sahabiderHajjTypes';

export const SAHABIDER_HAJJ_EVENTS: SahabiHajjEvent[] = [
  ...SAHABIDER_HAJJ_EVENTS_PART_1,
  ...SAHABIDER_HAJJ_EVENTS_PART_2,
  ...SAHABIDER_HAJJ_EVENTS_PART_3,
];

export function getSahabiHajjEventById(id: number): SahabiHajjEvent | undefined {
  return SAHABIDER_HAJJ_EVENTS.find((ev) => ev.id === id);
}

export function getEventsForChapter(chapterNumber: number): SahabiHajjEvent[] {
  return SAHABIDER_HAJJ_EVENTS.filter((ev) => ev.chapterNumber === chapterNumber);
}

export function searchSahabiderHajjEvents(query: string): SahabiHajjEvent[] {
  const q = query.trim().toLowerCase();
  if (!q) return SAHABIDER_HAJJ_EVENTS;
  return SAHABIDER_HAJJ_EVENTS.filter((ev) => {
    if (ev.titleBn.toLowerCase().includes(q)) return true;
    if (ev.numberBn.includes(q) || String(ev.id) === q) return true;
    if (ev.sourceRefBn.toLowerCase().includes(q)) return true;
    if (ev.masalah && ev.masalah.textBn.toLowerCase().includes(q)) return true;
    return ev.blocks.some((b) => {
      if (b.type === 'arabicQuote') {
        return (
          b.arabic.toLowerCase().includes(q) ||
          b.translationBn.toLowerCase().includes(q) ||
          (b.sourceRefBn || '').toLowerCase().includes(q)
        );
      }
      return b.textBn.toLowerCase().includes(q);
    });
  });
}

export function formatSahabiEventPlainText(ev: SahabiHajjEvent): string {
  const ch = SAHABIDER_HAJJ_CHAPTERS.find((c) => c.number === ev.chapterNumber);
  const lines: string[] = [
    `${SAHABIDER_HAJJ_METADATA.bookTitleBn} — ${ch ? `${ch.labelBn}: ${ch.titleBn}` : ''}`,
    `ঘটনা ${ev.numberBn}: ${ev.titleBn}`,
    '',
  ];
  for (const b of ev.blocks) {
    if (b.type === 'arabicQuote') {
      lines.push(b.arabic);
      if (b.translationBn) lines.push(b.translationBn);
      if (b.sourceRefBn) lines.push(b.sourceRefBn);
      lines.push('');
    } else if (b.type === 'note') {
      lines.push(`[টীকা] ${b.textBn}`);
      lines.push('');
    } else {
      lines.push(b.textBn);
      lines.push('');
    }
  }
  if (ev.masalah) {
    lines.push(`মাসআলা (${ev.masalah.numberBn}): ${ev.masalah.textBn}`);
    lines.push('');
  }
  if (ev.sourceRefBn) {
    lines.push(`সূত্র: ${ev.sourceRefBn}`);
  }
  return lines.join('\n');
}
