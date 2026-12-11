/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  FileDown,
  List,
  Volume2,
  Bookmark,
  ArrowUp,
  CheckCircle2,
} from 'lucide-react';
import type { ThemeMode, ZikrLanguage } from '../types';
import type { ShareableContent } from '../utils/shareDownload';
import { ShareDownloadButtons } from './ContentShareModal';
import { soundHaptics } from '../utils/audioHaptics';
import {
  QURAYSH_BOOK_META,
  QURAYSH_COLOR_LEGEND,
  QURAYSH_COLOR_LEGEND_MAP,
  QURAYSH_TOC_LIST,
  QURAYSH_ALL_CHAPTERS,
  getQurayshChapterById,
  searchQurayshMonograph,
  formatQurayshChapterAsText,
  formatFullQurayshBookAsText,
  stripFootnoteTokens,
  type QurayshChapter,
  type QurayshClanColorId,
  type QurayshContentBlock,
  type QurayshSection,
} from '../data/qurayshMonographData';
import { QurayshMonographDiagram } from './QurayshMonographDiagrams';

interface QurayshMonographReaderProps {
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  fontSizeLevel: 'normal' | 'large';
  soundEnabled: boolean;
  playingVoiceId: string | null;
  onPlayArabicVoice: (text: string, voiceKey: string, e?: React.MouseEvent) => void;
  onOpenShareModal: (content: ShareableContent, focus: 'share' | 'download') => void;
  initialChapterId?: string;
  highlightedClanId?: QurayshClanColorId | null;
  onBackToClans?: () => void;
}

const PROGRESS_STORAGE_KEY = 'zikrmate_quraysh_monograph_chapter';

