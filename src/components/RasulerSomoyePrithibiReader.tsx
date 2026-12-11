/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  List,
  Search,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  BookBulletItem,
  BookChapter,
  BookContentBlock,
  CalloutTone,
  RASULER_SOMOYE_PRITHIBI_CHAPTERS,
  RASULER_SOMOYE_PRITHIBI_META,
  RASULER_SOMOYE_PRITHIBI_PARTS,
  formatBookChapterAsText,
  formatFullBookAsText,
  getBookChapterById,
  getBookChapterByOrder,
  getBookSearchableText,
  getFirstChapterForPart,
  getPartForChapter,
} from '../data/rasulerSomoyePrithibiBook';
import { copyToClipboard } from '../utils/clipboard';
import { soundHaptics } from '../utils/audioHaptics';
import { ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import { useBackLayer } from '../utils/backNavigation';

interface RasulerSomoyePrithibiReaderProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  initialOrderNo?: number;
  visitedChapters: Record<number, boolean>;
  onMarkVisited: (orderNo: number) => void;
  onClose: () => void;
  onOpenShareModal?: (content: ShareableContent, focus: 'share' | 'download') => void;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBnNumber = (num: number, padZero = false): string => {
  const raw = padZero ? String(num).padStart(2, '0') : String(num);
  return raw.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
};

const FONT_SCALE_STORAGE_KEY = 'zikrmate_rsp_font_scale_v1';
const FONT_SCALES = [0, 1, 2, 3] as const;
type FontScaleStep = (typeof FONT_SCALES)[number];

export const RasulerSomoyePrithibiReader: React.FC<RasulerSomoyePrithibiReaderProps> = ({
  themeMode = 'day',
  selectedLanguage = 'bn',
  soundEnabled = true,
  initialOrderNo = 1,
  visitedChapters,
  onMarkVisited,
  onClose,
  onOpenShareModal,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [activeOrderNo, setActiveOrderNo] = useState<number>(initialOrderNo);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [copiedChapterId, setCopiedChapterId] = useState<string | null>(null);
  const [fontScale, setFontScale] = useState<FontScaleStep>(() => {
    try {
      const saved = Number(localStorage.getItem(FONT_SCALE_STORAGE_KEY));
      if (saved === 0 || saved === 1 || saved === 2 || saved === 3) return saved;
    } catch {
      // ignore storage read error
    }
    return 1;
  });

  const mainScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveOrderNo(initialOrderNo);
  }, [initialOrderNo]);

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SCALE_STORAGE_KEY, String(fontScale));
    } catch {
      // ignore storage write error
    }
  }, [fontScale]);

  useBackLayer(
    isMobileDrawerOpen,
    () => setIsMobileDrawerOpen(false),
    'rasuler-prithibi-toc-drawer'
  );

  const totalChapters = RASULER_SOMOYE_PRITHIBI_CHAPTERS.length;

  const currentChapter: BookChapter = useMemo(() => {
    return getBookChapterByOrder(activeOrderNo) || RASULER_SOMOYE_PRITHIBI_CHAPTERS[0];
  }, [activeOrderNo]);

  const currentPart = useMemo(() => getPartForChapter(currentChapter), [currentChapter]);

  const isFirstChapterInPart = useMemo(() => {
    const first = getFirstChapterForPart(currentPart.id);
    return first?.id === currentChapter.id;
  }, [currentPart.id, currentChapter.id]);

  const prevChapter = useMemo(
    () => (currentChapter.orderNo > 1 ? getBookChapterByOrder(currentChapter.orderNo - 1) : undefined),
    [currentChapter.orderNo]
  );

  const nextChapter = useMemo(
    () =>
      currentChapter.orderNo < totalChapters
        ? getBookChapterByOrder(currentChapter.orderNo + 1)
        : undefined,
    [currentChapter.orderNo, totalChapters]
  );

  const searchableIndex = useMemo(() => {
    const map = new Map<string, string>();
    RASULER_SOMOYE_PRITHIBI_CHAPTERS.forEach((ch) => {
      map.set(ch.id, getBookSearchableText(ch));
    });
    return map;
  }, []);

  const filteredPartsWithChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RASULER_SOMOYE_PRITHIBI_PARTS.map((part) => {
      const chapters = part.chapterIds
        .map((id) => getBookChapterById(id))
        .filter((ch): ch is BookChapter => Boolean(ch))
        .filter((ch) => {
          if (!q) return true;
          const haystack = searchableIndex.get(ch.id) || '';
          return (
            haystack.includes(q) ||
            part.partNoBn.toLowerCase().includes(q) ||
            part.titleBn.toLowerCase().includes(q)
          );
        });
      return { part, chapters };
    }).filter((group) => group.chapters.length > 0);
  }, [searchQuery, searchableIndex]);

  const matchedChapterCount = useMemo(
    () => filteredPartsWithChapters.reduce((sum, g) => sum + g.chapters.length, 0),
    [filteredPartsWithChapters]
  );

  const visitedCount = useMemo(
    () => Object.keys(visitedChapters || {}).length,
    [visitedChapters]
  );

  const progressPct = Math.round((currentChapter.orderNo / totalChapters) * 100);

  const selectChapter = (orderNo: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveOrderNo(orderNo);
    onMarkVisited(orderNo);
    setIsMobileDrawerOpen(false);
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const adjustFontScale = (delta: -1 | 1) => {
    if (soundEnabled) soundHaptics.playTap();
    setFontScale((prev) => {
      const next = prev + delta;
      if (next <= 0) return 0;
      if (next >= 3) return 3;
      return next as FontScaleStep;
    });
  };

  const handleCopyChapter = async () => {
    if (soundEnabled) soundHaptics.playTap();
    const ok = await copyToClipboard(formatBookChapterAsText(currentChapter));
    if (ok) {
      setCopiedChapterId(currentChapter.id);
      setTimeout(() => {
        setCopiedChapterId((cur) => (cur === currentChapter.id ? null : cur));
      }, 2000);
    }
  };

  const buildFullBookShare = (): ShareableContent => ({
    id: 'rasuler-somoye-prithibi-full',
    badge: isBn ? 'সীরাতুন নবী ﷺ · পূর্ণাঙ্গ বিশ্ব-প্রেক্ষাপট গ্রন্থ' : 'Seerat-un-Nabi ﷺ · Global Seerah Monograph',
    title: isBn
      ? RASULER_SOMOYE_PRITHIBI_META.elevatedTitleBn
      : RASULER_SOMOYE_PRITHIBI_META.elevatedTitleEn,
    subtitle: `${RASULER_SOMOYE_PRITHIBI_META.bookSubtitleBn} · ${RASULER_SOMOYE_PRITHIBI_META.totalPagesBn}`,
    arabic: RASULER_SOMOYE_PRITHIBI_META.arabicTitle,
    body: RASULER_SOMOYE_PRITHIBI_META.spanDescriptionBn,
    highlights: RASULER_SOMOYE_PRITHIBI_PARTS.map(
      (part) =>
        `${part.partNoBn} : ${part.titleBn} (${toBnNumber(part.chapterIds.length)}টি অধ্যায়)`
    ),
    reference: `${RASULER_SOMOYE_PRITHIBI_META.publisherBn} · ${RASULER_SOMOYE_PRITHIBI_META.publishedDateBn} · ${RASULER_SOMOYE_PRITHIBI_META.website}`,
    fullDocumentText: formatFullBookAsText(),
    fileNamePrefix: 'Rasuler-Somoye-Prithibi-Full-Book',
  });

  const buildChapterShare = (): ShareableContent => ({
    id: `rasuler-somoye-prithibi-${currentChapter.id}`,
    badge: `${RASULER_SOMOYE_PRITHIBI_META.bookTitleBn} · ${currentChapter.codeBn}`,
    title: currentChapter.titleBn,
    subtitle: `${currentChapter.partLabelBn} · ${currentChapter.pageRangeBn}`,
    arabic: RASULER_SOMOYE_PRITHIBI_META.arabicTitle,
    body: formatBookChapterAsText(currentChapter),
    highlights: currentChapter.coreSummaryBn ? [currentChapter.coreSummaryBn] : undefined,
    reference: `${RASULER_SOMOYE_PRITHIBI_META.publisherBn} · ${RASULER_SOMOYE_PRITHIBI_META.website}`,
    fullDocumentText: formatBookChapterAsText(currentChapter),
    fileNamePrefix: `Rasuler-Somoye-Prithibi-${currentChapter.id}`,
  });

  const proseSizeClass =
    fontScale === 0
      ? 'text-[14px] sm:text-[15px] leading-[1.82]'
      : fontScale === 1
      ? 'text-[15.5px] sm:text-[16.5px] leading-[1.86]'
      : fontScale === 2
      ? 'text-[17px] sm:text-[18.5px] leading-[1.9]'
      : 'text-[18.5px] sm:text-[20px] leading-[1.92]';

  const getCalloutSurfaceClass = (tone: CalloutTone = 'neutral'): string => {
    if (tone === 'gold') {
      return isDay
        ? 'bg-[#FBF7EC] border-[#E7D8B1] text-stone-800'
        : 'bg-[#1a1808] border-amber-700/45 text-amber-50';
    }
    if (tone === 'warning') {
      return isDay
        ? 'bg-[#FDF6EE] border-[#E8CBB0] text-stone-800'
        : 'bg-[#1c1209] border-orange-700/45 text-orange-50';
    }
    if (tone === 'emerald') {
      return isDay
        ? 'bg-[#F1F9F5] border-emerald-200/90 text-stone-800'
        : 'bg-[#06231c] border-emerald-700/50 text-emerald-50';
    }
    if (tone === 'slate') {
      return isDay
        ? 'bg-[#F4F5F6] border-stone-200 text-stone-800'
        : 'bg-[#081a18] border-emerald-800/50 text-emerald-100';
    }
    return isDay
      ? 'bg-[#F7F4EE] border-[#E3DDD1] text-stone-800'
      : 'bg-[#07201a] border-emerald-800/55 text-emerald-50';
  };

  const renderBulletList = (items: BookBulletItem[], ordered?: boolean) => {
    const ListTag = ordered ? 'ol' : 'ul';
    return (
      <ListTag
        className={`space-y-2.5 ${
          ordered ? 'list-decimal pl-5 sm:pl-6' : 'list-none pl-0'
        }`}
      >
        {items.map((item, idx) => (
          <li
            key={idx}
            className={`${proseSizeClass} ${
              ordered
                ? ''
                : 'relative pl-4 sm:pl-5'
            } ${isDay ? 'text-stone-800' : 'text-emerald-50/90'}`}
          >
            {!ordered && (
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[0.65em] w-1.5 h-1.5 rounded-sm rotate-45 ${
                  isDay ? 'bg-emerald-700/65' : 'bg-amber-400/75'
                }`}
              />
            )}
            {item.lead ? (
              <>
                <strong
                  className={`font-bold ${
                    isDay ? 'text-stone-950' : 'text-amber-200'
                  }`}
                >
                  {item.lead}
                </strong>
                <span className="mx-1.5 opacity-60">:</span>
                <span>{item.text}</span>
              </>
            ) : (
              <span>{item.text}</span>
            )}
          </li>
        ))}
      </ListTag>
    );
  };

  const renderDataTable = (
    headers: string[],
    rows: string[][],
    title?: string,
    footnote?: string
  ) => (
    <div className="space-y-2">
      {title && (
        <p
          className={`text-xs sm:text-sm font-bold tracking-tight ${
            isDay ? 'text-stone-800' : 'text-amber-200'
          }`}
        >
          {title}
        </p>
      )}
      <div
        className={`overflow-x-auto rounded-xl border ${
          isDay
            ? 'border-stone-200 bg-white'
            : 'border-emerald-800/60 bg-[#051a15]'
        }`}
      >
        <table className="w-full text-left border-collapse tabular-nums">
          <thead>
            <tr
              className={`border-b ${
                isDay
                  ? 'bg-[#F5F1E8] border-stone-200 text-stone-900'
                  : 'bg-[#082720] border-emerald-800/70 text-amber-200'
              }`}
            >
              {headers.map((h, i) => (
                <th
                  key={i}
                  className="px-3 sm:px-4 py-2.5 text-[11.5px] sm:text-xs font-extrabold tracking-wide whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200/70 dark:divide-emerald-900/50">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={
                  rIdx % 2 === 1
                    ? isDay
                      ? 'bg-[#FAF8F4]'
                      : 'bg-[#062019]/70'
                    : isDay
                    ? 'bg-white'
                    : 'bg-[#051a15]'
                }
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-3 sm:px-4 py-2.5 text-[12.5px] sm:text-[13.5px] leading-relaxed align-top ${
                      cIdx === 0
                        ? isDay
                          ? 'font-bold text-stone-900'
                          : 'font-bold text-emerald-100'
                        : isDay
                        ? 'text-stone-700'
                        : 'text-emerald-100/85'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && (
        <p
          className={`text-[11.5px] sm:text-xs leading-relaxed ${
            isDay ? 'text-stone-500' : 'text-emerald-300/75'
          }`}
        >
          {footnote}
        </p>
      )}
    </div>
  );

  const renderBlock = (block: BookContentBlock, idx: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={idx}
            className={`${proseSizeClass} ${
              block.emphasis
                ? isDay
                  ? 'font-semibold text-stone-950'
                  : 'font-semibold text-amber-100'
                : isDay
                ? 'text-stone-800'
                : 'text-emerald-50/90'
            }`}
          >
            {block.text}
          </p>
        );

      case 'subheading':
        return (
          <h4
            key={idx}
            className={`pt-2 text-base sm:text-lg font-extrabold tracking-tight text-balance ${
              isDay ? 'text-emerald-950' : 'text-amber-300'
            }`}
          >
            {block.text}
          </h4>
        );

      case 'bullets':
        return (
          <div key={idx} className="space-y-2.5">
            {block.title && (
              <p
                className={`text-sm sm:text-[15px] font-bold ${
                  isDay ? 'text-stone-900' : 'text-amber-200'
                }`}
              >
                {block.title}
              </p>
            )}
            {renderBulletList(block.items, block.ordered)}
          </div>
        );

      case 'table':
        return (
          <div key={idx}>
            {renderDataTable(block.headers, block.rows, block.title, block.footnote)}
          </div>
        );

      case 'scripture':
        return (
          <figure
            key={idx}
            className={`rounded-xl border px-4 py-4 sm:px-6 sm:py-5 space-y-3 ${
              isDay
                ? 'bg-[#F8F5EC] border-[#E3D9BD]'
                : 'bg-[#07211a] border-emerald-700/55'
            }`}
          >
            <div
              className={`flex items-center justify-between text-[11px] font-bold tracking-wide ${
                isDay ? 'text-amber-800' : 'text-amber-300'
              }`}
            >
              <span>{block.kind === 'quran' ? 'আল-কুরআনুল কারীম' : 'হাদিসে রাসূল ﷺ'}</span>
              <span>{block.source}</span>
            </div>
            <blockquote
              dir="rtl"
              className={`font-arabic text-xl sm:text-2xl leading-[2.1] text-right ${
                isDay ? 'text-stone-900' : 'text-amber-100'
              }`}
            >
              {block.arabic}
            </blockquote>
            {block.translation && (
              <figcaption
                className={`pt-2.5 border-t text-[13.5px] sm:text-[15px] leading-relaxed ${
                  isDay
                    ? 'border-[#E6DEC8] text-stone-700'
                    : 'border-emerald-800/60 text-emerald-100/90'
                }`}
              >
                {block.translation}
              </figcaption>
            )}
          </figure>
        );

      case 'callout':
        return (
          <aside
            key={idx}
            className={`rounded-xl border px-4 py-4 sm:px-5 sm:py-4.5 space-y-3 ${getCalloutSurfaceClass(
              block.tone
            )}`}
          >
            {block.title && (
              <h5
                className={`text-sm sm:text-[15.5px] font-extrabold tracking-tight ${
                  isDay ? 'text-stone-950' : 'text-amber-200'
                }`}
              >
                {block.title}
              </h5>
            )}
            {block.arabicInline && (
              <p
                dir="rtl"
                className={`font-arabic text-lg sm:text-xl leading-loose text-right py-1 ${
                  isDay ? 'text-stone-900' : 'text-amber-100'
                }`}
              >
                {block.arabicInline}
              </p>
            )}
            {block.paragraphs &&
              block.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className={`${proseSizeClass} opacity-95`}>
                  {p}
                </p>
              ))}
            {block.bullets && renderBulletList(block.bullets, false)}
            {block.table && renderDataTable(block.table.headers, block.table.rows)}
            {block.footnote && (
              <p
                className={`pt-2 border-t text-xs leading-relaxed ${
                  isDay
                    ? 'border-stone-300/60 text-stone-600'
                    : 'border-emerald-800/60 text-emerald-300/80'
                }`}
              >
                {block.footnote}
              </p>
            )}
          </aside>
        );

      case 'timeline':
        return (
          <div
            key={idx}
            className={`rounded-xl border divide-y ${
              isDay
                ? 'bg-white border-stone-200 divide-stone-200/80'
                : 'bg-[#051a15] border-emerald-800/60 divide-emerald-900/50'
            }`}
          >
            {block.items.map((item, tIdx) => (
              <div
                key={tIdx}
                className="px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-5"
              >
                <div
                  className={`sm:w-44 shrink-0 text-xs sm:text-[13px] font-extrabold tabular-nums ${
                    isDay ? 'text-emerald-800' : 'text-amber-300'
                  }`}
                >
                  {item.period}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  {item.title && (
                    <p
                      className={`text-sm font-bold ${
                        isDay ? 'text-stone-900' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </p>
                  )}
                  <p
                    className={`text-[13.5px] sm:text-[14.5px] leading-relaxed ${
                      isDay ? 'text-stone-700' : 'text-emerald-100/85'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'flowchain':
        return (
          <div key={idx} className="space-y-4">
            {block.chains.map((chain, cIdx) => (
              <div
                key={cIdx}
                className={`rounded-xl border p-3.5 sm:p-4 space-y-3 ${
                  isDay
                    ? 'bg-[#FAF8F4] border-stone-200'
                    : 'bg-[#061e19] border-emerald-800/60'
                }`}
              >
                {chain.title && (
                  <p
                    className={`text-xs sm:text-sm font-extrabold tracking-tight ${
                      isDay ? 'text-emerald-900' : 'text-amber-300'
                    }`}
                  >
                    {chain.title}
                  </p>
                )}

                <div className="flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-2">
                  {chain.nodes.map((node, nIdx) => (
                    <React.Fragment key={nIdx}>
                      <div
                        className={`rounded-lg border px-3 py-2 flex-1 min-w-[140px] ${
                          node.highlight
                            ? isDay
                              ? 'bg-[#EEF8F3] border-emerald-300 text-emerald-950'
                              : 'bg-emerald-900/45 border-emerald-500/55 text-amber-100'
                            : isDay
                            ? 'bg-white border-stone-200 text-stone-800'
                            : 'bg-[#041511] border-emerald-800/60 text-emerald-100'
                        }`}
                      >
                        <p className="text-[12.5px] sm:text-[13px] font-bold leading-snug">
                          {node.title}
                        </p>
                        {node.subtitle && (
                          <p
                            className={`mt-0.5 text-[11px] leading-snug ${
                              isDay ? 'text-stone-500' : 'text-emerald-300/75'
                            }`}
                          >
                            {node.subtitle}
                          </p>
                        )}
                      </div>
                      {nIdx < chain.nodes.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`self-center text-xs font-bold select-none ${
                            isDay ? 'text-stone-400' : 'text-emerald-400/60'
                          }`}
                        >
                          <span className="hidden md:inline">→</span>
                          <span className="md:hidden">↓</span>
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {chain.result && (
                  <div
                    className={`pt-2.5 border-t text-xs sm:text-[13px] font-semibold leading-relaxed ${
                      isDay
                        ? 'border-stone-200 text-emerald-900'
                        : 'border-emerald-800/60 text-amber-200'
                    }`}
                  >
                    <span className="opacity-75">ফলাফল : </span>
                    <span>{chain.result}</span>
                  </div>
                )}

                {chain.caption && (
                  <p
                    className={`text-[11.5px] leading-relaxed ${
                      isDay ? 'text-stone-500' : 'text-emerald-300/75'
                    }`}
                  >
                    {chain.caption}
                  </p>
                )}
              </div>
            ))}
          </div>
        );

      case 'questions':
        return (
          <div key={idx} className="space-y-4">
            {block.groups.map((grp, gIdx) => (
              <div
                key={gIdx}
                className={`rounded-xl border p-4 space-y-2.5 ${
                  isDay
                    ? 'bg-white border-stone-200'
                    : 'bg-[#051a15] border-emerald-800/60'
                }`}
              >
                <h5
                  className={`text-sm font-extrabold pb-2 border-b ${
                    isDay
                      ? 'border-stone-200 text-emerald-900'
                      : 'border-emerald-800/60 text-amber-300'
                  }`}
                >
                  {grp.partTitle}
                </h5>
                <ol className="space-y-2 list-decimal pl-5">
                  {grp.questions.map((q, qIdx) => (
                    <li
                      key={qIdx}
                      className={`${proseSizeClass} ${
                        isDay ? 'text-stone-800' : 'text-emerald-50/90'
                      }`}
                    >
                      {q}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        );

      case 'note':
        return (
          <p
            key={idx}
            className={`text-xs sm:text-[13px] leading-relaxed px-3.5 py-2.5 rounded-lg border ${
              isDay
                ? 'bg-[#F6F3EC] border-stone-200 text-stone-600'
                : 'bg-[#061e19] border-emerald-800/50 text-emerald-200/80'
            }`}
          >
            {block.text}
          </p>
        );

      default:
        return null;
    }
  };

  const renderTocSidebarContent = () => (
    <div className="flex flex-col h-full min-h-0">
      {/* Search + Read Count */}
      <div
        className={`p-3.5 border-b space-y-2.5 shrink-0 ${
          isDay ? 'border-stone-200 bg-[#F7F4EE]' : 'border-emerald-800/60 bg-[#051a15]'
        }`}
      >
        <div className="flex items-center justify-between text-[11.5px] font-bold tabular-nums">
          <span className={isDay ? 'text-stone-700' : 'text-emerald-200'}>
            {isBn
              ? `সূচিপত্র (${toBnNumber(matchedChapterCount)}টি অধ্যায়)`
              : `Index (${matchedChapterCount} Chapters)`}
          </span>
          <span className={isDay ? 'text-emerald-700' : 'text-amber-300'}>
            {isBn
              ? `পঠিত ${toBnNumber(visitedCount)}/${toBnNumber(totalChapters)}`
              : `Read ${visitedCount}/${totalChapters}`}
          </span>
        </div>

        <div className="relative">
          <Search
            className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDay ? 'text-stone-400' : 'text-emerald-400/70'
            }`}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isBn ? 'পুরো বইয়ে খুঁজুন (দেশ, শাসক, সন)...' : 'Search entire book...'}
            aria-label={isBn ? 'পুরো বইয়ে খুঁজুন' : 'Search entire book'}
            className={`w-full pl-8 pr-8 py-2 rounded-lg border text-xs outline-none transition-colors ${
              isDay
                ? 'bg-white border-stone-300 text-stone-900 placeholder:text-stone-400 focus:border-emerald-600'
                : 'bg-[#041511] border-emerald-800 text-white placeholder:text-emerald-400/60 focus:border-amber-400'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={isBn ? 'খোঁজ মুছুন' : 'Clear search'}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded cursor-pointer ${
                isDay ? 'text-stone-400 hover:text-stone-700' : 'text-emerald-300 hover:text-white'
              }`}
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped 7-Part Chapter Index */}
      <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-4">
        {filteredPartsWithChapters.length === 0 ? (
          <div className="py-10 text-center space-y-1.5">
            <p className={`text-xs font-bold ${isDay ? 'text-stone-600' : 'text-emerald-200'}`}>
              {isBn ? 'কোনো অধ্যায় পাওয়া যায়নি' : 'No matching chapters found'}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className={`text-xs font-semibold underline cursor-pointer ${
                isDay ? 'text-emerald-700' : 'text-amber-300'
              }`}
            >
              {isBn ? 'সব অধ্যায় দেখুন' : 'Show all chapters'}
            </button>
          </div>
        ) : (
          filteredPartsWithChapters.map(({ part, chapters }) => (
            <div key={part.id} className="space-y-1.5">
              <div className="px-1.5 flex items-baseline justify-between gap-2">
                <div className="min-w-0">
                  <span
                    className="text-[11px] font-extrabold tracking-wide"
                    style={{ color: isDay ? part.accentHex : '#fbbf24' }}
                  >
                    {part.partNoBn}
                  </span>
                  <span aria-hidden="true" className="mx-1.5 opacity-35 text-xs">
                    ·
                  </span>
                  <span
                    className={`text-[11.5px] font-extrabold ${
                      isDay ? 'text-stone-800' : 'text-emerald-100'
                    }`}
                  >
                    {part.titleBn}
                  </span>
                </div>
                <span
                  className={`text-[10.5px] font-semibold tabular-nums shrink-0 ${
                    isDay ? 'text-stone-400' : 'text-emerald-400/70'
                  }`}
                >
                  {toBnNumber(chapters.length)}
                </span>
              </div>

              <div className="space-y-1">
                {chapters.map((ch) => {
                  const isActive = ch.orderNo === currentChapter.orderNo;
                  const isRead = Boolean(visitedChapters?.[ch.orderNo]);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => selectChapter(ch.orderNo)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
                        isActive
                          ? isDay
                            ? 'bg-emerald-900 text-white border-emerald-900'
                            : 'bg-emerald-800 text-white border-emerald-500/70'
                          : isDay
                          ? 'bg-white hover:bg-[#F3EFE6] border-stone-200/80 text-stone-800'
                          : 'bg-[#061f19] hover:bg-emerald-900/40 border-emerald-800/50 text-emerald-100'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-extrabold tabular-nums pt-0.5 shrink-0 ${
                          isActive
                            ? 'text-amber-300'
                            : isDay
                            ? 'text-stone-400'
                            : 'text-emerald-400/75'
                        }`}
                      >
                        {toBnNumber(ch.orderNo, true)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-bold leading-snug">
                          {ch.titleBn}
                        </p>
                        <p
                          className={`mt-0.5 text-[10.5px] tabular-nums truncate ${
                            isActive
                              ? 'text-emerald-100/85'
                              : isDay
                              ? 'text-stone-500'
                              : 'text-emerald-300/70'
                          }`}
                        >
                          {ch.codeBn} · {ch.pageRangeBn}
                        </p>
                      </div>
                      {isRead && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isActive
                              ? 'text-amber-300'
                              : isDay
                              ? 'text-emerald-600'
                              : 'text-emerald-400'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={RASULER_SOMOYE_PRITHIBI_META.elevatedTitleBn}
      className={`fixed inset-0 z-50 flex flex-col ${
        isDay ? 'bg-[#FBF9F5] text-stone-900' : 'bg-[#03130f] text-emerald-50'
      }`}
    >
      {/* Compact Sticky Museum Reader Top Bar */}
      <header
        className={`shrink-0 border-b ${
          isDay
            ? 'bg-[#053328] border-emerald-950 text-white'
            : 'bg-[#041d17] border-emerald-800/80 text-white'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-2.5 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Zone: Back + Book Title */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onClose();
              }}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isBn ? 'সীরাতে ফিরুন' : 'Back'}</span>
            </button>

            <h2 className="text-xs sm:text-sm md:text-base font-black tracking-tight text-white truncate">
              {isBn
                ? RASULER_SOMOYE_PRITHIBI_META.elevatedTitleBn
                : RASULER_SOMOYE_PRITHIBI_META.elevatedTitleEn}
            </h2>
          </div>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* Mobile TOC Drawer Trigger */}
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setIsMobileDrawerOpen(true);
              }}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <List className="w-3.5 h-3.5" />
              <span>{isBn ? 'সূচি' : 'Index'}</span>
            </button>

            {/* Font Scale Controls (A- / A+) */}
            <div className="hidden sm:flex items-center rounded-lg bg-black/25 border border-white/15 p-0.5">
              <button
                type="button"
                onClick={() => adjustFontScale(-1)}
                disabled={fontScale === 0}
                aria-label={isBn ? 'লেখা ছোট করুন' : 'Decrease font size'}
                className="px-2 py-1 text-[11px] font-bold text-emerald-100 hover:text-white disabled:opacity-35 cursor-pointer"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => adjustFontScale(1)}
                disabled={fontScale === 3}
                aria-label={isBn ? 'লেখা বড় করুন' : 'Increase font size'}
                className="px-2 py-1 text-[11px] font-bold text-emerald-100 hover:text-white disabled:opacity-35 cursor-pointer"
              >
                A+
              </button>
            </div>

            {/* Direct Original PDF Link */}
            <a
              href={RASULER_SOMOYE_PRITHIBI_META.pdfAssetUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={isBn ? 'মূল ই-বুক PDF খুলুন বা ডাউনলোড করুন' : 'Open Original PDF'}
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] sm:text-xs font-bold text-amber-200 transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{isBn ? 'মূল PDF' : 'PDF'}</span>
            </a>

            {/* Copy Current Chapter */}
            <button
              type="button"
              onClick={handleCopyChapter}
              title={isBn ? 'অধ্যায় কপি করুন' : 'Copy chapter'}
              aria-label={isBn ? 'অধ্যায় কপি করুন' : 'Copy chapter'}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-bold text-emerald-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedChapterId === currentChapter.id ? (
                <Check className="w-3.5 h-3.5 text-amber-300" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="hidden xl:inline">
                {copiedChapterId === currentChapter.id
                  ? isBn
                    ? 'কপি হয়েছে'
                    : 'Copied'
                  : isBn
                  ? 'কপি'
                  : 'Copy'}
              </span>
            </button>

            {onOpenShareModal && (
              <ShareDownloadButtons
                selectedLanguage={selectedLanguage}
                themeMode="night"
                variant="hero"
                onShare={() => onOpenShareModal(buildChapterShare(), 'share')}
                onDownload={() => onOpenShareModal(buildFullBookShare(), 'download')}
              />
            )}

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onClose();
              }}
              aria-label={isBn ? 'পাঠক বন্ধ করুন' : 'Close reader'}
              className="p-2 rounded-lg hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hairline Reading Depth Progress */}
        <div className="h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-amber-400 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Split Reading Canvas: 330px Left Index + Wide Editorial Prose Column */}
      <div className="flex-1 min-h-0 flex max-w-[1440px] w-full mx-auto">
        {/* Desktop Persistent Sticky TOC Sidebar */}
        <aside
          className={`hidden lg:flex flex-col w-[330px] xl:w-[350px] shrink-0 border-r min-h-0 ${
            isDay
              ? 'border-stone-200 bg-[#F7F4EE]'
              : 'border-emerald-800/60 bg-[#051a15]'
          }`}
        >
          {renderTocSidebarContent()}
        </aside>

        {/* Primary Book Reading Viewport */}
        <main
          ref={mainScrollRef}
          className="flex-1 min-w-0 min-h-0 overflow-y-auto px-4 py-6 sm:px-8 sm:py-9 lg:px-12 pb-24"
        >
          <article className="max-w-3xl mx-auto space-y-7">
            {/* Compact Mobile Utility Strip (Font Scale + Chapter Copy) */}
            <div className="flex sm:hidden items-center justify-between gap-2 pb-2 border-b border-stone-200/80 dark:border-emerald-900/50">
              <div className="flex items-center gap-1.5">
                <span className={`text-[11px] font-bold ${isDay ? 'text-stone-500' : 'text-emerald-300/80'}`}>
                  {isBn ? 'অক্ষর :' : 'Size :'}
                </span>
                <button
                  type="button"
                  onClick={() => adjustFontScale(-1)}
                  disabled={fontScale === 0}
                  className={`px-2 py-1 rounded border text-[11px] font-bold disabled:opacity-40 cursor-pointer ${
                    isDay
                      ? 'bg-white border-stone-300 text-stone-800'
                      : 'bg-[#062019] border-emerald-800 text-emerald-100'
                  }`}
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => adjustFontScale(1)}
                  disabled={fontScale === 3}
                  className={`px-2 py-1 rounded border text-[11px] font-bold disabled:opacity-40 cursor-pointer ${
                    isDay
                      ? 'bg-white border-stone-300 text-stone-800'
                      : 'bg-[#062019] border-emerald-800 text-emerald-100'
                  }`}
                >
                  A+
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyChapter}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-bold cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-700'
                    : 'bg-[#062019] border-emerald-800 text-emerald-100'
                }`}
              >
                {copiedChapterId === currentChapter.id ? (
                  <Check className="w-3 h-3 text-emerald-600 dark:text-amber-300" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>
                  {copiedChapterId === currentChapter.id ? 'কপি হয়েছে' : 'অধ্যায় কপি'}
                </span>
              </button>
            </div>

            {/* Book Cover & Publication Colophon Banner on Chapter 01 (ভূমিকা) */}
            {currentChapter.orderNo === 1 && (
              <section
                className={`rounded-2xl border p-5 sm:p-7 space-y-5 ${
                  isDay
                    ? 'bg-white border-stone-200'
                    : 'bg-[#062019] border-emerald-800/65'
                }`}
              >
                <div className="space-y-2.5 text-center sm:text-left">
                  <p
                    dir="rtl"
                    className={`font-arabic text-base sm:text-xl leading-relaxed sm:text-right ${
                      isDay ? 'text-amber-800' : 'text-amber-300'
                    }`}
                  >
                    {RASULER_SOMOYE_PRITHIBI_META.arabicTitle}
                  </p>
                  <p
                    className={`text-xs font-bold tracking-wide ${
                      isDay ? 'text-emerald-800' : 'text-emerald-300'
                    }`}
                  >
                    {RASULER_SOMOYE_PRITHIBI_META.bookSubtitleBn} ·{' '}
                    {RASULER_SOMOYE_PRITHIBI_META.totalPagesBn}
                  </p>
                  <h1
                    className={`text-2xl sm:text-3xl font-black tracking-tight text-balance ${
                      isDay ? 'text-stone-950' : 'text-white'
                    }`}
                  >
                    {RASULER_SOMOYE_PRITHIBI_META.bookTitleBn}
                  </h1>
                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      isDay ? 'text-stone-600' : 'text-emerald-100/85'
                    }`}
                  >
                    {RASULER_SOMOYE_PRITHIBI_META.spanDescriptionBn}
                  </p>
                </div>

                {/* Publication Metadata Grid (Accession Table) */}
                <dl
                  className={`rounded-xl border divide-y ${
                    isDay
                      ? 'bg-[#FAF8F4] border-stone-200 divide-stone-200/80'
                      : 'bg-[#041511] border-emerald-800/60 divide-emerald-900/50'
                  }`}
                >
                  {RASULER_SOMOYE_PRITHIBI_META.metadataRows.map((row) => (
                    <div
                      key={row.label}
                      className="px-3.5 py-2 sm:px-4 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4 text-xs sm:text-[13px]"
                    >
                      <dt
                        className={`sm:w-32 shrink-0 font-bold ${
                          isDay ? 'text-stone-500' : 'text-emerald-300/75'
                        }`}
                      >
                        {row.label}
                      </dt>
                      <dd
                        className={`font-semibold ${
                          isDay ? 'text-stone-900' : 'text-emerald-50'
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div
                  className={`space-y-1.5 text-xs leading-relaxed ${
                    isDay ? 'text-stone-600' : 'text-emerald-200/80'
                  }`}
                >
                  <p>{RASULER_SOMOYE_PRITHIBI_META.publisherNoteBn}</p>
                  <p className="font-medium">{RASULER_SOMOYE_PRITHIBI_META.symbolLegendBn}</p>
                </div>
              </section>
            )}

            {/* Part Divider Opener Banner on First Chapter of Each Part */}
            {isFirstChapterInPart && (
              <div
                className={`rounded-xl border px-4 py-3.5 sm:px-5 sm:py-4 space-y-1 ${
                  isDay
                    ? 'bg-[#F3EFE6] border-[#DFD8CA]'
                    : 'bg-[#07231c] border-emerald-700/55'
                }`}
              >
                <div
                  className="text-xs font-extrabold tracking-wide"
                  style={{ color: isDay ? currentPart.accentHex : '#fbbf24' }}
                >
                  {currentPart.partNoBn} · {currentPart.titleBn}
                </div>
                <p
                  className={`text-xs sm:text-[13.5px] leading-relaxed ${
                    isDay ? 'text-stone-700' : 'text-emerald-100/85'
                  }`}
                >
                  {currentPart.subtitleBn}
                </p>
              </div>
            )}

            {/* Curatorial Chapter Header */}
            <header
              className={`pb-5 border-b space-y-2.5 ${
                isDay ? 'border-stone-300/80' : 'border-emerald-800/70'
              }`}
            >
              {/* Zero-pill inline metadata line */}
              <div
                className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold tracking-wide tabular-nums ${
                  isDay ? 'text-stone-500' : 'text-emerald-300/80'
                }`}
              >
                <span className={isDay ? 'text-emerald-800' : 'text-amber-300'}>
                  {currentChapter.partLabelBn}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentChapter.codeBn}</span>
                <span aria-hidden="true">·</span>
                <span>{currentChapter.pageRangeBn}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {toBnNumber(currentChapter.orderNo, true)} / {toBnNumber(totalChapters)}
                </span>
              </div>

              <h3
                className={`text-2xl sm:text-3xl font-black tracking-tight text-balance leading-tight ${
                  isDay ? 'text-stone-950' : 'text-white'
                }`}
              >
                {currentChapter.titleBn}
              </h3>

              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDay ? 'text-stone-600' : 'text-emerald-100/85'
                }`}
              >
                {currentChapter.subtitleBn}
              </p>
            </header>

            {/* Core Summary Card (1px Hairline Border, Zero Thick Left Bar) */}
            {currentChapter.coreSummaryBn && (
              <section
                aria-label="মূল কথা"
                className={`rounded-xl border px-4 py-4 sm:px-5 sm:py-4.5 space-y-1.5 ${
                  isDay
                    ? 'bg-[#F4F8F5] border-emerald-200/90'
                    : 'bg-[#06221b] border-emerald-700/55'
                }`}
              >
                <div
                  className={`flex items-center gap-1.5 text-xs font-extrabold tracking-wide ${
                    isDay ? 'text-emerald-800' : 'text-amber-300'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>মূল কথা</span>
                </div>
                <p
                  className={`${proseSizeClass} font-medium ${
                    isDay ? 'text-stone-800' : 'text-emerald-50/95'
                  }`}
                >
                  {currentChapter.coreSummaryBn}
                </p>
              </section>
            )}

            {/* Complete Chapter Sections */}
            <div className="space-y-8">
              {currentChapter.sections.map((section) => (
                <section key={section.id} className="space-y-4">
                  <h4
                    className={`text-lg sm:text-xl font-black tracking-tight pb-2 border-b text-balance ${
                      isDay
                        ? 'border-stone-200 text-stone-900'
                        : 'border-emerald-800/60 text-white'
                    }`}
                  >
                    {section.titleBn}
                  </h4>

                  <div className="space-y-4">
                    {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                  </div>
                </section>
              ))}
            </div>

            {/* Chapter Closing Note */}
            {currentChapter.closingNoteBn && (
              <div
                className={`rounded-xl border px-4 py-3.5 sm:px-5 text-xs sm:text-[13.5px] leading-relaxed ${
                  isDay
                    ? 'bg-[#F7F4EE] border-stone-200 text-stone-600'
                    : 'bg-[#061e19] border-emerald-800/55 text-emerald-200/85'
                }`}
              >
                {currentChapter.closingNoteBn}
              </div>
            )}

            {/* Final Colophon on Last Chapter (পরিশিষ্ট ঙ) */}
            {currentChapter.orderNo === totalChapters && (
              <footer
                className={`rounded-2xl border p-5 space-y-2.5 text-center ${
                  isDay
                    ? 'bg-white border-stone-200 text-stone-700'
                    : 'bg-[#062019] border-emerald-800/65 text-emerald-100'
                }`}
              >
                <p
                  dir="rtl"
                  className={`font-arabic text-base sm:text-lg ${
                    isDay ? 'text-amber-800' : 'text-amber-300'
                  }`}
                >
                  والحمد لله رب العالمين · صلى الله على نبينا محمد وعلى آله وصحبه أجمعين
                </p>
                <p className="text-xs sm:text-sm font-bold">
                  {RASULER_SOMOYE_PRITHIBI_META.bookTitleBn} —{' '}
                  {RASULER_SOMOYE_PRITHIBI_META.bookSubtitleBn}
                </p>
                <p className="text-xs opacity-80">
                  {RASULER_SOMOYE_PRITHIBI_META.publisherNoteBn} ·{' '}
                  {RASULER_SOMOYE_PRITHIBI_META.publishedDateBn} ·{' '}
                  {RASULER_SOMOYE_PRITHIBI_META.website} · WhatsApp{' '}
                  {RASULER_SOMOYE_PRITHIBI_META.whatsapp}
                </p>
              </footer>
            )}

            {/* Prev / Next Chapter Navigation Bar */}
            <nav
              aria-label="অধ্যায় নেভিগেশন"
              className={`pt-5 border-t grid grid-cols-2 gap-2.5 sm:gap-4 ${
                isDay ? 'border-stone-200' : 'border-emerald-800/60'
              }`}
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => selectChapter(prevChapter.orderNo)}
                  className={`text-left px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl border transition-colors cursor-pointer flex items-center gap-2 sm:gap-3 min-w-0 ${
                    isDay
                      ? 'bg-white hover:bg-[#F5F1E8] border-stone-200 text-stone-800'
                      : 'bg-[#061f19] hover:bg-emerald-900/40 border-emerald-800/60 text-emerald-100'
                  }`}
                >
                  <ArrowLeft
                    className={`w-4 h-4 shrink-0 ${
                      isDay ? 'text-stone-500' : 'text-amber-300'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-[10.5px] font-bold tabular-nums truncate ${
                        isDay ? 'text-stone-500' : 'text-emerald-300/75'
                      }`}
                    >
                      পূর্ববর্তী · {prevChapter.codeBn}
                    </span>
                    <span className="block text-xs sm:text-sm font-extrabold truncate">
                      {prevChapter.titleBn}
                    </span>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => selectChapter(nextChapter.orderNo)}
                  className={`text-right px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-end gap-2 sm:gap-3 min-w-0 ${
                    isDay
                      ? 'bg-white hover:bg-[#F5F1E8] border-stone-200 text-stone-800'
                      : 'bg-[#061f19] hover:bg-emerald-900/40 border-emerald-800/60 text-emerald-100'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <span
                      className={`block text-[10.5px] font-bold tabular-nums truncate ${
                        isDay ? 'text-emerald-700' : 'text-amber-300'
                      }`}
                    >
                      পরবর্তী · {nextChapter.codeBn}
                    </span>
                    <span className="block text-xs sm:text-sm font-extrabold truncate">
                      {nextChapter.titleBn}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isDay ? 'text-emerald-700' : 'text-amber-300'
                    }`}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    onClose();
                  }}
                  className="text-right px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white transition-colors cursor-pointer flex items-center justify-end gap-2 sm:gap-3 min-w-0"
                >
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10.5px] font-bold text-amber-200 tabular-nums truncate">
                      সমাপ্ত ({toBnNumber(totalChapters)}/{toBnNumber(totalChapters)})
                    </span>
                    <span className="block text-xs sm:text-sm font-extrabold truncate">
                      সূচিপত্রে ফিরে যান
                    </span>
                  </div>
                  <Check className="w-4 h-4 shrink-0 text-amber-300" />
                </button>
              )}
            </nav>
          </article>
        </main>
      </div>

      {/* Mobile Slide-Over Table of Contents Drawer */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setIsMobileDrawerOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
            aria-hidden="true"
          />
          <aside
            aria-label={isBn ? 'অধ্যায় সূচিপত্র' : 'Book Table of Contents'}
            className={`relative z-10 w-[86vw] max-w-[340px] h-full border-r flex flex-col ${
              isDay
                ? 'bg-[#F7F4EE] border-stone-200 text-stone-900'
                : 'bg-[#051a15] border-emerald-800/70 text-emerald-50'
            }`}
          >
            <div
              className={`h-13 px-3.5 border-b flex items-center justify-between shrink-0 ${
                isDay ? 'border-stone-200 bg-white' : 'border-emerald-800/60 bg-[#041511]'
              }`}
            >
              <span className="text-xs font-extrabold tracking-wide">
                {RASULER_SOMOYE_PRITHIBI_META.bookTitleBn}
              </span>
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(false)}
                aria-label={isBn ? 'সূচি বন্ধ করুন' : 'Close index'}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  isDay ? 'hover:bg-stone-100 text-stone-600' : 'hover:bg-emerald-900/50 text-emerald-200'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{renderTocSidebarContent()}</div>
          </aside>
        </div>
      )}
    </div>,
    document.body
  );
};
