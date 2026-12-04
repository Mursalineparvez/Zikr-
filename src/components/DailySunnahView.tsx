import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  Copy,
  Heart,
  Layers,
  Moon,
  RotateCcw,
  Search,
  Shuffle,
  Sun,
  Sunrise,
  Sunset,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  DAILY_RHYTHM_STAGES,
  DAILY_SUNNAH_BOOK_META,
  DAILY_SUNNAH_CATEGORIES,
  DailyRhythmStage,
  DailySunnahCategory,
  DailySunnahItem,
  SUNNAH_DOMAINS,
  SunnahDomain,
  TOTAL_DAILY_SUNNAH_COUNT,
} from '../data/dailySunnahData';
import { playArabicVoice, soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';
import { HighlightableText } from './HighlightableText';
import { stepBackOr, useBackLayer } from '../utils/backNavigation';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';

interface DailySunnahViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onBackToHub?: () => void;
}

type SunnahViewTab = 'chapters' | 'rhythm' | 'saved';
type ChapterStatusFilter = 'all' | 'remaining' | 'done';

const CHECKED_STORAGE_KEY = 'zikrmate_daily_sunnah_checked_v1';
const FAVORITES_STORAGE_KEY = 'zikrmate_daily_sunnah_favs_v1';
const LAST_CHAPTER_STORAGE_KEY = 'zikrmate_daily_sunnah_last_cat_v1';
const PRAYER_POSTURE_IDS = ['2', '3', '4', '5', '6'];

function getTodayDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toBnDigits(val: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(val).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

function getCurrentRhythmStage(): DailyRhythmStage {
  const h = new Date().getHours();
  if (h >= 4 && h < 9) return 'dawn';
  if (h >= 9 && h < 17) return 'daytime';
  if (h >= 17 && h < 20) return 'evening';
  return 'night';
}

const SunnahDomeCrestIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Crescent & Finial */}
    <path
      d="M18 3.2V6.2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M19.8 3.3C18.7 3.5 18 4.4 18 5.4C18 6.4 18.7 7.2 19.8 7.4C18.5 7.8 16.9 7 16.9 5.4C16.9 3.8 18.5 2.9 19.8 3.3Z"
      fill="currentColor"
    />
    {/* Main Dome */}
    <path
      d="M9.5 17C9.5 11.8 13.3 8.2 18 7.5C22.7 8.2 26.5 11.8 26.5 17H9.5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    {/* Side Minaret Pinnacles */}
    <path
      d="M5.5 18.5V29.5M30.5 18.5V29.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <circle cx="5.5" cy="16.5" r="1.4" fill="currentColor" />
    <circle cx="30.5" cy="16.5" r="1.4" fill="currentColor" />
    {/* Facade & Mihrab Arch */}
    <rect
      x="8.2"
      y="17"
      width="19.6"
      height="12.5"
      rx="1.5"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M15 29.5V23.2C15 21.4 16.3 20.1 18 20.1C19.7 20.1 21 21.4 21 23.2V29.5"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    {/* Stepped Base */}
    <path
      d="M3.5 30.2H32.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

function getStageIcon(stage: DailyRhythmStage) {
  switch (stage) {
    case 'dawn':
      return <Sunrise className="w-5 h-5" />;
    case 'prayer_mosque':
      return <Compass className="w-5 h-5" />;
    case 'daytime':
      return <Sun className="w-5 h-5" />;
    case 'evening':
      return <Sunset className="w-5 h-5" />;
    case 'night':
      return <Moon className="w-5 h-5" />;
    case 'social_life':
      return <Users className="w-5 h-5" />;
  }
}

