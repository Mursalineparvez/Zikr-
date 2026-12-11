/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useId, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  GitBranch,
  List,
  Share2,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  SEERAT_SPECIAL_COLLECTIONS,
  SeeratSpecialCollectionMeta,
  SpecialCollectionId,
} from '../data/prophet40HoursExtended';
import {
  RASULER_SOMOYE_PRITHIBI_PARTS,
  getBookChapterById,
} from '../data/rasulerSomoyePrithibiBook';
import { soundHaptics } from '../utils/audioHaptics';
import { ShareableContent } from '../utils/shareDownload';

export interface BookStackPartMeta {
  partNo: number;
  titleBn: string;
  titleEn: string;
  accentHex: string;
  eventCount: number;
}

interface SpecialCollectionBookStackProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  visitedByCollection: Record<SpecialCollectionId, Record<number, boolean>>;
  getPartsForCollection: (id: SpecialCollectionId) => BookStackPartMeta[];
  onOpenCollection: (
    collectionId: SpecialCollectionId,
    initialPart?: 'all' | number,
    initialEvent?: number,
    openReaderDirectlyOnMobile?: boolean,
    initialFamilyMode?: 'tree' | 'reader'
  ) => void;
  onOpenShareModal?: (content: ShareableContent, focus: 'share' | 'download') => void;
  buildShareContent: (col: SeeratSpecialCollectionMeta) => ShareableContent;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBnNumber = (num: number, padZero = false): string => {
  const raw = padZero ? String(num).padStart(2, '0') : String(num);
  return raw.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
};

// Geometric fan geometry for 6 volumes arranged in a symmetrical curved exhibition arch
const FAN_POSITIONS_6 = [
  { rotate: -13.5, translateY: 36 },
  { rotate: -7.5, translateY: 16 },
  { rotate: -2.2, translateY: 3 },
  { rotate: 2.2, translateY: 3 },
  { rotate: 7.5, translateY: 16 },
  { rotate: 13.5, translateY: 36 },
];

