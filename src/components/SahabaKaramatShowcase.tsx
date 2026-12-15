import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  List,
  Maximize2,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';
import { ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import { useBackLayer } from '../utils/backNavigation';
import {
  KARAMAT_CATEGORIES,
  KARAMAT_INTRO,
  KaramatCategoryKey,
  SAHABA_KARAMAT_ALL,
  SahabaKaramatItem,
} from '../data/sahabaKaramatAll';

interface SahabaKaramatShowcaseProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onSelectSahaba: (sahabaId: string) => void;
  onOpenShareModal?: (content: ShareableContent, focus: 'share' | 'download') => void;
  isExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

type KaramatFilter = 'all' | KaramatCategoryKey;
type FontScaleStep = 0 | 1 | 2 | 3;

const STORAGE_KEY_READ = 'zikrmate_sahaba_karamat_read_v1';
const STORAGE_KEY_FONT_SCALE = 'zikrmate_sahaba_karamat_font_scale_v1';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBnDigits(input: string | number, padZero = false): string {
  const raw = padZero ? String(input).padStart(2, '0') : String(input);
  return raw.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function formatKaramatPlainText(item: SahabaKaramatItem, isBn: boolean): string {
  const num = isBn ? toBnDigits(item.no, true) : String(item.no).padStart(2, '0');
  const lines: string[] = [
    `${isBn ? 'সাহাবিদের কারামাত' : 'Karamat of the Sahabah'} #${num}`,
    `${isBn ? item.sahabiNameBn : item.sahabiNameEn} (${item.sahabiNameAr})`,
    isBn ? item.titleBn : item.titleEn,
    isBn ? item.eraContextBn : item.eraContextEn,
    '========================================',
    '',
  ];

  if (item.arabicPhrase) {
    lines.push(item.arabicPhrase.arabic);
    lines.push(isBn ? item.arabicPhrase.meaningBn : item.arabicPhrase.meaningEn);
    lines.push('');
  }

  lines.push(isBn ? '[ঐতিহাসিক প্রেক্ষাপট]' : '[Historical Context]');
  lines.push(isBn ? item.historicalContextBn : item.historicalContextEn);
  lines.push('');

  lines.push(isBn ? '[বিস্তারিত বিবরণ]' : '[Detailed Account]');
  (isBn ? item.detailedNarrativeBn : item.detailedNarrativeEn).forEach((p) => {
    lines.push(p);
    lines.push('');
  });

  lines.push(isBn ? '[আকীদা ও হিকমত]' : '[Creed & Wisdom]');
  lines.push(isBn ? item.aqidahAndWisdomBn : item.aqidahAndWisdomEn);
  lines.push('');

  lines.push(isBn ? '[ঈমানি শিক্ষা]' : '[Key Lessons]');
  (isBn ? item.lessonsBn : item.lessonsEn).forEach((l, idx) => {
    lines.push(`${isBn ? toBnDigits(idx + 1) : idx + 1}. ${l}`);
  });
  lines.push('');

  if (item.scholarlyNoteBn) {
    lines.push(isBn ? item.scholarlyNoteBn : item.scholarlyNoteEn || item.scholarlyNoteBn);
    lines.push('');
  }

  lines.push(isBn ? '[প্রামাণ্য তথ্যসূত্র]' : '[Authentic References]');
  (isBn ? item.referencesBn : item.referencesEn).forEach((ref) => {
    lines.push(`• ${ref}`);
  });

  return lines.join('\n');
}

function buildKaramatShareContent(item: SahabaKaramatItem, isBn: boolean): ShareableContent {
  const numStr = isBn ? toBnDigits(item.no, true) : String(item.no).padStart(2, '0');
  const title = isBn ? item.titleBn : item.titleEn;
  const sahabi = isBn ? item.sahabiNameBn : item.sahabiNameEn;
  const era = isBn ? item.eraContextBn : item.eraContextEn;
  const narrative = (isBn ? item.detailedNarrativeBn : item.detailedNarrativeEn).join('\n\n');
  const context = isBn ? item.historicalContextBn : item.historicalContextEn;
  const wisdom = isBn ? item.aqidahAndWisdomBn : item.aqidahAndWisdomEn;
  const refs = (isBn ? item.referencesBn : item.referencesEn).join(' | ');

  return {
    id: item.id,
    badge: isBn ? `সাহাবিদের কারামাত #${numStr}` : `Karamat #${numStr}`,
    title: `${sahabi} — ${title}`,
    subtitle: era,
    arabic: item.arabicPhrase?.arabic || item.sahabiNameAr,
    transliteration: item.arabicPhrase
      ? isBn
        ? item.arabicPhrase.meaningBn
        : item.arabicPhrase.meaningEn
      : undefined,
    body: `${context}\n\n${narrative}\n\n${isBn ? 'আকীদা ও হিকমত:' : 'Creed & Wisdom:'} ${wisdom}`,
    highlights: isBn ? item.lessonsBn : item.lessonsEn,
    meta: [
      { label: isBn ? 'সাহাবি' : 'Companion', value: sahabi },
      { label: isBn ? 'সময় ও স্থান' : 'Context', value: era },
    ],
    reference: refs,
    fullDocumentText: formatKaramatPlainText(item, isBn),
    fileNamePrefix: `Karamat-${String(item.no).padStart(2, '0')}`,
  };
}

export const SahabaKaramatShowcase: React.FC<SahabaKaramatShowcaseProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onSelectSahaba,
  onOpenShareModal,
  isExpanded: isExpandedProp,
  onExpandedChange,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn' || selectedLanguage === 'ar';
  const formatNum = (val: string | number, padZero = false) =>
    isBn ? toBnDigits(val, padZero) : padZero ? String(val).padStart(2, '0') : String(val);

  const [internalExpanded, setInternalExpanded] = useState<boolean>(false);
  const isControlled = typeof isExpandedProp === 'boolean';
  const isExpanded = isControlled ? isExpandedProp : internalExpanded;

  const setExpandedState = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(isExpanded) : next;
    if (isControlled) {
      onExpandedChange?.(resolved);
    } else {
      setInternalExpanded(resolved);
    }
  };

  const [readIds, setReadIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_READ);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });

  const [fontScale, setFontScale] = useState<FontScaleStep>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY_FONT_SCALE));
      if (saved === 0 || saved === 1 || saved === 2 || saved === 3) return saved;
    } catch {
      // ignore
    }
    return 1;
  });

  const [categoryFilter, setCategoryFilter] = useState<KaramatFilter>('all');
  const [unreadOnly, setUnreadOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNo, setSelectedNo] = useState<number>(1);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState<boolean>(false);
  const [isMobileIndexOpen, setIsMobileIndexOpen] = useState<boolean>(false);
  const [mobileRangeIdx, setMobileRangeIdx] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedArabicId, setCopiedArabicId] = useState<string | null>(null);
  const [showAqidahIntro, setShowAqidahIntro] = useState<boolean>(false);

  const detailTopRef = useRef<HTMLDivElement | null>(null);
  const portalScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileCarouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_READ, JSON.stringify(readIds));
    } catch {
      // ignore
    }
  }, [readIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FONT_SCALE, String(fontScale));
    } catch {
      // ignore
    }
  }, [fontScale]);

  useBackLayer(
    isMobileIndexOpen,
    () => setIsMobileIndexOpen(false),
    'sahaba-karamat-mobile-index'
  );
  useBackLayer(
    isFullscreenOpen,
    () => {
      setIsMobileIndexOpen(false);
      setIsFullscreenOpen(false);
    },
    'sahaba-karamat-fullscreen'
  );

  useEffect(() => {
    if (!isFullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const isTyping = targetTag === 'INPUT' || targetTag === 'TEXTAREA';
      if (e.key === 'Escape') {
        if (isMobileIndexOpen) setIsMobileIndexOpen(false);
        else setIsFullscreenOpen(false);
      } else if (!isTyping && e.key === 'ArrowLeft') {
        setSelectedNo((prev) => (prev > 1 ? prev - 1 : prev));
        portalScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (!isTyping && e.key === 'ArrowRight') {
        setSelectedNo((prev) => (prev < SAHABA_KARAMAT_ALL.length ? prev + 1 : prev));
        portalScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreenOpen, isMobileIndexOpen]);

  const categoryCounts = useMemo(() => {
    const map: Record<KaramatCategoryKey, number> = {
      barakah_sustenance: 0,
      insight_inspiration: 0,
      nature_creation: 0,
      martyrdom_unseen: 0,
      supplication_defense: 0,
      healing_spiritual: 0,
    };
    SAHABA_KARAMAT_ALL.forEach((item) => {
      map[item.categoryKey] += 1;
    });
    return map;
  }, []);

  const uniqueSahabaCount = useMemo(() => {
    const names = new Set<string>();
    SAHABA_KARAMAT_ALL.forEach((item) => {
      if (item.sahabaId) names.add(item.sahabaId);
      else names.add(item.sahabiNameBn);
      if (item.secondarySahabaId) names.add(item.secondarySahabaId);
    });
    return names.size;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAHABA_KARAMAT_ALL.filter((item) => {
      if (categoryFilter !== 'all' && item.categoryKey !== categoryFilter) {
        return false;
      }
      if (unreadOnly && Boolean(readIds[item.id])) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        String(item.no),
        toBnDigits(item.no),
        item.sahabiNameBn,
        item.sahabiNameEn,
        item.sahabiNameAr,
        item.titleBn,
        item.titleEn,
        item.shortHookBn,
        item.shortHookEn,
        item.historicalContextBn,
        item.historicalContextEn,
        ...item.detailedNarrativeBn,
        ...item.referencesBn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, unreadOnly, readIds, searchQuery]);

  const activeItem: SahabaKaramatItem = useMemo(() => {
    const found = filteredItems.find((i) => i.no === selectedNo);
    if (found) return found;
    return filteredItems[0] || SAHABA_KARAMAT_ALL[0];
  }, [filteredItems, selectedNo]);

  const activeCategoryMeta = useMemo(
    () => KARAMAT_CATEGORIES.find((c) => c.key === activeItem.categoryKey) || KARAMAT_CATEGORIES[0],
    [activeItem.categoryKey]
  );

  const readCount = useMemo(
    () => SAHABA_KARAMAT_ALL.filter((item) => Boolean(readIds[item.id])).length,
    [readIds]
  );

  const readPercent = Math.round((readCount / SAHABA_KARAMAT_ALL.length) * 100);

  const relatedItems = useMemo(() => {
    const sameCompanion = SAHABA_KARAMAT_ALL.filter(
      (i) =>
        i.no !== activeItem.no &&
        Boolean(activeItem.sahabaId) &&
        (i.sahabaId === activeItem.sahabaId || i.secondarySahabaId === activeItem.sahabaId)
    );
    const sameCategory = SAHABA_KARAMAT_ALL.filter(
      (i) =>
        i.no !== activeItem.no &&
        i.categoryKey === activeItem.categoryKey &&
        !sameCompanion.some((sc) => sc.no === i.no)
    );
    return [...sameCompanion, ...sameCategory].slice(0, 3);
  }, [activeItem.no, activeItem.sahabaId, activeItem.categoryKey]);

  const activeIdxInAll = useMemo(
    () => SAHABA_KARAMAT_ALL.findIndex((i) => i.no === activeItem.no),
    [activeItem.no]
  );

  const activeIdxInFiltered = useMemo(
    () => filteredItems.findIndex((i) => i.no === activeItem.no),
    [filteredItems, activeItem.no]
  );

  const mobileChunks = useMemo(() => {
    const chunkSize = 10;
    const chunks: SahabaKaramatItem[][] = [];
    for (let i = 0; i < filteredItems.length; i += chunkSize) {
      chunks.push(filteredItems.slice(i, i + chunkSize));
    }
    return chunks;
  }, [filteredItems]);

  useEffect(() => {
    if (mobileChunks.length === 0) {
      setMobileRangeIdx(0);
      return;
    }
    const foundIdx = mobileChunks.findIndex((chunk) =>
      chunk.some((item) => item.no === activeItem.no)
    );
    if (foundIdx >= 0) {
      setMobileRangeIdx(foundIdx);
    } else {
      setMobileRangeIdx((prev) => (prev < mobileChunks.length ? prev : 0));
    }
  }, [mobileChunks, activeItem.no]);

  const activeMobileChunk = useMemo(
    () => mobileChunks[mobileRangeIdx] || mobileChunks[0] || [],
    [mobileChunks, mobileRangeIdx]
  );

  const prevItem = activeIdxInAll > 0 ? SAHABA_KARAMAT_ALL[activeIdxInAll - 1] : null;
  const nextItem =
    activeIdxInAll >= 0 && activeIdxInAll < SAHABA_KARAMAT_ALL.length - 1
      ? SAHABA_KARAMAT_ALL[activeIdxInAll + 1]
      : null;

  const markAsRead = (id: string) => {
    setReadIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const toggleReadStatus = (id: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setReadIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectItem = (no: number, scrollInline = false) => {
    if (soundEnabled) soundHaptics.playTap();
    const target = SAHABA_KARAMAT_ALL.find((i) => i.no === no);
    if (target) {
      markAsRead(target.id);
    }
    setSelectedNo(no);
    setIsMobileIndexOpen(false);
    if (isFullscreenOpen && portalScrollRef.current) {
      portalScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (scrollInline && detailTopRef.current) {
      detailTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleCopyItem = async (item: SahabaKaramatItem) => {
    if (soundEnabled) soundHaptics.playTap();
    await copyToClipboard(formatKaramatPlainText(item, isBn));
    setCopiedId(item.id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === item.id ? null : prev));
    }, 2200);
  };

  const handleCopyArabic = async (item: SahabaKaramatItem) => {
    if (!item.arabicPhrase) return;
    if (soundEnabled) soundHaptics.playTap();
    const meaning = isBn ? item.arabicPhrase.meaningBn : item.arabicPhrase.meaningEn;
    await copyToClipboard(`${item.arabicPhrase.arabic}\n\n${meaning}\n— ${isBn ? item.sahabiNameBn : item.sahabiNameEn}`);
    setCopiedArabicId(item.id);
    setTimeout(() => {
      setCopiedArabicId((prev) => (prev === item.id ? null : prev));
    }, 2000);
  };

  const handleOpenSahabiBio = (sahabaId: string) => {
    if (soundEnabled) soundHaptics.playTap();
    if (isFullscreenOpen) {
      setIsFullscreenOpen(false);
    }
    onSelectSahaba(sahabaId);
  };

  const narrativeTextClass =
    fontScale === 0
      ? 'text-[13px] sm:text-sm leading-relaxed'
      : fontScale === 1
      ? 'text-sm sm:text-[15px] leading-[1.82]'
      : fontScale === 2
      ? 'text-[15px] sm:text-base leading-[1.9]'
      : 'text-base sm:text-[17.5px] leading-[1.95]';

  // Design tokens synchronized with SahabaCoreSkillShowcase (Museum & Editorial archival aesthetic)
  const surfaceShell = isDay
    ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A]'
    : 'bg-[#082026] border-teal-900/60 text-slate-100';

  const headerShell = isDay
    ? 'bg-[#F7F4EE] border-[#E5E0D5]'
    : 'bg-[#06181c] border-teal-900/60';

  const subSurface = isDay
    ? 'bg-[#F4EFE4] border-[#E5E0D5]'
    : 'bg-[#05161a] border-teal-900/50';

  const cardSurface = isDay
    ? 'bg-white border-[#E5E0D5]'
    : 'bg-[#0a262d] border-teal-900/60';

  const accentText = isDay ? 'text-[#006747]' : 'text-emerald-400';
  const warmAccentText = isDay ? 'text-[#9A3412]' : 'text-amber-300';
  const mutedText = isDay ? 'text-[#5C5952]' : 'text-slate-400';

  const renderArticleDetail = (item: SahabaKaramatItem, inPortal = false) => {
    const isRead = Boolean(readIds[item.id]);
    const isCopied = copiedId === item.id;
    const catMeta = KARAMAT_CATEGORIES.find((c) => c.key === item.categoryKey);

    return (
      <article className="space-y-5">
        {/* ARTICLE HEADER PLATE */}
        <div
          className={`p-4 sm:p-6 rounded-xl border ${cardSurface}`}
        >
          <div className="flex flex-col gap-3">
            {/* Eyebrow Metadata + Read Status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[0.1em]">
                <span className={`${warmAccentText} tabular-nums`}>
                  {isBn
                    ? `কারামাত #${formatNum(item.no, true)}`
                    : `Karamat #${formatNum(item.no, true)}`}
                </span>
                <span className={mutedText}>·</span>
                <span className={accentText}>
                  {catMeta ? (isBn ? catMeta.titleBn : catMeta.titleEn) : ''}
                </span>
                <span className={mutedText}>·</span>
                <span className={mutedText}>
                  {isBn ? item.eraContextBn : item.eraContextEn}
                </span>
              </div>

              {isRead && (
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-bold shrink-0 ${accentText}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{isBn ? 'পঠিত' : 'Read'}</span>
                </span>
              )}
            </div>

            {/* Full-Width Editorial Title */}
            <h3
              className={`text-lg sm:text-2xl font-black tracking-tight leading-snug text-balance ${
                isDay ? 'text-[#141413]' : 'text-white'
              }`}
            >
              {isBn ? item.titleBn : item.titleEn}
            </h3>

            {/* Sahabi Name & Arabic Calligraphy */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className={`text-sm sm:text-base font-extrabold ${accentText}`}>
                {isBn ? item.sahabiNameBn : item.sahabiNameEn}
              </span>
              <span
                dir="rtl"
                className={`font-arabic text-base sm:text-lg ${
                  isDay ? 'text-[#5C5952]' : 'text-amber-200/85'
                }`}
              >
                {item.sahabiNameAr}
              </span>
            </div>

            {/* Lead Hook */}
            <p
              className={`pt-3 border-t text-xs sm:text-sm font-medium leading-relaxed ${
                isDay ? 'border-[#EFEAE0] text-[#3F3D37]' : 'border-teal-900/50 text-slate-300'
              }`}
            >
              {isBn ? item.shortHookBn : item.shortHookEn}
            </p>

            {/* Clean Dedicated Action Toolbar (Zero Collision Across All Viewports) */}
            <div
              className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
                isDay ? 'border-[#EFEAE0]' : 'border-teal-900/50'
              }`}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {item.sahabaId && (
                  <button
                    type="button"
                    onClick={() => handleOpenSahabiBio(item.sahabaId!)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap ${
                      isDay
                        ? 'bg-[#006747] border-[#006747] text-white hover:bg-[#00553a]'
                        : 'bg-emerald-700 border-emerald-500 text-white hover:bg-emerald-600'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{isBn ? 'পূর্ণ জীবনী' : 'Read Bio'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                )}

                {item.secondarySahabaId && (
                  <button
                    type="button"
                    onClick={() => handleOpenSahabiBio(item.secondarySahabaId!)}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition whitespace-nowrap ${
                      isDay
                        ? 'bg-[#FBF9F5] border-[#D6CFC2] text-[#006747] hover:bg-[#006747] hover:text-white hover:border-[#006747]'
                        : 'bg-[#05161a] border-emerald-800/70 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{isBn ? '২য় সাহাবির জীবনী' : '2nd Bio'}</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleReadStatus(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition whitespace-nowrap ${
                    isRead
                      ? isDay
                        ? 'bg-[#EAF4EE] text-[#006747] border-[#B8D8C6]'
                        : 'bg-emerald-950/70 text-emerald-300 border-emerald-700/70'
                      : isDay
                      ? 'bg-white border-[#D6CFC2] text-[#3F3D37] hover:border-[#006747]'
                      : 'bg-[#05161a] border-teal-900 text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{isRead ? (isBn ? 'পঠিত' : 'Read') : isBn ? 'পঠিত চিহ্ন' : 'Mark Read'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyItem(item)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition whitespace-nowrap ${
                    isCopied
                      ? isDay
                        ? 'bg-[#006747] text-white border-[#006747]'
                        : 'bg-emerald-700 text-white border-emerald-500'
                      : isDay
                      ? 'bg-white border-[#D6CFC2] text-[#3F3D37] hover:border-[#006747]'
                      : 'bg-[#05161a] border-teal-900 text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? (isBn ? 'কপি হয়েছে' : 'Copied') : isBn ? 'কপি' : 'Copy'}</span>
                </button>

                {onOpenShareModal && (
                  <ShareDownloadButtons
                    variant="compact"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() => onOpenShareModal(buildKaramatShareContent(item, isBn), 'share')}
                    onDownload={() =>
                      onOpenShareModal(buildKaramatShareContent(item, isBn), 'download')
                    }
                  />
                )}
              </div>
            </div>
          </div>

          {/* 3-Column Archival Metadata Grid */}
          <div
            className={`mt-3.5 pt-3.5 border-t grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs ${
              isDay ? 'border-[#EFEAE0]' : 'border-teal-900/50'
            }`}
          >
            <div className={`p-2.5 rounded-lg border ${subSurface}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                {isBn ? 'সাহাবি' : 'Companion'}
              </div>
              <div className="font-bold mt-0.5 truncate">
                {isBn ? item.sahabiNameBn : item.sahabiNameEn}
              </div>
            </div>
            <div className={`p-2.5 rounded-lg border ${subSurface}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                {isBn ? 'যুগ ও স্থান' : 'Historical Setting'}
              </div>
              <div className="font-bold mt-0.5 truncate">
                {isBn ? item.eraContextBn : item.eraContextEn}
              </div>
            </div>
            <div className={`p-2.5 rounded-lg border ${subSurface}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                {isBn ? 'প্রধান প্রামাণ্য সূত্র' : 'Primary Source'}
              </div>
              <div className="font-bold mt-0.5 truncate">
                {(isBn ? item.referencesBn[0] : item.referencesEn[0]) || '—'}
              </div>
            </div>
          </div>
        </div>

        {/* AUTHENTIC ARABIC QUOTE / KEY PHRASE */}
        {item.arabicPhrase && (
          <div
            className={`p-4 sm:p-5 rounded-xl border ${
              isDay
                ? 'bg-[#F7F3EA] border-[#DFD7C8]'
                : 'bg-[#071c22] border-amber-500/25'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className={`text-[10px] font-bold uppercase tracking-[0.14em] ${warmAccentText}`}>
                {isBn ? 'হাদিস ও সীরাতের মূল আরবি পাঠ' : 'Key Arabic Text & Witness'}
              </div>
              <button
                type="button"
                onClick={() => handleCopyArabic(item)}
                className={`px-2 py-1 rounded border text-[10px] font-bold flex items-center gap-1 cursor-pointer transition ${
                  copiedArabicId === item.id
                    ? isDay
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : 'bg-emerald-700 text-white border-emerald-500'
                    : isDay
                    ? 'bg-white border-[#DFD7C8] text-[#5C5952] hover:border-[#006747]'
                    : 'bg-[#05161a] border-teal-900 text-slate-300 hover:border-amber-400/50'
                }`}
              >
                {copiedArabicId === item.id ? (
                  <Check className="w-3 h-3" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>
                  {copiedArabicId === item.id
                    ? isBn
                      ? 'আরবি কপি হয়েছে'
                      : 'Copied'
                    : isBn
                    ? 'আরবি কপি'
                    : 'Copy Arabic'}
                </span>
              </button>
            </div>
            <p
              dir="rtl"
              className={`font-arabic text-right text-lg sm:text-xl leading-[2.05] ${
                isDay ? 'text-[#141413]' : 'text-amber-100'
              }`}
            >
              «{item.arabicPhrase.arabic}»
            </p>
            <p
              className={`mt-2.5 pt-2.5 border-t text-xs sm:text-sm leading-relaxed font-semibold ${
                isDay
                  ? 'border-[#E3DCCE] text-[#2D2B27]'
                  : 'border-teal-900/50 text-slate-200'
              }`}
            >
              {isBn ? item.arabicPhrase.meaningBn : item.arabicPhrase.meaningEn}
            </p>
          </div>
        )}

        {/* HISTORICAL CONTEXT */}
        <section className={`p-4 sm:p-5 rounded-xl border space-y-2 ${cardSurface}`}>
          <h4 className={`text-xs font-black uppercase tracking-[0.12em] flex items-center gap-1.5 ${accentText}`}>
            <ScrollText className="w-3.5 h-3.5 shrink-0" />
            <span>{isBn ? 'ঐতিহাসিক প্রেক্ষাপট' : 'Historical Context'}</span>
          </h4>
          <p className={`${narrativeTextClass} ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
            {isBn ? item.historicalContextBn : item.historicalContextEn}
          </p>
        </section>

        {/* FULL EXPANDED NARRATIVE */}
        <section className={`p-4 sm:p-6 rounded-xl border space-y-4 ${cardSurface}`}>
          <div className="flex items-center justify-between gap-2">
            <h4 className={`text-xs font-black uppercase tracking-[0.12em] flex items-center gap-1.5 ${warmAccentText}`}>
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{isBn ? 'ঘটনার ধারাবাহিক ও বিস্তারিত বিবরণ' : 'Chronological Detailed Narrative'}</span>
            </h4>
            <span className={`text-[11px] font-bold tabular-nums ${mutedText}`}>
              {isBn
                ? `${formatNum(item.detailedNarrativeBn.length)}টি পর্যায়ে বিবৃত`
                : `${item.detailedNarrativeEn.length} stages`}
            </span>
          </div>
          <div className="space-y-4">
            {(isBn ? item.detailedNarrativeBn : item.detailedNarrativeEn).map((para, pIdx) => (
              <div key={pIdx} className="flex items-start gap-3">
                <span
                  className={`mt-1 text-[11px] font-black tabular-nums shrink-0 w-6 text-right ${
                    isDay ? 'text-[#9A3412]/75' : 'text-amber-300/75'
                  }`}
                >
                  {formatNum(pIdx + 1, true)}
                </span>
                <p
                  className={`flex-1 ${narrativeTextClass} ${
                    isDay ? 'text-[#1F1E1B]' : 'text-slate-100'
                  }`}
                >
                  {para}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* AQIDAH & WISDOM + PRACTICAL LESSONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className={`p-4 sm:p-5 rounded-xl border space-y-2 ${cardSurface}`}>
            <h4 className={`text-xs font-black uppercase tracking-[0.12em] flex items-center gap-1.5 ${accentText}`}>
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{isBn ? 'আকীদা ও হিকমত' : 'Creed & Wisdom'}</span>
            </h4>
            <p className={`text-xs sm:text-sm leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
              {isBn ? item.aqidahAndWisdomBn : item.aqidahAndWisdomEn}
            </p>
          </section>

          <section className={`p-4 sm:p-5 rounded-xl border space-y-2.5 ${cardSurface}`}>
            <h4 className={`text-xs font-black uppercase tracking-[0.12em] ${warmAccentText}`}>
              {isBn ? 'আমাদের জন্য ঈমানি শিক্ষা' : 'Core Spiritual Lessons'}
            </h4>
            <ul className="space-y-2">
              {(isBn ? item.lessonsBn : item.lessonsEn).map((lesson, lIdx) => (
                <li
                  key={lIdx}
                  className={`flex items-start gap-2 text-xs sm:text-sm leading-relaxed ${
                    isDay ? 'text-[#2D2B27]' : 'text-slate-200'
                  }`}
                >
                  <span className={`font-bold tabular-nums shrink-0 ${accentText}`}>
                    {formatNum(lIdx + 1)}.
                  </span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* SCHOLARLY / CHAIN PRECISION NOTE (IF PRESENT) */}
        {(item.scholarlyNoteBn || item.scholarlyNoteEn) && (
          <div
            className={`p-4 rounded-xl border ${
              isDay
                ? 'bg-[#F8F2E7] border-[#E2D6BF] text-[#3E3524]'
                : 'bg-[#071f24] border-amber-500/30 text-amber-100/95'
            }`}
          >
            <div className={`text-[10px] font-black uppercase tracking-[0.12em] mb-1 ${warmAccentText}`}>
              {isBn ? 'তাহকীক ও বর্ণনাগত সতর্কতা' : 'Scholarly Verification Note'}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              {isBn ? item.scholarlyNoteBn : item.scholarlyNoteEn}
            </p>
          </div>
        )}

        {/* AUTHENTIC CITATIONS */}
        <section className={`p-4 sm:p-5 rounded-xl border space-y-2 ${subSurface}`}>
          <h4 className={`text-xs font-black uppercase tracking-[0.12em] ${accentText}`}>
            {isBn ? 'প্রামাণ্য হাদিস ও সীরাতের তথ্যসূত্র' : 'Authentic Hadith & Historical Sources'}
          </h4>
          <ul className="space-y-1.5">
            {(isBn ? item.referencesBn : item.referencesEn).map((ref, rIdx) => (
              <li
                key={rIdx}
                className={`text-xs sm:text-[13px] flex items-start gap-2 ${
                  isDay ? 'text-[#3F3D37]' : 'text-slate-300'
                }`}
              >
                <span className={`font-bold shrink-0 ${warmAccentText}`}>•</span>
                <span>{ref}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* RELATED KARAMAT STRIP */}
        {relatedItems.length > 0 && (
          <section className="space-y-2.5">
            <h4 className={`text-xs font-black uppercase tracking-[0.12em] ${mutedText}`}>
              {isBn ? 'সম্পর্কিত আরও প্রামাণ্য কারামাত' : 'Related Documented Karamat'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {relatedItems.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => handleSelectItem(rel.no, !inPortal)}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                    isDay
                      ? 'bg-white border-[#E5E0D5] hover:border-[#006747]'
                      : 'bg-[#0a262d] border-teal-900/60 hover:border-emerald-400/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-black tabular-nums">
                    <span className={warmAccentText}>#{formatNum(rel.no, true)}</span>
                    <ArrowUpRight className={`w-3 h-3 shrink-0 ${accentText}`} />
                  </div>
                  <div className={`text-xs font-extrabold truncate ${accentText}`}>
                    {isBn ? rel.sahabiNameBn : rel.sahabiNameEn}
                  </div>
                  <p className={`text-[11px] leading-snug line-clamp-2 ${mutedText}`}>
                    {isBn ? rel.titleBn : rel.titleEn}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* PREVIOUS / NEXT READER NAVIGATION */}
        <div
          className={`pt-3 border-t flex items-center justify-between gap-2 ${
            isDay ? 'border-[#E5E0D5]' : 'border-teal-900/60'
          }`}
        >
          {prevItem ? (
            <button
              type="button"
              onClick={() => handleSelectItem(prevItem.no, !inPortal)}
              className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-2 min-w-0 max-w-[48%] cursor-pointer transition ${
                isDay
                  ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                  : 'bg-[#0a262d] border-teal-900 text-slate-200 hover:border-emerald-400'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                #{formatNum(prevItem.no, true)} · {isBn ? prevItem.sahabiNameBn : prevItem.sahabiNameEn}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextItem ? (
            <button
              type="button"
              onClick={() => handleSelectItem(nextItem.no, !inPortal)}
              className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-2 min-w-0 max-w-[48%] cursor-pointer transition ${
                isDay
                  ? 'bg-[#006747] border-[#006747] text-white hover:bg-[#00553a]'
                  : 'bg-emerald-700 border-emerald-500 text-white hover:bg-emerald-600'
              }`}
            >
              <span className="truncate">
                #{formatNum(nextItem.no, true)} · {isBn ? nextItem.sahabiNameBn : nextItem.sahabiNameEn}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </article>
    );
  };

  const renderIndexList = (compact = false, scrollInline = false) => (
    <div className={`space-y-1.5 ${compact ? '' : 'max-h-[760px] overflow-y-auto pr-1'}`}>
      {filteredItems.length === 0 ? (
        <div className={`p-4 rounded-xl border text-center text-xs ${subSurface} ${mutedText}`}>
          {isBn ? 'অনুসন্ধান অনুযায়ী কোনো ঘটনা পাওয়া যায়নি।' : 'No matching Karamat found.'}
        </div>
      ) : (
        filteredItems.map((item) => {
          const isSelected = item.no === activeItem.no;
          const isRead = Boolean(readIds[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectItem(item.no, scrollInline)}
              className={`w-full text-left px-3 py-2.5 rounded-lg border transition cursor-pointer flex items-start gap-2.5 ${
                isSelected
                  ? isDay
                    ? 'bg-[#006747] text-white border-[#006747] shadow-sm'
                    : 'bg-emerald-700 text-white border-emerald-400 shadow-sm'
                  : isDay
                  ? 'bg-white text-[#1A1A1A] border-[#E5E0D5] hover:border-[#006747]/50'
                  : 'bg-[#05161a] text-slate-200 border-teal-900/60 hover:border-emerald-500/50'
              }`}
            >
              <span
                className={`text-[11px] font-black tabular-nums shrink-0 mt-0.5 ${
                  isSelected ? 'text-amber-200' : warmAccentText
                }`}
              >
                {formatNum(item.no, true)}
              </span>

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-xs font-extrabold truncate">
                    {isBn ? item.sahabiNameBn : item.sahabiNameEn}
                  </span>
                  {isRead && (
                    <Check
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-amber-200' : accentText
                      }`}
                    />
                  )}
                </div>
                <p
                  className={`text-[11px] leading-snug line-clamp-2 ${
                    isSelected ? 'text-emerald-50/90' : mutedText
                  }`}
                >
                  {isBn ? item.titleBn : item.titleEn}
                </p>
              </div>
            </button>
          );
        })
      )}
    </div>
  );

  return (
    <div className="contents">
      {/* COMPACT SIDE-BY-SIDE EXHIBITION CARD (ROW 1 RIGHT — MOBILE & DESKTOP) */}
      <article
        aria-label={isBn ? KARAMAT_INTRO.titleBn : KARAMAT_INTRO.titleEn}
        className={`col-start-2 row-start-1 h-full rounded-xl sm:rounded-2xl border overflow-hidden transition-colors shadow-sm flex flex-col justify-between min-w-0 ${
          isExpanded
            ? isDay
              ? 'border-[#006747]/55 bg-[#FBF9F5] text-[#1A1A1A]'
              : 'border-emerald-500/55 bg-[#082026] text-slate-100'
            : surfaceShell
        }`}
      >
        <div className={`p-2.5 sm:p-4 md:p-5 flex-1 flex flex-col justify-between gap-2 sm:gap-3.5 ${headerShell}`}>
          <div className="space-y-1.5 sm:space-y-2 min-w-0">
            {/* Clean single-line editorial kicker with subtle Arabic callout */}
            <div className="flex items-center justify-between gap-1.5">
              <span className={`inline-flex items-center gap-1 sm:gap-1.5 min-w-0 text-[10px] sm:text-[11px] font-bold tracking-[0.02em] ${accentText}`}>
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate sm:hidden">
                  {isBn ? `${formatNum(SAHABA_KARAMAT_ALL.length)}টি প্রামাণ্য কারামাত` : `${SAHABA_KARAMAT_ALL.length} Karamat`}
                </span>
                <span className="hidden sm:inline truncate">
                  {isBn
                    ? `হায়াতুস সাহাবার সংযোজন · ${formatNum(SAHABA_KARAMAT_ALL.length)}টি কারামাত`
                    : `Special Collection · ${SAHABA_KARAMAT_ALL.length} Karamat`}
                </span>
              </span>
              <span
                dir="rtl"
                className={`hidden sm:inline font-arabic text-xs sm:text-sm shrink-0 ${
                  isDay ? 'text-[#5C5952]' : 'text-amber-200/80'
                }`}
              >
                كَرَامَاتُ الصَّحَابَةِ
              </span>
            </div>

            <h2
              className={`text-xs sm:text-base md:text-lg font-black tracking-tight leading-snug line-clamp-2 sm:line-clamp-none ${
                isDay ? 'text-[#141413]' : 'text-white'
              }`}
            >
              {isBn ? KARAMAT_INTRO.titleBn : KARAMAT_INTRO.titleEn}
            </h2>

            <p className={`text-[10.5px] sm:text-xs md:text-[13px] leading-relaxed line-clamp-2 ${mutedText}`}>
              {isBn ? KARAMAT_INTRO.thesisBn : KARAMAT_INTRO.thesisEn}
            </p>
          </div>

          {/* Balanced Progress & Text Scale Bar */}
          <div className="space-y-1.5 pt-0.5 sm:pt-1">
            <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-[11px]">
              <span className={`${warmAccentText} font-bold tabular-nums truncate`}>
                <span className="sm:hidden">
                  {isBn
                    ? `পঠিত ${formatNum(readCount)}/${formatNum(SAHABA_KARAMAT_ALL.length)} (${formatNum(readPercent)}%)`
                    : `Read ${readCount}/${SAHABA_KARAMAT_ALL.length}`}
                </span>
                <span className="hidden sm:inline">
                  {isBn
                    ? `${formatNum(uniqueSahabaCount)} সাহাবি · পঠিত ${formatNum(readCount)}/${formatNum(SAHABA_KARAMAT_ALL.length)} (${formatNum(readPercent)}%)`
                    : `${uniqueSahabaCount} Companions · Read ${readCount}/${SAHABA_KARAMAT_ALL.length} (${readPercent}%)`}
                </span>
              </span>

              {/* Mobile Aqeedah quick toggle on progress row */}
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setShowAqidahIntro((prev) => !prev);
                }}
                className={`sm:hidden text-[10px] font-bold flex items-center gap-0.5 shrink-0 cursor-pointer ${accentText}`}
              >
                <ShieldCheck className="w-3 h-3 shrink-0" />
                <span>{isBn ? 'আকীদা' : 'Creed'}</span>
              </button>

              <div className="hidden sm:flex items-center gap-1 shrink-0">
                <span className={`text-[10px] font-semibold hidden md:inline ${mutedText}`}>
                  {isBn ? 'আকার:' : 'Text:'}
                </span>
                <button
                  type="button"
                  disabled={fontScale === 0}
                  onClick={() => setFontScale((prev) => (prev > 0 ? ((prev - 1) as FontScaleStep) : prev))}
                  className={`px-1.5 py-0.5 rounded border text-[10px] font-bold cursor-pointer disabled:opacity-40 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#082026] border-teal-900'
                  }`}
                >
                  A-
                </button>
                <button
                  type="button"
                  disabled={fontScale === 3}
                  onClick={() => setFontScale((prev) => (prev < 3 ? ((prev + 1) as FontScaleStep) : prev))}
                  className={`px-1.5 py-0.5 rounded border text-[10px] font-bold cursor-pointer disabled:opacity-40 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#082026] border-teal-900'
                  }`}
                >
                  A+
                </button>
              </div>
            </div>

            <div
              className={`h-[3px] w-full overflow-hidden rounded-full ${
                isDay ? 'bg-[#E5E0D5]' : 'bg-teal-950'
              }`}
            >
              <div
                className={`h-full transition-all duration-300 ${
                  isDay ? 'bg-[#006747]' : 'bg-emerald-400'
                }`}
                style={{ width: `${Math.max(readPercent, readCount > 0 ? 3 : 0)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Unified Bottom Action Bar */}
        <div
          className={`px-2 sm:px-4 md:px-5 py-2 sm:py-2.5 border-t flex items-center justify-between gap-1.5 sm:gap-2 ${
            isDay ? 'bg-[#FBF9F5] border-[#E5E0D5]' : 'bg-[#082026] border-teal-900/60'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setShowAqidahIntro((prev) => !prev);
            }}
            className={`hidden sm:flex text-[11px] font-bold items-center gap-1 min-w-0 whitespace-nowrap truncate cursor-pointer transition ${accentText}`}
            title={isBn ? 'মুজিযা ও কারামাতের পার্থক্য এবং আকীদার মূলনীতি' : 'Creed Principles: Mu‘jizah vs. Karamah'}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {isBn ? 'আকীদার মূলনীতি' : 'Creed Guide'}
            </span>
            {showAqidahIntro ? (
              <ChevronUp className="w-3 h-3 shrink-0" />
            ) : (
              <ChevronDown className="w-3 h-3 shrink-0" />
            )}
          </button>

          <div className="w-full sm:w-auto flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setIsFullscreenOpen(true);
              }}
              aria-label={isBn ? 'পূর্ণ পর্দায় পড়ুন' : 'Full Reader'}
              title={isBn ? 'পূর্ণ পর্দায় পড়ুন' : 'Full Reader'}
              className={`justify-center px-2 sm:px-2.5 py-1.5 rounded-lg border text-[10.5px] sm:text-xs font-bold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                isDay
                  ? 'bg-[#006747] text-white border-[#006747] hover:bg-[#00553a]'
                  : 'bg-emerald-700 text-white border-emerald-500 hover:bg-emerald-600'
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{isBn ? 'পূর্ণ পর্দায় পড়ুন' : 'Full Reader'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setExpandedState((prev) => !prev);
              }}
              className={`flex-1 sm:flex-initial justify-center px-1.5 sm:px-2.5 py-1.5 rounded-lg border text-[10.5px] sm:text-xs font-bold flex items-center gap-0.5 sm:gap-1 whitespace-nowrap min-w-0 cursor-pointer transition ${
                isExpanded
                  ? isDay
                    ? 'bg-[#006747] text-white border-[#006747] hover:bg-[#00553a]'
                    : 'bg-emerald-700 text-white border-emerald-500 hover:bg-emerald-600'
                  : isDay
                  ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                  : 'bg-[#0b272f] border-teal-800 text-emerald-200 hover:border-emerald-400'
              }`}
            >
              <span className="sm:hidden truncate">
                {isExpanded
                  ? isBn
                    ? 'সংক্ষিপ্ত করুন'
                    : 'Collapse'
                  : isBn
                  ? `${formatNum(SAHABA_KARAMAT_ALL.length)}টি কারামাত`
                  : `${SAHABA_KARAMAT_ALL.length} Karamat`}
              </span>
              <span className="hidden sm:inline">
                {isExpanded
                  ? isBn
                    ? 'সংক্ষিপ্ত করুন'
                    : 'Collapse'
                  : isBn
                  ? `${formatNum(SAHABA_KARAMAT_ALL.length)}টি কারামাত`
                  : `${SAHABA_KARAMAT_ALL.length} Karamat`}
              </span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 shrink-0" />}
            </button>
          </div>
        </div>
      </article>

      {/* AQIDAH PRINCIPLES FULL-WIDTH PANEL */}
      {showAqidahIntro && (
        <div
          className={`col-span-2 rounded-2xl border p-4 sm:p-5 space-y-3 shadow-sm ${surfaceShell}`}
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-current/10">
            <div className={`flex items-center gap-1.5 text-xs sm:text-sm font-black ${accentText}`}>
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {isBn
                  ? 'মুজিযা ও কারামাতের পার্থক্য এবং আকীদার মূলনীতি'
                  : 'Creed Principles: Mu‘jizah vs. Karamah'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowAqidahIntro(false)}
              aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
              className={`p-1 rounded-lg border cursor-pointer ${
                isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#05161a] border-teal-900'
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(isBn ? KARAMAT_INTRO.distinctionPointsBn : KARAMAT_INTRO.distinctionPointsEn).map(
              (pt, idx) => (
                <div key={idx} className={`p-3 rounded-xl border space-y-1 ${cardSurface}`}>
                  <div className={`text-[11px] font-black uppercase tracking-wider ${warmAccentText}`}>
                    {pt.label}
                  </div>
                  <p className={`text-xs leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
                    {pt.text}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* MAIN EXPANDED ARCHIVE BODY (FULL-WIDTH ROW BELOW BOTH CARDS) */}
      {isExpanded && (
        <section
          aria-label={isBn ? KARAMAT_INTRO.titleBn : KARAMAT_INTRO.titleEn}
          className={`col-span-2 rounded-2xl border overflow-hidden transition-colors shadow-sm ${surfaceShell}`}
        >
          <div
            className={`px-3.5 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${headerShell}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className={`w-4 h-4 shrink-0 ${accentText}`} />
              <span className="text-xs sm:text-sm font-black truncate">
                {isBn ? KARAMAT_INTRO.titleBn : KARAMAT_INTRO.titleEn}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex sm:hidden items-center gap-1">
                <button
                  type="button"
                  disabled={fontScale === 0}
                  onClick={() => setFontScale((prev) => (prev > 0 ? ((prev - 1) as FontScaleStep) : prev))}
                  className={`px-1.5 py-1 rounded border text-[10px] font-bold cursor-pointer disabled:opacity-40 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#082026] border-teal-900'
                  }`}
                >
                  A-
                </button>
                <button
                  type="button"
                  disabled={fontScale === 3}
                  onClick={() => setFontScale((prev) => (prev < 3 ? ((prev + 1) as FontScaleStep) : prev))}
                  className={`px-1.5 py-1 rounded border text-[10px] font-bold cursor-pointer disabled:opacity-40 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#082026] border-teal-900'
                  }`}
                >
                  A+
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setExpandedState(false);
                }}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                  isDay
                    ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                    : 'bg-[#0b272f] border-teal-800 text-emerald-200 hover:border-emerald-400'
                }`}
              >
                <span>{isBn ? 'বন্ধ করুন' : 'Close'}</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            {/* Search & Category Filter Toolbar */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${mutedText}`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isBn
                        ? 'সাহাবির নাম, ঘটনা বা হাদিস নম্বর খুঁজুন...'
                        : 'Search Companion, event, or Hadith reference...'
                    }
                    className={`w-full pl-9 pr-8 py-2 rounded-lg border text-xs sm:text-sm outline-none transition ${
                      isDay
                        ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] focus:border-[#006747]'
                        : 'bg-[#05161a] border-teal-900 text-slate-100 focus:border-emerald-400'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={isBn ? 'অনুসন্ধান মুছুন' : 'Clear search'}
                      className={`absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer ${mutedText}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setUnreadOnly((prev) => !prev);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer transition whitespace-nowrap ${
                      unreadOnly
                        ? isDay
                          ? 'bg-[#006747] text-white border-[#006747]'
                          : 'bg-emerald-700 text-white border-emerald-500'
                        : isDay
                        ? 'bg-white text-[#5C5952] border-[#D6CFC2] hover:border-[#006747]'
                        : 'bg-[#05161a] text-slate-300 border-teal-900 hover:border-emerald-500'
                    }`}
                  >
                    {isBn
                      ? unreadOnly
                        ? 'শুধু অপঠিত চালু'
                        : 'শুধু অপঠিত দেখুন'
                      : unreadOnly
                      ? 'Unread Only: On'
                      : 'Unread Only'}
                  </button>

                  <span className={`text-[11px] font-bold tabular-nums ${mutedText}`}>
                    {isBn
                      ? `প্রদর্শিত: ${formatNum(filteredItems.length)}টি প্রামাণ্য ঘটনা`
                      : `Showing ${filteredItems.length} documented events`}
                  </span>
                </div>
              </div>

              {/* 6 Category Tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setCategoryFilter('all');
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border whitespace-nowrap cursor-pointer transition tabular-nums ${
                    categoryFilter === 'all'
                      ? isDay
                        ? 'bg-[#006747] text-white border-[#006747]'
                        : 'bg-emerald-700 text-white border-emerald-500'
                      : isDay
                      ? 'bg-white text-[#3F3D37] border-[#E5E0D5] hover:border-[#006747]/50'
                      : 'bg-[#05161a] text-slate-300 border-teal-900/60 hover:border-emerald-500/50'
                  }`}
                >
                  {isBn
                    ? `সকল (${formatNum(SAHABA_KARAMAT_ALL.length)})`
                    : `All (${SAHABA_KARAMAT_ALL.length})`}
                </button>

                {KARAMAT_CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat.key;
                  const count = categoryCounts[cat.key];
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setCategoryFilter(cat.key);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border whitespace-nowrap cursor-pointer transition tabular-nums ${
                        active
                          ? isDay
                            ? 'bg-[#9A3412] text-white border-[#9A3412]'
                            : 'bg-amber-500 text-slate-950 border-amber-400'
                          : isDay
                          ? 'bg-white text-[#5C5952] border-[#E5E0D5] hover:border-[#9A3412]/50'
                          : 'bg-[#05161a] text-slate-300 border-teal-900/60 hover:border-amber-400/50'
                      }`}
                    >
                      {isBn ? cat.titleBn : cat.titleEn} ({formatNum(count)})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Archival Event Navigator Dock (Mobile & Tablet) */}
            <div className={`lg:hidden rounded-xl border p-3 space-y-3 ${subSurface}`}>
              {/* Top Bar: Stepper + Title + Full Index Drawer Button */}
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className={`text-[10px] font-black uppercase tracking-[0.12em] ${warmAccentText}`}>
                    {isBn
                      ? `ঘটনা সূচি · #${formatNum(activeItem.no, true)} / ${formatNum(SAHABA_KARAMAT_ALL.length)}`
                      : `Event Navigator · #${formatNum(activeItem.no, true)} / ${SAHABA_KARAMAT_ALL.length}`}
                  </div>
                  <div className={`text-xs font-extrabold truncate mt-0.5 ${accentText}`}>
                    {isBn ? activeItem.sahabiNameBn : activeItem.sahabiNameEn}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={!prevItem}
                    onClick={() => prevItem && handleSelectItem(prevItem.no, false)}
                    aria-label={isBn ? 'পূর্ববর্তী ঘটনা' : 'Previous event'}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition disabled:opacity-35 ${
                      isDay
                        ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                        : 'bg-[#082026] border-teal-900 text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <span className={`text-[11px] font-black tabular-nums px-1 ${mutedText}`}>
                    {activeIdxInFiltered >= 0
                      ? `${formatNum(activeIdxInFiltered + 1)}/${formatNum(filteredItems.length)}`
                      : `০/${formatNum(filteredItems.length)}`}
                  </span>

                  <button
                    type="button"
                    disabled={!nextItem}
                    onClick={() => nextItem && handleSelectItem(nextItem.no, false)}
                    aria-label={isBn ? 'পরবর্তী ঘটনা' : 'Next event'}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition disabled:opacity-35 ${
                      isDay
                        ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                        : 'bg-[#082026] border-teal-900 text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setIsMobileIndexOpen(true);
                    }}
                    className={`px-2.5 h-8 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer transition whitespace-nowrap ${
                      isDay
                        ? 'bg-[#006747] border-[#006747] text-white'
                        : 'bg-emerald-700 border-emerald-500 text-white'
                    }`}
                  >
                    <List className="w-3.5 h-3.5 shrink-0" />
                    <span>{isBn ? 'সূচিপত্র' : 'Index'}</span>
                  </button>
                </div>
              </div>

              {/* Decade / Group Range Selector Strip (shown when > 10 items) */}
              {mobileChunks.length > 1 && (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                  {mobileChunks.map((chunk, cIdx) => {
                    const firstNo = chunk[0]?.no ?? 1;
                    const lastNo = chunk[chunk.length - 1]?.no ?? firstNo;
                    const isChunkActive = cIdx === mobileRangeIdx;
                    const hasSelectedItem = chunk.some((i) => i.no === activeItem.no);
                    return (
                      <button
                        key={`range-${firstNo}-${lastNo}`}
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setMobileRangeIdx(cIdx);
                          mobileCarouselRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                        }}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition ${
                          isChunkActive
                            ? isDay
                              ? 'bg-[#9A3412] text-white border-[#9A3412]'
                              : 'bg-amber-500 text-slate-950 border-amber-400'
                            : hasSelectedItem
                            ? isDay
                              ? 'bg-[#EAF4EE] text-[#006747] border-[#B8D8C6]'
                              : 'bg-emerald-950/60 text-emerald-300 border-emerald-700/70'
                            : isDay
                            ? 'bg-white text-[#5C5952] border-[#E5E0D5]'
                            : 'bg-[#082026] text-slate-300 border-teal-900/60'
                        }`}
                      >
                        {formatNum(firstNo, true)}–{formatNum(lastNo, true)}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Horizontal Scannable Preview Carousel (Active 10-Item Window) */}
              {activeMobileChunk.length === 0 ? (
                <div className={`p-3 rounded-lg border text-center text-xs ${cardSurface} ${mutedText}`}>
                  {isBn ? 'কোনো ঘটনা পাওয়া যায়নি।' : 'No matching events found.'}
                </div>
              ) : (
                <div
                  ref={mobileCarouselRef}
                  className="flex items-stretch gap-2 overflow-x-auto snap-x snap-mandatory pb-1"
                >
                  {activeMobileChunk.map((item) => {
                    const isActive = item.no === activeItem.no;
                    const isRead = Boolean(readIds[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectItem(item.no, true)}
                        className={`min-w-[168px] max-w-[184px] snap-start text-left p-2.5 rounded-xl border transition cursor-pointer flex flex-col justify-between gap-1.5 shrink-0 ${
                          isActive
                            ? isDay
                              ? 'bg-[#006747] text-white border-[#006747] shadow-sm'
                              : 'bg-emerald-700 text-white border-emerald-400 shadow-sm'
                            : isRead
                            ? isDay
                              ? 'bg-[#F4FAF6] text-[#1A1A1A] border-[#B8D8C6]'
                              : 'bg-emerald-950/40 text-slate-100 border-emerald-800/70'
                            : isDay
                            ? 'bg-white text-[#1A1A1A] border-[#E5E0D5] hover:border-[#006747]/50'
                            : 'bg-[#082026] text-slate-200 border-teal-900/60 hover:border-emerald-500/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-[11px] font-black tabular-nums ${
                              isActive ? 'text-amber-200' : warmAccentText
                            }`}
                          >
                            #{formatNum(item.no, true)}
                          </span>
                          {isRead && (
                            <Check
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-amber-200' : accentText
                              }`}
                            />
                          )}
                        </div>
                        <div className="space-y-0.5">
                          <div
                            className={`text-[11px] font-extrabold truncate ${
                              isActive ? 'text-white' : accentText
                            }`}
                          >
                            {isBn ? item.sahabiNameBn : item.sahabiNameEn}
                          </div>
                          <p
                            className={`text-[11px] font-semibold leading-snug line-clamp-2 ${
                              isActive
                                ? 'text-emerald-50/90'
                                : isDay
                                ? 'text-[#3F3D37]'
                                : 'text-slate-300'
                            }`}
                          >
                            {isBn ? item.titleBn : item.titleEn}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Master-Detail Split View */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left Index Sidebar (Desktop) */}
              <aside
                className={`hidden lg:block lg:col-span-4 p-3 rounded-xl border ${subSurface}`}
              >
                <div className="flex items-center justify-between px-1 pb-2.5 mb-2 border-b border-current/10">
                  <span className={`text-[11px] font-black uppercase tracking-[0.12em] ${accentText}`}>
                    {isBn
                      ? `${formatNum(SAHABA_KARAMAT_ALL.length)}টি ঘটনার সূচি`
                      : `${SAHABA_KARAMAT_ALL.length} Karamat Index`}
                  </span>
                  <span className={`text-[11px] font-bold tabular-nums ${mutedText}`}>
                    {formatNum(activeItem.no, true)}/{formatNum(SAHABA_KARAMAT_ALL.length)}
                  </span>
                </div>
                {renderIndexList(false, true)}
              </aside>

              {/* Right Active Essay Reader */}
              <div ref={detailTopRef} className="lg:col-span-8 min-w-0">
                {renderArticleDetail(activeItem, false)}
              </div>
            </div>
          </div>
        </section>
        )}

      {/* FULL-SCREEN READER PORTAL */}
      {isFullscreenOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] flex flex-col w-full h-[100dvh] overflow-hidden ${
              isDay ? 'bg-[#FBF9F5] text-[#1A1A1A]' : 'bg-[#06181c] text-slate-100'
            }`}
          >
            {/* Portal Top Header */}
            <header
              className={`px-3 sm:px-6 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${
                isDay ? 'bg-[#F7F4EE] border-[#E5E0D5]' : 'bg-[#082026] border-teal-900/60'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setIsMobileIndexOpen((prev) => !prev)}
                  className={`lg:hidden p-2 rounded-lg border cursor-pointer shrink-0 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#05161a] border-teal-900'
                  }`}
                  aria-label={isBn ? 'সূচিপত্র' : 'Index'}
                >
                  <List className="w-4 h-4" />
                </button>

                <div className="min-w-0">
                  <div className={`text-[10px] font-bold uppercase tracking-[0.12em] truncate ${accentText}`}>
                    {isBn ? activeCategoryMeta.titleBn : activeCategoryMeta.titleEn} ·{' '}
                    <span className="tabular-nums">
                      #{formatNum(activeItem.no, true)}/{formatNum(SAHABA_KARAMAT_ALL.length)}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-black truncate">
                    {isBn ? 'সাহাবিদের কারামাত · প্রামাণ্য সংকলন' : 'Karamat of the Sahabah · Archive'}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={fontScale === 0}
                  onClick={() => setFontScale((prev) => (prev > 0 ? ((prev - 1) as FontScaleStep) : prev))}
                  className={`px-2 py-1.5 rounded-lg border text-xs font-bold cursor-pointer disabled:opacity-40 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#05161a] border-teal-900'
                  }`}
                >
                  A-
                </button>
                <button
                  type="button"
                  disabled={fontScale === 3}
                  onClick={() => setFontScale((prev) => (prev < 3 ? ((prev + 1) as FontScaleStep) : prev))}
                  className={`px-2 py-1.5 rounded-lg border text-xs font-bold cursor-pointer disabled:opacity-40 ${
                    isDay ? 'bg-white border-[#D6CFC2]' : 'bg-[#05161a] border-teal-900'
                  }`}
                >
                  A+
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setIsFullscreenOpen(false);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                    isDay
                      ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#9A3412]'
                      : 'bg-[#05161a] border-teal-900 text-slate-200 hover:border-amber-400'
                  }`}
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">{isBn ? 'বন্ধ করুন' : 'Close'}</span>
                </button>
              </div>
            </header>

            {/* Portal Body */}
            <div className="flex-1 min-h-0 flex relative overflow-hidden">
              {/* Desktop Index Column */}
              <aside
                className={`hidden lg:flex lg:w-80 xl:w-96 flex-col border-r p-3 overflow-y-auto shrink-0 ${
                  isDay ? 'bg-[#F4EFE4] border-[#E5E0D5]' : 'bg-[#05161a] border-teal-900/60'
                }`}
              >
                <div className="mb-2.5 space-y-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isBn ? 'দ্রুত খুঁজুন...' : 'Quick filter...'}
                    className={`w-full px-3 py-1.5 rounded-lg border text-xs outline-none ${
                      isDay
                        ? 'bg-white border-[#D6CFC2] text-[#1A1A1A]'
                        : 'bg-[#082026] border-teal-900 text-slate-100'
                    }`}
                  />
                  <select
                    aria-label={isBn ? 'বিভাগ নির্বাচন' : 'Filter by category'}
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as KaramatFilter)}
                    className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold outline-none cursor-pointer ${
                      isDay
                        ? 'bg-white border-[#D6CFC2] text-[#1A1A1A]'
                        : 'bg-[#082026] border-teal-900 text-slate-100'
                    }`}
                  >
                    <option value="all">
                      {isBn
                        ? `সকল বিভাগ (${formatNum(SAHABA_KARAMAT_ALL.length)})`
                        : `All Categories (${SAHABA_KARAMAT_ALL.length})`}
                    </option>
                    {KARAMAT_CATEGORIES.map((cat) => (
                      <option key={cat.key} value={cat.key}>
                        {isBn ? cat.titleBn : cat.titleEn} ({formatNum(categoryCounts[cat.key])})
                      </option>
                    ))}
                  </select>
                </div>
                {renderIndexList(true, false)}
              </aside>

              {/* Scrollable Main Content */}
              <div
                ref={portalScrollRef}
                className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8"
              >
                <div className="max-w-3xl mx-auto pb-8">
                  {renderArticleDetail(activeItem, true)}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* MOBILE SEARCHABLE FULL INDEX DRAWER (Works Both Inline & Fullscreen) */}
      {isMobileIndexOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="lg:hidden fixed inset-0 z-[120] flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
              onClick={() => setIsMobileIndexOpen(false)}
            />
            <div
              className={`relative z-10 w-[88vw] max-w-sm h-full flex flex-col border-r p-3.5 shadow-2xl ${
                isDay
                  ? 'bg-[#F4EFE4] border-[#E5E0D5] text-[#1A1A1A]'
                  : 'bg-[#05161a] border-teal-900 text-slate-100'
              }`}
            >
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-current/10 shrink-0">
                <div>
                  <span className={`text-xs font-black block ${accentText}`}>
                    {isBn
                      ? `${formatNum(SAHABA_KARAMAT_ALL.length)}টি কারামাতের পূর্ণ সূচি`
                      : `${SAHABA_KARAMAT_ALL.length} Karamat Full Index`}
                  </span>
                  <span className={`text-[10px] font-bold tabular-nums ${mutedText}`}>
                    {isBn
                      ? `পঠিত ${formatNum(readCount)} / ${formatNum(SAHABA_KARAMAT_ALL.length)}`
                      : `Read ${readCount} / ${SAHABA_KARAMAT_ALL.length}`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileIndexOpen(false)}
                  aria-label={isBn ? 'সূচি বন্ধ করুন' : 'Close index'}
                  className="p-1.5 rounded-lg border border-current/15 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mb-2.5 space-y-2 shrink-0">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isBn ? 'সাহাবি বা ঘটনা খুঁজুন...' : 'Search Companion or event...'}
                  className={`w-full px-3 py-1.5 rounded-lg border text-xs outline-none ${
                    isDay
                      ? 'bg-white border-[#D6CFC2] text-[#1A1A1A]'
                      : 'bg-[#082026] border-teal-900 text-slate-100'
                  }`}
                />
                <select
                  aria-label={isBn ? 'বিভাগ নির্বাচন' : 'Filter by category'}
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as KaramatFilter)}
                  className={`w-full px-2.5 py-1.5 rounded-lg border text-xs font-bold outline-none cursor-pointer ${
                    isDay
                      ? 'bg-white border-[#D6CFC2] text-[#1A1A1A]'
                      : 'bg-[#082026] border-teal-900 text-slate-100'
                  }`}
                >
                  <option value="all">
                    {isBn
                      ? `সকল বিভাগ (${formatNum(SAHABA_KARAMAT_ALL.length)})`
                      : `All Categories (${SAHABA_KARAMAT_ALL.length})`}
                  </option>
                  {KARAMAT_CATEGORIES.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {isBn ? cat.titleBn : cat.titleEn} ({formatNum(categoryCounts[cat.key])})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
                {renderIndexList(true, !isFullscreenOpen)}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