export const QurayshMonographReader: React.FC<QurayshMonographReaderProps> = ({
  themeMode,
  selectedLanguage,
  fontSizeLevel,
  soundEnabled,
  playingVoiceId,
  onPlayArabicVoice,
  onOpenShareModal,
  initialChapterId,
  highlightedClanId,
  onBackToClans,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (initialChapterId) return initialChapterId;
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved && QURAYSH_ALL_CHAPTERS.some((c) => c.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return QURAYSH_ALL_CHAPTERS[0].id;
  });

  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFootnoteNum, setActiveFootnoteNum] = useState<string | null>(null);
  const [activeLegendFilter, setActiveLegendFilter] = useState<QurayshClanColorId | null>(
    highlightedClanId || null
  );

  const readerTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialChapterId && QURAYSH_ALL_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setActiveChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  useEffect(() => {
    if (highlightedClanId) {
      setActiveLegendFilter(highlightedClanId);
    }
  }, [highlightedClanId]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, activeChapterId);
    } catch {
      // ignore
    }
  }, [activeChapterId]);

  // Auto-scroll to highlighted clan card in Chapter 10
  useEffect(() => {
    if (activeChapterId === 'ch10' && activeLegendFilter) {
      const timer = setTimeout(() => {
        const el = document.getElementById(`clan-card-${activeLegendFilter}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [activeChapterId, activeLegendFilter]);

  const activeChapterIndex = useMemo(
    () => QURAYSH_ALL_CHAPTERS.findIndex((c) => c.id === activeChapterId),
    [activeChapterId]
  );
  const activeChapter: QurayshChapter = useMemo(
    () => getQurayshChapterById(activeChapterId),
    [activeChapterId]
  );

  const searchResults = useMemo(() => {
    if (searchQuery.trim().length < 2) return [];
    return searchQurayshMonograph(searchQuery).slice(0, 30);
  }, [searchQuery]);

  const hasPrev = activeChapterIndex > 0;
  const hasNext = activeChapterIndex < QURAYSH_ALL_CHAPTERS.length - 1;

  const selectChapter = (chapterId: string, scrollSectionId?: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveChapterId(chapterId);
    setActiveFootnoteNum(null);
    setMobileTocOpen(false);
    setTimeout(() => {
      if (scrollSectionId) {
        const el = document.getElementById(`q-sec-${scrollSectionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const scrollToFootnote = (numBn: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveFootnoteNum(numBn);
    const el = document.getElementById(`q-fn-${activeChapter.id}-${numBn}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const buildChapterShareContent = (chapter: QurayshChapter): ShareableContent => ({
    id: `quraysh-monograph-${chapter.id}`,
    badge: `${QURAYSH_BOOK_META.titleBn} · ${chapter.badgeTextBn}`,
    title: chapter.titleBn,
    subtitle: `${chapter.kindLabelBn} · পৃ. ${chapter.pageRangeBn}`,
    arabic: chapter.subtitleAr,
    body: stripFootnoteTokens(
      chapter.introBlocks
        .filter((b): b is Extract<QurayshContentBlock, { type: 'paragraph' }> => b.type === 'paragraph')
        .map((b) => b.text)
        .join('\n\n') || chapter.titleBn,
      true
    ),
    meta: [
      { label: isBn ? 'গ্রন্থ' : 'Monograph', value: QURAYSH_BOOK_META.titleBn },
      { label: isBn ? 'প্রকাশনা' : 'Publisher', value: QURAYSH_BOOK_META.authorBn },
      { label: isBn ? 'পৃষ্ঠা' : 'Pages', value: chapter.pageRangeBn },
    ],
    reference: `${QURAYSH_BOOK_META.authorBn} (${QURAYSH_BOOK_META.publishedDateBn}) · ${QURAYSH_BOOK_META.website}`,
    fullDocumentText: formatQurayshChapterAsText(chapter),
    fileNamePrefix: `Quraysh-${chapter.id}`,
  });

  const buildFullBookShareContent = (): ShareableContent => ({
    id: 'quraysh-monograph-full',
    badge: QURAYSH_BOOK_META.seriesBn,
    title: QURAYSH_BOOK_META.titleBn,
    subtitle: `${QURAYSH_BOOK_META.subtitleBn} — ${QURAYSH_BOOK_META.taglineBn}`,
    body: QURAYSH_BOOK_META.colophonNoteBn,
    meta: [
      { label: isBn ? 'প্রস্তুতকারী' : 'Author', value: QURAYSH_BOOK_META.authorBn },
      { label: isBn ? 'অধ্যায়' : 'Chapters', value: isBn ? '১২টি পূর্ণাঙ্গ অংশ (সূচনা, ১–১০, পরিশিষ্ট)' : '12 Complete Sections' },
      { label: isBn ? 'মোট পৃষ্ঠা' : 'Pages', value: isBn ? '১৪২ পৃষ্ঠা · ২২৫টি টীকা' : '142 pages · 225 footnotes' },
    ],
    reference: `${QURAYSH_BOOK_META.website} · WhatsApp ${QURAYSH_BOOK_META.whatsapp}`,
    fullDocumentText: formatFullQurayshBookAsText(),
    fileNamePrefix: 'Quraysh-Ekti-Gotrer-Utthan-Full-Book',
  });

  // Render Bengali/English text with clickable {{fn:N}} superscripts and RTL Arabic spans
  const renderRichText = (text: string) => {
    const tokenRegex = /(\{\{fn:[^}]+\}\}|[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, idx) => {
      if (!part) return null;
      if (part.startsWith('{{fn:') && part.endsWith('}}')) {
        const fnNum = part.slice(5, -2);
        return (
          <sup key={idx} className="inline-flex items-center mx-0.5">
            <button
              type="button"
              onClick={() => scrollToFootnote(fnNum)}
              title={`টীকা ${fnNum} দেখুন`}
              className={`px-1 py-0 text-[10px] font-bold rounded cursor-pointer transition tabular-nums ${
                isDay
                  ? 'text-emerald-800 bg-emerald-100/80 hover:bg-emerald-200'
                  : 'text-emerald-300 bg-emerald-900/60 hover:bg-emerald-800'
              }`}
            >
              [{fnNum}]
            </button>
          </sup>
        );
      }
      if (/^[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(part)) {
        return (
          <span
            key={idx}
            dir="rtl"
            lang="ar"
            className={`font-arabic inline-block mx-1 font-semibold ${
              isDay ? 'text-emerald-900' : 'text-amber-300'
            }`}
          >
            {part}
          </span>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const proseSizeClass =
    fontSizeLevel === 'large'
      ? 'text-base sm:text-lg leading-[1.85]'
      : 'text-[15px] sm:text-base leading-[1.78]';

  const renderBlock = (block: QurayshContentBlock, bIdx: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={bIdx}
            className={`${proseSizeClass} ${
              isDay ? 'text-stone-800' : 'text-stone-200'
            }`}
          >
            {renderRichText(block.text)}
          </p>
        );

      case 'subheading':
        return (
          <h4
            key={bIdx}
            className={`pt-3 text-base sm:text-lg font-bold tracking-tight ${
              isDay ? 'text-stone-900' : 'text-white'
            }`}
          >
            {renderRichText(block.text)}
          </h4>
        );

      case 'quote': {
        const arabicJoined = block.arabicParts?.join(' ') || '';
        const voiceKey = `q-quote-${activeChapter.id}-${bIdx}`;
        const isPlaying = playingVoiceId === voiceKey;

        return (
          <blockquote
            key={bIdx}
            className={`my-5 py-4 px-4 sm:px-5 rounded-xl border ${
              isDay
                ? 'bg-[#F7F4EE] border-stone-200 text-stone-800'
                : 'bg-[#081d22] border-[#184149] text-stone-100'
            }`}
          >
            {block.arabicParts && block.arabicParts.length > 0 && (
              <div className="space-y-2 mb-3 pb-3 border-b border-stone-300/60 dark:border-white/10">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-1.5 text-right" dir="rtl" lang="ar">
                    {block.arabicParts.map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className={`font-arabic text-base sm:text-xl leading-loose font-semibold ${
                          isDay ? 'text-emerald-950' : 'text-amber-200'
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => onPlayArabicVoice(arabicJoined, voiceKey, e)}
                    aria-label={isBn ? 'আরবি পাঠ শুনুন' : 'Listen to Arabic'}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition ${
                      isPlaying
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : isDay
                        ? 'bg-white border-stone-300 text-stone-700 hover:border-emerald-500 hover:text-emerald-700'
                        : 'bg-[#0c2b31] border-[#1d4c56] text-emerald-300 hover:border-emerald-400'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
            <p className={`${proseSizeClass} italic ${isDay ? 'text-stone-700' : 'text-stone-200'}`}>
              {renderRichText(block.bengali)}
            </p>
          </blockquote>
        );
      }

      case 'box': {
        const variantStyles = {
          gold: isDay
            ? 'bg-amber-50/75 border-amber-300/90 text-stone-900'
            : 'bg-amber-950/25 border-amber-500/35 text-stone-100',
          purple: isDay
            ? 'bg-purple-50/70 border-purple-200 text-stone-900'
            : 'bg-purple-950/25 border-purple-500/35 text-stone-100',
          blue: isDay
            ? 'bg-sky-50/70 border-sky-200 text-stone-900'
            : 'bg-sky-950/25 border-sky-500/35 text-stone-100',
          slate: isDay
            ? 'bg-stone-100/80 border-stone-300 text-stone-900'
            : 'bg-slate-900/60 border-slate-700 text-stone-100',
        }[block.variant];

        const titleColor = {
          gold: isDay ? 'text-amber-900' : 'text-amber-300',
          purple: isDay ? 'text-purple-900' : 'text-purple-300',
          blue: isDay ? 'text-sky-900' : 'text-sky-300',
          slate: isDay ? 'text-stone-900' : 'text-stone-200',
        }[block.variant];

        return (
          <div key={bIdx} className={`my-5 p-4 sm:p-5 rounded-xl border space-y-2.5 ${variantStyles}`}>
            <h5 className={`text-sm sm:text-base font-bold ${titleColor}`}>
              {renderRichText(block.title)}
            </h5>
            {block.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className={proseSizeClass}>
                {renderRichText(p)}
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className={`space-y-1.5 pl-4 list-disc ${proseSizeClass}`}>
                {block.bullets.map((b, idx) => (
                  <li key={idx}>{renderRichText(b)}</li>
                ))}
              </ul>
            )}
          </div>
        );
      }

      case 'list': {
        const ListTag = block.style === 'numbered' ? 'ol' : 'ul';
        return (
          <ListTag
            key={bIdx}
            className={`my-3 pl-5 space-y-2 ${
              block.style === 'numbered' ? 'list-decimal' : 'list-disc'
            } ${proseSizeClass} ${isDay ? 'text-stone-800' : 'text-stone-200'}`}
          >
            {block.items.map((item, iIdx) => (
              <li key={iIdx} className="leading-relaxed">
                {item.lead && (
                  <strong className={isDay ? 'text-stone-950 font-bold' : 'text-white font-bold'}>
                    {renderRichText(item.lead)} :{' '}
                  </strong>
                )}
                {renderRichText(item.text)}
              </li>
            ))}
          </ListTag>
        );
      }

      case 'table':
        return (
          <div key={bIdx} className="my-5 space-y-2">
            {block.caption && (
              <div
                className={`text-xs font-bold ${
                  isDay ? 'text-stone-700' : 'text-amber-300'
                }`}
              >
                {renderRichText(block.caption)}
              </div>
            )}
            <div
              className={`overflow-x-auto rounded-xl border ${
                isDay ? 'border-stone-200 bg-white' : 'border-[#163f47] bg-[#071a1e]'
              }`}
            >
              <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                <thead>
                  <tr
                    className={
                      isDay
                        ? 'bg-[#F7F4EE] border-b border-stone-200 text-stone-900'
                        : 'bg-[#0b272d] border-b border-[#194750] text-emerald-200'
                    }
                  >
                    {block.headers.map((h, hIdx) => (
                      <th key={hIdx} className="py-2.5 px-3 font-bold whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/70 dark:divide-white/10">
                  {block.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={
                        isDay
                          ? 'hover:bg-stone-50 text-stone-800'
                          : 'hover:bg-white/5 text-stone-200'
                      }
                    >
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-2.5 px-3 align-top leading-relaxed">
                          {renderRichText(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'diagram':
        return (
          <QurayshMonographDiagram
            key={bIdx}
            diagramId={block.diagramId}
            caption={block.caption}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
          />
        );

      case 'summary':
        return (
          <div
            key={bIdx}
            className={`my-6 p-4 sm:p-5 rounded-xl border space-y-3 ${
              isDay
                ? 'bg-emerald-50/70 border-emerald-200 text-stone-900'
                : 'bg-[#072227] border-emerald-500/35 text-stone-100'
            }`}
          >
            <h5
              className={`text-sm sm:text-base font-bold flex items-center gap-2 ${
                isDay ? 'text-emerald-900' : 'text-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{renderRichText(block.title)}</span>
            </h5>
            <ul className={`space-y-1.5 pl-5 list-disc ${proseSizeClass}`}>
              {block.bullets.map((b, idx) => (
                <li key={idx}>{renderRichText(b)}</li>
              ))}
            </ul>
          </div>
        );

      case 'color_legend':
        return (
          <div key={bIdx} className="my-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold">
                {isBn ? '১৪টি প্রধান কুরাইশ শাখার রঙ-পরিচিতি (গোত্র কার্ড দেখতে ক্লিক করুন)' : '14 Major Quraysh Clan Color Key'}
              </span>
              {activeLegendFilter && (
                <button
                  type="button"
                  onClick={() => setActiveLegendFilter(null)}
                  className="text-xs font-semibold underline cursor-pointer opacity-80 hover:opacity-100"
                >
                  {isBn ? 'সব দেখুন' : 'Reset highlight'}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {QURAYSH_COLOR_LEGEND.map((item) => {
                const isSelected = activeLegendFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setActiveLegendFilter(item.id);
                      selectChapter('ch10');
                    }}
                    style={{
                      backgroundColor: isDay ? item.dayBgHex : item.nightBgHex,
                      borderColor: isSelected
                        ? item.accentHex
                        : isDay
                        ? item.dayBorderHex
                        : item.nightBorderHex,
                    }}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs font-bold cursor-pointer transition ${
                      isSelected ? 'ring-1 ring-offset-1' : ''
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-3 h-3 rounded-sm shrink-0"
                        style={{ backgroundColor: item.accentHex }}
                      />
                      <span className="truncate">{item.nameBn}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'toc_grid':
        return (
          <div key={bIdx} className="my-5 space-y-2">
            <div className="text-xs font-bold">
              {isBn ? 'বইয়ের পূর্ণ সূচিপত্র (যেকোনো অধ্যায়ে সরাসরি যান)' : 'Book Table of Contents'}
            </div>
            <div
              className={`rounded-xl border divide-y ${
                isDay
                  ? 'bg-white border-stone-200 divide-stone-200/80'
                  : 'bg-[#071b1f] border-[#163f47] divide-white/10'
              }`}
            >
              {QURAYSH_TOC_LIST.map((entry) => (
                <button
                  key={entry.chapterId}
                  type="button"
                  onClick={() => selectChapter(entry.chapterId)}
                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-3 cursor-pointer transition ${
                    isDay ? 'hover:bg-stone-50 text-stone-800' : 'hover:bg-white/5 text-stone-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {entry.labelBn}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold truncate">{entry.titleBn}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 text-xs tabular-nums opacity-75">
                    <span>পৃ. {entry.pageBn}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'clan_cards':
        return (
          <div key={bIdx} className="my-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-200 dark:border-white/10">
              <span className="text-xs font-bold">
                {isBn ? '১৪টি কুরাইশ শাখার রেফারেন্স কার্ড' : '14 Quraysh Clan Reference Cards'}
              </span>
              {activeLegendFilter && (
                <button
                  type="button"
                  onClick={() => setActiveLegendFilter(null)}
                  className="text-xs font-bold underline cursor-pointer text-emerald-700 dark:text-emerald-400"
                >
                  {isBn ? 'ফিল্টার সরান (সব ১৪টি দেখুন)' : 'Clear highlight'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4">
              {block.cards.map((card) => {
                const legend = QURAYSH_COLOR_LEGEND_MAP[card.id];
                const isHighlighted = activeLegendFilter === card.id;
                const chMap: Record<number, string> = {
                  1: 'ch1',
                  2: 'ch2',
                  3: 'ch3',
                  4: 'ch4',
                  5: 'ch5',
                  6: 'ch6',
                  7: 'ch7',
                  8: 'ch8',
                  9: 'ch9',
                  10: 'ch10',
                };

                return (
                  <div
                    key={card.id}
                    id={`clan-card-${card.id}`}
                    style={{
                      backgroundColor: isDay ? legend.dayBgHex : legend.nightBgHex,
                      borderColor: isHighlighted
                        ? legend.accentHex
                        : isDay
                        ? legend.dayBorderHex
                        : legend.nightBorderHex,
                    }}
                    className={`rounded-xl border p-4 sm:p-5 space-y-3 transition ${
                      isHighlighted ? 'ring-2 ring-offset-2 ring-amber-500' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-black/10 dark:border-white/10">
                      <h5
                        style={{ color: legend.accentHex }}
                        className="text-base sm:text-lg font-extrabold tracking-tight"
                      >
                        {card.nameBn}
                      </h5>
                      <span
                        dir="rtl"
                        lang="ar"
                        className="font-arabic text-base sm:text-lg font-bold opacity-90"
                      >
                        {card.nameAr}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm leading-relaxed">
                      <div>
                        <strong>পূর্বপুরুষ :</strong> {renderRichText(card.ancestorBn)}
                      </div>
                      {card.campBn && (
                        <div>
                          <strong>শিবির :</strong> {renderRichText(card.campBn)}
                        </div>
                      )}
                      {card.neighborhoodBn && (
                        <div>
                          <strong>মহল্লা :</strong> {renderRichText(card.neighborhoodBn)}
                        </div>
                      )}
                      <div>
                        <strong>পদ ও বৈশিষ্ট্য :</strong> {renderRichText(card.positionOrFeatureBn)}
                      </div>
                      {card.alliesBn && (
                        <div>
                          <strong>মিত্র :</strong> {renderRichText(card.alliesBn)}
                        </div>
                      )}
                      {card.rivalsBn && (
                        <div>
                          <strong>প্রতিদ্বন্দ্বী :</strong> {renderRichText(card.rivalsBn)}
                        </div>
                      )}
                      <div className="sm:col-span-2">
                        <strong>উল্লেখযোগ্য মুসলিম :</strong> {renderRichText(card.muslimsBn)}
                      </div>
                      {card.opponentsBn && (
                        <div className="sm:col-span-2">
                          <strong>প্রধান বিরোধী :</strong> {renderRichText(card.opponentsBn)}
                        </div>
                      )}
                      {card.hanifBn && (
                        <div className="sm:col-span-2">
                          <strong>হানীফ :</strong> {renderRichText(card.hanifBn)}
                        </div>
                      )}
                      {card.badrKilledBn && (
                        <div className="sm:col-span-2">
                          <strong>বদরে নিহত :</strong> {renderRichText(card.badrKilledBn)}
                        </div>
                      )}
                      <div className="sm:col-span-2 text-xs opacity-80">
                        <strong>তথ্যসূত্র :</strong> {renderRichText(card.sourcesBn)}
                      </div>
                    </div>

                    {card.relatedChapters.length > 0 && (
                      <div className="pt-2.5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold opacity-75 mr-1">
                          সম্পর্কিত অধ্যায় :
                        </span>
                        {card.relatedChapters.map((chNum) => {
                          const targetId = chMap[chNum];
                          if (!targetId) return null;
                          return (
                            <button
                              key={chNum}
                              type="button"
                              onClick={() => selectChapter(targetId)}
                              className={`px-2 py-0.5 rounded-md border text-[11px] font-bold cursor-pointer transition whitespace-nowrap ${
                                isDay
                                  ? 'bg-white/90 border-stone-300 text-stone-800 hover:border-emerald-600'
                                  : 'bg-black/30 border-white/15 text-stone-200 hover:border-emerald-400'
                              }`}
                            >
                              অধ্যায় {chNum.toLocaleString('bn-BD')}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'case_studies':
        return (
          <div key={bIdx} className="my-5 space-y-3.5">
            {block.items.map((cs, csIdx) => {
              const legend = QURAYSH_COLOR_LEGEND_MAP[cs.clanId];
              return (
                <div
                  key={csIdx}
                  style={{
                    backgroundColor: isDay ? legend.dayBgHex : legend.nightBgHex,
                    borderColor: isDay ? legend.dayBorderHex : legend.nightBorderHex,
                  }}
                  className="rounded-xl border p-4 space-y-2"
                >
                  <h5 style={{ color: legend.accentHex }} className="text-sm sm:text-base font-bold">
                    {renderRichText(cs.title)}
                  </h5>
                  {cs.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className={proseSizeClass}>
                      {renderRichText(p)}
                    </p>
                  ))}
                </div>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div ref={readerTopRef} className="space-y-4">
      {/* Editorial Monograph Masthead Card */}
      <div
        className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
          isDay
            ? 'bg-[#FBF9F5] border-stone-200 text-stone-900'
            : 'bg-[#071c20] border-[#153e46] text-stone-100'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-amber-700 dark:text-amber-400">
              <span>{QURAYSH_BOOK_META.seriesBn}</span>
              <span aria-hidden="true">·</span>
              <span>{QURAYSH_BOOK_META.authorBn}</span>
              <span aria-hidden="true">·</span>
              <span>{QURAYSH_BOOK_META.publishedDateBn}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{QURAYSH_BOOK_META.totalPages.toLocaleString('bn-BD')} পৃষ্ঠা</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
              {QURAYSH_BOOK_META.titleBn}
            </h2>
            <p className={`text-sm sm:text-base font-semibold ${isDay ? 'text-stone-700' : 'text-emerald-200'}`}>
              {QURAYSH_BOOK_META.subtitleBn}
            </p>
            <p className={`text-xs sm:text-sm ${isDay ? 'text-stone-600' : 'text-stone-300/85'}`}>
              {QURAYSH_BOOK_META.taglineBn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onBackToClans && (
              <button
                type="button"
                onClick={onBackToClans}
                className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-800 hover:border-emerald-600'
                    : 'bg-[#0b272d] border-[#1c4b54] text-emerald-200 hover:border-emerald-400'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{isBn ? 'কুরাইশ শাখাসমূহ' : 'Quraysh Clans'}</span>
              </button>
            )}

            <a
              href={QURAYSH_BOOK_META.pdfPath}
              download="Quraysh-Ekti-Gotrer-Utthan.pdf"
              className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition ${
                isDay
                  ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500'
              }`}
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{isBn ? 'মূল বই (PDF)' : 'Original PDF'}</span>
            </a>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => onOpenShareModal(buildFullBookShareContent(), 'share')}
              onDownload={() => onOpenShareModal(buildFullBookShareContent(), 'download')}
            />
          </div>
        </div>

        {/* Search & Mobile TOC Toggle */}
        <div className="pt-3 border-t border-stone-200/80 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isBn
                  ? 'সম্পূর্ণ বইয়ে খুঁজুন (যেমন : কুসাই, হিজাবা, ঈলাফ, সিকায়া, বদর, আবু জাহল, হাশিম)...'
                  : 'Search full monograph...'
              }
              className={`w-full pl-9 pr-8 py-2 rounded-lg border text-xs sm:text-sm outline-none transition ${
                isDay
                  ? 'bg-white border-stone-300 focus:border-emerald-600 text-stone-900'
                  : 'bg-[#041417] border-[#18434b] focus:border-emerald-400 text-stone-100 placeholder-stone-400'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 opacity-60 hover:opacity-100 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setMobileTocOpen((p) => !p);
            }}
            className={`lg:hidden px-3 py-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ${
              isDay
                ? 'bg-white border-stone-300 text-stone-800'
                : 'bg-[#0a2328] border-[#194750] text-emerald-200'
            }`}
          >
            <List className="w-4 h-4" />
            <span>
              {mobileTocOpen
                ? isBn
                  ? 'সূচিপত্র লুকান'
                  : 'Hide TOC'
                : `${isBn ? 'সূচিপত্র' : 'TOC'} (${activeChapter.badgeTextBn})`}
            </span>
          </button>
        </div>

        {/* Instant In-Book Search Results */}
        {searchQuery.trim().length >= 2 && (
          <div
            className={`rounded-xl border p-3 space-y-2 ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#051619] border-[#163f47]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold">
              <span>
                {searchResults.length > 0
                  ? `${searchResults.length.toLocaleString('bn-BD')}টি ফলাফল পাওয়া গেছে`
                  : 'কোনো ফলাফল পাওয়া যায়নি'}
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs underline cursor-pointer opacity-75"
              >
                বন্ধ করুন
              </button>
            </div>
            {searchResults.length > 0 && (
              <div className="max-h-64 overflow-y-auto divide-y divide-stone-200/70 dark:divide-white/10">
                {searchResults.map((res, rIdx) => (
                  <button
                    key={rIdx}
                    type="button"
                    onClick={() => {
                      selectChapter(res.chapterId, res.sectionId);
                      setSearchQuery('');
                    }}
                    className={`w-full text-left py-2 px-2 cursor-pointer rounded transition ${
                      isDay ? 'hover:bg-stone-50' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {res.chapterBadgeBn} · {res.chapterTitleBn}
                      {res.sectionTitleBn ? ` › ${res.sectionTitleBn}` : ''}
                    </div>
                    <p className="text-xs opacity-85 line-clamp-2 mt-0.5">{res.snippet}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Mobile Expandable Chapter List */}
        {mobileTocOpen && (
          <div
            className={`lg:hidden rounded-xl border p-2.5 space-y-1 max-h-80 overflow-y-auto ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#051619] border-[#163f47]'
            }`}
          >
            {QURAYSH_ALL_CHAPTERS.map((ch) => {
              const isAct = ch.id === activeChapterId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => selectChapter(ch.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition cursor-pointer flex items-center justify-between gap-2 ${
                    isAct
                      ? 'bg-emerald-700 text-white font-bold'
                      : isDay
                      ? 'hover:bg-stone-100 text-stone-800'
                      : 'hover:bg-white/5 text-stone-200'
                  }`}
                >
                  <span className="truncate">
                    <span className="opacity-80 mr-1.5">{ch.badgeTextBn} ·</span>
                    {ch.titleBn}
                  </span>
                  <span className="text-[10px] opacity-75 shrink-0 tabular-nums">
                    পৃ. {ch.pageRangeBn}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Split Reader: Desktop Sticky Sidebar (Left) + Full Chapter Prose (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Desktop Chapter Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-4 space-y-3">
          <div
            className={`rounded-2xl border p-3.5 space-y-2.5 ${
              isDay
                ? 'bg-[#FBF9F5] border-stone-200 text-stone-900'
                : 'bg-[#071c20] border-[#153e46] text-stone-100'
            }`}
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-200/80 dark:border-white/10">
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>অধ্যায় সূচিপত্র (১২টি অংশ)</span>
              </div>
              <span className="text-[11px] tabular-nums opacity-65">
                {activeChapterIndex + 1}/{QURAYSH_ALL_CHAPTERS.length}
              </span>
            </div>

            <div className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
              {QURAYSH_ALL_CHAPTERS.map((ch) => {
                const isAct = ch.id === activeChapterId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(ch.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition cursor-pointer flex items-start justify-between gap-2 ${
                      isAct
                        ? 'bg-emerald-700 text-white font-bold shadow-xs'
                        : isDay
                        ? 'hover:bg-stone-100 text-stone-800'
                        : 'hover:bg-white/5 text-stone-200'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className={`text-[10px] ${isAct ? 'text-emerald-100' : 'text-amber-700 dark:text-amber-400'} font-bold`}>
                        {ch.badgeTextBn} · {ch.kindLabelBn}
                      </div>
                      <div className="leading-snug mt-0.5">{ch.titleBn}</div>
                    </div>
                    <span className="text-[10px] opacity-75 shrink-0 tabular-nums pt-0.5">
                      পৃ. {ch.pageRangeBn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Chapter In-Page Section Jump Links */}
            {activeChapter.sections.length > 0 && (
              <div className="pt-2.5 border-t border-stone-200/80 dark:border-white/10 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                  এই অধ্যায়ের অনুচ্ছেদ
                </div>
                <div className="max-h-40 overflow-y-auto space-y-0.5 pr-1">
                  {activeChapter.sections.map((sec: QurayshSection) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`q-sec-${sec.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`w-full text-left px-2 py-1 rounded text-[11px] truncate cursor-pointer transition ${
                        isDay
                          ? 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                          : 'text-stone-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {sec.numberLabelBn ? `${sec.numberLabelBn} ` : ''}
                      {sec.titleBn}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Chapter Reading Canvas */}
        <article
          className={`lg:col-span-8 rounded-2xl border p-5 sm:p-8 space-y-6 ${
            isDay
              ? 'bg-[#FBF9F5] border-stone-200 text-stone-900'
              : 'bg-[#071c20] border-[#153e46] text-stone-100'
          }`}
        >
          {/* Chapter Header */}
          <header className="pb-5 border-b border-stone-200/90 dark:border-white/10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-amber-700 dark:text-amber-400">
                <span>{activeChapter.badgeTextBn}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.kindLabelBn}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">পৃষ্ঠা {activeChapter.pageRangeBn}</span>
              </div>

              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => onOpenShareModal(buildChapterShareContent(activeChapter), 'share')}
                onDownload={() => onOpenShareModal(buildChapterShareContent(activeChapter), 'download')}
              />
            </div>

            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
              {activeChapter.titleBn}
            </h3>

            {activeChapter.subtitleAr && (
              <p
                dir="rtl"
                lang="ar"
                className={`font-arabic text-base sm:text-lg font-semibold ${
                  isDay ? 'text-emerald-800' : 'text-amber-300'
                }`}
              >
                {activeChapter.subtitleAr}
              </p>
            )}
          </header>

          {/* Readable Column Container */}
          <div className="max-w-3xl space-y-6">
            {/* Chapter Intro Blocks */}
            {activeChapter.introBlocks.length > 0 && (
              <div className="space-y-4">
                {activeChapter.introBlocks.map((b, idx) => renderBlock(b, idx))}
              </div>
            )}

            {/* Chapter Sections */}
            {activeChapter.sections.map((sec) => (
              <section
                key={sec.id}
                id={`q-sec-${sec.id}`}
                className="pt-5 border-t border-stone-200/70 dark:border-white/10 space-y-4 scroll-mt-4"
              >
                <h3
                  className={`text-lg sm:text-xl font-bold tracking-tight ${
                    isDay ? 'text-emerald-950' : 'text-emerald-200'
                  }`}
                >
                  {sec.numberLabelBn && (
                    <span className="text-amber-700 dark:text-amber-400 mr-2 tabular-nums">
                      {sec.numberLabelBn}
                    </span>
                  )}
                  <span>{sec.titleBn}</span>
                </h3>
                <div className="space-y-4">
                  {sec.blocks.map((b, bIdx) => renderBlock(b, bIdx))}
                </div>
              </section>
            ))}

            {/* Chapter Summary Box */}
            {activeChapter.summary && renderBlock(activeChapter.summary, 9999)}

            {/* Chapter Footnotes & Citations */}
            {activeChapter.footnotes.length > 0 && (
              <footer className="pt-6 border-t border-stone-200/90 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className={`text-sm font-bold flex items-center gap-1.5 ${
                      isDay ? 'text-stone-900' : 'text-amber-300'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>
                      টীকা ও তথ্যসূত্র ({activeChapter.footnotes.length.toLocaleString('bn-BD')}টি)
                    </span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => readerTopRef.current?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-xs font-semibold flex items-center gap-1 opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>উপরে যান</span>
                  </button>
                </div>

                <ol className="space-y-2 text-xs leading-relaxed">
                  {activeChapter.footnotes.map((fn) => {
                    const isFocused = activeFootnoteNum === fn.numBn;
                    return (
                      <li
                        key={fn.num}
                        id={`q-fn-${activeChapter.id}-${fn.numBn}`}
                        className={`p-2.5 rounded-lg border transition ${
                          isFocused
                            ? isDay
                              ? 'bg-amber-50 border-amber-400 text-stone-950'
                              : 'bg-amber-950/40 border-amber-500 text-amber-100'
                            : isDay
                            ? 'bg-white border-stone-200/80 text-stone-700'
                            : 'bg-[#05161a] border-[#143a42] text-stone-300'
                        }`}
                      >
                        <span className="font-bold tabular-nums mr-1.5 text-emerald-700 dark:text-emerald-400">
                          [{fn.numBn}]
                        </span>
                        {renderRichText(fn.text)}
                      </li>
                    );
                  })}
                </ol>
              </footer>
            )}
          </div>

          {/* Prev / Next Chapter Navigation Bar */}
          <nav className="pt-5 border-t border-stone-200/90 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && selectChapter(QURAYSH_ALL_CHAPTERS[activeChapterIndex - 1].id)}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                hasPrev
                  ? isDay
                    ? 'bg-white border-stone-300 text-stone-800 hover:border-emerald-600 cursor-pointer'
                    : 'bg-[#0b272d] border-[#1c4b54] text-emerald-200 hover:border-emerald-400 cursor-pointer'
                  : 'opacity-40 cursor-not-allowed border-transparent'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>
                {hasPrev
                  ? `${isBn ? 'পূর্ববর্তী' : 'Prev'}: ${QURAYSH_ALL_CHAPTERS[activeChapterIndex - 1].badgeTextBn}`
                  : isBn
                  ? 'শুরু'
                  : 'Start'}
              </span>
            </button>

            <span className="text-xs font-semibold tabular-nums opacity-70">
              {activeChapter.badgeTextBn} ({activeChapterIndex + 1}/{QURAYSH_ALL_CHAPTERS.length})
            </span>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && selectChapter(QURAYSH_ALL_CHAPTERS[activeChapterIndex + 1].id)}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                hasNext
                  ? isDay
                    ? 'bg-emerald-700 border-emerald-700 text-white hover:bg-emerald-800 cursor-pointer'
                    : 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500 cursor-pointer'
                  : 'opacity-40 cursor-not-allowed border-transparent'
              }`}
            >
              <span>
                {hasNext
                  ? `${isBn ? 'পরবর্তী' : 'Next'}: ${QURAYSH_ALL_CHAPTERS[activeChapterIndex + 1].badgeTextBn}`
                  : isBn
                  ? 'সমাপ্ত'
                  : 'End'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        </article>
      </div>
    </div>
  );
};
