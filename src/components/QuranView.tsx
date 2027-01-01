import React, { useState, useRef, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { copyToClipboard } from '../utils/clipboard';
import {
  ALL_114_SURAHS,
  SurahMeta,
} from '../utils/quran114List';
import {
  fetchSurah,
  getCachedSurah,
  QuranSurahDetail,
  QuranAyah,
  QuranWord,
  QURAN_RECITERS,
  fetchAyahTafsir,
  AVAILABLE_TAFSIRS,
  DEFAULT_TAFSIR_BY_LANG,
  getReciterAudioUrls,
} from '../utils/quranService';
import { ThemeMode, ZikrLanguage } from '../types';
import { soundHaptics } from '../utils/audioHaptics';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';
import { SwipeFloatingFeedback, QuickReaderSwitcherStrip } from './SwipeNavigationOverlay';
import {
  QURAN_UI,
  SURAH_MEANINGS,
} from '../utils/appTranslations';
import { SUPPORTED_LANGUAGES } from '../utils/constants';
import type {
  QuranTopicItem,
  TopicAyah,
  TopicSubSection,
} from '../data/quranTopicsData';
import { getSurahInsight } from '../utils/surahInsights';
import {
  CoreTajweedRuleKey,
  detectTajweedRule,
  detectWordBadges,
  TAJWEED_13_RULES,
  TAJWEED_LEGEND_ITEMS,
  TAJWEED_SIGN_LEGEND_ITEMS,
  getColoredPronunciationTokens,
  getTajweedSegmentsByWord,
  parseBengaliWordIntoPhoneticSyllables,
  PhoneticSyllable,
} from '../utils/tajweedColorHelper';
import { TajweedArabicText } from './TajweedArabicText';

const POPULAR_SURAHS = [1, 18, 36, 55, 56, 67, 78, 112, 113, 114];
import {
  Search,
  BookOpen,
  Volume2,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Share2,
  Check,
  RotateCcw,
  Sparkles,
  Sliders,
  X,
  VolumeX,
  RefreshCw,
  LayoutGrid,
  ChevronDown,
  ChevronUp,
  Book,
  Globe,
  Copy,
  ArrowLeft,
  Layers,
  Type,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Download,
  WifiOff,
} from 'lucide-react';

import { HIGHLIGHT_COLOR_STYLES } from '../utils/savedItems';
import { HighlightMarkerButton } from './HighlightMarkerButton';
import { HighlightableText, useSavedHighlightsStore } from './HighlightableText';
import { getFormattedTransliteration, normalizeArabicPronunciationBn } from '../utils/transliterationHelper';
import { lazyWithAutoRetry } from '../utils/viewPreloader';
import { MADANI_SURAH_PAGES } from '../utils/madaniPages';
const QuranAyahCardModal = lazyWithAutoRetry(() => import('./QuranAyahCardModal').then((m) => ({ default: m.QuranAyahCardModal })), 'QuranAyahCardModal');
const MushafArabicView = lazyWithAutoRetry(() => import('./MushafArabicView').then((m) => ({ default: m.MushafArabicView })), 'MushafArabicView');
import {
  getLocalizedSurahName,
  getBareSurahName,
  getLocalizedSurahMeaning,
  getLocalizedRevelationType,
  getLocalizedAyahsAndJuz,
} from '../utils/surahNamesMultiLang';
import {
  getLocalizedTopicCategory,
  getLocalizedTopicName,
  getLocalizedTopicDesc,
  getLocalizedSubHeading,
  getLocalizedTakeaway,
  getLocalizedHadithRef,
  getLocalizedHadithGrade,
  getLocalizedHadithChapter,
} from '../utils/quranTopicTranslations';
import { replaceAppRouteUrl, stepBackOr, useBackLayer } from '../utils/backNavigation';
import { getCurrentAppRoute, buildQuranPath } from '../utils/appRouter';
const QuranAtlasPanel = lazyWithAutoRetry(() => import('./QuranAtlasPanel').then((m) => ({ default: m.QuranAtlasPanel })), 'QuranAtlasPanel');
const QuranDikkhaView = lazyWithAutoRetry(() => import('./QuranDikkhaView').then((m) => ({ default: m.QuranDikkhaView })), 'QuranDikkhaView');
import { getAtlasUI } from '../utils/atlasTranslations';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';

export type WordAnimationType = 'glow' | 'minimal';

export interface WordAnimationOption {
  id: WordAnimationType;
  nameBn: string;
  nameEn: string;
  badgeBn: string;
  badgeEn: string;
  descBn: string;
  descEn: string;
  icon: string;
  tagBn: string;
  tagEn: string;
}

export const WORD_ANIMATION_OPTIONS: WordAnimationOption[] = [
  {
    id: 'glow',
    nameBn: 'নূরানি গ্লো',
    nameEn: 'Radiant Glow',
    badgeBn: 'তিলাওয়াত',
    badgeEn: 'Reciting',
    descBn: 'পঠিত শব্দে স্নিগ্ধ সবুজ নূরানি পালস আলো ও চতুর্পাশে উজ্জ্বল আভা',
    descEn: 'Pulsing emerald aura with soothing halo illumination',
    icon: '✨',
    tagBn: 'জনপ্রিয় ও দ্রুত',
    tagEn: 'Popular & Fast',
  },
  {
    id: 'minimal',
    nameBn: 'শান্ত মার্জিত',
    nameEn: 'Calm Minimal',
    badgeBn: 'তিলাওয়াত',
    badgeEn: 'Reciting',
    descBn: 'কোনো বাড়তি নড়াচড়া ছাড়া শান্ত, মার্জিত ও পরিচ্ছন্ন সবুজ বর্ডার',
    descEn: 'Clean, elegant border highlight with zero movement or distraction',
    icon: '🍃',
    tagBn: 'শান্ত ও নিরবচ্ছিন্ন',
    tagEn: 'Calm & Focused',
  },
];

const toArabicNumerals = (num: number): string => {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/\d/g, (d) => arabicDigits[parseInt(d, 10)]);
};

interface QuranViewProps {
  soundEnabled: boolean;
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  onSelectLanguage?: (lang: ZikrLanguage) => void;
  voiceGender?: 'male' | 'female';
  onUpdateVoiceGender?: (gender: 'male' | 'female') => void;
}

type TabType = 'all' | 'topics' | 'dikkha' | 'popular' | 'meccan' | 'medinan' | 'atlas' | 'bookmarks';
type FontSizeType = 'normal' | 'large' | 'xl' | '2xl';

interface BookmarkItem {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  surahEnglishName: string;
  arabicSnippet: string;
  translationSnippet: string;
  timestamp: number;
}

