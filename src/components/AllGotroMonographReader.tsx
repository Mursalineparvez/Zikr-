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
  Filter,
} from 'lucide-react';
import type { ThemeMode, ZikrLanguage } from '../types';
import type { ShareableContent } from '../utils/shareDownload';
import { ShareDownloadButtons } from './ContentShareModal';
import { soundHaptics } from '../utils/audioHaptics';
import {
  ALL_GOTRO_BOOK_META,
  ALL_GOTRO_CATEGORY_LEGEND,
  ALL_GOTRO_CATEGORY_LEGEND_MAP,
  ALL_GOTRO_TOC_LIST,
  ALL_GOTRO_ALL_CHAPTERS,
  ALL_40_GOTRO_CARDS,
  getAllGotroChapterById,
  searchAllGotroMonograph,
  formatAllGotroChapterAsText,
  formatFullAllGotroBookAsText,
  stripAllGotroFootnoteTokens,
  type AllGotroCategoryId,
  type AllGotroChapter,
  type AllGotroContentBlock,
  type AllGotroSection,
} from '../data/allGotroMonographData';
import { AllGotroMonographDiagram } from './AllGotroMonographDiagrams';

interface AllGotroMonographReaderProps {
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  fontSizeLevel: 'normal' | 'large';
  soundEnabled: boolean;
  playingVoiceId: string | null;
  onPlayArabicVoice: (text: string, voiceKey: string, e?: React.MouseEvent) => void;
  onOpenShareModal: (content: ShareableContent, focus: 'share' | 'download') => void;
  initialChapterId?: string;
  highlightedCardIndex?: number | null;
  onBackToClans?: () => void;
}

const PROGRESS_STORAGE_KEY = 'zikrmate_all_gotro_monograph_chapter';

