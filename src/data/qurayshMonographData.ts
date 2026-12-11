/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from './qurayshMonographTypes';
import type {
  QurayshChapter,
  QurayshClanColorId,
  QurayshClanLegendItem,
  QurayshContentBlock,
} from './qurayshMonographTypes';
import {
  QURAYSH_BOOK_META,
  QURAYSH_COLOR_LEGEND,
  QURAYSH_TOC_LIST,
  QURAYSH_CHAPTER_INTRO,
  QURAYSH_CHAPTER_1,
  QURAYSH_CHAPTER_2,
  QURAYSH_CHAPTER_3,
} from './qurayshMonographPart1';
import {
  QURAYSH_CHAPTER_4,
  QURAYSH_CHAPTER_5,
  QURAYSH_CHAPTER_6,
} from './qurayshMonographPart2';
import {
  QURAYSH_CHAPTER_7,
  QURAYSH_CHAPTER_8,
} from './qurayshMonographPart3';
import {
  QURAYSH_CHAPTER_9,
  QURAYSH_CHAPTER_10,
  QURAYSH_CHAPTER_APPENDIX,
} from './qurayshMonographPart4';

export {
  QURAYSH_BOOK_META,
  QURAYSH_COLOR_LEGEND,
  QURAYSH_TOC_LIST,
  QURAYSH_CHAPTER_INTRO,
  QURAYSH_CHAPTER_1,
  QURAYSH_CHAPTER_2,
  QURAYSH_CHAPTER_3,
  QURAYSH_CHAPTER_4,
  QURAYSH_CHAPTER_5,
  QURAYSH_CHAPTER_6,
  QURAYSH_CHAPTER_7,
  QURAYSH_CHAPTER_8,
  QURAYSH_CHAPTER_9,
  QURAYSH_CHAPTER_10,
  QURAYSH_CHAPTER_APPENDIX,
};

export const QURAYSH_ALL_CHAPTERS: QurayshChapter[] = [
  QURAYSH_CHAPTER_INTRO,
  QURAYSH_CHAPTER_1,
  QURAYSH_CHAPTER_2,
  QURAYSH_CHAPTER_3,
  QURAYSH_CHAPTER_4,
  QURAYSH_CHAPTER_5,
  QURAYSH_CHAPTER_6,
  QURAYSH_CHAPTER_7,
  QURAYSH_CHAPTER_8,
  QURAYSH_CHAPTER_9,
  QURAYSH_CHAPTER_10,
  QURAYSH_CHAPTER_APPENDIX,
];

export const QURAYSH_COLOR_LEGEND_MAP: Record<QurayshClanColorId, QurayshClanLegendItem> =
  QURAYSH_COLOR_LEGEND.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<QurayshClanColorId, QurayshClanLegendItem>);

export function getQurayshChapterById(chapterId: string): QurayshChapter {
  return QURAYSH_ALL_CHAPTERS.find((c) => c.id === chapterId) || QURAYSH_ALL_CHAPTERS[0];
}

export function stripFootnoteTokens(text: string, bracketStyle = false): string {
  return text.replace(/\{\{fn:([^}]+)\}\}/g, (_, num) => (bracketStyle ? `[${num}]` : ''));
}

export interface QurayshGotroMonographMapping {
  primaryClanId: QurayshClanColorId;
  allClanIds: QurayshClanColorId[];
  relatedChapterIds: string[];
  contextBn: string;
  contextEn: string;
}

