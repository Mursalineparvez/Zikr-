/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  ArrowLeft,
  Search,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  ScrollText,
  MapPin,
  Users,
  Clock,
  Star,
  Shield,
  ShieldAlert,
  Heart,
  X,
  Compass,
  GitBranch,
} from 'lucide-react';
import { soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';
import { SwipeFloatingFeedback, QuickReaderSwitcherStrip } from './SwipeNavigationOverlay';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import { HighlightMarkerButton } from './HighlightMarkerButton';
import { stepBackOr, useBackLayer } from '../utils/backNavigation';
import { ProphetsFamilyTreeView } from './ProphetsFamilyTreeView';
import { ProphetsInteractiveExhibition } from './ProphetsInteractiveExhibition';
import prophetsHeroImg from '../assets/images/prophets_archive_hero_1796211371817.jpg';
import prophetsTreeImg from '../assets/images/prophets_tree_manuscript_1796211373359.jpg';
import {
  PROPHETS_25_DATABASE,
  PROPHETS_25_FILTERS,
  PROPHETS_25_INTRO_OVERVIEW,
  PROPHETS_25_INTRO_FACTS,
  Prophet25FilterKey,
  Prophet25Item,
  Prophet25Dua,
  ULUL_AZM_COUNT,
  SCRIPTURE_BEARERS_COUNT,
  ARAB_PROPHETS_COUNT,
} from '../data/prophets25Data';

import {
  OTHER_PROPHETS_HISTORY_LIST,
  OtherProphetHistoryItem,
} from '../data/otherProphetsHistoryData';

interface Prophets25ViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onBackToHub?: () => void;
}

const READ_STORAGE_KEY = 'zikrmate_prophets25_read_v1';
const BOOKMARK_STORAGE_KEY = 'zikrmate_prophets25_bookmarks_v1';
const LAST_PROPHET_STORAGE_KEY = 'zikrmate_prophets25_last_v1';
const OTHER_READ_STORAGE_KEY = 'zikrmate_other_prophets_read_v1';
const OTHER_BOOKMARK_STORAGE_KEY = 'zikrmate_other_prophets_bookmarks_v1';

const toBnDigits = (val: number | string): string =>
  String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const formatNum = (val: number | string, isBn: boolean): string =>
  isBn ? toBnDigits(val) : String(val);

const padRank = (rank: number, isBn: boolean): string => {
  const padded = String(rank).padStart(2, '0');
  return isBn ? toBnDigits(padded) : padded;
};

function readStoredStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const Prophets25View: React.FC<Prophets25ViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onBackToHub,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const isAr = selectedLanguage === 'ar';

  const [subPage, setSubPage] = useState<'hub' | 'biographies' | 'tree'>('hub');
  const [selectedProphetId, setSelectedProphetId] = useState<string | null>(null);
  const [selectedOtherProphetId, setSelectedOtherProphetId] = useState<string | null>(null);
  const [lastProphetId, setLastProphetId] = useState<string>(() => {
    try {
      return localStorage.getItem(LAST_PROPHET_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [activeFilter, setActiveFilter] = useState<Prophet25FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showIntroDrawer, setShowIntroDrawer] = useState(false);
  const [readIds, setReadIds] = useState<string[]>(() => readStoredStringArray(READ_STORAGE_KEY));
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStoredStringArray(BOOKMARK_STORAGE_KEY)
  );
  const [otherReadIds, setOtherReadIds] = useState<string[]>(() =>
    readStoredStringArray(OTHER_READ_STORAGE_KEY)
  );
  const [otherBookmarkedIds, setOtherBookmarkedIds] = useState<string[]>(() =>
    readStoredStringArray(OTHER_BOOKMARK_STORAGE_KEY)
  );
  const [copiedDuaKey, setCopiedDuaKey] = useState<string | null>(null);
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalInitialAction, setShareModalInitialAction] = useState<'share' | 'download'>('share');

  useEffect(() => {
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readIds));
    } catch {
      // ignore storage quota issues
    }
  }, [readIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage quota issues
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(OTHER_READ_STORAGE_KEY, JSON.stringify(otherReadIds));
    } catch {
      // ignore storage quota issues
    }
  }, [otherReadIds]);

  useEffect(() => {
    try {
      localStorage.setItem(OTHER_BOOKMARK_STORAGE_KEY, JSON.stringify(otherBookmarkedIds));
    } catch {
      // ignore storage quota issues
    }
  }, [otherBookmarkedIds]);

  useBackLayer(
    subPage !== 'hub',
    () => setSubPage('hub'),
    'prophets-subpage'
  );

  useBackLayer(
    Boolean(selectedProphetId),
    () => setSelectedProphetId(null),
    'prophets-25-detail'
  );

  useBackLayer(
    Boolean(selectedOtherProphetId),
    () => setSelectedOtherProphetId(null),
    'other-prophets-detail'
  );

  const openSubPage = useCallback(
    (target: 'biographies' | 'tree') => {
      if (soundEnabled) soundHaptics.playTap();
      setSubPage(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled]
  );

  const closeSubPage = useCallback(() => {
    if (soundEnabled) soundHaptics.playTap();
    stepBackOr(() => setSubPage('hub'));
  }, [soundEnabled]);

  const openProphetDetail = useCallback(
    (id: string) => {
      if (soundEnabled) soundHaptics.playTap();
      setSelectedOtherProphetId(null);
      setSelectedProphetId(id);
      setLastProphetId(id);
      try {
        localStorage.setItem(LAST_PROPHET_STORAGE_KEY, id);
      } catch {
        // ignore storage quota issues
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled]
  );

  const closeProphetDetail = useCallback(() => {
    if (soundEnabled) soundHaptics.playTap();
    stepBackOr(() => setSelectedProphetId(null));
  }, [soundEnabled]);

  const openOtherProphetDetail = useCallback(
    (idOrTreeId: string) => {
      const matched = OTHER_PROPHETS_HISTORY_LIST.find(
        (item) => item.id === idOrTreeId || item.treeOrSideId === idOrTreeId
      );
      if (!matched) return;
      if (soundEnabled) soundHaptics.playTap();
      setSelectedProphetId(null);
      setSelectedOtherProphetId(matched.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled]
  );

  const closeOtherProphetDetail = useCallback(() => {
    if (soundEnabled) soundHaptics.playTap();
    stepBackOr(() => setSelectedOtherProphetId(null));
  }, [soundEnabled]);

  const toggleOtherRead = useCallback(
    (id: string, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (soundEnabled) soundHaptics.playTap();
      setOtherReadIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    },
    [soundEnabled]
  );

  const toggleOtherBookmark = useCallback(
    (id: string, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (soundEnabled) soundHaptics.playTap();
      setOtherBookmarkedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [soundEnabled]
  );

  const toggleRead = useCallback(
    (id: string, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (soundEnabled) soundHaptics.playTap();
      setReadIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    },
    [soundEnabled]
  );

  const toggleBookmark = useCallback(
    (id: string, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (soundEnabled) soundHaptics.playTap();
      setBookmarkedIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [soundEnabled]
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (soundEnabled) soundHaptics.playTap();
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [soundEnabled]
  );

  const filteredProphets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROPHETS_25_DATABASE.filter((p) => {
      if (activeFilter === 'ulul_azm' && !p.isUlulAzm) return false;
      if (activeFilter === 'scripture' && !p.scriptureBn) return false;
      if (activeFilter === 'arab' && !p.isArabProphet) return false;
      if (activeFilter === 'bani_israil' && !p.isBaniIsrail) return false;
      if (activeFilter === 'early' && !p.isEarlyProphet) return false;
      if (activeFilter === 'bookmarked' && !bookmarkedIds.includes(p.id)) return false;
      if (activeFilter === 'read' && !readIds.includes(p.id)) return false;

      if (!q) return true;
      const haystack = [
        String(p.rank),
        toBnDigits(p.rank),
        p.nameBn,
        p.nameEn,
        p.nameAr,
        p.titleBn,
        p.titleEn,
        p.nationRegionBn,
        p.nationRegionEn,
        p.lineageBn,
        p.lineageEn,
        p.eraAndTimelineBn || '',
        p.eraAndTimelineEn || '',
        p.scriptureBn || '',
        p.scriptureEn || '',
        p.summaryBn,
        p.summaryEn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, searchQuery, bookmarkedIds, readIds]);

  const selectedProphet = useMemo(
    () => PROPHETS_25_DATABASE.find((p) => p.id === selectedProphetId) || null,
    [selectedProphetId]
  );

  const readerPool = useMemo(() => {
    if (selectedProphet && filteredProphets.some((p) => p.id === selectedProphet.id)) {
      return filteredProphets;
    }
    return PROPHETS_25_DATABASE;
  }, [filteredProphets, selectedProphet]);

  const currentIdx = selectedProphet
    ? readerPool.findIndex((p) => p.id === selectedProphet.id)
    : -1;
  const prevProphet = currentIdx > 0 ? readerPool[currentIdx - 1] : null;
  const nextProphet =
    currentIdx >= 0 && currentIdx < readerPool.length - 1 ? readerPool[currentIdx + 1] : null;

  const goPrevProphet = useCallback(() => {
    if (!prevProphet) return;
    if (soundEnabled) soundHaptics.playTap();
    setSelectedProphetId(prevProphet.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [prevProphet, soundEnabled]);

  const goNextProphet = useCallback(() => {
    if (!nextProphet) return;
    if (soundEnabled) soundHaptics.playTap();
    setSelectedProphetId(nextProphet.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [nextProphet, soundEnabled]);

  const { touchHandlers, swipeDirection, isReadyToTrigger } = useHorizontalSwipe({
    enabled: Boolean(selectedProphet),
    canSwipeLeft: Boolean(nextProphet),
    canSwipeRight: Boolean(prevProphet),
    onSwipeLeft: goNextProphet,
    onSwipeRight: goPrevProphet,
  });

  const selectedOtherProphet = useMemo(
    () => OTHER_PROPHETS_HISTORY_LIST.find((p) => p.id === selectedOtherProphetId) || null,
    [selectedOtherProphetId]
  );

  const otherCurrentIdx = selectedOtherProphet
    ? OTHER_PROPHETS_HISTORY_LIST.findIndex((p) => p.id === selectedOtherProphet.id)
    : -1;
  const prevOtherProphet =
    otherCurrentIdx > 0 ? OTHER_PROPHETS_HISTORY_LIST[otherCurrentIdx - 1] : null;
  const nextOtherProphet =
    otherCurrentIdx >= 0 && otherCurrentIdx < OTHER_PROPHETS_HISTORY_LIST.length - 1
      ? OTHER_PROPHETS_HISTORY_LIST[otherCurrentIdx + 1]
      : null;

  const goPrevOtherProphet = useCallback(() => {
    if (!prevOtherProphet) return;
    if (soundEnabled) soundHaptics.playTap();
    setSelectedOtherProphetId(prevOtherProphet.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [prevOtherProphet, soundEnabled]);

  const goNextOtherProphet = useCallback(() => {
    if (!nextOtherProphet) return;
    if (soundEnabled) soundHaptics.playTap();
    setSelectedOtherProphetId(nextOtherProphet.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [nextOtherProphet, soundEnabled]);

  const {
    touchHandlers: otherTouchHandlers,
    swipeDirection: otherSwipeDirection,
    isReadyToTrigger: otherIsReadyToTrigger,
  } = useHorizontalSwipe({
    enabled: Boolean(selectedOtherProphet),
    canSwipeLeft: Boolean(nextOtherProphet),
    canSwipeRight: Boolean(prevOtherProphet),
    onSwipeLeft: goNextOtherProphet,
    onSwipeRight: goPrevOtherProphet,
  });

  const buildOtherProphetShareContent = useCallback(
    (item: OtherProphetHistoryItem): ShareableContent => {
      const name = isBn ? item.nameBn : item.nameEn;
      const status = isBn ? item.statusBn : item.statusEn;
      const refs = isBn ? item.referencesBn : item.referencesEn;
      const lessons = isBn ? item.lessonsBn : item.lessonsEn;

      const meta = [
        {
          label: isBn ? 'ক্রমিক নং' : 'Order',
          value: `${formatNum(item.rank, isBn)} / ${formatNum(OTHER_PROPHETS_HISTORY_LIST.length, isBn)}`,
        },
        {
          label: isBn ? 'অবস্থান ও দলীল' : 'Scholarly Status',
          value: status,
        },
        {
          label: isBn ? 'সময়কাল ও অঞ্চল' : 'Era & Region',
          value: isBn ? item.eraOrRegionBn : item.eraOrRegionEn,
        },
        {
          label: isBn ? 'বংশ ও প্রেক্ষাপট' : 'Lineage & Context',
          value: isBn ? item.lineageOrContextBn : item.lineageOrContextEn,
        },
      ];

      const fullSections: string[] = [
        `📖 ${isBn ? 'বিস্তারিত ইতিহাস ও জীবনী' : 'Detailed History & Biography'}`,
        isBn ? item.historyBn : item.historyEn,
        '',
        `🗓️ ${isBn ? 'প্রধান ঐতিহাসিক অধ্যায়' : 'Key Historical Milestones'}`,
        ...item.timelineEvents.map(
          (ev, i) =>
            `${formatNum(i + 1, isBn)}. ${isBn ? ev.titleBn : ev.titleEn}: ${
              isBn ? ev.detailBn : ev.detailEn
            }`
        ),
        '',
        `🔎 ${isBn ? 'শরয়ী তাহক্বীক্ব ও অবস্থান' : 'Scholarly Verification'}`,
        isBn ? item.scholarlyNoteBn : item.scholarlyNoteEn,
        '',
        `💡 ${isBn ? 'শিক্ষণীয় বিষয়সমূহ' : 'Key Lessons'}`,
        ...lessons.map((l) => `• ${l}`),
        '',
        `📚 ${isBn ? 'রেফারেন্স' : 'References'}`,
        ...refs.map((r) => `• ${r}`),
      ];

      return {
        id: `other-prophet-${item.id}`,
        badge: isBn
          ? `অন্যান্য ও বর্ণিত নবী · ক্রমিক ${toBnDigits(item.rank)}`
          : `Remaining & Narrated Prophets · #${item.rank}`,
        title: name,
        subtitle: `${status} (${item.nameAr})`,
        arabic: item.nameAr,
        body: isBn ? item.historyBn : item.historyEn,
        highlights: lessons,
        meta,
        reference: refs.join(' | '),
        fullDocumentText: fullSections.join('\n'),
        fileNamePrefix: `ZikrPlus-Other-Prophet-${String(item.rank).padStart(2, '0')}-${item.id}`,
      };
    },
    [isBn]
  );

  const buildProphetShareContent = useCallback(
    (p: Prophet25Item): ShareableContent => {
      const name = isBn ? p.nameBn : p.nameEn;
      const title = isBn ? p.titleBn : p.titleEn;
      const nation = isBn ? p.nationRegionBn : p.nationRegionEn;
      const lineage = isBn ? p.lineageBn : p.lineageEn;
      const era = isBn ? p.eraAndTimelineBn : p.eraAndTimelineEn;
      const lifespan = isBn ? p.lifespanNoteBn : p.lifespanNoteEn;
      const scripture = isBn ? p.scriptureBn : p.scriptureEn;
      const dawahThemes = isBn ? p.dawahThemesBn : p.dawahThemesEn;
      const miracles = isBn ? p.miraclesBn : p.miraclesEn;
      const lessons = isBn ? p.lessonsBn : p.lessonsEn;
      const refs = isBn ? p.referencesBn : p.referencesEn;
      const surahs = isBn ? p.keySurahsBn : p.keySurahsEn;
      const allDuas: Prophet25Dua[] = [
        ...(p.dua ? [p.dua] : []),
        ...(p.extraDuas || []),
      ];

      const meta = [
        {
          label: isBn ? 'ক্রমিক নং' : 'Order',
          value: `${formatNum(p.rank, isBn)} / ${formatNum(25, isBn)}`,
        },
        {
          label: isBn ? 'উপাধি (লকব)' : 'Title',
          value: title,
        },
        {
          label: isBn ? 'কুরআনে উল্লেখ' : 'Quran Mentions',
          value: isBn
            ? `${toBnDigits(p.quranMentions)} বার${p.quranMentionsNoteBn ? ` (${p.quranMentionsNoteBn})` : ''}`
            : `${p.quranMentions} times${p.quranMentionsNoteEn ? ` (${p.quranMentionsNoteEn})` : ''}`,
        },
        {
          label: isBn ? 'জাতি ও অঞ্চল' : 'Nation & Region',
          value: nation,
        },
        {
          label: isBn ? 'বংশপরিচয়' : 'Lineage',
          value: lineage,
        },
        ...(era ? [{ label: isBn ? 'ঐতিহাসিক সময়কাল' : 'Historical Era', value: era }] : []),
        ...(scripture
          ? [{ label: isBn ? 'আসমানি কিতাব/সহীফা' : 'Revealed Scripture', value: scripture }]
          : []),
        {
          label: isBn ? 'জীবনকাল ও ঐতিহাসিক তথ্য' : 'Lifespan & Context',
          value: lifespan,
        },
      ];

      const fullSections: string[] = [
        `📖 ${isBn ? 'বিস্তারিত জীবনী' : 'Detailed Biography'}`,
        isBn ? p.biographyBn : p.biographyEn,
        '',
        ...(p.quranStats
          ? [
              `📊 ${isBn ? 'কুরআনী পরিসংখ্যান' : 'Quranic Coverage'}`,
              isBn ? p.quranStats.summaryBn : p.quranStats.summaryEn,
              '',
            ]
          : []),
        ...(dawahThemes && dawahThemes.length > 0
          ? [
              `📣 ${isBn ? 'দাওয়াতের মূল বিষয়বস্তু' : 'Core Pillars of His Mission'}`,
              ...dawahThemes.map((t) => `• ${t}`),
              '',
            ]
          : []),
        `🗓️ ${isBn ? 'জীবনের প্রধান অধ্যায়সমূহ' : 'Key Timeline Events'}`,
        ...p.timelineEvents.map(
          (ev, i) =>
            `${formatNum(i + 1, isBn)}. ${isBn ? ev.titleBn : ev.titleEn}: ${
              isBn ? ev.detailBn : ev.detailEn
            }`
        ),
        '',
        `✨ ${isBn ? 'প্রধান মু‘জিযা ও নিদর্শন' : 'Major Miracles & Signs'}`,
        ...miracles.map((m) => `• ${m}`),
        '',
        `🛡️ ${isBn ? 'পরীক্ষা ও ধৈর্য' : 'Trials & Patience'}`,
        isBn ? p.trialsAndPatienceBn : p.trialsAndPatienceEn,
        '',
        ...(allDuas.length > 0
          ? [
              `🤲 ${isBn ? 'কুরআনী দোয়া ও মুনাজাত' : 'Quranic Supplications'}`,
              ...allDuas.flatMap((d) => [
                `(${d.reference})`,
                d.arabic,
                isBn ? `${d.transliterationBn}\nঅর্থ: ${d.translationBn}` : d.translationEn,
                '',
              ]),
            ]
          : []),
        ...(p.clarifications && p.clarifications.length > 0
          ? [
              `🔎 ${isBn ? 'সংশয় নিরসন ও তাহক্বীক্ব' : 'Scholarly Clarifications'}`,
              ...p.clarifications.map(
                (c) =>
                  `• ${isBn ? c.titleBn : c.titleEn}\n  ${
                    isBn ? c.detailBn : c.detailEn
                  }${
                    (isBn ? c.refBn : c.refEn)
                      ? `\n  [${isBn ? c.refBn : c.refEn}]`
                      : ''
                  }`
              ),
              '',
            ]
          : []),
        `💡 ${isBn ? 'শিক্ষণীয় বিষয়সমূহ' : 'Key Lessons'}`,
        ...lessons.map((l) => `• ${l}`),
        '',
        `📚 ${isBn ? 'প্রধান সূরা ও রেফারেন্স' : 'Key Surahs & References'}`,
        `${surahs.join(' · ')}`,
        ...refs.map((r) => `• ${r}`),
      ];

      return {
        id: `prophet25-${p.id}`,
        badge: isBn
          ? `নবী ও রাসূল · ক্রমিক ${toBnDigits(p.rank)}${p.isUlulAzm ? ' · উলুল আযম' : ''}`
          : `Prophets & Messengers · #${p.rank}${p.isUlulAzm ? ' · Ulul Azm' : ''}`,
        title: name,
        subtitle: `${title} (${p.nameAr})`,
        arabic: p.dua?.arabic || p.nameAr,
        transliteration: p.dua ? (isBn ? p.dua.transliterationBn : p.dua.reference) : undefined,
        body: isBn ? p.biographyBn : p.biographyEn,
        highlights: lessons,
        meta,
        reference: refs.join(' | '),
        fullDocumentText: fullSections.join('\n'),
        fileNamePrefix: `ZikrPlus-Prophet-${String(p.rank).padStart(2, '0')}-${p.id}`,
      };
    },
    [isBn]
  );

  const buildAll25IndexShareContent = useCallback((): ShareableContent => {
    const listLines = PROPHETS_25_DATABASE.map((p) => {
      const rankStr = formatNum(p.rank, isBn);
      const mentionsStr = isBn
        ? `কুরআনে ${toBnDigits(p.quranMentions)} বার`
        : `${p.quranMentions}x in Quran`;
      const ulul = p.isUlulAzm ? (isBn ? ' [উলুল আযম]' : ' [Ulul Azm]') : '';
      const book = p.scriptureBn ? ` — ${isBn ? p.scriptureBn : p.scriptureEn}` : '';
      return `${rankStr}. ${isBn ? p.nameBn : p.nameEn} (${p.nameAr})${ulul}\n   ${
        isBn ? p.titleBn : p.titleEn
      } · ${mentionsStr}${book}\n   ${isBn ? p.summaryBn : p.summaryEn}`;
    });

    return {
      id: 'prophets25-complete-list',
      badge: isBn ? 'নবী ও রাসূল' : 'Prophets & Messengers',
      title: isBn
        ? 'নবী ও রাসূল: কুরআনে বর্ণিত ২৫ জন নবী-রাসূলের পূর্ণাঙ্গ পরিচিতি'
        : 'Prophets & Messengers: Complete Profiles of the 25 Prophets in the Quran',
      subtitle: 'الأنبياء والرسل في القرآن الكريم',
      arabic: 'لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ',
      body: isBn
        ? 'পবিত্র কুরআনে সর্বমোট ২৫ জন নবী ও রাসূলের নাম সরাসরি উল্লেখ রয়েছে (১,২৪,০০০ নবী ও ৩১৫ রাসূলের মধ্য থেকে)। তাঁদের মধ্যে ৫ জন উলুল আযম, ৪টি প্রধান আসমানি কিতাব ও সহীফাপ্রাপ্ত এবং ৪ জন আরব নবী রয়েছেন।'
        : 'The Holy Quran explicitly names 25 Prophets and Messengers (out of 124,000 prophets and 315 messengers), including the 5 Ulul Azm messengers and the bearers of revealed scriptures.',
      meta: [
        { label: isBn ? 'মোট নবী ও রাসূল' : 'Named in Quran', value: formatNum(25, isBn) },
        { label: isBn ? 'উলুল আযম রাসূল' : 'Ulul Azm Messengers', value: formatNum(ULUL_AZM_COUNT, isBn) },
        { label: isBn ? 'কিতাব ও সহীফাপ্রাপ্ত' : 'Scripture Bearers', value: formatNum(SCRIPTURE_BEARERS_COUNT, isBn) },
        { label: isBn ? 'আরব নবী' : 'Arab Prophets', value: formatNum(ARAB_PROPHETS_COUNT, isBn) },
      ],
      fullDocumentText: listLines.join('\n\n'),
      reference: isBn
        ? 'আল-কুরআনুল কারীম · ছহীহ বুখারী ও মুসলিম · নবীদের কাহিনী ১ম ও ২য় খণ্ড (ড. মুহাম্মাদ আসাদুল্লাহ আল-গালিব)'
        : 'The Holy Quran · Sahih al-Bukhari & Muslim · Nobider Kahini Vols. 1–2',
      fileNamePrefix: 'ZikrPlus-25-Prophets-Messengers-Quran',
    };
  }, [isBn]);

  const buildFamilyTreeOverviewShareContent = useCallback((): ShareableContent => {
    const prophetLines = PROPHETS_25_DATABASE.map((p) => {
      const rankStr = formatNum(p.rank, isBn);
      return `${rankStr}. ${isBn ? p.nameBn : p.nameEn} (${p.nameAr})\n   ${
        isBn ? 'বংশধারা' : 'Lineage'
      }: ${isBn ? p.lineageBn : p.lineageEn}\n   ${
        isBn ? 'অঞ্চল' : 'Region'
      }: ${isBn ? p.nationRegionBn : p.nationRegionEn}`;
    });

    const otherLines = OTHER_PROPHETS_HISTORY_LIST.map(
      (o) =>
        `• ${isBn ? o.nameBn : o.nameEn} (${o.nameAr}) — ${isBn ? o.statusBn : o.statusEn}\n  ${
          isBn ? o.lineageOrContextBn : o.lineageOrContextEn
        }`
    );

    return {
      id: 'prophets-family-tree-guide',
      badge: isBn ? 'বংশলতিকা ও মানবজাতির ধারা' : 'Prophets Family Tree',
      title: isBn
        ? 'সকল নবী ও রাসূলের বংশলতিকা (আদম আ. থেকে মুহাম্মাদ ﷺ)'
        : 'Sacred Family Tree of All Prophets (Adam AS to Muhammad SAW)',
      subtitle: 'شَجَرَةُ الْأَنْبِيَاءِ وَالرُّسُلِ',
      arabic: 'ذُرِّيَّةً بَعْضُهَا مِن بَعْضٍ',
      body: isBn
        ? 'হযরত আদম (আ.) ও হযরত নূহ (আ.)-এর বংশধর হতে আবুল আম্বিয়া ইবরাহীম (আ.), অতঃপর ইসমাঈলী-কুরাইশ ধারা (মুহাম্মাদ ﷺ) এবং ইসহাক্ব-ইয়াকূব-বনী ইসরাঈল ধারার (মূসা, দাঊদ, সুলায়মান, ঈসা আ.) পূর্ণাঙ্গ বংশলতিকা ও মানবজাতির শাখাসমূহ।'
        : 'Complete prophetic genealogy from Adam (AS) and Nuh (AS) through Ibrahim (AS) into the Ishmaelite-Quraysh branch (Muhammad SAW) and Banu Israil branch (Musa, Dawud, Sulayman, Isa AS).',
      meta: [
        { label: isBn ? 'কুরআনে বর্ণিত নবী' : 'Quranic Prophets', value: formatNum(25, isBn) },
        { label: isBn ? 'মূল নবী ধারা' : 'Main Branches', value: isBn ? 'ইসমাঈলী ও বনী ইসরাঈল' : 'Ishmaelite & Israelite' },
        { label: isBn ? 'বর্ণিত অন্যান্য নবী' : 'Narrated Prophets', value: formatNum(OTHER_PROPHETS_HISTORY_LIST.length, isBn) },
        { label: isBn ? 'মোট নবী সংখ্যা' : 'Total Prophets', value: isBn ? '১,২৪,০০০ (৩১৫ রাসূল)' : '124,000 (315 Messengers)' },
      ],
      fullDocumentText: [
        isBn ? '═══ ২৫ জন কুরআনী নবীর বংশলতিকা ═══' : '═══ GENEALOGY OF THE 25 QURANIC PROPHETS ═══',
        prophetLines.join('\n\n'),
        '',
        isBn ? '═══ হাদীস, তাফসীর ও ইতিহাসে বর্ণিত অন্যান্য নবীগণ ═══' : '═══ OTHER PROPHETS IN HADITH & TAFSIR ═══',
        otherLines.join('\n\n'),
      ].join('\n\n'),
      reference: isBn
        ? 'আল-কুরআন · আর-রাহীকুল মাখতূম · আল-বিদায়া ওয়ান নিহায়া · নবীদের কাহিনী'
        : 'The Holy Quran · Ar-Raheeq Al-Makhtum · Al-Bidayah wan-Nihayah',
      fileNamePrefix: 'ZikrPlus-Prophets-Family-Tree',
    };
  }, [isBn]);

  const buildOtherProphetsListShareContent = useCallback((): ShareableContent => {
    const lines = OTHER_PROPHETS_HISTORY_LIST.map((item) => {
      const rankStr = formatNum(item.rank, isBn);
      const refs = (isBn ? item.referencesBn : item.referencesEn).join(', ');
      return `${rankStr}. ${isBn ? item.nameBn : item.nameEn} (${item.nameAr})\n   ${
        isBn ? item.statusBn : item.statusEn
      } · ${isBn ? item.eraOrRegionBn : item.eraOrRegionEn}\n   ${
        isBn ? item.summaryBn : item.summaryEn
      }\n   [${isBn ? 'সূত্র' : 'Ref'}: ${refs}]`;
    });

    return {
      id: 'other-narrated-prophets-list',
      badge: isBn ? 'হাদীস ও তাফসীরে বর্ণিত নবীগণ' : 'Remaining & Narrated Prophets',
      title: isBn
        ? 'বাকি সকল নবী ও হাদীস-তাফসীরে বর্ণিত নবীগণের পূর্ণাঙ্গ তালিকা'
        : 'Remaining & Narrated Prophets in Hadith, Tafsir & History',
      subtitle: 'الأنبياء المذكورون في السنة والتفسير',
      arabic: 'وَرُسُلًا لَّمْ نَقْصُصْهُمْ عَلَيْكَ',
      body: isBn
        ? 'কুরআনে উল্লিখিত ২৫ জন ব্যতীত ছহীহ হাদীস, তাফসীর ও প্রামাণ্য ইসলামী ইতিহাসে বর্ণিত শীষ, ইউশা ইবনে নূন, খিজির, উযায়র, শামঊন, সামূঈল, দানিয়াল, হিযকীল ও হানযালা (আ.) প্রমুখ নবীগণের প্রামাণিক তালিকা।'
        : 'Authenticated list of prophets and debated figures mentioned in Hadith, Tafsir, and Islamic history alongside the 25 Quranic prophets.',
      meta: [
        { label: isBn ? 'মোট সংকলিত ব্যক্তিত্ব' : 'Documented Entries', value: formatNum(OTHER_PROPHETS_HISTORY_LIST.length, isBn) },
        { label: isBn ? 'প্রামাণ্য ভিত্তি' : 'Primary Basis', value: isBn ? 'হাদীস, তাফসীর ও ইতিহাস' : 'Hadith, Tafsir & History' },
      ],
      fullDocumentText: lines.join('\n\n'),
      reference: isBn
        ? 'সূরা নিসা ৪:১৬৪ · ছহীহ বুখারী ও মুসলিম · তাফসীরে ইবনে কাছীর · আল-বিদায়া ওয়ান নিহায়া'
        : 'Quran 4:164 · Sahih al-Bukhari & Muslim · Tafsir Ibn Kathir',
      fileNamePrefix: 'ZikrPlus-Other-Narrated-Prophets',
    };
  }, [isBn]);

  const handleCopyDua = async (dua: Prophet25Dua, key: string) => {
    const text = `${dua.arabic}\n\n${
      isBn
        ? `উচ্চারণ: ${dua.transliterationBn}\nঅর্থ: ${dua.translationBn}`
        : dua.translationEn
    }\n— ${dua.reference}`;
    const ok = await copyToClipboard(text);
    if (ok) {
      if (soundEnabled) soundHaptics.playTap();
      setCopiedDuaKey(key);
      setTimeout(() => setCopiedDuaKey((prev) => (prev === key ? null : prev)), 2200);
    }
  };

  const openShareModal = useCallback(
    (content: ShareableContent, action: 'share' | 'download') => {
      if (soundEnabled) soundHaptics.playTap();
      setShareModalInitialAction(action);
      setShareModalContent(content);
    },
    [soundEnabled]
  );

  const progressPercent = Math.round((readIds.length / PROPHETS_25_DATABASE.length) * 100);

  // =========================================================================
  // DETAIL READER VIEW
  // =========================================================================
  if (selectedProphet) {
    const isRead = readIds.includes(selectedProphet.id);
    const isBookmarked = bookmarkedIds.includes(selectedProphet.id);
    const prophetName = isBn ? selectedProphet.nameBn : selectedProphet.nameEn;
    const prophetTitle = isBn ? selectedProphet.titleBn : selectedProphet.titleEn;
    const sharePayload = buildProphetShareContent(selectedProphet);
    const biographyParagraphs = (
      isBn ? selectedProphet.biographyBn : selectedProphet.biographyEn
    )
      .split(/\n\s*\n/)
      .filter(Boolean);
    const dawahThemes = isBn ? selectedProphet.dawahThemesBn : selectedProphet.dawahThemesEn;
    const allDuas: Prophet25Dua[] = [
      ...(selectedProphet.dua ? [selectedProphet.dua] : []),
      ...(selectedProphet.extraDuas || []),
    ];

    const identityRows = [
      {
        icon: MapPin,
        label: isBn ? 'জাতি ও ভৌগোলিক অঞ্চল' : 'Nation & Region',
        value: isBn ? selectedProphet.nationRegionBn : selectedProphet.nationRegionEn,
      },
      {
        icon: Users,
        label: isBn ? 'বংশপরিচয় ও পরিবার' : 'Lineage & Family',
        value: `${isBn ? selectedProphet.lineageBn : selectedProphet.lineageEn}${
          (isBn ? selectedProphet.eraAndTimelineBn : selectedProphet.eraAndTimelineEn)
            ? `\n${isBn ? 'সময়কাল: ' : 'Era: '}${
                isBn ? selectedProphet.eraAndTimelineBn : selectedProphet.eraAndTimelineEn
              }`
            : ''
        }`,
      },
      {
        icon: BookOpen,
        label: isBn ? 'কুরআনে উল্লেখ ও প্রধান সূরাসমূহ' : 'Quran Mentions & Key Surahs',
        value: `${
          isBn
            ? `${toBnDigits(selectedProphet.quranMentions)} বার`
            : `${selectedProphet.quranMentions} times`
        }${
          selectedProphet.quranStats?.surahCount && selectedProphet.quranStats?.ayahCount
            ? isBn
              ? ` (${toBnDigits(selectedProphet.quranStats.surahCount)} সূরা · ${toBnDigits(
                  selectedProphet.quranStats.ayahCount
                )} আয়াত)`
              : ` (${selectedProphet.quranStats.surahCount} Surahs · ${selectedProphet.quranStats.ayahCount} verses)`
            : ''
        }\n${(isBn ? selectedProphet.keySurahsBn : selectedProphet.keySurahsEn).join('  ·  ')}`,
      },
      {
        icon: Clock,
        label: isBn ? 'জীবনকাল ও ঐতিহাসিক নোট' : 'Lifespan & Historical Note',
        value: isBn ? selectedProphet.lifespanNoteBn : selectedProphet.lifespanNoteEn,
      },
    ];

    const quickNavItems = [
      { id: 'sec-bio', label: isBn ? 'জীবনী ও দাওয়াত' : 'Biography' },
      { id: 'sec-timeline', label: isBn ? 'ঘটনাপ্রবাহ' : 'Timeline' },
      { id: 'sec-miracles', label: isBn ? 'মু‘জিযা' : 'Miracles' },
      ...(allDuas.length > 0 ? [{ id: 'sec-dua', label: isBn ? 'দোয়া' : 'Duas' }] : []),
      ...(selectedProphet.clarifications && selectedProphet.clarifications.length > 0
        ? [{ id: 'sec-tahqiq', label: isBn ? 'সংশয় নিরসন' : 'Clarifications' }]
        : []),
      { id: 'sec-lessons', label: isBn ? 'শিক্ষা ও তথ্যসূত্র' : 'Lessons & Refs' },
    ];

    return (
      <div
        {...touchHandlers}
        data-highlight-section="prophets_25"
        data-highlight-source={prophetName}
        className="space-y-4 sm:space-y-5 pb-10 animate-in fade-in duration-200"
      >
        <SwipeFloatingFeedback
          swipeDirection={swipeDirection}
          isReadyToTrigger={isReadyToTrigger}
          canSwipeLeft={Boolean(nextProphet)}
          canSwipeRight={Boolean(prevProphet)}
          nextLabel={nextProphet ? (isBn ? nextProphet.nameBn : nextProphet.nameEn) : undefined}
          prevLabel={prevProphet ? (isBn ? prevProphet.nameBn : prevProphet.nameEn) : undefined}
          selectedLanguage={selectedLanguage}
        />

        {/* Sticky Compact Reader Topbar */}
        <div
          className={`sticky top-[62px] z-30 rounded-2xl border backdrop-blur-xl px-3 py-2 flex items-center justify-between gap-2 shadow-sm ${
            isDay
              ? 'bg-white/95 border-emerald-200/80 text-slate-900'
              : 'bg-[#071d22]/95 border-teal-800/60 text-white'
          }`}
        >
          <button
            type="button"
            onClick={closeProphetDetail}
            className={`min-h-[44px] px-3 rounded-xl flex items-center gap-1.5 text-xs sm:text-sm font-bold transition cursor-pointer active:scale-95 ${
              isDay
                ? 'hover:bg-emerald-50 text-[#006A4E]'
                : 'hover:bg-teal-900/50 text-emerald-300'
            }`}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="truncate whitespace-nowrap">
              {subPage === 'tree'
                ? isBn
                  ? 'বংশলতিকা ট্রি'
                  : isAr
                  ? 'شجرة الأنبياء'
                  : 'Family Tree'
                : isBn
                ? '২৫ নবীর জীবনী'
                : isAr
                ? 'سير الأنبياء'
                : '25 Biographies'}
            </span>
          </button>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleRead(selectedProphet.id)}
              title={isBn ? 'পঠিত চিহ্নিত করুন' : 'Mark as read'}
              className={`min-h-[44px] px-2.5 sm:px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-95 whitespace-nowrap ${
                isRead
                  ? 'bg-[#006A4E] text-white border-[#006A4E]'
                  : isDay
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400'
                  : 'bg-[#0d2830] border-teal-800/70 text-slate-200 hover:border-emerald-500/50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                {isRead ? (isBn ? 'পঠিত' : 'Read') : isBn ? 'পঠিত করুন' : 'Mark Read'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(selectedProphet.id)}
              aria-label={isBn ? 'বুকমার্ক' : 'Bookmark'}
              className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition cursor-pointer active:scale-95 ${
                isBookmarked
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-500'
                  : isDay
                  ? 'bg-slate-50 border-slate-200 text-slate-600 hover:text-amber-600'
                  : 'bg-[#0d2830] border-teal-800/70 text-slate-300 hover:text-amber-400'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <HighlightMarkerButton
              itemKey={`prophet25-${selectedProphet.id}`}
              text={`${prophetName} — ${isBn ? selectedProphet.summaryBn : selectedProphet.summaryEn}`}
              source={prophetName}
              section="prophets_25"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              soundEnabled={soundEnabled}
            />

            <ShareDownloadButtons
              themeMode={themeMode}
              selectedLanguage={selectedLanguage}
              variant="compact"
              onShare={() => openShareModal(sharePayload, 'share')}
              onDownload={() => openShareModal(sharePayload, 'download')}
            />
          </div>
        </div>

        {/* Swipe Quick Switcher */}
        <QuickReaderSwitcherStrip
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          prevLabel={prevProphet ? (isBn ? prevProphet.nameBn : prevProphet.nameEn) : null}
          nextLabel={nextProphet ? (isBn ? nextProphet.nameBn : nextProphet.nameEn) : null}
          onPrev={goPrevProphet}
          onNext={goNextProphet}
          hasPrev={Boolean(prevProphet)}
          hasNext={Boolean(nextProphet)}
        />

        {/* Editorial Museum Reading Room */}
        <article
          className={`rounded-2xl border overflow-hidden ${
            isDay
              ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A] shadow-sm'
              : 'bg-[#082026] border-teal-900/60 text-white shadow-xl'
          }`}
        >
          {/* Exhibition Masthead */}
          <div
            className={`px-5 py-6 sm:px-8 sm:py-7 border-b ${
              isDay
                ? 'bg-[#F7F4EE] border-[#E5E0D5] text-slate-900'
                : 'bg-[#06181d] border-teal-900/50 text-white'
            }`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 text-xs font-bold tracking-wide tabular-nums ${
                isDay ? 'text-[#006747]' : 'text-emerald-300/90'
              }`}
            >
              <span>
                {isBn
                  ? `ক্রমিক ${padRank(selectedProphet.rank, true)} / ২৫`
                  : `PROPHET ${padRank(selectedProphet.rank, false)} OF 25`}
                {selectedProphet.isUlulAzm
                  ? isBn
                    ? '  ·  উলুল আযম রাসূল'
                    : '  ·  Ulul Azm Messenger'
                  : ''}
                {selectedProphet.isArabProphet
                  ? isBn
                    ? '  ·  আরব নবী'
                    : '  ·  Arab Prophet'
                  : ''}
                {selectedProphet.isBaniIsrail
                  ? isBn
                    ? '  ·  বনী ইসরাঈল ধারা'
                    : '  ·  Bani Israil Lineage'
                  : ''}
              </span>
              <span className={`font-extrabold ${isDay ? 'text-[#9A3412]' : 'text-amber-300'}`}>
                {isBn
                  ? `কুরআনে উল্লেখ: ${toBnDigits(selectedProphet.quranMentions)} বার`
                  : `${selectedProphet.quranMentions} Mentions in Quran`}
              </span>
            </div>

            <div className="mt-3.5 flex items-end justify-between gap-3">
              <div className="space-y-1 min-w-0 flex-1">
                <h1
                  className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-balance ${
                    isDay ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {prophetName}
                </h1>
                <p
                  className={`text-xs sm:text-base font-semibold ${
                    isDay ? 'text-[#006747]' : 'text-amber-200/95'
                  }`}
                >
                  {prophetTitle}
                </p>
              </div>
              <div
                dir="rtl"
                className={`font-arabic text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug shrink-0 ${
                  isDay ? 'text-[#006747]' : 'text-amber-200/95'
                }`}
              >
                {selectedProphet.nameAr}
              </div>
            </div>

            {selectedProphet.scriptureBn && (
              <div
                className={`mt-4 pt-3.5 border-t flex items-start sm:items-center gap-2 text-xs sm:text-sm ${
                  isDay
                    ? 'border-[#E5E0D5] text-slate-700'
                    : 'border-teal-900/50 text-emerald-50/95'
                }`}
              >
                <ScrollText
                  className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
                    isDay ? 'text-[#9A3412]' : 'text-amber-300'
                  }`}
                />
                <div>
                  <span className="font-bold mr-1.5">
                    {isBn ? 'অবতীর্ণ আসমানি কিতাব / সহীফা:' : 'Revealed Scripture:'}
                  </span>
                  <span>{isBn ? selectedProphet.scriptureBn : selectedProphet.scriptureEn}</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Section Jump Navigation Strip */}
          <div
            data-no-swipe="true"
            className={`px-4 sm:px-8 py-2.5 border-b flex items-center gap-2 overflow-x-auto no-scrollbar ${
              isDay
                ? 'bg-white border-[#E5E0D5]'
                : 'bg-[#071a20] border-teal-900/50'
            }`}
          >
            {quickNavItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  isDay
                    ? 'bg-[#F7F4EE] border border-[#E5E0D5] text-slate-700 hover:border-[#006747] hover:text-[#006747]'
                    : 'bg-[#0c262d] border border-teal-800/60 text-slate-200 hover:border-emerald-400 hover:text-emerald-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Asymmetric Reading Canvas: Main Narrative + Sticky Margin Reference Rail */}
          <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-6 lg:gap-8">
            {/* Right Margin Reference Rail (Top on Mobile, Sticky Right Rail on Desktop) */}
            <aside className="order-1 lg:order-2 lg:col-span-4 lg:sticky lg:top-[130px] space-y-4">
              <div
                className={`rounded-xl border divide-y overflow-hidden ${
                  isDay
                    ? 'bg-white border-[#E5E0D5] divide-[#E5E0D5]'
                    : 'bg-[#06181d] border-teal-900/60 divide-teal-900/50'
                }`}
              >
                <div
                  className={`px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider ${
                    isDay
                      ? 'bg-[#F7F4EE] text-[#006747]'
                      : 'bg-[#0a2329] text-emerald-300'
                  }`}
                >
                  {isBn ? 'ঐতিহাসিক তথ্য-ছক' : 'Archival Dossier'}
                </div>
                {identityRows.map((row) => {
                  const IconComp = row.icon;
                  return (
                    <div key={row.label} className="p-3.5 flex items-start gap-2.5">
                      <IconComp
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isDay ? 'text-[#006747]' : 'text-emerald-400'
                        }`}
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div
                          className={`text-[11px] font-bold tracking-wide ${
                            isDay ? 'text-slate-500' : 'text-emerald-300/75'
                          }`}
                        >
                          {row.label}
                        </div>
                        <p
                          className={`text-xs sm:text-[13px] leading-relaxed font-semibold whitespace-pre-line ${
                            isDay ? 'text-slate-800' : 'text-slate-100'
                          }`}
                        >
                          {row.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedProphet.quranStats && (
                <div
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    isDay
                      ? 'bg-[#F7F4EE] border-[#E5E0D5]'
                      : 'bg-[#0a2329] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Compass
                      className={`w-4 h-4 shrink-0 ${
                        isDay ? 'text-[#006747]' : 'text-emerald-400'
                      }`}
                    />
                    <span
                      className={`text-xs font-black ${
                        isDay ? 'text-[#006747]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn ? 'কুরআনে উল্লেখ ও বিস্তৃতি' : 'Quranic Coverage Overview'}
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDay ? 'text-slate-700' : 'text-slate-200'
                    }`}
                  >
                    {isBn
                      ? selectedProphet.quranStats.summaryBn
                      : selectedProphet.quranStats.summaryEn}
                  </p>
                </div>
              )}
            </aside>

            {/* Primary Reading Body (Left on Desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-8 space-y-7 min-w-0">
              {/* 1. Detailed Biography */}
              <section id="sec-bio" className="scroll-mt-32 space-y-4">
                <div
                  className={`pb-2.5 border-b flex items-center gap-2 ${
                    isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                  }`}
                >
                  <BookOpen
                    className={`w-5 h-5 shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}
                  />
                  <h2
                    className={`text-lg sm:text-xl font-black tracking-tight ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? 'বিস্তারিত জীবনী ও দাওয়াতী সংগ্রাম' : 'Detailed Biography & Prophetic Mission'}
                  </h2>
                </div>

                <div className="space-y-4">
                  {biographyParagraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`text-[15.5px] sm:text-base leading-[1.9] ${
                        !isBn && pIdx === 0
                          ? 'first-letter:text-3xl first-letter:font-black first-letter:mr-1.5 first-letter:float-left first-letter:leading-none'
                          : ''
                      } ${isDay ? 'text-slate-700' : 'text-slate-200'}`}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {dawahThemes && dawahThemes.length > 0 && (
                  <div
                    className={`mt-4 rounded-xl border p-4 space-y-2.5 ${
                      isDay
                        ? 'bg-white border-[#E5E0D5]'
                        : 'bg-[#06181d] border-teal-900/60'
                    }`}
                  >
                    <h3
                      className={`text-xs sm:text-sm font-black uppercase tracking-wide ${
                        isDay ? 'text-[#006747]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn ? 'দাওয়াতের মূল স্তম্ভ ও বৈশিষ্ট্য' : 'Core Pillars of His Da‘wah'}
                    </h3>
                    <ul
                      className={`divide-y ${
                        isDay ? 'divide-slate-100' : 'divide-teal-900/40'
                      }`}
                    >
                      {dawahThemes.map((theme, idx) => (
                        <li
                          key={idx}
                          className={`py-2 first:pt-0 last:pb-0 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                            isDay ? 'text-slate-700' : 'text-slate-200'
                          }`}
                        >
                          <span
                            className={`font-black tabular-nums ${
                              isDay ? 'text-[#9A3412]' : 'text-amber-300'
                            }`}
                          >
                            {formatNum(idx + 1, isBn)}.
                          </span>
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* 2. Connected Vertical Timeline Rail */}
              <section
                id="sec-timeline"
                className={`scroll-mt-32 pt-6 border-t space-y-4 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ScrollText
                    className={`w-5 h-5 shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}
                  />
                  <h2
                    className={`text-lg sm:text-xl font-black tracking-tight ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? 'জীবনের গুরুত্বপূর্ণ অধ্যায় ও ঘটনাপ্রবাহ' : 'Key Chronological Milestones'}
                  </h2>
                </div>

                <div className="relative pl-9 space-y-4">
                  <div
                    className={`absolute left-[13px] top-3 bottom-3 w-px ${
                      isDay ? 'bg-[#D6CFC2]' : 'bg-teal-800/70'
                    }`}
                  />
                  {selectedProphet.timelineEvents.map((ev, idx) => (
                    <div key={idx} className="relative">
                      <div
                        className={`absolute -left-9 top-0.5 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black tabular-nums ${
                          isDay
                            ? 'bg-[#006747] text-white'
                            : 'bg-emerald-700 text-white border border-emerald-400/40'
                        }`}
                      >
                        {formatNum(idx + 1, isBn)}
                      </div>
                      <div
                        className={`p-3.5 rounded-xl border space-y-1 ${
                          isDay
                            ? 'bg-white border-[#E5E0D5]'
                            : 'bg-[#06181d] border-teal-900/60'
                        }`}
                      >
                        <h3
                          className={`text-sm sm:text-base font-extrabold ${
                            isDay ? 'text-slate-900' : 'text-white'
                          }`}
                        >
                          {isBn ? ev.titleBn : ev.titleEn}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}
                        >
                          {isBn ? ev.detailBn : ev.detailEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Major Miracles */}
              <section
                id="sec-miracles"
                className={`scroll-mt-32 pt-6 border-t space-y-3.5 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles
                    className={`w-5 h-5 shrink-0 ${isDay ? 'text-[#9A3412]' : 'text-amber-400'}`}
                  />
                  <h2
                    className={`text-lg sm:text-xl font-black tracking-tight ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? 'প্রধান মু‘জিযা ও বিশেষ নিদর্শনসমূহ' : 'Major Miracles & Divine Signs'}
                  </h2>
                </div>

                <ul
                  className={`divide-y rounded-xl border px-4 ${
                    isDay
                      ? 'bg-white border-[#E5E0D5] divide-slate-100'
                      : 'bg-[#06181d] border-teal-900/60 divide-teal-900/40'
                  }`}
                >
                  {(isBn ? selectedProphet.miraclesBn : selectedProphet.miraclesEn).map(
                    (miracle, idx) => (
                      <li
                        key={idx}
                        className={`py-3 flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed ${
                          isDay ? 'text-slate-700' : 'text-slate-200'
                        }`}
                      >
                        <Star
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isDay ? 'text-[#9A3412]' : 'text-amber-400'
                          }`}
                        />
                        <span>{miracle}</span>
                      </li>
                    )
                  )}
                </ul>
              </section>

              {/* 4. Famous Quranic / Prophetic Duas */}
              {allDuas.length > 0 && (
                <section id="sec-dua" className="scroll-mt-32 space-y-4">
                  {allDuas.map((duaItem, dIdx) => {
                    const duaKey = `${selectedProphet.id}-dua-${dIdx}`;
                    const copied = copiedDuaKey === duaKey;
                    return (
                      <div
                        key={duaKey}
                        className={`rounded-2xl border p-4 sm:p-6 space-y-3.5 ${
                          isDay
                            ? 'bg-[#F3F8F5] border-[#C9DED5]'
                            : 'bg-[#061c22] border-emerald-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="space-y-0.5">
                            <h2
                              className={`text-sm sm:text-base font-black ${
                                isDay ? 'text-[#006747]' : 'text-emerald-300'
                              }`}
                            >
                              {dIdx === 0
                                ? isBn
                                  ? 'প্রসিদ্ধ কুরআনী দোয়া ও মুনাজাত'
                                  : 'Famous Quranic Supplication'
                                : isBn
                                ? `অতিরিক্ত কুরআনী দোয়া (${formatNum(dIdx + 1, true)})`
                                : `Additional Supplication (${dIdx + 1})`}
                            </h2>
                            <p
                              className={`text-xs font-semibold ${
                                isDay ? 'text-slate-500' : 'text-slate-400'
                              }`}
                            >
                              {duaItem.reference}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyDua(duaItem, duaKey)}
                            className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-95 whitespace-nowrap ${
                              copied
                                ? 'bg-[#006747] text-white border-[#006747]'
                                : isDay
                                ? 'bg-white border-[#C9DED5] text-[#006747] hover:bg-emerald-50'
                                : 'bg-[#071b20] border-teal-800 text-emerald-300 hover:bg-teal-900/50'
                            }`}
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{isBn ? 'দোয়া কপি' : 'Copy Dua'}</span>
                              </>
                            )}
                          </button>
                        </div>

                        <p
                          dir="rtl"
                          className={`font-arabic text-xl sm:text-2xl leading-[2.2] text-right font-bold pt-1 ${
                            isDay ? 'text-slate-900' : 'text-amber-100'
                          }`}
                        >
                          {duaItem.arabic}
                        </p>

                        {isBn && (
                          <p
                            className={`text-xs sm:text-sm font-semibold leading-relaxed ${
                              isDay ? 'text-[#006747]' : 'text-emerald-300/90'
                            }`}
                          >
                            উচ্চারণ: {duaItem.transliterationBn}
                          </p>
                        )}

                        <p
                          className={`text-sm sm:text-[15px] leading-relaxed pt-1 border-t ${
                            isDay
                              ? 'border-[#D9E8E1] text-slate-700'
                              : 'border-teal-900/50 text-slate-200'
                          }`}
                        >
                          {isBn ? `অর্থ: ${duaItem.translationBn}` : duaItem.translationEn}
                        </p>
                      </div>
                    );
                  })}
                </section>
              )}

              {/* 5. Scholarly Clarifications & Isra'iliyyat Refutations */}
              {selectedProphet.clarifications && selectedProphet.clarifications.length > 0 && (
                <section
                  id="sec-tahqiq"
                  className={`scroll-mt-32 rounded-2xl border p-4 sm:p-5 space-y-3 ${
                    isDay
                      ? 'bg-[#FCF7ED] border-[#E6D5B8]'
                      : 'bg-[#0f2328] border-amber-400/25'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert
                      className={`w-5 h-5 shrink-0 ${
                        isDay ? 'text-[#9A3412]' : 'text-amber-400'
                      }`}
                    />
                    <div>
                      <h2
                        className={`text-sm sm:text-base font-black ${
                          isDay ? 'text-slate-900' : 'text-white'
                        }`}
                      >
                        {isBn
                          ? 'সংশয় নিরসন ও ইসরাঈলীয়াত যাচাই (তাহক্বীক্ব)'
                          : 'Scholarly Clarifications & Fact-Checking'}
                      </h2>
                      <p
                        className={`text-[11px] font-medium ${
                          isDay ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        {isBn
                          ? 'কুরআন ও ছহীহ হাদীসের আলোকে প্রচলিত ভ্রান্ত ধারণা ও বানোয়াট বর্ণনার খণ্ডন'
                          : 'Distinguishing verified Quran & Sahih Hadith accounts from unauthenticated legends'}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`divide-y rounded-xl border px-4 ${
                      isDay
                        ? 'bg-white border-[#E6D5B8] divide-[#F2E9D8]'
                        : 'bg-[#07191e] border-amber-500/20 divide-teal-900/40'
                    }`}
                  >
                    {selectedProphet.clarifications.map((item, cIdx) => (
                      <div key={cIdx} className="py-3 space-y-1">
                        <h3
                          className={`text-xs sm:text-sm font-extrabold ${
                            isDay ? 'text-[#9A3412]' : 'text-amber-300'
                          }`}
                        >
                          {isBn ? item.titleBn : item.titleEn}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isDay ? 'text-slate-700' : 'text-slate-200'
                          }`}
                        >
                          {isBn ? item.detailBn : item.detailEn}
                        </p>
                        {(isBn ? item.refBn : item.refEn) && (
                          <div
                            className={`text-[11px] font-semibold pt-0.5 ${
                              isDay ? 'text-slate-500' : 'text-emerald-300/75'
                            }`}
                          >
                            {isBn ? `তথ্যসূত্র: ${item.refBn}` : `Source: ${item.refEn}`}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 6. Trials & Patience + Lessons */}
              <div id="sec-lessons" className="scroll-mt-32 grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                <section
                  className={`p-4 rounded-2xl border space-y-2 ${
                    isDay
                      ? 'bg-white border-[#E5E0D5]'
                      : 'bg-[#06181d] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Shield
                      className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#9A3412]' : 'text-amber-400'}`}
                    />
                    <h2
                      className={`text-sm sm:text-base font-black ${
                        isDay ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {isBn ? 'কঠিন পরীক্ষা ও ধৈর্য' : 'Trials & Steadfastness'}
                    </h2>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isDay ? 'text-slate-700' : 'text-slate-200'
                    }`}
                  >
                    {isBn
                      ? selectedProphet.trialsAndPatienceBn
                      : selectedProphet.trialsAndPatienceEn}
                  </p>
                </section>

                <section
                  className={`p-4 rounded-2xl border space-y-2 ${
                    isDay
                      ? 'bg-[#F3F8F5] border-[#C9DED5]'
                      : 'bg-[#071f25] border-emerald-500/25'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Heart
                      className={`w-4 h-4 shrink-0 ${
                        isDay ? 'text-[#006747]' : 'text-emerald-400'
                      }`}
                    />
                    <h2
                      className={`text-sm sm:text-base font-black ${
                        isDay ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {isBn ? 'আমাদের জন্য শিক্ষণীয় বিষয়সমূহ' : 'Enduring Lessons'}
                    </h2>
                  </div>
                  <ul className="space-y-2">
                    {(isBn ? selectedProphet.lessonsBn : selectedProphet.lessonsEn).map(
                      (lesson, idx) => (
                        <li
                          key={idx}
                          className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                            isDay ? 'text-slate-700' : 'text-slate-200'
                          }`}
                        >
                          <span
                            className={`font-black tabular-nums ${
                              isDay ? 'text-[#006747]' : 'text-emerald-400'
                            }`}
                          >
                            {formatNum(idx + 1, isBn)}.
                          </span>
                          <span>{lesson}</span>
                        </li>
                      )
                    )}
                  </ul>
                </section>
              </div>

              {/* 7. Verified Sources */}
              <footer
                className={`pt-5 border-t space-y-2.5 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <div
                  className={`text-xs font-bold tracking-wider uppercase ${
                    isDay ? 'text-slate-500' : 'text-emerald-300/75'
                  }`}
                >
                  {isBn ? 'প্রামাণিক উৎস ও তথ্যসূত্র (রেফারেন্স)' : 'Authentic Sources & References'}
                </div>
                <ul className="space-y-1.5">
                  {(isBn ? selectedProphet.referencesBn : selectedProphet.referencesEn).map(
                    (ref, rIdx) => (
                      <li
                        key={rIdx}
                        className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        <span className={isDay ? 'text-[#006747]' : 'text-emerald-400'}>•</span>
                        <span>{ref}</span>
                      </li>
                    )
                  )}
                </ul>
              </footer>
            </div>
          </div>
        </article>

        {/* Bottom Prev / Next Prophet Navigation */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={!prevProphet}
            onClick={goPrevProphet}
            className={`min-h-[64px] p-3.5 rounded-2xl border text-left transition flex items-center gap-2.5 ${
              prevProphet
                ? isDay
                  ? 'bg-white border-slate-200 hover:border-emerald-400 text-slate-900 cursor-pointer active:scale-[0.99]'
                  : 'bg-[#082026] border-teal-900/60 hover:border-emerald-500/50 text-white cursor-pointer active:scale-[0.99]'
                : 'opacity-40 cursor-not-allowed bg-transparent border-slate-300/40 dark:border-teal-900/30'
            }`}
          >
            <ChevronLeft className="w-5 h-5 shrink-0 text-emerald-500" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold opacity-65">
                {isBn ? 'পূর্ববর্তী নবী' : 'Previous'}
              </div>
              <div className="text-xs sm:text-sm font-bold truncate">
                {prevProphet ? (isBn ? prevProphet.nameBn : prevProphet.nameEn) : '—'}
              </div>
            </div>
          </button>

          <button
            type="button"
            disabled={!nextProphet}
            onClick={goNextProphet}
            className={`min-h-[64px] p-3.5 rounded-2xl border text-right transition flex items-center justify-end gap-2.5 ${
              nextProphet
                ? isDay
                  ? 'bg-white border-slate-200 hover:border-emerald-400 text-slate-900 cursor-pointer active:scale-[0.99]'
                  : 'bg-[#082026] border-teal-900/60 hover:border-emerald-500/50 text-white cursor-pointer active:scale-[0.99]'
                : 'opacity-40 cursor-not-allowed bg-transparent border-slate-300/40 dark:border-teal-900/30'
            }`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold opacity-65">
                {isBn ? 'পরবর্তী নবী' : 'Next'}
              </div>
              <div className="text-xs sm:text-sm font-bold truncate">
                {nextProphet ? (isBn ? nextProphet.nameBn : nextProphet.nameEn) : '—'}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 shrink-0 text-emerald-500" />
          </button>
        </div>

        <ContentShareModal
          content={shareModalContent}
          isOpen={Boolean(shareModalContent)}
          onClose={() => setShareModalContent(null)}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          initialFocus={shareModalInitialAction}
        />
      </div>
    );
  }

  // =========================================================================
  // OTHER / REMAINING PROPHETS HISTORY READER VIEW
  // =========================================================================
  if (selectedOtherProphet) {
    const isRead = otherReadIds.includes(selectedOtherProphet.id);
    const isBookmarked = otherBookmarkedIds.includes(selectedOtherProphet.id);
    const otherName = isBn ? selectedOtherProphet.nameBn : selectedOtherProphet.nameEn;
    const otherStatus = isBn ? selectedOtherProphet.statusBn : selectedOtherProphet.statusEn;
    const otherSharePayload = buildOtherProphetShareContent(selectedOtherProphet);
    const historyParagraphs = (
      isBn ? selectedOtherProphet.historyBn : selectedOtherProphet.historyEn
    )
      .split(/\n\s*\n/)
      .filter(Boolean);

    const otherIdentityRows = [
      {
        icon: MapPin,
        label: isBn ? 'সময়কাল ও ভৌগোলিক অঞ্চল' : 'Era & Geographical Region',
        value: isBn ? selectedOtherProphet.eraOrRegionBn : selectedOtherProphet.eraOrRegionEn,
      },
      {
        icon: Users,
        label: isBn ? 'বংশপরিচয় ও ঐতিহাসিক প্রেক্ষাপট' : 'Lineage & Historical Context',
        value: isBn
          ? selectedOtherProphet.lineageOrContextBn
          : selectedOtherProphet.lineageOrContextEn,
      },
      {
        icon: ScrollText,
        label: isBn ? 'সহীফা / প্রসিদ্ধ ভূমিকা' : 'Scrolls / Key Role',
        value: isBn
          ? selectedOtherProphet.scriptureOrRoleBn
          : selectedOtherProphet.scriptureOrRoleEn,
      },
      {
        icon: Shield,
        label: isBn ? 'কুরআন-হাদীসে অবস্থান' : 'Scriptural & Scholarly Standing',
        value: otherStatus,
      },
    ];

    const otherQuickNavItems = [
      { id: 'sec-other-history', label: isBn ? 'পূর্ণাঙ্গ ইতিহাস' : 'Full History' },
      { id: 'sec-other-timeline', label: isBn ? 'ঘটনাপ্রবাহ' : 'Milestones' },
      { id: 'sec-other-tahqiq', label: isBn ? 'তাহক্বীক্ব ও অবস্থান' : 'Verification' },
      { id: 'sec-other-lessons', label: isBn ? 'শিক্ষা ও তথ্যসূত্র' : 'Lessons & Refs' },
    ];

    return (
      <div
        {...otherTouchHandlers}
        data-highlight-section="prophets_25"
        data-highlight-source={otherName}
        className="space-y-4 sm:space-y-5 pb-10 animate-in fade-in duration-200"
      >
        <SwipeFloatingFeedback
          swipeDirection={otherSwipeDirection}
          isReadyToTrigger={otherIsReadyToTrigger}
          canSwipeLeft={Boolean(nextOtherProphet)}
          canSwipeRight={Boolean(prevOtherProphet)}
          nextLabel={
            nextOtherProphet
              ? isBn
                ? nextOtherProphet.nameBn
                : nextOtherProphet.nameEn
              : undefined
          }
          prevLabel={
            prevOtherProphet
              ? isBn
                ? prevOtherProphet.nameBn
                : prevOtherProphet.nameEn
              : undefined
          }
          selectedLanguage={selectedLanguage}
        />

        {/* Sticky Compact Reader Topbar */}
        <div
          className={`sticky top-[62px] z-30 rounded-2xl border backdrop-blur-xl px-3 py-2 flex items-center justify-between gap-2 shadow-sm ${
            isDay
              ? 'bg-white/95 border-emerald-200/80 text-slate-900'
              : 'bg-[#071d22]/95 border-teal-800/60 text-white'
          }`}
        >
          <button
            type="button"
            onClick={closeOtherProphetDetail}
            className={`min-h-[44px] px-3 rounded-xl flex items-center gap-1.5 text-xs sm:text-sm font-bold transition cursor-pointer active:scale-95 ${
              isDay
                ? 'hover:bg-emerald-50 text-[#006A4E]'
                : 'hover:bg-teal-900/50 text-emerald-300'
            }`}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="truncate whitespace-nowrap">
              {subPage === 'tree'
                ? isBn
                  ? 'বংশলতিকা ট্রি'
                  : isAr
                  ? 'شجرة الأنبياء'
                  : 'Family Tree'
                : isBn
                ? 'নবী ও রাসূল'
                : isAr
                ? 'الأنبياء والرسل'
                : 'Prophets Hub'}
            </span>
          </button>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleOtherRead(selectedOtherProphet.id)}
              title={isBn ? 'পঠিত চিহ্নিত করুন' : 'Mark as read'}
              className={`min-h-[44px] px-2.5 sm:px-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-95 whitespace-nowrap ${
                isRead
                  ? 'bg-[#006A4E] text-white border-[#006A4E]'
                  : isDay
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400'
                  : 'bg-[#0d2830] border-teal-800/70 text-slate-200 hover:border-emerald-500/50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">
                {isRead ? (isBn ? 'পঠিত' : 'Read') : isBn ? 'পঠিত করুন' : 'Mark Read'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleOtherBookmark(selectedOtherProphet.id)}
              aria-label={isBn ? 'বুকমার্ক' : 'Bookmark'}
              className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition cursor-pointer active:scale-95 ${
                isBookmarked
                  ? 'bg-amber-500/15 border-amber-500/50 text-amber-500'
                  : isDay
                  ? 'bg-slate-50 border-slate-200 text-slate-600 hover:text-amber-600'
                  : 'bg-[#0d2830] border-teal-800/70 text-slate-300 hover:text-amber-400'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <HighlightMarkerButton
              itemKey={`other-prophet-${selectedOtherProphet.id}`}
              text={`${otherName} — ${
                isBn ? selectedOtherProphet.summaryBn : selectedOtherProphet.summaryEn
              }`}
              source={otherName}
              section="prophets_25"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              soundEnabled={soundEnabled}
            />

            <ShareDownloadButtons
              themeMode={themeMode}
              selectedLanguage={selectedLanguage}
              variant="compact"
              onShare={() => openShareModal(otherSharePayload, 'share')}
              onDownload={() => openShareModal(otherSharePayload, 'download')}
            />
          </div>
        </div>

        {/* Swipe Quick Switcher */}
        <QuickReaderSwitcherStrip
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          prevLabel={
            prevOtherProphet
              ? isBn
                ? prevOtherProphet.nameBn
                : prevOtherProphet.nameEn
              : null
          }
          nextLabel={
            nextOtherProphet
              ? isBn
                ? nextOtherProphet.nameBn
                : nextOtherProphet.nameEn
              : null
          }
          onPrev={goPrevOtherProphet}
          onNext={goNextOtherProphet}
          hasPrev={Boolean(prevOtherProphet)}
          hasNext={Boolean(nextOtherProphet)}
        />

        {/* Editorial Museum History Reader */}
        <article
          className={`rounded-2xl border overflow-hidden ${
            isDay
              ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A] shadow-sm'
              : 'bg-[#082026] border-teal-900/60 text-white shadow-xl'
          }`}
        >
          <div
            className={`px-5 py-6 sm:px-8 sm:py-7 border-b ${
              isDay
                ? 'bg-[#F7F4EE] border-[#E5E0D5] text-slate-900'
                : 'bg-[#06181d] border-teal-900/50 text-white'
            }`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 text-xs font-bold tabular-nums ${
                isDay ? 'text-[#006747]' : 'text-emerald-300/90'
              }`}
            >
              <span>
                {isBn
                  ? `বর্ণিত নবী ও ঐতিহাসিক ব্যক্তিত্ব · ক্রমিক ${padRank(selectedOtherProphet.rank, true)} / ${toBnDigits(OTHER_PROPHETS_HISTORY_LIST.length)}`
                  : `NARRATED PROPHETS & FIGURES · ${padRank(selectedOtherProphet.rank, false)} OF ${OTHER_PROPHETS_HISTORY_LIST.length}`}
              </span>
              <span className={`font-extrabold ${isDay ? 'text-[#9A3412]' : 'text-amber-300'}`}>
                {selectedOtherProphet.category === 'hadith_quran'
                  ? isBn
                    ? 'হাদীস ও কুরআনের ইঙ্গিতে বর্ণিত'
                    : 'Hadith & Quranic Allusion'
                  : selectedOtherProphet.category === 'tafsir_history'
                  ? isBn
                    ? 'তাফসীর ও ইসলামী ইতিহাস'
                    : 'Classical Tafsir & History'
                  : selectedOtherProphet.category === 'universal_umam'
                  ? isBn
                    ? 'সকল জাতির নবীগণ'
                    : 'Universal Prophethood'
                  : isBn
                  ? 'কুরআনে উল্লেখ ও নবুয়তে মতভেদ'
                  : 'Named in Quran · Debated Status'}
              </span>
            </div>

            <div className="mt-3.5 flex items-end justify-between gap-3">
              <div className="space-y-1 min-w-0 flex-1">
                <h1
                  className={`text-2xl sm:text-3xl font-black tracking-tight text-balance ${
                    isDay ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {otherName}
                </h1>
                <p
                  className={`text-xs sm:text-base font-semibold ${
                    isDay ? 'text-[#006747]' : 'text-amber-200/95'
                  }`}
                >
                  {otherStatus}
                </p>
              </div>
              <div
                dir="rtl"
                className={`font-arabic text-2xl sm:text-3xl font-bold leading-snug shrink-0 ${
                  isDay ? 'text-[#006747]' : 'text-amber-200/95'
                }`}
              >
                {selectedOtherProphet.nameAr}
              </div>
            </div>
          </div>

          {/* Quick Section Jump Navigation Strip */}
          <div
            data-no-swipe="true"
            className={`px-4 sm:px-8 py-2.5 border-b flex items-center gap-2 overflow-x-auto no-scrollbar ${
              isDay
                ? 'bg-white border-[#E5E0D5]'
                : 'bg-[#071a20] border-teal-900/50'
            }`}
          >
            {otherQuickNavItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  isDay
                    ? 'bg-[#F7F4EE] border border-[#E5E0D5] text-slate-700 hover:border-[#006747] hover:text-[#006747]'
                    : 'bg-[#0c262d] border border-teal-800/60 text-slate-200 hover:border-emerald-400 hover:text-emerald-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Asymmetric Reading Canvas */}
          <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-6 lg:gap-8">
            {/* Sticky Margin Reference Rail */}
            <aside className="order-1 lg:order-2 lg:col-span-4 lg:sticky lg:top-[130px] space-y-4">
              <div
                className={`rounded-xl border divide-y overflow-hidden ${
                  isDay
                    ? 'bg-white border-[#E5E0D5] divide-[#E5E0D5]'
                    : 'bg-[#06181d] border-teal-900/60 divide-teal-900/50'
                }`}
              >
                <div
                  className={`px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider ${
                    isDay ? 'bg-[#F7F4EE] text-[#006747]' : 'bg-[#0a2329] text-emerald-300'
                  }`}
                >
                  {isBn ? 'ঐতিহাসিক তথ্য-ছক' : 'Archival Dossier'}
                </div>
                {otherIdentityRows.map((row) => {
                  const IconComp = row.icon;
                  return (
                    <div key={row.label} className="p-3.5 flex items-start gap-2.5">
                      <IconComp
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isDay ? 'text-[#006747]' : 'text-emerald-400'
                        }`}
                      />
                      <div className="min-w-0 space-y-0.5">
                        <div
                          className={`text-[11px] font-bold tracking-wide ${
                            isDay ? 'text-slate-500' : 'text-emerald-300/75'
                          }`}
                        >
                          {row.label}
                        </div>
                        <p
                          className={`text-xs sm:text-[13px] leading-relaxed font-semibold whitespace-pre-line ${
                            isDay ? 'text-slate-800' : 'text-slate-100'
                          }`}
                        >
                          {row.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`rounded-xl border p-4 space-y-1.5 ${
                  isDay
                    ? 'bg-[#F7F4EE] border-[#E5E0D5]'
                    : 'bg-[#0a2329] border-teal-900/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Compass
                    className={`w-4 h-4 shrink-0 ${
                      isDay ? 'text-[#006747]' : 'text-emerald-400'
                    }`}
                  />
                  <span
                    className={`text-xs font-black ${
                      isDay ? 'text-[#006747]' : 'text-emerald-300'
                    }`}
                  >
                    {isBn ? 'সংক্ষিপ্ত পরিচিতি' : 'Overview'}
                  </span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isDay ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  {isBn ? selectedOtherProphet.summaryBn : selectedOtherProphet.summaryEn}
                </p>
              </div>
            </aside>

            {/* Primary Narrative Body */}
            <div className="order-2 lg:order-1 lg:col-span-8 space-y-7 min-w-0">
              {/* 1. Detailed History */}
              <section id="sec-other-history" className="scroll-mt-32 space-y-4">
                <div
                  className={`pb-2.5 border-b flex items-center gap-2 ${
                    isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                  }`}
                >
                  <BookOpen
                    className={`w-5 h-5 shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}
                  />
                  <h2
                    className={`text-lg sm:text-xl font-black tracking-tight ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? 'বিস্তারিত ইতিহাস ও জীবনী' : 'Detailed History & Biography'}
                  </h2>
                </div>

                <div className="space-y-4">
                  {historyParagraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`text-[15.5px] sm:text-base leading-[1.9] ${
                        !isBn && pIdx === 0
                          ? 'first-letter:text-3xl first-letter:font-black first-letter:mr-1.5 first-letter:float-left first-letter:leading-none'
                          : ''
                      } ${isDay ? 'text-slate-700' : 'text-slate-200'}`}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>

              {/* 2. Key Historical Milestones */}
              <section
                id="sec-other-timeline"
                className={`scroll-mt-32 pt-6 border-t space-y-4 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ScrollText
                    className={`w-5 h-5 shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}
                  />
                  <h2
                    className={`text-lg sm:text-xl font-black tracking-tight ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? 'ইতিহাসের প্রধান অধ্যায় ও ঘটনাপ্রবাহ' : 'Key Historical Milestones'}
                  </h2>
                </div>

                <div className="relative pl-9 space-y-4">
                  <div
                    className={`absolute left-[13px] top-3 bottom-3 w-px ${
                      isDay ? 'bg-[#D6CFC2]' : 'bg-teal-800/70'
                    }`}
                  />
                  {selectedOtherProphet.timelineEvents.map((ev, idx) => (
                    <div key={idx} className="relative">
                      <div
                        className={`absolute -left-9 top-0.5 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black tabular-nums ${
                          isDay
                            ? 'bg-[#006747] text-white'
                            : 'bg-emerald-700 text-white border border-emerald-400/40'
                        }`}
                      >
                        {formatNum(idx + 1, isBn)}
                      </div>
                      <div
                        className={`p-3.5 rounded-xl border space-y-1 ${
                          isDay
                            ? 'bg-white border-[#E5E0D5]'
                            : 'bg-[#06181d] border-teal-900/60'
                        }`}
                      >
                        <h3
                          className={`text-sm sm:text-base font-extrabold ${
                            isDay ? 'text-slate-900' : 'text-white'
                          }`}
                        >
                          {isBn ? ev.titleBn : ev.titleEn}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}
                        >
                          {isBn ? ev.detailBn : ev.detailEn}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Scholarly Tahqiq Box */}
              <section
                id="sec-other-tahqiq"
                className={`scroll-mt-32 rounded-2xl border p-4 sm:p-5 space-y-2 ${
                  isDay
                    ? 'bg-[#FCF7ED] border-[#E6D5B8]'
                    : 'bg-[#0e2226] border-amber-500/30'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    className={`w-4 h-4 shrink-0 ${
                      isDay ? 'text-[#9A3412]' : 'text-amber-300'
                    }`}
                  />
                  <h2
                    className={`text-sm sm:text-base font-black ${
                      isDay ? 'text-[#9A3412]' : 'text-amber-300'
                    }`}
                  >
                    {isBn
                      ? 'আকীদা ও হাদীসের আলোকে শরয়ী তাহক্বীক্ব'
                      : 'Scholarly Verification & Scriptural Note'}
                  </h2>
                </div>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isDay ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  {isBn ? selectedOtherProphet.scholarlyNoteBn : selectedOtherProphet.scholarlyNoteEn}
                </p>
              </section>

              {/* 4. Lessons */}
              <section
                id="sec-other-lessons"
                className={`scroll-mt-32 p-4 rounded-2xl border space-y-2.5 ${
                  isDay
                    ? 'bg-[#F3F8F5] border-[#C9DED5]'
                    : 'bg-[#071f25] border-emerald-500/25'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart
                    className={`w-4 h-4 shrink-0 ${
                      isDay ? 'text-[#006747]' : 'text-emerald-400'
                    }`}
                  />
                  <h2
                    className={`text-sm sm:text-base font-black ${
                      isDay ? 'text-slate-900' : 'text-white'
                    }`}
                  >
                    {isBn ? 'আমাদের জন্য শিক্ষণীয় বিষয়সমূহ' : 'Enduring Lessons'}
                  </h2>
                </div>
                <ul className="space-y-2">
                  {(isBn ? selectedOtherProphet.lessonsBn : selectedOtherProphet.lessonsEn).map(
                    (lesson, idx) => (
                      <li
                        key={idx}
                        className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                          isDay ? 'text-slate-700' : 'text-slate-200'
                        }`}
                      >
                        <span
                          className={`font-black tabular-nums ${
                            isDay ? 'text-[#006747]' : 'text-emerald-400'
                          }`}
                        >
                          {formatNum(idx + 1, isBn)}.
                        </span>
                        <span>{lesson}</span>
                      </li>
                    )
                  )}
                </ul>
              </section>

              {/* 5. Verified Sources */}
              <footer
                className={`pt-5 border-t space-y-2.5 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <div
                  className={`text-xs font-bold tracking-wider uppercase ${
                    isDay ? 'text-slate-500' : 'text-emerald-300/75'
                  }`}
                >
                  {isBn ? 'প্রামাণিক উৎস ও তথ্যসূত্র (রেফারেন্স)' : 'Authentic Sources & References'}
                </div>
                <ul className="space-y-1.5">
                  {(isBn ? selectedOtherProphet.referencesBn : selectedOtherProphet.referencesEn).map(
                    (ref, rIdx) => (
                      <li
                        key={rIdx}
                        className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        <span className={isDay ? 'text-[#006747]' : 'text-emerald-400'}>•</span>
                        <span>{ref}</span>
                      </li>
                    )
                  )}
                </ul>
              </footer>
            </div>
          </div>
        </article>

        {/* Bottom Prev / Next Remaining Prophet Navigation */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={!prevOtherProphet}
            onClick={goPrevOtherProphet}
            className={`min-h-[64px] p-3.5 rounded-2xl border text-left transition flex items-center gap-2.5 ${
              prevOtherProphet
                ? isDay
                  ? 'bg-white border-slate-200 hover:border-emerald-400 text-slate-900 cursor-pointer active:scale-[0.99]'
                  : 'bg-[#082026] border-teal-900/60 hover:border-emerald-500/50 text-white cursor-pointer active:scale-[0.99]'
                : 'opacity-40 cursor-not-allowed bg-transparent border-slate-300/40 dark:border-teal-900/30'
            }`}
          >
            <ChevronLeft className="w-5 h-5 shrink-0 text-emerald-500" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold opacity-65">
                {isBn ? 'পূর্ববর্তী' : 'Previous'}
              </div>
              <div className="text-xs sm:text-sm font-bold truncate">
                {prevOtherProphet
                  ? isBn
                    ? prevOtherProphet.nameBn
                    : prevOtherProphet.nameEn
                  : '—'}
              </div>
            </div>
          </button>

          <button
            type="button"
            disabled={!nextOtherProphet}
            onClick={goNextOtherProphet}
            className={`min-h-[64px] p-3.5 rounded-2xl border text-right transition flex items-center justify-end gap-2.5 ${
              nextOtherProphet
                ? isDay
                  ? 'bg-white border-slate-200 hover:border-emerald-400 text-slate-900 cursor-pointer active:scale-[0.99]'
                  : 'bg-[#082026] border-teal-900/60 hover:border-emerald-500/50 text-white cursor-pointer active:scale-[0.99]'
                : 'opacity-40 cursor-not-allowed bg-transparent border-slate-300/40 dark:border-teal-900/30'
            }`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold opacity-65">
                {isBn ? 'পরবর্তী' : 'Next'}
              </div>
              <div className="text-xs sm:text-sm font-bold truncate">
                {nextOtherProphet
                  ? isBn
                    ? nextOtherProphet.nameBn
                    : nextOtherProphet.nameEn
                  : '—'}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 shrink-0 text-emerald-500" />
          </button>
        </div>

        <ContentShareModal
          content={shareModalContent}
          isOpen={Boolean(shareModalContent)}
          onClose={() => setShareModalContent(null)}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          initialFocus={shareModalInitialAction}
        />
      </div>
    );
  }

  // =========================================================================
  // SUB-PAGE 2: PROPHETS FAMILY TREE
  // =========================================================================
  if (subPage === 'tree') {
    return (
      <ProphetsFamilyTreeView
        themeMode={themeMode}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        readIds={readIds}
        onOpenProphetDetail={openProphetDetail}
        onOpenOtherProphetDetail={openOtherProphetDetail}
        onBack={closeSubPage}
        onSwitchToBiographies={() => setSubPage('biographies')}
      />
    );
  }

  // =========================================================================
  // MAIN HUB VIEW ("নবী ও রাসূল" -> MUSEUM ARCHIVE & INTERACTIVE EXHIBITION)
  // =========================================================================
  if (subPage === 'hub') {
    const resumeProphet =
      PROPHETS_25_DATABASE.find((p) => p.id === lastProphetId) || PROPHETS_25_DATABASE[0];
    const ululAzmList = PROPHETS_25_DATABASE.filter((p) => p.isUlulAzm);
    const totalProgress = Math.round(
      ((readIds.length + otherReadIds.length) /
        (PROPHETS_25_DATABASE.length + OTHER_PROPHETS_HISTORY_LIST.length)) *
        100
    );
    const ringRadius = 22;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringDashOffset = ringCircumference * (1 - progressPercent / 100);

    return (
      <div
        data-highlight-section="prophets_25"
        data-highlight-source={isBn ? 'নবী ও রাসূল' : 'Prophets & Messengers'}
        className="space-y-6 pb-12 animate-in fade-in duration-200"
      >
        {/* Top Museum Utility Bar */}
        <header
          className={`pb-3.5 border-b flex items-center justify-between gap-2 transition-colors ${
            isDay ? 'border-[#E5E0D5] text-slate-900' : 'border-teal-900/60 text-white'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                aria-label={isBn ? 'ফিরে যান' : 'Back'}
                className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                  isDay
                    ? 'bg-[#FBF9F5] border-[#E5E0D5] text-slate-700 hover:border-[#006747] hover:text-[#006747]'
                    : 'bg-[#082026] border-teal-900/70 text-emerald-300 hover:border-emerald-400'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <h1
                  className={`text-base sm:text-xl font-black tracking-tight leading-tight truncate ${
                    isDay ? 'text-[#006747]' : 'text-white'
                  }`}
                >
                  {isBn
                    ? 'নবী ও রাসূল আর্কাইভ'
                    : isAr
                    ? 'أرشيف الأنبياء والرسل'
                    : 'Prophets & Messengers Archive'}
                </h1>
                <span
                  dir="rtl"
                  className={`text-sm font-bold font-arabic hidden md:inline shrink-0 ${
                    isDay ? 'text-[#9A3412]/90' : 'text-amber-300/90'
                  }`}
                >
                  قَصَصُ الْأَنْبِيَاءِ وَالرُّسُلِ
                </span>
              </div>
              <p
                className={`text-[11px] leading-tight mt-0.5 tabular-nums truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? `২৫ জন কুরআনী নবী ও ${toBnDigits(OTHER_PROPHETS_HISTORY_LIST.length)} জন বর্ণিত নবী · পঠিত ${toBnDigits(readIds.length)}/${toBnDigits(25)}`
                  : `25 Quranic & ${OTHER_PROPHETS_HISTORY_LIST.length} Narrated Prophets · Read ${readIds.length}/25`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => openSubPage('biographies')}
              className={`px-2.5 py-1.5 min-h-[36px] rounded-lg border text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition active:scale-95 cursor-pointer ${
                isDay
                  ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#006747] hover:border-[#006747]'
                  : 'bg-[#082026] border-teal-900/70 text-emerald-300 hover:border-emerald-400'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{isBn ? '২৫ জীবনী' : 'Biographies'}</span>
            </button>

            <button
              type="button"
              onClick={() => openSubPage('tree')}
              title={isBn ? 'বংশলতিকা ট্রি' : 'Family Tree'}
              className={`px-2.5 py-1.5 min-h-[36px] rounded-lg border text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition active:scale-95 cursor-pointer ${
                isDay
                  ? 'bg-[#FCF7ED] border-[#E6D5B8] text-[#9A3412] hover:border-[#9A3412]'
                  : 'bg-[#082026] border-amber-500/35 text-amber-300 hover:bg-[#0d2830]'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:hidden">{isBn ? 'বংশলতিকা' : 'Tree'}</span>
              <span className="hidden sm:inline">{isBn ? 'বংশলতিকা ট্রি' : 'Family Tree'}</span>
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => openShareModal(buildAll25IndexShareContent(), 'share')}
              onDownload={() => openShareModal(buildAll25IndexShareContent(), 'download')}
            />
          </div>
        </header>

        {/* Split-Column Editorial Museum Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-4">
          {/* Left Curatorial Manifesto Panel */}
          <div
            className={`lg:col-span-7 rounded-2xl border p-5 sm:p-7 flex flex-col justify-between gap-5 ${
              isDay
                ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A]'
                : 'bg-[#082026] border-teal-900/60 text-white'
            }`}
          >
            <div className="space-y-3.5">
              <div
                className={`text-[11px] font-extrabold tracking-[0.05em] uppercase tabular-nums ${
                  isDay ? 'text-[#9A3412]' : 'text-amber-300/95'
                }`}
              >
                {isBn
                  ? `কুরআনী প্রদর্শনী  ·  ২৫ নবী ও রাসূল  ·  ${toBnDigits(OTHER_PROPHETS_HISTORY_LIST.length)} বর্ণিত ঐতিহ্য`
                  : `QURANIC ARCHIVE  ·  25 NAMED PROPHETS  ·  ${OTHER_PROPHETS_HISTORY_LIST.length} NARRATED`}
              </div>

              <h2
                className={`text-2xl sm:text-3xl font-black tracking-tight leading-[1.2] text-balance ${
                  isDay ? 'text-slate-900' : 'text-white'
                }`}
              >
                {isBn
                  ? 'আদম (আ.) থেকে শেষনবী মুহাম্মাদ (ﷺ) — নবুওয়াত ও ওহীর অবিচ্ছিন্ন ইতিহাস'
                  : 'From Adam (AS) to Muhammad (SAW) — The Unbroken Chain of Prophetic Guidance'}
              </h2>

              <div
                className={`pt-3 border-t space-y-1.5 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <p
                  dir="rtl"
                  className={`font-arabic text-lg sm:text-xl font-bold leading-relaxed ${
                    isDay ? 'text-[#006747]' : 'text-amber-200'
                  }`}
                >
                  لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ
                </p>
                <p className={`text-xs sm:text-sm ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                  {isBn
                    ? '“আমরা তাঁর রাসূলগণের মধ্যে কোনো পার্থক্য করি না।” — সূরা আল-বাকারা ২:২৮৫ · কুরআন, ছহীহ হাদীস ও তাফসীরে ইবনে কাছীর অবলম্বনে সংকলিত।'
                    : '“We make no distinction between any of His messengers.” — Surah Al-Baqarah 2:285 · Synthesized from Quran, Sahih Hadith, and Classical Tafsir.'}
                </p>
              </div>
            </div>

            {/* Action Cluster */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => openProphetDetail(resumeProphet.id)}
                className={`min-h-[44px] px-4 sm:px-5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition cursor-pointer active:scale-[0.98] whitespace-nowrap ${
                  isDay
                    ? 'bg-[#006747] text-white hover:bg-[#005238]'
                    : 'bg-emerald-600 text-white hover:bg-emerald-500'
                }`}
              >
                <Clock className="w-4 h-4 shrink-0" />
                <span>
                  {lastProphetId
                    ? isBn
                      ? `সর্বশেষ পাঠ: ${resumeProphet.nameBn.replace(' (আ.)', '').replace(' (সা.)', ' ﷺ')}`
                      : `Continue: ${resumeProphet.nameEn}`
                    : isBn
                    ? 'হযরত আদম (আ.) থেকে শুরু করুন'
                    : 'Start with Adam (AS)'}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => openSubPage('biographies')}
                className={`min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-[0.98] whitespace-nowrap ${
                  isDay
                    ? 'bg-white border-[#D6CFC2] text-slate-800 hover:border-[#006747] hover:text-[#006747]'
                    : 'bg-[#06181d] border-teal-800/70 text-slate-100 hover:border-emerald-400'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isBn ? '২৫ জীবনী আর্কাইভ' : '25 Biographies'}</span>
              </button>

              <button
                type="button"
                onClick={() => openSubPage('tree')}
                className={`min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 transition cursor-pointer active:scale-[0.98] whitespace-nowrap ${
                  isDay
                    ? 'bg-[#FCF7ED] border-[#E6D5B8] text-[#9A3412] hover:border-[#9A3412]'
                    : 'bg-[#0c2329] border-amber-500/35 text-amber-300 hover:border-amber-400'
                }`}
              >
                <GitBranch className="w-4 h-4 shrink-0" />
                <span>{isBn ? 'বংশলতিকা ট্রি' : 'Family Tree'}</span>
              </button>
            </div>
          </div>

          {/* Right Framed Artwork & Radial Progress Canvas */}
          <div
            className={`lg:col-span-5 relative min-h-[240px] lg:min-h-full rounded-2xl border overflow-hidden flex flex-col justify-end ${
              isDay ? 'border-[#D6CFC2] bg-[#06241B]' : 'border-teal-900/70 bg-[#041519]'
            }`}
          >
            <img
              src={prophetsHeroImg}
              alt={
                isBn
                  ? 'নবুওয়াত ও ওহীর ঐতিহাসিক আর্কাইভ দৃশ্যকল্প'
                  : 'Historical Islamic manuscript and prophetic archive illustration'
              }
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#031612]/95 via-[#031612]/45 to-transparent" />

            <div className="relative z-10 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
              <div className="space-y-1 min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  {isBn ? 'অধ্যয়ন অগ্রগতি' : 'Reading Progress'}
                </div>
                <div className="text-lg sm:text-xl font-black tabular-nums leading-tight">
                  {isBn
                    ? `২৫ নবীর মধ্যে ${toBnDigits(readIds.length)} জন পঠিত`
                    : `${readIds.length} of 25 Completed`}
                </div>
                <p className="text-[11px] sm:text-xs text-emerald-100/80 leading-relaxed">
                  {isBn
                    ? `অতিরিক্ত ${toBnDigits(OTHER_PROPHETS_HISTORY_LIST.length)} জনসহ সামগ্রিক অগ্রগতি ${toBnDigits(totalProgress)}%`
                    : `Overall archive completion ${totalProgress}%`}
                </p>
              </div>

              {/* SVG Radial Progress Ring */}
              <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                  <circle
                    cx="28"
                    cy="28"
                    r={ringRadius}
                    fill="rgba(3,22,18,0.65)"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r={ringRadius}
                    fill="none"
                    stroke="#FCD34D"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringDashOffset}
                  />
                </svg>
                <span className="absolute text-xs font-black tabular-nums text-amber-200">
                  {formatNum(progressPercent, isBn)}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Quantitative Exhibition Ledger */}
        <section
          className={`rounded-2xl border grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x overflow-hidden ${
            isDay
              ? 'bg-white border-[#E5E0D5] divide-[#E5E0D5]'
              : 'bg-[#082026] border-teal-900/60 divide-teal-900/50'
          }`}
        >
          {[
            {
              value: isBn ? '১,২৪,০০০' : '124,000',
              label: isBn ? 'মোট প্রেরিত নবী (আ.)' : 'Total Prophets Sent',
              sub: isBn ? 'মুসনাদে আহমাদ · সিলসিলা ছহীহাহ' : 'Sahih Hadith Account',
            },
            {
              value: isBn ? '৩১৫' : '315',
              label: isBn ? 'কিতাব ও শরীআতপ্রাপ্ত রাসূল' : 'Messengers (Rusul)',
              sub: isBn ? 'সকল জাতির সতর্ককারী' : 'Sent to Every Nation',
            },
            {
              value: isBn ? '২৫ জন' : '25 Named',
              label: isBn ? 'পবিত্র কুরআনে নামোক্ত নবী' : 'Explicitly Named in Quran',
              sub: isBn ? 'সূরা নিসা ৪:১৬৪ · গাফির ৪০:৭৮' : 'Quran 4:164 · 40:78',
            },
            {
              value: `${formatNum(ULUL_AZM_COUNT, isBn)} · ${formatNum(SCRIPTURE_BEARERS_COUNT, isBn)} · ${formatNum(ARAB_PROPHETS_COUNT, isBn)}`,
              label: isBn ? 'উলুল আযম · কিতাব · আরব' : 'Ulul Azm · Books · Arab',
              sub: isBn ? 'শীর্ষ পর্যায়ের কুরআনী শ্রেণিবিন্যাস' : 'Major Quranic Classifications',
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`p-4 sm:p-5 space-y-1 ${
                idx % 2 === 1 && !isDay ? 'border-l border-teal-900/50 lg:border-l' : ''
              } ${
                idx % 2 === 1 && isDay ? 'border-l border-[#E5E0D5] lg:border-l' : ''
              }`}
            >
              <div
                className={`text-xl sm:text-2xl font-black tracking-tight tabular-nums ${
                  isDay ? 'text-[#006747]' : 'text-amber-300'
                }`}
              >
                {stat.value}
              </div>
              <div
                className={`text-xs sm:text-sm font-bold ${
                  isDay ? 'text-slate-900' : 'text-white'
                }`}
              >
                {stat.label}
              </div>
              <div
                className={`text-[11px] font-medium ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </section>

        {/* Interactive 5-Epoch Timeline & Knowledge Quiz Exhibit */}
        <ProphetsInteractiveExhibition
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          prophets={PROPHETS_25_DATABASE}
          readIds={readIds}
          onOpenProphetDetail={openProphetDetail}
        />

        {/* Two Elevated Sub-Page Gateway Exhibitions */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {/* Gateway 1: 25 Prophets & Messengers Biographies */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => openSubPage('biographies')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSubPage('biographies');
              }
            }}
            className={`group rounded-2xl border p-5 sm:p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
              isDay
                ? 'bg-[#FBF9F5] border-[#E5E0D5] hover:border-[#006747] hover:shadow-md'
                : 'bg-[#082026] border-teal-900/60 hover:border-emerald-400/60 hover:bg-[#0a262e]'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div
                    className={`text-[11px] font-extrabold uppercase tracking-wider tabular-nums ${
                      isDay ? 'text-[#9A3412]' : 'text-amber-300'
                    }`}
                  >
                    {isBn
                      ? `প্রদর্শনী ০১  ·  ২৫ কুরআনী নবী  ·  পঠিত ${toBnDigits(readIds.length)}/${toBnDigits(25)}`
                      : `GALLERY 01  ·  25 PROPHETS  ·  READ ${readIds.length}/25`}
                  </div>
                  <h2
                    className={`text-lg sm:text-xl font-black tracking-tight transition-colors ${
                      isDay
                        ? 'text-slate-900 group-hover:text-[#006747]'
                        : 'text-white group-hover:text-emerald-300'
                    }`}
                  >
                    {isBn
                      ? 'কুরআনে বর্ণিত ২৫ জন নবী ও রাসূলের জীবনী'
                      : '25 Prophets & Messengers Biographies'}
                  </h2>
                </div>
                <span
                  dir="rtl"
                  className={`font-arabic text-lg font-bold shrink-0 ${
                    isDay ? 'text-[#006747]' : 'text-emerald-300'
                  }`}
                >
                  قَصَصُ الْأَنْبِيَاءِ
                </span>
              </div>

              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDay ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {isBn
                  ? 'আদম (আ.) থেকে শেষনবী মুহাম্মাদ (ﷺ) পর্যন্ত ২৫ জন নবী-রাসূলের বিস্তারিত জীবনী, দাওয়াতী সংগ্রাম, ঘটনাপ্রবাহ, মু‘জিযা, কুরআনী পরিসংখ্যান, দোয়া, সংশয় নিরসন ও প্রামাণিক তথ্যসূত্র।'
                  : 'Complete dossiers featuring chronological timelines, prophetic miracles, Quranic verse frequency stats, supplications, scholarly Tahqiq clarifications, and authentic citations.'}
              </p>

              {/* Interactive Ulul Azm Quick Jump Strip inside Gateway */}
              <div
                onClick={(e) => e.stopPropagation()}
                className={`pt-3 border-t space-y-2 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <div
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isDay ? 'text-slate-500' : 'text-emerald-300/75'
                  }`}
                >
                  {isBn ? 'সরাসরি প্রবেশ: ৫ উলুল আযম রাসূল' : 'Quick Access: 5 Ulul ‘Azm Messengers'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ululAzmList.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => openProphetDetail(u.id)}
                      className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                        isDay
                          ? 'bg-white border-[#E5E0D5] text-slate-800 hover:border-[#006747] hover:text-[#006747]'
                          : 'bg-[#06181d] border-teal-900/60 text-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {isBn ? u.nameBn.replace('হযরত ', '') : u.nameEn.replace('Prophet ', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`pt-3.5 border-t flex items-center justify-between gap-2 ${
                isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
              }`}
            >
              <span
                className={`text-[11px] font-bold tabular-nums ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? `সাব-পেজ ১ · পূর্ণাঙ্গ জীবনী গ্যালারি`
                  : `Sub-Page 1 · Complete Archive`}
              </span>
              <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => openShareModal(buildAll25IndexShareContent(), 'share')}
                  onDownload={() => openShareModal(buildAll25IndexShareContent(), 'download')}
                />
                <span
                  onClick={() => openSubPage('biographies')}
                  className={`text-xs sm:text-sm font-black flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                    isDay ? 'text-[#006747]' : 'text-emerald-300'
                  }`}
                >
                  <span>{isBn ? 'আর্কাইভ খুলুন' : 'Open Archive'}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Gateway 2: Interactive Prophets Family Tree (with Bespoke Manuscript Banner) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => openSubPage('tree')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSubPage('tree');
              }
            }}
            className={`group rounded-2xl border overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between ${
              isDay
                ? 'bg-[#FBF9F5] border-[#E6D5B8] hover:border-[#9A3412] hover:shadow-md'
                : 'bg-[#082026] border-amber-500/35 hover:border-amber-400 hover:bg-[#0c272f]'
            }`}
          >
            {/* Top Artwork Banner */}
            <div className="relative h-36 sm:h-40 overflow-hidden bg-[#06241B]">
              <img
                src={prophetsTreeImg}
                alt={
                  isBn
                    ? 'সকল নবী ও রাসূলের বংশলতিকা পাণ্ডুলিপি চিত্র'
                    : 'Illuminated manuscript tree of prophetic genealogy'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031612]/90 via-[#031612]/35 to-transparent" />
              <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                    {isBn
                      ? 'প্রদর্শনী ০২  ·  ইন্টারেক্টিভ বংশলতিকা'
                      : 'GALLERY 02  ·  INTERACTIVE LINEAGE'}
                  </div>
                  <h2 className="text-base sm:text-xl font-black tracking-tight">
                    {isBn
                      ? 'সকল নবী ও রাসূলের বংশলতিকা (ট্রি চার্ট)'
                      : 'Prophets & Messengers Family Tree'}
                  </h2>
                </div>
                <span
                  dir="rtl"
                  className="font-arabic text-base sm:text-lg font-bold text-amber-200 shrink-0"
                >
                  شَجَرَةُ الْأَنْبِيَاءِ
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDay ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {isBn
                  ? 'হযরত আদম (আ.) ও নূহ (আ.) থেকে ইবরাহীম (আ.), অতঃপর ইসমাঈলী-কুরাইশ ধারা (মুহাম্মাদ ﷺ) ও ইসহাক্ব-বনী ইসরাঈল ধারার (মূসা, দাঊদ, ঈসা আ.) সংযুক্ত ইন্টারেক্টিভ ট্রি চার্ট এবং অবশিষ্ট নবীগণের বংশপরিচয়।'
                  : 'Interactive genealogical chart tracing Adam and Nuh through Ibrahim into the Ishmaelite-Quraysh (Muhammad SAW) and Banu Israil prophetic branches.'}
              </p>

              <div
                className={`pt-3.5 border-t flex items-center justify-between gap-2 ${
                  isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                }`}
              >
                <span
                  className={`text-[11px] font-bold ${
                    isDay ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  {isBn
                    ? 'ইসমাঈলী · বনী ইসরাঈল · মানবজাতির শাখা'
                    : 'Ishmaelite · Banu Israil · Branches'}
                </span>
                <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <ShareDownloadButtons
                    variant="compact"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() => openShareModal(buildFamilyTreeOverviewShareContent(), 'share')}
                    onDownload={() => openShareModal(buildFamilyTreeOverviewShareContent(), 'download')}
                  />
                  <span
                    onClick={() => openSubPage('tree')}
                    className={`text-xs sm:text-sm font-black flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                      isDay ? 'text-[#9A3412]' : 'text-amber-300'
                    }`}
                  >
                    <span>{isBn ? 'ট্রি দেখুন' : 'Explore Tree'}</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Index Matrix 1: All 25 Quranic Prophets */}
        <section
          className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
            isDay
              ? 'bg-[#FBF9F5] border-[#E5E0D5]'
              : 'bg-[#082026] border-teal-900/60'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3
                className={`text-sm sm:text-base font-black ${
                  isDay ? 'text-[#006747]' : 'text-emerald-300'
                }`}
              >
                {isBn
                  ? 'কুরআনে বর্ণিত ২৫ জন নবী ও রাসূলের ক্রমিক সূচি'
                  : 'Chronological Directory of the 25 Quranic Prophets'}
              </h3>
              <p
                className={`text-[11px] ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? 'যেকোনো নামে ক্লিক করে সরাসরি পূর্ণাঙ্গ জীবনী ও দোয়া পাঠ করুন'
                  : 'Select any entry to open their complete archival profile'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openSubPage('biographies')}
              className={`text-xs font-extrabold flex items-center gap-0.5 cursor-pointer whitespace-nowrap shrink-0 ${
                isDay ? 'text-[#006747]' : 'text-emerald-300'
              }`}
            >
              <span>{isBn ? 'বিস্তারিত গ্রিড' : 'Full Gallery'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {PROPHETS_25_DATABASE.map((p) => {
              const isRead = readIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openProphetDetail(p.id)}
                  className={`group p-2.5 sm:p-3 rounded-xl border text-left transition cursor-pointer active:scale-[0.98] flex flex-col justify-between gap-1.5 ${
                    isRead
                      ? isDay
                        ? 'bg-[#006747] text-white border-[#006747]'
                        : 'bg-emerald-800/45 text-white border-emerald-400/60'
                      : isDay
                      ? 'bg-white border-[#E5E0D5] text-slate-900 hover:border-[#006747]'
                      : 'bg-[#06181d] border-teal-900/60 text-slate-100 hover:border-emerald-400/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 w-full">
                    <span
                      className={`text-[11px] font-black tabular-nums ${
                        isRead
                          ? 'text-amber-200'
                          : p.isUlulAzm
                          ? isDay
                            ? 'text-[#9A3412]'
                            : 'text-amber-300'
                          : isDay
                          ? 'text-[#006747]'
                          : 'text-emerald-300'
                      }`}
                    >
                      {padRank(p.rank, isBn)}
                    </span>
                    <span
                      dir="rtl"
                      className={`font-arabic text-xs font-bold truncate ${
                        isRead
                          ? 'text-emerald-100'
                          : isDay
                          ? 'text-slate-500'
                          : 'text-slate-400'
                      }`}
                    >
                      {p.nameAr.replace(' عليه السلام', '').replace(' صلى الله عليه وسلم', '')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-1 w-full">
                    <span className="text-xs sm:text-[13px] font-extrabold truncate">
                      {isBn
                        ? p.nameBn.replace('হযরত ', '').replace(' (আ.)', '').replace(' (সা.)', ' ﷺ')
                        : p.nameEn.replace('Prophet ', '')}
                    </span>
                    {isRead ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-amber-200" />
                    ) : p.isUlulAzm ? (
                      <Star
                        className={`w-3 h-3 shrink-0 ${
                          isDay ? 'text-[#9A3412]' : 'text-amber-300'
                        }`}
                      />
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Architectural Index Matrix 2: Remaining & Narrated Prophets */}
        <section
          className={`rounded-2xl border p-4 sm:p-6 space-y-4 ${
            isDay
              ? 'bg-[#FBF9F5] border-[#E5E0D5]'
              : 'bg-[#082026] border-teal-900/60'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3
                className={`text-sm sm:text-base font-black ${
                  isDay ? 'text-[#006747]' : 'text-emerald-300'
                }`}
              >
                {isBn
                  ? 'হাদীস, তাফসীর ও ইতিহাসে বর্ণিত অবশিষ্ট নবী ও ব্যক্তিত্ব'
                  : 'Remaining & Narrated Prophets in Hadith, Tafsir & History'}
              </h3>
              <p
                className={`text-[11px] ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? 'কুরআনের ২৫ জন ব্যতীত ছহীহ হাদীস ও তাফসীরে বর্ণিত নবীগণ — পূর্ণাঙ্গ ইতিহাস ও তাহক্বীক্ব পড়তে ক্লিক করুন'
                  : 'Prophets and notable figures documented in Hadith, Tafsir & History — click to read verified account'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => openShareModal(buildOtherProphetsListShareContent(), 'share')}
                onDownload={() => openShareModal(buildOtherProphetsListShareContent(), 'download')}
              />
              <button
                type="button"
                onClick={() => openSubPage('tree')}
                className={`text-xs font-extrabold flex items-center gap-0.5 cursor-pointer shrink-0 whitespace-nowrap ${
                  isDay ? 'text-[#006747]' : 'text-emerald-300'
                }`}
              >
                <span>{isBn ? 'ট্রি-তে দেখুন' : 'View in Tree'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {OTHER_PROPHETS_HISTORY_LIST.map((item) => {
              const isRead = otherReadIds.includes(item.id);
              const categoryText =
                item.category === 'hadith_quran'
                  ? isBn
                    ? 'হাদীস ও কুরআনের ইঙ্গিত'
                    : 'Hadith & Quran'
                  : item.category === 'tafsir_history'
                  ? isBn
                    ? 'তাফসীর ও ইতিহাস'
                    : 'Tafsir & History'
                  : item.category === 'universal_umam'
                  ? isBn
                    ? 'সকল জাতির নবী'
                    : 'Universal Nations'
                  : isBn
                  ? 'কুরআনে উল্লেখ · মতভেদ'
                  : 'Debated Status';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openOtherProphetDetail(item.id)}
                  className={`group p-3 rounded-xl border text-left transition cursor-pointer active:scale-[0.99] flex items-center justify-between gap-3 ${
                    isRead
                      ? isDay
                        ? 'bg-[#006747] text-white border-[#006747]'
                        : 'bg-emerald-800/45 text-white border-emerald-400/60'
                      : isDay
                      ? 'bg-white border-[#E5E0D5] text-slate-900 hover:border-[#006747]'
                      : 'bg-[#06181d] border-teal-900/60 text-slate-100 hover:border-emerald-400/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 tabular-nums ${
                        isRead
                          ? 'bg-white/15 text-amber-200'
                          : isDay
                          ? 'bg-[#F7F4EE] text-[#006747]'
                          : 'bg-[#0c262d] text-emerald-300'
                      }`}
                    >
                      {padRank(item.rank, isBn)}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-extrabold truncate">
                        {isBn ? item.shortNameBn : item.shortNameEn}
                      </div>
                      <div
                        className={`text-[11px] truncate ${
                          isRead
                            ? 'text-emerald-100/85'
                            : isDay
                            ? 'text-slate-500'
                            : 'text-slate-400'
                        }`}
                      >
                        {categoryText}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      dir="rtl"
                      className={`font-arabic text-xs font-bold hidden sm:inline ${
                        isRead
                          ? 'text-amber-200'
                          : isDay
                          ? 'text-[#006747]/80'
                          : 'text-emerald-300/80'
                      }`}
                    >
                      {item.nameAr}
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <ContentShareModal
          content={shareModalContent}
          isOpen={Boolean(shareModalContent)}
          onClose={() => setShareModalContent(null)}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          initialFocus={shareModalInitialAction}
        />
      </div>
    );
  }

  // =========================================================================
  // SUB-PAGE 1: BIOGRAPHIES CATALOG VIEW (ALL 25 QURANIC PROPHETS)
  // =========================================================================
  return (
    <div
      data-highlight-section="prophets_25"
      data-highlight-source={
        isBn ? '২৫ জন নবী ও রাসূলের জীবনী' : '25 Prophets & Messengers Biographies'
      }
      className="space-y-5 pb-12 animate-in fade-in duration-200"
    >
      {/* Museum Masthead Header with Continuous Progress Track */}
      <div
        className={`pb-3.5 border-b space-y-3 transition-colors ${
          isDay ? 'border-[#E5E0D5] text-slate-900' : 'border-teal-900/60 text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={closeSubPage}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                isDay
                  ? 'bg-[#FBF9F5] border-[#E5E0D5] text-slate-700 hover:border-[#006747] hover:text-[#006747]'
                  : 'bg-[#082026] border-teal-900/70 text-emerald-300 hover:border-emerald-400'
              }`}
              aria-label={isBn ? 'ফিরে যান' : 'Back'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <h1
                  className={`text-base sm:text-xl font-black tracking-tight leading-tight truncate ${
                    isDay ? 'text-[#006747]' : 'text-white'
                  }`}
                >
                  {isBn
                    ? '২৫ জন নবী ও রাসূলের জীবনী আর্কাইভ'
                    : isAr
                    ? 'قصص الأنبياء في القرآن'
                    : '25 Prophets Biographies Archive'}
                </h1>
                <span
                  dir="rtl"
                  className={`text-xs font-bold font-arabic hidden md:inline shrink-0 ${
                    isDay ? 'text-[#9A3412]/85' : 'text-amber-300/85'
                  }`}
                >
                  قَصَصُ الْأَنْبِيَاءِ
                </span>
              </div>
              <p
                className={`text-[11px] leading-tight mt-0.5 tabular-nums truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? `${toBnDigits(25)} জন নবী · পঠিত ${toBnDigits(readIds.length)}/${toBnDigits(25)} (${toBnDigits(progressPercent)}%)`
                  : `25 Prophets · Read ${readIds.length}/25 (${progressPercent}%)`}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setSubPage('tree');
              }}
              title={isBn ? 'বংশলতিকা' : 'Family Tree'}
              aria-label={isBn ? 'বংশলতিকা' : 'Family Tree'}
              className={`px-2.5 py-1.5 min-h-[36px] rounded-lg border text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition active:scale-95 cursor-pointer ${
                isDay
                  ? 'bg-[#FCF7ED] border-[#E6D5B8] text-[#9A3412] hover:border-[#9A3412]'
                  : 'bg-[#082026] border-amber-500/35 text-amber-300 hover:bg-[#0d2830]'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{isBn ? 'বংশলতিকা' : 'Family Tree'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setIsSearchOpen((prev) => {
                  if (prev && searchQuery) setSearchQuery('');
                  return !prev;
                });
              }}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                isSearchOpen || searchQuery
                  ? isDay
                    ? 'bg-[#006747] border-[#006747] text-white'
                    : 'bg-emerald-600 border-emerald-500 text-white'
                  : isDay
                  ? 'bg-[#FBF9F5] border-[#E5E0D5] text-slate-700 hover:border-[#006747] hover:text-[#006747]'
                  : 'bg-[#082026] border-teal-900/70 text-emerald-300 hover:border-emerald-400'
              }`}
              title={isBn ? 'খুঁজুন' : 'Search'}
              aria-label={isBn ? 'খুঁজুন' : 'Search'}
            >
              {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => openShareModal(buildAll25IndexShareContent(), 'share')}
              onDownload={() => openShareModal(buildAll25IndexShareContent(), 'download')}
            />
          </div>
        </div>

        {/* Continuous Thin Progress Line */}
        <div
          className={`w-full h-1.5 rounded-full overflow-hidden ${
            isDay ? 'bg-[#E5E0D5]' : 'bg-teal-950'
          }`}
        >
          <div
            className="h-full bg-gradient-to-r from-[#006747] via-emerald-500 to-amber-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Collapsible Scholarly Introduction Folio */}
      <div
        className={`rounded-2xl border overflow-hidden transition-colors ${
          isDay
            ? 'bg-[#FBF9F5] border-[#E5E0D5]'
            : 'bg-[#082026] border-teal-900/60'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (soundEnabled) soundHaptics.playTap();
            setShowIntroDrawer((prev) => !prev);
          }}
          className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition cursor-pointer ${
            isDay ? 'hover:bg-[#F3EFE6]' : 'hover:bg-teal-950/40'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <BookOpen
              className={`w-5 h-5 shrink-0 ${isDay ? 'text-[#006747]' : 'text-emerald-400'}`}
            />
            <div className="min-w-0">
              <div
                className={`text-sm font-black truncate ${
                  isDay ? 'text-slate-900' : 'text-white'
                }`}
              >
                {isBn ? PROPHETS_25_INTRO_OVERVIEW.titleBn : PROPHETS_25_INTRO_OVERVIEW.titleEn}
              </div>
              <div
                className={`text-[11px] font-medium truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn ? PROPHETS_25_INTRO_OVERVIEW.subtitleBn : PROPHETS_25_INTRO_OVERVIEW.subtitleEn}
              </div>
            </div>
          </div>
          {showIntroDrawer ? (
            <ChevronUp className="w-5 h-5 shrink-0 text-emerald-500" />
          ) : (
            <ChevronDown className="w-5 h-5 shrink-0 text-emerald-500" />
          )}
        </button>

        {showIntroDrawer && (
          <div
            className={`px-4 sm:px-6 pb-5 pt-3 border-t space-y-4 ${
              isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
            }`}
          >
            <div
              className={`rounded-xl p-4 space-y-1.5 ${
                isDay ? 'bg-[#F3F8F5] border border-[#C9DED5]' : 'bg-[#06181d] border border-teal-900/60'
              }`}
            >
              <p
                dir="rtl"
                className={`font-arabic text-base sm:text-lg font-bold text-right ${
                  isDay ? 'text-[#006747]' : 'text-amber-200'
                }`}
              >
                {PROPHETS_25_INTRO_OVERVIEW.verseAr}
              </p>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDay ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {isBn
                  ? PROPHETS_25_INTRO_OVERVIEW.verseTransBn
                  : PROPHETS_25_INTRO_OVERVIEW.verseTransEn}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PROPHETS_25_INTRO_FACTS.map((fact, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border space-y-1.5 ${
                    isDay
                      ? 'bg-white border-[#E5E0D5]'
                      : 'bg-[#06181d] border-teal-900/60'
                  }`}
                >
                  <div
                    className={`text-xs font-black ${
                      isDay ? 'text-[#006747]' : 'text-emerald-300'
                    }`}
                  >
                    {isBn ? fact.titleBn : fact.titleEn}
                  </div>
                  <div
                    className={`text-xs sm:text-sm font-extrabold ${
                      isDay ? 'text-[#9A3412]' : 'text-amber-300'
                    }`}
                  >
                    {isBn ? fact.valueBn : fact.valueEn}
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDay ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    {isBn ? fact.detailBn : fact.detailEn}
                  </p>
                  <div
                    className={`text-[11px] font-semibold pt-0.5 ${
                      isDay ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {isBn ? `সূত্র: ${fact.refBn}` : `Ref: ${fact.refEn}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expandable Search & Segmented Filter Tabs */}
      <div className="space-y-3">
        {(isSearchOpen || searchQuery.trim().length > 0) && (
          <div className="relative animate-in fade-in duration-150">
            <Search
              className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                isDay ? 'text-slate-400' : 'text-emerald-400/70'
              }`}
            />
            <input
              type="text"
              autoFocus={isSearchOpen}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isBn
                  ? 'নবীর নাম, লকব, অঞ্চল বা কিতাব খুঁজুন...'
                  : 'Search prophet by name, title, or scripture...'
              }
              className={`w-full min-h-[44px] pl-10 pr-10 rounded-xl border text-xs sm:text-sm font-medium outline-none transition ${
                isDay
                  ? 'bg-white border-[#D6CFC2] text-slate-900 placeholder:text-slate-400 focus:border-[#006747]'
                  : 'bg-[#082026] border-teal-900/70 text-white placeholder:text-slate-400 focus:border-emerald-400'
              }`}
            />
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setIsSearchOpen(false);
              }}
              aria-label="Close search"
              className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
                isDay ? 'text-slate-500 hover:bg-slate-100' : 'text-slate-400 hover:bg-teal-900/50'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div
          data-no-swipe="true"
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {PROPHETS_25_FILTERS.map((f) => {
            const active = activeFilter === f.key;
            const label = isBn ? f.labelBn : isAr ? f.labelAr : f.labelEn;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setActiveFilter(f.key);
                }}
                className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer active:scale-95 ${
                  active
                    ? isDay
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : 'bg-emerald-600 text-white border-emerald-500'
                    : isDay
                    ? 'bg-[#FBF9F5] border-[#E5E0D5] text-slate-700 hover:border-[#006747]'
                    : 'bg-[#082026] border-teal-900/60 text-slate-300 hover:border-emerald-500/50'
                }`}
              >
                {label}
                {f.key === 'bookmarked' && bookmarkedIds.length > 0
                  ? ` (${formatNum(bookmarkedIds.length, isBn)})`
                  : ''}
                {f.key === 'read' && readIds.length > 0
                  ? ` (${formatNum(readIds.length, isBn)})`
                  : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-1">
        <span
          className={`text-xs font-bold tabular-nums ${
            isDay ? 'text-slate-500' : 'text-slate-400'
          }`}
        >
          {isBn
            ? `মোট ${toBnDigits(filteredProphets.length)} জন নবী ও রাসূল প্রদর্শিত হচ্ছে`
            : `Showing ${filteredProphets.length} of 25 Prophets & Messengers`}
        </span>
        {(activeFilter !== 'all' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className={`text-xs font-bold cursor-pointer hover:underline ${
              isDay ? 'text-[#006747]' : 'text-emerald-400'
            }`}
          >
            {isBn ? 'ফিল্টার রিসেট' : 'Reset'}
          </button>
        )}
      </div>

      {/* 25 Prophets Exhibition Catalog Grid */}
      {filteredProphets.length === 0 ? (
        <div
          className={`p-10 rounded-2xl border text-center space-y-2.5 ${
            isDay
              ? 'bg-[#FBF9F5] border-[#E5E0D5] text-slate-600'
              : 'bg-[#082026] border-teal-900/60 text-slate-300'
          }`}
        >
          <p className="text-sm font-bold">
            {isBn ? 'এই ফিল্টারে কোনো নবী ও রাসূল পাওয়া যায়নি।' : 'No prophets match this filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className="min-h-[42px] px-4 rounded-xl bg-[#006747] text-white text-xs font-bold cursor-pointer"
          >
            {isBn ? 'সব ২৫ জন দেখুন' : 'Show All 25'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {filteredProphets.map((p) => {
            const isRead = readIds.includes(p.id);
            const isBookmarked = bookmarkedIds.includes(p.id);
            const metaLineParts: string[] = [
              isBn
                ? `কুরআনে ${toBnDigits(p.quranMentions)} বার`
                : `${p.quranMentions}x in Quran`,
            ];
            if (p.quranStats?.surahCount && p.quranStats?.ayahCount) {
              metaLineParts.push(
                isBn
                  ? `${toBnDigits(p.quranStats.surahCount)} সূরা · ${toBnDigits(
                      p.quranStats.ayahCount
                    )} আয়াত`
                  : `${p.quranStats.surahCount} Surahs · ${p.quranStats.ayahCount} ayahs`
              );
            }
            if (p.isUlulAzm) metaLineParts.push(isBn ? 'উলুল আযম' : 'Ulul Azm');
            if (p.scriptureBn) {
              metaLineParts.push(
                isBn
                  ? p.scriptureBn.split('(')[0].trim()
                  : (p.scriptureEn || '').split('(')[0].trim()
              );
            } else if (p.isArabProphet) {
              metaLineParts.push(isBn ? 'আরব নবী' : 'Arab Prophet');
            }

            return (
              <div
                key={p.id}
                onClick={() => openProphetDetail(p.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProphetDetail(p.id);
                  }
                }}
                className={`group rounded-2xl border p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                  isDay
                    ? 'bg-[#FBF9F5] border-[#E5E0D5] hover:border-[#006747] hover:shadow-md'
                    : 'bg-[#082026] border-teal-900/60 hover:border-emerald-400/60 hover:bg-[#0b272f]'
                }`}
              >
                <div className="space-y-2.5">
                  {/* Top Row: Sequential Rank + Name + Arabic */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0 tabular-nums transition-colors ${
                          isRead
                            ? 'bg-[#006747] text-white'
                            : p.isUlulAzm
                            ? isDay
                              ? 'bg-[#FCF7ED] text-[#9A3412] border border-[#E6D5B8]'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                            : isDay
                            ? 'bg-[#F0EFEA] text-[#006747]'
                            : 'bg-[#103038] text-emerald-300'
                        }`}
                      >
                        {padRank(p.rank, isBn)}
                      </div>

                      <div className="min-w-0">
                        <h2
                          className={`text-base font-black leading-snug transition-colors ${
                            isDay
                              ? 'text-slate-900 group-hover:text-[#006747]'
                              : 'text-white group-hover:text-emerald-300'
                          }`}
                        >
                          {isBn ? p.nameBn : p.nameEn}
                        </h2>
                        <p
                          className={`text-xs font-semibold line-clamp-1 mt-0.5 ${
                            isDay ? 'text-[#9A3412]' : 'text-amber-300/90'
                          }`}
                        >
                          {isBn ? p.titleBn : p.titleEn}
                        </p>
                      </div>
                    </div>

                    <div
                      dir="rtl"
                      className={`font-arabic text-base sm:text-lg font-bold shrink-0 ${
                        isDay ? 'text-[#006747]' : 'text-emerald-300/90'
                      }`}
                    >
                      {p.nameAr.replace(' عليه السلام', '')}
                    </div>
                  </div>

                  {/* Unboxed Typographic Metadata Strip */}
                  <div
                    className={`text-[11px] font-bold tabular-nums leading-relaxed ${
                      isDay ? 'text-slate-500' : 'text-emerald-300/75'
                    }`}
                  >
                    {metaLineParts.join('  ·  ')}
                  </div>

                  {/* Summary Preview */}
                  <p
                    className={`text-xs sm:text-[13px] leading-relaxed line-clamp-2 ${
                      isDay ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    {isBn ? p.summaryBn : p.summaryEn}
                  </p>
                </div>

                {/* Bottom Action Row */}
                <div
                  className={`pt-2.5 border-t flex items-center justify-between gap-2 ${
                    isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                  }`}
                >
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(p.id, e)}
                      aria-label={isBn ? 'বুকমার্ক' : 'Bookmark'}
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${
                        isBookmarked
                          ? 'text-amber-500 bg-amber-500/10'
                          : isDay
                          ? 'text-slate-400 hover:text-amber-600 hover:bg-slate-100'
                          : 'text-slate-400 hover:text-amber-400 hover:bg-teal-900/40'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => toggleRead(p.id, e)}
                      aria-label={isBn ? 'পঠিত' : 'Mark read'}
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition cursor-pointer ${
                        isRead
                          ? 'text-[#006747] dark:text-emerald-400 bg-emerald-500/10'
                          : isDay
                          ? 'text-slate-400 hover:text-[#006747] hover:bg-slate-100'
                          : 'text-slate-400 hover:text-emerald-400 hover:bg-teal-900/40'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>

                    <ShareDownloadButtons
                      themeMode={themeMode}
                      selectedLanguage={selectedLanguage}
                      variant="compact"
                      onShare={() => openShareModal(buildProphetShareContent(p), 'share')}
                      onDownload={() => openShareModal(buildProphetShareContent(p), 'download')}
                    />
                  </div>

                  <span
                    className={`text-xs font-extrabold flex items-center gap-0.5 whitespace-nowrap ${
                      isDay ? 'text-[#006747]' : 'text-emerald-400'
                    }`}
                  >
                    <span>{isBn ? 'বিস্তারিত পড়ুন' : 'Read Details'}</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quranic Note Footer */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 text-xs sm:text-sm leading-relaxed space-y-1.5 ${
          isDay
            ? 'bg-[#FBF9F5] border-[#E5E0D5] text-slate-600'
            : 'bg-[#082026] border-teal-900/60 text-slate-300'
        }`}
      >
        <div
          className={`font-black ${isDay ? 'text-[#006747]' : 'text-emerald-300'}`}
        >
          {isBn ? 'কুরআনের মৌলিক আকীদা ও প্রামাণিক সূত্র' : 'Core Quranic Principle & Attribution'}
        </div>
        <p>
          {isBn
            ? 'আল্লাহ তাআলা মানবজাতির হেদায়াতের জন্য ১,২৪,০০০ নবী ও ৩১৫ জন রাসূল প্রেরণ করেছেন, যাঁদের মধ্যে পবিত্র কুরআনে এই ২৫ জনের নাম সরাসরি উল্লেখ রয়েছে (সূরা নিসা ৪:১৬৪, সূরা গাফির ৪০:৭৮; সিলসিলা ছহীহাহ হা/২৬৬৮)। একজন মুমিনের জন্য সকল নবী-রাসূলের প্রতি বিনা পার্থক্যে ঈমান আনা ফরয (সূরা বাকারা ২:২৮৫)। সকল তথ্য প্রফেসর ড. মুহাম্মাদ আসাদুল্লাহ আল-গালিব রচিত “নবীদের কাহিনী” (১ম ও ২য় খণ্ড), তাফসীরে ইবনে কাছীর এবং ছহীহ হাদীস গ্রন্থের আলোকে সংকলিত।'
            : 'Allah sent 124,000 prophets and 315 messengers across human history, 25 of whom are explicitly named in the Holy Quran (4:164, 40:78; Silsilah Sahihah 2668). Believing in all prophets without distinction is an article of faith (2:285). Compiled from Quran, Sahih Hadith, Tafsir Ibn Kathir, and Nobider Kahini Vols. 1–2.'}
        </p>
      </div>

      <ContentShareModal
        content={shareModalContent}
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareModalInitialAction}
      />
    </div>
  );
};