export const AllGotroMonographReader: React.FC<AllGotroMonographReaderProps> = ({
  themeMode,
  selectedLanguage,
  fontSizeLevel,
  soundEnabled,
  playingVoiceId,
  onPlayArabicVoice,
  onOpenShareModal,
  initialChapterId,
  highlightedCardIndex,
  onBackToClans,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (initialChapterId) return initialChapterId;
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved && ALL_GOTRO_ALL_CHAPTERS.some((c) => c.id === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return ALL_GOTRO_ALL_CHAPTERS[0].id;
  });

  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFootnoteNum, setActiveFootnoteNum] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<AllGotroCategoryId | null>(null);

  const readerTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialChapterId && ALL_GOTRO_ALL_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setActiveChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  useEffect(() => {
    if (highlightedCardIndex && highlightedCardIndex >= 1 && highlightedCardIndex <= 40) {
      const targetChapter =
        highlightedCardIndex <= 13 ? 'appendix-cards-1-13' : 'appendix-cards-14-40';
      setActiveChapterId(targetChapter);
      setActiveCategoryFilter(null);
    }
  }, [highlightedCardIndex]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, activeChapterId);
    } catch {
      // ignore
    }
  }, [activeChapterId]);

  useEffect(() => {
    if (highlightedCardIndex) {
      const timer = setTimeout(() => {
        const el = document.getElementById(`gotro-card-${highlightedCardIndex}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [activeChapterId, highlightedCardIndex]);

  const activeChapter = useMemo(() => getAllGotroChapterById(activeChapterId), [activeChapterId]);
  const activeChapterIndex = useMemo(
    () => ALL_GOTRO_ALL_CHAPTERS.findIndex((c) => c.id === activeChapter.id),
    [activeChapter.id]
  );

  const hasPrev = activeChapterIndex > 0;
  const hasNext = activeChapterIndex < ALL_GOTRO_ALL_CHAPTERS.length - 1;

  const searchResults = useMemo(() => searchAllGotroMonograph(searchQuery), [searchQuery]);

  const selectChapter = (chapterId: string, sectionId?: string, cardIndex?: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveChapterId(chapterId);
    setActiveFootnoteNum(null);
    setMobileTocOpen(false);
    setTimeout(() => {
      if (cardIndex) {
        const el = document.getElementById(`gotro-card-${cardIndex}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
      }
      if (sectionId) {
        const el = document.getElementById(`ag-sec-${sectionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const jumpToFootnote = (fnNumBn: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveFootnoteNum(fnNumBn);
    const el = document.getElementById(`ag-fn-${activeChapter.id}-${fnNumBn}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const renderRichText = (raw: string): React.ReactNode => {
    const parts = raw.split(/(\{\{fn:[০-৯\d]+\}\})/g);
    return parts.map((part, idx) => {
      const match = part.match(/^\{\{fn:([০-৯\d]+)\}\}$/);
      if (match) {
        const numBn = match[1];
        const isActive = activeFootnoteNum === numBn;
        return (
          <sup key={idx} className="mx-0.5">
            <button
              type="button"
              onClick={() => jumpToFootnote(numBn)}
              title={`টীকা [${numBn}] দেখুন`}
              className={`px-1 py-0.2 rounded text-[11px] font-bold tabular-nums cursor-pointer transition ${
                isActive
                  ? 'bg-amber-500 text-slate-950'
                  : isDay
                  ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                  : 'bg-amber-900/50 text-amber-300 hover:bg-amber-800/60'
              }`}
            >
              [{numBn}]
            </button>
          </sup>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const proseSizeClass =
    fontSizeLevel === 'large'
      ? 'text-base sm:text-lg leading-[1.85]'
      : 'text-sm sm:text-[15.5px] leading-[1.8]';

  const buildChapterShareContent = (ch: AllGotroChapter): ShareableContent => ({
    id: `all-gotro-ch-${ch.id}`,
    badge: `${ALL_GOTRO_BOOK_META.titleBn} · ${ch.badgeTextBn}`,
    title: ch.titleBn,
    subtitle: `${ch.kindLabelBn} · পৃ. ${ch.pageRangeBn}`,
    arabic: ch.subtitleAr,
    body: stripAllGotroFootnoteTokens(
      ch.introBlocks.find((b) => b.type === 'paragraph')?.type === 'paragraph'
        ? (ch.introBlocks.find((b) => b.type === 'paragraph') as { text: string }).text
        : ch.titleBn
    ),
    meta: [
      { label: isBn ? 'গ্রন্থ' : 'Book', value: ALL_GOTRO_BOOK_META.titleBn },
      { label: isBn ? 'পৃষ্ঠা' : 'Pages', value: ch.pageRangeBn },
    ],
    fullDocumentText: formatAllGotroChapterAsText(ch),
    fileNamePrefix: `AraberGotro-${ch.id}`,
  });

  const buildFullBookShareContent = (): ShareableContent => ({
    id: 'all-gotro-full-book',
    badge: ALL_GOTRO_BOOK_META.seriesBn,
    title: ALL_GOTRO_BOOK_META.titleBn,
    subtitle: ALL_GOTRO_BOOK_META.subtitleBn,
    arabic: ALL_GOTRO_BOOK_META.titleAr,
    body: ALL_GOTRO_BOOK_META.taglineBn,
    meta: [
      { label: isBn ? 'লেখক' : 'Author', value: ALL_GOTRO_BOOK_META.authorBn },
      { label: isBn ? 'পৃষ্ঠা' : 'Pages', value: `${ALL_GOTRO_BOOK_META.totalPages}` },
    ],
    fullDocumentText: formatFullAllGotroBookAsText(),
    fileNamePrefix: 'Araber-Gotro-O-Byaktitto-Full',
  });

  const groupedToc = useMemo(() => {
    const groups: { groupBn: string; items: typeof ALL_GOTRO_TOC_LIST }[] = [];
    for (const item of ALL_GOTRO_TOC_LIST) {
      const existing = groups.find((g) => g.groupBn === item.groupBn);
      if (existing) existing.items.push(item);
      else groups.push({ groupBn: item.groupBn, items: [item] });
    }
    return groups;
  }, []);

  const renderBlock = (block: AllGotroContentBlock, idx: number): React.ReactNode => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={idx} className={`${proseSizeClass} ${isDay ? 'text-stone-800' : 'text-stone-200'}`}>
            {renderRichText(block.text)}
          </p>
        );

      case 'subheading':
        return (
          <h4
            key={idx}
            className={`text-base sm:text-lg font-bold tracking-tight pt-2 ${
              isDay ? 'text-emerald-900' : 'text-emerald-300'
            }`}
          >
            {renderRichText(block.text)}
          </h4>
        );

      case 'quote': {
        const voiceKey = `ag-quote-${activeChapter.id}-${idx}`;
        const isPlaying = playingVoiceId === voiceKey;
        return (
          <blockquote
            key={idx}
            className={`rounded-xl border p-4 sm:p-5 space-y-2.5 ${
              isDay ? 'bg-[#F7F4EE] border-amber-300/80 text-stone-900' : 'bg-[#06181c] border-amber-500/35 text-stone-100'
            }`}
          >
            {block.arabic && (
              <div className="flex items-start justify-between gap-2">
                <p dir="rtl" lang="ar" className="font-arabic text-base sm:text-xl leading-loose text-right flex-1">
                  {block.arabic}
                </p>
                <button
                  type="button"
                  onClick={(e) => onPlayArabicVoice(block.arabic!, voiceKey, e)}
                  className={`p-1.5 rounded-lg border shrink-0 cursor-pointer transition ${
                    isPlaying
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : isDay
                      ? 'bg-white border-stone-200 text-stone-600 hover:text-emerald-700'
                      : 'bg-[#092328] border-[#1a4952] text-emerald-300'
                  }`}
                  title={isBn ? 'আরবি পাঠ শুনুন' : 'Listen to Arabic'}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            )}
            <p className={`${proseSizeClass} font-medium`}>{renderRichText(block.bengali)}</p>
            {block.source && <p className="text-xs font-semibold opacity-70">{block.source}</p>}
          </blockquote>
        );
      }

      case 'box': {
        const variantClass =
          block.variant === 'gold'
            ? isDay
              ? 'bg-amber-50/75 border-amber-300 text-stone-900'
              : 'bg-[#1a1507] border-amber-500/40 text-amber-100'
            : block.variant === 'emerald'
            ? isDay
              ? 'bg-emerald-50/70 border-emerald-300 text-stone-900'
              : 'bg-[#06201a] border-emerald-500/40 text-emerald-100'
            : block.variant === 'blue'
            ? isDay
              ? 'bg-sky-50/70 border-sky-300 text-stone-900'
              : 'bg-[#071929] border-sky-500/40 text-sky-100'
            : isDay
            ? 'bg-stone-50 border-stone-300 text-stone-900'
            : 'bg-[#082026] border-[#194a54] text-stone-100';

        return (
          <div key={idx} className={`rounded-xl border p-4 sm:p-5 space-y-2.5 ${variantClass}`}>
            <h5 className="text-sm sm:text-base font-extrabold">{block.title}</h5>
            {block.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className={proseSizeClass}>
                {renderRichText(p)}
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {block.bullets.map((b, bIdx) => (
                  <li key={bIdx} className={`${proseSizeClass} flex items-start gap-2`}>
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                    <span>{renderRichText(b)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      }

      case 'list':
        return (
          <div key={idx} className="space-y-2.5">
            {block.items.map((it, iIdx) => (
              <div
                key={iIdx}
                className={`rounded-xl border p-3.5 sm:p-4 ${
                  isDay ? 'bg-white border-stone-200/90 text-stone-800' : 'bg-[#05171b] border-[#143d45] text-stone-200'
                }`}
              >
                <div className={proseSizeClass}>
                  {it.lead && (
                    <span className="font-extrabold text-emerald-800 dark:text-emerald-300 mr-1.5">
                      {it.lead}
                    </span>
                  )}
                  <span>{renderRichText(it.text)}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'table':
        return (
          <div
            key={idx}
            className={`rounded-xl border overflow-hidden ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#05171b] border-[#143d45]'
            }`}
          >
            {block.caption && (
              <div className="px-4 py-2.5 text-xs font-extrabold border-b border-stone-200/80 dark:border-white/10 text-amber-700 dark:text-amber-400">
                {block.caption}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-stone-200/80 dark:border-white/10">
                    {block.headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-4 py-2.5 font-extrabold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/60 dark:divide-white/10">
                  {block.rows.map((r, rIdx) => (
                    <tr key={rIdx}>
                      {r.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-2.5">
                          {cell}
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
          <div key={idx} className="space-y-2">
            <AllGotroMonographDiagram
              diagramId={block.diagramId}
              themeMode={themeMode}
              onNavigateChapter={(cid) => selectChapter(cid)}
            />
            {block.caption && (
              <p className="text-xs text-center font-semibold opacity-70">{block.caption}</p>
            )}
          </div>
        );

      case 'category_legend':
        return (
          <div
            key={idx}
            className={`rounded-xl border p-3.5 sm:p-4 space-y-2.5 ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#05171b] border-[#143d45]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{isBn ? 'অঞ্চল ও গোত্র-শ্রেণি ফিল্টার' : 'Filter by Region / Classification'}</span>
              </div>
              {activeCategoryFilter && (
                <button
                  type="button"
                  onClick={() => setActiveCategoryFilter(null)}
                  className="text-xs font-bold underline cursor-pointer text-amber-700 dark:text-amber-400"
                >
                  {isBn ? 'সব দেখান (৪০)' : 'Show All (40)'}
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ALL_GOTRO_CATEGORY_LEGEND.map((cat) => {
                const isActive = activeCategoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setActiveCategoryFilter((prev) => (prev === cat.id ? null : cat.id));
                    }}
                    style={{
                      backgroundColor: isActive
                        ? cat.accentHex
                        : isDay
                        ? cat.dayBgHex
                        : cat.nightBgHex,
                      borderColor: isDay ? cat.dayBorderHex : cat.nightBorderHex,
                      color: isActive ? '#ffffff' : isDay ? '#1c1917' : '#e7e5e4',
                    }}
                    className="px-2.5 py-1 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition"
                  >
                    {isBn ? cat.nameBn : cat.nameEn}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'gotro_cards': {
        const cards = activeCategoryFilter
          ? ALL_40_GOTRO_CARDS.filter((c) => c.categoryId === activeCategoryFilter)
          : block.cards;

        if (cards.length === 0) {
          return (
            <div
              key={idx}
              className={`p-6 rounded-xl border text-center text-xs font-semibold ${
                isDay ? 'bg-white border-stone-200' : 'bg-[#05171b] border-[#143d45]'
              }`}
            >
              এই শ্রেণিতে নির্বাচিত অধ্যায়ে কোনো কার্ড নেই। উপরে &quot;সব দেখান&quot; বা অন্য অধ্যায়ে দেখুন।
            </div>
          );
        }

        return (
          <div key={idx} className="space-y-4">
            {cards.map((card) => {
              const legend = ALL_GOTRO_CATEGORY_LEGEND_MAP[card.categoryId];
              const isHighlighted = highlightedCardIndex === card.index;
              return (
                <div
                  key={card.id}
                  id={card.id}
                  style={{
                    backgroundColor: isDay ? legend.dayBgHex : legend.nightBgHex,
                    borderColor: isHighlighted
                      ? legend.accentHex
                      : isDay
                      ? legend.dayBorderHex
                      : legend.nightBorderHex,
                  }}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3 scroll-mt-6 transition ${
                    isHighlighted ? 'ring-2 ring-amber-500/70' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold" style={{ color: legend.accentHex }}>
                        <span className="tabular-nums">গোত্র #{card.index.toLocaleString('bn-BD')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{card.categoryLabelBn}</span>
                        <span aria-hidden="true">·</span>
                        <span>{card.regionBn}</span>
                        {card.totalCountBn && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{card.totalCountBn}</span>
                          </>
                        )}
                      </div>
                      <h4 className={`text-base sm:text-lg font-extrabold ${isDay ? 'text-stone-950' : 'text-white'}`}>
                        {card.nameBn}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectChapter(card.relatedChapterId)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                        isDay
                          ? 'bg-white border-stone-300 text-stone-800 hover:border-emerald-600'
                          : 'bg-black/30 border-white/15 text-stone-200 hover:border-emerald-400'
                      }`}
                    >
                      সংশ্লিষ্ট অধ্যায় →
                    </button>
                  </div>

                  <p className={`${proseSizeClass} ${isDay ? 'text-stone-800' : 'text-stone-200'}`}>
                    {card.significanceBn}
                  </p>

                  {card.subClansNoteBn && (
                    <p className="text-xs font-semibold italic opacity-80">{card.subClansNoteBn}</p>
                  )}

                  {card.sahabaBn.length > 0 && (
                    <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1">
                      <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        উল্লেখযোগ্য সাহাবি ({card.sahabaBn.length.toLocaleString('bn-BD')} জন)
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">{card.sahabaBn.join(' • ')}</p>
                    </div>
                  )}

                  {card.historicalBn && card.historicalBn.length > 0 && (
                    <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1">
                      <div className="text-xs font-extrabold text-amber-700 dark:text-amber-300">
                        ঐতিহাসিক ব্যক্তিত্ব
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">{card.historicalBn.join(' • ')}</p>
                    </div>
                  )}

                  {card.negativeBn && card.negativeBn.length > 0 && (
                    <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1">
                      <div className="text-xs font-extrabold text-rose-600 dark:text-rose-400">
                        নেতিবাচক বা বিরোধী চরিত্র
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">{card.negativeBn.join(' • ')}</p>
                    </div>
                  )}

                  <div className="pt-2 border-t border-black/10 dark:border-white/10 text-xs opacity-80">
                    <span className="font-bold">রেফারেন্স: </span>
                    <span>{card.sourcesBn}</span>
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 'toc_grid':
        return (
          <div key={idx} className="space-y-3">
            <h4 className="text-sm sm:text-base font-extrabold text-amber-700 dark:text-amber-400">
              পূর্ণাঙ্গ সূচিপত্র (২৪টি পাঠ-অংশ · পৃ. ১–৮৪)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ALL_GOTRO_TOC_LIST.filter((item) => item.chapterId !== 'intro').map((item) => (
                <button
                  key={item.chapterId}
                  type="button"
                  onClick={() => selectChapter(item.chapterId)}
                  className={`text-left rounded-xl border p-3 transition cursor-pointer flex items-center justify-between gap-2 ${
                    isDay
                      ? 'bg-white border-stone-200 hover:border-emerald-600 text-stone-900'
                      : 'bg-[#05171b] border-[#143d45] hover:border-emerald-400 text-stone-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {item.labelBn} · পৃ. {item.pageBn}
                    </div>
                    <div className="text-xs font-bold leading-snug mt-0.5 truncate">{item.titleBn}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        );

      case 'summary':
        return (
          <div
            key={idx}
            className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
              isDay ? 'bg-emerald-50/70 border-emerald-300 text-stone-900' : 'bg-[#06201a] border-emerald-500/40 text-emerald-100'
            }`}
          >
            <h5 className="text-sm font-extrabold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{block.title}</span>
            </h5>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {block.bullets.map((b, bIdx) => (
                <li key={bIdx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div ref={readerTopRef} className="space-y-4">
      {/* Masthead */}
      <div
        className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
          isDay ? 'bg-[#FBF9F5] border-stone-200 text-stone-900' : 'bg-[#071c20] border-[#153e46] text-stone-100'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-amber-700 dark:text-amber-400">
              <span>{ALL_GOTRO_BOOK_META.seriesBn}</span>
              <span aria-hidden="true">·</span>
              <span>{ALL_GOTRO_BOOK_META.authorBn}</span>
              <span aria-hidden="true">·</span>
              <span>{ALL_GOTRO_BOOK_META.publishedDateBn}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{ALL_GOTRO_BOOK_META.totalPages.toLocaleString('bn-BD')} পৃষ্ঠা</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug">
              {ALL_GOTRO_BOOK_META.titleBn}
            </h2>
            <p className={`text-sm sm:text-base font-semibold ${isDay ? 'text-stone-700' : 'text-emerald-200'}`}>
              {ALL_GOTRO_BOOK_META.subtitleBn}
            </p>
            <p className={`text-xs sm:text-sm ${isDay ? 'text-stone-600' : 'text-stone-300/85'}`}>
              {ALL_GOTRO_BOOK_META.taglineBn}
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
                <span>{isBn ? 'গোত্র ডিরেক্টরি' : 'Tribes Directory'}</span>
              </button>
            )}

            <a
              href={ALL_GOTRO_BOOK_META.pdfPath}
              download="Araber-Gotro-O-Byaktitto-84p.pdf"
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

        {/* Search + Mobile TOC Toggle */}
        <div className="pt-3 border-t border-stone-200/80 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isBn
                  ? 'সমগ্র ৮৪ পৃষ্ঠার গ্রন্থে খুঁজুন (খাযরাজ, আওস, সাকিফ, হাওয়াযিন, গাতফান, হানিফা, ৪০ গোত্র)...'
                  : 'Search full 84-page monograph...'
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

        {/* Instant Search Results */}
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
                      selectChapter(res.chapterId, res.sectionId, res.cardIndex);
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

        {/* Mobile TOC */}
        {mobileTocOpen && (
          <div
            className={`lg:hidden rounded-xl border p-2.5 space-y-2.5 max-h-80 overflow-y-auto ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#051619] border-[#163f47]'
            }`}
          >
            {groupedToc.map((grp) => (
              <div key={grp.groupBn} className="space-y-1">
                <div className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  {grp.groupBn}
                </div>
                {grp.items.map((item) => {
                  const isAct = item.chapterId === activeChapterId;
                  return (
                    <button
                      key={item.chapterId}
                      type="button"
                      onClick={() => selectChapter(item.chapterId)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition cursor-pointer flex items-center justify-between gap-2 ${
                        isAct
                          ? 'bg-emerald-700 text-white font-bold'
                          : isDay
                          ? 'hover:bg-stone-100 text-stone-800'
                          : 'hover:bg-white/5 text-stone-200'
                      }`}
                    >
                      <span className="truncate">
                        <span className="opacity-80 mr-1.5">{item.labelBn} ·</span>
                        {item.titleBn}
                      </span>
                      <span className="text-[10px] opacity-75 shrink-0 tabular-nums">পৃ. {item.pageBn}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Reader Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="hidden lg:block lg:col-span-4 sticky top-4 space-y-3">
          <div
            className={`rounded-2xl border p-3.5 space-y-2.5 ${
              isDay ? 'bg-[#FBF9F5] border-stone-200 text-stone-900' : 'bg-[#071c20] border-[#153e46] text-stone-100'
            }`}
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-200/80 dark:border-white/10">
              <div className="text-xs font-extrabold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>অধ্যায় সূচিপত্র ({ALL_GOTRO_ALL_CHAPTERS.length.toLocaleString('bn-BD')}টি অংশ)</span>
              </div>
              <span className="text-[11px] tabular-nums opacity-65">
                {activeChapterIndex + 1}/{ALL_GOTRO_ALL_CHAPTERS.length}
              </span>
            </div>

            <div className="space-y-3 max-h-[65vh] overflow-y-auto pr-1">
              {groupedToc.map((grp) => (
                <div key={grp.groupBn} className="space-y-1">
                  <div className="px-2 text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    {grp.groupBn}
                  </div>
                  {grp.items.map((item) => {
                    const isAct = item.chapterId === activeChapterId;
                    return (
                      <button
                        key={item.chapterId}
                        type="button"
                        onClick={() => selectChapter(item.chapterId)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition cursor-pointer flex items-start justify-between gap-2 ${
                          isAct
                            ? 'bg-emerald-700 text-white font-bold shadow-xs'
                            : isDay
                            ? 'hover:bg-stone-100 text-stone-800'
                            : 'hover:bg-white/5 text-stone-200'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className={`text-[10px] font-bold ${isAct ? 'text-emerald-100' : 'text-amber-700 dark:text-amber-400'}`}>
                            {item.labelBn}
                          </div>
                          <div className="leading-snug mt-0.5">{item.titleBn}</div>
                        </div>
                        <span className="text-[10px] opacity-75 shrink-0 tabular-nums pt-0.5">
                          পৃ. {item.pageBn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {activeChapter.sections.length > 0 && (
              <div className="pt-2.5 border-t border-stone-200/80 dark:border-white/10 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                  এই অধ্যায়ের অনুচ্ছেদ
                </div>
                <div className="max-h-40 overflow-y-auto space-y-0.5 pr-1">
                  {activeChapter.sections.map((sec: AllGotroSection) => (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`ag-sec-${sec.id}`);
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

        {/* Active Chapter Canvas */}
        <article
          className={`lg:col-span-8 rounded-2xl border p-5 sm:p-8 space-y-6 ${
            isDay ? 'bg-[#FBF9F5] border-stone-200 text-stone-900' : 'bg-[#071c20] border-[#153e46] text-stone-100'
          }`}
        >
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

          <div className="max-w-3xl space-y-6">
            {activeChapter.introBlocks.length > 0 && (
              <div className="space-y-4">
                {activeChapter.introBlocks.map((b, idx) => renderBlock(b, idx))}
              </div>
            )}

            {activeChapter.sections.map((sec) => (
              <section
                key={sec.id}
                id={`ag-sec-${sec.id}`}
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
                <div className="space-y-4">{sec.blocks.map((b, bIdx) => renderBlock(b, bIdx))}</div>
              </section>
            ))}

            {activeChapter.summary && renderBlock(activeChapter.summary, 9999)}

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
                        id={`ag-fn-${activeChapter.id}-${fn.numBn}`}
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

          {/* Prev / Next Navigation */}
          <nav className="pt-5 border-t border-stone-200/90 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && selectChapter(ALL_GOTRO_ALL_CHAPTERS[activeChapterIndex - 1].id)}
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
                  ? `${isBn ? 'পূর্ববর্তী' : 'Prev'}: ${ALL_GOTRO_ALL_CHAPTERS[activeChapterIndex - 1].badgeTextBn}`
                  : isBn
                  ? 'শুরু'
                  : 'Start'}
              </span>
            </button>

            <span className="text-xs font-semibold tabular-nums opacity-70">
              {activeChapter.badgeTextBn} ({activeChapterIndex + 1}/{ALL_GOTRO_ALL_CHAPTERS.length})
            </span>

            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && selectChapter(ALL_GOTRO_ALL_CHAPTERS[activeChapterIndex + 1].id)}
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
                  ? `${isBn ? 'পরবর্তী' : 'Next'}: ${ALL_GOTRO_ALL_CHAPTERS[activeChapterIndex + 1].badgeTextBn}`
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