export const QURAYSH_CLAN_ID_TO_MONOGRAPH_MAP: Record<string, QurayshGotroMonographMapping> = {
  'banu-hashim': {
    primaryClanId: 'hashim',
    allClanIds: ['hashim'],
    relatedChapterIds: ['ch2', 'ch3', 'ch4', 'ch5', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'হাশিম ইবনে আবদে মানাফ থেকে রাসূলুল্লাহ ﷺ-এর নবুওয়াত, হিলফুল মুতায়্যাবীন, অর্থনৈতিক উত্থান, শি’বে আবি তালিবের অবরোধ এবং মক্কা বিজয় পর্যন্ত পূর্ণাঙ্গ ইতিহাস।',
    contextEn: 'Full monograph history of Banu Hashim from Abde Manaf & Hashim through Hilf al-Mutayyabun, Shi’b Abi Talib boycott, Badr, and the Conquest of Makkah.',
  },
  'banu-umayya': {
    primaryClanId: 'abde_shams',
    allClanIds: ['abde_shams'],
    relatedChapterIds: ['ch2', 'ch3', 'ch4', 'ch5', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'আবদে শামস ও উমাইয়া শাখার আন্তর্জাতিক বাণিজ্য নেটওয়ার্ক, আহলাফ জোট, হযরত উসমান (রা.) ও আবু সুফিয়ান (রা.)-এর ভূমিকা এবং বদরের পর রাজনৈতিক নেতৃত্ব।',
    contextEn: 'Banu Abde Shams / Umayya: Sham trade dominance, Ahlaf coalition, early Muslims like Uthman (RA), Harb & Abu Sufyan leadership, and post-Badr shift.',
  },
  'banu-makhzum': {
    primaryClanId: 'makhzum',
    allClanIds: ['makhzum'],
    relatedChapterIds: ['ch3', 'ch4', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'আহলাফ জোটের প্রধান স্তম্ভ, কুব্বা ও আ’ইন্না (অশ্বারোহী বাহিনী)-র অধিকারী, আবু জাহল ও খালিদ ইবনে ওয়ালিদ (রা.)-এর গোত্র এবং বদরে সর্বাধিক ক্ষয়ক্ষতি।',
    contextEn: 'Banu Makhzum: Cavalry leadership (Qubba & A’inna), Sham trade wealth, opposition under Abu Jahl, heavy Badr losses, and Khalid ibn Walid (RA).',
  },
  'banu-adi': {
    primaryClanId: 'adi',
    allClanIds: ['adi'],
    relatedChapterIds: ['ch3', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'মক্কার সিফারাত (দূতাবলি) পদ, তাওহিদপন্থী হানীফ যাইদ ইবনে আমর (রহ.), হযরত উমর ইবনুল খাত্তাব (রা.) ও তাঁর পরিবারের প্রাথমিক ইসলাম গ্রহণ।',
    contextEn: 'Banu Adi: Diplomacy (Sifarah), Hanif pioneer Zayd ibn Amr, Umar ibn al-Khattab (RA), and early migration to Abyssinia & Madinah.',
  },
  'banu-taym': {
    primaryClanId: 'taym',
    allClanIds: ['taym'],
    relatedChapterIds: ['ch3', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'দিয়াত (রক্তপণ) দায়িত্ব, হিলফুল ফুজুলের আহ্বায়ক আব্দুল্লাহ ইবনে জুদআনের প্রাসাদ, হযরত আবু বকর (রা.) ও হযরত তালহা (রা.)-এর অবদান।',
    contextEn: 'Banu Taym: Blood-money administration (Ashnaq), Abdullah ibn Jud’an & Hilf al-Fudul, and leadership of Abu Bakr (RA) & Talha (RA).',
  },
  'banu-asad-quraysh': {
    primaryClanId: 'asad',
    allClanIds: ['asad'],
    relatedChapterIds: ['ch2', 'ch3', 'ch5', 'ch6', 'ch8', 'ch9', 'ch10'],
    contextBn: 'উম্মুল মুমিনীন হযরত খাদিজা (রা.), ওয়ারাকা ইবনে নাওফাল, যুবাইর ইবনুল আওয়াম (রা.) ও হাকিম ইবনে হিজাম (রা.)-এর বংশধারা ও হিলফুল ফুজুলে অংশগ্রহণ।',
    contextEn: 'Banu Asad: Lineage from Qusai via Abd al-Uzza; Khadija (RA), Waraqah ibn Nawfal, Zubayr ibn al-Awwam (RA), and Hakim ibn Hizam (RA).',
  },
  'banu-zuhrah': {
    primaryClanId: 'zuhrah',
    allClanIds: ['zuhrah'],
    relatedChapterIds: ['ch3', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'আমিনা বিনতে ওয়াহাব (রাসূল ﷺ-এর মাতা), সাদ ইবনে আবি ওয়াক্কাস (রা.), আব্দুর রহমান ইবনে আউফ (রা.) এবং বদর প্রান্তরে আখনাস ইবনে শারিকের প্রত্যাবর্তন।',
    contextEn: 'Banu Zuhrah: Maternal lineage via Amina bint Wahb, Sa’d ibn Abi Waqqas (RA), Abd al-Rahman ibn Awf (RA), and withdrawal before Badr battle.',
  },
  'quraysh-other-branches': {
    primaryClanId: 'abduddar',
    allClanIds: ['muttalib', 'nawfal', 'abduddar', 'jumah', 'sahm', 'amir', 'harith'],
    relatedChapterIds: ['ch1', 'ch2', 'ch3', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'],
    contextBn: 'বনু মুত্তালিব, বনু নাওফাল, বনু আবদুদ দার (কাবার চাবি ও দারুন নদওয়া), বনু জুমাহ, বনু সাহম, বনু আমির ও বনু হারিস (জাওয়াহির)-এর বিস্তারিত প্রোফাইল।',
    contextEn: 'Profiles of 7 Quraysh clans: Banu Muttalib, Nawfal, Abduddar (Ka’ba keys), Jumah, Sahm, Amir ibn Lu’ayy, and Harith ibn Fihr (Zawahir).',
  },
};

function collectBlockText(block: QurayshContentBlock): string[] {
  switch (block.type) {
    case 'paragraph':
    case 'subheading':
      return [stripFootnoteTokens(block.text)];
    case 'quote':
      return [...(block.arabicParts || []), stripFootnoteTokens(block.bengali)];
    case 'box':
      return [
        stripFootnoteTokens(block.title),
        ...block.paragraphs.map((p) => stripFootnoteTokens(p)),
        ...(block.bullets || []).map((b) => stripFootnoteTokens(b)),
      ];
    case 'list':
      return block.items.map((item) =>
        stripFootnoteTokens(`${item.lead ? `${item.lead} ` : ''}${item.text}`)
      );
    case 'table':
      return [
        block.caption ? stripFootnoteTokens(block.caption) : '',
        block.headers.join(' '),
        ...block.rows.map((r) => r.map((cell) => stripFootnoteTokens(cell)).join(' • ')),
      ].filter(Boolean);
    case 'diagram':
      return block.caption ? [stripFootnoteTokens(block.caption)] : [];
    case 'summary':
      return [stripFootnoteTokens(block.title), ...block.bullets.map((b) => stripFootnoteTokens(b))];
    case 'clan_cards':
      return block.cards.map((c) =>
        stripFootnoteTokens(
          `${c.nameBn} ${c.nameAr} ${c.ancestorBn} ${c.positionOrFeatureBn} ${c.muslimsBn} ${c.opponentsBn || ''} ${c.sourcesBn}`
        )
      );
    case 'case_studies':
      return block.items.flatMap((cs) => [
        stripFootnoteTokens(cs.title),
        ...cs.paragraphs.map((p) => stripFootnoteTokens(p)),
      ]);
    case 'color_legend':
      return QURAYSH_COLOR_LEGEND.map((l) => l.nameBn);
    case 'toc_grid':
      return QURAYSH_TOC_LIST.map((t) => `${t.labelBn} ${t.titleBn}`);
    default:
      return [];
  }
}

export interface QurayshSearchResult {
  chapterId: string;
  chapterBadgeBn: string;
  chapterTitleBn: string;
  sectionId?: string;
  sectionTitleBn?: string;
  snippet: string;
}

export function searchQurayshMonograph(query: string): QurayshSearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: QurayshSearchResult[] = [];

  for (const chapter of QURAYSH_ALL_CHAPTERS) {
    const pushIfMatch = (texts: string[], sectionId?: string, sectionTitleBn?: string) => {
      for (const rawText of texts) {
        const idx = rawText.toLowerCase().indexOf(q);
        if (idx !== -1) {
          const start = Math.max(0, idx - 45);
          const end = Math.min(rawText.length, idx + q.length + 110);
          const prefix = start > 0 ? '...' : '';
          const suffix = end < rawText.length ? '...' : '';
          results.push({
            chapterId: chapter.id,
            chapterBadgeBn: chapter.badgeTextBn,
            chapterTitleBn: chapter.titleBn,
            sectionId,
            sectionTitleBn,
            snippet: `${prefix}${rawText.slice(start, end)}${suffix}`,
          });
          return true;
        }
      }
      return false;
    };

    const headerMatched = pushIfMatch([
      chapter.titleBn,
      chapter.subtitleAr || '',
      ...chapter.introBlocks.flatMap(collectBlockText),
    ]);

    for (const sec of chapter.sections) {
      pushIfMatch(
        [
          `${sec.numberLabelBn ? `${sec.numberLabelBn} ` : ''}${sec.titleBn}`,
          ...sec.blocks.flatMap(collectBlockText),
        ],
        sec.id,
        sec.titleBn
      );
    }

    if (!headerMatched && chapter.summary) {
      pushIfMatch(collectBlockText(chapter.summary), undefined, chapter.summary.title);
    }

    if (chapter.footnotes.length > 0) {
      pushIfMatch(
        chapter.footnotes.map((fn) => `টীকা ${fn.numBn}: ${fn.text}`),
        undefined,
        'টীকা ও তথ্যসূত্র'
      );
    }
  }

  return results;
}

function formatBlockPlainText(block: QurayshContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return stripFootnoteTokens(block.text, true);
    case 'subheading':
      return `\n### ${stripFootnoteTokens(block.text, true)}`;
    case 'quote': {
      const ar = block.arabicParts?.length ? `${block.arabicParts.join('\n')}\n` : '';
      return `“${ar}${stripFootnoteTokens(block.bengali, true)}”`;
    }
    case 'box': {
      const lines = [
        `[${stripFootnoteTokens(block.title, true)}]`,
        ...block.paragraphs.map((p) => stripFootnoteTokens(p, true)),
        ...(block.bullets || []).map((b) => `• ${stripFootnoteTokens(b, true)}`),
      ];
      return lines.join('\n');
    }
    case 'list':
      return block.items
        .map((it, idx) =>
          `${block.style === 'numbered' ? `${idx + 1}.` : '•'} ${
            it.lead ? `${stripFootnoteTokens(it.lead, true)} ` : ''
          }${stripFootnoteTokens(it.text, true)}`
        )
        .join('\n');
    case 'table': {
      const caption = block.caption ? `${stripFootnoteTokens(block.caption, true)}\n` : '';
      const head = block.headers.join(' | ');
      const body = block.rows
        .map((row) => row.map((cell) => stripFootnoteTokens(cell, true)).join(' | '))
        .join('\n');
      return `${caption}${head}\n${'-'.repeat(30)}\n${body}`;
    }
    case 'diagram':
      return block.caption ? `[চিত্র: ${stripFootnoteTokens(block.caption, true)}]` : '';
    case 'summary':
      return [`[${stripFootnoteTokens(block.title, true)}]`, ...block.bullets.map((b) => `• ${stripFootnoteTokens(b, true)}`)].join('\n');
    case 'clan_cards':
      return block.cards
        .map((c) =>
          [
            `● ${c.nameBn} (${c.nameAr})`,
            `  পূর্বপুরুষ: ${c.ancestorBn}`,
            c.campBn ? `  শিবির: ${c.campBn}` : '',
            c.neighborhoodBn ? `  মহল্লা: ${c.neighborhoodBn}` : '',
            `  পদ ও বৈশিষ্ট্য: ${c.positionOrFeatureBn}`,
            c.alliesBn ? `  মিত্র: ${c.alliesBn}` : '',
            c.rivalsBn ? `  প্রতিদ্বন্দ্বী: ${c.rivalsBn}` : '',
            `  উল্লেখযোগ্য মুসলিম: ${c.muslimsBn}`,
            c.opponentsBn ? `  প্রধান বিরোধী: ${c.opponentsBn}` : '',
            c.hanifBn ? `  হানীফ: ${c.hanifBn}` : '',
            c.badrKilledBn ? `  বদরে নিহত: ${c.badrKilledBn}` : '',
            `  তথ্যসূত্র: ${c.sourcesBn}`,
          ]
            .filter(Boolean)
            .join('\n')
        )
        .join('\n\n');
    case 'case_studies':
      return block.items
        .map((cs) => `${cs.title}\n${cs.paragraphs.map((p) => stripFootnoteTokens(p, true)).join('\n')}`)
        .join('\n\n');
    case 'color_legend':
      return QURAYSH_COLOR_LEGEND.map((l) => `• ${l.nameBn}`).join('\n');
    case 'toc_grid':
      return QURAYSH_TOC_LIST.map((t) => `${t.labelBn} — ${t.titleBn} (পৃ. ${t.pageBn})`).join('\n');
    default:
      return '';
  }
}

export function formatQurayshChapterAsText(chapter: QurayshChapter): string {
  const lines: string[] = [
    `${chapter.badgeTextBn} — ${chapter.kindLabelBn}`,
    chapter.titleBn,
    chapter.subtitleAr ? chapter.subtitleAr : '',
    `পৃষ্ঠা: ${chapter.pageRangeBn}`,
    '========================================',
    '',
    ...chapter.introBlocks.map(formatBlockPlainText).filter(Boolean),
  ];

  for (const sec of chapter.sections) {
    lines.push(
      '',
      `${sec.numberLabelBn ? `${sec.numberLabelBn} ` : ''}${sec.titleBn}`,
      '----------------------------------------',
      ...sec.blocks.map(formatBlockPlainText).filter(Boolean)
    );
  }

  if (chapter.summary) {
    lines.push('', formatBlockPlainText(chapter.summary));
  }

  if (chapter.footnotes.length > 0) {
    lines.push('', 'টীকা ও তথ্যসূত্র:', ...chapter.footnotes.map((fn) => `[${fn.numBn}] ${fn.text}`));
  }

  return lines.filter((l) => l !== undefined).join('\n');
}

export function formatFullQurayshBookAsText(): string {
  const header = [
    QURAYSH_BOOK_META.titleBn,
    QURAYSH_BOOK_META.subtitleBn,
    QURAYSH_BOOK_META.taglineBn,
    `${QURAYSH_BOOK_META.seriesBn} • ${QURAYSH_BOOK_META.authorBn}`,
    `${QURAYSH_BOOK_META.publishedDateBn} • ${QURAYSH_BOOK_META.website} • WhatsApp: ${QURAYSH_BOOK_META.whatsapp}`,
    '',
    '====================================================',
    '',
  ].join('\n');

  return header + QURAYSH_ALL_CHAPTERS.map(formatQurayshChapterAsText).join('\n\n====================================================\n\n');
}