export const QuranView: React.FC<QuranViewProps> = ({
  soundEnabled,
  themeMode = 'night',
  selectedLanguage = 'bn',
  onSelectLanguage,
  voiceGender = 'male',
  onUpdateVoiceGender,
}) => {
  const isDay = themeMode === 'day';
  const { byItemKey: highlightByItemKey } = useSavedHighlightsStore();

  const initialRoute = useMemo(() => getCurrentAppRoute(), []);

  // Navigation & Selection state
  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number | null>(() => {
    if (initialRoute.module === 'quran') {
      if (initialRoute.quranSurah) return initialRoute.quranSurah;
      if (initialRoute.hasExplicitQuranTab) return null;
    }
    try {
      const saved = localStorage.getItem('noor_quran_active_surah_num');
      if (saved) {
        const num = parseInt(saved, 10);
        if (num >= 1 && num <= 114) return num;
      }
    } catch {}
    return null;
  });
  const [surahDetail, setSurahDetail] = useState<QuranSurahDetail | null>(null);
  const [isLoadingSurah, setIsLoadingSurah] = useState<boolean>(false);
  const [surahLoadError, setSurahLoadError] = useState<string | null>(null);

  // Topic-wise Verses State
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(() =>
    initialRoute.module === 'quran' ? initialRoute.quranTopicId || null : null
  );
  const [selectedTopicCategory, setSelectedTopicCategory] = useState<string>('সকল বিষয় (All)');
  const [topicSearchQuery, setTopicSearchQuery] = useState<string>('');

  // Recitation Animation Type state (with persistence)
  const [wordAnimationType, setWordAnimationType] = useState<WordAnimationType>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_word_anim');
      if (saved && ['glow', 'minimal'].includes(saved)) {
        return saved as WordAnimationType;
      }
    } catch {}
    return 'glow';
  });
  const [showAnimationModal, setShowAnimationModal] = useState<boolean>(false);
  const [showOthersModal, setShowOthersModal] = useState<boolean>(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSurahIndexSearchOpen, setIsSurahIndexSearchOpen] = useState(false);
  const [isTopicSearchOpen, setIsTopicSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>(() =>
    initialRoute.module === 'quran' && initialRoute.quranTab ? initialRoute.quranTab : 'all'
  );

  // Lazy-load 2.57MB quranTopicsData only when user actually opens the Topics tab
  const [topicsDb, setTopicsDb] = useState<QuranTopicItem[]>([]);
  const [topicCategories, setTopicCategories] = useState<string[]>([]);
  const [isLoadingTopicsDb, setIsLoadingTopicsDb] = useState(false);

  useEffect(() => {
    if (activeTab !== 'topics' || topicsDb.length > 0) return;
    let cancelled = false;
    setIsLoadingTopicsDb(true);
    import('../data/quranTopicsData')
      .then((m) => {
        if (!cancelled) {
          setTopicsDb(m.QURAN_TOPICS_DATABASE);
          setTopicCategories(m.QURAN_TOPIC_CATEGORIES);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsLoadingTopicsDb(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, topicsDb.length]);

  // Auto-scroll to top when selecting a surah or returning to surah list / tab
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [selectedSurahNumber, activeTab]);

  // Keep URL synced when browsing Quran tabs without an active Surah, Topic detail, or Dikkha sub-app
  useEffect(() => {
    if (
      selectedSurahNumber !== null ||
      selectedTopicId !== null ||
      activeTab === 'dikkha' ||
      typeof window === 'undefined'
    ) {
      return;
    }
    const expected = buildQuranPath({ tab: activeTab });
    const current = window.location.pathname + window.location.search;
    if (current !== expected) {
      replaceAppRouteUrl(expected, { appModule: 'quran', quranSurah: undefined });
    }
  }, [activeTab, selectedSurahNumber, selectedTopicId]);
  const [selectedJuz, setSelectedJuz] = useState<number | 'all'>('all');
  const [surahSearchText, setSurahSearchText] = useState('');
  const [isSurahSearchOpen, setIsSurahSearchOpen] = useState(false);
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);
  const [showReciterPicker, setShowReciterPicker] = useState(false);
  const [reciterSearchQuery, setReciterSearchQuery] = useState('');
  const [reciterCategoryFilter, setReciterCategoryFilter] = useState<'all' | 'makkah' | 'egypt' | 'melodic' | 'slow'>('all');
  const [isInsightExpanded, setIsInsightExpanded] = useState<boolean>(false);

  // Reader Customization & Display Settings (Persisted in LocalStorage so settings only change when manually toggled)
  const [wordByWordMode, setWordByWordMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_word_by_word_mode');
      if (saved !== null) return saved === 'true';
    } catch {}
    return true;
  });

  const [tajweedColorMode, setTajweedColorMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_tajweed_color_mode');
      if (saved !== null) return saved === 'true';
    } catch {}
    return true;
  });

  const [selectedTajweedRule, setSelectedTajweedRule] = useState<CoreTajweedRuleKey | null>(null);

  const [showTranslation, setShowTranslation] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_show_translation');
      if (saved !== null) return saved === 'true';
    } catch {}
    return true;
  });

  const [showTransliteration, setShowTransliteration] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_show_transliteration');
      if (saved !== null) return saved === 'true';
    } catch {}
    return true;
  });

  const [fontSize, setFontSize] = useState<FontSizeType>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_font_size');
      if (saved === 'normal' || saved === 'large' || saved === 'xl' || saved === '2xl') {
        return saved as FontSizeType;
      }
    } catch {}
    return 'large';
  });

  const [selectedReciterId, setSelectedReciterId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_selected_reciter_id');
      if (saved) return saved;
    } catch {}
    return 'ar.alafasy';
  });

  const [autoScroll, setAutoScroll] = useState<boolean>(false);
  const [autoScrollSpeed, setAutoScrollSpeed] = useState<'normal' | 'slow' | 'fast'>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_auto_scroll_speed');
      if (saved === 'normal' || saved === 'slow' || saved === 'fast') return saved;
    } catch {}
    return 'normal';
  });

  // Persist reader toggles so they strictly retain user manual choices across Surahs, tab exits, and refreshes
  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_word_by_word_mode', String(wordByWordMode));
    } catch {}
  }, [wordByWordMode]);

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_tajweed_color_mode', String(tajweedColorMode));
    } catch {}
  }, [tajweedColorMode]);

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_show_translation', String(showTranslation));
    } catch {}
  }, [showTranslation]);

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_show_transliteration', String(showTransliteration));
    } catch {}
  }, [showTransliteration]);

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_font_size', fontSize);
    } catch {}
  }, [fontSize]);

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_selected_reciter_id', selectedReciterId);
    } catch {}
  }, [selectedReciterId]);

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_auto_scroll_speed', autoScrollSpeed);
    } catch {}
  }, [autoScrollSpeed]);

  // Nurani Quran Mode state (traditional South Asian / IndoPak Hafezi Mushaf mode)
  const [isNuraniMode, setIsNuraniMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_nurani_mode');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_nurani_mode', String(isNuraniMode));
    } catch {}
  }, [isNuraniMode]);

  // Audio Playback State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playingMode, setPlayingMode] = useState<'surah' | 'ayah' | null>(null);
  const [currentPlayingAyahNum, setCurrentPlayingAyahNum] = useState<number | null>(null);
  const [audioProgress, setAudioProgress] = useState<number>(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [isCachingAudio, setIsCachingAudio] = useState<boolean>(false);
  const [isAudioCached, setIsAudioCached] = useState<boolean>(false);

  // Bookmarks & Last Read persistence
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastRead, setLastRead] = useState<{
    surahNumber: number;
    ayahNumber: number;
    surahName: string;
    surahEnglishName: string;
  } | null>(() => {
    try {
      const saved = localStorage.getItem('noor_quran_last_read');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      surahNumber: 1,
      ayahNumber: 1,
      surahName: 'ٱلْفَاتِحَةِ',
      surahEnglishName: 'Al-Faatiha',
    };
  });

  // Modals & Drawers
  const [showTafsirModal, setShowTafsirModal] = useState(false);
  const [activeTafsirAyah, setActiveTafsirAyah] = useState<QuranAyah | null>(null);
  const [tafsirContent, setTafsirContent] = useState<{ author: string; text: string } | null>(null);
  const [isLoadingTafsir, setIsLoadingTafsir] = useState(false);
  const [selectedTafsirId, setSelectedTafsirId] = useState<number>(165); // Default: Tafsir Ibn Kathir
  const [tafsirFontSize, setTafsirFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [isTafsirCopied, setIsTafsirCopied] = useState(false);
  const tafsirScrollRef = useRef<HTMLDivElement | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showSettingsDrawer, setShowSettingsDrawer] = useState(false);
  const [activeAyahActionMenu, setActiveAyahActionMenu] = useState<number | null>(null);
  const [cardModalAyah, setCardModalAyah] = useState<QuranAyah | null>(null);
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');

  const closeActiveSurah = () => {
    stopAudio();
    setAutoScroll(false);
    setShowTafsirModal(false);
    setShowDetailsModal(false);
    setShowSettingsDrawer(false);
    setSelectedSurahNumber(null);
    setSurahDetail(null);
    try {
      localStorage.removeItem('noor_quran_active_surah_num');
    } catch {}
  };

  // Register Quran sub-views, Surah reader, Tafsir, pickers & modals for step-by-step reverse back navigation
  useBackLayer(activeTab === 'dikkha', () => setActiveTab('all'), 'quran-dikkha-tab');
  useBackLayer(
    activeTab === 'topics' && selectedTopicId !== null,
    () => {
      if (topicAudioRef.current) topicAudioRef.current.pause();
      setIsTopicAudioPlaying(false);
      setActiveTopicAudioId(null);
      setSelectedTopicId(null);
    },
    'quran-topic-detail',
    selectedTopicId ? buildQuranPath({ tab: 'topics', topicId: selectedTopicId }) : undefined
  );
  useBackLayer(
    selectedSurahNumber !== null,
    closeActiveSurah,
    'quran-surah-reader',
    selectedSurahNumber !== null ? buildQuranPath({ surahNumber: selectedSurahNumber }) : undefined
  );
  useBackLayer(
    showTafsirModal,
    () => setShowTafsirModal(false),
    'quran-tafsir',
    selectedSurahNumber && activeTafsirAyah
      ? buildQuranPath({ surahNumber: selectedSurahNumber, tafsirAyah: activeTafsirAyah.number })
      : undefined
  );
  useBackLayer(showDetailsModal, () => setShowDetailsModal(false), 'quran-surah-details');
  useBackLayer(showSettingsDrawer, () => setShowSettingsDrawer(false), 'quran-settings');
  useBackLayer(showLanguagePicker, () => setShowLanguagePicker(false), 'quran-language');
  useBackLayer(showReciterPicker, () => setShowReciterPicker(false), 'quran-reciter');
  useBackLayer(showAnimationModal, () => setShowAnimationModal(false), 'quran-animation');
  useBackLayer(showOthersModal, () => setShowOthersModal(false), 'quran-others');
  useBackLayer(Boolean(cardModalAyah), () => setCardModalAyah(null), 'quran-ayah-card');

  // Lock body scroll for Tafsir Reader (Escape handled LIFO by useBackLayer)
  useEffect(() => {
    if (showTafsirModal) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [showTafsirModal]);

  // Always reset Tafsir scroll position to top when switching Ayahs or opening
  useEffect(() => {
    if (showTafsirModal && tafsirScrollRef.current) {
      tafsirScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTafsirAyah?.number, showTafsirModal]);

  const [copiedAyah, setCopiedAyah] = useState<number | null>(null);

  // Topic Interactive Studio States
  const [topicToastMsg, setTopicToastMsg] = useState<string | null>(null);
  const [activeTopicAudioId, setActiveTopicAudioId] = useState<string | null>(null);
  const [isTopicAudioPlaying, setIsTopicAudioPlaying] = useState<boolean>(false);
  const topicAudioRef = useRef<HTMLAudioElement | null>(null);

  const showTopicToast = (msg: string) => {
    setTopicToastMsg(msg);
    setTimeout(() => {
      setTopicToastMsg((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleCopyTopicAyah = (ayah: TopicAyah) => {
    const isBn = selectedLanguage === 'bn';
    const sName = isBn ? ayah.surahNameBn : getLocalizedSurahName(ayah.surahNumber, selectedLanguage);
    const transText = isBn ? ayah.translationBn : ayah.translationEn;
    const text = `${ayah.arabic}\n\n${transText}\n— ${sName} (${isBn ? 'আয়াত' : 'Ayah'} : ${ayah.ayahNumber})\n[${isBn ? 'পবিত্র আল-কুরআন' : 'The Noble Quran'}]`;
    void copyToClipboard(text);
    showTopicToast(isBn ? `আয়াত ${ayah.surahNameBn}:${ayah.ayahNumber} কপি করা হয়েছে` : `Ayah ${sName}:${ayah.ayahNumber} copied`);
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleCopyHadith = (h: { arabic?: string; narratorBn: string; narratorEn?: string; translationBn: string; translationEn?: string; referenceBn: string; gradeBn?: string }) => {
    const isBn = selectedLanguage === 'bn';
    const parts: string[] = [];
    if (h.arabic) parts.push(h.arabic);
    const narrator = isBn ? h.narratorBn : (h.narratorEn || h.narratorBn);
    if (narrator) parts.push(narrator);
    const trans = isBn ? h.translationBn : (h.translationEn || h.translationBn);
    parts.push(`"${trans}"`);
    const refText = getLocalizedHadithRef(h.referenceBn, selectedLanguage);
    const gradeText = h.gradeBn ? getLocalizedHadithGrade(h.gradeBn, selectedLanguage) : '';
    parts.push(`— ${refText}${gradeText ? ` [${isBn ? 'মান' : 'Grade'}: ${gradeText}]` : ''}`);
    void copyToClipboard(parts.join('\n\n'));
    showTopicToast(isBn ? 'হাদীস শরীফ কপি করা হয়েছে' : 'Hadith copied');
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleShareFullTopic = (topic: QuranTopicItem) => {
    const isBn = selectedLanguage === 'bn';
    const tName = getLocalizedTopicName(topic.nameBn, topic.nameEn, selectedLanguage);
    const ayahsText = topic.ayahs.map(a => {
      const sName = isBn ? a.surahNameBn : getLocalizedSurahName(a.surahNumber, selectedLanguage);
      const trans = isBn ? a.translationBn : a.translationEn;
      return `${a.arabic}\n${trans}\n— ${sName} (${a.ayahNumber})`;
    }).join('\n\n');
    const hadithsText = topic.hadiths.map(h => {
      const nar = isBn ? h.narratorBn : (h.narratorEn || '');
      const tr = isBn ? h.translationBn : (h.translationEn || h.translationBn);
      const ref = getLocalizedHadithRef(h.referenceBn, selectedLanguage);
      const gr = h.gradeBn ? getLocalizedHadithGrade(h.gradeBn, selectedLanguage) : '';
      return `${nar}\n"${tr}"\n— ${ref}${gr ? ` (${gr})` : ''}`;
    }).join('\n\n');
    const full = isBn
      ? `【 বিষয়: ${topic.nameBn} 】\n\n📖 পবিত্র কুরআনের আয়াত:\n${ayahsText}\n\n📜 নির্ভরযোগ্য হাদীস শরীফ:\n${hadithsText}\n\n[পবিত্র কুরআন ও সহীহ হাদীস সংকলন]`
      : `【 Topic: ${tName} 】\n\n📖 Quranic Verses:\n${ayahsText}\n\n📜 Authentic Hadith:\n${hadithsText}\n\n[Quran & Sahih Hadith Collection]`;
    void copyToClipboard(full);
    showTopicToast(isBn ? `${topic.nameBn} বিষয়ের সম্পূর্ণ বিবরণ কপি করা হয়েছে` : `${tName} copied`);
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleOpenTopicAyahTafsir = async (ayah: TopicAyah) => {
    if (!surahDetail || surahDetail.number !== ayah.surahNumber) {
      try {
        const detail = await fetchSurah(ayah.surahNumber);
        setSurahDetail(detail);
        setSelectedSurahNumber(ayah.surahNumber);
        const targetAyah = detail.ayahs.find(a => a.number === ayah.ayahNumber) || {
          number: ayah.ayahNumber,
          globalNumber: ayah.globalNumber || 1,
          arabic: ayah.arabic,
          translation: selectedLanguage === 'bn' ? ayah.translationBn : ayah.translationEn,
          transliteration: ayah.transliterationBn || '',
          juz: 1,
          page: 1,
          sajda: false,
          audioUrl: `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${ayah.globalNumber || 1}.mp3`,
        };
        setActiveTafsirAyah(targetAyah);
        setShowTafsirModal(true);
        if (soundEnabled) soundHaptics.playTap();
        return;
      } catch {}
    }
    const synth: QuranAyah = {
      number: ayah.ayahNumber,
      globalNumber: ayah.globalNumber || 1,
      arabic: ayah.arabic,
      translation: selectedLanguage === 'bn' ? ayah.translationBn : ayah.translationEn,
      transliteration: ayah.transliterationBn || '',
      juz: 1,
      page: 1,
      sajda: false,
      audioUrl: `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${ayah.globalNumber || 1}.mp3`,
    };
    setActiveTafsirAyah(synth);
    setShowTafsirModal(true);
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleToggleTopicAyahAudio = (ayah: TopicAyah) => {
    if (isTopicAudioPlaying && activeTopicAudioId === ayah.id) {
      if (topicAudioRef.current) {
        topicAudioRef.current.pause();
      }
      setIsTopicAudioPlaying(false);
      setActiveTopicAudioId(null);
      return;
    }

    if (!topicAudioRef.current) {
      topicAudioRef.current = new Audio();
    }
    const a = topicAudioRef.current;
    const gNum = ayah.globalNumber || 1;
    a.src = `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${gNum}.mp3`;
    a.onended = () => {
      setIsTopicAudioPlaying(false);
      setActiveTopicAudioId(null);
    };
    a.play().then(() => {
      setIsTopicAudioPlaying(true);
      setActiveTopicAudioId(ayah.id);
    }).catch(() => {
      setIsTopicAudioPlaying(false);
      setActiveTopicAudioId(null);
    });
    if (soundEnabled) soundHaptics.playTap();
  };

  const handlePlayAllTopicAyahs = (ayahList: TopicAyah[], startIndex = 0) => {
    if (isTopicAudioPlaying && activeTopicAudioId === 'all') {
      if (topicAudioRef.current) {
        topicAudioRef.current.pause();
      }
      setIsTopicAudioPlaying(false);
      setActiveTopicAudioId(null);
      return;
    }

    const playSequential = (idx: number) => {
      if (idx >= ayahList.length) {
        setIsTopicAudioPlaying(false);
        setActiveTopicAudioId(null);
        return;
      }
      const item = ayahList[idx];
      const gNum = item.globalNumber || 1;
      if (!topicAudioRef.current) {
        topicAudioRef.current = new Audio();
      }
      const a = topicAudioRef.current;
      a.src = `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${gNum}.mp3`;
      a.onended = () => {
        playSequential(idx + 1);
      };
      a.play().then(() => {
        setIsTopicAudioPlaying(true);
        setActiveTopicAudioId('all');
      }).catch(() => {
        setIsTopicAudioPlaying(false);
        setActiveTopicAudioId(null);
      });
    };

    playSequential(startIndex);
    if (soundEnabled) soundHaptics.playTap();
  };


  // Refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ayahRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const activeWordRef = useRef<HTMLDivElement | null>(null);
  const nextAudioPreloadRef = useRef<HTMLAudioElement | null>(null);
  const playAyahAudioRef = useRef<(ayah: QuranAyah, mode?: 'ayah' | 'surah') => void>(() => {});

  // Track latest playback state in ref so audio event listeners don't recreate Audio element
  const playStateRef = useRef({
    playingMode,
    surahDetail,
    currentPlayingAyahNum,
    selectedReciterId,
  });

  useEffect(() => {
    playStateRef.current = {
      playingMode,
      surahDetail,
      currentPlayingAyahNum,
      selectedReciterId,
    };
  }, [playingMode, surahDetail, currentPlayingAyahNum, selectedReciterId]);

  // High-frequency 60fps audio tracking loop for real-time word highlighting synchronization
  useEffect(() => {
    let animId: number;
    const pollTime = () => {
      const audio = audioRef.current;
      if (audio && !audio.paused && !audio.ended && audio.duration) {
        setAudioCurrentTime(audio.currentTime);
        setAudioDuration(audio.duration);
        setAudioProgress((audio.currentTime / audio.duration) * 100);
      }
      if (isPlaying) {
        animId = requestAnimationFrame(pollTime);
      }
    };
    if (isPlaying) {
      animId = requestAnimationFrame(pollTime);
    }
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  // Audio setup - instantiate ONCE on component mount
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setAudioCurrentTime(audio.currentTime);
        setAudioDuration(audio.duration);
        setAudioProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      const { playingMode: mode, surahDetail: detail, currentPlayingAyahNum: ayahNum } = playStateRef.current;
      // Only auto-advance sequentially across ayahs when playing the full Surah.
      // Single-ayah playback ('ayah') stops cleanly after that single ayah finishes.
      if (mode === 'surah' && detail && ayahNum) {
        if (ayahNum < detail.numberOfAyahs) {
          const nextAyah =
            detail.ayahs.find((a) => a.number === ayahNum + 1) || detail.ayahs[ayahNum];
          if (nextAyah) {
            playAyahAudioRef.current(nextAyah, 'surah');
            return;
          }
        }
      }
      stopAudio();
    };

    const handleError = () => {
      const { currentPlayingAyahNum: ayahNum, surahDetail: detail, selectedReciterId: activeReciterId } = playStateRef.current;
      if (detail && ayahNum && activeReciterId) {
        const curAyah = detail.ayahs.find((a) => a.number === ayahNum);
        if (curAyah) {
          const urls = getReciterAudioUrls(activeReciterId, detail.number, curAyah.number, curAyah.globalNumber);
          if (audio.src !== urls.secondary) {
            console.warn('Primary audio mirror failed, switching to secondary CDN for Qari:', activeReciterId);
            audio.src = urls.secondary;
            audio.play().then(() => setIsPlaying(true)).catch(() => stopAudio());
            return;
          }
        }
      }
      stopAudio();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      try {
        audio.pause();
        audio.src = '';
      } catch {}
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, []);

  // Save Bookmarks
  useEffect(() => {
    try {
      localStorage.setItem('noor_quran_bookmarks', JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  // Save Last Read
  useEffect(() => {
    if (lastRead) {
      try {
        localStorage.setItem('noor_quran_last_read', JSON.stringify(lastRead));
      } catch {}
    }
  }, [lastRead]);

  // Load a Surah by number
  const loadSurah = async (
    surahNumber: number,
    targetAyahNumber?: number,
    openTafsirImmediately?: boolean
  ) => {
    setSelectedSurahNumber(surahNumber);
    try {
      localStorage.setItem('noor_quran_active_surah_num', String(surahNumber));
    } catch {}
    setIsInsightExpanded(false);
    setAutoScroll(false);
    stopAudio();

    // Fast synchronous cache hit: Render in 0ms without waiting!
    const quickCached = getCachedSurah(surahNumber, selectedReciterId, selectedLanguage);
    if (quickCached) {
      setSurahDetail(quickCached);
      setIsLoadingSurah(false);

      const targetAyah = targetAyahNumber || 1;
      const matchedAyah = quickCached.ayahs.find((a) => a.number === targetAyah) || quickCached.ayahs[0];
      if (matchedAyah) {
        setActiveTafsirAyah(matchedAyah);
      }

      // Preload first ayah audio in background so "Play" is instantaneous
      if (quickCached.ayahs[0]?.audioUrl) {
        try {
          const pre = new Audio();
          pre.preload = 'auto';
          pre.src = quickCached.ayahs[0].audioUrl;
          pre.load();
          nextAudioPreloadRef.current = pre;
        } catch {}
      }
    } else {
      setIsLoadingSurah(true);
    }
    setSurahLoadError(null);

    try {
      const detail = await fetchSurah(surahNumber, selectedReciterId, selectedLanguage);
      setSurahDetail(detail);

      const targetAyah = targetAyahNumber || 1;
      const matchedAyah = detail.ayahs.find((a) => a.number === targetAyah) || detail.ayahs[0];
      if (matchedAyah) {
        setActiveTafsirAyah(matchedAyah);
      }

      // Preload first ayah audio in background
      if (detail.ayahs[0]?.audioUrl) {
        try {
          const pre = new Audio();
          pre.preload = 'auto';
          pre.src = detail.ayahs[0].audioUrl;
          pre.load();
          nextAudioPreloadRef.current = pre;
        } catch {}
      }

      setLastRead({
        surahNumber,
        ayahNumber: targetAyah,
        surahName: detail.name,
        surahEnglishName: detail.englishName,
      });

      if (openTafsirImmediately) {
        setShowTafsirModal(true);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } else if (targetAyahNumber) {
        setTimeout(() => {
          scrollToAyah(targetAyahNumber);
        }, 300);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err: any) {
      if (!quickCached) {
        setSurahLoadError(err.message || (selectedLanguage === 'bn' ? 'সূরা লোড করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।' : 'Could not load Surah. Please try again.'));
      }
    } finally {
      setIsLoadingSurah(false);
    }
  };

  // Switch language and reload active surah if open
  const handleLanguageChange = (lang: ZikrLanguage) => {
    if (onSelectLanguage) {
      onSelectLanguage(lang);
    }
    setShowLanguagePicker(false);
  };

  // Auto-restore active surah on mount if user had one opened or deep-linked
  useEffect(() => {
    if (selectedSurahNumber !== null && !surahDetail) {
      const targetAyah = initialRoute.module === 'quran' ? initialRoute.quranTafsirAyah : undefined;
      const openTafsir = Boolean(initialRoute.module === 'quran' && initialRoute.quranTafsirAyah);
      loadSurah(selectedSurahNumber, targetAyah, openTafsir);
    }
  }, []);

  // Re-fetch Surah when selectedLanguage or selectedReciterId changes
  useEffect(() => {
    setSelectedTafsirId(DEFAULT_TAFSIR_BY_LANG[selectedLanguage] || 164);
    if (selectedSurahNumber !== null) {
      loadSurah(selectedSurahNumber);
    }
  }, [selectedLanguage, selectedReciterId]);

  // Hover & Touch prefetch helper to load surah in background before click
  const handleSurahHover = (surahNumber: number) => {
    if (!getCachedSurah(surahNumber, selectedReciterId, selectedLanguage)) {
      fetchSurah(surahNumber, selectedReciterId, selectedLanguage).catch(() => {});
    }
  };

  // Idle-time background sequential prefetch for top popular short Surahs (prevents network congestion)
  useEffect(() => {
    let isMounted = true;
    const prefetchPopular = async () => {
      const popularShortSurahs = [1, 36, 67, 78, 112, 113, 114];
      for (const sNum of popularShortSurahs) {
        if (!isMounted) break;
        if (!getCachedSurah(sNum, selectedReciterId, selectedLanguage)) {
          await fetchSurah(sNum, selectedReciterId, selectedLanguage).catch(() => {});
          await new Promise((resolve) => setTimeout(resolve, 800));
        }
      }
    };
    const timer = setTimeout(prefetchPopular, 1200);
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [selectedLanguage, selectedReciterId]);

  // Keep activeTafsirAyah updated with fresh translation when surahDetail updates
  useEffect(() => {
    if (activeTafsirAyah && surahDetail) {
      const updatedAyah = surahDetail.ayahs.find((a) => a.number === activeTafsirAyah.number);
      if (updatedAyah) {
        setActiveTafsirAyah(updatedAyah);
      }
    }
  }, [surahDetail]);

  // Re-fetch Tafsir whenever selectedLanguage, selectedTafsirId, or activeTafsirAyah changes while modal is open
  useEffect(() => {
    if (showTafsirModal && activeTafsirAyah && selectedSurahNumber !== null) {
      const refreshTafsir = async () => {
        setIsLoadingTafsir(true);
        try {
          const data = await fetchAyahTafsir(selectedSurahNumber, activeTafsirAyah.number, selectedLanguage, selectedTafsirId);
          setTafsirContent(data);
        } catch {
          setTafsirContent({
            author: selectedLanguage === 'bn' ? 'তাফসীর ইবনে কাছীর' : 'Tafsir Ibn Kathir',
            text: selectedLanguage === 'bn' ? 'তাফসীর লোড করা সম্ভব হয়নি।' : 'Could not load Tafsir.',
          });
        } finally {
          setIsLoadingTafsir(false);
        }
      };
      refreshTafsir();
    }
  }, [selectedLanguage, selectedTafsirId, showTafsirModal, activeTafsirAyah?.number, selectedSurahNumber]);

  // Scroll to Ayah
  const scrollToAyah = (ayahNum: number) => {
    const el = ayahRefs.current.get(ayahNum);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // 100% Exact Word-by-Word Audio Synchronization Engine (Quran.com Millisecond Segments + Tajweed Fallback)
  const activeWordIndex = useMemo(() => {
    if (!isPlaying || currentPlayingAyahNum === null || !audioDuration || audioDuration <= 0) return -1;
    const currentAyah = surahDetail?.ayahs.find((a) => a.number === currentPlayingAyahNum);
    if (!currentAyah || !currentAyah.words || currentAyah.words.length === 0) return -1;

    const words = currentAyah.words;
    const numWords = words.length;
    if (numWords === 1) return 0;

    const currentMs = audioCurrentTime * 1000;

    // A. Official Quran.com Recitation Segments (Continuous Gapless Precision)
    if (typeof words[0]?.startMs === 'number') {
      if (currentMs < (words[0].startMs - 80)) {
        return -1;
      }
      for (let i = 0; i < words.length; i++) {
        const w = words[i];
        if (typeof w.startMs === 'number') {
          const startMs = Math.max(0, w.startMs - 50);
          const nextWord = words[i + 1];
          const endMs =
            nextWord && typeof nextWord.startMs === 'number'
              ? Math.max(startMs + 50, nextWord.startMs - 50)
              : typeof w.endMs === 'number'
              ? w.endMs + 100
              : startMs + 600;

          if (currentMs >= startMs && currentMs < endMs) {
            return i;
          }
        }
      }
      // Do not linger on last word at the end of the ayah! Return -1.
      return -1;
    }

    // B. Fallback: Tajweed Phonetic Weighted Audio Alignment
    const weights = words.map((w, idx) => {
      const text = w.arabic || '';
      const baseConsonants = text.replace(/[\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g, '');
      let weight = Math.max(2.2, baseConsonants.length * 1.15);

      if (/[\u0670\u0653\u0622\u06E5\u06E6]/u.test(text)) {
        weight += 3.6;
      } else if (/[اوى]/u.test(text) && text.length > 3) {
        weight += 1.6;
      }

      if (/\u0651/u.test(text)) {
        weight += 2.0;
      }

      if (/[\u064B\u064C\u064D]/u.test(text) || /[نم]\u0651/u.test(text)) {
        weight += 1.5;
      }

      if (idx === numWords - 1) {
        weight += 3.5;
      }

      if (text.length <= 3 && !/\u0651/u.test(text) && !/[\u0670\u0653]/u.test(text)) {
        weight = Math.min(weight, 2.5);
      }

      return weight;
    });

    const totalWeight = weights.reduce((acc, w) => acc + w, 0);
    if (totalWeight <= 0) return -1;

    const leadingOffset = Math.min(0.5, audioDuration * 0.035);
    const trailingOffset = Math.min(0.6, audioDuration * 0.045);
    const effectiveDuration = Math.max(0.1, audioDuration - leadingOffset - trailingOffset);
    const adjustedCurrentTime = Math.min(effectiveDuration, Math.max(0, audioCurrentTime - leadingOffset));
    const progressRatio = Math.min(1, Math.max(0, adjustedCurrentTime / effectiveDuration));

    let cumWeight = 0;
    for (let i = 0; i < numWords; i++) {
      const wordStartRatio = cumWeight / totalWeight;
      cumWeight += weights[i];
      const wordEndRatio = cumWeight / totalWeight;

      if (progressRatio >= wordStartRatio && progressRatio < wordEndRatio) {
        if (i === numWords - 1 && progressRatio > 0.95) {
          return -1;
        }
        return i;
      }
    }

    return -1;
  }, [isPlaying, currentPlayingAyahNum, audioCurrentTime, audioDuration, surahDetail]);

  // Active Word object during audio recitation (for live Makhraj & speech animation)
  const activeWordObj = useMemo(() => {
    if (!isPlaying || !currentPlayingAyahNum || !surahDetail) return null;
    const curAyah = surahDetail.ayahs.find((a) => a.number === currentPlayingAyahNum);
    if (!curAyah || !curAyah.words || curAyah.words.length === 0) return null;
    return curAyah.words[activeWordIndex] || curAyah.words[0] || null;
  }, [isPlaying, currentPlayingAyahNum, surahDetail, activeWordIndex]);

  // Smoothly center the active word in the viewport when it speaks
  useEffect(() => {
    if (isPlaying && activeWordIndex >= 0 && activeWordRef.current) {
      activeWordRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeWordIndex, isPlaying]);

  // Smoothly center active verse during audio playback
  useEffect(() => {
    if (isPlaying && currentPlayingAyahNum !== null) {
      scrollToAyah(currentPlayingAyahNum);
    }
  }, [currentPlayingAyahNum, isPlaying]);

  // Continuous Ultra-Smooth Auto-scroll Engine for Reading Pace when Audio is not active
  useEffect(() => {
    if (!autoScroll || selectedSurahNumber === null || isPlaying) {
      return;
    }

    let animFrameId: number;
    let lastTime = performance.now();
    let isUserInteracting = false;
    let interactionTimeout: ReturnType<typeof setTimeout>;

    // Calibrated baseline pixel gliding speeds per second for 60fps smooth scrolling
    // slow = 28 px/s (relaxed reading), normal = 65 px/s (standard reading), fast = 135 px/s (quick scanning)
    const speedPxPerSec = autoScrollSpeed === 'slow' ? 28 : autoScrollSpeed === 'fast' ? 135 : 65;

    // Sub-pixel scroll accumulator tracker
    let accumulatedY = window.scrollY;

    const handleUserInteraction = () => {
      isUserInteracting = true;
      accumulatedY = window.scrollY;
      clearTimeout(interactionTimeout);
      interactionTimeout = setTimeout(() => {
        isUserInteracting = false;
        accumulatedY = window.scrollY;
      }, 1200); // Gracefully resume auto-scroll 1.2s after user stops dragging/touching
    };

    window.addEventListener('wheel', handleUserInteraction, { passive: true });
    window.addEventListener('touchstart', handleUserInteraction, { passive: true });
    window.addEventListener('touchmove', handleUserInteraction, { passive: true });
    window.addEventListener('scroll', () => {
      if (Math.abs(window.scrollY - accumulatedY) > 20) {
        accumulatedY = window.scrollY;
      }
    }, { passive: true });

    const scrollStep = (now: number) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (!isUserInteracting && delta > 0 && delta < 0.2) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

        if (window.scrollY >= maxScroll - 2) {
          setAutoScroll(false);
          return;
        }

        accumulatedY += speedPxPerSec * delta;
        if (accumulatedY > maxScroll) {
          accumulatedY = maxScroll;
        }

        window.scrollTo(0, accumulatedY);
      } else {
        accumulatedY = window.scrollY;
      }

      animFrameId = requestAnimationFrame(scrollStep);
    };

    animFrameId = requestAnimationFrame(scrollStep);

    return () => {
      cancelAnimationFrame(animFrameId);
      clearTimeout(interactionTimeout);
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('touchmove', handleUserInteraction);
    };
  }, [autoScroll, autoScrollSpeed, selectedSurahNumber, isPlaying]);

  // Handle clicking on any word in word-by-word mode to pronounce ONLY that single word
  const handleWordClick = (ayah: QuranAyah, wordIndex: number) => {
    if (!ayah.words || ayah.words.length === 0) return;
    const audio = audioRef.current;
    if (!audio) return;
    const words = ayah.words;
    const numWords = words.length;
    const targetWord = words[wordIndex];

    let seekSeconds = 0;
    let wordDuration = 0.8; // default duration in seconds

    if (typeof targetWord?.startMs === 'number') {
      seekSeconds = Math.max(0, targetWord.startMs / 1000);
      if (typeof targetWord?.endMs === 'number' && targetWord.endMs > targetWord.startMs) {
        wordDuration = Math.max(0.3, (targetWord.endMs - targetWord.startMs) / 1000 + 0.15);
      } else if (words[wordIndex + 1] && typeof words[wordIndex + 1].startMs === 'number') {
        wordDuration = Math.max(0.3, (words[wordIndex + 1].startMs! - targetWord.startMs) / 1000);
      } else {
        wordDuration = 0.9;
      }
    } else {
      const weights = words.map((w, idx) => {
        const text = w.arabic || '';
        const baseConsonants = text.replace(/[\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g, '');
        let weight = Math.max(2.2, baseConsonants.length * 1.15);
        if (/[\u0670\u0653\u0622\u06E5\u06E6]/u.test(text)) weight += 3.6;
        else if (/[اوى]/u.test(text) && text.length > 3) weight += 1.6;
        if (/\u0651/u.test(text)) weight += 2.0;
        if (/[\u064B\u064C\u064D]/u.test(text) || /[نم]\u0651/u.test(text)) weight += 1.5;
        if (idx === numWords - 1) weight += 3.5;
        if (text.length <= 3 && !/\u0651/u.test(text) && !/[\u0670\u0653]/u.test(text)) weight = Math.min(weight, 2.5);
        return weight;
      });

      const totalWeight = weights.reduce((acc, w) => acc + w, 0);
      const cumWeightBefore = weights.slice(0, wordIndex).reduce((acc, w) => acc + w, 0);
      const wordStartRatio = cumWeightBefore / totalWeight;
      const wordWeightRatio = weights[wordIndex] / totalWeight;

      const dur = audio.duration || 5;
      const leadingOffset = Math.min(0.5, dur * 0.035);
      const trailingOffset = Math.min(0.6, dur * 0.045);
      const effectiveDuration = Math.max(0.1, dur - leadingOffset - trailingOffset);
      seekSeconds = leadingOffset + wordStartRatio * effectiveDuration;
      wordDuration = Math.max(0.3, wordWeightRatio * effectiveDuration);
    }

    const playAndSliceWord = () => {
      audio.currentTime = Math.max(0, seekSeconds);
      setIsPlaying(true);
      setPlayingMode('ayah');
      setCurrentPlayingAyahNum(ayah.number);
      audio.play().then(() => {
        if ((window as any).__wordPauseTimer) {
          clearTimeout((window as any).__wordPauseTimer);
        }
        (window as any).__wordPauseTimer = setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
          }
        }, wordDuration * 1000);
      }).catch(() => {
        setIsPlaying(false);
      });
    };

    const audioUrl = ayah.audioUrl || `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${ayah.globalNumber}.mp3`;
    if (audio.src !== audioUrl) {
      audio.src = audioUrl;
      audio.load();
      audio.oncanplaythrough = () => {
        audio.oncanplaythrough = null;
        playAndSliceWord();
      };
    } else {
      playAndSliceWord();
    }

    if (soundEnabled) soundHaptics.playTap();
  };

  // Explicitly Cache Surah Audio for Offline Listening
  const handleDownloadSurahAudioOffline = async () => {
    if (!surahDetail || !surahDetail.ayahs.length) return;
    setIsCachingAudio(true);
    try {
      if ('caches' in window) {
        const cache = await caches.open('zikrmate-audio-v6');
        const urls = surahDetail.ayahs.map(
          (a) => a.audioUrl || `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${a.globalNumber}.mp3`
        );
        await Promise.all(
          urls.map(async (url) => {
            try {
              await cache.add(url);
            } catch {}
          })
        );
        setIsAudioCached(true);
      }
    } catch {}
    setIsCachingAudio(false);
  };

  // Play audio for an individual Ayah (mode = 'ayah' plays ONLY that ayah; mode = 'surah' advances sequentially)
  const playAyahAudio = (ayah: QuranAyah, mode: 'ayah' | 'surah' = 'ayah') => {
    const audio = audioRef.current;
    if (!audio) return;
    const audioUrl = ayah.audioUrl || `https://cdn.islamic.network/quran/audio/128/${selectedReciterId}/${ayah.globalNumber}.mp3`;

    if ((window as any).__wordPauseTimer) {
      clearTimeout((window as any).__wordPauseTimer);
      (window as any).__wordPauseTimer = null;
    }

    if (isPlaying && playingMode === mode && currentPlayingAyahNum === ayah.number) {
      try {
        audio.pause();
      } catch {}
      setIsPlaying(false);
      return;
    }

    try {
      audio.pause();
    } catch {}

    if (audio.src !== audioUrl) {
      audio.src = audioUrl;
      audio.preload = 'auto';
      audio.load();
    } else if (audio.ended || (audio.duration && audio.currentTime >= audio.duration)) {
      audio.currentTime = 0;
    }
    setPlayingMode(mode);
    setCurrentPlayingAyahNum(ayah.number);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          scrollToAyah(ayah.number);
          // Non-blocking offline cache after audio has already started smoothly
          if ('caches' in window) {
            setTimeout(() => {
              caches.open('zikrmate-audio-v6').then((cache) => {
                cache.add(audioUrl).catch(() => {});
              }).catch(() => {});
            }, 1000);
          }
        })
        .catch(() => {
          // Gracefully handle browser play interruption or abort
          setIsPlaying(false);
        });
    }

    // Ultra-fast Next Ayah Preloader: Preload next verse when playing full Surah so transitions have 0ms lag
    if (mode === 'surah') {
      const nextAyah = surahDetail?.ayahs.find((a) => a.number === ayah.number + 1);
      if (nextAyah?.audioUrl) {
        try {
          const pre = new Audio();
          pre.preload = 'auto';
          pre.src = nextAyah.audioUrl;
          pre.load();
          nextAudioPreloadRef.current = pre;
        } catch {}
      }
    }
  };
  playAyahAudioRef.current = playAyahAudio;

  // Play audio for entire Surah continuously from start (or resume if paused mid-surah)
  const playSurahAudio = () => {
    const audio = audioRef.current;
    if (!audio || !surahDetail) return;

    if (isPlaying && playingMode === 'surah') {
      try {
        audio.pause();
      } catch {}
      setIsPlaying(false);
      return;
    }

    if (!isPlaying && playingMode === 'surah' && currentPlayingAyahNum && audio.src) {
      if ((window as any).__wordPauseTimer) {
        clearTimeout((window as any).__wordPauseTimer);
        (window as any).__wordPauseTimer = null;
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }

    const firstAyah = surahDetail.ayahs[0];
    if (firstAyah) {
      playAyahAudio(firstAyah, 'surah');
    }
  };

  // Stop audio
  const stopAudio = () => {
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {}
    }
    setIsPlaying(false);
    setPlayingMode(null);
    setCurrentPlayingAyahNum(null);
    setAudioProgress(0);
    setAudioCurrentTime(0);
  };

  // Toggle bookmark
  const toggleBookmark = (
    surahNum: number,
    ayahNum: number,
    arabic: string,
    translation: string
  ) => {
    const sMeta = ALL_114_SURAHS.find((s) => s.number === surahNum);
    const existingIndex = bookmarks.findIndex(
      (b) => b.surahNumber === surahNum && b.ayahNumber === ayahNum
    );

    if (existingIndex >= 0) {
      setBookmarks((prev) => prev.filter((_, i) => i !== existingIndex));
    } else {
      const newBookmark: BookmarkItem = {
        surahNumber: surahNum,
        ayahNumber: ayahNum,
        surahName: sMeta?.name || '',
        surahEnglishName: sMeta?.englishName || '',
        arabicSnippet: arabic.slice(0, 60),
        translationSnippet: translation.slice(0, 80),
        timestamp: Date.now(),
      };
      setBookmarks((prev) => [newBookmark, ...prev]);
    }

    if (soundEnabled) soundHaptics.playTap();
    setActiveAyahActionMenu(null);
  };

  const isAyahBookmarked = (surahNum: number, ayahNum: number): boolean => {
    return bookmarks.some((b) => b.surahNumber === surahNum && b.ayahNumber === ayahNum);
  };

  // Open Tafsir Reader Studio
  const handleOpenTafsir = (ayah: QuranAyah) => {
    if (!surahDetail) return;
    setActiveTafsirAyah(ayah);
    setShowTafsirModal(true);
    setActiveAyahActionMenu(null);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (soundEnabled) soundHaptics.playTap();
  };

  // Close Tafsir Reader and return to Quran Reader
  const handleCloseTafsir = () => {
    setShowTafsirModal(false);
    if (soundEnabled) soundHaptics.playTap();
    if (activeTafsirAyah) {
      setTimeout(() => {
        scrollToAyah(activeTafsirAyah.number);
      }, 100);
    }
  };

  // Go to Next Ayah in Tafsir
  const handleNextTafsirAyah = () => {
    if (!surahDetail || !activeTafsirAyah) return;
    const currentIndex = surahDetail.ayahs.findIndex((a) => a.number === activeTafsirAyah.number);
    if (currentIndex >= 0 && currentIndex < surahDetail.ayahs.length - 1) {
      const nextAyah = surahDetail.ayahs[currentIndex + 1];
      setActiveTafsirAyah(nextAyah);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  // Go to Previous Ayah in Tafsir
  const handlePrevTafsirAyah = () => {
    if (!surahDetail || !activeTafsirAyah) return;
    const currentIndex = surahDetail.ayahs.findIndex((a) => a.number === activeTafsirAyah.number);
    if (currentIndex > 0) {
      const prevAyah = surahDetail.ayahs[currentIndex - 1];
      setActiveTafsirAyah(prevAyah);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  // Select Ayah by Number in Tafsir
  const handleSelectTafsirAyahNumber = (ayahNum: number) => {
    if (!surahDetail) return;
    const target = surahDetail.ayahs.find((a) => a.number === ayahNum);
    if (target) {
      setActiveTafsirAyah(target);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  // Copy Tafsir Text to Clipboard
  const handleCopyTafsirText = () => {
    if (!tafsirContent || !activeTafsirAyah || !surahDetail) return;
    const isBn = selectedLanguage === 'bn';
    const sLabel = getLocalizedSurahName(surahDetail.number, selectedLanguage);
    const textToCopy = isBn
      ? `【${tafsirContent.author}】\nসূরা ${surahDetail.englishName} (${surahDetail.name}) : আয়াত ${activeTafsirAyah.number}\n\n${activeTafsirAyah.arabic}\n\n"${activeTafsirAyah.translation}"\n\nতাফসীর ও ব্যাখ্যা:\n${tafsirContent.text}`
      : `【${tafsirContent.author}】\n${sLabel} (${surahDetail.name}) : Ayah ${activeTafsirAyah.number}\n\n${activeTafsirAyah.arabic}\n\n"${activeTafsirAyah.translation}"\n\nTafsir & Commentary:\n${tafsirContent.text}`;
    void copyToClipboard(textToCopy);
    setIsTafsirCopied(true);
    if (soundEnabled) soundHaptics.playMilestone();
    setTimeout(() => setIsTafsirCopied(false), 2200);
  };

  // Copy Ayah
  const handleCopyAyah = (ayah: QuranAyah) => {
    if (!surahDetail) return;
    const isBn = selectedLanguage === 'bn';
    let transFormatted = ayah.translation;
    if (ayah.translations && ayah.translations.length > 0) {
      transFormatted = ayah.translations.map((t) => `【${t.translator}】\n${t.text}`).join('\n\n');
    }
    const text = `${ayah.arabic}\n\n${transFormatted}\n\n[${isBn ? `সূরা ${surahDetail.englishName} : আয়াত ${ayah.number}` : `${getLocalizedSurahName(surahDetail.number, selectedLanguage)} : Ayah ${ayah.number}`}]`;
    void copyToClipboard(text);
    setCopiedAyah(ayah.number);
    setTimeout(() => setCopiedAyah(null), 2000);
    setActiveAyahActionMenu(null);
  };

  // Share Ayah
  const handleShareAyah = (ayah: QuranAyah) => {
    if (!surahDetail) return;
    const isBn = selectedLanguage === 'bn';
    let transFormatted = ayah.translation;
    if (ayah.translations && ayah.translations.length > 0) {
      transFormatted = ayah.translations.map((t) => `【${t.translator}】\n${t.text}`).join('\n\n');
    }
    const refLabel = isBn
      ? `সূরা ${surahDetail.englishName} (${ayah.number})`
      : `${getLocalizedSurahName(surahDetail.number, selectedLanguage)} (${ayah.number})`;
    const text = `${ayah.arabic}\n\n${transFormatted}\n\n- ${refLabel}`;
    if (navigator.share) {
      navigator
        .share({
          title: isBn
            ? `সূরা ${surahDetail.englishName} - আয়াত ${ayah.number}`
            : `${getLocalizedSurahName(surahDetail.number, selectedLanguage)} - Ayah ${ayah.number}`,
          text: text,
        })
        .catch(() => {
          void copyToClipboard(text);
          setCopiedAyah(ayah.number);
          setTimeout(() => setCopiedAyah(null), 2000);
        });
    } else {
      void copyToClipboard(text);
      setCopiedAyah(ayah.number);
      setTimeout(() => setCopiedAyah(null), 2000);
    }
    setActiveAyahActionMenu(null);
  };

  // Filtered Surahs List for the Directory
  const filteredSurahs = useMemo(() => {
    return ALL_114_SURAHS.filter((surah) => {
      // 1. Tab filter
      if (activeTab === 'popular' && !POPULAR_SURAHS.includes(surah.number)) return false;
      if (activeTab === 'meccan' && surah.revelationType !== 'Meccan') return false;
      if (activeTab === 'medinan' && surah.revelationType !== 'Medinan') return false;

      // 2. Juz filter
      if (selectedJuz !== 'all' && surah.startJuz !== selectedJuz) return false;

      // 3. Search text
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const numMatch = String(surah.number) === q;
        const nameMatch = surah.englishName.toLowerCase().includes(q);
        const transMatch = surah.englishNameTranslation.toLowerCase().includes(q);
        const arabicMatch = surah.name.includes(q);
        const localMeaning = (SURAH_MEANINGS[surah.number]?.[selectedLanguage] || '').toLowerCase().includes(q);
        const bnNameMatch = getLocalizedSurahName(surah.number, 'bn').toLowerCase().includes(q);
        const bnMeaningMatch = getLocalizedSurahMeaning(surah.number, 'bn').toLowerCase().includes(q);
        const currentLangNameMatch = getLocalizedSurahName(surah.number, selectedLanguage).toLowerCase().includes(q);
        const currentLangMeaningMatch = getLocalizedSurahMeaning(surah.number, selectedLanguage).toLowerCase().includes(q);
        return numMatch || nameMatch || transMatch || arabicMatch || localMeaning || bnNameMatch || bnMeaningMatch || currentLangNameMatch || currentLangMeaningMatch;
      }

      return true;
    });
  }, [activeTab, selectedJuz, searchQuery, selectedLanguage]);

  // Ayahs to display in Reader View with optional inner-search filter
  const displayedAyahs = useMemo(() => {
    if (!surahDetail) return [];
    if (!surahSearchText.trim()) return surahDetail.ayahs;

    const q = surahSearchText.toLowerCase().trim();
    return surahDetail.ayahs.filter(
      (a) =>
        String(a.number) === q ||
        a.arabic.includes(q) ||
        a.translation.toLowerCase().includes(q) ||
        (a.transliteration && a.transliteration.toLowerCase().includes(q))
    );
  }, [surahDetail, surahSearchText]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  const arabicFontClass = {
    normal: 'text-2xl sm:text-3xl leading-[2.2]',
    large: 'text-3xl sm:text-4xl leading-[2.4]',
    xl: 'text-3xl sm:text-4xl md:text-5xl leading-[2.6]',
    '2xl': 'text-4xl sm:text-5xl leading-[2.8]',
  }[fontSize];

  const prevSurahNumber = selectedSurahNumber !== null && selectedSurahNumber > 1 ? selectedSurahNumber - 1 : null;
  const nextSurahNumber = selectedSurahNumber !== null && selectedSurahNumber < 114 ? selectedSurahNumber + 1 : null;

  // --- Universal Share & Download Builders ---
  const buildSurahShareContent = (): ShareableContent | null => {
    if (!surahDetail) return null;
    const isBn = selectedLanguage === 'bn';
    const sName = getLocalizedSurahName(surahDetail.number, selectedLanguage);
    const sMeaning = getLocalizedSurahMeaning(surahDetail.number, selectedLanguage) || surahDetail.englishNameTranslation;
    const insight = getSurahInsight(
      surahDetail.number,
      getLocalizedSurahName(surahDetail.number, 'bn'),
      surahDetail.englishName
    );

    const ayahLines = surahDetail.ayahs.map((a) => {
      const tr =
        a.translations && a.translations.length > 0
          ? a.translations.map((t) => `[${t.translator}] ${t.text}`).join('\n')
          : a.translation;
      const pron = a.transliteration ? `\n(${a.transliteration})` : '';
      return `(${surahDetail.number}:${a.number}) ${a.arabic}${pron}\n${tr}`;
    });

    const introParts = [
      `${sName} (${surahDetail.name}) — ${sMeaning}`,
      `${getLocalizedRevelationType(surahDetail.revelationType, selectedLanguage)} · ${surahDetail.numberOfAyahs} ${QURAN_UI.ayahs[selectedLanguage]}`,
      insight?.coreMessageBn || insight?.coreMessageEn
        ? `${isBn ? 'মূল বিষয়বস্তু' : 'Central Theme'}: ${isBn ? insight.coreMessageBn : insight.coreMessageEn || insight.coreMessageBn}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    return {
      id: `quran-surah-${surahDetail.number}`,
      badge: isBn ? `সূরা ${surahDetail.number} · আল-কুরআনুল কারীম` : `Surah ${surahDetail.number} · Al-Quran`,
      title: `${sName} (${sMeaning})`,
      subtitle: `${surahDetail.name} · ${surahDetail.numberOfAyahs} ${QURAN_UI.ayahs[selectedLanguage]} · ${getLocalizedRevelationType(surahDetail.revelationType, selectedLanguage)}`,
      arabic: surahDetail.ayahs[0]?.arabic || surahDetail.name,
      body: ayahLines.slice(0, 3).join('\n\n'),
      meta: [
        { label: isBn ? 'সূরা নং' : 'Surah', value: String(surahDetail.number) },
        { label: isBn ? 'আয়াত' : 'Ayahs', value: String(surahDetail.numberOfAyahs) },
      ],
      fullDocumentText: [introParts, '', ...ayahLines].join('\n\n────────────────────────\n\n'),
      reference: isBn
        ? `পবিত্র কুরআন · সূরা ${sName} (${surahDetail.number}) — যিকর+`
        : `The Noble Quran · Surah ${sName} (${surahDetail.number}) — Zikr+`,
      fileNamePrefix: `ZikrPlus-Quran-Surah-${surahDetail.number}`,
    };
  };

  const buildDirectoryShareContent = (): ShareableContent => {
    const isBn = selectedLanguage === 'bn';
    if (activeTab === 'bookmarks') {
      const bmRows = bookmarks.map(
        (b, idx) =>
          `${idx + 1}. ${getLocalizedSurahName(b.surahNumber, selectedLanguage)} (${b.surahNumber}:${b.ayahNumber})\n   ${b.arabicSnippet}\n   "${b.translationSnippet}"`
      );
      return {
        id: 'quran-bookmarks-list',
        badge: isBn ? 'সংরক্ষিত কুরআনের আয়াত' : 'Quran Bookmarks',
        title: isBn ? `সংরক্ষিত আয়াতসমূহ (${bookmarks.length}টি)` : `Saved Quran Bookmarks (${bookmarks.length})`,
        arabic: 'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',
        body: bmRows.length ? bmRows.slice(0, 4).join('\n\n') : isBn ? 'এখনো কোনো আয়াত বুকমার্ক করা হয়নি।' : 'No bookmarks saved yet.',
        fullDocumentText: bmRows.join('\n\n────────────────────────\n\n'),
        reference: isBn ? 'আল-কুরআনুল কারীম — যিকর+' : 'The Noble Quran — Zikr+',
        fileNamePrefix: 'ZikrPlus-Quran-Bookmarks',
      };
    }

    const surahRows = filteredSurahs.map(
      (s) =>
        `${s.number}. ${getLocalizedSurahName(s.number, selectedLanguage)} (${s.name}) — ${getLocalizedSurahMeaning(s.number, selectedLanguage) || s.englishNameTranslation} | ${s.numberOfAyahs} ${QURAN_UI.ayahs[selectedLanguage]} · ${getLocalizedRevelationType(s.revelationType, selectedLanguage)} · Juz ${s.startJuz}`
    );
    return {
      id: `quran-directory-${activeTab}-${selectedJuz}`,
      badge: isBn ? 'আল-কুরআনুল কারীম · সূরা সূচি' : 'The Noble Quran · Surah Index',
      title: isBn
        ? `পবিত্র কুরআনের সূরাসমূহ (${filteredSurahs.length}টি)`
        : `Surah Directory (${filteredSurahs.length} Surahs)`,
      subtitle: isBn ? '১১৪টি সূরা · মাক্কী ৮৬ · মাদানী ২৮' : '114 Surahs · 86 Meccan · 28 Medinan',
      arabic: 'الْقُرْآنُ الْكَرِيمُ',
      body: surahRows.slice(0, 6).join('\n'),
      meta: [
        { label: isBn ? 'মোট সূরা' : 'Surahs', value: String(filteredSurahs.length) },
        { label: isBn ? 'পাড়া/জুয' : 'Juz', value: selectedJuz === 'all' ? '1–30' : String(selectedJuz) },
      ],
      fullDocumentText: surahRows.join('\n'),
      reference: isBn ? 'আল-কুরআনুল কারীম — যিকর+' : 'The Noble Quran — Zikr+',
      fileNamePrefix: 'ZikrPlus-Quran-Surah-Directory',
    };
  };

  const buildTopicsDirectoryShareContent = (): ShareableContent => {
    const isBn = selectedLanguage === 'bn';
    const lines = topicsDb.map((t, idx) => {
      const name = getLocalizedTopicName(t.nameBn, t.nameEn, selectedLanguage);
      const cat = getLocalizedTopicCategory(t.categoryBn || '', selectedLanguage);
      return `${idx + 1}. ${name} (${t.nameAr}) — [${cat}] (${t.ayahs.length} Ayahs, ${t.hadiths.length} Hadiths)`;
    });
    return {
      id: 'quran-topics-directory',
      badge: isBn ? 'বিষয়ভিত্তিক কুরআন ও হাদিস' : 'Topic-Wise Quran & Hadith',
      title: isBn
        ? `বিষয়ভিত্তিক আয়াত-হাদীস সূচিপত্র (${topicsDb.length}টি)`
        : `Subject-Wise Quran & Hadith Index (${topicsDb.length})`,
      arabic: 'هَذَا بَيَانٌ لِّلنَّاسِ وَهُدًى وَمَوْعِظَةٌ لِّلْمُتَّقِينَ',
      body: lines.slice(0, 6).join('\n'),
      fullDocumentText: lines.join('\n'),
      reference: isBn ? 'পবিত্র কুরআন ও সহীহ হাদীস সংকলন — যিকর+' : 'Quran & Sahih Hadith Directory — Zikr+',
      fileNamePrefix: 'ZikrPlus-Quran-Topics-Index',
    };
  };

  const buildTopicDetailShareContent = (topic: QuranTopicItem): ShareableContent => {
    const isBn = selectedLanguage === 'bn';
    const tName = getLocalizedTopicName(topic.nameBn, topic.nameEn, selectedLanguage);
    const tDesc = getLocalizedTopicDesc(topic.descriptionBn, topic.descriptionEn, topic.nameBn, topic.nameEn, selectedLanguage);
    const ayahsText = topic.ayahs
      .map((a, idx) => {
        const sName = isBn ? a.surahNameBn : getLocalizedSurahName(a.surahNumber, selectedLanguage);
        const trans = isBn ? a.translationBn : a.translationEn;
        const takeaway = isBn ? a.themeNoteBn : (a.themeNoteEn || getLocalizedTakeaway(a.themeNoteBn, selectedLanguage));
        return `${idx + 1}. ${sName} (${a.surahNumber}:${a.ayahNumber})\n${a.arabic}\n${trans}${takeaway ? `\n❖ ${isBn ? 'শিক্ষা' : 'Key Lesson'}: ${takeaway}` : ''}`;
      })
      .join('\n\n');
    const hadithsText = topic.hadiths
      .map((h, idx) => {
        const nar = isBn ? h.narratorBn : h.narratorEn || h.narratorBn;
        const tr = isBn ? h.translationBn : h.translationEn || h.translationBn;
        const ref = getLocalizedHadithRef(h.referenceBn, selectedLanguage);
        const gr = h.gradeBn ? getLocalizedHadithGrade(h.gradeBn, selectedLanguage) : '';
        return `${idx + 1}. ${nar}${h.arabic ? `\n${h.arabic}` : ''}\n"${tr}"\n— ${ref}${gr ? ` (${gr})` : ''}`;
      })
      .join('\n\n');

    const fullDoc = [
      `${tName} (${topic.nameAr})`,
      tDesc,
      '',
      `❖ ${isBn ? 'পবিত্র কুরআনের আয়াতসমূহ' : 'Quranic Verses'} (${topic.ayahs.length})`,
      ayahsText,
      topic.hadiths.length ? `\n❖ ${isBn ? 'সংশ্লিষ্ট সহীহ হাদীস শরীফ' : 'Related Sahih Hadith'} (${topic.hadiths.length})\n${hadithsText}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    return {
      id: `quran-topic-${topic.id}`,
      badge: getLocalizedTopicCategory(topic.categoryBn || '', selectedLanguage) || (isBn ? 'বিষয়ভিত্তিক আয়াত' : 'Topic Verses'),
      title: tName,
      subtitle: `${topic.ayahs.length} ${isBn ? 'আয়াত' : 'Verses'} · ${topic.hadiths.length} ${isBn ? 'সহীহ হাদীস' : 'Hadiths'}`,
      arabic: topic.ayahs[0]?.arabic || topic.nameAr,
      body: tDesc ? `${tDesc}\n\n${ayahsText.split('\n\n')[0] || ''}` : ayahsText.split('\n\n')[0] || '',
      meta: [
        { label: isBn ? 'আয়াত' : 'Ayahs', value: String(topic.ayahs.length) },
        { label: isBn ? 'হাদীস' : 'Hadiths', value: String(topic.hadiths.length) },
      ],
      fullDocumentText: fullDoc,
      reference: isBn ? 'বিষয়ভিত্তিক কুরআন ও সহীহ হাদীস — যিকর+' : 'Subject-Wise Quran & Hadith — Zikr+',
      fileNamePrefix: `ZikrPlus-Topic-${topic.id}`,
    };
  };

  const buildTafsirShareContent = (): ShareableContent | null => {
    if (!surahDetail || !activeTafsirAyah) return null;
    const isBn = selectedLanguage === 'bn';
    const sLabel = getLocalizedSurahName(surahDetail.number, selectedLanguage);
    const author = tafsirContent?.author || (isBn ? 'তাফসীর ইবনে কাছীর' : 'Tafsir Ibn Kathir');
    const translation =
      surahDetail.ayahs.find((a) => a.number === activeTafsirAyah.number)?.translation ||
      activeTafsirAyah.translation;
    const bodyText = tafsirContent?.text || translation;
    return {
      id: `quran-tafsir-${surahDetail.number}-${activeTafsirAyah.number}-${selectedTafsirId}`,
      badge: author,
      title: isBn
        ? `${sLabel} — আয়াত ${activeTafsirAyah.number}-এর তাফসীর`
        : `${sLabel} — Tafsir of Ayah ${activeTafsirAyah.number}`,
      subtitle: `${surahDetail.name} (${surahDetail.number}:${activeTafsirAyah.number})`,
      arabic: activeTafsirAyah.arabic,
      body: `"${translation}"\n\n${bodyText}`,
      meta: [
        { label: isBn ? 'সূরা ও আয়াত' : 'Ref', value: `${surahDetail.number}:${activeTafsirAyah.number}` },
        { label: isBn ? 'তাফসীর' : 'Edition', value: author },
      ],
      fullDocumentText: [
        `${author}`,
        `${sLabel} (${surahDetail.name}) — ${isBn ? 'আয়াত' : 'Ayah'} ${activeTafsirAyah.number}`,
        '',
        activeTafsirAyah.arabic,
        `"${translation}"`,
        '',
        `❖ ${isBn ? 'বিস্তারিত তাফসীর ও ব্যাখ্যা' : 'Detailed Tafsir & Commentary'}:`,
        bodyText,
      ].join('\n\n'),
      reference: `${author} · ${sLabel} (${surahDetail.number}:${activeTafsirAyah.number})`,
      fileNamePrefix: `ZikrPlus-Tafsir-${surahDetail.number}-${activeTafsirAyah.number}`,
    };
  };

  const surahSwipe = useHorizontalSwipe({
    enabled: selectedSurahNumber !== null && !showTafsirModal && !showDetailsModal && !cardModalAyah,
    canSwipeLeft: nextSurahNumber !== null,
    canSwipeRight: prevSurahNumber !== null,
    onSwipeLeft: () => {
      if (nextSurahNumber !== null) {
        if (soundEnabled) soundHaptics.playTap();
        loadSurah(nextSurahNumber);
      }
    },
    onSwipeRight: () => {
      if (prevSurahNumber !== null) {
        if (soundEnabled) soundHaptics.playTap();
        loadSurah(prevSurahNumber);
      }
    },
  });

  return (
    <div className="space-y-4 pb-24 animate-in fade-in duration-300">
      {/* ======================================================== */}
      {/* 1. READER VIEW (When a Surah is selected)                */}
      {/* ======================================================== */}
      {selectedSurahNumber !== null ? (
        <div
          {...surahSwipe.touchHandlers}
          style={
            surahSwipe.swipeOffset !== 0
              ? { transform: `translateX(${surahSwipe.swipeOffset * 0.35}px)`, transition: 'none' }
              : { transition: 'transform 180ms ease-out' }
          }
          className="space-y-4 relative"
        >
          <SwipeFloatingFeedback
            swipeDirection={surahSwipe.swipeDirection}
            isReadyToTrigger={surahSwipe.isReadyToTrigger}
            canSwipeLeft={nextSurahNumber !== null}
            canSwipeRight={prevSurahNumber !== null}
            prevLabel={prevSurahNumber ? `${prevSurahNumber}. ${getLocalizedSurahName(prevSurahNumber, selectedLanguage)}` : undefined}
            nextLabel={nextSurahNumber ? `${nextSurahNumber}. ${getLocalizedSurahName(nextSurahNumber, selectedLanguage)}` : undefined}
            selectedLanguage={selectedLanguage}
          />
          {/* SIMPLE FLAT SURAH READING HEADER */}
          <div
            className={`sticky top-0 z-40 border-b backdrop-blur-md px-1 py-2.5 flex items-center justify-between gap-2 transition-colors ${
              isDay
                ? 'bg-[#F4FAF7]/95 border-[#dcebe8] text-slate-900'
                : 'bg-[#04171d]/95 border-[#163640] text-white'
            }`}
          >
            {/* Left: Back Arrow */}
            <button
              onClick={() => stepBackOr(closeActiveSurah)}
              className={`p-2 rounded-lg border active:scale-95 transition cursor-pointer flex items-center justify-center shrink-0 ${
                isDay
                  ? 'bg-white border-slate-200 text-[#006747] hover:bg-emerald-50'
                  : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:bg-[#132634]'
              }`}
              title={selectedLanguage === 'bn' ? 'সূরা তালিকায় ফিরে যান' : 'Back to Surah List'}
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Center: Surah Title & Metadata */}
            <div
              className="flex-1 flex flex-col items-center justify-center text-center cursor-pointer min-w-0 px-1"
              onClick={() => setShowDetailsModal(true)}
              title={selectedLanguage === 'bn' ? 'সূরার বিস্তারিত ও ফজিলত দেখুন' : 'View Surah Details'}
            >
              <div className="flex items-center gap-1.5 min-w-0 max-w-full">
                <span className="text-amber-500 text-xs shrink-0">✦</span>
                <h2
                  className={`text-base sm:text-lg font-black tracking-tight truncate ${
                    isDay ? 'text-[#006747]' : 'text-white'
                  }`}
                >
                  {selectedSurahNumber ? getLocalizedSurahName(selectedSurahNumber, selectedLanguage) : (surahDetail ? surahDetail.englishName : 'Surah')}
                </h2>
              </div>
              <div
                className={`text-[11px] sm:text-xs font-medium flex items-center gap-1.5 flex-wrap justify-center mt-0.5 leading-none ${
                  isDay ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {surahDetail?.name && (
                  <span
                    className={`font-arabic text-xs sm:text-sm font-bold ${
                      isDay ? 'text-amber-700' : 'text-amber-300'
                    }`}
                  >
                    {surahDetail.name}
                  </span>
                )}
                {selectedSurahNumber && (
                  <>
                    <span className="opacity-50">•</span>
                    <span>{getLocalizedSurahMeaning(selectedSurahNumber, selectedLanguage)}</span>
                  </>
                )}
                <span className="opacity-50">•</span>
                <span className={`font-mono font-bold ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}>
                  {surahDetail
                    ? `${surahDetail.numberOfAyahs} ${QURAN_UI.ayahs[selectedLanguage]}`
                    : '...'}
                </span>
              </div>
            </div>

            {/* Right: Search Icon */}
            <div className="flex items-center gap-1.5 shrink-0">

              <button
                onClick={() => setIsSurahSearchOpen(!isSurahSearchOpen)}
                className={`p-1.5 rounded-lg border active:scale-95 transition cursor-pointer ${
                  isDay
                    ? 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-[#006747]'
                    : 'bg-[#0e1c26] border-[#1a3342] text-emerald-200 hover:bg-[#132634]'
                }`}
                title="Search Verses"
              >
                <Search className="w-4 h-4" />
              </button>

              {surahDetail && (
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => {
                    const data = buildSurahShareContent();
                    if (!data) return;
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('share');
                    setShareModalContent(data);
                  }}
                  onDownload={() => {
                    const data = buildSurahShareContent();
                    if (!data) return;
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('download');
                    setShareModalContent(data);
                  }}
                />
              )}
            </div>
          </div>

          {/* Direct Surah Quick-Switcher & Swipe Hint Strip */}
          <QuickReaderSwitcherStrip
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            hasPrev={prevSurahNumber !== null}
            hasNext={nextSurahNumber !== null}
            prevLabel={prevSurahNumber ? `${prevSurahNumber}. ${getLocalizedSurahName(prevSurahNumber, selectedLanguage)}` : null}
            nextLabel={nextSurahNumber ? `${nextSurahNumber}. ${getLocalizedSurahName(nextSurahNumber, selectedLanguage)}` : null}
            onPrev={() => {
              if (prevSurahNumber !== null) {
                if (soundEnabled) soundHaptics.playTap();
                loadSurah(prevSurahNumber);
              }
            }}
            onNext={() => {
              if (nextSurahNumber !== null) {
                if (soundEnabled) soundHaptics.playTap();
                loadSurah(nextSurahNumber);
              }
            }}
          />

          {/* Quick Reciter Switcher Dropdown */}
          {showReciterPicker && (
            <div
              className={`p-4 rounded-2xl border shadow-xl space-y-3 animate-in fade-in slide-in-from-top-2 max-h-[80vh] overflow-y-auto ${
                isDay
                  ? 'bg-white border-[#dcebe8] text-slate-800'
                  : 'bg-[#0e1c26] border-[#1a3342] text-white'
              }`}
            >
              <div
                className={`text-xs font-bold flex items-center justify-between ${
                  isDay ? 'text-[#005a3e]' : 'text-[#10b981]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-[#10b981]" />
                  <span>{selectedLanguage === 'bn' ? 'বিশ্বখ্যাত ক্বারী (তিলাওয়াতকারী) নির্বাচন' : 'Select World-Renowned Reciter'} ({QURAN_RECITERS.length})</span>
                </div>
                <button onClick={() => setShowReciterPicker(false)} className="text-slate-400 hover:text-white p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Reciter Search Bar */}
              <div className={`p-2 rounded-xl border flex items-center gap-2 ${isDay ? 'bg-[#f1f8f6] border-[#d0ece7]' : 'bg-[#07131b] border-[#162c3a]'}`}>
                <Search className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                <input
                  type="text"
                  placeholder={selectedLanguage === 'bn' ? 'ক্বারীর নাম খুঁজুন (যেমন: Sudais, Minshawi, Dosari...)' : 'Search reciter name (e.g. Sudais, Minshawi, Dosari...)'}
                  value={reciterSearchQuery}
                  onChange={(e) => setReciterSearchQuery(e.target.value)}
                  className={`w-full bg-transparent text-xs font-semibold focus:outline-none ${isDay ? 'text-slate-800 placeholder-slate-400' : 'text-white placeholder-slate-500'}`}
                />
                {reciterSearchQuery && (
                  <button onClick={() => setReciterSearchQuery('')} className="p-1 text-slate-400 hover:text-white">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[10px]">
                {[
                  { id: 'all', label: selectedLanguage === 'bn' ? 'সকল ক্বারী' : 'All Reciters' },
                  { id: 'makkah', label: selectedLanguage === 'bn' ? '🕋 হারামাইন ক্বারীগণ' : '🕋 Haramain Imams' },
                  { id: 'egypt', label: selectedLanguage === 'bn' ? '🇪🇬 মিশরীয় তাজবীদ' : '🇪🇬 Egypt Masters' },
                  { id: 'melodic', label: selectedLanguage === 'bn' ? '🎵 সুমধুর ও সুরেল' : '🎵 Melodic & Soothing' },
                  { id: 'slow', label: selectedLanguage === 'bn' ? '📖 ধীরগতির তাজবীদ' : '📖 Slow / Memorization' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setReciterCategoryFilter(cat.id as any)}
                    className={`px-2.5 py-1 rounded-xl font-bold whitespace-nowrap border transition active:scale-95 cursor-pointer ${
                      reciterCategoryFilter === cat.id
                        ? 'bg-[#006747] text-white border-[#006747] shadow-sm'
                        : isDay
                        ? 'bg-[#edf5f4] text-[#133e42] border-[#d2ece9] hover:bg-[#d8ece9]'
                        : 'bg-[#07131b] text-slate-400 border-[#162c3a] hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Reciters List Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                {QURAN_RECITERS.filter((reciter) => {
                  const q = reciterSearchQuery.toLowerCase().trim();
                  const matchesSearch =
                    !q ||
                    reciter.name.toLowerCase().includes(q) ||
                    reciter.arabicName.includes(q) ||
                    reciter.subtext.toLowerCase().includes(q);
                  const matchesCat =
                    reciterCategoryFilter === 'all' || reciter.category === reciterCategoryFilter;
                  return matchesSearch && matchesCat;
                }).map((reciter) => {
                  const isSelected = selectedReciterId === reciter.id;
                  return (
                    <button
                      key={reciter.id}
                      onClick={() => {
                        setSelectedReciterId(reciter.id);
                        setShowReciterPicker(false);
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-between gap-2 border transition active:scale-95 cursor-pointer text-left ${
                        isSelected
                          ? isDay
                            ? 'bg-[#006747] text-white border-[#006747] shadow-md'
                            : 'bg-[#006747] text-white border-[#288a91] shadow-md'
                          : isDay
                          ? 'bg-[#edf5f4] border-[#d2ece9] text-[#133e42] hover:bg-[#d8ece9]'
                          : 'bg-[#0a1620] border-[#162c3a] text-[#94a3b8] hover:text-white hover:bg-[#102330]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="truncate font-bold flex items-center gap-1.5">
                          <span>{reciter.name}</span>
                        </div>
                        <div className="text-[10px] opacity-80 font-arabic truncate dir-rtl">{reciter.arabicName}</div>
                        <div className="text-[9px] opacity-70 truncate">{reciter.subtext}</div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 shrink-0 text-[#10b981]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Language Switcher Dropdown */}
          {showLanguagePicker && (
            <div
              className={`p-3.5 rounded-2xl border shadow-xl space-y-2.5 animate-in fade-in slide-in-from-top-2 ${
                isDay
                  ? 'bg-white border-[#dcebe8] text-slate-800'
                  : 'bg-[#0e1c26] border-[#1a3342] text-white'
              }`}
            >
              <div
                className={`text-[11px] font-bold flex items-center justify-between ${
                  isDay ? 'text-[#005a3e]' : 'text-[#10b981]'
                }`}
              >
                <span>{selectedLanguage === 'bn' ? 'কুরআনের ভাষা বেছে নিন' : 'Select Quran Language'}</span>
                <button onClick={() => setShowLanguagePicker(false)} className="text-slate-400 hover:text-white p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition active:scale-95 cursor-pointer ${
                      selectedLanguage === lang.code
                        ? isDay
                          ? 'bg-[#006747] text-white border-[#006747] shadow-md'
                          : 'bg-[#006747] text-white border-[#288a91] shadow-md'
                        : isDay
                        ? 'bg-[#edf5f4] border-[#d2ece9] text-[#133e42] hover:bg-[#d8ece9]'
                        : 'bg-[#0a1620] border-[#162c3a] text-[#94a3b8] hover:text-white hover:bg-[#102330]'
                    }`}
                  >
                    <span className="text-base">{lang.flag}</span>
                    <span className="truncate">{lang.nativeName}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Search Inside Surah Pop-down */}
          {isSurahSearchOpen && (
            <div
              className={`p-3 rounded-2xl border shadow-lg flex items-center gap-2 ${
                isDay ? 'bg-white border-[#dcebe8]' : 'bg-[#0e1c26] border-[#1a3342]'
              }`}
            >
              <Search className="w-4 h-4 text-[#10b981] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder={
                  selectedLanguage === 'bn'
                    ? 'আয়াত নং বা বাংলা/আরবি শব্দ লিখুন...'
                    : 'Search verse number or text...'
                }
                value={surahSearchText}
                onChange={(e) => setSurahSearchText(e.target.value)}
                className={`flex-1 bg-transparent text-xs font-semibold focus:outline-none ${
                  isDay ? 'text-slate-800 placeholder-slate-400' : 'text-white placeholder-[#64748b]'
                }`}
              />
              {surahSearchText && (
                <button onClick={() => setSurahSearchText('')} className="p-1 text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* Audio Playing Tracker Line */}
          {isPlaying && (
            <div
              className={`px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-xs border ${
                isDay
                  ? 'bg-emerald-50/90 border-emerald-200 text-[#006747]'
                  : 'bg-[#0b232c] border-[#1a3f4c] text-emerald-200'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                <span className="font-bold truncate">
                  {playingMode === 'ayah'
                    ? `${selectedLanguage === 'bn' ? 'তিলাওয়াত: আয়াত' : 'Reciting: Ayah'} ${currentPlayingAyahNum}`
                    : `${selectedLanguage === 'bn' ? 'পূর্ণ সূরা তিলাওয়াত:' : 'Surah Recitation:'} ${surahDetail?.englishName}`}
                </span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <span className={`text-[11px] font-mono font-bold ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}>
                  {formatTime(audioCurrentTime)} / {formatTime(audioDuration || 0)}
                </span>
                <button
                  onClick={stopAudio}
                  className={`p-1.5 rounded-lg border cursor-pointer active:scale-95 ${
                    isDay
                      ? 'bg-white border-emerald-200 text-[#006747] hover:bg-emerald-100'
                      : 'bg-[#11313d] border-[#1f5162] text-white hover:bg-[#17404f]'
                  }`}
                >
                  <Pause className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </div>
          )}

          {/* TOP OPTIONS BAR (Tafsir, Word-by-word, Play Audio, AutoScroll, Details - beautifully positioned at top as requested) */}
          <div
            className={`p-3 rounded-2xl border shadow-xl flex items-center justify-between gap-1 overflow-x-auto scrollbar-none ${
              isDay
                ? 'bg-white border-[#dcebe8] text-slate-800'
                : 'bg-[#0e1c26] border-[#1a3342] text-slate-200'
            }`}
          >
            {/* 1. Nurani Quran Mode Toggle */}
            <button
              onClick={() => {
                setIsNuraniMode(!isNuraniMode);
                if (soundEnabled) soundHaptics.playTap();
              }}
              title={selectedLanguage === 'bn' ? 'নূরানী হাফেজি কুরআন পঠন মোড অন/অফ করুন' : 'Toggle Nurani Hafezi Quran Mode'}
              className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl transition cursor-pointer shrink-0 min-w-[64px] ${
                isNuraniMode
                  ? isDay ? 'text-amber-800 font-extrabold' : 'text-amber-300 font-extrabold'
                  : isDay ? 'hover:bg-amber-50 text-amber-900/80' : 'hover:bg-[#1a170e] text-amber-400/80'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center relative ${
                isNuraniMode
                  ? 'bg-amber-400 text-black shadow-md ring-2 ring-amber-400/40 font-black'
                  : isDay ? 'bg-amber-100 text-amber-800' : 'bg-amber-500/15 text-amber-300'
              }`}>
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold whitespace-nowrap">
                {selectedLanguage === 'bn' ? (isNuraniMode ? 'নূরানী কুরআন ON' : 'নূরানী কুরআন') : (isNuraniMode ? 'Nurani ON' : 'Nurani Mode')}
              </span>
            </button>

            {/* 2. Word-by-Word Toggle */}
            <button
              onClick={() => {
                setWordByWordMode(!wordByWordMode);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl transition cursor-pointer shrink-0 min-w-[64px] ${
                !wordByWordMode
                  ? isDay ? 'text-[#006747] font-extrabold' : 'text-[#10b981] font-extrabold'
                  : isDay ? 'hover:bg-slate-100 text-slate-700' : 'hover:bg-[#152a36] text-slate-300'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isDay ? 'bg-[#edf5f4] text-[#006747]' : 'bg-[#152e3c] text-[#10b981]'}`}>
                <Book className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold whitespace-nowrap">
                {wordByWordMode ? (selectedLanguage === 'bn' ? 'শব্দে শব্দে' : 'Word by word') : (selectedLanguage === 'bn' ? 'শব্দ ছাড়া' : 'Without word')}
              </span>
            </button>

            {/* 3. Prominent Circular Play Audio Button */}
            <button
              onClick={playSurahAudio}
              className="flex flex-col items-center justify-center transition active:scale-95 cursor-pointer shrink-0 px-2"
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center shadow-lg border-2 cursor-pointer ${
                  isDay
                    ? 'bg-[#006747] hover:bg-[#154f53] text-white border-white'
                    : 'bg-[#006747] hover:bg-[#154f53] text-white border-[#10b981]/40'
                }`}
              >
                {isPlaying && playingMode === 'surah' ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </div>
              <span className={`text-[10px] font-bold mt-0.5 ${isDay ? 'text-[#006747]' : 'text-[#10b981]'}`}>
                {isPlaying && playingMode === 'surah' ? (selectedLanguage === 'bn' ? 'থামান' : 'Pause') : (selectedLanguage === 'bn' ? 'অডিও শুনুন' : 'Play Audio')}
              </span>
            </button>

            {/* 4. AutoScroll Toggle */}
            <div className="flex flex-col items-center justify-center shrink-0 min-w-[64px]">
              <button
                onClick={() => {
                  setAutoScroll(!autoScroll);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`flex flex-col items-center justify-center gap-1 p-1.5 rounded-xl transition cursor-pointer ${
                  autoScroll
                    ? isDay ? 'text-[#006747]' : 'text-[#10b981]'
                    : 'text-slate-400'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center relative ${
                  autoScroll 
                    ? isDay ? 'bg-[#edf5f4] text-[#006747] ring-2 ring-[#006747]/30' : 'bg-[#152e3c] text-[#10b981] ring-2 ring-[#10b981]/30' 
                    : isDay ? 'bg-slate-100 text-slate-400' : 'bg-[#152a36] text-slate-500'
                }`}>
                  <RotateCcw className={`w-4 h-4 ${autoScroll ? 'animate-spin-slow' : ''}`} />
                </div>
                <span className="text-[10px] font-bold whitespace-nowrap">
                  AutoScroll: {autoScroll ? 'ON' : 'OFF'}
                </span>
              </button>

              {autoScroll && (
                <button
                  onClick={() => {
                    const next = autoScrollSpeed === 'normal' ? 'fast' : autoScrollSpeed === 'fast' ? 'slow' : 'normal';
                    setAutoScrollSpeed(next);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`mt-0.5 px-2 py-0.5 rounded-full text-[9.5px] font-extrabold transition active:scale-95 cursor-pointer border shadow-2xs flex items-center gap-1 ${
                    autoScrollSpeed === 'slow'
                      ? 'bg-sky-500/15 border-sky-400/40 text-sky-600 dark:text-sky-300 hover:bg-sky-500/25'
                      : autoScrollSpeed === 'fast'
                      ? 'bg-amber-500/15 border-amber-400/40 text-amber-600 dark:text-amber-300 hover:bg-amber-500/25'
                      : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25'
                  }`}
                  title={selectedLanguage === 'bn' ? 'গতি পরিবর্তন করুন (ধীর / স্বাভাবিক / দ্রুত)' : 'Change Speed (Slow / Normal / Fast)'}
                >
                  {autoScrollSpeed === 'slow'
                    ? (selectedLanguage === 'bn' ? '🐢 ধীর' : 'Slow')
                    : autoScrollSpeed === 'fast'
                    ? (selectedLanguage === 'bn' ? '⚡ দ্রুত' : 'Fast')
                    : (selectedLanguage === 'bn' ? '📖 স্বাভাবিক' : 'Normal')}
                </button>
              )}
            </div>

            {/* 5. Others Button (Renamed from Details to Others, opening Others Modal containing all secondary options) */}
            <button
              onClick={() => {
                setShowOthersModal(true);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`flex flex-col items-center justify-center gap-1 p-2 rounded-xl transition cursor-pointer shrink-0 min-w-[64px] ${
                isDay ? 'hover:bg-slate-100 text-slate-700' : 'hover:bg-[#152a36] text-slate-300'
              }`}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isDay ? 'bg-indigo-100 text-indigo-700' : 'bg-indigo-500/15 text-indigo-400'}`}>
                <LayoutGrid className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold whitespace-nowrap">
                {selectedLanguage === 'bn' ? 'অন্যান্য' : 'Others'}
              </span>
            </button>
          </div>

          {/* Surah Insight, Fojilot & Sabun Nuzul Card */}
          {selectedSurahNumber !== null && (() => {
            const insight = getSurahInsight(
              selectedSurahNumber,
              surahDetail ? surahDetail.name : (ALL_114_SURAHS[selectedSurahNumber - 1]?.name || 'Surah'),
              surahDetail ? surahDetail.englishName : (ALL_114_SURAHS[selectedSurahNumber - 1]?.englishName || 'Surah')
            );
            return (
              <div
                className={`p-4 sm:p-5 rounded-[26px] border shadow-xl transition-all duration-300 ${
                  isDay
                    ? 'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50 border-emerald-200 text-slate-900'
                    : 'bg-gradient-to-br from-[#0c262d] via-[#091e24] to-[#07171c] border-[#16424b] text-white shadow-black/60'
                } ${isInsightExpanded ? 'space-y-4' : ''}`}
              >
                {/* Upper Header Part (Always Visible) */}
                <div
                  onClick={() => {
                    setIsInsightExpanded(!isInsightExpanded);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`flex items-center justify-between gap-3 cursor-pointer select-none ${
                    isInsightExpanded ? 'pb-3 border-b border-emerald-500/20' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-sm shrink-0">
                      ✨
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-black text-emerald-600 dark:text-emerald-400 truncate">
                        {selectedLanguage === 'bn' ? 'সূরা পরিচিতি, ফজিলাত ও পটভূমি' : 'Surah Virtues, Context & Topics'}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-teal-300/80 truncate">
                        {selectedLanguage === 'bn' ? 'এই সূরার অবতীর্ণ হওয়ার ইতিহাস ও বিশেষ গুরুত্ব' : 'Significance and revelation context'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 text-[10px] font-bold font-mono">
                      {ALL_114_SURAHS[selectedSurahNumber - 1]?.revelationType || 'Meccan'}
                    </span>

                    {/* Expand / Collapse Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsInsightExpanded(!isInsightExpanded);
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all active:scale-95 cursor-pointer ${
                        isInsightExpanded
                          ? isDay
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                            : 'bg-[#10b981] text-black border-[#10b981] font-extrabold shadow-md'
                          : isDay
                          ? 'bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-100 shadow-sm'
                          : 'bg-[#081a20] border-teal-800/60 text-emerald-300 hover:bg-[#0e2a33]'
                      }`}
                    >
                      <span>
                        {isInsightExpanded
                          ? selectedLanguage === 'bn'
                            ? 'সংক্ষিপ্ত করুন'
                            : 'Hide'
                          : selectedLanguage === 'bn'
                          ? 'বিস্তারিত দেখুন'
                          : 'Show Details'}
                      </span>
                      {isInsightExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Lower Content Part (Only Visible when Expanded) */}
                {isInsightExpanded && (
                  <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                    {/* 1. Central Core Message (if present) */}
                    {(selectedLanguage === 'bn' ? insight.coreMessageBn : insight.coreMessageEn) && (
                      <div className={`p-3.5 rounded-2xl border ${isDay ? 'bg-emerald-50/80 border-emerald-200/80 text-emerald-900' : 'bg-[#0b242a] border-emerald-500/30 text-emerald-100'}`}>
                        <strong className="text-emerald-700 dark:text-emerald-300 font-extrabold flex items-center gap-1.5 text-xs mb-1">
                          <span>🎯</span>
                          <span>{selectedLanguage === 'bn' ? 'সূরার মূল বাণী ও বার্তা:' : 'Core Central Message:'}</span>
                        </strong>
                        <p className="text-xs leading-relaxed font-medium">
                          {selectedLanguage === 'bn' ? insight.coreMessageBn : insight.coreMessageEn}
                        </p>
                      </div>
                    )}

                    {/* 2. Grid of Virtues (Fojilot) and Shan-e-Nuzul */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                      <div className={`p-3.5 rounded-2xl border ${isDay ? 'bg-white/80 border-emerald-100' : 'bg-[#081a20] border-teal-900/40'}`}>
                        <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                          <strong className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                            <span>🌟</span>
                            <span>{selectedLanguage === 'bn' ? 'ফজিলাত ও বিশেষ বরকত:' : 'Virtues & Benefits:'}</span>
                          </strong>
                          {insight.referenceBn && (
                            <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                              <span>📖</span>
                              <span>{selectedLanguage === 'bn' ? insight.referenceBn : (insight.referenceEn || insight.referenceBn)}</span>
                            </span>
                          )}
                        </div>
                        <p className="opacity-90 leading-relaxed">{selectedLanguage === 'bn' ? insight.fojilotBn : insight.fojilotEn}</p>
                      </div>

                      <div className={`p-3.5 rounded-2xl border ${isDay ? 'bg-white/80 border-emerald-100' : 'bg-[#081a20] border-teal-900/40'}`}>
                        <strong className="text-amber-600 dark:text-amber-400 block mb-1.5 font-bold flex items-center gap-1">
                          <span>📜</span>
                          <span>{selectedLanguage === 'bn' ? 'নাজিল হওয়ার পটভূমি (শানে নুযুল):' : 'Context of Revelation (Sabun Nuzul):'}</span>
                        </strong>
                        <p className="opacity-90 leading-relaxed">{selectedLanguage === 'bn' ? insight.sabunNuzulBn : insight.sabunNuzulEn}</p>
                      </div>
                    </div>

                    {/* 3. Historical Context & Background (if present) */}
                    {(selectedLanguage === 'bn' ? insight.historicalContextBn : insight.historicalContextEn) && (
                      <div className={`p-3.5 rounded-2xl border ${isDay ? 'bg-amber-50/60 border-amber-200/60 text-amber-950' : 'bg-[#181a14] border-amber-500/20 text-amber-100'}`}>
                        <strong className="text-amber-700 dark:text-amber-300 block mb-1 font-bold text-xs flex items-center gap-1">
                          <span>🏛️</span>
                          <span>{selectedLanguage === 'bn' ? 'ঐতিহাসিক পটভূমি ও পরিবেশ:' : 'Historical Background:'}</span>
                        </strong>
                        <p className="text-xs leading-relaxed opacity-90">
                          {selectedLanguage === 'bn' ? insight.historicalContextBn : insight.historicalContextEn}
                        </p>
                      </div>
                    )}

                    {/* 4. Actionable Key Life Lessons (if present) */}
                    {((selectedLanguage === 'bn' ? insight.keyLessonsBn : insight.keyLessonsEn) || []).length > 0 && (
                      <div className={`p-3.5 rounded-2xl border ${isDay ? 'bg-teal-50/70 border-teal-100 text-teal-950' : 'bg-[#061e22] border-teal-800/40 text-teal-100'}`}>
                        <strong className="text-teal-700 dark:text-teal-300 block mb-2 font-bold text-xs flex items-center gap-1">
                          <span>💡</span>
                          <span>{selectedLanguage === 'bn' ? 'জীবনমুখী শিক্ষা ও আমল:' : 'Actionable Key Takeaways:'}</span>
                        </strong>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {((selectedLanguage === 'bn' ? insight.keyLessonsBn : insight.keyLessonsEn) || []).map((lesson, lIdx) => (
                            <div key={lIdx} className="flex items-start gap-1.5 opacity-90">
                              <span className="text-emerald-500 font-black shrink-0 mt-0.5">•</span>
                              <span className="leading-snug">{lesson}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 5. Important Topics Covered */}
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 dark:text-teal-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <span>📌</span>
                        <span>{selectedLanguage === 'bn' ? 'গুরুত্বপূর্ণ আলোচ্য বিষয়সমূহ:' : 'Important Topics Covered:'}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(selectedLanguage === 'bn' ? insight.importantTopicsBn : insight.importantTopicsEn).map((topic, tIdx) => (
                          <span
                            key={tIdx}
                            className={`px-3 py-1 rounded-xl text-xs font-semibold border ${
                              isDay
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-teal-950/40 text-emerald-300 border-teal-800/40'
                            }`}
                          >
                            ✓ {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Bismillah Calligraphy Card (Matching Home Page Theme) */}
          {surahDetail && surahDetail.number !== 9 && surahDetail.number !== 1 && (
            <div
              className={`py-5 px-4 rounded-[26px] text-center border shadow-xl transition-colors ${
                isDay
                  ? 'bg-white border-[#dcebe8] text-[#005a3e]'
                  : 'bg-[#0e1c26] border-[#1a3342] text-[#10b981] shadow-black/50'
              }`}
            >
              <div
                className={`font-arabic text-2xl sm:text-3xl font-bold leading-relaxed tracking-wide drop-shadow-sm ${
                  isDay ? 'text-black' : 'text-white'
                }`}
              >
                {tajweedColorMode ? (
                  <TajweedArabicText
                    text="بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"
                    isDay={isDay}
                    selectedLanguage={selectedLanguage}
                    activeRule={selectedTajweedRule}
                  />
                ) : (
                  'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
                )}
              </div>
              <p
                className={`text-[11px] mt-1.5 italic font-medium ${
                  isDay ? 'text-[#507579]' : 'text-[#64748b]'
                }`}
              >
                {selectedLanguage === 'bn'
                  ? 'পরম করুণাময় ও অসীম দয়ালু আল্লাহর নামে শুরু করছি'
                  : 'In the name of Allah, the Entirely Merciful, the Especially Merciful.'}
              </p>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoadingSurah && (
            <div className="space-y-4 py-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`p-6 rounded-[26px] border animate-pulse space-y-4 ${
                    isDay ? 'bg-white border-[#dcebe8]' : 'bg-[#0e1c26] border-[#1a3342]'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className={`w-8 h-8 rounded-full ${isDay ? 'bg-slate-200' : 'bg-[#152a36]'}`} />
                    <div className={`w-16 h-4 rounded-lg ${isDay ? 'bg-slate-200' : 'bg-[#152a36]'}`} />
                  </div>
                  <div className={`w-full h-16 rounded-xl ${isDay ? 'bg-slate-100' : 'bg-[#152a36]'}`} />
                  <div className={`w-full h-6 rounded-lg ${isDay ? 'bg-slate-100' : 'bg-[#152a36]'}`} />
                </div>
              ))}
            </div>
          )}

          {/* Error Message & Retry */}
          {surahLoadError && (
            <div className="p-8 rounded-[26px] bg-red-500/10 border border-red-500/30 text-center space-y-3">
              <p className="text-red-500 dark:text-red-400 font-semibold text-sm">{surahLoadError}</p>
              <button
                onClick={() => loadSurah(selectedSurahNumber)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#006747] hover:bg-[#154f53] text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-md"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{selectedLanguage === 'bn' ? 'পুনরায় চেষ্টা করুন' : 'Retry Loading'}</span>
              </button>
            </div>
          )}

          {/* ======================================================== */}
          {/* AYAH CARDS (VIBRANT, HIGH-CONTRAST & HOME THEME COMPLIANT) */}
          {/* ======================================================== */}
          {surahDetail && !isLoadingSurah && (
            <div className="space-y-4">
              {isNuraniMode ? (
                /* ========================================================================= */
                /* AUTHENTIC PURE ARABIC MUSHAF PAGE VIEW (EXACT TO REFERENCE SCREENSHOT)    */
                /* ========================================================================= */
                <React.Suspense fallback={
                  <div className="py-20 text-center text-xs font-bold opacity-70 animate-pulse">
                    {selectedLanguage === 'bn' ? 'মুসহাফ প্রস্তুত হচ্ছে...' : 'Loading Mushaf...'}
                  </div>
                }>
                  <MushafArabicView
                    surahDetail={surahDetail}
                    soundEnabled={soundEnabled}
                    themeMode={themeMode}
                    selectedLanguage={selectedLanguage}
                    onSelectSurah={(surahNum) => loadSurah(surahNum)}
                    onExitMushaf={() => {
                      setIsNuraniMode(false);
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    isPlaying={isPlaying}
                    playingMode={playingMode}
                    currentPlayingAyahNum={currentPlayingAyahNum}
                    audioProgress={audioProgress}
                    onPlaySurah={(surahNum) => {
                      if (selectedSurahNumber !== surahNum) {
                        loadSurah(surahNum);
                      }
                      playSurahAudio();
                    }}
                    onPlayAyah={(ayah) => playAyahAudio(ayah)}
                    onStopAudio={stopAudio}
                    selectedReciterId={selectedReciterId}
                    onChangeReciter={(id) => setSelectedReciterId(id)}
                    onOpenTafsir={(ayah) => handleOpenTafsir(ayah)}
                    bookmarks={bookmarks}
                    onToggleBookmark={(ayah) =>
                      toggleBookmark(surahDetail.number, ayah.number, ayah.arabic, ayah.translation)
                    }
                    tajweedColorMode={tajweedColorMode}
                    activeTajweedRule={selectedTajweedRule}
                    onSelectTajweedRule={(rule) => setSelectedTajweedRule(rule)}
                    onToggleTajweedMode={() => {
                      setTajweedColorMode((prev) => {
                        const next = !prev;
                        if (!next) setSelectedTajweedRule(null);
                        return next;
                      });
                    }}
                  />
                </React.Suspense>
              ) : (
                /* STANDARD CARD-BY-CARD VIEW */
                <>

              {/* Tajweed 13-Rule Color & Sign Legend Bar (Clickable rule filter matching reference chart) */}
              {tajweedColorMode && (
                <div
                  className={`p-3.5 sm:p-4 rounded-[22px] border shadow-sm space-y-2.5 animate-in fade-in transition-all ${
                    isDay
                      ? 'bg-[#fbfaf6] border-[#dcd6c8] text-slate-800'
                      : 'bg-[#091f27] border-[#184452] text-slate-200 shadow-black/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>
                        {selectedLanguage === 'bn'
                          ? 'তাজবীদের ১৩টি নিয়মের রঙিন গাইড'
                          : '13-Rule Color Tajweed Guide'}
                      </span>
                    </span>
                    <div className="flex items-center gap-2">
                      {selectedTajweedRule ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTajweedRule(null);
                            if (soundEnabled) soundHaptics.playTap();
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold border transition cursor-pointer ${
                            isDay
                              ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                          }`}
                        >
                          {selectedLanguage === 'bn' ? '✓ সব নিয়ম দেখুন' : '✓ Show All Rules'}
                        </button>
                      ) : (
                        <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-semibold">
                          {selectedLanguage === 'bn'
                            ? 'যেকোনো নিয়মে ট্যাপ করে শুধু সেটি দেখুন'
                            : 'Tap any rule to highlight only it'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* All 13 Chart Rules */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5 text-[11px]">
                    {TAJWEED_13_RULES.map((item) => {
                      const swatchHex = isDay ? item.hexColor : item.nightHexColor;
                      const isRuleSelected = selectedTajweedRule === item.rule;
                      const isDimmed = selectedTajweedRule !== null && !isRuleSelected;
                      return (
                        <button
                          type="button"
                          key={item.rule}
                          onClick={() => {
                            const ruleKey = item.rule as CoreTajweedRuleKey;
                            setSelectedTajweedRule((prev) => (prev === ruleKey ? null : ruleKey));
                            if (soundEnabled) soundHaptics.playTap();
                          }}
                          title={selectedLanguage === 'bn' ? item.descriptionBn : item.descriptionEn}
                          className={`px-2 py-1.5 rounded-lg border flex items-center justify-between gap-1.5 min-w-0 text-left transition cursor-pointer ${
                            isRuleSelected
                              ? isDay
                                ? 'bg-white shadow-sm ring-2 ring-offset-1'
                                : 'bg-[#0c2630] shadow-sm ring-2 ring-offset-1 ring-offset-[#091f27]'
                              : isDay
                              ? 'bg-white border-stone-200/90 hover:border-stone-400'
                              : 'bg-[#061820] border-[#163643] hover:border-emerald-700/60'
                          } ${isDimmed ? 'opacity-55 hover:opacity-90' : ''}`}
                          style={
                            isRuleSelected
                              ? { borderColor: swatchHex, boxShadow: `0 0 0 1px ${swatchHex}` }
                              : undefined
                          }
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="w-2 h-5 rounded-full shrink-0"
                              style={{ backgroundColor: swatchHex }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0 leading-tight">
                              <div className="font-bold truncate text-slate-800 dark:text-slate-100">
                                {selectedLanguage === 'bn' ? item.labelBn : item.labelEn}
                              </div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {selectedLanguage === 'bn' ? item.durationBn : item.durationEn}
                              </div>
                            </div>
                          </div>
                          {item.sampleAr && (
                            <span
                              dir="rtl"
                              className="font-arabic text-sm font-bold shrink-0"
                              style={{ color: swatchHex }}
                            >
                              {item.sampleAr}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {displayedAyahs.map((ayah, index) => {
                const bookmarked = isAyahBookmarked(surahDetail.number, ayah.number);
                const ayahItemKey = `quran:${surahDetail.number}:${ayah.number}`;
                const ayahHighlight = highlightByItemKey[ayahItemKey];
                const ayahHighlightStyle = ayahHighlight ? HIGHLIGHT_COLOR_STYLES[ayahHighlight.color] : null;
                const ayahSourceLabel = `${getLocalizedSurahName(surahDetail.number, selectedLanguage)} (${surahDetail.number}:${ayah.number})`;
                const ayahShareText = `${ayah.arabic}\n${ayah.translation}`;
                const isCopied = copiedAyah === ayah.number;
                const isThisAyahPlaying =
                  isPlaying && playingMode === 'ayah' && currentPlayingAyahNum === ayah.number;
                const isThisAyahReciting = isPlaying && currentPlayingAyahNum === ayah.number;
                const isMenuOpen = activeAyahActionMenu === ayah.number;

                return (
                  <div
                    key={ayah.number}
                    ref={(el) => {
                      if (el) ayahRefs.current.set(ayah.number, el);
                      else ayahRefs.current.delete(ayah.number);
                    }}
                    id={`ayah-${ayah.number}`}
                    data-highlight-section="quran"
                    data-highlight-source={ayahSourceLabel}
                    className={`rounded-[26px] border transition-all duration-300 overflow-hidden ${
                      isThisAyahReciting
                        ? isDay
                          ? 'bg-[#eef8f7] border-2 border-[#006747] shadow-xl ring-2 ring-[#006747]/20'
                          : 'bg-[#122836] border-2 border-[#10b981] shadow-xl ring-2 ring-[#10b981]/25'
                        : ayahHighlightStyle
                        ? isDay
                          ? `${ayahHighlightStyle.cardDayClass} shadow-md`
                          : `${ayahHighlightStyle.cardNightClass} shadow-xl shadow-black/40`
                        : isNuraniMode
                        ? isDay
                          ? 'bg-[#fffdf7] border-2 border-amber-400 shadow-lg ring-1 ring-amber-400/20'
                          : 'bg-[#0f2124] border-2 border-amber-500/50 shadow-xl ring-1 ring-amber-500/20'
                        : bookmarked
                        ? isDay
                          ? 'bg-[#fffdf7] border-amber-300 shadow-md'
                          : 'bg-[#19221a] border-amber-500/50 shadow-md'
                        : isDay
                        ? 'bg-white border-[#dcebe8] hover:border-[#b4ded8] shadow-md shadow-[#135d66]/5'
                        : 'bg-[#0e1c26] border-[#1a3342] hover:border-[#274d63] shadow-xl shadow-black/40'
                    }`}
                  >
                    {/* Card Content */}

                    <div className="p-4 sm:p-6 space-y-4">
                      {/* Ayah Card Top Row: Ornate Number Badge (Left) & Actions (Right) */}
                      <div className="flex items-center justify-between">
                        {/* Left: Ornate Circular Ayah Number Badge */}
                        <div className="flex items-center gap-2">
                          <div className="relative flex items-center justify-center">
                            <div
                              className={`w-9 h-9 rounded-full border-2 border-dashed flex items-center justify-center p-0.5 shadow-inner ${
                                isDay
                                  ? 'border-[#006747]/70 bg-[#edf5f4]'
                                  : 'border-[#10b981]/70 bg-[#071922]'
                              }`}
                            >
                              <div
                                className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold ${
                                  isDay
                                    ? 'border-[#006747]/40 text-[#005a3e]'
                                    : 'border-[#10b981]/40 text-[#10b981]'
                                }`}
                              >
                                {ayah.number}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right: Quick Action Buttons & 3-Dots Menu */}
                        <div className="flex items-center gap-1.5">
                          {/* Quick Direct Tafsir Button */}
                          <button
                            onClick={() => handleOpenTafsir(ayah)}
                            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-95 shadow-sm ${
                              isDay
                                ? 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                                : 'bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25'
                            }`}
                            title={selectedLanguage === 'bn' ? 'এই আয়াতের তাফসীর পড়ুন' : 'Read Ayah Tafsir'}
                          >
                            <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span>{selectedLanguage === 'bn' ? 'তাফসীর' : 'Tafsir'}</span>
                          </button>

                          {/* Quick Audio Play Button */}
                          <button
                            onClick={() => playAyahAudio(ayah)}
                            className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-95 shadow-sm ${
                              isThisAyahPlaying
                                ? isDay
                                  ? 'bg-[#006747] text-white border-[#006747]'
                                  : 'bg-[#10b981] text-black border-[#10b981]'
                                : isDay
                                ? 'bg-[#edf5f4] border-[#d2ece9] text-[#006747] hover:bg-[#d8ece9]'
                                : 'bg-[#0a1620] border-[#162c3a] text-[#10b981] hover:bg-[#102330]'
                            }`}
                            title={isThisAyahPlaying ? 'Pause' : 'Play Ayah Audio'}
                          >
                            {isThisAyahPlaying ? (
                              <Pause className="w-3.5 h-3.5 fill-current" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current" />
                            )}
                            <span className="hidden sm:inline">
                              {isThisAyahPlaying
                                ? selectedLanguage === 'bn' ? 'থামান' : 'Pause'
                                : selectedLanguage === 'bn' ? 'শুনুন' : 'Play'}
                            </span>
                          </button>

                          {/* Quick Highlight / Marker Button */}
                          <HighlightMarkerButton
                            itemKey={ayahItemKey}
                            text={ayahShareText}
                            source={ayahSourceLabel}
                            section="quran"
                            selectedLanguage={selectedLanguage}
                            themeMode={themeMode}
                            soundEnabled={soundEnabled}
                            variant="icon"
                          />

                          {/* Quick Card & HD Download Button */}
                          <button
                            onClick={() => {
                              setCardModalAyah(ayah);
                              if (soundEnabled) soundHaptics.playTap();
                            }}
                            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-95 shadow-sm ${
                              isDay
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                                : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
                            }`}
                            title={selectedLanguage === 'bn' ? 'প্রিমিয়াম কার্ড ও হাই-রেস ডাউনলোড' : 'Premium Card & HD Download'}
                          >
                            <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{selectedLanguage === 'bn' ? 'কার্ড' : 'Card'}</span>
                          </button>

                          {/* 3-Dots Options Menu */}
                          <div className="relative">
                            <button
                              onClick={() => setActiveAyahActionMenu(isMenuOpen ? null : ayah.number)}
                              className={`p-2 rounded-xl transition cursor-pointer flex items-center gap-1 border ${
                                isDay
                                  ? 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                                  : 'bg-[#08151e] hover:bg-[#122836] border-[#1a3342]'
                              }`}
                              title="More Options"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                            </button>

                          {/* Ayah Popup Menu */}
                          {isMenuOpen && (
                            <div
                              className={`absolute right-0 top-10 z-30 w-52 rounded-2xl border shadow-2xl py-2 text-xs animate-in fade-in zoom-in-95 duration-150 ${
                                isDay
                                  ? 'bg-white border-slate-200 text-slate-700 shadow-slate-300'
                                  : 'bg-[#0e1c26] border-[#1a3342] text-slate-100 shadow-black'
                              }`}
                            >
                              <button
                                onClick={() => playAyahAudio(ayah)}
                                className={`w-full px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer font-medium ${
                                  isDay ? 'hover:bg-slate-100' : 'hover:bg-[#152e3c]'
                                }`}
                              >
                                {isThisAyahPlaying ? (
                                  <Pause className="w-4 h-4 text-[#10b981]" />
                                ) : (
                                  <Play className="w-4 h-4 text-[#10b981]" />
                                )}
                                <span>
                                  {isThisAyahPlaying
                                    ? selectedLanguage === 'bn'
                                      ? 'অডিও থামান'
                                      : 'Pause Audio'
                                    : selectedLanguage === 'bn'
                                    ? 'আয়াত তিলাওয়াত শুনুন'
                                    : 'Play Ayah Audio'}
                                </span>
                              </button>
                              <button
                                onClick={() => handleOpenTafsir(ayah)}
                                className={`w-full px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer font-medium ${
                                  isDay ? 'hover:bg-slate-100' : 'hover:bg-[#152e3c]'
                                }`}
                              >
                                <BookOpen className="w-4 h-4 text-amber-400" />
                                <span>{selectedLanguage === 'bn' ? 'তাফসীর ও ব্যাখ্যা দেখুন' : 'View Tafsir'}</span>
                              </button>
                              <button
                                onClick={() =>
                                  toggleBookmark(surahDetail.number, ayah.number, ayah.arabic, ayah.translation)
                                }
                                className={`w-full px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer font-medium ${
                                  isDay ? 'hover:bg-slate-100' : 'hover:bg-[#152e3c]'
                                }`}
                              >
                                <Bookmark
                                  className={`w-4 h-4 ${
                                    bookmarked ? 'text-amber-500 fill-amber-500' : 'text-slate-400'
                                  }`}
                                />
                                <span>
                                  {bookmarked
                                    ? selectedLanguage === 'bn'
                                      ? 'বুকমার্ক মুছুন'
                                      : 'Remove Bookmark'
                                    : selectedLanguage === 'bn'
                                    ? 'বুকমার্ক করুন'
                                    : 'Bookmark Ayah'}
                                </span>
                              </button>
                              <HighlightMarkerButton
                                itemKey={ayahItemKey}
                                text={ayahShareText}
                                source={ayahSourceLabel}
                                section="quran"
                                selectedLanguage={selectedLanguage}
                                themeMode={themeMode}
                                soundEnabled={soundEnabled}
                                variant="menu-item"
                                onCloseParentMenu={() => setActiveAyahActionMenu(null)}
                              />
                              <button
                                onClick={() => handleCopyAyah(ayah)}
                                className={`w-full px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer font-medium ${
                                  isDay ? 'hover:bg-slate-100' : 'hover:bg-[#152e3c]'
                                }`}
                              >
                                {isCopied ? (
                                  <Check className="w-4 h-4 text-[#10b981]" />
                                ) : (
                                  <Book className="w-4 h-4 text-slate-400" />
                                )}
                                <span>{selectedLanguage === 'bn' ? 'আয়াত কপি করুন' : 'Copy Ayah'}</span>
                              </button>
                              <button
                                onClick={() => {
                                  setCardModalAyah(ayah);
                                  setActiveAyahActionMenu(null);
                                  if (soundEnabled) soundHaptics.playTap();
                                }}
                                className={`w-full px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer font-medium ${
                                  isDay ? 'hover:bg-slate-100' : 'hover:bg-[#152e3c]'
                                }`}
                              >
                                <Sparkles className="w-4 h-4 text-emerald-400" />
                                <span>{selectedLanguage === 'bn' ? 'প্রিমিয়াম কার্ড ও এইচডি ডাউনলোড' : 'Premium Card & HD Download'}</span>
                              </button>
                              <button
                                onClick={() => handleShareAyah(ayah)}
                                className={`w-full px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer font-medium ${
                                  isDay ? 'hover:bg-slate-100' : 'hover:bg-[#152e3c]'
                                }`}
                              >
                                <Share2 className="w-4 h-4 text-slate-400" />
                                <span>{selectedLanguage === 'bn' ? 'শেয়ার করুন' : 'Share Ayah'}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                      {/* ARABIC WORD-BY-WORD (HIGH-CONTRAST, EXACT SYNC, 13-RULE LETTER-LEVEL TAJWEED) */}
                      {wordByWordMode && ayah.words && ayah.words.length > 0 ? (() => {
                        const wordTajweedSegments = tajweedColorMode
                          ? getTajweedSegmentsByWord(ayah.words, isDay)
                          : null;

                        return (
                          <div
                            dir="rtl"
                            className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 sm:gap-x-3.5 gap-y-2.5 sm:gap-y-3.5 py-2 select-none"
                          >
                            {ayah.words.map((word, wIdx) => {
                              const isWordActive =
                                isPlaying && currentPlayingAyahNum === ayah.number && wIdx === activeWordIndex;

                              // Determine dynamic visual styling according to wordAnimationType
                              let activeCardStyle = '';
                              let activeArabicTextStyle = '';
                              let activeMeaningStyle = '';
                              const activeBadge = null;

                              if (isWordActive) {
                                if (wordAnimationType === 'glow') {
                                  activeCardStyle = isDay
                                    ? 'bg-[#d1fae5] border-[2.5px] border-[#008763] text-[#006747] anim-word-glow rounded-xl sm:rounded-2xl z-20 px-2.5 py-1.5 sm:px-3 sm:py-2 ring-2 ring-emerald-500/20 shadow-md'
                                    : 'bg-emerald-950/90 border-[2.5px] border-emerald-400 text-emerald-200 anim-word-glow rounded-xl sm:rounded-2xl z-20 px-2.5 py-1.5 sm:px-3 sm:py-2 ring-2 ring-emerald-400/25 shadow-md';
                                  activeArabicTextStyle = isDay ? 'text-black font-black' : 'text-white font-black';
                                  activeMeaningStyle = isDay ? 'text-[#006747] font-bold' : 'text-emerald-200 font-bold';
                                } else {
                                  // minimal
                                  activeCardStyle = isDay
                                    ? 'bg-[#ecfdf5] border-[2px] border-[#008763] text-[#006747] shadow-sm rounded-xl sm:rounded-2xl z-10 px-2.5 py-1.5 sm:px-3 sm:py-2 scale-100'
                                    : 'bg-emerald-950/70 border-[2px] border-emerald-500 text-emerald-200 shadow-sm rounded-xl sm:rounded-2xl z-10 px-2.5 py-1.5 sm:px-3 sm:py-2 scale-100';
                                  activeArabicTextStyle = isDay ? 'text-black font-black' : 'text-white font-black';
                                  activeMeaningStyle = isDay ? 'text-[#006747] font-bold' : 'text-emerald-200 font-bold';
                                }
                              } else if (tajweedColorMode) {
                                // Clean archival surface so every exact letter-level Tajweed color stands out against pure black
                                activeCardStyle = isDay
                                  ? 'bg-[#fdfcf9] border border-[#e3ddd0] hover:border-emerald-400 hover:shadow-md rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xs'
                                  : 'bg-[#091c25] border border-[#193a48] hover:border-emerald-500/60 hover:shadow-md rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xs';
                                activeArabicTextStyle = isDay
                                  ? 'text-black font-bold'
                                  : 'text-white font-bold';
                                activeMeaningStyle = isDay
                                  ? 'text-[#57534e] font-medium'
                                  : 'text-slate-300 font-medium';
                              } else {
                                // Plain neutral card with pure black Arabic text when Color Tajweed is OFF
                                activeCardStyle = isDay
                                  ? 'bg-white border border-slate-200/90 hover:bg-slate-50 rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xs text-black'
                                  : 'bg-[#0f2935] border border-[#1e4e5f] hover:bg-[#153545] rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-sm text-white';
                                activeArabicTextStyle = isDay
                                  ? 'text-black font-bold'
                                  : 'text-white font-bold';
                                activeMeaningStyle = isDay ? 'text-slate-600 font-medium' : 'text-slate-300 font-medium';
                              }

                              return (
                                <div
                                  key={wIdx}
                                  ref={(el) => {
                                    if (isWordActive && el) {
                                      activeWordRef.current = el;
                                    }
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleWordClick(ayah, wIdx);
                                  }}
                                  className={`relative group flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 select-none ${activeCardStyle}`}
                                >
                                  {activeBadge}

                                  {/* Arabic Word Script (Letter-level 13-rule Tajweed when ON) */}
                                  <span
                                    className={`font-arabic text-xl sm:text-2xl md:text-3xl font-bold leading-relaxed transition-all tracking-normal ${activeArabicTextStyle}`}
                                  >
                                    {tajweedColorMode && wordTajweedSegments ? (
                                      <TajweedArabicText
                                        segments={wordTajweedSegments[wIdx]}
                                        isDay={isDay}
                                        selectedLanguage={selectedLanguage}
                                        activeRule={selectedTajweedRule}
                                      />
                                    ) : (
                                      word.arabic
                                    )}
                                  </span>

                                  {/* Word Meaning Translation */}
                                  <span
                                    dir="ltr"
                                    className={`text-[10px] sm:text-[11px] font-sans px-1 text-center max-w-[90px] sm:max-w-[105px] leading-tight font-medium opacity-85 transition-colors ${activeMeaningStyle}`}
                                  >
                                    {word.translation || ''}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })() : (
                        /* CONTINUOUS FLOWING ARABIC CALLIGRAPHY (When 'Without word' is toggled) */
                        <div
                          dir="rtl"
                          className={`font-arabic font-bold select-text ${
                            isDay ? 'text-black' : 'text-white'
                          } ${arabicFontClass} text-right my-2 leading-[2.4] drop-shadow-sm`}
                        >
                          {tajweedColorMode ? (
                            <TajweedArabicText
                              text={ayah.arabic}
                              isDay={isDay}
                              selectedLanguage={selectedLanguage}
                              activeRule={selectedTajweedRule}
                            />
                          ) : (
                            <HighlightableText
                              text={ayah.arabic}
                              section="quran"
                              themeMode={themeMode}
                              selectedLanguage={selectedLanguage}
                              soundEnabled={soundEnabled}
                            />
                          )}
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 mx-1.5 rounded-full border text-xs font-mono font-bold align-middle ${
                              isDay
                                ? 'border-[#006747] text-[#006747] bg-[#edf5f4]'
                                : 'border-[#10b981]/70 text-[#10b981] bg-[#07131b]'
                            }`}
                          >
                            {ayah.number}
                          </span>
                        </div>
                      )}

                      {/* Transliteration (Pronunciation) - Formatted according to user's selected language */}
                      {showTransliteration && (() => {
                        const rawTranslit = ayah.transliteration || (ayah.words ? ayah.words.map((w) => w.transliteration).filter(Boolean).join(' ') : '');
                        const translitText = getFormattedTransliteration(rawTranslit, ayah.arabic, selectedLanguage);
                        if (!translitText) return null;

                        const tokens = getColoredPronunciationTokens(
                          translitText,
                          ayah.words,
                          isDay
                        );

                        return (
                          <div className="pt-2">
                            {tajweedColorMode && tokens.length > 0 ? (
                              <div className="space-y-1.5">
                                <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                  <span>📖</span>
                                  <span>
                                    {selectedLanguage === 'bn' ? 'বাংলা উচ্চারণ (তাজবীদ কালার ও সংকেতচিহ্নসহ):' : 'Pronunciation (Color & Tajweed Coded):'}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 leading-relaxed">
                                  {tokens.map((token, tIdx) => (
                                    <span
                                      key={tIdx}
                                      className={`relative group px-2.5 py-1 rounded-xl border text-xs sm:text-sm font-black transition-all duration-150 inline-flex flex-wrap items-baseline gap-x-0.5 gap-y-0.5 shadow-2xs ${
                                        isDay
                                          ? `${token.style.dayText} ${token.style.dayBg} ${token.style.dayBorder}`
                                          : `${token.style.nightText} ${token.style.nightBg} ${token.style.nightBorder}`
                                      }`}
                                    >
                                      {selectedLanguage === 'bn' && token.syllables && token.syllables.length > 0 ? (
                                        token.syllables.map((syl, sIdx) => (
                                          <span key={sIdx} className="inline-flex items-baseline">
                                            <span>{syl.text}</span>
                                            {syl.badges && syl.badges.map((b, bIdx) => (
                                              <sup
                                                key={bIdx}
                                                title={b.labelBn}
                                                className={`mx-[1px] px-0.5 py-0 rounded text-[9px] font-black leading-none border align-super select-none ${b.bgClass} ${b.colorClass} ${b.borderClass} shadow-2xs`}
                                              >
                                                {b.symbol}
                                              </sup>
                                            ))}
                                          </span>
                                        ))
                                      ) : (
                                        <span>{token.text}</span>
                                      )}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div
                                className={`text-xs sm:text-sm italic font-sans leading-relaxed pt-1 font-semibold ${
                                  isDay ? 'text-[#006747]' : 'text-[#10b981]'
                                }`}
                              >
                                {translitText}
                              </div>
                            )}
                          </div>
                        );
                      })()}

                      {/* MULTIPLE TRANSLATIONS BELOW ARABIC */}
                      {showTranslation && (() => {
                        const validTranslations = (ayah.translations || []).filter(
                          (t) => t.text && t.text.trim().length > 0
                        );
                        const fallbackText = ayah.translation?.trim() || '';

                        return (
                          <div
                            className={`space-y-3 pt-3 border-t ${
                              isDay ? 'border-[#e8f3f1]' : 'border-[#152936]'
                            }`}
                          >
                            {validTranslations.length > 0 ? (
                              validTranslations.map((trans, tIdx) => (
                                <div
                                  key={tIdx}
                                  className={`p-3 rounded-2xl border space-y-1.5 transition-colors ${
                                    isDay
                                      ? 'bg-emerald-50/60 border-emerald-100/90'
                                      : 'bg-[#0b1a24] border-[#162d3b]'
                                  }`}
                                >
                                  <div
                                    className={`text-[11px] font-extrabold flex items-center gap-1.5 ${
                                      isDay ? 'text-[#006747]' : 'text-[#10b981]'
                                    }`}
                                  >
                                    <span className="w-2 h-2 rounded-full bg-[#10b981] shrink-0" />
                                    <span>{trans.translator}</span>
                                  </div>
                                  <div
                                    className={`text-xs sm:text-sm leading-relaxed font-sans font-medium select-text ${
                                      isDay ? 'text-slate-800' : 'text-slate-100'
                                    }`}
                                  >
                                    <HighlightableText
                                      text={trans.text}
                                      section="quran"
                                      themeMode={themeMode}
                                      selectedLanguage={selectedLanguage}
                                      soundEnabled={soundEnabled}
                                    />
                                  </div>
                                </div>
                              ))
                            ) : fallbackText ? (
                              <div
                                className={`p-3 rounded-2xl border space-y-1.5 transition-colors ${
                                  isDay
                                    ? 'bg-emerald-50/60 border-emerald-100/90'
                                    : 'bg-[#0b1a24] border-[#162d3b]'
                                }`}
                              >
                                <div
                                  className={`text-[11px] font-extrabold flex items-center gap-1.5 ${
                                    isDay ? 'text-[#006747]' : 'text-[#10b981]'
                                  }`}
                                >
                                  <span className="w-2 h-2 rounded-full bg-[#10b981] shrink-0" />
                                  <span>
                                    {selectedLanguage === 'bn'
                                      ? 'তাফসীরে তাওযীহুল কুরআন - মুফতী তাকী ওসমানী'
                                      : 'Tawzeeh-ul-Quran - Mufti Taqi Usmani'}
                                  </span>
                                </div>
                                <div
                                  className={`text-xs sm:text-sm leading-relaxed font-sans font-medium select-text ${
                                    isDay ? 'text-slate-800' : 'text-slate-100'
                                  }`}
                                >
                                  <HighlightableText
                                    text={fallbackText}
                                    section="quran"
                                    themeMode={themeMode}
                                    selectedLanguage={selectedLanguage}
                                    soundEnabled={soundEnabled}
                                  />
                                </div>
                              </div>
                            ) : (
                              <div className="p-3 rounded-2xl border border-dashed border-emerald-300 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 flex items-center justify-between">
                                <span>{selectedLanguage === 'bn' ? 'অনুবাদ প্রস্তুত হচ্ছে...' : 'Loading translation...'}</span>
                                <button
                                  onClick={() => selectedSurahNumber && loadSurah(selectedSurahNumber)}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700"
                                >
                                  {selectedLanguage === 'bn' ? 'পুনরায় লোড করুন' : 'Reload'}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                );
              })}

              {/* Surah Navigation Footer (In-flow below all text) */}
              <div
                className={`mt-8 mb-12 pt-4 border-t flex items-center justify-between gap-3 ${
                  isDay ? 'border-[#dcebe8]' : 'border-[#163640]'
                }`}
              >
                <button
                  onClick={() => {
                    if (selectedSurahNumber !== null && selectedSurahNumber > 1) {
                      loadSurah(selectedSurahNumber - 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={selectedSurahNumber === 1}
                  className={`flex-1 py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 font-bold text-sm transition-all cursor-pointer ${
                    selectedSurahNumber === 1
                      ? isDay
                        ? 'opacity-40 cursor-not-allowed bg-slate-100 border-slate-200 text-slate-400'
                        : 'opacity-40 cursor-not-allowed bg-[#082026] border-[#163640] text-slate-500'
                      : isDay
                      ? 'bg-white hover:bg-emerald-50 border-[#cde2dd] text-[#006747]'
                      : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-emerald-300'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>{selectedLanguage === 'bn' ? 'পূর্বের' : 'Prev'}</span>
                </button>
                <button
                  onClick={() => {
                    if (selectedSurahNumber !== null && selectedSurahNumber < 114) {
                      loadSurah(selectedSurahNumber + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={selectedSurahNumber === 114}
                  className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all cursor-pointer ${
                    selectedSurahNumber === 114
                      ? isDay
                        ? 'opacity-40 cursor-not-allowed bg-slate-100 border border-slate-200 text-slate-400'
                        : 'opacity-40 cursor-not-allowed bg-[#082026] border border-[#163640] text-slate-500'
                      : 'bg-[#006747] hover:bg-[#005a3e] active:scale-98 text-white'
                  }`}
                >
                  <span>{selectedLanguage === 'bn' ? 'পরের' : 'Next'}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
                </>
              )}
            </div>
          )}
        </div>
      ) : (
        /* ======================================================== */
        /* 2. SURAH INDEX DIRECTORY (MATCHING HOME PAGE THEME)       */
        /* ======================================================== */
        <div className="space-y-4">
          {/* Simple Flat Header (No heavy card system) */}
          <div className="space-y-2 pb-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <BookOpen
                  className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${
                    isDay ? 'text-[#006747]' : 'text-emerald-400'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <h2
                      className={`text-base sm:text-xl font-black tracking-tight leading-tight truncate ${
                        isDay ? 'text-[#006747]' : 'text-white'
                      }`}
                    >
                      {selectedLanguage === 'bn' ? 'আল-কুরআনুল কারীম' : 'The Noble Quran'}
                    </h2>
                    <span
                      className={`text-xs font-semibold font-arabic hidden md:inline shrink-0 ${
                        isDay ? 'text-emerald-700/80' : 'text-emerald-300/80'
                      }`}
                    >
                      الْقُرْآنُ الْكَرِيمُ
                    </span>
                  </div>
                  <p
                    className={`text-[0.6875rem] leading-tight mt-0.5 truncate ${
                      isDay ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {selectedLanguage === 'bn' ? '১১৪টি সূরা • মাক্কী ৮৬ • মাদানী ২৮' : '114 Surahs • 86 Meccan • 28 Medinan'}
                  </p>
                </div>
              </div>

              {/* Simple Flat Action Buttons */}
              <div className="flex items-center justify-end gap-1 sm:gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    setActiveTab('topics');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-2 sm:px-2.5 py-1.5 min-h-[2rem] rounded-lg border text-[0.65625rem] sm:text-[0.6875rem] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 transition active:scale-95 cursor-pointer ${
                    activeTab === 'topics'
                      ? 'bg-amber-600 text-white border-amber-500'
                      : isDay
                      ? 'bg-white border-amber-300/80 text-amber-800 hover:bg-amber-50'
                      : 'bg-[#0e1c26] border-amber-500/30 text-amber-300 hover:bg-[#132634]'
                  }`}
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span className="sm:hidden">{selectedLanguage === 'bn' ? 'বিষয়' : 'Topics'}</span>
                  <span className="hidden sm:inline">{selectedLanguage === 'bn' ? 'বিষয়ভিত্তিক' : 'Topics'}</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('dikkha');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-2 sm:px-2.5 py-1.5 min-h-[2rem] rounded-lg border text-[0.65625rem] sm:text-[0.6875rem] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 transition active:scale-95 cursor-pointer ${
                    activeTab === 'dikkha'
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : isDay
                      ? 'bg-white border-emerald-300/80 text-emerald-800 hover:bg-emerald-50'
                      : 'bg-[#0e1c26] border-emerald-500/30 text-emerald-300 hover:bg-[#132634]'
                  }`}
                  title={selectedLanguage === 'bn' ? 'সহজ পদ্ধতিতে কুরআন শিক্ষা' : 'Learn Quran the Easy Way'}
                >
                  <span>🎓</span>
                  <span className="sm:hidden">{selectedLanguage === 'bn' ? 'শিক্ষা' : 'Learn'}</span>
                  <span className="hidden sm:inline">{selectedLanguage === 'bn' ? 'কুরআন শিক্ষা' : 'Shikkha'}</span>
                </button>

                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('share');
                    setShareModalContent(buildDirectoryShareContent());
                  }}
                  onDownload={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('download');
                    setShareModalContent(buildDirectoryShareContent());
                  }}
                />

                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setIsSurahIndexSearchOpen((prev) => {
                      if (prev && searchQuery) setSearchQuery('');
                      return !prev;
                    });
                  }}
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition active:scale-95 cursor-pointer ${
                    isSurahIndexSearchOpen || searchQuery
                      ? isDay
                        ? 'bg-[#006A4E] border-[#006A4E] text-white'
                        : 'bg-emerald-600 border-emerald-500 text-white'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-[#006A4E]'
                      : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:border-emerald-500'
                  }`}
                  title={selectedLanguage === 'bn' ? 'সূরা খুঁজুন' : 'Search Surah'}
                  aria-label={selectedLanguage === 'bn' ? 'সূরা খুঁজুন' : 'Search Surah'}
                >
                  {isSurahIndexSearchOpen ? <X className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Simple Inline Continue Reading Line */}
            {lastRead && (
              <button
                type="button"
                onClick={() => loadSurah(lastRead.surahNumber, lastRead.ayahNumber)}
                className={`w-full py-1.5 border-b flex items-center justify-between gap-2 text-left cursor-pointer transition group ${
                  isDay
                    ? 'border-[#dcebe8] text-slate-700 hover:text-[#006747]'
                    : 'border-[#1a3342] text-slate-300 hover:text-emerald-300'
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0 text-xs">
                  <RotateCcw className={`w-3.5 h-3.5 shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`} />
                  <span className={`font-bold shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}>
                    {selectedLanguage === 'bn' ? 'সর্বশেষ:' : 'Last:'}
                  </span>
                  <span className="font-semibold truncate">
                    {getLocalizedSurahName(lastRead.surahNumber, selectedLanguage)}
                  </span>
                  <span className="text-[11px] opacity-75 shrink-0">
                    • {selectedLanguage === 'bn' ? `আয়াত ${lastRead.ayahNumber}` : `Ayah ${lastRead.ayahNumber}`}
                  </span>
                </div>

                <span className={`flex items-center gap-0.5 text-[11px] font-bold shrink-0 group-hover:underline ${
                  isDay ? 'text-[#006747]' : 'text-emerald-400'
                }`}>
                  <span>{selectedLanguage === 'bn' ? 'পড়া শুরু করুন' : 'Resume'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </button>
            )}
          </div>

          {/* Expandable Surah Search Bar */}
          {(isSurahIndexSearchOpen || searchQuery.trim().length > 0) && (
            <div className="relative animate-in fade-in duration-150">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#10b981]" />
              <input
                type="text"
                autoFocus={isSurahIndexSearchOpen}
                placeholder={selectedLanguage === 'bn' ? 'সূরার নাম বা নম্বর দিয়ে খুঁজুন...' : 'Search Surah by name or number...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-11 pr-10 py-2.5 rounded-2xl border text-xs sm:text-sm font-medium focus:outline-none transition shadow-sm ${
                  isDay
                    ? 'bg-white border-[#dcebe8] text-slate-900 placeholder-[#94a3b8] focus:border-[#006747]'
                    : 'bg-[#0e1c26] border-[#1a3342] text-white placeholder-[#64748b] focus:border-[#10b981]'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setIsSurahIndexSearchOpen(false);
                }}
                aria-label={selectedLanguage === 'bn' ? 'বন্ধ করুন' : 'Close search'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Juz Dropdown Selector */}
          <div className="relative">
            <select
              value={selectedJuz}
              onChange={(e) => setSelectedJuz(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className={`w-full appearance-none px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold focus:outline-none transition cursor-pointer pr-10 ${
                isDay
                  ? 'bg-white border-[#dcebe8] text-[#006747]'
                  : 'bg-[#0e1c26] border-[#1a3342] text-[#94a3b8] focus:border-[#10b981]'
              }`}
            >
              <option value="all">All Juz (1 - 30)</option>
              {Array.from({ length: 30 }, (_, i) => i + 1).map((juzNum) => (
                <option key={juzNum} value={juzNum}>
                  Juz {juzNum}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#64748b]" />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {(['all', 'topics', 'dikkha', 'popular', 'meccan', 'medinan', 'atlas', 'bookmarks'] as TabType[]).map((tab) => {
              const label = {
                all: selectedLanguage === 'bn' ? 'সকল সূরা (১১৪)' : 'All Surahs (114)',
                topics: selectedLanguage === 'bn' ? '✨ বিষয়ভিত্তিক আয়াত' : '✨ Topic Verses',
                dikkha: selectedLanguage === 'bn' ? '🎓 কুরআন শিক্ষা' : '🎓 Quran Shikkha',
                popular: selectedLanguage === 'bn' ? 'জনপ্রিয় (১০)' : 'Popular (10)',
                meccan: selectedLanguage === 'bn' ? 'মাক্কী (৮৬)' : 'Meccan (86)',
                medinan: selectedLanguage === 'bn' ? 'মাদানী (২৮)' : 'Medinan (28)',
                atlas: getAtlasUI(selectedLanguage).tabLabel,
                bookmarks: selectedLanguage === 'bn' ? `বুকমার্কস (${bookmarks.length})` : `Bookmarks (${bookmarks.length})`,
              }[tab];

              const active = activeTab === tab;

              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition active:scale-95 cursor-pointer border ${
                    active
                      ? isDay
                        ? 'bg-[#006747] text-white border-[#006747] shadow-md shadow-[#006747]/20'
                        : 'bg-[#006747] text-white border-[#288a91] shadow-lg shadow-black/40'
                      : isDay
                      ? 'bg-[#f1f5f9] text-[#1e293b] border-[#cbd5e1] hover:bg-[#e2e8f0]'
                      : 'bg-[#0a1620] text-[#64748b] hover:text-white border-[#162c3a]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Quranic Atlas Explorer Tab View */}
          {activeTab === 'atlas' ? (
            <div className="space-y-4 animate-in fade-in duration-200">
              <React.Suspense fallback={
                <div className="py-20 text-center text-xs font-bold opacity-70 animate-pulse">
                  {selectedLanguage === 'bn' ? 'কুরআনিক অ্যাটলাস লোড হচ্ছে...' : 'Loading Quranic Atlas...'}
                </div>
              }>
                <QuranAtlasPanel
                  themeMode={themeMode}
                  selectedLanguage={selectedLanguage}
                  soundEnabled={soundEnabled}
                  onJumpToSurah={(sNum, aNum) => {
                    setSelectedTopicId(null);
                    setActiveTab('all');
                    loadSurah(sNum, aNum);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                />
              </React.Suspense>
            </div>
          ) : activeTab === 'topics' ? (
            <div className="space-y-5 animate-in fade-in duration-200">
              {isLoadingTopicsDb || topicsDb.length === 0 ? (
                <div className="py-20 flex flex-col items-center justify-center gap-3 text-center">
                  <div className="w-8 h-8 border-3 rounded-full animate-spin border-emerald-500/30 border-t-emerald-500" />
                  <p className="text-xs font-bold opacity-75">
                    {selectedLanguage === 'bn' ? 'বিষয়ভিত্তিক সূচিপত্র লোড হচ্ছে...' : 'Loading Topics Index...'}
                  </p>
                </div>
              ) : /* If NO topic is selected: Show MessageBD Subject Grid */
              !selectedTopicId ? (
                <div className="space-y-4">
                  {/* Flat Centered Topic Header & Compact Search Icon */}
                  <div className={`pb-3 border-b space-y-3 ${isDay ? 'border-[#dcebe8]' : 'border-[#163640]'}`}>
                    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2">
                      <div className="w-9" />
                      <div className="text-center min-w-0 px-1">
                        <h2 className="text-lg sm:text-xl font-bold text-[#642b10] dark:text-amber-200 font-serif tracking-tight truncate">
                          {selectedLanguage === 'bn' ? 'বিষয়ভিত্তিক আয়াত-হাদীস' : 'Subject-wise Ayah & Hadith'}
                        </h2>
                        <p className="text-[11px] text-slate-500 dark:text-teal-400 truncate mt-0.5">
                          {selectedLanguage === 'bn'
                            ? `মোট ${topicsDb.length}টি বিষয়ের অধীনে পবিত্র কুরআনের আয়াত ও সহীহ হাদিস`
                            : `${topicsDb.length} comprehensive topics with Quranic ayahs and hadiths`}
                        </p>
                      </div>
                      <div className="flex items-center justify-end gap-1.5 shrink-0">
                        <ShareDownloadButtons
                          variant="compact"
                          selectedLanguage={selectedLanguage}
                          themeMode={themeMode}
                          onShare={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setShareModalFocus('share');
                            setShareModalContent(buildTopicsDirectoryShareContent());
                          }}
                          onDownload={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setShareModalFocus('download');
                            setShareModalContent(buildTopicsDirectoryShareContent());
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setIsTopicSearchOpen((prev) => {
                              if (prev && topicSearchQuery) setTopicSearchQuery('');
                              return !prev;
                            });
                          }}
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer active:scale-95 ${
                            isTopicSearchOpen || topicSearchQuery
                              ? isDay
                                ? 'bg-[#006A4E] border-[#006A4E] text-white'
                                : 'bg-emerald-600 border-emerald-500 text-white'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-[#006A4E]'
                              : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:border-emerald-500'
                          }`}
                          title={selectedLanguage === 'bn' ? 'বিষয় খুঁজুন' : 'Search topics'}
                          aria-label={selectedLanguage === 'bn' ? 'বিষয় খুঁজুন' : 'Search topics'}
                        >
                          {isTopicSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {(isTopicSearchOpen || topicSearchQuery.trim().length > 0) && (
                      <div className="relative animate-in fade-in duration-150">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-700/60 dark:text-amber-400" />
                        <input
                          type="text"
                          autoFocus={isTopicSearchOpen}
                          value={topicSearchQuery}
                          onChange={(e) => setTopicSearchQuery(e.target.value)}
                          placeholder={selectedLanguage === 'bn' ? 'বিষয় বা শব্দ খুঁজুন...' : 'Search topics...'}
                          className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition focus:outline-none ${
                            isDay
                              ? 'bg-white border-slate-300 text-slate-900 focus:border-amber-600'
                              : 'bg-[#07181f] border-teal-800 text-white focus:border-amber-500'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setTopicSearchQuery('');
                            setIsTopicSearchOpen(false);
                          }}
                          aria-label={selectedLanguage === 'bn' ? 'বন্ধ করুন' : 'Close search'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Category Pills Strip */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none justify-start sm:justify-center">
                    {topicCategories.map((cat) => {
                      const isActive = selectedTopicCategory === cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedTopicCategory(cat);
                            if (soundEnabled) soundHaptics.playTap();
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                            isActive
                              ? 'bg-amber-700 text-white border-amber-700 shadow-xs'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                              : 'bg-[#081b22] border-teal-900/60 text-slate-300 hover:bg-[#0d2a35]'
                          }`}
                        >
                          {getLocalizedTopicCategory(cat, selectedLanguage)}
                        </button>
                      );
                    })}
                  </div>

                  {/* 4-Column Subject Grid (MessageBD Style) */}
                  {(() => {
                    const query = topicSearchQuery.trim().toLowerCase();
                    const filtered = topicsDb.filter(t => {
                      const matchCat = selectedTopicCategory === 'সকল বিষয় (All)' || t.categoryBn === selectedTopicCategory;
                      if (!matchCat) return false;
                      if (!query) return true;
                      const localizedName = getLocalizedTopicName(t.nameBn, t.nameEn, selectedLanguage).toLowerCase();
                      return (
                        t.nameBn.toLowerCase().includes(query) ||
                        t.nameEn.toLowerCase().includes(query) ||
                        localizedName.includes(query) ||
                        t.nameAr.includes(query) ||
                        t.descriptionBn.toLowerCase().includes(query)
                      );
                    });

                    if (filtered.length === 0) {
                      return (
                        <div className={`p-8 rounded-2xl border text-center space-y-2 ${isDay ? 'bg-white border-slate-200' : 'bg-[#0b1f26] border-teal-900/50'}`}>
                          <span className="text-3xl">🔍</span>
                          <h4 className="font-extrabold text-sm">{selectedLanguage === 'bn' ? 'কোনো বিষয় খুঁজে পাওয়া যায়নি' : 'No topic found'}</h4>
                          <p className="text-xs opacity-75">{selectedLanguage === 'bn' ? 'দয়া করে অন্য শব্দ দিয়ে অনুসন্ধান করুন।' : 'Please search with another keyword.'}</p>
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-1">
                        {filtered.map(topic => (
                          <button
                            key={topic.id}
                            onClick={() => {
                              setSelectedTopicId(topic.id);
                              window.scrollTo({ top: 0, behavior: 'instant' });
                              if (soundEnabled) soundHaptics.playTap();
                            }}
                            className={`py-3 px-2.5 rounded-xl border text-center transition cursor-pointer flex items-center justify-center min-h-[50px] shadow-xs hover:border-[#a0522d] hover:shadow-sm active:scale-[0.98] ${
                              isDay
                                ? 'bg-white border-slate-200/90 text-[#6d3017] hover:bg-amber-50/30'
                                : 'bg-[#081b22] border-teal-900/60 text-amber-200 hover:bg-[#0c2630]'
                            }`}
                          >
                            <span className="font-bold text-xs sm:text-sm leading-snug line-clamp-2">
                              {getLocalizedTopicName(topic.nameBn, topic.nameEn, selectedLanguage)}
                            </span>
                          </button>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              ) : (
                /* Detail View of Selected Topic (Exact layout from user screenshot image_2da601e9.png) */
                (() => {
                  const currentTopic = topicsDb.find(t => t.id === selectedTopicId);
                  if (!currentTopic) return null;

                  const topicIndex = topicsDb.findIndex(t => t.id === selectedTopicId);
                  const isTopicBn = selectedLanguage === 'bn';
                  const topicTitle = getLocalizedTopicName(currentTopic.nameBn, currentTopic.nameEn, selectedLanguage);
                  const topicDesc = getLocalizedTopicDesc(currentTopic.descriptionBn, currentTopic.descriptionEn, currentTopic.nameBn, currentTopic.nameEn, selectedLanguage);
                  const topicCategory = getLocalizedTopicCategory(currentTopic.categoryBn || '', selectedLanguage) || (isTopicBn ? 'কুরআনের নির্দেশনা' : 'Quranic Guidance');
                  const sections: TopicSubSection[] = (currentTopic.sections && currentTopic.sections.length > 0)
                    ? currentTopic.sections
                    : [
                        {
                          id: `${currentTopic.id}_sec1`,
                          subHeadingBn: `${currentTopic.nameBn} সংক্রান্ত মূল বিধান:`,
                          ayahs: currentTopic.ayahs
                        }
                      ];

                  return (
                    <div className="space-y-5 w-full relative pb-8">
                      {/* Floating Toast Notification */}
                      {topicToastMsg && (
                        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] px-4 py-2.5 rounded-2xl bg-[#006747] text-white text-xs font-bold border border-emerald-400/50 shadow-2xl flex items-center gap-2 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
                          <span>{topicToastMsg}</span>
                        </div>
                      )}

                      {/* Top Header Bar: Back button, Continuous Audio, Share & Breadcrumb */}
                      <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-200/60 dark:border-teal-900/40">
                        <button
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            stepBackOr(() => {
                              if (topicAudioRef.current) topicAudioRef.current.pause();
                              setIsTopicAudioPlaying(false);
                              setActiveTopicAudioId(null);
                              setSelectedTopicId(null);
                            });
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer py-1 whitespace-nowrap shrink-0"
                        >
                          <ChevronLeft className="w-4 h-4 shrink-0" />
                          <span className="sm:hidden">{isTopicBn ? 'বিষয়সূচি' : 'Topics'}</span>
                          <span className="hidden sm:inline">{isTopicBn ? 'সকল বিষয় (তালিকা)' : 'All Topics'}</span>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {/* Continuous Audio Player Button */}
                          <button
                            onClick={() => handlePlayAllTopicAyahs(currentTopic.ayahs)}
                            className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border shadow-xs whitespace-nowrap shrink-0 ${
                              isTopicAudioPlaying && activeTopicAudioId === 'all'
                                ? 'bg-emerald-600 text-white border-emerald-500 animate-pulse'
                                : isDay
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                : 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60 hover:bg-emerald-900/60'
                            }`}
                            title={isTopicBn ? 'এই বিষয়ের সকল আয়াত ধারাবাহিকভাবে তিলাওয়াত শুনুন' : 'Listen to all verses in this topic continuously'}
                          >
                            {isTopicAudioPlaying && activeTopicAudioId === 'all' ? (
                              <>
                                <Pause className="w-3.5 h-3.5 shrink-0" />
                                <span className="sm:hidden">{isTopicBn ? 'চলছে' : 'Playing'}</span>
                                <span className="hidden sm:inline">{isTopicBn ? 'অডিও চলছে' : 'Playing Audio'}</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                                <span className="sm:hidden">{isTopicBn ? 'শুনুন' : 'Listen'}</span>
                                <span className="hidden sm:inline">{isTopicBn ? 'সকল আয়াত শুনুন' : 'Listen All Verses'}</span>
                              </>
                            )}
                          </button>

                          {/* Share & Download Full Topic */}
                          <ShareDownloadButtons
                            variant="compact"
                            selectedLanguage={selectedLanguage}
                            themeMode={themeMode}
                            onShare={() => {
                              if (soundEnabled) soundHaptics.playTap();
                              setShareModalFocus('share');
                              setShareModalContent(buildTopicDetailShareContent(currentTopic));
                            }}
                            onDownload={() => {
                              if (soundEnabled) soundHaptics.playTap();
                              setShareModalFocus('download');
                              setShareModalContent(buildTopicDetailShareContent(currentTopic));
                            }}
                          />

                          <span className="text-[11px] font-mono opacity-60 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-teal-950/40 whitespace-nowrap shrink-0">
                            {topicIndex + 1} / {topicsDb.length}
                          </span>
                        </div>
                      </div>

                      {/* Main Title Header (Centered, bold serif) */}
                      <div className="text-center space-y-1.5 py-1">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-bold">
                          <span>{currentTopic.icon}</span>
                          <span>{topicCategory}</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-slate-900 dark:text-slate-100 font-serif">
                          {topicTitle}
                        </h2>
                        {topicDesc && (
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
                            {topicDesc}
                          </p>
                        )}
                      </div>

                      {/* Grouped Sub-Section Cards */}
                      <div className="space-y-4">
                        {sections.map(sec => (
                          <div
                            key={sec.id}
                            className={`rounded-2xl border p-4 sm:p-5 shadow-xs space-y-4 transition ${
                              isDay ? 'bg-white border-slate-200/90' : 'bg-[#071920] border-teal-900/60'
                            }`}
                          >
                            {/* Subheading in bold with colon */}
                            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 border-b pb-2 border-slate-100 dark:border-teal-900/30">
                              {getLocalizedSubHeading(sec.subHeadingBn, currentTopic.nameBn, currentTopic.nameEn, selectedLanguage)}
                            </h3>

                            {/* Ayahs inside this section */}
                            <div className="space-y-5">
                              {sec.ayahs.map(ayah => {
                                const isBookmarked = isAyahBookmarked(ayah.surahNumber, ayah.ayahNumber);
                                const isPlayingThisAyah = isTopicAudioPlaying && activeTopicAudioId === ayah.id;
                                const sDisplay = isTopicBn ? ayah.surahNameBn : getLocalizedSurahName(ayah.surahNumber, selectedLanguage);
                                const ayahTrans = isTopicBn ? ayah.translationBn : ayah.translationEn;
                                const topicAyahKey = `quran:${ayah.surahNumber}:${ayah.ayahNumber}`;
                                const topicAyahHl = highlightByItemKey[topicAyahKey];
                                const topicAyahHlStyle = topicAyahHl ? HIGHLIGHT_COLOR_STYLES[topicAyahHl.color] : null;
                                const topicAyahSource = `${sDisplay} (${ayah.surahNumber}:${ayah.ayahNumber})`;

                                return (
                                  <div
                                    key={ayah.id}
                                    data-highlight-section="quran"
                                    data-highlight-source={topicAyahSource}
                                    className={`space-y-2.5 pt-3.5 first:pt-0 border-t first:border-t-0 border-slate-100 dark:border-teal-900/30 rounded-xl transition ${
                                      isPlayingThisAyah
                                        ? 'p-3 bg-emerald-500/10 border-l-4 border-l-emerald-500'
                                        : topicAyahHlStyle
                                        ? `p-3 border ${isDay ? topicAyahHlStyle.cardDayClass : topicAyahHlStyle.cardNightClass}`
                                        : ''
                                    }`}
                                  >
                                    {/* Arabic Verse (Clean Uthmani right-aligned font with 13-rule Tajweed when ON) */}
                                    <p className="font-arabic text-right text-lg sm:text-2xl leading-loose font-bold text-black dark:text-white dir-rtl select-text">
                                      {tajweedColorMode ? (
                                        <TajweedArabicText
                                          text={ayah.arabic}
                                          isDay={isDay}
                                          selectedLanguage={selectedLanguage}
                                          activeRule={selectedTajweedRule}
                                        />
                                      ) : (
                                        <HighlightableText
                                          text={ayah.arabic}
                                          section="quran"
                                          themeMode={themeMode}
                                          selectedLanguage={selectedLanguage}
                                          soundEnabled={soundEnabled}
                                        />
                                      )}
                                    </p>

                                    {/* Translation (Directly beneath Arabic) */}
                                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal select-text">
                                      <HighlightableText
                                        text={ayahTrans}
                                        section="quran"
                                        themeMode={themeMode}
                                        selectedLanguage={selectedLanguage}
                                        soundEnabled={soundEnabled}
                                      />
                                    </p>

                                    {/* Clickable blue link & quick actions bar */}
                                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                                      <button
                                        onClick={() => {
                                          setSelectedTopicId(null);
                                          setActiveTab('all');
                                          loadSurah(ayah.surahNumber, ayah.ayahNumber);
                                          if (soundEnabled) soundHaptics.playTap();
                                        }}
                                        className="text-blue-500 hover:text-blue-600 dark:text-sky-400 dark:hover:text-sky-300 underline text-xs font-semibold cursor-pointer inline-flex items-center gap-1 transition"
                                        title={isTopicBn ? `পবিত্র কুরআনে ${sDisplay} (আয়াত : ${ayah.ayahNumber}) পড়ুন` : `Read ${sDisplay} (Ayah ${ayah.ayahNumber}) in Quran`}
                                      >
                                        {sDisplay} ({isTopicBn ? 'আয়াত' : 'Ayah'} : {ayah.ayahNumber})
                                      </button>

                                      <div className="flex items-center gap-1.5 ml-auto">
                                        {/* Highlight / Marker button */}
                                        <HighlightMarkerButton
                                          itemKey={topicAyahKey}
                                          text={`${ayah.arabic}\n${ayahTrans}`}
                                          source={topicAyahSource}
                                          section="quran"
                                          selectedLanguage={selectedLanguage}
                                          themeMode={themeMode}
                                          soundEnabled={soundEnabled}
                                          variant="icon"
                                        />

                                        {/* Tafsir reader button */}
                                        <button
                                          onClick={() => handleOpenTopicAyahTafsir(ayah)}
                                          className={`px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition cursor-pointer border ${
                                            isDay
                                              ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200'
                                              : 'bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 border-amber-700/50'
                                          }`}
                                          title={isTopicBn ? 'এই আয়াতের পূর্ণাঙ্গ তাফসীর পড়ুন' : 'Read full Tafsir for this verse'}
                                        >
                                          <BookOpen className="w-3 h-3" />
                                          <span>{isTopicBn ? 'তাফসীর' : 'Tafsir'}</span>
                                        </button>

                                        {/* Single ayah audio button */}
                                        <button
                                          onClick={() => handleToggleTopicAyahAudio(ayah)}
                                          className={`p-1.5 rounded-lg text-xs transition cursor-pointer border ${
                                            isPlayingThisAyah
                                              ? 'bg-emerald-600 text-white border-emerald-600'
                                              : 'text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-teal-950/40 border-transparent hover:border-emerald-200'
                                          }`}
                                          title={isTopicBn ? (isPlayingThisAyah ? 'অডিও থামান' : 'আয়াতের অডিও শুনুন') : (isPlayingThisAyah ? 'Pause Audio' : 'Listen to Ayah')}
                                        >
                                          {isPlayingThisAyah ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        </button>

                                        {/* Copy ayah text */}
                                        <button
                                          onClick={() => handleCopyTopicAyah(ayah)}
                                          className="p-1.5 rounded-lg text-xs text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-teal-900/40 transition cursor-pointer"
                                          title={isTopicBn ? 'আয়াত ও অনুবাদ কপি করুন' : 'Copy verse and translation'}
                                        >
                                          <Copy className="w-3.5 h-3.5" />
                                        </button>

                                        {/* Bookmark button */}
                                        <button
                                          onClick={() => toggleBookmark(ayah.surahNumber, ayah.ayahNumber, ayah.arabic, ayahTrans)}
                                          className={`p-1.5 rounded-lg text-xs transition cursor-pointer ${
                                            isBookmarked ? 'text-amber-500 bg-amber-500/10' : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                                          }`}
                                          title={isTopicBn ? (isBookmarked ? 'বুকমার্ক সরানো' : 'বুকমার্ক করুন') : (isBookmarked ? 'Remove Bookmark' : 'Bookmark Verse')}
                                        >
                                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400' : ''}`} />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Practical Takeaways */}
                      {currentTopic.practicalTakeawaysBn && currentTopic.practicalTakeawaysBn.length > 0 && (
                        <div
                          className={`rounded-2xl border p-4 sm:p-5 shadow-xs space-y-3 ${
                            isDay
                              ? 'bg-gradient-to-br from-emerald-50/70 to-teal-50/40 border-emerald-200 text-slate-900'
                              : 'bg-gradient-to-br from-[#061e24] to-[#04151b] border-emerald-800/40 text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-emerald-800 dark:text-emerald-300">
                            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>{isTopicBn ? 'বাস্তব জীবনের আমল ও করণীয় শিক্ষা:' : 'Practical Action Points & Life Lessons:'}</span>
                          </div>
                          <ul className="space-y-2 text-xs sm:text-sm pl-1">
                            {currentTopic.practicalTakeawaysBn.map((item, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2.5 leading-relaxed">
                                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold shrink-0 mt-0.5">
                                  {pIdx + 1}
                                </span>
                                <span>{getLocalizedTakeaway(item, selectedLanguage)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Related Authentic Hadith Collection */}
                      {currentTopic.hadiths && currentTopic.hadiths.length > 0 && (
                        <div className="space-y-3 pt-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                              <span>📜</span>
                              <span>{isTopicBn ? 'সংশ্লিষ্ট নির্ভরযোগ্য সহীহ হাদীস শরীফ' : 'Related Authentic Sahih Hadith'}</span>
                            </h3>
                            <span className="text-[11px] font-semibold text-slate-500 dark:text-teal-400">
                              {isTopicBn ? `${currentTopic.hadiths.length}টি সহীহ বর্ণনা` : `${currentTopic.hadiths.length} Authentic Narrations`}
                            </span>
                          </div>

                          <div className="space-y-3">
                            {currentTopic.hadiths.map((h, hIdx) => {
                              const hNar = isTopicBn ? h.narratorBn : (h.narratorEn || h.narratorBn);
                              const hTrans = isTopicBn ? h.translationBn : (h.translationEn || h.translationBn);
                              const hRef = getLocalizedHadithRef(h.referenceBn, selectedLanguage);
                              const hGrade = h.gradeBn ? getLocalizedHadithGrade(h.gradeBn, selectedLanguage) : '';
                              const hChap = h.chapterBn ? getLocalizedHadithChapter(h.chapterBn, selectedLanguage) : '';
                              const topicHadithKey = `topic_hadith:${currentTopic.id}:${h.id || hIdx}`;
                              const topicHadithHl = highlightByItemKey[topicHadithKey];
                              const topicHadithHlStyle = topicHadithHl ? HIGHLIGHT_COLOR_STYLES[topicHadithHl.color] : null;
                              const topicHadithSource = `${hRef || topicTitle} · ${hNar}`;
                              return (
                              <div
                                key={h.id || hIdx}
                                data-highlight-section="hadith"
                                data-highlight-source={topicHadithSource}
                                className={`rounded-2xl border p-4 sm:p-5 shadow-xs space-y-3 transition ${
                                  topicHadithHlStyle
                                    ? isDay
                                      ? topicHadithHlStyle.cardDayClass
                                      : topicHadithHlStyle.cardNightClass
                                    : isDay
                                    ? 'bg-amber-50/50 border-amber-200/80 text-slate-900'
                                    : 'bg-[#091f28] border-amber-500/25 text-white'
                                }`}
                              >
                                {/* Header with Narrator, Grade & Reference */}
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200/50 dark:border-amber-500/20 pb-2">
                                  <div className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                                    <span>🎙️</span>
                                    <span>{hNar}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 ml-auto">
                                    {hGrade && (
                                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                                        {isTopicBn ? 'মান:' : 'Grade:'} {hGrade}
                                      </span>
                                    )}
                                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                                      {hRef}
                                    </span>
                                  </div>
                                </div>

                                {/* Arabic Matn if available */}
                                {h.arabic && (
                                  <p className="font-arabic text-right text-base sm:text-lg leading-loose font-bold text-amber-950 dark:text-amber-100 dir-rtl select-text pt-1">
                                    <HighlightableText
                                      text={h.arabic}
                                      section="hadith"
                                      themeMode={themeMode}
                                      selectedLanguage={selectedLanguage}
                                      soundEnabled={soundEnabled}
                                    />
                                  </p>
                                )}

                                {/* Translation */}
                                <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200 italic font-medium select-text">
                                  "<HighlightableText
                                    text={hTrans}
                                    section="hadith"
                                    themeMode={themeMode}
                                    selectedLanguage={selectedLanguage}
                                    soundEnabled={soundEnabled}
                                  />"
                                </p>

                                {/* Bottom Chapter, Highlight & Copy Action */}
                                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-amber-200/40 dark:border-amber-500/10">
                                  <span>{hChap ? `${isTopicBn ? 'অধ্যায়:' : 'Chapter:'} ${hChap}` : (isTopicBn ? 'সহীহ হাদীস সংকলন' : 'Sahih Hadith Collection')}</span>
                                  <div className="flex items-center gap-1.5">
                                    <HighlightMarkerButton
                                      itemKey={topicHadithKey}
                                      text={`${h.arabic ? h.arabic + '\n' : ''}"${hTrans}"`}
                                      source={topicHadithSource}
                                      section="hadith"
                                      selectedLanguage={selectedLanguage}
                                      themeMode={themeMode}
                                      soundEnabled={soundEnabled}
                                      variant="icon"
                                    />
                                    <button
                                      onClick={() => handleCopyHadith(h)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 text-amber-900 dark:text-amber-200 font-bold transition cursor-pointer text-[11px]"
                                      title={isTopicBn ? 'হাদীসটি কপি করুন' : 'Copy Hadith'}
                                    >
                                      <Copy className="w-3 h-3" />
                                      <span>{isTopicBn ? 'কপি হাদীস' : 'Copy Hadith'}</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )})}
                          </div>
                        </div>
                      )}



                      {/* Related Topics Interactive Chips */}
                      {currentTopic.relatedTopics && currentTopic.relatedTopics.length > 0 && (
                        <div className="pt-2 space-y-2">
                          <span className="text-xs font-bold text-slate-500 dark:text-teal-400 flex items-center gap-1.5">
                            <span>🔗</span>
                            <span>{isTopicBn ? 'সম্পর্কিত অন্যান্য বিষয়সমূহ:' : 'Related Topics:'}</span>
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {currentTopic.relatedTopics.map(relName => {
                              const found = topicsDb.find(t => t.nameBn === relName);
                              const displayRel = found ? getLocalizedTopicName(found.nameBn, found.nameEn, selectedLanguage) : getLocalizedTopicName(relName, undefined, selectedLanguage);
                              return (
                                <button
                                  key={relName}
                                  onClick={() => {
                                    if (found) {
                                      setSelectedTopicId(found.id);
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                      if (soundEnabled) soundHaptics.playTap();
                                    }
                                  }}
                                  className={`px-3 py-1 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                                    isDay
                                      ? 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                                      : 'bg-[#081b22] hover:bg-[#0d2a35] text-slate-300 border-teal-900/60'
                                  }`}
                                >
                                  {displayRel}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Bottom Navigation Buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 pb-6 border-t border-slate-200/60 dark:border-teal-900/40">
                        {topicIndex > 0 ? (
                          <button
                            onClick={() => {
                              if (topicAudioRef.current) topicAudioRef.current.pause();
                              setIsTopicAudioPlaying(false);
                              setActiveTopicAudioId(null);
                              setSelectedTopicId(topicsDb[topicIndex - 1].id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                              if (soundEnabled) soundHaptics.playTap();
                            }}
                            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-teal-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-teal-900/40 transition cursor-pointer"
                          >
                            {isTopicBn ? '← পূর্ববর্তী বিষয়' : '← Previous Topic'}
                          </button>
                        ) : <div />}

                        <div className="flex items-center gap-2 ml-auto">
                          <button
                            onClick={() => {
                              if (topicAudioRef.current) topicAudioRef.current.pause();
                              setIsTopicAudioPlaying(false);
                              setActiveTopicAudioId(null);
                              setSelectedTopicId(null);
                              if (soundEnabled) soundHaptics.playTap();
                            }}
                            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-teal-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-teal-900/40 transition cursor-pointer"
                          >
                            {isTopicBn ? 'সকল বিষয়' : 'All Topics'}
                          </button>

                          {topicIndex < topicsDb.length - 1 && (
                            <button
                              onClick={() => {
                                if (topicAudioRef.current) topicAudioRef.current.pause();
                                setIsTopicAudioPlaying(false);
                                setActiveTopicAudioId(null);
                                setSelectedTopicId(topicsDb[topicIndex + 1].id);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                if (soundEnabled) soundHaptics.playTap();
                              }}
                              className="px-5 py-2 rounded-xl border border-[#c48c69] text-[#7d3b1b] dark:text-amber-200 hover:bg-amber-500/10 transition font-bold text-xs sm:text-sm cursor-pointer shadow-xs"
                            >
                              {isTopicBn ? 'পরের আয়াত / বিষয় →' : 'Next Verse / Topic →'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          ) : activeTab === 'dikkha' ? (
            <React.Suspense fallback={
              <div className="py-20 text-center text-xs font-bold opacity-70 animate-pulse">
                {selectedLanguage === 'bn' ? 'কুরআন দীক্ষা লোড হচ্ছে...' : 'Loading Quran Dikkha...'}
              </div>
            }>
              <QuranDikkhaView
                themeMode={themeMode}
                selectedLanguage={selectedLanguage}
                soundEnabled={soundEnabled}
                voiceGender={voiceGender}
                onUpdateVoiceGender={onUpdateVoiceGender}
              />
            </React.Suspense>
          ) : activeTab === 'bookmarks' ? (
            <div className="space-y-3">
              {bookmarks.length === 0 ? (
                <div
                  className={`p-8 rounded-[28px] border text-center space-y-2 ${
                    isDay ? 'bg-white border-[#dcebe8]' : 'bg-[#0e1c26] border-[#1a3342]'
                  }`}
                >
                  <Bookmark className="w-10 h-10 mx-auto text-amber-500/40" />
                  <h4 className={`font-bold text-sm ${isDay ? 'text-slate-800' : 'text-white'}`}>
                    No bookmarks saved
                  </h4>
                  <p className="text-xs text-[#64748b] max-w-sm mx-auto">
                    Tap the 3-dots menu on any verse while reading to save bookmarks.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {bookmarks.map((b) => (
                    <div
                      key={`${b.surahNumber}-${b.ayahNumber}`}
                      onClick={() => loadSurah(b.surahNumber, b.ayahNumber)}
                      className={`p-4 rounded-2xl border transition cursor-pointer hover:scale-[1.01] active:scale-98 ${
                        isDay
                          ? 'bg-white border-[#dcebe8] hover:border-[#006747] shadow-sm'
                          : 'bg-[#0e1c26] border-[#1a3342] hover:border-[#10b981]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-xs font-bold ${
                            isDay ? 'text-[#005a3e]' : 'text-[#10b981]'
                          }`}
                        >
                          {getLocalizedSurahName(b.surahNumber, selectedLanguage)} • {selectedLanguage === 'bn' ? `আয়াত ${b.ayahNumber}` : `Ayah ${b.ayahNumber}`}
                        </span>
                        <span className="text-[10px] text-[#64748b]">
                          {new Date(b.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p
                        className={`text-xs line-clamp-2 italic ${
                          isDay ? 'text-slate-700' : 'text-slate-200'
                        }`}
                      >
                        "{b.translationSnippet || b.arabicSnippet}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
          {/* Surah Card Directory Grid */}
          <div className="space-y-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:space-y-0 sm:gap-3.5">
            {filteredSurahs.map((surah) => {
              const localizedName = getLocalizedSurahName(surah.number, selectedLanguage);
              const localizedMeaning = getLocalizedSurahMeaning(surah.number, selectedLanguage) || surah.englishNameTranslation;
              const pageNumber = MADANI_SURAH_PAGES[surah.number] || 1;

              return (
                <div
                  key={surah.number}
                  onClick={() => {
                    loadSurah(surah.number);
                  }}
                  onMouseEnter={() => handleSurahHover(surah.number)}
                  onTouchStart={() => handleSurahHover(surah.number)}
                  className={`p-4 rounded-[1.375rem] border transition-all duration-200 cursor-pointer hover:shadow-xl hover:scale-[1.01] active:scale-98 flex flex-col justify-between gap-3 ${
                    isDay
                      ? 'bg-white border-[#dcebe8] hover:border-[#006747] shadow-sm shadow-[#006747]/5'
                      : 'bg-[#0e1c26] border-[#1a3342] hover:border-[#285d77] shadow-md shadow-black/40'
                  }`}
                >
                  {/* Top Section: Number + Localized Title & Meaning + Arabic Name */}
                  <div className="flex items-start justify-between gap-2.5">
                    {/* Left: Number Badge + Title/Meaning */}
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      {/* Number Box */}
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold text-xs shrink-0 shadow-inner mt-0.5 ${
                          isDay
                            ? 'bg-[#e6f7f2] text-[#00875a] border-[#c3edd9]'
                            : 'bg-[#07131b] text-[#10b981] border-[#162c3a]'
                        }`}
                      >
                        {selectedLanguage === 'ar' ? toArabicNumerals(surah.number) : surah.number}
                      </div>

                      {/* Title & Metadata */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <h4
                            className={`text-sm sm:text-base font-extrabold truncate tracking-tight ${
                              isDay ? 'text-[#0a3328]' : 'text-white'
                            }`}
                          >
                            {localizedName}
                          </h4>
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        </div>

                        <p className={`text-xs truncate font-medium mt-0.5 ${isDay ? 'text-slate-500' : 'text-[#94a3b8]'}`}>
                          {localizedMeaning}
                        </p>

                        <p className={`text-[0.6875rem] font-semibold mt-0.5 ${isDay ? 'text-[#00875a]' : 'text-[#34d399]'}`}>
                          {getLocalizedAyahsAndJuz(surah.numberOfAyahs, surah.startJuz, surah.revelationType, selectedLanguage)}
                        </p>
                      </div>
                    </div>

                    {/* Right: Traditional Arabic Calligraphy Script */}
                    <div className="text-right shrink-0 pl-1">
                      <div
                        className={`font-arabic text-xl sm:text-2xl font-bold leading-tight drop-shadow-xs ${
                          isDay ? 'text-[#006747]' : 'text-[#10b981]'
                        }`}
                      >
                        {surah.name}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Footer Row: Revelation Type, Page Number & Action Buttons */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-emerald-950/70 text-xs">
                    {/* Left: Revelation Type & Page Number */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          surah.revelationType === 'Meccan'
                            ? isDay
                              ? 'bg-amber-50 border-amber-300 text-amber-900 font-extrabold'
                              : 'bg-amber-950/60 border-amber-800/60 text-amber-300'
                            : isDay
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-extrabold'
                            : 'bg-emerald-950/60 border-emerald-800/60 text-emerald-300'
                        }`}
                      >
                        {getLocalizedRevelationType(surah.revelationType, selectedLanguage)}
                      </span>

                      <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                        {selectedLanguage === 'bn' ? `পৃষ্ঠা ${pageNumber}` : `Page ${pageNumber}`}
                      </span>
                    </div>

                    {/* Right: Quick Action Buttons (Pure Arabic & Tafsir) */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsNuraniMode(true);
                          loadSurah(surah.number);
                          if (soundEnabled) soundHaptics.playTap();
                        }}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 transition active:scale-95 cursor-pointer shadow-xs ${
                          isDay
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                            : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
                        }`}
                        title={selectedLanguage === 'bn' ? 'শুধু আরবি মুসহাফ পেজে তিলাওয়াত করুন' : 'Read in Pure Arabic Mushaf mode'}
                      >
                        <span>📖</span>
                        <span>{selectedLanguage === 'bn' ? 'শুধু আরবি' : selectedLanguage === 'ar' ? 'المصحف' : 'Arabic'}</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          loadSurah(surah.number, 1, true);
                          if (soundEnabled) soundHaptics.playTap();
                        }}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 transition active:scale-95 cursor-pointer shadow-xs ${
                          isDay
                            ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                            : 'bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25'
                        }`}
                        title={selectedLanguage === 'bn' ? 'সূরার তাফসীর পড়ুন' : 'Read Surah Tafsir'}
                      >
                        <BookOpen className="w-3 h-3 text-amber-500" />
                        <span>{selectedLanguage === 'bn' ? 'তাফসীর' : selectedLanguage === 'ar' ? 'التفسير' : 'Tafsir'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          </>
        )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAFSIR MODAL (PORTALED DIRECTLY TO BODY)                */}
      {/* ======================================================== */}
      {showTafsirModal && activeTafsirAyah && surahDetail && typeof document !== 'undefined' && createPortal(
        <div
          className={`fixed inset-0 z-[9999] w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-200 ${
            isDay
              ? 'bg-white text-slate-900'
              : 'bg-[#0e1c26] text-white'
          }`}
        >
          <div className="w-full h-full flex flex-col overflow-hidden">

            {/* STICKY MODAL HEADER (Always visible, never scrolls away) */}
            <div
              className={`p-4 border-b flex items-center justify-between gap-2.5 shrink-0 ${
                isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'
              }`}
            >
              {/* Left: Back/Close Arrow & Surah Info */}
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  onClick={handleCloseTafsir}
                  className={`p-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 border text-xs font-bold shrink-0 active:scale-95 ${
                    isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-[#0e1c26] border-[#1a3342] text-white hover:bg-[#152e3c]'
                  }`}
                  title={selectedLanguage === 'bn' ? 'তাফসীর বন্ধ করে কুরআনে ফিরুন' : 'Close and Back to Quran'}
                >
                  <ArrowLeft className="w-4 h-4 text-[#10b981] stroke-[2.5]" />
                  <span className="hidden sm:inline">{selectedLanguage === 'bn' ? 'ফিরে যান' : 'Back'}</span>
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-amber-400 text-black uppercase shrink-0">
                      {selectedLanguage === 'bn' ? 'তাফসীর' : 'Tafsir'}
                    </span>
                    <h3 className="font-extrabold text-xs sm:text-sm truncate">
                      {getLocalizedSurahName(surahDetail.number, selectedLanguage)}
                    </h3>
                  </div>
                  <p className="text-[11px] text-[#10b981] font-bold truncate mt-0.5">
                    {selectedLanguage === 'bn' ? 'আয়াত' : 'Ayah'} {activeTafsirAyah.number} / {surahDetail.numberOfAyahs} ({surahDetail.name})
                  </p>
                </div>
              </div>

              {/* Center: Fast Ayah Switcher Dropdown */}
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <button
                  onClick={handlePrevTafsirAyah}
                  disabled={activeTafsirAyah.number <= 1}
                  className="p-1.5 rounded-xl border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  title="Previous Ayah"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <select
                  value={activeTafsirAyah.number}
                  onChange={(e) => handleSelectTafsirAyahNumber(Number(e.target.value))}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold border focus:outline-none cursor-pointer ${
                    isDay ? 'bg-white border-slate-200 text-[#006747]' : 'bg-[#0e1c26] border-[#1a3342] text-[#10b981]'
                  }`}
                >
                  {surahDetail.ayahs.map((a) => (
                    <option key={a.number} value={a.number} className="bg-slate-900 text-white">
                      {selectedLanguage === 'bn' ? `আয়াত ${a.number}` : `Ayah ${a.number}`}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleNextTafsirAyah}
                  disabled={activeTafsirAyah.number >= surahDetail.numberOfAyahs}
                  className="p-1.5 rounded-xl border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  title="Next Ayah"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right: Font Size & Close X */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    const sizes: ('sm' | 'base' | 'lg' | 'xl')[] = ['sm', 'base', 'lg', 'xl'];
                    const curIdx = sizes.indexOf(tafsirFontSize);
                    const nextSize = sizes[(curIdx + 1) % sizes.length];
                    setTafsirFontSize(nextSize);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-2 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                    isDay ? 'bg-white border-slate-200 text-slate-700' : 'bg-[#0e1c26] border-[#1a3342] text-slate-200'
                  }`}
                  title="Font Size"
                >
                  <Type className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase font-mono">{tafsirFontSize}</span>
                </button>

                <button
                  onClick={handleCloseTafsir}
                  className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 active:scale-95 transition cursor-pointer"
                  title={selectedLanguage === 'bn' ? 'বন্ধ করুন' : 'Close'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SCROLLABLE MODAL CONTENT BODY (Smoothly resets to top) */}
            <div
              ref={tafsirScrollRef}
              data-highlight-section="tafsir"
              data-highlight-source={`${getLocalizedSurahName(surahDetail.number, selectedLanguage)} (${surahDetail.number}:${activeTafsirAyah.number}) • ${tafsirContent?.author || 'Tafsir'}`}
              className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
            >
              {/* Tafsir Book & Language Selector Ribbon */}
              <div
                className={`p-3 rounded-2xl border flex items-center justify-between gap-2.5 ${
                  isDay ? 'bg-[#edf5f4] border-[#d2ece9]' : 'bg-[#07131b] border-[#162c3a]'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#10b981] shrink-0 whitespace-nowrap">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{selectedLanguage === 'bn' ? 'তাফসীর গ্রন্থ:' : 'Tafsir Edition:'}</span>
                </div>
                <select
                  value={selectedTafsirId}
                  onChange={(e) => {
                    setSelectedTafsirId(Number(e.target.value));
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold border focus:outline-none cursor-pointer min-w-0 max-w-[60%] ${
                    isDay ? 'bg-white border-[#c5e3df] text-[#006747]' : 'bg-[#0e1c26] border-[#1a3342] text-[#10b981]'
                  }`}
                >
                  {AVAILABLE_TAFSIRS.map((t) => (
                    <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                      {selectedLanguage === 'bn' ? t.nameBn : t.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Arabic Ayah Preview Card */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border space-y-2.5 ${
                  isDay ? 'bg-[#f8fafc] border-slate-200' : 'bg-[#07131b] border-[#162c3a]'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-2 border-slate-200 dark:border-[#162c3a]">
                  <span
                    className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold ${
                      isDay
                        ? 'border-[#006747] bg-[#edf5f4] text-[#005a3e]'
                        : 'border-[#10b981] bg-[#071922] text-[#10b981]'
                    }`}
                  >
                    {activeTafsirAyah.number}
                  </span>
                  <button
                    onClick={() => playAyahAudio(activeTafsirAyah)}
                    className={`px-2.5 py-1 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                      isPlaying && playingMode === 'ayah' && currentPlayingAyahNum === activeTafsirAyah.number
                        ? 'bg-[#10b981] text-black border-[#10b981]'
                        : isDay
                        ? 'bg-white border-slate-200 text-[#006747]'
                        : 'bg-[#0e1c26] border-[#1a3342] text-[#10b981]'
                    }`}
                  >
                    {isPlaying && playingMode === 'ayah' && currentPlayingAyahNum === activeTafsirAyah.number ? (
                      <Pause className="w-3 h-3 fill-current" />
                    ) : (
                      <Play className="w-3 h-3 fill-current" />
                    )}
                    <span>
                      {isPlaying && playingMode === 'ayah' && currentPlayingAyahNum === activeTafsirAyah.number
                        ? (selectedLanguage === 'bn' ? 'থামান' : 'Pause')
                        : (selectedLanguage === 'bn' ? 'তিলাওয়াত' : 'Recite')}
                    </span>
                  </button>
                </div>

                <div
                  dir="rtl"
                  className={`font-arabic text-xl sm:text-2xl font-bold text-right leading-[2.2] py-1 select-text ${
                    isDay ? 'text-[#0f172a]' : 'text-[#f8fafc]'
                  }`}
                >
                  <HighlightableText
                    text={activeTafsirAyah.arabic}
                    section="tafsir"
                    themeMode={themeMode}
                    selectedLanguage={selectedLanguage}
                    soundEnabled={soundEnabled}
                  />
                </div>

                <div className={`text-xs sm:text-sm italic font-sans leading-relaxed select-text ${isDay ? 'text-slate-700' : 'text-[#e2e8f0]'}`}>
                  "<HighlightableText
                    text={surahDetail?.ayahs.find((a) => a.number === activeTafsirAyah.number)?.translation || activeTafsirAyah.translation}
                    section="tafsir"
                    themeMode={themeMode}
                    selectedLanguage={selectedLanguage}
                    soundEnabled={soundEnabled}
                  />"
                </div>
              </div>

              {/* Detailed Tafsir Text Content */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${
                  isDay ? 'bg-white border-[#dcebe8]' : 'bg-[#0a1620] border-[#162c3a]'
                }`}
              >
                {/* Author Badge & Actions */}
                <div className="flex items-center justify-between gap-2 flex-wrap border-b pb-2.5 border-slate-200 dark:border-[#162c3a]">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs font-bold">
                    <Book className="w-3.5 h-3.5" />
                    <span>{tafsirContent?.author || (selectedLanguage === 'bn' ? 'তাফসীর ইবনে কাছীর' : 'Tafsir Ibn Kathir')}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handleCopyTafsirText}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                        isTafsirCopied
                          ? 'bg-[#10b981] text-black border-[#10b981]'
                          : isDay
                          ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                          : 'bg-[#07131b] hover:bg-[#152e3c] border-[#162c3a] text-slate-200'
                      }`}
                    >
                      {isTafsirCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{isTafsirCopied ? (selectedLanguage === 'bn' ? 'কপি হয়েছে' : 'Copied') : (selectedLanguage === 'bn' ? 'কপি' : 'Copy')}</span>
                    </button>

                    <button
                      onClick={() =>
                        toggleBookmark(surahDetail.number, activeTafsirAyah.number, activeTafsirAyah.arabic, activeTafsirAyah.translation)
                      }
                      className={`p-1.5 rounded-lg border cursor-pointer active:scale-95 ${
                        isAyahBookmarked(surahDetail.number, activeTafsirAyah.number)
                          ? 'bg-amber-500/20 border-amber-500/50 text-amber-500'
                          : isDay
                          ? 'bg-slate-100 border-slate-200 text-slate-500'
                          : 'bg-[#07131b] border-[#162c3a] text-slate-400'
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          isAyahBookmarked(surahDetail.number, activeTafsirAyah.number) ? 'fill-current' : ''
                        }`}
                      />
                    </button>

                    <HighlightMarkerButton
                      itemKey={`tafsir:${surahDetail.number}:${activeTafsirAyah.number}:${selectedTafsirId}`}
                      text={tafsirContent?.text?.slice(0, 320) || activeTafsirAyah.translation}
                      source={`${getLocalizedSurahName(surahDetail.number, selectedLanguage)} (${surahDetail.number}:${activeTafsirAyah.number}) • ${tafsirContent?.author || 'Tafsir'}`}
                      section="tafsir"
                      selectedLanguage={selectedLanguage}
                      themeMode={themeMode}
                      soundEnabled={soundEnabled}
                      variant="pill"
                    />

                    <ShareDownloadButtons
                      variant="compact"
                      selectedLanguage={selectedLanguage}
                      themeMode={themeMode}
                      onShare={() => {
                        const data = buildTafsirShareContent();
                        if (!data) return;
                        if (soundEnabled) soundHaptics.playTap();
                        setShareModalFocus('share');
                        setShareModalContent(data);
                      }}
                      onDownload={() => {
                        const data = buildTafsirShareContent();
                        if (!data) return;
                        if (soundEnabled) soundHaptics.playTap();
                        setShareModalFocus('download');
                        setShareModalContent(data);
                      }}
                    />
                  </div>
                </div>

                {/* Tafsir Body text */}
                {isLoadingTafsir ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="w-8 h-8 mx-auto border-3 border-[#10b981] border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs text-[#64748b]">
                      {selectedLanguage === 'bn' ? 'তাফসীর লোড হচ্ছে...' : 'Loading Tafsir...'}
                    </p>
                  </div>
                ) : tafsirContent?.text ? (
                  <div className="space-y-3 select-text">
                    {tafsirContent.text
                      .split(/\n{2,}|\n(?=[১-৯0-9]+\.|\([১-৯0-9]+\)|\[[১-৯0-9]+\])/g)
                      .map((paragraph, pIdx) => {
                        const cleanP = paragraph.trim();
                        if (!cleanP) return null;
                        return (
                          <div
                            key={pIdx}
                            className={`leading-relaxed font-sans text-justify ${
                              tafsirFontSize === 'sm'
                                ? 'text-xs leading-relaxed'
                                : tafsirFontSize === 'base'
                                ? 'text-xs sm:text-sm leading-relaxed'
                                : tafsirFontSize === 'lg'
                                ? 'text-sm sm:text-base leading-relaxed'
                                : 'text-base sm:text-lg leading-relaxed'
                            } ${isDay ? 'text-slate-800' : 'text-[#e2e8f0]'}`}
                          >
                            <HighlightableText
                              text={cleanP}
                              section="tafsir"
                              themeMode={themeMode}
                              selectedLanguage={selectedLanguage}
                              soundEnabled={soundEnabled}
                            />
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-slate-400">
                    {selectedLanguage === 'bn' ? 'তাফসীর তথ্য পাওয়া যায়নি।' : 'Tafsir information not available.'}
                  </div>
                )}
              </div>
            </div>

            {/* STICKY BOTTOM ACTION BAR (Always accessible) */}
            <div
              className={`p-3 border-t flex items-center justify-between gap-2 shrink-0 ${
                isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'
              }`}
            >
              <button
                onClick={handlePrevTafsirAyah}
                disabled={activeTafsirAyah.number <= 1}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition active:scale-95 cursor-pointer border ${
                  activeTafsirAyah.number <= 1
                    ? 'opacity-30 cursor-not-allowed border-transparent'
                    : isDay
                    ? 'bg-white border-slate-200 text-[#006747]'
                    : 'bg-[#0e1c26] border-[#1a3342] text-[#10b981]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{selectedLanguage === 'bn' ? 'পূর্ববর্তী' : 'Prev'}</span>
              </button>

              <button
                onClick={handleCloseTafsir}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-md text-white ${
                  isDay ? 'bg-[#006747] hover:bg-[#007a52]' : 'bg-[#006747] hover:bg-[#008f5d]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{selectedLanguage === 'bn' ? 'পড়া সম্পন্ন (বন্ধ করুন)' : 'Close'}</span>
              </button>

              <button
                onClick={handleNextTafsirAyah}
                disabled={activeTafsirAyah.number >= surahDetail.numberOfAyahs}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition active:scale-95 cursor-pointer border ${
                  activeTafsirAyah.number >= surahDetail.numberOfAyahs
                    ? 'opacity-30 cursor-not-allowed border-transparent'
                    : isDay
                    ? 'bg-white border-slate-200 text-[#006747]'
                    : 'bg-[#0e1c26] border-[#1a3342] text-[#10b981]'
                }`}
              >
                <span>{selectedLanguage === 'bn' ? 'পরবর্তী' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ======================================================== */}
      {/* SURAH DETAILS MODAL                                      */}
      {/* ======================================================== */}
      {showDetailsModal && surahDetail && typeof document !== 'undefined' && createPortal(
        <div
          className={`fixed inset-0 z-[9999] w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-200 ${
            isDay
              ? 'bg-white text-slate-900'
              : 'bg-[#0e1c26] text-white'
          }`}
        >
          <div className="w-full h-full flex flex-col overflow-hidden">
            <div
              className={`px-4 py-3.5 sm:px-6 flex items-center justify-between border-b shrink-0 ${
                isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'
              }`}
            >
              <h3 className="font-bold text-base">
                {selectedLanguage === 'bn' ? 'সূরার পরিচিতি ও বিবরণ' : 'Surah Details'}
              </h3>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 active:scale-95 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">

            <div className="text-center py-2 space-y-1">
              <div className="font-arabic text-3xl font-bold text-[#10b981]">
                {surahDetail.name}
              </div>
              <h4 className="text-lg font-bold">
                {getLocalizedSurahName(surahDetail.number, selectedLanguage)}
              </h4>
              <p className="text-xs text-[#64748b]">
                {getLocalizedSurahMeaning(surahDetail.number, selectedLanguage) || surahDetail.englishNameTranslation}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div
                className={`p-3 rounded-xl border ${
                  isDay ? 'bg-[#edf5f4] border-[#d2ece9]' : 'bg-[#07131b] border-[#162c3a]'
                }`}
              >
                <span className="text-[10px] text-[#64748b]">
                  {selectedLanguage === 'bn' ? 'মোট আয়াত' : 'Total Ayahs'}
                </span>
                <p className="font-bold text-sm text-[#10b981]">{surahDetail.numberOfAyahs}</p>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  isDay ? 'bg-[#edf5f4] border-[#d2ece9]' : 'bg-[#07131b] border-[#162c3a]'
                }`}
              >
                <span className="text-[10px] text-[#64748b]">
                  {selectedLanguage === 'bn' ? 'অবতীর্ণের স্থান' : 'Revelation Place'}
                </span>
                <p className="font-bold text-sm text-[#10b981]">{surahDetail.revelationType}</p>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  isDay ? 'bg-[#edf5f4] border-[#d2ece9]' : 'bg-[#07131b] border-[#162c3a]'
                }`}
              >
                <span className="text-[10px] text-[#64748b]">
                  {selectedLanguage === 'bn' ? 'পারা / জুয' : 'Juz'}
                </span>
                <p className="font-bold text-sm text-[#10b981]">Juz {surahDetail.startJuz}</p>
              </div>

              <div
                className={`p-3 rounded-xl border ${
                  isDay ? 'bg-[#edf5f4] border-[#d2ece9]' : 'bg-[#07131b] border-[#162c3a]'
                }`}
              >
                <span className="text-[10px] text-[#64748b]">
                  {selectedLanguage === 'bn' ? 'সূরা ক্রম' : 'Surah Number'}
                </span>
                <p className="font-bold text-sm text-[#10b981]">#{surahDetail.number}</p>
              </div>
            </div>

            {/* Reciter Selector inside Details */}
            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-bold text-[#64748b]">
                {selectedLanguage === 'bn' ? 'ক্বারী নির্বাচন করুন' : 'Select Reciter'}
              </label>
              <select
                value={selectedReciterId}
                onChange={(e) => setSelectedReciterId(e.target.value)}
                className={`w-full p-2.5 rounded-xl border text-xs font-semibold focus:outline-none cursor-pointer ${
                  isDay
                    ? 'bg-white border-[#d2ece9] text-[#005a3e]'
                    : 'bg-[#07131b] border-[#162c3a] text-[#94a3b8]'
                }`}
              >
                {QURAN_RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.subtext})
                  </option>
                ))}
              </select>
            </div>
            </div>

            <div className={`px-4 py-3 sm:px-6 border-t shrink-0 ${isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'}`}>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#006747] hover:bg-[#007a52] text-white font-bold text-xs cursor-pointer transition active:scale-95"
              >
                {selectedLanguage === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ======================================================== */}
      {/* RECITATION ANIMATION TYPE SELECTOR MODAL                  */}
      {/* ======================================================== */}
      {showAnimationModal && typeof document !== 'undefined' && createPortal(
        <div
          className={`fixed inset-0 z-[9999] w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-200 ${
            isDay
              ? 'bg-white text-slate-900'
              : 'bg-[#0e1c26] text-white'
          }`}
        >
          <div className="w-full h-full flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div
              className={`px-4 py-3.5 sm:px-6 border-b flex items-center justify-between shrink-0 ${
                isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center ${
                  isDay ? 'bg-emerald-100 text-[#006747]' : 'bg-emerald-500/20 text-[#10b981]'
                }`}>
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold">
                    {selectedLanguage === 'bn' ? 'তিলাওয়াত অ্যানিমেশন স্টাইল' : 'Recitation Animation Styles'}
                  </h3>
                  <p className="text-[11px] text-[#10b981] font-bold">
                    {selectedLanguage === 'bn'
                      ? 'পড়ার সময় সক্রিয় শব্দের মুভিং ও হাইলাইট ইফেক্ট'
                      : 'Choose how active words move and highlight during audio recitation'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowAnimationModal(false)}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 active:scale-95 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
              {/* LIVE INTERACTIVE PREVIEW BOX */}
              <div
                className={`p-4 rounded-2xl border text-center relative overflow-hidden ${
                  isDay
                    ? 'bg-gradient-to-br from-emerald-50/60 to-white border-emerald-200'
                    : 'bg-[#07131b] border-emerald-900/40'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                    {selectedLanguage === 'bn' ? 'লাইভ প্রিভিউ:' : 'Live Preview:'}
                  </span>
                  <span className="text-emerald-500 font-mono">
                    {selectedLanguage === 'bn'
                      ? WORD_ANIMATION_OPTIONS.find((o) => o.id === wordAnimationType)?.tagBn
                      : WORD_ANIMATION_OPTIONS.find((o) => o.id === wordAnimationType)?.tagEn}
                  </span>
                </div>

                {/* Simulated Word Card Preview */}
                <div className="py-4 flex justify-center items-center">
                  {(() => {
                    if (wordAnimationType === 'glow') {
                      return (
                        <div className={`relative flex flex-col items-center justify-center text-center px-5 py-3 rounded-2xl border-[2.5px] border-[#008763] anim-word-glow ${
                          isDay ? 'bg-[#d1fae5] text-[#006747] ring-4 ring-emerald-500/20' : 'bg-emerald-950/90 text-emerald-200 border-emerald-400 ring-4 ring-emerald-400/25'
                        }`}>
                          <span className="font-arabic text-3xl font-black">ٱلرَّحْمَٰنِ</span>
                          <span className="text-xs font-bold mt-1">{selectedLanguage === 'bn' ? 'পরম করুণাময়' : 'The Most Merciful'}</span>
                        </div>
                      );
                    }
                    // minimal
                    return (
                      <div className={`relative flex flex-col items-center justify-center text-center px-5 py-3 rounded-2xl border-[2px] border-[#008763] ${
                        isDay ? 'bg-[#ecfdf5] text-[#006747]' : 'bg-emerald-950/70 text-emerald-200 border-emerald-500'
                      }`}>
                        <span className="font-arabic text-3xl font-black">ٱلرَّحْمَٰنِ</span>
                        <span className="text-xs font-bold mt-1">{selectedLanguage === 'bn' ? 'পরম করুণাময়' : 'The Most Merciful'}</span>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Grid of Animation Styles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WORD_ANIMATION_OPTIONS.map((opt) => {
                  const isSelected = wordAnimationType === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => {
                        setWordAnimationType(opt.id);
                        try {
                          localStorage.setItem('noor_quran_word_anim', opt.id);
                        } catch {}
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer text-left relative flex flex-col justify-between ${
                        isSelected
                          ? isDay
                            ? 'bg-emerald-50/90 border-[#008763] ring-2 ring-emerald-500/30 shadow-md'
                            : 'bg-emerald-950/70 border-emerald-400 ring-2 ring-emerald-400/30 shadow-md'
                          : isDay
                          ? 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                          : 'bg-[#091620] border-[#152a36] hover:border-emerald-800 hover:bg-[#0c1e2b]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl shrink-0">{opt.icon}</span>
                          <div>
                            <div className="font-extrabold text-xs sm:text-sm flex items-center gap-1.5">
                              <span>{selectedLanguage === 'bn' ? opt.nameBn : opt.nameEn}</span>
                            </div>
                            <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.2 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                              {selectedLanguage === 'bn' ? opt.tagBn : opt.tagEn}
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-[#008763] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </div>

                      <p className="text-[11px] leading-relaxed opacity-85 mt-2.5">
                        {selectedLanguage === 'bn' ? opt.descBn : opt.descEn}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Bottom Confirm Button */}
            <div
              className={`p-4 border-t flex items-center justify-between gap-3 shrink-0 ${
                isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'
              }`}
            >
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {selectedLanguage === 'bn' ? 'স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়েছে' : 'Saved automatically'}
              </div>

              <button
                onClick={() => {
                  setShowAnimationModal(false);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-extrabold text-white transition active:scale-95 cursor-pointer shadow-lg flex items-center gap-1.5 ${
                  isDay ? 'bg-[#008763] hover:bg-[#007052]' : 'bg-[#008763] hover:bg-[#009b68]'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>{selectedLanguage === 'bn' ? 'পছন্দ নিশ্চিত করুন' : 'Confirm & Apply'}</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ======================================================== */}
      {/* OTHERS OPTIONS & SECONDARY TOOLS MODAL                   */}
      {/* ======================================================== */}
      {showOthersModal && typeof document !== 'undefined' && createPortal(
        <div
          className={`fixed inset-0 z-[9999] w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-200 ${
            isDay
              ? 'bg-white text-slate-900'
              : 'bg-[#0e1c26] text-white'
          }`}
        >
          <div className="w-full h-full flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div
              className={`px-4 py-3.5 sm:px-6 border-b flex items-center justify-between shrink-0 ${
                isDay ? 'bg-[#f8fafc] border-[#e8f3f1]' : 'bg-[#0a1620] border-[#152936]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center ${
                  isDay ? 'bg-indigo-100 text-indigo-700' : 'bg-indigo-500/20 text-indigo-400'
                }`}>
                  <LayoutGrid className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold">
                    {selectedLanguage === 'bn' ? 'অন্যান্য অপশন ও টুলস' : 'Others Options & Tools'}
                  </h3>
                  <p className="text-[11px] text-emerald-500 font-bold">
                    {selectedLanguage === 'bn' ? 'তাফসীর, তাজবীদ, অডিও সেভ ও অতিরিক্ত সেটিংস' : 'Tafsir, Tajweed, Offline Audio & Extra Settings'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowOthersModal(false)}
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 active:scale-95 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Options Grid */}
            <div className="flex-1 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3 content-start overflow-y-auto">
              {/* Option 1: Tafsir */}
              <button
                onClick={() => {
                  setShowOthersModal(false);
                  const firstAyah = displayedAyahs[0] || surahDetail?.ayahs[0];
                  if (firstAyah) handleOpenTafsir(firstAyah);
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  isDay
                    ? 'bg-amber-50/50 hover:bg-amber-50 border-amber-200 text-slate-900'
                    : 'bg-[#14231f] hover:bg-[#1a2d28] border-amber-500/30 text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm">
                      {selectedLanguage === 'bn' ? 'তাফসীর ও ব্যাখ্যা' : 'Tafsir & Commentary'}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'ইবনে কাছীর, জাকারিয়া ও তাফহীমুল কুরআন' : 'Ibn Kathir, Zakariya & Tafheemul Quran'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 2: Color Tajweed & Pronunciation */}
              <button
                onClick={() => {
                  setTajweedColorMode((prev) => {
                    const next = !prev;
                    if (!next) setSelectedTajweedRule(null);
                    return next;
                  });
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  tajweedColorMode
                    ? isDay ? 'bg-rose-50/60 border-rose-200' : 'bg-rose-950/30 border-rose-800/40'
                    : isDay ? 'bg-white hover:bg-slate-50 border-slate-200' : 'bg-[#091620] hover:bg-[#0d1d2b] border-[#152a36]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-500 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm flex items-center gap-2">
                      <span>{selectedLanguage === 'bn' ? 'রঙিন তাজবীদ ও উচ্চারণ' : 'Color Tajweed & Rules'}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-black ${
                        tajweedColorMode ? 'bg-rose-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {tajweedColorMode ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'রঙিন অক্ষরের তাজবীদ নিয়ম ও সঠিক উচ্চারণ' : 'Color-coded Tajweed pronunciation highlights'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 2.1: Word by Word Meaning Mode */}
              <button
                onClick={() => {
                  setWordByWordMode(!wordByWordMode);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  wordByWordMode
                    ? isDay ? 'bg-emerald-50/60 border-emerald-200' : 'bg-emerald-950/30 border-emerald-800/40'
                    : isDay ? 'bg-white hover:bg-slate-50 border-slate-200' : 'bg-[#091620] hover:bg-[#0d1d2b] border-[#152a36]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                    <Book className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm flex items-center gap-2">
                      <span>{selectedLanguage === 'bn' ? 'শব্দে শব্দে অর্থ' : 'Word by Word Meaning'}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-black ${
                        wordByWordMode ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {wordByWordMode ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'প্রতিটি আরবি শব্দের নিচে স্বতন্ত্র বাংলা অর্থ' : 'Individual word-by-word translations below each term'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 2.2: Translation Display Toggle */}
              <button
                onClick={() => {
                  setShowTranslation(!showTranslation);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  showTranslation
                    ? isDay ? 'bg-teal-50/60 border-teal-200' : 'bg-teal-950/30 border-teal-800/40'
                    : isDay ? 'bg-white hover:bg-slate-50 border-slate-200' : 'bg-[#091620] hover:bg-[#0d1d2b] border-[#152a36]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-500 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm flex items-center gap-2">
                      <span>{selectedLanguage === 'bn' ? 'পূর্ণাঙ্গ অনুবাদ প্রদর্শন' : 'Show Full Translation'}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-black ${
                        showTranslation ? 'bg-teal-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {showTranslation ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'আয়াতের নিচে বাংলা ও নির্বাচিত ভাষার অনুবাদ' : 'Ayah translations below the Arabic text'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 2.3: Transliteration Toggle */}
              <button
                onClick={() => {
                  setShowTransliteration(!showTransliteration);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  showTransliteration
                    ? isDay ? 'bg-sky-50/60 border-sky-200' : 'bg-sky-950/30 border-sky-800/40'
                    : isDay ? 'bg-white hover:bg-slate-50 border-slate-200' : 'bg-[#091620] hover:bg-[#0d1d2b] border-[#152a36]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-500 flex items-center justify-center shrink-0">
                    <Type className="w-5 h-5 text-sky-500" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm flex items-center gap-2">
                      <span>{selectedLanguage === 'bn' ? 'বাংলা উচ্চারণ' : 'Phonetic Transliteration'}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-md font-black ${
                        showTransliteration ? 'bg-sky-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {showTransliteration ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'আরবি না পড়তে পারলে বাংলা হরফে সহিহ উচ্চারণ' : 'Phonetic pronunciation guide for non-native readers'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 3: Animation Style Selector */}
              <button
                onClick={() => {
                  setShowOthersModal(false);
                  setShowAnimationModal(true);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  isDay
                    ? 'bg-emerald-50/50 hover:bg-emerald-50 border-emerald-200 text-slate-900'
                    : 'bg-[#0a231f] hover:bg-[#0e2c28] border-emerald-800/40 text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm">
                      {selectedLanguage === 'bn' ? 'তিলাওয়াত অ্যানিমেশন স্টাইল' : 'Recitation Animation Style'}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'পড়ার সময় নূরানি গ্লো ও বর্ডার হাইলাইট' : 'Radiant glow & border word highlights'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 4: Offline Audio Cache */}
              <button
                onClick={() => {
                  handleDownloadSurahAudioOffline();
                }}
                disabled={isCachingAudio || isAudioCached}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  isAudioCached
                    ? isDay ? 'bg-emerald-50 border-emerald-300' : 'bg-emerald-950/40 border-emerald-800'
                    : isDay ? 'bg-white hover:bg-slate-50 border-slate-200' : 'bg-[#091620] hover:bg-[#0d1d2b] border-[#152a36]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
                    {isCachingAudio ? (
                      <RefreshCw className="w-5 h-5 animate-spin text-amber-400" />
                    ) : isAudioCached ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Download className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm flex items-center gap-2">
                      <span>{selectedLanguage === 'bn' ? 'অফলাইন অডিও ডাউনলোড' : 'Offline Audio Download'}</span>
                      {isAudioCached && (
                        <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-emerald-500 text-white">
                          {selectedLanguage === 'bn' ? 'সেভ করা হয়েছে' : 'Saved'}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {isCachingAudio
                        ? (selectedLanguage === 'bn' ? 'অডিও ডাউনলোড হচ্ছে...' : 'Caching audio...')
                        : (selectedLanguage === 'bn' ? 'ইন্টারনেট ছাড়াই পরবর্তীতে সম্পূর্ণ সূরাটি শুনুন' : 'Listen offline without internet connection')}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              {/* Option 5: Surah Details & Insight */}
              <button
                onClick={() => {
                  setShowOthersModal(false);
                  setShowDetailsModal(true);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition cursor-pointer active:scale-98 ${
                  isDay
                    ? 'bg-indigo-50/50 hover:bg-indigo-50 border-indigo-200 text-slate-900'
                    : 'bg-[#151c2e] hover:bg-[#1a233a] border-indigo-800/40 text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                    <LayoutGrid className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm">
                      {selectedLanguage === 'bn' ? 'সূরার পরিচিতি ও বিবরণ' : 'Surah Details & Insight'}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedLanguage === 'bn' ? 'অবতীর্ণের স্থান, আয়াত সংখ্যা, জুয ও ফজিলত' : 'Ayah count, Revelation place, Juz & Virtues'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ======================================================== */}
      {/* FLOATING MINI AUDIO CONTROL BAR DURING RECITATION        */}
      {/* ======================================================== */}
      {isPlaying && surahDetail && (
        <div
          className={`fixed bottom-4 left-3 right-3 sm:left-auto sm:right-6 sm:w-96 z-40 p-3 rounded-2xl border shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-300 ${
            isDay
              ? 'bg-white/95 border-[#bbf7d0] text-slate-900 shadow-[0_12px_32px_rgba(0,103,71,0.25)]'
              : 'bg-[#071720]/95 border-emerald-500/40 text-white shadow-[0_12px_36px_rgba(0,0,0,0.8)]'
          }`}
        >
          {/* Top Row: Surah & Ayah info + Animation button + Close */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                <Volume2 className="w-4 h-4 animate-pulse" />
              </span>
              <div className="min-w-0">
                <h4 className="text-xs font-extrabold truncate">
                  {selectedLanguage === 'bn' ? 'সূরা' : 'Surah'} {surahDetail.name} ({surahDetail.englishName})
                </h4>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold truncate">
                  {selectedLanguage === 'bn' ? 'আয়াত' : 'Ayah'} #{currentPlayingAyahNum || 1} • {(selectedLanguage === 'bn' ? WORD_ANIMATION_OPTIONS.find((o) => o.id === wordAnimationType)?.nameBn : WORD_ANIMATION_OPTIONS.find((o) => o.id === wordAnimationType)?.nameEn)?.split(' ')[0]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* Quick Animation Change Button */}
              <button
                onClick={() => {
                  setShowAnimationModal(true);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold border flex items-center gap-1 cursor-pointer transition active:scale-95 ${
                  isDay
                    ? 'bg-emerald-50 text-[#006747] border-emerald-200 hover:bg-emerald-100'
                    : 'bg-emerald-950/60 text-emerald-300 border-emerald-800 hover:bg-emerald-900'
                }`}
                title="Change Animation Style"
              >
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span>{selectedLanguage === 'bn' ? 'স্টাইল' : 'Style'}</span>
              </button>

              {/* Pause/Play Button */}
              <button
                onClick={() => {
                  const audio = audioRef.current;
                  if (audio) {
                    if (audio.paused) {
                      audio.play().catch(() => {});
                      setIsPlaying(true);
                    } else {
                      audio.pause();
                      setIsPlaying(false);
                    }
                  }
                }}
                className="w-7 h-7 rounded-lg bg-[#008763] text-white flex items-center justify-center cursor-pointer active:scale-95 transition"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
              </button>

              {/* Stop button */}
              <button
                onClick={() => {
                  const audio = audioRef.current;
                  if (audio) {
                    audio.pause();
                    audio.currentTime = 0;
                  }
                  setIsPlaying(false);
                  setPlayingMode(null);
                }}
                className="w-7 h-7 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-rose-500 flex items-center justify-center cursor-pointer transition"
                title="Stop Audio"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Slim Progress Bar */}
          <div className="w-full bg-slate-200 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#008763] h-full transition-all duration-100 rounded-full"
              style={{ width: `${Math.min(100, Math.max(0, audioProgress))}%` }}
            />
          </div>
        </div>
      )}

      {/* Premium Ayah Card & High-Res PNG Download Modal */}
      {cardModalAyah !== null && (
        <React.Suspense fallback={null}>
          <QuranAyahCardModal
            isOpen={true}
            onClose={() => setCardModalAyah(null)}
            ayah={cardModalAyah}
            surahNumber={surahDetail?.number || 1}
            surahName={surahDetail?.name || ''}
            surahEnglishName={surahDetail?.englishName || ''}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
          />
        </React.Suspense>
      )}

      <ContentShareModal
        isOpen={shareModalContent !== null}
        onClose={() => setShareModalContent(null)}
        content={shareModalContent}
        initialFocus={shareModalFocus}
        selectedLanguage={selectedLanguage}
      />
    </div>
  );
};