export const DailySunnahView: React.FC<DailySunnahViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onBackToHub,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const todayKey = getTodayDateStr();

  const [activeTab, setActiveTab] = useState<SunnahViewTab>('chapters');
  const [selectedDomain, setSelectedDomain] = useState<SunnahDomain>('all');
  const [chapterStatusFilter, setChapterStatusFilter] = useState<ChapterStatusFilter>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [lastVisitedCatId, setLastVisitedCatId] = useState<string>(() => {
    try {
      return localStorage.getItem(LAST_CHAPTER_STORAGE_KEY) || DAILY_SUNNAH_CATEGORIES[0]?.id || '15';
    } catch {
      return DAILY_SUNNAH_CATEGORIES[0]?.id || '15';
    }
  });
  const [activeStageFilter, setActiveStageFilter] = useState<DailyRhythmStage>(() =>
    getCurrentRhythmStage()
  );

  const [showBookGuide, setShowBookGuide] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedItemId, setCopiedItemId] = useState<string | null>(null);
  const [playingArabicText, setPlayingArabicText] = useState<string | null>(null);

  // Today's practiced Sunnah IDs (auto-resets cleanly each calendar day)
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CHECKED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.date === todayKey && Array.isArray(parsed?.ids)) {
          return parsed.ids;
        }
      }
    } catch {}
    return [];
  });

  // Persistent favorite Sunnah IDs
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const spotlightPool = useMemo(() => {
    const stageNow = getCurrentRhythmStage();
    const stageCats = DAILY_SUNNAH_CATEGORIES.filter((c) => c.stage === stageNow);
    const sourceCats = stageCats.length > 0 ? stageCats : DAILY_SUNNAH_CATEGORIES;
    const flat: Array<{ cat: DailySunnahCategory; item: DailySunnahItem }> = [];
    for (const cat of sourceCats) {
      for (const item of cat.items) {
        flat.push({ cat, item });
      }
    }
    return flat;
  }, []);

  const [spotlightIdx, setSpotlightIdx] = useState<number>(() => {
    const daySeed = Math.floor(Date.now() / (1000 * 60 * 60));
    return daySeed % Math.max(1, spotlightPool.length);
  });

  const currentSpotlight = spotlightPool[spotlightIdx % Math.max(1, spotlightPool.length)];

  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');

  useBackLayer(selectedCategoryId !== null, () => setSelectedCategoryId(null), 'daily-sunnah-cat');
  useBackLayer(Boolean(shareModalContent), () => setShareModalContent(null), 'daily-sunnah-share');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [selectedCategoryId, activeTab]);

  useEffect(() => {
    if (selectedCategoryId) {
      setLastVisitedCatId(selectedCategoryId);
      try {
        localStorage.setItem(LAST_CHAPTER_STORAGE_KEY, selectedCategoryId);
      } catch {}
    }
  }, [selectedCategoryId]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CHECKED_STORAGE_KEY,
        JSON.stringify({ date: todayKey, ids: checkedIds })
      );
    } catch {}
  }, [checkedIds, todayKey]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {}
  }, [favoriteIds]);

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);
  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const speakArabic = (arabic: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!arabic.trim()) return;
    if (soundEnabled) soundHaptics.playTap();
    setPlayingArabicText(arabic);
    playArabicVoice(arabic, undefined, () => {
      setPlayingArabicText((cur) => (cur === arabic ? null : cur));
    });
  };

  const toggleChecked = (itemId: string) => {
    const willCheck = !checkedSet.has(itemId);
    if (soundEnabled) {
      if (willCheck) soundHaptics.playMilestone();
      else soundHaptics.playTap();
    }
    setCheckedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const toggleFavorite = (itemId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const willFav = !favoriteSet.has(itemId);
    if (soundEnabled) {
      if (willFav) soundHaptics.playMilestone();
      else soundHaptics.playTap();
    }
    setFavoriteIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const handleCopySunnah = (
    cat: DailySunnahCategory,
    item: DailySunnahItem,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    const title = isBn ? cat.titleBn : cat.titleEn;
    const arPart = item.arabicText ? `\n\n${item.arabicText}` : '';
    const trPart = item.translationBn ? `\nঅর্থ: ${item.translationBn}` : '';
    const fazPart = item.fazeelatBn ? `\nফযীলত: ${item.fazeelatBn}` : '';
    const refPart = item.refBn ? `\nসূত্র: ${item.refBn}` : '';
    const text = `【${title}】\n${item.textBn}${arPart}${trPart}${fazPart}${refPart}\n\n— দৈনন্দিন সুন্নাহ (${DAILY_SUNNAH_BOOK_META.titleBn})`;
    void copyToClipboard(text);
    if (soundEnabled) soundHaptics.playTap();
    setCopiedItemId(item.id);
    setTimeout(() => setCopiedItemId((cur) => (cur === item.id ? null : cur)), 2000);
  };

  const openSunnahFullShare = (focus: 'share' | 'download') => {
    if (soundEnabled) soundHaptics.playTap();
    const allChapters = DAILY_SUNNAH_CATEGORIES.map((cat, idx) => {
      const entries = cat.items
        .map((it, j) => {
          const ar = it.arabicText ? `\n   ${it.arabicText}` : '';
          const tr = it.translationBn ? `\n   অর্থ: ${it.translationBn}` : '';
          const ref = it.refBn ? ` [${it.refBn}]` : '';
          return `${idx + 1}.${j + 1} ${it.textBn}${ar}${tr}${ref}`;
        })
        .join('\n');
      return `❖ ${toBnDigits(idx + 1)}. ${isBn ? cat.titleBn : cat.titleEn} (${cat.arabicTitle})\n${entries}`;
    });

    setShareModalFocus(focus);
    setShareModalContent({
      id: 'daily-sunnah-compendium',
      badge: isBn ? 'দৈনন্দিন সুন্নাহ ও ১০০০+ সুনান সংকলন' : 'Daily Sunnah Compendium',
      title: isBn
        ? `${toBnDigits(DAILY_SUNNAH_CATEGORIES.length)} অধ্যায়ে ${toBnDigits(TOTAL_DAILY_SUNNAH_COUNT)}টি প্রামাণিক সুন্নাহ ও দোয়া`
        : `${TOTAL_DAILY_SUNNAH_COUNT} Authentic Daily Sunnahs (${DAILY_SUNNAH_CATEGORIES.length} Chapters)`,
      subtitle: `${DAILY_SUNNAH_BOOK_META.titleBn} · ${DAILY_SUNNAH_BOOK_META.authorBn}`,
      arabic: 'لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ',
      body: isBn
        ? 'ভোর থেকে ঘুমানো পর্যন্ত প্রিয় নবী (ﷺ)-এর পবিত্র সুন্নাহসমূহ—ওযু, মিসওয়াক, সুতরাহ, রাওয়াতিব ও তাহাজ্জুদ, সকাল-সন্ধ্যা ২১ আযকার, ফরদ সালাত-পরবর্তী যিকির, খাবার ও সামাজিক আদবসহ পূর্ণাঙ্গ হাদিস রেফারেন্স সংকলন।'
        : 'Complete authentic Prophetic Sunnah guide from waking up until sleeping, enriched with all 36 chapters of Shaykh Khalid Al-Husaynan.',
      fullDocumentText: allChapters.join('\n\n────────────────────────\n\n'),
      reference: isBn
        ? 'সহীহ বুখারী · সহীহ মুসলিম · তিরমিযী · আবূ দাউদ · ১০০০+ সুনান (শাইখ খালিদ আল হুসাইনান)'
        : 'Sahih Bukhari · Muslim · Tirmidhi · Abu Dawud',
      fileNamePrefix: 'ZikrPlus-Daily-Sunnah-Compendium',
    });
  };

  const openCategoryShare = (cat: DailySunnahCategory, focus: 'share' | 'download') => {
    if (soundEnabled) soundHaptics.playTap();
    const rows = cat.items.map((it, i) => {
      const ar = it.arabicText ? `\n   ${it.arabicText}` : '';
      const tr = it.translationBn ? `\n   ${isBn ? 'অর্থ' : 'Meaning'}: ${it.translationBn}` : '';
      const ref = it.refBn ? `\n   ${isBn ? 'সূত্র' : 'Ref'}: ${it.refBn}` : '';
      return `${isBn ? toBnDigits(i + 1) : i + 1}. ${it.textBn}${ar}${tr}${ref}`;
    });
    setShareModalFocus(focus);
    setShareModalContent({
      id: `daily-sunnah-cat-${cat.id}`,
      badge: isBn ? cat.parentGroupBn || 'দৈনন্দিন সুন্নাহ' : cat.parentGroupEn || 'Daily Sunnah',
      title: isBn ? cat.titleBn : cat.titleEn,
      subtitle: `${isBn ? cat.timeContextBn : cat.timeContextEn} · ${
        isBn ? `${toBnDigits(cat.items.length)}টি সুন্নাহ` : `${cat.items.length} Sunnahs`
      }`,
      arabic: cat.arabicTitle,
      body: rows.slice(0, 4).join('\n\n'),
      fullDocumentText: rows.join('\n\n'),
      reference: isBn ? 'সহীহ হাদিস ও মাসনুন সুন্নাহ সংকলন' : 'Authentic Hadith & Sunnah Collection',
      fileNamePrefix: `ZikrPlus-Sunnah-${cat.id}`,
    });
  };

  const openItemShare = (
    cat: DailySunnahCategory,
    item: DailySunnahItem,
    focus: 'share' | 'download',
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation();
    if (soundEnabled) soundHaptics.playTap();
    setShareModalFocus(focus);
    setShareModalContent({
      id: `daily-sunnah-item-${item.id}`,
      badge: isBn ? cat.titleBn : cat.titleEn,
      title: isBn ? `${cat.titleBn} — সুন্নাহ` : `${cat.titleEn} — Sunnah`,
      subtitle: isBn ? cat.timeContextBn : cat.timeContextEn,
      arabic: item.arabicText || cat.arabicTitle,
      body: `${item.textBn}${item.translationBn ? `\n\nঅর্থ: ${item.translationBn}` : ''}${
        item.fazeelatBn ? `\nফযীলত: ${item.fazeelatBn}` : ''
      }`,
      fullDocumentText: `${item.textBn}${item.arabicText ? `\n\n${item.arabicText}` : ''}${
        item.translationBn ? `\n\nঅর্থ: ${item.translationBn}` : ''
      }${item.fazeelatBn ? `\nফযীলত: ${item.fazeelatBn}` : ''}${
        item.refBn ? `\n\n${isBn ? 'হাদিস সূত্র' : 'Hadith Ref'}: ${item.refBn}` : ''
      }`,
      reference: item.refBn || (isBn ? 'মাসনুন সুন্নাহ ও আদব' : 'Prophetic Sunnah'),
      fileNamePrefix: `ZikrPlus-Sunnah-${item.id}`,
    });
  };

  const markCategoryAllChecked = (cat: DailySunnahCategory) => {
    const catIds = cat.items.map((i) => i.id);
    const allDone = catIds.every((id) => checkedSet.has(id));
    if (soundEnabled) {
      if (!allDone) soundHaptics.playMilestone();
      else soundHaptics.playTap();
    }
    if (allDone) {
      const rm = new Set(catIds);
      setCheckedIds((prev) => prev.filter((id) => !rm.has(id)));
    } else {
      setCheckedIds((prev) => Array.from(new Set([...prev, ...catIds])));
    }
  };

  const selectedCategoryIdx = useMemo(
    () => DAILY_SUNNAH_CATEGORIES.findIndex((c) => c.id === selectedCategoryId),
    [selectedCategoryId]
  );
  const selectedCategory =
    selectedCategoryIdx !== -1 ? DAILY_SUNNAH_CATEGORIES[selectedCategoryIdx] : null;
  const prevCategory =
    selectedCategoryIdx > 0 ? DAILY_SUNNAH_CATEGORIES[selectedCategoryIdx - 1] : null;
  const nextCategory =
    selectedCategoryIdx !== -1 && selectedCategoryIdx < DAILY_SUNNAH_CATEGORIES.length - 1
      ? DAILY_SUNNAH_CATEGORIES[selectedCategoryIdx + 1]
      : null;

  const resumeCategory = useMemo(
    () =>
      DAILY_SUNNAH_CATEGORIES.find((c) => c.id === lastVisitedCatId) || DAILY_SUNNAH_CATEGORIES[0],
    [lastVisitedCatId]
  );

  const completedChaptersCount = useMemo(
    () =>
      DAILY_SUNNAH_CATEGORIES.filter(
        (cat) => cat.items.length > 0 && cat.items.every((it) => checkedSet.has(it.id))
      ).length,
    [checkedSet]
  );

  const todayCompletionPct = Math.min(
    100,
    Math.round((checkedIds.length / Math.max(1, TOTAL_DAILY_SUNNAH_COUNT)) * 100)
  );

  const filteredCategories = useMemo(() => {
    return DAILY_SUNNAH_CATEGORIES.filter((cat) => {
      if (selectedDomain !== 'all' && cat.domain !== selectedDomain) return false;
      const done = cat.items.filter((i) => checkedSet.has(i.id)).length;
      const isFullyDone = cat.items.length > 0 && done === cat.items.length;
      if (chapterStatusFilter === 'done' && !isFullyDone) return false;
      if (chapterStatusFilter === 'remaining' && isFullyDone) return false;
      return true;
    });
  }, [selectedDomain, chapterStatusFilter, checkedSet]);

  const namajSubCategories = useMemo(
    () => DAILY_SUNNAH_CATEGORIES.filter((c) => PRAYER_POSTURE_IDS.includes(c.id)),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: Array<{ cat: DailySunnahCategory; item: DailySunnahItem }> = [];
    for (const cat of DAILY_SUNNAH_CATEGORIES) {
      const catMatch =
        cat.titleBn.toLowerCase().includes(q) ||
        cat.titleEn.toLowerCase().includes(q) ||
        cat.arabicTitle.includes(searchQuery.trim());
      for (const item of cat.items) {
        if (
          catMatch ||
          item.textBn.toLowerCase().includes(q) ||
          item.refBn.toLowerCase().includes(q) ||
          (item.translationBn && item.translationBn.toLowerCase().includes(q)) ||
          (item.fazeelatBn && item.fazeelatBn.toLowerCase().includes(q)) ||
          (item.arabicText && item.arabicText.includes(searchQuery.trim()))
        ) {
          hits.push({ cat, item });
        }
      }
    }
    return hits.slice(0, 90);
  }, [searchQuery]);

  const favoriteEntries = useMemo(() => {
    const list: Array<{ cat: DailySunnahCategory; item: DailySunnahItem }> = [];
    for (const cat of DAILY_SUNNAH_CATEGORIES) {
      for (const item of cat.items) {
        if (favoriteSet.has(item.id)) list.push({ cat, item });
      }
    }
    return list;
  }, [favoriteSet]);

  const practicedEntries = useMemo(() => {
    const list: Array<{ cat: DailySunnahCategory; item: DailySunnahItem }> = [];
    for (const cat of DAILY_SUNNAH_CATEGORIES) {
      for (const item of cat.items) {
        if (checkedSet.has(item.id)) list.push({ cat, item });
      }
    }
    return list;
  }, [checkedSet]);

  const stageCategories = useMemo(
    () => DAILY_SUNNAH_CATEGORIES.filter((c) => c.stage === activeStageFilter),
    [activeStageFilter]
  );

  const currentStageMeta = useMemo(
    () => DAILY_RHYTHM_STAGES.find((s) => s.id === getCurrentRhythmStage()) || DAILY_RHYTHM_STAGES[0],
    []
  );

  // Reusable Kitab-Styled Sunnah Entry Row
  const renderSunnahFolioRow = (
    cat: DailySunnahCategory,
    item: DailySunnahItem,
    displayNumber: number,
    showCatBreadcrumb = false
  ) => {
    const isChecked = checkedSet.has(item.id);
    const isFav = favoriteSet.has(item.id);
    const isCopied = copiedItemId === item.id;
    const isPlayingThis = Boolean(item.arabicText && playingArabicText === item.arabicText);
    const itemSource = `${cat.titleBn} — ${item.textBn.slice(0, 45)}`;

    return (
      <div
        key={item.id}
        data-highlight-section="daily_sunnah"
        data-highlight-source={itemSource}
        className={`px-4 sm:px-7 py-4 sm:py-5 transition-colors duration-150 ${
          isChecked
            ? isDay
              ? 'bg-emerald-50/50'
              : 'bg-emerald-950/25'
            : ''
        }`}
      >
        <div className="flex items-start gap-3.5">
          {/* Interactive Practice Check Numeral */}
          <button
            type="button"
            onClick={() => toggleChecked(item.id)}
            aria-label={isChecked ? 'আমল সম্পন্ন বাতিল করুন' : 'আমল সম্পন্ন হিসেবে চিহ্নিত করুন'}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border shrink-0 flex items-center justify-center font-mono text-xs font-extrabold tabular-nums transition cursor-pointer mt-0.5 ${
              isChecked
                ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                : isDay
                ? 'bg-[#faf5e6] border-[#dfd6be] text-emerald-800 hover:border-emerald-700'
                : 'bg-[#06181c] border-[#1a4b54] text-emerald-300 hover:border-emerald-400'
            }`}
          >
            {isChecked ? <Check className="w-4 h-4 stroke-[2.75]" /> : toBnDigits(displayNumber)}
          </button>

          <div className="flex-1 min-w-0 space-y-2">
            {showCatBreadcrumb && (
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setSelectedCategoryId(cat.id);
                }}
                className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
              >
                {cat.parentGroupBn ? `${cat.parentGroupBn} › ` : ''}
                {isBn ? cat.titleBn : cat.titleEn}
              </button>
            )}

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div
                className={`text-sm sm:text-[15.5px] font-semibold leading-relaxed select-text flex-1 min-w-[200px] ${
                  isChecked
                    ? isDay
                      ? 'text-emerald-950'
                      : 'text-emerald-100'
                    : isDay
                    ? 'text-slate-900'
                    : 'text-slate-100'
                }`}
              >
                <HighlightableText
                  text={item.textBn}
                  section="daily_sunnah"
                  themeMode={themeMode}
                  selectedLanguage={selectedLanguage}
                  soundEnabled={soundEnabled}
                />
              </div>
              {item.repetitionBn && (
                <span
                  className={`text-[11px] font-bold tabular-nums shrink-0 ${
                    isDay ? 'text-amber-800' : 'text-amber-300'
                  }`}
                >
                  {item.repetitionBn}
                </span>
              )}
            </div>

            {/* Arabic Dua / Zikr Surface + Voice Pronunciation + Bengali Meaning */}
            {item.arabicText && (
              <div
                className={`rounded-2xl border px-3.5 py-3 space-y-2 ${
                  isDay
                    ? 'bg-[#faf4e4]/70 border-[#e6dec6]'
                    : 'bg-[#0a262c] border-[#194752]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => speakArabic(item.arabicText!, e)}
                    title={isBn ? 'আরবি উচ্চারণ শুনুন' : 'Listen in Arabic'}
                    aria-label={isBn ? 'আরবি উচ্চারণ শুনুন' : 'Listen in Arabic'}
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition cursor-pointer mt-0.5 ${
                      isPlayingThis
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : isDay
                        ? 'bg-white border-[#dfd6be] text-emerald-800 hover:bg-emerald-50'
                        : 'bg-[#06181c] border-[#1f5561] text-emerald-300 hover:bg-[#113740]'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  <p
                    dir="rtl"
                    className={`font-arabic text-lg sm:text-xl leading-loose font-bold text-right flex-1 select-text ${
                      isDay ? 'text-emerald-950' : 'text-emerald-100'
                    }`}
                  >
                    {item.arabicText}
                  </p>
                </div>

                {item.translationBn && (
                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed pt-1.5 border-t border-dashed ${
                      isDay
                        ? 'border-[#e0d7be] text-slate-700'
                        : 'border-[#1a4a55] text-slate-200/90'
                    }`}
                  >
                    <span className="font-bold text-emerald-800 dark:text-emerald-300">
                      {isBn ? 'অর্থ: ' : 'Meaning: '}
                    </span>
                    {item.translationBn}
                  </p>
                )}
              </div>
            )}

            {/* Fazeelat / Virtue Note */}
            {item.fazeelatBn && (
              <p
                className={`text-xs leading-relaxed ${
                  isDay ? 'text-emerald-900/90' : 'text-emerald-200/90'
                }`}
              >
                <span className="font-extrabold text-emerald-700 dark:text-emerald-300">
                  {isBn ? 'ফযীলত: ' : 'Virtue: '}
                </span>
                {item.fazeelatBn}
              </p>
            )}

            {/* Scholarly Note */}
            {item.scholarlyNoteBn && (
              <p className={`text-xs italic leading-relaxed ${isDay ? 'text-slate-600' : 'text-slate-300/85'}`}>
                <span className="not-italic font-bold">
                  {isBn ? 'লক্ষ্যণীয়: ' : 'Note: '}
                </span>
                {item.scholarlyNoteBn}
              </p>
            )}

            {/* Quiet Reference & Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                {item.refBn ? (
                  <span
                    className={`font-semibold ${
                      isDay ? 'text-emerald-800/90' : 'text-emerald-300/90'
                    }`}
                  >
                    {isBn ? `হাদিস সূত্র: ${item.refBn}` : `Ref: ${item.refBn}`}
                  </span>
                ) : (
                  <span className={isDay ? 'text-slate-500' : 'text-slate-400'}>
                    {isBn ? 'মাসনুন সুন্নাহ ও আদব' : 'Prophetic Tradition'}
                  </span>
                )}
                {isChecked && (
                  <>
                    <span aria-hidden="true" className="opacity-40">
                      ·
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">
                      {isBn ? 'আজ আমল হয়েছে' : 'Practiced Today'}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => openItemShare(cat, item, 'share')}
                  onDownload={() => openItemShare(cat, item, 'download')}
                />
                <button
                  type="button"
                  onClick={(e) => toggleFavorite(item.id, e)}
                  className={`min-h-[38px] min-w-[38px] p-1.5 rounded-xl transition cursor-pointer flex items-center justify-center ${
                    isFav
                      ? 'text-rose-500 bg-rose-500/10'
                      : isDay
                      ? 'text-slate-400 hover:text-rose-500 hover:bg-slate-100'
                      : 'text-slate-400 hover:text-rose-400 hover:bg-white/5'
                  }`}
                  aria-label="Favorite Sunnah"
                  title={isBn ? 'পছন্দের তালিকায় রাখুন' : 'Favorite'}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={(e) => handleCopySunnah(cat, item, e)}
                  className={`min-h-[38px] min-w-[38px] p-1.5 rounded-xl transition cursor-pointer flex items-center justify-center ${
                    isDay
                      ? 'text-slate-500 hover:text-emerald-800 hover:bg-slate-100'
                      : 'text-emerald-300 hover:bg-white/5'
                  }`}
                  aria-label="Copy Sunnah"
                  title={isBn ? 'কপি করুন' : 'Copy'}
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Reusable Crisp Architectural Subpage Card (Matching Editorial Mockup UI)
  const renderSunnahSubpageCard = (
    cat: DailySunnahCategory,
    badgeLabel: string,
    indexNumber?: number
  ) => {
    const totalCount = cat.items.length;
    const doneCount = cat.items.filter((i) => checkedSet.has(i.id)).length;
    const remainingCount = Math.max(0, totalCount - doneCount);
    const pct = Math.round((doneCount / Math.max(1, totalCount)) * 100);
    const firstPreview = cat.introBn || cat.items[0]?.textBn || '';
    const isCompleted = totalCount > 0 && doneCount === totalCount;

    return (
      <button
        key={cat.id}
        type="button"
        onClick={() => {
          if (soundEnabled) soundHaptics.playTap();
          setSelectedCategoryId(cat.id);
        }}
        className={`w-full rounded-2xl border overflow-hidden flex flex-col justify-between text-left transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
          isDay
            ? 'bg-white border-[#e2e6df] hover:border-emerald-700/45 shadow-[0_2px_10px_-3px_rgba(6,78,59,0.08)] hover:shadow-[0_10px_24px_-6px_rgba(6,78,59,0.16)]'
            : 'bg-[#072126] border-[#17464f] hover:border-emerald-400/55 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.45)]'
        }`}
      >
        <div className="p-4 flex-1 flex flex-col w-full">
          {/* Card Header: Green Mosque Crest (Left) + Warm Gold Badge (Right) */}
          <div className="flex items-start justify-between gap-2">
            <SunnahDomeCrestIcon
              className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                isCompleted
                  ? 'text-emerald-600 dark:text-emerald-300'
                  : isDay
                  ? 'text-[#0a5c3d]'
                  : 'text-emerald-300'
              }`}
            />
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold tracking-tight tabular-nums shrink-0 ${
                isDay
                  ? 'bg-[#fef0b8] text-[#7c4d03]'
                  : 'bg-amber-900/45 text-amber-200 border border-amber-700/40'
              }`}
            >
              {badgeLabel}
            </span>
          </div>

          {/* Hero Percentage Metric */}
          <div className="mt-3">
            <div
              className={`text-[10px] font-bold tracking-tight ${
                isDay ? 'text-slate-400' : 'text-emerald-200/65'
              }`}
            >
              {isBn ? 'আজকের অগ্রগতি' : "Today's Progress"}
            </div>
            <div
              className={`text-[26px] sm:text-[28px] font-black tabular-nums leading-none mt-1 ${
                isDay ? 'text-[#0a5c3d]' : 'text-emerald-300'
              }`}
            >
              {isBn ? `${toBnDigits(pct)}%` : `${pct}%`}
            </div>
            <div
              className={`text-[10.5px] font-semibold mt-1.5 truncate ${
                isDay ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {isBn ? cat.timeContextBn : cat.timeContextEn}
            </div>
          </div>

          {/* Bold Title & Muted Preview */}
          <div className="mt-2.5 space-y-1 flex-1">
            <h3
              className={`text-[13.5px] sm:text-sm font-black leading-snug line-clamp-2 ${
                isDay ? 'text-slate-900' : 'text-white'
              }`}
            >
              {typeof indexNumber === 'number'
                ? isBn
                  ? `${toBnDigits(indexNumber)}. ${cat.titleBn}`
                  : `${indexNumber}. ${cat.titleEn}`
                : isBn
                ? cat.titleBn
                : cat.titleEn}
            </h3>
            {firstPreview && (
              <p
                className={`text-[11px] leading-relaxed line-clamp-2 ${
                  isDay ? 'text-slate-500' : 'text-slate-300/85'
                }`}
              >
                {firstPreview}
              </p>
            )}
          </div>

          {/* 3-Box Compact Stats Row */}
          <div className="grid grid-cols-3 gap-1.5 mt-3.5 w-full">
            <div
              className={`rounded-lg px-1 py-1.5 text-center border ${
                isDay
                  ? 'bg-[#f1f6f3] border-[#e1ebe4]'
                  : 'bg-[#0c2b31] border-[#17464f]'
              }`}
            >
              <div
                className={`text-[9.5px] font-semibold truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn ? 'মোট সুন্নাহ' : 'Total'}
              </div>
              <div
                className={`text-xs font-black tabular-nums mt-0.5 ${
                  isDay ? 'text-slate-800' : 'text-emerald-100'
                }`}
              >
                {isBn ? toBnDigits(totalCount) : totalCount}
              </div>
            </div>

            <div
              className={`rounded-lg px-1 py-1.5 text-center border ${
                isDay
                  ? 'bg-[#f1f6f3] border-[#e1ebe4]'
                  : 'bg-[#0c2b31] border-[#17464f]'
              }`}
            >
              <div
                className={`text-[9.5px] font-semibold truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn ? 'সম্পন্ন' : 'Done'}
              </div>
              <div
                className={`text-xs font-black tabular-nums mt-0.5 ${
                  isDay ? 'text-[#0a5c3d]' : 'text-emerald-300'
                }`}
              >
                {isBn ? toBnDigits(doneCount) : doneCount}
              </div>
            </div>

            <div
              className={`rounded-lg px-1 py-1.5 text-center border ${
                isDay
                  ? 'bg-[#f1f6f3] border-[#e1ebe4]'
                  : 'bg-[#0c2b31] border-[#17464f]'
              }`}
            >
              <div
                className={`text-[9.5px] font-semibold truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn ? 'বাকি' : 'Left'}
              </div>
              <div
                className={`text-xs font-black tabular-nums mt-0.5 ${
                  isDay ? 'text-slate-700' : 'text-amber-200'
                }`}
              >
                {isBn ? toBnDigits(remainingCount) : remainingCount}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Dark Forest-Emerald Bottom Footer Bar */}
        <div
          className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px] font-extrabold text-white transition-colors ${
            isCompleted
              ? 'bg-emerald-700 group-hover:bg-emerald-800'
              : 'bg-[#0a5c3d] group-hover:bg-[#07482f] dark:bg-[#0b5e43] dark:group-hover:bg-[#0f7655]'
          }`}
        >
          <span className="truncate">
            {isCompleted
              ? isBn
                ? 'অধ্যায় সম্পন্ন ✓'
                : 'Completed ✓'
              : isBn
              ? 'বিস্তারিত দেখুন'
              : 'Open Subpage'}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 opacity-95 group-hover:translate-x-0.5 transition-transform">
            <span>{isBn ? 'প্রবেশ' : 'Read'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </button>
    );
  };

  // Progress Ring SVG Math
  const ringRadius = 30;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - todayCompletionPct / 100);

  return (
    <div
      data-highlight-section="daily_sunnah"
      className="w-full space-y-5 pb-10 animate-in fade-in duration-200"
    >
      {/* =================================================================== */}
      {/* VIEW B: SELECTED CATEGORY — KITAB-STYLED SUNNAH PAGE                */}
      {/* =================================================================== */}
      {selectedCategory ? (
        <div className="w-full space-y-4">
          {/* Top Reader Bar */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                stepBackOr(() => setSelectedCategoryId(null));
              }}
              className={`min-h-[38px] px-3.5 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                isDay
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                  : 'bg-[#0a2329] hover:bg-[#0e3038] border-[#1a4c56] text-emerald-200'
              }`}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{isBn ? 'সকল সুন্নাহ অধ্যায়' : 'All Sunnah Topics'}</span>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => openCategoryShare(selectedCategory, 'share')}
                onDownload={() => openCategoryShare(selectedCategory, 'download')}
              />
              <button
                type="button"
                onClick={() => markCategoryAllChecked(selectedCategory)}
                className={`min-h-[38px] px-3.5 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory.items.every((i) => checkedSet.has(i.id))
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : isDay
                    ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800'
                    : 'bg-emerald-950/60 hover:bg-emerald-900/60 border-emerald-700/60 text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {selectedCategory.items.every((i) => checkedSet.has(i.id)) ? (
                    isBn ? (
                      'অধ্যায় সম্পন্ন ✓'
                    ) : (
                      'All Checked ✓'
                    )
                  ) : (
                    <>
                      <span className="sm:hidden">{isBn ? 'সব চিহ্নিত' : 'Mark All'}</span>
                      <span className="hidden sm:inline">
                        {isBn ? 'সবগুলো আমল চিহ্নিত করুন' : 'Mark All Practiced'}
                      </span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Physical Kitab Page Sheet */}
          <section
            className={`rounded-3xl border shadow-sm overflow-hidden ${
              isDay ? 'bg-[#fffdf7] border-[#dfd6be]' : 'bg-[#071f24] border-[#194650]'
            }`}
          >
            {/* Running Book Top Rule */}
            <div
              className={`px-4 sm:px-8 py-2.5 sm:py-3 border-b flex items-center justify-between gap-2 text-xs font-bold ${
                isDay
                  ? 'bg-[#faf4e4]/75 border-[#e6dec8] text-slate-700'
                  : 'bg-[#0b272d] border-[#184650] text-emerald-200'
              }`}
            >
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                <span className="font-extrabold text-emerald-800 dark:text-emerald-300 truncate">
                  {isBn ? 'দৈনন্দিন সুন্নাহ' : 'Daily Sunnah'}
                </span>
                {selectedCategory.pdfChapterNum && (
                  <>
                    <span aria-hidden="true" className="opacity-40 shrink-0">
                      ·
                    </span>
                    <span className="tabular-nums truncate">
                      {isBn
                        ? `১০০০+ সুনান অধ্যায় ${selectedCategory.pdfChapterNum}`
                        : `1000+ Sunnah Ch. ${selectedCategory.pdfChapterNum}`}
                    </span>
                  </>
                )}
                {selectedCategory.parentGroupBn && (
                  <>
                    <span aria-hidden="true" className="opacity-40 shrink-0">
                      ·
                    </span>
                    <span className="truncate">
                      {isBn ? selectedCategory.parentGroupBn : selectedCategory.parentGroupEn}
                    </span>
                  </>
                )}
              </div>

              <div className="tabular-nums font-extrabold text-emerald-800 dark:text-emerald-300 shrink-0 whitespace-nowrap">
                {isBn
                  ? `সম্পন্ন: ${toBnDigits(
                      selectedCategory.items.filter((i) => checkedSet.has(i.id)).length
                    )}/${toBnDigits(selectedCategory.items.length)}`
                  : `${
                      selectedCategory.items.filter((i) => checkedSet.has(i.id)).length
                    }/${selectedCategory.items.length} Done`}
              </div>
            </div>

            {/* Centered Chapter Masthead */}
            <div
              className={`px-5 sm:px-8 py-6 border-b text-center space-y-2.5 ${
                isDay ? 'border-[#ebe4d0]' : 'border-[#153f48]'
              }`}
            >
              <div className="flex items-center justify-center">
                <SunnahDomeCrestIcon
                  className={`w-9 h-9 ${isDay ? 'text-[#0a5c3d]' : 'text-emerald-300'}`}
                />
              </div>
              <div
                dir="rtl"
                className="font-arabic text-2xl sm:text-3xl font-bold text-emerald-800 dark:text-emerald-300"
              >
                {selectedCategory.arabicTitle}
              </div>
              <h2
                className={`text-xl sm:text-2xl font-black tracking-tight ${
                  isDay ? 'text-slate-900' : 'text-white'
                }`}
              >
                {isBn ? selectedCategory.titleBn : selectedCategory.titleEn}
              </h2>
              <div
                className={`text-xs font-semibold tabular-nums ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                <span>
                  {isBn ? selectedCategory.timeContextBn : selectedCategory.timeContextEn}
                </span>
                <span aria-hidden="true"> · </span>
                <span>
                  {isBn
                    ? `মোট ${toBnDigits(selectedCategory.items.length)}টি সুন্নাহ`
                    : `${selectedCategory.items.length} Sunnahs`}
                </span>
              </div>

              {/* Harmonized Subpage Progress Summary Strip */}
              {(() => {
                const subDone = selectedCategory.items.filter((i) => checkedSet.has(i.id)).length;
                const subTotal = selectedCategory.items.length;
                const subLeft = Math.max(0, subTotal - subDone);
                const subPct = Math.round((subDone / Math.max(1, subTotal)) * 100);
                return (
                  <div className="max-w-md mx-auto pt-1.5 grid grid-cols-4 gap-2">
                    <div
                      className={`rounded-xl px-2 py-2 border text-center ${
                        isDay
                          ? 'bg-[#f1f6f3] border-[#dce7e0]'
                          : 'bg-[#0b272d] border-[#194650]'
                      }`}
                    >
                      <div className="text-[10px] font-semibold opacity-70">
                        {isBn ? 'অগ্রগতি' : 'Progress'}
                      </div>
                      <div className="text-sm font-black tabular-nums text-[#0a5c3d] dark:text-emerald-300">
                        {isBn ? `${toBnDigits(subPct)}%` : `${subPct}%`}
                      </div>
                    </div>
                    <div
                      className={`rounded-xl px-2 py-2 border text-center ${
                        isDay
                          ? 'bg-[#f1f6f3] border-[#dce7e0]'
                          : 'bg-[#0b272d] border-[#194650]'
                      }`}
                    >
                      <div className="text-[10px] font-semibold opacity-70">
                        {isBn ? 'মোট' : 'Total'}
                      </div>
                      <div className="text-sm font-black tabular-nums">
                        {isBn ? toBnDigits(subTotal) : subTotal}
                      </div>
                    </div>
                    <div
                      className={`rounded-xl px-2 py-2 border text-center ${
                        isDay
                          ? 'bg-[#f1f6f3] border-[#dce7e0]'
                          : 'bg-[#0b272d] border-[#194650]'
                      }`}
                    >
                      <div className="text-[10px] font-semibold opacity-70">
                        {isBn ? 'সম্পন্ন' : 'Done'}
                      </div>
                      <div className="text-sm font-black tabular-nums text-[#0a5c3d] dark:text-emerald-300">
                        {isBn ? toBnDigits(subDone) : subDone}
                      </div>
                    </div>
                    <div
                      className={`rounded-xl px-2 py-2 border text-center ${
                        isDay
                          ? 'bg-[#f1f6f3] border-[#dce7e0]'
                          : 'bg-[#0b272d] border-[#194650]'
                      }`}
                    >
                      <div className="text-[10px] font-semibold opacity-70">
                        {isBn ? 'বাকি' : 'Left'}
                      </div>
                      <div className="text-sm font-black tabular-nums text-amber-700 dark:text-amber-300">
                        {isBn ? toBnDigits(subLeft) : subLeft}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {selectedCategory.introBn && (
                <p
                  className={`max-w-3xl mx-auto text-xs sm:text-sm leading-relaxed pt-1 ${
                    isDay ? 'text-slate-700' : 'text-slate-300'
                  }`}
                >
                  {selectedCategory.introBn}
                </p>
              )}

              {selectedCategory.benefitsBn && selectedCategory.benefitsBn.length > 0 && (
                <div
                  className={`max-w-3xl mx-auto mt-3 rounded-2xl border p-3.5 text-left space-y-1.5 ${
                    isDay
                      ? 'bg-[#faf4e4]/70 border-[#e2d8bd] text-slate-800'
                      : 'bg-[#0b272d] border-[#1a4b54] text-emerald-100'
                  }`}
                >
                  <div className="text-xs font-black text-emerald-800 dark:text-emerald-300">
                    {isBn ? 'এই সুন্নাহগুলোর বিশেষ ফযীলত ও উপকারিতা' : 'Key Virtues & Benefits'}
                  </div>
                  <ul className="space-y-1 text-xs leading-relaxed">
                    {selectedCategory.benefitsBn.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="font-mono text-emerald-700 dark:text-emerald-300 font-bold">
                          {toBnDigits(bi + 1)}.
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedCategory.scholarlyNoteBn && (
                <div
                  className={`max-w-3xl mx-auto rounded-2xl border px-4 py-2.5 text-xs text-left leading-relaxed ${
                    isDay
                      ? 'bg-white border-[#e6dec8] text-slate-700'
                      : 'bg-[#092127] border-[#194650] text-slate-300'
                  }`}
                >
                  <span className="font-extrabold text-emerald-800 dark:text-emerald-300">
                    {isBn ? 'বিশেষ নোট: ' : 'Scholarly Note: '}
                  </span>
                  {selectedCategory.scholarlyNoteBn}
                </div>
              )}
            </div>

            {/* Numbered Sunnah Entries Inside the Page */}
            <div
              className={`divide-y divide-dashed ${
                isDay ? 'divide-[#e6dec8]' : 'divide-[#153f48]'
              }`}
            >
              {selectedCategory.items.map((item, idx) =>
                renderSunnahFolioRow(selectedCategory, item, idx + 1, false)
              )}
            </div>

            {/* Page Footer Rule */}
            <div
              className={`px-6 py-3 border-t text-center text-[11px] font-semibold ${
                isDay
                  ? 'bg-[#faf4e4]/60 border-[#e6dec8] text-slate-600'
                  : 'bg-[#0b272d] border-[#184650] text-emerald-200/80'
              }`}
            >
              {isBn
                ? 'সংখ্যায় ক্লিক করলে আজকের আমল হিসেবে চিহ্নিত হবে · আরবি বক্সের স্পিকার বাটনে উচ্চারণ শুনুন'
                : 'Tap any number to mark it practiced today · Tap speaker icon to hear Arabic'}
            </div>
          </section>

          {/* Previous / Next Category Page Turners */}
          {(prevCategory || nextCategory) && (
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                disabled={!prevCategory}
                onClick={() => {
                  if (prevCategory) {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedCategoryId(prevCategory.id);
                  }
                }}
                className={`min-h-[54px] p-3.5 rounded-2xl border text-left transition flex items-center gap-2 disabled:opacity-35 cursor-pointer ${
                  isDay
                    ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                    : 'bg-[#0a2329] hover:bg-[#10323a] border-[#16444e] text-white'
                }`}
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold opacity-70">
                    {isBn ? 'পূর্ববর্তী অধ্যায়' : 'Previous Topic'}
                  </div>
                  <div className="text-xs font-extrabold truncate">
                    {prevCategory ? (isBn ? prevCategory.titleBn : prevCategory.titleEn) : '—'}
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={!nextCategory}
                onClick={() => {
                  if (nextCategory) {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedCategoryId(nextCategory.id);
                  }
                }}
                className={`min-h-[54px] p-3.5 rounded-2xl border text-right transition flex items-center justify-end gap-2 disabled:opacity-35 cursor-pointer ${
                  isDay
                    ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                    : 'bg-[#0a2329] hover:bg-[#10323a] border-[#16444e] text-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold opacity-70">
                    {isBn ? 'পরবর্তী অধ্যায়' : 'Next Topic'}
                  </div>
                  <div className="text-xs font-extrabold truncate">
                    {nextCategory ? (isBn ? nextCategory.titleBn : nextCategory.titleEn) : '—'}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* ================================================================= */
        /* VIEW A: ILLUMINATED DAILY SUNNAH DASHBOARD & ALL 52 CHAPTERS      */
        /* ================================================================= */
        <>
          {/* Compact Top Navigation & Utility Bar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {onBackToHub && (
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    onBackToHub();
                  }}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer shrink-0 whitespace-nowrap ${
                    isDay
                      ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      : 'bg-[#0a2329] hover:bg-[#10323a] border-[#1a4c56] text-emerald-200'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>{isBn ? 'আরও' : 'More'}</span>
                </button>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`text-sm sm:text-base font-black tracking-tight truncate ${
                      isDay ? 'text-[#006A4E]' : 'text-white'
                    }`}
                  >
                    {isBn ? 'দৈনন্দিন সুন্নাহ' : 'Daily Sunnah'}
                  </span>
                  <span className="text-xs opacity-40 hidden sm:inline">·</span>
                  <span
                    dir="rtl"
                    className={`text-xs sm:text-sm font-arabic font-bold hidden sm:inline shrink-0 ${
                      isDay ? 'text-emerald-800/80' : 'text-emerald-300/80'
                    }`}
                  >
                    أكثر من ألف سنة في اليوم والليلة
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => openSunnahFullShare('share')}
                onDownload={() => openSunnahFullShare('download')}
              />

              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setIsSearchOpen((prev) => {
                    if (prev) setSearchQuery('');
                    return !prev;
                  });
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                  isSearchOpen || searchQuery.trim().length > 0
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : isDay
                    ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-800'
                    : 'bg-[#0a2329] border-[#1a4c56] text-emerald-200 hover:border-emerald-400'
                }`}
                aria-label={isBn ? 'সুন্নাহ খুঁজুন' : 'Search Sunnahs'}
              >
                {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
                <span className="hidden sm:inline">{isBn ? 'খুঁজুন' : 'Search'}</span>
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {(isSearchOpen || searchQuery.trim().length > 0) && (
            <div className="relative animate-in fade-in duration-150">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                autoFocus={isSearchOpen}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isBn
                    ? 'যেকোনো সুন্নাহ, দোয়া, অধ্যায় বা হাদিস সূত্র (যেমন: বুখারী, মিসওয়াক, সুতরাহ, সকাল-সন্ধ্যা) লিখে খুঁজুন...'
                    : 'Search across all 52 chapters, Arabic duas or Hadith references...'
                }
                className={`w-full min-h-[44px] rounded-2xl pl-10 pr-10 py-2.5 border text-xs sm:text-sm focus:outline-none ${
                  isDay
                    ? 'bg-white border-[#dfd6be] text-slate-900 focus:border-emerald-700'
                    : 'bg-[#071f24] border-[#194650] text-white focus:border-emerald-400'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* HERO EXHIBITION DASHBOARD + LIVE PROGRESS RING                    */}
          {/* ================================================================= */}
          {searchQuery.trim().length === 0 && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] items-stretch gap-3.5">
                {/* Left: Illuminated Editorial Hero Card */}
                <section
                  className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                    isDay
                      ? 'bg-[#fffdf7] border-[#dfd6be]'
                      : 'bg-[#071f24] border-[#194650]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div
                      className={`text-xs font-bold tabular-nums ${
                        isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn
                        ? `প্রতি দিবা ও রাত্রিতে ১০০০+ সুনান · শাইখ খালিদ আল হুসাইনান · ${toBnDigits(
                            DAILY_SUNNAH_CATEGORIES.length
                          )} অধ্যায় · ${toBnDigits(TOTAL_DAILY_SUNNAH_COUNT)} প্রামাণিক আমল`
                        : `1000+ Daily Sunnahs · ${DAILY_SUNNAH_CATEGORIES.length} Chapters · ${TOTAL_DAILY_SUNNAH_COUNT} Authentic Practices`}
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h1
                        className={`text-xl sm:text-2xl lg:text-[26px] font-black tracking-tight leading-snug text-balance ${
                          isDay ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {isBn
                          ? 'প্রিয় নবী ﷺ-এর পবিত্র সুন্নাহয় ভোর থেকে ঘুম পর্যন্ত পূর্ণাঙ্গ দিন-রাত'
                          : "Living the Prophet's (ﷺ) Sunnah From Dawn Until Sleep"}
                      </h1>
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {isBn
                        ? `“বলুন, যদি তোমরা আল্লাহকে ভালবাস তবে আমাকে অনুসরণ কর, আল্লাহ তোমাদেরকে ভালবাসবেন...” (${DAILY_SUNNAH_BOOK_META.openingVerseRefBn}) — সহীহ বুখারী, মুসলিম ও সুনান গ্রন্থসমূহের সরাসরি রেফারেন্সসহ সংকলিত।`
                        : '"Say, if you love Allah, then follow me, Allah will love you..." (Quran 3:31) — Complete authenticated Sunnah archive.'}
                    </p>
                  </div>

                  {/* Balanced Action Bar */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {resumeCategory && (
                      <button
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setSelectedCategoryId(resumeCategory.id);
                        }}
                        className="min-h-[40px] px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#005840] text-white text-xs font-extrabold flex items-center gap-2 transition cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span className="truncate max-w-[200px]">
                          {isBn
                            ? `পাঠ করুন: ${resumeCategory.titleBn}`
                            : `Read: ${resumeCategory.titleEn}`}
                        </span>
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setShowBookGuide((prev) => !prev);
                      }}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                        showBookGuide
                          ? 'bg-emerald-700 border-emerald-700 text-white'
                          : isDay
                          ? 'bg-[#faf4e4] hover:bg-[#f2ebd4] border-[#dfd6be] text-emerald-900'
                          : 'bg-[#0b272d] hover:bg-[#10363f] border-[#1a4c56] text-emerald-200'
                      }`}
                    >
                      <BookMarked className="w-4 h-4 shrink-0" />
                      <span>
                        {isBn ? 'গ্রন্থের ভূমিকা ও ৪ ফযীলত' : 'Book Intro & 4 Benefits'}
                      </span>
                      {showBookGuide ? (
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setActiveTab('rhythm');
                      }}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                        isDay
                          ? 'bg-white hover:bg-slate-50 border-[#dfd6be] text-slate-800'
                          : 'bg-[#06181c] hover:bg-[#0d2d34] border-[#184650] text-slate-200'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{isBn ? currentStageMeta.timeWindowBn : currentStageMeta.timeWindowEn}</span>
                    </button>
                  </div>
                </section>

                {/* Right: Live Practice Sanctuary & SVG Progress Gauge */}
                <section
                  className="rounded-3xl border border-[#195346] bg-gradient-to-br from-[#062921] via-[#041e18] to-[#08342a] text-white p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="text-[11px] font-bold text-amber-300 tracking-wide">
                        {isBn ? 'আজকের সুন্নাহ অনুশীলন' : "Today's Sunnah Practice"}
                      </div>
                      <div className="text-lg sm:text-xl font-black leading-snug tabular-nums">
                        {isBn
                          ? `${toBnDigits(TOTAL_DAILY_SUNNAH_COUNT)} সুন্নাহর মধ্যে ${toBnDigits(
                              checkedIds.length
                            )}টি সম্পন্ন`
                          : `${checkedIds.length} of ${TOTAL_DAILY_SUNNAH_COUNT} Practiced`}
                      </div>
                      <p className="text-xs text-emerald-100/80 tabular-nums">
                        {isBn
                          ? `সম্পূর্ণ অধ্যায়: ${toBnDigits(completedChaptersCount)}/${toBnDigits(
                              DAILY_SUNNAH_CATEGORIES.length
                            )} · প্রিয় তালিকা: ${toBnDigits(favoriteIds.length)}টি`
                          : `Chapters done: ${completedChaptersCount}/${DAILY_SUNNAH_CATEGORIES.length} · Saved: ${favoriteIds.length}`}
                      </p>
                    </div>

                    {/* Circular SVG Progress Gauge */}
                    <div className="relative w-[74px] h-[74px] shrink-0 flex items-center justify-center">
                      <svg className="w-[74px] h-[74px] -rotate-90" viewBox="0 0 74 74">
                        <circle
                          cx="37"
                          cy="37"
                          r={ringRadius}
                          fill="none"
                          stroke="rgba(255,255,255,0.14)"
                          strokeWidth="5.5"
                        />
                        <circle
                          cx="37"
                          cy="37"
                          r={ringRadius}
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="5.5"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                          className="transition-all duration-300"
                        />
                      </svg>
                      <span className="absolute text-sm font-black tabular-nums text-amber-200">
                        {isBn ? `${toBnDigits(todayCompletionPct)}%` : `${todayCompletionPct}%`}
                      </span>
                    </div>
                  </div>

                  {/* Quick Jump to Today's Morning-Evening & Saved */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedCategoryId('pdf_25');
                      }}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                    >
                      <Sunrise className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="truncate">{isBn ? 'সকাল-সন্ধ্যা ২১ যিকির' : 'Morning-Evening 21'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setActiveTab('saved');
                      }}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                      <span className="truncate">
                        {isBn
                          ? `আজকের আমল (${toBnDigits(checkedIds.length)})`
                          : `Tracker (${checkedIds.length})`}
                      </span>
                    </button>
                  </div>
                </section>
              </div>

              {/* 4-Column Crisp KPI & Formula Summary Strip */}
              <div
                className={`rounded-2xl border grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x ${
                  isDay
                    ? 'bg-[#fffdf7] border-[#dfd6be] divide-[#e8e0c9]'
                    : 'bg-[#071f24] border-[#194650] divide-[#153f48]'
                }`}
              >
                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                    {isBn ? 'পূর্ণাঙ্গ সুন্নাহ অধ্যায়' : 'Total Chapters'}
                  </span>
                  <span className={`text-base font-black tabular-nums ${isDay ? 'text-[#006A4E]' : 'text-emerald-300'}`}>
                    {isBn ? `${toBnDigits(DAILY_SUNNAH_CATEGORIES.length)}টি` : DAILY_SUNNAH_CATEGORIES.length}
                  </span>
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                    {isBn ? 'প্রামাণিক সুন্নাহ ও দোয়া' : 'Authentic Entries'}
                  </span>
                  <span className={`text-base font-black tabular-nums ${isDay ? 'text-[#006A4E]' : 'text-emerald-300'}`}>
                    {isBn ? `${toBnDigits(TOTAL_DAILY_SUNNAH_COUNT)}+` : `${TOTAL_DAILY_SUNNAH_COUNT}+`}
                  </span>
                </div>

                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                    {isBn ? 'দিবা-রাত্রির লক্ষ্য (হুসাইনান)' : 'Daily Target'}
                  </span>
                  <span className={`text-base font-black tabular-nums ${isDay ? 'text-[#006A4E]' : 'text-emerald-300'}`}>
                    {isBn ? '১,০০০+ সুনান' : '1,000+'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedCategoryId('pdf_34');
                  }}
                  className={`px-4 py-3 flex items-center justify-between gap-2 text-left transition cursor-pointer ${
                    isDay ? 'hover:bg-emerald-50/50' : 'hover:bg-white/5'
                  }`}
                >
                  <span className={`text-xs font-bold ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                    {isBn ? 'মাসিক কুরআন খতম' : 'Monthly Quran'}
                  </span>
                  <span className={`text-sm font-black tabular-nums ${isDay ? 'text-[#006A4E]' : 'text-amber-300'}`}>
                    {isBn ? '১০ মিনিট / সালাত ›' : '10m / Salah ›'}
                  </span>
                </button>
              </div>

              {/* Expandable Scholarly Book Intro (Ch 01 + Ch 34 + Ch 36) */}
              {showBookGuide && (
                <section
                  className={`rounded-3xl border p-5 sm:p-6 space-y-5 animate-in fade-in duration-150 ${
                    isDay
                      ? 'bg-[#fffdf7] border-[#dfd6be]'
                      : 'bg-[#071f24] border-[#194650]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4 border-dashed border-emerald-700/25">
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        {isBn ? '০১. লেখকের কথা ও গ্রন্থ পরিচিতি' : 'Author Foreword & Benefits'}
                      </div>
                      <h2 className={`text-lg sm:text-xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                        {DAILY_SUNNAH_BOOK_META.titleBn}
                      </h2>
                      <p className={`text-xs ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                        সংকলন: {DAILY_SUNNAH_BOOK_META.authorBn} · {DAILY_SUNNAH_BOOK_META.publisherBn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBookGuide(false)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                        isDay
                          ? 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                          : 'bg-[#0b272d] border-[#1a4c56] text-slate-300 hover:text-white'
                      }`}
                    >
                      {isBn ? 'বন্ধ করুন' : 'Close'}
                    </button>
                  </div>

                  {/* Opening Verse & Hasan Al-Basri Quote */}
                  <div
                    className={`rounded-2xl border p-4 space-y-2 ${
                      isDay
                        ? 'bg-[#faf4e4]/65 border-[#e2d8be]'
                        : 'bg-[#0b272d] border-[#184650]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={(e) => speakArabic(DAILY_SUNNAH_BOOK_META.openingVerseAr, e)}
                        className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer ${
                          isDay
                            ? 'bg-white border-[#dfd6be] text-emerald-800'
                            : 'bg-[#06181c] border-[#1b4e59] text-emerald-300'
                        }`}
                        aria-label="Play Verse"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <p dir="rtl" className="font-arabic text-lg sm:text-xl font-bold text-right leading-loose text-emerald-900 dark:text-emerald-200">
                        {DAILY_SUNNAH_BOOK_META.openingVerseAr}
                      </p>
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDay ? 'text-slate-800' : 'text-slate-200'}`}>
                      {DAILY_SUNNAH_BOOK_META.openingVerseBn}{' '}
                      <span className="font-bold text-emerald-800 dark:text-emerald-300">
                        ({DAILY_SUNNAH_BOOK_META.openingVerseRefBn})
                      </span>
                    </p>
                    <p className={`text-xs leading-relaxed pt-1 ${isDay ? 'text-slate-700' : 'text-slate-300'}`}>
                      {DAILY_SUNNAH_BOOK_META.hasanBasriQuoteBn}
                    </p>
                    <p className={`text-xs leading-relaxed ${isDay ? 'text-slate-600' : 'text-slate-400'}`}>
                      {DAILY_SUNNAH_BOOK_META.akhirahVerseBn} ({DAILY_SUNNAH_BOOK_META.akhirahVerseRefBn})
                    </p>
                  </div>

                  {/* Two Columns: 4 Benefits of Sunnah + Monthly Quran Formula */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div
                      className={`rounded-2xl border p-4 space-y-2.5 ${
                        isDay ? 'bg-white border-[#e6dec8]' : 'bg-[#092228] border-[#17434d]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-800 dark:text-emerald-300">
                        <Award className="w-4 h-4 shrink-0" />
                        <span>{DAILY_SUNNAH_BOOK_META.sunnahBenefitsTitleBn}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed">
                        {DAILY_SUNNAH_BOOK_META.sunnahBenefitsBn.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                              {toBnDigits(i + 1)}.
                            </span>
                            <span className={isDay ? 'text-slate-700' : 'text-slate-200'}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`rounded-2xl border p-4 space-y-2.5 ${
                        isDay ? 'bg-white border-[#e6dec8]' : 'bg-[#092228] border-[#17434d]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-black text-emerald-800 dark:text-emerald-300">
                          {DAILY_SUNNAH_BOOK_META.monthlyQuranFormulaBn.formulaTitleBn}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          {DAILY_SUNNAH_BOOK_META.monthlyQuranFormulaBn.refBn}
                        </span>
                      </div>
                      <p className={`text-xs font-semibold ${isDay ? 'text-slate-800' : 'text-slate-200'}`}>
                        {DAILY_SUNNAH_BOOK_META.monthlyQuranFormulaBn.hadithBn}
                      </p>
                      <ul className="space-y-1 text-xs leading-relaxed">
                        {DAILY_SUNNAH_BOOK_META.monthlyQuranFormulaBn.stepsBn.map((st, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                              {toBnDigits(i + 1)}.
                            </span>
                            <span className={isDay ? 'text-slate-600' : 'text-slate-300'}>{st}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Closing Dua (Ch 36) */}
                  <p className={`text-xs leading-relaxed pt-1 border-t border-dashed border-emerald-700/20 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                    <span className="font-bold text-emerald-800 dark:text-emerald-300">
                      {DAILY_SUNNAH_BOOK_META.closingMessageTitleBn}:{' '}
                    </span>
                    {DAILY_SUNNAH_BOOK_META.closingMessageBn}
                  </p>
                </section>
              )}
            </div>
          )}

          {/* Search Results View (Overrides tabs while searching) */}
          {searchQuery.trim().length > 0 ? (
            <section
              className={`rounded-3xl border shadow-sm overflow-hidden ${
                isDay ? 'bg-[#fffdf7] border-[#dfd6be]' : 'bg-[#071f24] border-[#194650]'
              }`}
            >
              <div
                className={`px-5 sm:px-7 py-3.5 border-b flex items-center justify-between gap-2 ${
                  isDay ? 'bg-[#faf4e4]/75 border-[#e6dec8]' : 'bg-[#0b272d] border-[#184650]'
                }`}
              >
                <h2 className="text-sm font-black tabular-nums">
                  {isBn
                    ? `খুঁজে পাওয়া সুন্নাহ (${toBnDigits(searchResults.length)}টি)`
                    : `Matching Sunnahs (${searchResults.length})`}
                </h2>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-300 underline cursor-pointer"
                >
                  {isBn ? 'ফিরে যান' : 'Clear'}
                </button>
              </div>
              {searchResults.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  {isBn
                    ? 'আপনার অনুসন্ধানের সাথে মিলে এমন কোনো সুন্নাহ পাওয়া যায়নি।'
                    : 'No matching Sunnahs found.'}
                </div>
              ) : (
                <div
                  className={`divide-y divide-dashed ${
                    isDay ? 'divide-[#e6dec8]' : 'divide-[#153f48]'
                  }`}
                >
                  {searchResults.map(({ cat, item }, idx) =>
                    renderSunnahFolioRow(cat, item, idx + 1, true)
                  )}
                </div>
              )}
            </section>
          ) : (
            <>
              {/* Slim Spotlight Strip — Time-Aware Sunnah of the Moment */}
              {currentSpotlight && (
                <section
                  className={`rounded-3xl border p-4 sm:p-5 transition-colors space-y-3 ${
                    isDay ? 'bg-[#fffdf7] border-[#dfd6be]' : 'bg-[#071f24] border-[#194650]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-dashed border-emerald-700/20">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>
                        {isBn
                          ? `এই মুহূর্তের আমল · ${currentSpotlight.cat.titleBn}`
                          : `Sunnah for Now · ${currentSpotlight.cat.titleEn}`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSpotlightIdx((i) => (i + 1) % Math.max(1, spotlightPool.length));
                      }}
                      className={`min-h-[34px] px-3 py-1 rounded-xl border text-[11px] font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                        isDay
                          ? 'bg-white hover:bg-emerald-50 border-[#e2d8be] text-emerald-800'
                          : 'bg-[#0b272d] hover:bg-[#113740] border-[#1b4e59] text-emerald-300'
                      }`}
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>{isBn ? 'অন্য সুন্নাহ' : 'Next Sunnah'}</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p
                      className={`text-sm sm:text-base font-extrabold leading-relaxed ${
                        isDay ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {currentSpotlight.item.textBn}
                    </p>

                    {currentSpotlight.item.arabicText && (
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={(e) => speakArabic(currentSpotlight.item.arabicText!, e)}
                          className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer ${
                            isDay
                              ? 'bg-[#faf4e4] border-[#dfd6be] text-emerald-800'
                              : 'bg-[#0b272d] border-[#1b4e59] text-emerald-300'
                          }`}
                          aria-label={isBn ? 'আরবি শুনুন' : 'Listen'}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <p
                          dir="rtl"
                          className={`font-arabic text-lg font-bold text-right flex-1 leading-loose ${
                            isDay ? 'text-emerald-900' : 'text-emerald-200'
                          }`}
                        >
                          {currentSpotlight.item.arabicText}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span
                        className={`text-xs font-bold ${
                          isDay ? 'text-emerald-800' : 'text-emerald-300'
                        }`}
                      >
                        {currentSpotlight.item.refBn
                          ? isBn
                            ? `হাদিস সূত্র: ${currentSpotlight.item.refBn}`
                            : `Ref: ${currentSpotlight.item.refBn}`
                          : currentSpotlight.cat.arabicTitle}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleChecked(currentSpotlight.item.id)}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                            checkedSet.has(currentSpotlight.item.id)
                              ? 'bg-emerald-700 text-white shadow-xs'
                              : isDay
                              ? 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800'
                              : 'bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-700/60 text-emerald-200'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            {checkedSet.has(currentSpotlight.item.id)
                              ? isBn
                                ? 'আমল সম্পন্ন'
                                : 'Practiced'
                              : isBn
                              ? 'আমল করেছি'
                              : 'Mark Done'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setSelectedCategoryId(currentSpotlight.cat.id);
                          }}
                          className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1 transition cursor-pointer whitespace-nowrap shrink-0 ${
                            isDay
                              ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                              : 'bg-[#0b272d] hover:bg-[#113740] border-[#1b4e59] text-slate-200'
                          }`}
                        >
                          <span>{isBn ? 'অধ্যায় পড়ুন' : 'Open Chapter'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Unified Single-Line Mode, Domain & Status Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div
                  className={`p-1.5 rounded-2xl border flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-1 ${
                    isDay ? 'bg-white border-[#dfd6be]' : 'bg-[#082228] border-[#16444e]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setActiveTab('chapters');
                      setSelectedDomain('all');
                    }}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer tabular-nums ${
                      activeTab === 'chapters' && selectedDomain === 'all'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : isDay
                        ? 'text-slate-600 hover:bg-slate-100'
                        : 'text-emerald-200 hover:bg-white/5'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isBn
                        ? `সকল অধ্যায় (${toBnDigits(DAILY_SUNNAH_CATEGORIES.length)})`
                        : `All Chapters (${DAILY_SUNNAH_CATEGORIES.length})`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setActiveTab('rhythm');
                    }}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer ${
                      activeTab === 'rhythm'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : isDay
                        ? 'text-slate-600 hover:bg-slate-100'
                        : 'text-emerald-200 hover:bg-white/5'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 shrink-0" />
                    <span>{isBn ? 'দিন-রাতের প্রবাহ' : 'Daily Rhythm'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setActiveTab('saved');
                    }}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer tabular-nums ${
                      activeTab === 'saved'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : isDay
                        ? 'text-slate-600 hover:bg-slate-100'
                        : 'text-emerald-200 hover:bg-white/5'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>
                      {isBn
                        ? `আমল ও প্রিয় (${toBnDigits(checkedIds.length + favoriteIds.length)})`
                        : `Tracker & Saved (${checkedIds.length + favoriteIds.length})`}
                    </span>
                  </button>

                  <div
                    className={`w-px h-5 mx-0.5 shrink-0 ${
                      isDay ? 'bg-slate-200' : 'bg-[#16444e]'
                    }`}
                  />

                  {SUNNAH_DOMAINS.filter((dom) => dom.id !== 'all').map((dom) => {
                    const count = DAILY_SUNNAH_CATEGORIES.filter((c) => c.domain === dom.id).length;
                    const isDomainActive = activeTab === 'chapters' && selectedDomain === dom.id;
                    return (
                      <button
                        key={dom.id}
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setActiveTab('chapters');
                          setSelectedDomain(dom.id);
                        }}
                        className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer tabular-nums ${
                          isDomainActive
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : isDay
                            ? 'text-slate-700 hover:bg-slate-100'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {isBn
                          ? `${dom.labelBn} (${toBnDigits(count)})`
                          : `${dom.labelEn} (${count})`}
                      </button>
                    );
                  })}
                </div>

                {/* Chapter Completion Status Segmented Filter */}
                {activeTab === 'chapters' && (
                  <div
                    className={`p-1 rounded-2xl border flex items-center gap-1 shrink-0 ${
                      isDay ? 'bg-white border-[#dfd6be]' : 'bg-[#082228] border-[#16444e]'
                    }`}
                  >
                    {(
                      [
                        { id: 'all', bn: 'সব', en: 'All' },
                        { id: 'remaining', bn: 'বাকি', en: 'Remaining' },
                        { id: 'done', bn: 'সম্পন্ন', en: 'Done' },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setChapterStatusFilter(st.id);
                        }}
                        className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                          chapterStatusFilter === st.id
                            ? 'bg-emerald-700 text-white'
                            : isDay
                            ? 'text-slate-600 hover:bg-slate-100'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        {isBn ? st.bn : st.en}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* ============================================================= */}
              {/* TAB 1: ALL 52 CHAPTER FOLIOS BY LIFE DOMAIN                   */}
              {/* ============================================================= */}
              {activeTab === 'chapters' && (
                <div className="space-y-4">
                  {/* Special Prayer Posture Sequence Banner ("নামাজের ৫টি সুন্নাহ ধাপ") */}
                  {(selectedDomain === 'all' || selectedDomain === 'prayer') &&
                    chapterStatusFilter === 'all' && (
                      <section
                        className={`rounded-3xl border p-4 sm:p-5 space-y-3.5 ${
                          isDay
                            ? 'bg-[#f8f5ec] border-[#e7dfd0]'
                            : 'bg-[#051a1f] border-[#153f48]'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 px-0.5">
                          <div>
                            <h2
                              className={`text-sm sm:text-base font-black ${
                                isDay ? 'text-slate-900' : 'text-white'
                              }`}
                            >
                              {isBn
                                ? 'নামাজের ধারাবাহিক ৫টি সুন্নাহ ধাপ'
                                : '5 Sequential Sunnah Postures in Prayer'}
                            </h2>
                            <p className={`text-xs ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>
                              {isBn
                                ? 'দাঁড়ানো থেকে কেরাত, রুকু, সিজদা ও বৈঠক পর্যন্ত ৫১টি সহিহ সুন্নাহ'
                                : '51 Sunnahs from Standing to Sitting'}
                            </p>
                          </div>
                          <span
                            dir="rtl"
                            className="font-arabic text-base font-bold text-emerald-700 dark:text-emerald-300"
                          >
                            سنن الصلاة
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                          {namajSubCategories.map((sub, idx) =>
                            renderSunnahSubpageCard(
                              sub,
                              isBn ? `ধাপ ${toBnDigits(idx + 1)}` : `Step ${idx + 1}`
                            )
                          )}
                        </div>
                      </section>
                    )}

                  {/* Responsive Chapter Subpages Grid (Matching Editorial Card Layout) */}
                  {filteredCategories.length === 0 ? (
                    <div
                      className={`rounded-3xl border p-8 text-center text-xs ${
                        isDay
                          ? 'bg-[#fffdf7] border-[#dfd6be] text-slate-600'
                          : 'bg-[#071f24] border-[#194650] text-slate-300'
                      }`}
                    >
                      {isBn
                        ? 'এই ফিল্টারে কোনো অধ্যায় নেই। “সব” বা অন্য অধ্যায় নির্বাচন করুন।'
                        : 'No chapters match this filter.'}
                    </div>
                  ) : (
                    <div
                      className={`rounded-3xl border p-3 sm:p-4 ${
                        isDay
                          ? 'bg-[#f8f5ec] border-[#e7dfd0]'
                          : 'bg-[#051a1f] border-[#153f48]'
                      }`}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-3.5">
                        {filteredCategories.map((cat, idx) => {
                          const tag = cat.pdfChapterNum
                            ? isBn
                              ? `অধ্যায় ${cat.pdfChapterNum}`
                              : `Ch. ${cat.pdfChapterNum}`
                            : isBn
                            ? `অধ্যায় ${toBnDigits(idx + 1)}`
                            : `Ch. ${idx + 1}`;
                          return renderSunnahSubpageCard(cat, tag, idx + 1);
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 2: 6-STAGE DAILY RHYTHM FLOW ("দিন-রাতের সুন্নাহ প্রবাহ")     */}
              {/* ============================================================= */}
              {activeTab === 'rhythm' && (
                <div className="space-y-4">
                  {/* Interactive Stage Selector Cards */}
                  <div
                    className={`rounded-3xl border p-3 sm:p-4 ${
                      isDay
                        ? 'bg-[#f8f5ec] border-[#e7dfd0]'
                        : 'bg-[#051a1f] border-[#153f48]'
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
                      {DAILY_RHYTHM_STAGES.map((st, idx) => {
                        const cats = DAILY_SUNNAH_CATEGORIES.filter((c) => c.stage === st.id);
                        const totalInStage = cats.reduce((s, c) => s + c.items.length, 0);
                        const doneInStage = cats.reduce(
                          (s, c) => s + c.items.filter((i) => checkedSet.has(i.id)).length,
                          0
                        );
                        const stagePct = Math.round(
                          (doneInStage / Math.max(1, totalInStage)) * 100
                        );
                        const isActive = activeStageFilter === st.id;

                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => {
                              if (soundEnabled) soundHaptics.playTap();
                              setActiveStageFilter(st.id);
                            }}
                            className={`w-full rounded-2xl border overflow-hidden flex flex-col justify-between text-left transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 ${
                              isActive
                                ? isDay
                                  ? 'bg-white border-[#0a5c3d] ring-2 ring-[#0a5c3d]/25 shadow-md'
                                  : 'bg-[#092930] border-emerald-400 ring-2 ring-emerald-400/25 shadow-md'
                                : isDay
                                ? 'bg-white border-[#e2e6df] hover:border-emerald-700/45 shadow-2xs'
                                : 'bg-[#072126] border-[#17464f] hover:border-emerald-400/55'
                            }`}
                          >
                            <div className="p-4 flex-1 flex flex-col w-full">
                              <div className="flex items-start justify-between gap-2">
                                <div
                                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                    isActive
                                      ? 'bg-[#0a5c3d] text-white'
                                      : isDay
                                      ? 'bg-[#f1f6f3] text-[#0a5c3d]'
                                      : 'bg-[#0c2b31] text-emerald-300'
                                  }`}
                                >
                                  {getStageIcon(st.id)}
                                </div>
                                <span
                                  className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold tabular-nums shrink-0 ${
                                    isDay
                                      ? 'bg-[#fef0b8] text-[#7c4d03]'
                                      : 'bg-amber-900/45 text-amber-200 border border-amber-700/40'
                                  }`}
                                >
                                  {isBn ? `পর্ব ${toBnDigits(idx + 1)}` : `Stage ${idx + 1}`}
                                </span>
                              </div>

                              <div className="mt-3">
                                <div
                                  className={`text-[10px] font-bold ${
                                    isDay ? 'text-slate-400' : 'text-emerald-200/65'
                                  }`}
                                >
                                  {isBn ? st.timeWindowBn : st.timeWindowEn}
                                </div>
                                <div
                                  className={`text-[26px] font-black tabular-nums leading-none mt-1 ${
                                    isDay ? 'text-[#0a5c3d]' : 'text-emerald-300'
                                  }`}
                                >
                                  {isBn ? `${toBnDigits(stagePct)}%` : `${stagePct}%`}
                                </div>
                              </div>

                              <div className="mt-2.5 space-y-1 flex-1">
                                <h3
                                  className={`text-sm font-black leading-snug line-clamp-2 ${
                                    isDay ? 'text-slate-900' : 'text-white'
                                  }`}
                                >
                                  {isBn ? st.titleBn : st.titleEn}
                                </h3>
                                <p
                                  className={`text-[11px] leading-relaxed line-clamp-2 ${
                                    isDay ? 'text-slate-500' : 'text-slate-300/85'
                                  }`}
                                >
                                  {isBn ? st.descBn : st.descEn}
                                </p>
                              </div>

                              <div className="grid grid-cols-3 gap-1.5 mt-3.5 w-full">
                                <div
                                  className={`rounded-lg px-1 py-1.5 text-center border ${
                                    isDay
                                      ? 'bg-[#f1f6f3] border-[#e1ebe4]'
                                      : 'bg-[#0c2b31] border-[#17464f]'
                                  }`}
                                >
                                  <div className="text-[9.5px] font-semibold text-slate-500 dark:text-slate-400">
                                    {isBn ? 'অধ্যায়' : 'Topics'}
                                  </div>
                                  <div className="text-xs font-black tabular-nums mt-0.5 text-slate-800 dark:text-emerald-100">
                                    {isBn ? toBnDigits(cats.length) : cats.length}
                                  </div>
                                </div>

                                <div
                                  className={`rounded-lg px-1 py-1.5 text-center border ${
                                    isDay
                                      ? 'bg-[#f1f6f3] border-[#e1ebe4]'
                                      : 'bg-[#0c2b31] border-[#17464f]'
                                  }`}
                                >
                                  <div className="text-[9.5px] font-semibold text-slate-500 dark:text-slate-400">
                                    {isBn ? 'মোট' : 'Total'}
                                  </div>
                                  <div className="text-xs font-black tabular-nums mt-0.5 text-slate-800 dark:text-emerald-100">
                                    {isBn ? toBnDigits(totalInStage) : totalInStage}
                                  </div>
                                </div>

                                <div
                                  className={`rounded-lg px-1 py-1.5 text-center border ${
                                    isDay
                                      ? 'bg-[#f1f6f3] border-[#e1ebe4]'
                                      : 'bg-[#0c2b31] border-[#17464f]'
                                  }`}
                                >
                                  <div className="text-[9.5px] font-semibold text-slate-500 dark:text-slate-400">
                                    {isBn ? 'সম্পন্ন' : 'Done'}
                                  </div>
                                  <div className="text-xs font-black tabular-nums mt-0.5 text-[#0a5c3d] dark:text-emerald-300">
                                    {isBn ? toBnDigits(doneInStage) : doneInStage}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div
                              className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px] font-extrabold text-white transition-colors ${
                                isActive
                                  ? 'bg-[#07482f] dark:bg-emerald-700'
                                  : 'bg-[#0a5c3d] group-hover:bg-[#07482f] dark:bg-[#0b5e43] dark:group-hover:bg-[#0f7655]'
                              }`}
                            >
                              <span>
                                {isActive
                                  ? isBn
                                    ? 'নির্বাচিত প্রবাহ ✓'
                                    : 'Active Stage ✓'
                                  : isBn
                                  ? 'এই পর্ব দেখুন'
                                  : 'View Stage'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Stage Categories Inside Unified Kitab Sheets */}
                  <div className="space-y-4 pt-1">
                    {stageCategories.map((cat) => (
                      <section
                        key={cat.id}
                        className={`rounded-3xl border shadow-sm overflow-hidden ${
                          isDay
                            ? 'bg-[#fffdf7] border-[#dfd6be]'
                            : 'bg-[#071f24] border-[#194650]'
                        }`}
                      >
                        <div
                          className={`px-4 sm:px-7 py-3 sm:py-3.5 border-b flex items-center justify-between gap-2 ${
                            isDay
                              ? 'bg-[#faf4e4]/75 border-[#e6dec8]'
                              : 'bg-[#0b272d] border-[#184650]'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <h3
                              className={`text-sm sm:text-base font-black truncate ${
                                isDay ? 'text-slate-900' : 'text-white'
                              }`}
                            >
                              {cat.parentGroupBn ? `${cat.parentGroupBn} · ` : ''}
                              {isBn ? cat.titleBn : cat.titleEn}
                            </h3>
                            <span
                              dir="rtl"
                              className="font-arabic text-sm font-bold text-emerald-700 dark:text-emerald-300 hidden md:inline shrink-0"
                            >
                              {cat.arabicTitle}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              if (soundEnabled) soundHaptics.playTap();
                              setSelectedCategoryId(cat.id);
                            }}
                            className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 hover:underline flex items-center gap-0.5 cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <span className="hidden sm:inline">
                              {isBn ? 'পূর্ণ পৃষ্ঠায় পড়ুন' : 'Open Full Page'}
                            </span>
                            <span className="sm:hidden">{isBn ? 'পড়ুন' : 'Open'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div
                          className={`divide-y divide-dashed ${
                            isDay ? 'divide-[#e6dec8]' : 'divide-[#153f48]'
                          }`}
                        >
                          {cat.items.map((item, idx) =>
                            renderSunnahFolioRow(cat, item, idx + 1, false)
                          )}
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
              )}

              {/* ============================================================= */}
              {/* TAB 3: TODAY'S PRACTICED TRACKER & FAVORITE SUNNAHS           */}
              {/* ============================================================= */}
              {activeTab === 'saved' && (
                <div className="space-y-5">
                  {/* Today's Progress Summary */}
                  <section
                    className={`rounded-3xl border p-5 sm:p-6 space-y-3 ${
                      isDay ? 'bg-[#fffdf7] border-[#dfd6be]' : 'bg-[#071f24] border-[#194650]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h2
                          className={`text-base sm:text-lg font-black truncate ${
                            isDay ? 'text-slate-900' : 'text-white'
                          }`}
                        >
                          {isBn ? 'আজকের সুন্নাহ আমলের অগ্রগতি' : "Today's Sunnah Progress"}
                        </h2>
                        <p
                          className={`text-xs tabular-nums truncate ${
                            isDay ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {isBn
                            ? `মোট ${toBnDigits(TOTAL_DAILY_SUNNAH_COUNT)}টি সুন্নাহর মধ্যে আজ ${toBnDigits(
                                checkedIds.length
                              )}টি সম্পন্ন হয়েছে`
                            : `${checkedIds.length} of ${TOTAL_DAILY_SUNNAH_COUNT} Sunnahs practiced today`}
                        </p>
                      </div>

                      {checkedIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playReset();
                            setCheckedIds([]);
                          }}
                          className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                            isDay
                              ? 'bg-white hover:bg-rose-50 border-slate-200 text-rose-600'
                              : 'bg-[#0b272d] hover:bg-rose-950/40 border-[#1b4e59] text-rose-300'
                          }`}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{isBn ? 'আজকের হিসাব রিসেট' : 'Reset Today'}</span>
                        </button>
                      )}
                    </div>

                    <div
                      className={`h-2 w-full rounded-full overflow-hidden ${
                        isDay ? 'bg-[#ebe4d0]' : 'bg-[#0f343b]'
                      }`}
                    >
                      <div
                        className="h-full bg-emerald-700 dark:bg-emerald-400 transition-all duration-300"
                        style={{
                          width: `${todayCompletionPct}%`,
                        }}
                      />
                    </div>
                  </section>

                  {/* Favorites List */}
                  <section
                    className={`rounded-3xl border shadow-sm overflow-hidden ${
                      isDay ? 'bg-[#fffdf7] border-[#dfd6be]' : 'bg-[#071f24] border-[#194650]'
                    }`}
                  >
                    <div
                      className={`px-5 sm:px-7 py-3.5 border-b flex items-center justify-between ${
                        isDay
                          ? 'bg-[#faf4e4]/75 border-[#e6dec8]'
                          : 'bg-[#0b272d] border-[#184650]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                        <h3 className="text-sm font-black tabular-nums">
                          {isBn
                            ? `পছন্দের সুন্নাহ (${toBnDigits(favoriteEntries.length)})`
                            : `Favorite Sunnahs (${favoriteEntries.length})`}
                        </h3>
                      </div>
                    </div>
                    {favoriteEntries.length === 0 ? (
                      <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                        {isBn
                          ? 'যেকোনো সুন্নাহর পাশে ❤️ আইকনে চাপ দিলে এখানে স্থায়ীভাবে জমা থাকবে।'
                          : 'Tap the heart icon on any Sunnah to keep it here.'}
                      </div>
                    ) : (
                      <div
                        className={`divide-y divide-dashed ${
                          isDay ? 'divide-[#e6dec8]' : 'divide-[#153f48]'
                        }`}
                      >
                        {favoriteEntries.map(({ cat, item }, idx) =>
                          renderSunnahFolioRow(cat, item, idx + 1, true)
                        )}
                      </div>
                    )}
                  </section>

                  {/* Practiced Today List */}
                  {practicedEntries.length > 0 && (
                    <section
                      className={`rounded-3xl border shadow-sm overflow-hidden ${
                        isDay
                          ? 'bg-[#fffdf7] border-[#dfd6be]'
                          : 'bg-[#071f24] border-[#194650]'
                      }`}
                    >
                      <div
                        className={`px-5 sm:px-7 py-3.5 border-b flex items-center gap-2 ${
                          isDay
                            ? 'bg-[#faf4e4]/75 border-[#e6dec8]'
                            : 'bg-[#0b272d] border-[#184650]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
                        <h3 className="text-sm font-black tabular-nums">
                          {isBn
                            ? `আজ সম্পন্নকৃত সুন্নাহসমূহ (${toBnDigits(practicedEntries.length)})`
                            : `Practiced Today (${practicedEntries.length})`}
                        </h3>
                      </div>
                      <div
                        className={`divide-y divide-dashed ${
                          isDay ? 'divide-[#e6dec8]' : 'divide-[#153f48]'
                        }`}
                      >
                        {practicedEntries.map(({ cat, item }, idx) =>
                          renderSunnahFolioRow(cat, item, idx + 1, true)
                        )}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </>
          )}
        </>
      )}
      <ContentShareModal
        content={shareModalContent}
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareModalFocus}
      />
    </div>
  );
};