export const SpecialCollectionBookStack: React.FC<SpecialCollectionBookStackProps> = ({
  themeMode = 'day',
  selectedLanguage = 'bn',
  soundEnabled = true,
  visitedByCollection,
  getPartsForCollection,
  onOpenCollection,
  onOpenShareModal,
  buildShareContent,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const uid = useId().replace(/:/g, '');
  const bgPatternId = `lattice-bg-${uid}`;
  const cardPatternId = `lattice-card-${uid}`;

  // Center-focused book in the fan (defaults to Vol 03/04 near center; updates on hover or tab click)
  const [focusedIndex, setFocusedIndex] = useState<number>(2);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedIndexId, setExpandedIndexId] = useState<SpecialCollectionId | null>(null);

  const activeIndex = hoveredIndex !== null ? hoveredIndex : focusedIndex;
  const focusedCollection = SEERAT_SPECIAL_COLLECTIONS[focusedIndex] || SEERAT_SPECIAL_COLLECTIONS[0];

  const focusedParts = useMemo(
    () => getPartsForCollection(focusedCollection.id),
    [focusedCollection.id, getPartsForCollection]
  );

  const totalEventsSum = useMemo(
    () => SEERAT_SPECIAL_COLLECTIONS.reduce((sum, c) => sum + c.eventsCount, 0),
    []
  );

  const handleStepFocus = (dir: -1 | 1) => {
    if (soundEnabled) soundHaptics.playTap();
    setFocusedIndex((prev) => {
      const len = SEERAT_SPECIAL_COLLECTIONS.length;
      return (prev + dir + len) % len;
    });
  };

  return (
    <section
      aria-labelledby="special-seerah-collections-heading"
      className={`relative overflow-hidden mt-5 rounded-[26px] border transition-colors ${
        isDay
          ? 'bg-[#FAF6EE] border-[#E7DEC8] shadow-[0_14px_42px_-18px_rgba(92,70,35,0.18)]'
          : 'bg-[#041813] border-emerald-800/55 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.7)]'
      }`}
    >
      {/* Continuous Islamic Hexagonal Geometric Lattice Backdrop (Pic 2 aesthetic) */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-full h-full ${
          isDay ? 'text-[#C8B287]/[0.24]' : 'text-emerald-400/[0.065]'
        }`}
      >
        <defs>
          <pattern
            id={bgPatternId}
            width="64"
            height="55.4"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0 L64 18.47 L64 36.93 L32 55.4 L0 36.93 L0 18.47 Z M16 9.23 L48 9.23 L48 46.17 L16 46.17 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${bgPatternId})`} />
      </svg>

      {/* Warm Central Radial Illumination Under the Book Fan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 h-[420px]"
        style={{
          background: isDay
            ? 'radial-gradient(ellipse 68% 58% at 50% 62%, rgba(251, 191, 36, 0.22) 0%, rgba(253, 230, 138, 0.1) 48%, transparent 78%)'
            : 'radial-gradient(ellipse 68% 58% at 50% 62%, rgba(16, 185, 129, 0.18) 0%, rgba(217, 119, 6, 0.08) 50%, transparent 78%)',
        }}
      />

      <div className="relative z-10 p-4 sm:p-6 lg:p-7 space-y-5">
        {/* Clean Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div
              className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-bold tracking-wide tabular-nums ${
                isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
              }`}
            >
              <span>{isBn ? 'সীরাতুন নবী ﷺ' : 'Seerat-un-Nabi ﷺ'}</span>
              <span aria-hidden="true" className="opacity-35">·</span>
              <span>
                {isBn
                  ? `বিশেষ গ্রন্থমালা (${toBnNumber(SEERAT_SPECIAL_COLLECTIONS.length)}টি খণ্ড)`
                  : `Special Library (${SEERAT_SPECIAL_COLLECTIONS.length} Volumes)`}
              </span>
              <span aria-hidden="true" className="opacity-35">·</span>
              <span className={isDay ? 'text-amber-700' : 'text-amber-300'}>
                {isBn
                  ? `${toBnNumber(totalEventsSum)}টি অধ্যায় ও প্রামাণ্য ঘটনা`
                  : `${totalEventsSum} Verified Chapters & Events`}
              </span>
            </div>

            <h2
              id="special-seerah-collections-heading"
              className={`text-lg sm:text-2xl lg:text-[26px] font-black tracking-tight text-balance ${
                isDay ? 'text-[#122620]' : 'text-white'
              }`}
            >
              {isBn ? 'বিশেষ ঐতিহাসিক সংকলন (সূচিপত্র)' : 'Special Historical Collections (Index)'}
            </h2>
            <p
              className={`text-xs sm:text-[13px] max-w-2xl leading-relaxed ${
                isDay ? 'text-stone-600' : 'text-emerald-200/80'
              }`}
            >
              {isBn
                ? 'যেকোনো গ্রন্থের প্রচ্ছদে ক্লিক করে সরাসরি রিডার মোডে পড়ুন, অথবা নিচে খণ্ড নির্বাচন করে ভেতরের পূর্ণাঙ্গ সূচিপত্র দেখুন।'
                : 'Click any volume cover to read directly in immersive mode, or select a volume below to inspect its complete table of contents.'}
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start sm:items-end gap-1">
            <span
              dir="rtl"
              className={`font-arabic text-base sm:text-xl leading-none whitespace-nowrap ${
                isDay ? 'text-[#8C5A1B]' : 'text-amber-300/90'
              }`}
            >
              المختارات التاريخية من السيرة النبوية
            </span>
            <span
              aria-hidden="true"
              className="h-[1.5px] w-24 sm:w-32 rounded-full"
              style={{
                background: isDay
                  ? 'linear-gradient(90deg, transparent, #d97706, #0d6e48)'
                  : 'linear-gradient(90deg, transparent, #fbbf24, #34d399)',
              }}
            />
          </div>
        </div>

        {/* ================================================================
            DESKTOP & TABLET: CURVED 3D FAN-STACK BOOK EXHIBITION (Pic 2 Style)
            ================================================================ */}
        <div
          className="hidden md:flex items-end justify-center pt-5 pb-12 px-2 overflow-visible select-none"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="flex items-end justify-center max-w-full">
            {SEERAT_SPECIAL_COLLECTIONS.map((col, idx) => {
              const fan = FAN_POSITIONS_6[idx] || { rotate: 0, translateY: 0 };
              const isSpotlight = activeIndex === idx;
              const isHovered = hoveredIndex === idx;
              const visitedCount = Object.keys(visitedByCollection[col.id] || {}).length;
              const readPercent = Math.min(
                100,
                Math.round((visitedCount / Math.max(1, col.eventsCount)) * 100)
              );
              const volNo = isBn ? toBnNumber(idx + 1, true) : `0${idx + 1}`;
              const distFromActive = Math.abs(idx - activeIndex);
              const baseZ = isHovered ? 50 : isSpotlight ? 40 : Math.max(5, 32 - distFromActive * 6);

              const transformStr = isHovered
                ? 'rotate(0deg) translateY(-18px) scale(1.06)'
                : isSpotlight
                ? `rotate(${(fan.rotate * 0.25).toFixed(1)}deg) translateY(${Math.max(
                    -8,
                    fan.translateY - 12
                  )}px) scale(1.03)`
                : `rotate(${fan.rotate}deg) translateY(${fan.translateY}px) scale(1)`;

              const heroMetricValue =
                col.id === 'rasuler-somoye-prithibi'
                  ? isBn
                    ? '১৮১ পৃ.'
                    : '181 Pg'
                  : col.id === 'prophet-family-47'
                  ? isBn
                    ? `${toBnNumber(col.eventsCount)} জন`
                    : `${col.eventsCount}`
                  : isBn
                  ? `${toBnNumber(col.eventsCount)}টি`
                  : `${col.eventsCount}`;

              const heroMetricUnit =
                col.id === 'rasuler-somoye-prithibi'
                  ? isBn
                    ? 'বিশ্ব-ইতিহাস কোষ'
                    : 'Global Encyclopedia'
                  : col.id === 'prophet-family-47'
                  ? isBn
                    ? 'নিকটজন ও বংশ'
                    : 'Close Relatives'
                  : col.id === 'prophet-enemies'
                  ? isBn
                    ? 'ইসলামের শত্রু'
                    : 'Adversaries'
                  : isBn
                  ? 'প্রামাণ্য ঘটনা'
                  : 'Verified Events';

              return (
                <div
                  key={col.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${isBn ? col.titleBn : col.titleEn} — ${
                    isBn ? 'বই পড়ুন' : 'Open Book'
                  }`}
                  onMouseEnter={() => {
                    setHoveredIndex(idx);
                    setFocusedIndex(idx);
                  }}
                  onFocus={() => {
                    setHoveredIndex(idx);
                    setFocusedIndex(idx);
                  }}
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setFocusedIndex(idx);
                    onOpenCollection(col.id, 'all', 1, false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setFocusedIndex(idx);
                      onOpenCollection(col.id, 'all', 1, false);
                    }
                  }}
                  style={{
                    zIndex: baseZ,
                    transform: transformStr,
                    transformOrigin: 'center bottom',
                    marginLeft: idx === 0 ? '0px' : '-48px',
                  }}
                  className={`group relative w-[205px] lg:w-[224px] xl:w-[238px] h-[298px] lg:h-[322px] xl:h-[338px] shrink-0 rounded-[14px] border overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isDay
                      ? isSpotlight
                        ? 'bg-white border-emerald-500/45 shadow-[0_24px_48px_-14px_rgba(6,78,59,0.34),0_8px_20px_-6px_rgba(0,0,0,0.12)]'
                        : 'bg-white border-stone-200/90 shadow-[0_14px_34px_-12px_rgba(6,78,59,0.22),0_4px_12px_-4px_rgba(0,0,0,0.08)]'
                      : isSpotlight
                      ? 'bg-[#08261e] border-emerald-400/60 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.85)]'
                      : 'bg-[#061e18] border-emerald-800/75 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]'
                  }`}
                >
                  {/* Subtle Book Spine Left Shading */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-3"
                    style={{
                      background: isDay
                        ? 'linear-gradient(90deg, rgba(6,78,59,0.09) 0%, rgba(6,78,59,0.02) 60%, transparent 100%)'
                        : 'linear-gradient(90deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)',
                    }}
                  />

                  {/* Faint Geometric Star Texture Inside Cover */}
                  <svg
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 w-full h-full ${
                      isDay ? 'text-[#0D6E48]/[0.045]' : 'text-emerald-300/[0.06]'
                    }`}
                  >
                    <defs>
                      <pattern
                        id={`${cardPatternId}-${idx}`}
                        width="38"
                        height="38"
                        patternUnits="userSpaceOnUse"
                      >
                        <rect
                          x="9"
                          y="9"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.7"
                        />
                        <rect
                          x="9"
                          y="9"
                          width="20"
                          height="20"
                          transform="rotate(45 19 19)"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#${cardPatternId}-${idx})`} />
                  </svg>

                  {/* Top Row: Mosque Dome Emblem + Gold Foil Volume Stamp */}
                  <div className="relative z-10 px-4 pt-3.5 flex items-start justify-between gap-2">
                    {/* Mosque Dome Emblem SVG */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 36"
                      className={`w-7 h-7 lg:w-8 lg:h-8 shrink-0 ${
                        isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
                      }`}
                      fill="currentColor"
                    >
                      <path d="M18 3.2c.6 1.2 1.2 1.8 1.2 1.8h-2.4s.6-.6 1.2-1.8z" />
                      <path d="M18 5.6c-4.4 2.2-6.8 5.4-6.8 9.2h13.6c0-3.8-2.4-7-6.8-9.2z" />
                      <rect x="6" y="13.5" width="2.5" height="11.5" rx="0.8" />
                      <path d="M7.25 10.5c-.8 1.1-1.25 2-1.25 3h2.5c0-1-.45-1.9-1.25-3z" />
                      <rect x="27.5" y="13.5" width="2.5" height="11.5" rx="0.8" />
                      <path d="M28.75 10.5c-.8 1.1-1.25 2-1.25 3h2.5c0-1-.45-1.9-1.25-3z" />
                      <path d="M10.5 16.2h15v9.8h-3.6v-4.2a3.9 3.9 0 0 0-7.8 0V26h-3.6v-9.8z" />
                      <path d="M5 27.5c4.5-1.4 8.5-.8 13 1.2 4.5-2 8.5-2.6 13-1.2v2.2c-4.5-1.2-8.5-.6-13 1.4-4.5-2-8.5-2.6-13-1.4v-2.2z" />
                    </svg>

                    {/* Crisp Gold Foil Stamp */}
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-black tracking-tight tabular-nums whitespace-nowrap shadow-2xs ${
                        isDay
                          ? 'bg-[#FDE047] text-[#143D2B] border border-amber-400/50'
                          : 'bg-amber-400/90 text-emerald-950'
                      }`}
                    >
                      {isBn ? `খণ্ড ${volNo}` : `Vol ${volNo}`}
                    </span>
                  </div>

                  {/* Hero Typography & Book Title */}
                  <div className="relative z-10 px-4 pt-1 pb-2 flex-1 flex flex-col justify-center space-y-1.5">
                    <span
                      className={`text-[10px] font-bold tracking-wide truncate ${
                        isDay ? 'text-stone-500' : 'text-emerald-300/75'
                      }`}
                    >
                      {heroMetricUnit}
                    </span>

                    <div
                      className={`text-[24px] lg:text-[28px] font-black leading-none tracking-tight tabular-nums ${
                        isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
                      }`}
                    >
                      {heroMetricValue}
                    </div>

                    <h3
                      className={`text-[12.5px] lg:text-[13.5px] font-black leading-[1.35] line-clamp-3 pt-0.5 ${
                        isDay ? 'text-[#12221D]' : 'text-white'
                      }`}
                    >
                      {isBn ? col.titleBn : col.titleEn}
                    </h3>

                    <p
                      dir="rtl"
                      className={`font-arabic text-[11px] text-left truncate ${
                        isDay ? 'text-[#8C5A1B]/85' : 'text-amber-300/80'
                      }`}
                    >
                      {col.arabicTitle}
                    </p>
                  </div>

                  {/* 3-Box Soft Mint Metric Strip + Deep Emerald Binding Band */}
                  <div className="relative z-10 mt-auto">
                    <div className="px-3 pb-2.5 grid grid-cols-3 gap-1.5">
                      <div
                        className={`rounded-md py-1 px-1 text-center ${
                          isDay ? 'bg-[#EDF6F1]' : 'bg-emerald-950/80 border border-emerald-800/50'
                        }`}
                      >
                        <div
                          className={`text-[11px] font-black leading-tight tabular-nums ${
                            isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
                          }`}
                        >
                          {isBn ? toBnNumber(col.partsCount) : col.partsCount}
                        </div>
                        <div
                          className={`text-[8.5px] font-bold ${
                            isDay ? 'text-stone-500' : 'text-emerald-200/70'
                          }`}
                        >
                          {isBn ? 'পর্ব' : 'Parts'}
                        </div>
                      </div>

                      <div
                        className={`rounded-md py-1 px-1 text-center ${
                          isDay ? 'bg-[#EDF6F1]' : 'bg-emerald-950/80 border border-emerald-800/50'
                        }`}
                      >
                        <div
                          className={`text-[11px] font-black leading-tight tabular-nums ${
                            isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
                          }`}
                        >
                          {isBn ? toBnNumber(col.eventsCount) : col.eventsCount}
                        </div>
                        <div
                          className={`text-[8.5px] font-bold truncate ${
                            isDay ? 'text-stone-500' : 'text-emerald-200/70'
                          }`}
                        >
                          {col.id === 'rasuler-somoye-prithibi'
                            ? isBn
                              ? 'অধ্যায়'
                              : 'Ch.'
                            : isBn
                            ? 'ঘটনা'
                            : 'Events'}
                        </div>
                      </div>

                      <div
                        className={`rounded-md py-1 px-1 text-center ${
                          isDay ? 'bg-[#EDF6F1]' : 'bg-emerald-950/80 border border-emerald-800/50'
                        }`}
                      >
                        <div
                          className={`text-[11px] font-black leading-tight tabular-nums ${
                            isDay ? 'text-[#0D6E48]' : 'text-amber-300'
                          }`}
                        >
                          {isBn ? `${toBnNumber(readPercent)}%` : `${readPercent}%`}
                        </div>
                        <div
                          className={`text-[8.5px] font-bold ${
                            isDay ? 'text-stone-500' : 'text-emerald-200/70'
                          }`}
                        >
                          {isBn ? 'পঠিত' : 'Read'}
                        </div>
                      </div>
                    </div>

                    {/* Solid Deep Forest-Emerald Spine Footer Strip */}
                    <div
                      className={`px-3.5 py-2 flex items-center justify-between gap-2 ${
                        isDay ? 'bg-[#084D34]' : 'bg-[#03291d] border-t border-emerald-800/70'
                      }`}
                    >
                      <span className="text-[10px] font-black text-[#FDE047] truncate">
                        {isBn ? 'সীরাত আর্কাইভ' : 'Seerah Archive'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-white whitespace-nowrap shrink-0">
                        <span>
                          {col.id === 'prophet-family-47'
                            ? isBn
                              ? 'বংশতালিকা'
                              : 'Tree'
                            : isBn
                            ? 'পড়ুন'
                            : 'Read'}
                        </span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================================
            MOBILE & COMPACT VIEWPORTS: SNAP BOOK COVER GALLERY (Pic 2 Cards)
            ================================================================ */}
        <div className="md:hidden -mx-1 px-1 py-2 flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory pb-3">
          {SEERAT_SPECIAL_COLLECTIONS.map((col, idx) => {
            const visitedCount = Object.keys(visitedByCollection[col.id] || {}).length;
            const readPercent = Math.min(
              100,
              Math.round((visitedCount / Math.max(1, col.eventsCount)) * 100)
            );
            const volNo = isBn ? toBnNumber(idx + 1, true) : `0${idx + 1}`;
            const isSelected = focusedIndex === idx;

            const heroMetricValue =
              col.id === 'rasuler-somoye-prithibi'
                ? isBn
                  ? '১৮১ পৃ.'
                  : '181 Pg'
                : col.id === 'prophet-family-47'
                ? isBn
                  ? `${toBnNumber(col.eventsCount)} জন`
                  : `${col.eventsCount}`
                : isBn
                ? `${toBnNumber(col.eventsCount)}টি`
                : `${col.eventsCount}`;

            return (
              <div
                key={col.id}
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setFocusedIndex(idx);
                  onOpenCollection(col.id, 'all', 1, false);
                }}
                className={`snap-center relative w-[205px] h-[288px] shrink-0 rounded-[14px] border overflow-hidden cursor-pointer flex flex-col justify-between transition-transform active:scale-[0.98] ${
                  isDay
                    ? isSelected
                      ? 'bg-white border-emerald-500/50 shadow-[0_14px_30px_-10px_rgba(6,78,59,0.28)]'
                      : 'bg-white border-stone-200/90 shadow-[0_10px_24px_-10px_rgba(6,78,59,0.2)]'
                    : 'bg-[#07221b] border-emerald-700/70 shadow-lg'
                }`}
              >
                <div className="px-3.5 pt-3 flex items-start justify-between">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 36"
                    className={`w-7 h-7 ${isDay ? 'text-[#0D6E48]' : 'text-emerald-300'}`}
                    fill="currentColor"
                  >
                    <path d="M18 3.2c.6 1.2 1.2 1.8 1.2 1.8h-2.4s.6-.6 1.2-1.8z" />
                    <path d="M18 5.6c-4.4 2.2-6.8 5.4-6.8 9.2h13.6c0-3.8-2.4-7-6.8-9.2z" />
                    <rect x="6" y="13.5" width="2.5" height="11.5" rx="0.8" />
                    <rect x="27.5" y="13.5" width="2.5" height="11.5" rx="0.8" />
                    <path d="M10.5 16.2h15v9.8h-3.6v-4.2a3.9 3.9 0 0 0-7.8 0V26h-3.6v-9.8z" />
                    <path d="M5 27.5c4.5-1.4 8.5-.8 13 1.2 4.5-2 8.5-2.6 13-1.2v2.2c-4.5-1.2-8.5-.6-13 1.4-4.5-2-8.5-2.6-13-1.4v-2.2z" />
                  </svg>

                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-black tabular-nums ${
                      isDay ? 'bg-[#FDE047] text-[#143D2B]' : 'bg-amber-400 text-emerald-950'
                    }`}
                  >
                    {isBn ? `খণ্ড ${volNo}` : `Vol ${volNo}`}
                  </span>
                </div>

                <div className="px-3.5 py-1 flex-1 flex flex-col justify-center space-y-1">
                  <div
                    className={`text-2xl font-black leading-none tabular-nums ${
                      isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
                    }`}
                  >
                    {heroMetricValue}
                  </div>
                  <h3
                    className={`text-[13px] font-black leading-snug line-clamp-3 ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? col.titleBn : col.titleEn}
                  </h3>
                  <p
                    dir="rtl"
                    className={`font-arabic text-[10.5px] text-left truncate ${
                      isDay ? 'text-[#8C5A1B]/85' : 'text-amber-300/80'
                    }`}
                  >
                    {col.arabicTitle}
                  </p>
                </div>

                <div className="mt-auto">
                  <div className="px-3 pb-2 grid grid-cols-3 gap-1">
                    <div className={`rounded py-1 text-center ${isDay ? 'bg-[#EDF6F1]' : 'bg-emerald-950'}`}>
                      <div className={`text-[10.5px] font-black tabular-nums ${isDay ? 'text-[#0D6E48]' : 'text-emerald-300'}`}>
                        {isBn ? toBnNumber(col.partsCount) : col.partsCount}
                      </div>
                      <div className="text-[8px] opacity-70">{isBn ? 'পর্ব' : 'Parts'}</div>
                    </div>
                    <div className={`rounded py-1 text-center ${isDay ? 'bg-[#EDF6F1]' : 'bg-emerald-950'}`}>
                      <div className={`text-[10.5px] font-black tabular-nums ${isDay ? 'text-[#0D6E48]' : 'text-emerald-300'}`}>
                        {isBn ? toBnNumber(col.eventsCount) : col.eventsCount}
                      </div>
                      <div className="text-[8px] opacity-70">{isBn ? 'ঘটনা' : 'Items'}</div>
                    </div>
                    <div className={`rounded py-1 text-center ${isDay ? 'bg-[#EDF6F1]' : 'bg-emerald-950'}`}>
                      <div className={`text-[10.5px] font-black tabular-nums ${isDay ? 'text-[#0D6E48]' : 'text-amber-300'}`}>
                        {isBn ? `${toBnNumber(readPercent)}%` : `${readPercent}%`}
                      </div>
                      <div className="text-[8px] opacity-70">{isBn ? 'পঠিত' : 'Read'}</div>
                    </div>
                  </div>
                  <div
                    className={`px-3.5 py-2 flex items-center justify-between ${
                      isDay ? 'bg-[#084D34]' : 'bg-[#03291d]'
                    }`}
                  >
                    <span className="text-[10px] font-black text-[#FDE047]">
                      {isBn ? 'সীরাত আর্কাইভ' : 'Archive'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-white">
                      {isBn ? 'পড়ুন' : 'Read'}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================================================================
            CURATED VOLUME SELECTOR & ACTIVE BOOK TABLE OF CONTENTS DOCK
            ================================================================ */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-4 transition-colors ${
            isDay
              ? 'bg-white/95 border-[#E5DEC9] shadow-[0_8px_24px_-14px_rgba(6,78,59,0.14)]'
              : 'bg-[#061f19]/95 border-emerald-800/60 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.6)]'
          }`}
        >
          {/* Volume Switcher Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200/70 dark:border-emerald-800/45">
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
              {SEERAT_SPECIAL_COLLECTIONS.map((col, idx) => {
                const isActive = focusedIndex === idx;
                const volNo = isBn ? toBnNumber(idx + 1, true) : `0${idx + 1}`;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setFocusedIndex(idx);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0D6E48] text-white shadow-xs'
                        : isDay
                        ? 'bg-[#F5F1E8] hover:bg-[#EAE3D2] text-stone-700'
                        : 'bg-[#0a2921] hover:bg-emerald-900/50 text-emerald-200/80'
                    }`}
                  >
                    {isBn ? `খণ্ড ${volNo}` : `Vol ${volNo}`}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleStepFocus(-1)}
                aria-label={isBn ? 'পূর্বের খণ্ড' : 'Previous Volume'}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-200 hover:border-emerald-400 text-stone-600'
                    : 'bg-[#051813] border-emerald-800 text-emerald-300'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStepFocus(1)}
                aria-label={isBn ? 'পরবর্তী খণ্ড' : 'Next Volume'}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-200 hover:border-emerald-400 text-stone-600'
                    : 'bg-[#051813] border-emerald-800 text-emerald-300'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Focused Book Details + Action Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold tabular-nums">
                <span className={isDay ? 'text-[#0D6E48]' : 'text-emerald-300'}>
                  {isBn ? focusedCollection.volumeNoBn : focusedCollection.volumeNoEn}
                </span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className={isDay ? 'text-amber-700' : 'text-amber-300'}>
                  {isBn ? focusedCollection.eraLabelBn : focusedCollection.eraLabelEn}
                </span>
                <span aria-hidden="true" className="opacity-35">·</span>
                <span className={isDay ? 'text-stone-500' : 'text-emerald-200/75'}>
                  {isBn ? focusedCollection.durationBn : focusedCollection.durationEn}
                </span>
              </div>

              <h3
                className={`text-base sm:text-xl font-black tracking-tight leading-snug ${
                  isDay ? 'text-slate-900' : 'text-white'
                }`}
              >
                {isBn ? focusedCollection.titleBn : focusedCollection.titleEn}
              </h3>

              <p
                className={`text-xs sm:text-[13px] leading-relaxed line-clamp-2 ${
                  isDay ? 'text-stone-600' : 'text-emerald-100/80'
                }`}
              >
                {isBn ? focusedCollection.summaryBn : focusedCollection.summaryEn}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onOpenShareModal && (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenShareModal(buildShareContent(focusedCollection), 'share')}
                    title={isBn ? 'শেয়ার করুন' : 'Share'}
                    aria-label={isBn ? 'শেয়ার করুন' : 'Share'}
                    className={`p-2 rounded-xl border transition cursor-pointer ${
                      isDay
                        ? 'bg-[#FAF7F0] hover:bg-emerald-50 border-stone-200 text-stone-600 hover:text-emerald-700'
                        : 'bg-[#051813] border-emerald-800 text-emerald-300 hover:border-emerald-500'
                    }`}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenShareModal(buildShareContent(focusedCollection), 'download')
                    }
                    title={isBn ? 'ডাউনলোড করুন' : 'Download'}
                    aria-label={isBn ? 'ডাউনলোড করুন' : 'Download'}
                    className={`p-2 rounded-xl border transition cursor-pointer ${
                      isDay
                        ? 'bg-[#FAF7F0] hover:bg-amber-50 border-stone-200 text-stone-600 hover:text-amber-700'
                        : 'bg-[#051813] border-emerald-800 text-amber-300 hover:border-amber-500'
                    }`}
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setExpandedIndexId((prev) =>
                    prev === focusedCollection.id ? null : focusedCollection.id
                  );
                }}
                aria-expanded={expandedIndexId === focusedCollection.id}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                  expandedIndexId === focusedCollection.id
                    ? isDay
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                      : 'bg-emerald-900/60 border-emerald-500 text-emerald-100'
                    : isDay
                    ? 'bg-[#FAF7F0] hover:bg-emerald-50 border-stone-200 text-stone-700 hover:border-emerald-300'
                    : 'bg-[#051813] border-emerald-800 text-emerald-200 hover:border-emerald-500'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{isBn ? 'সূচিপত্র' : 'Table of Contents'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    expandedIndexId === focusedCollection.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => onOpenCollection(focusedCollection.id, 'all', 1, false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D6E48] hover:bg-[#095537] text-white text-xs font-bold transition shadow-sm whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
              >
                {focusedCollection.id === 'prophet-family-47' ? (
                  <>
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>{isBn ? 'বংশতালিকা দেখুন' : 'View Family Tree'}</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isBn ? 'সম্পূর্ণ বই পড়ুন' : 'Read Full Book'}</span>
                  </>
                )}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Expandable Table of Contents Drawer for Focused Book */}
          {expandedIndexId === focusedCollection.id && (
            <div
              className={`pt-4 border-t space-y-3 ${
                isDay ? 'border-stone-200/80' : 'border-emerald-800/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-extrabold ${
                    isDay ? 'text-[#0D6E48]' : 'text-emerald-300'
                  }`}
                >
                  {isBn
                    ? `ভেতরের ${toBnNumber(focusedCollection.partsCount)}টি পর্বের সূচিপত্র`
                    : `Table of Contents (${focusedCollection.partsCount} Parts)`}
                </span>

                <button
                  type="button"
                  onClick={() => onOpenCollection(focusedCollection.id, 'all', 1, false, 'reader')}
                  className={`text-xs font-bold hover:underline cursor-pointer whitespace-nowrap shrink-0 ${
                    isDay ? 'text-[#0D6E48]' : 'text-amber-300'
                  }`}
                >
                  {focusedCollection.id === 'rasuler-somoye-prithibi'
                    ? isBn
                      ? `সব ${toBnNumber(focusedCollection.eventsCount)}টি অধ্যায় →`
                      : `All ${focusedCollection.eventsCount} chapters →`
                    : isBn
                    ? `সব ${toBnNumber(focusedCollection.eventsCount)}টি ঘটনা →`
                    : `All ${focusedCollection.eventsCount} events →`}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {focusedParts.map((part) => (
                  <button
                    key={part.partNo}
                    type="button"
                    onClick={() => {
                      if (focusedCollection.id === 'rasuler-somoye-prithibi') {
                        const partMeta = RASULER_SOMOYE_PRITHIBI_PARTS[part.partNo - 1];
                        const firstCh = partMeta
                          ? getBookChapterById(partMeta.chapterIds[0])
                          : undefined;
                        onOpenCollection(
                          focusedCollection.id,
                          part.partNo,
                          firstCh?.orderNo ?? 1,
                          false
                        );
                        return;
                      }
                      onOpenCollection(focusedCollection.id, part.partNo, undefined, false);
                    }}
                    className={`group/part text-left px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isDay
                        ? 'bg-[#FAF7F0]/75 hover:bg-emerald-50/75 border-stone-200/80 hover:border-emerald-400 text-slate-800'
                        : 'bg-[#041813] hover:bg-emerald-900/45 border-emerald-800/60 hover:border-emerald-500 text-emerald-100'
                    }`}
                  >
                    <div className="min-w-0 flex items-center gap-2">
                      <span
                        className="text-[11px] font-black tabular-nums shrink-0"
                        style={{ color: isDay ? part.accentHex : '#fbbf24' }}
                      >
                        {isBn ? toBnNumber(part.partNo, true) : `0${part.partNo}`}
                      </span>
                      <p className="text-xs font-bold truncate">
                        {isBn
                          ? part.titleBn.split('·').slice(1).join('·').trim() || part.titleBn
                          : part.titleEn.split('·').slice(1).join('·').trim() || part.titleEn}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className={`text-[10.5px] font-semibold tabular-nums ${
                          isDay ? 'text-stone-400' : 'text-emerald-400/75'
                        }`}
                      >
                        {isBn ? `${toBnNumber(part.eventCount)}টি` : part.eventCount}
                      </span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform group-hover/part:translate-x-0.5 ${
                          isDay ? 'text-emerald-600/60' : 'text-amber-300/60'
                        }`}
                      />
                    </div>
                  </button>
                ))}
              </div>

              <p
                className={`pt-2 border-t text-[11px] leading-relaxed ${
                  isDay
                    ? 'border-stone-200/75 text-stone-500'
                    : 'border-emerald-900/60 text-emerald-300/75'
                }`}
              >
                <strong className={isDay ? 'text-stone-700' : 'text-emerald-200'}>
                  {isBn ? 'প্রামাণ্য সূত্রাবলি: ' : 'Primary Sources: '}
                </strong>
                {isBn ? focusedCollection.primarySourcesBn : focusedCollection.primarySourcesEn}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
