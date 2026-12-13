import { NavModule } from '../types';
import type { OtherSubSection } from '../components/OtherIslamicHubView';

export type AuthModalMode = 'signin' | 'signup';
export type QuranRouteTab = 'all' | 'topics' | 'dikkha' | 'popular' | 'meccan' | 'medinan' | 'atlas' | 'bookmarks';
export type DikkhaRouteTrack = 'tajweed' | 'ortho' | 'arabi';
export type DikkhaRouteMode = 'lessons' | 'tpi' | 'strokes' | 'surahs' | 'core';
export type AamalRouteTab = 'checklist' | 'calendar' | 'trends' | 'leaderboard';
export type NamajRouteTab = 'five_fard' | 'rules_steps' | 'nafl_prayers' | 'prayer_duas' | 'qaza_tracker';
export type HadithRouteTab = 'books' | 'topics' | 'saved' | 'recent';
export type DailySunnahRouteTab = 'chapters' | 'rhythm' | 'saved';
export type HajjRouteTab = 'home_journey_hub' | 'umrah_hub' | 'hajj_hub' | 'arabian_map' | 'essentials_hub' | 'sahaba_hajj_book';
export type AccountRouteSubModal = 'none' | 'verified_auth' | 'edit_profile' | 'feedback' | 'bookmarks' | 'downloads';

export interface ParsedAppRoute {
  module: NavModule;
  otherSub?: OtherSubSection;
  accountTab?: 'profile' | 'settings';
  accountSubModal?: AccountRouteSubModal;
  authMode?: AuthModalMode;
  isAdminRoute?: boolean;
  isDeepLink: boolean;
  hasExplicitQuranTab?: boolean;
  quranTab?: QuranRouteTab;
  quranSurah?: number;
  quranTafsirAyah?: number;
  quranTopicId?: string;
  dikkhaTrack?: DikkhaRouteTrack;
  dikkhaMode?: DikkhaRouteMode;
  dikkhaLessonId?: string;
  salatOverlay?: 'qibla' | 'settings';
  namajTab?: NamajRouteTab;
  namajPrayerId?: string;
  aamalTab?: AamalRouteTab;
  hadithTab?: HadithRouteTab;
  hadithBookId?: string;
  hadithChapterId?: string;
  hadithTopic?: string;
  duaMode?: 'topics' | 'chapters';
  duaTopicId?: string;
  duaChapter?: number;
  sunnahTab?: DailySunnahRouteTab;
  sunnahCategoryId?: string;
  seeratAge?: number;
  sahabaId?: string;
  warId?: string;
  hajjTab?: HajjRouteTab;
  prophetSubPage?: 'hub' | 'biographies' | 'tree';
  prophetId?: string;
  appOverlay?: 'zikr-add' | 'history-report';
}

export const OTHER_SUB_TO_SLUG: Record<OtherSubSection, string> = {
  hub: 'explore',
  my_account: 'account',
  saved: 'saved',
  daily_sunnah: 'daily-sunnah',
  nobi_24_hours: 'nobi-24-hours',
  seerat_un_nabi: 'seerat',
  hayatus_sahaba: 'sahaba',
  islamic_history_wars: 'islamic-wars',
  arabian_map: 'arabian-map',
  arober_gotro: 'arab-tribes',
  dua: 'dua',
  hadith: 'hadith',
  kitab: 'kitab',
  history_timeline: 'history-timeline',
  hajj_checklist: 'hajj',
  umrah_guide: 'hajj/umrah',
  hajj_route_map: 'hajj/map',
  hajj_essentials: 'hajj/duas',
  tablig: 'tablig',
  prophets_25: 'prophets',
  allah_names: 'allah-names',
  home_widgets: 'widgets',
};

const SLUG_TO_OTHER_SUB: Record<string, OtherSubSection> = {
  explore: 'hub',
  other: 'hub',
  hub: 'hub',
  account: 'my_account',
  profile: 'my_account',
  saved: 'saved',
  bookmarks: 'saved',
  'daily-sunnah': 'daily_sunnah',
  sunnah: 'daily_sunnah',
  'nobi-24-hours': 'nobi_24_hours',
  'nobi-24h': 'nobi_24_hours',
  seerat: 'seerat_un_nabi',
  'seerat-un-nabi': 'seerat_un_nabi',
  sahaba: 'hayatus_sahaba',
  'hayatus-sahaba': 'hayatus_sahaba',
  'islamic-wars': 'islamic_history_wars',
  wars: 'islamic_history_wars',
  'arabian-map': 'arabian_map',
  'arab-tribes': 'arober_gotro',
  'araber-gotro': 'arober_gotro',
  dua: 'dua',
  hadith: 'hadith',
  hadis: 'hadith',
  kitab: 'kitab',
  'history-timeline': 'history_timeline',
  history: 'history_timeline',
  hajj: 'hajj_checklist',
  umrah: 'umrah_guide',
  tablig: 'tablig',
  prophets: 'prophets_25',
  'prophets-25': 'prophets_25',
  'allah-names': 'allah_names',
  widgets: 'home_widgets',
};

const QURAN_TABS: QuranRouteTab[] = ['all', 'topics', 'dikkha', 'popular', 'meccan', 'medinan', 'atlas', 'bookmarks'];
const DIKKHA_MODES: DikkhaRouteMode[] = ['lessons', 'tpi', 'strokes', 'surahs', 'core'];
const AAMAL_TABS: AamalRouteTab[] = ['checklist', 'calendar', 'trends', 'leaderboard'];

export function normalizeSegments(pathname: string): string[] {
  return pathname
    .split('/')
    .map((s) => {
      try {
        return decodeURIComponent(s).trim();
      } catch {
        return s.trim();
      }
    })
    .filter(Boolean);
}

export function parseAppPath(pathname = '/', search = ''): ParsedAppRoute {
  const segs = normalizeSegments(pathname);
  const lower = segs.map((s) => s.toLowerCase());
  const params = new URLSearchParams(search || '');

  // Legacy query parameter support (?tab=quran&open_auth=1)
  if (params.get('open_auth') === '1') {
    return {
      module: 'other',
      otherSub: 'my_account',
      accountTab: 'profile',
      accountSubModal: 'verified_auth',
      authMode: 'signin',
      isDeepLink: true,
    };
  }

  const tabParam = (params.get('tab') || '').toLowerCase();
  if (segs.length === 0 && tabParam) {
    if (tabParam === 'widgets') return { module: 'other', otherSub: 'home_widgets', isDeepLink: true };
    if (tabParam === 'salat') return { module: 'salat_time', isDeepLink: true };
    if (tabParam === 'quran') return { module: 'quran', isDeepLink: true };
    if (tabParam === 'zikr') return { module: 'zikir_counter', isDeepLink: false };
    if (tabParam === 'aamal') return { module: 'aamal_tracker', isDeepLink: true };
    if (tabParam === 'hadith') return { module: 'other', otherSub: 'hadith', isDeepLink: true };
    if (tabParam === 'dua') return { module: 'other', otherSub: 'dua', isDeepLink: true };
    if (tabParam === 'seerat') return { module: 'other', otherSub: 'seerat_un_nabi', isDeepLink: true };
  }

  if (segs.length === 0) {
    return { module: 'zikir_counter', isDeepLink: false };
  }

  const root = lower[0];

  // Home / Zikr Counter + sub-modals
  if (root === 'zikr' || root === 'home') {
    if (lower[1] === 'report' || lower[1] === 'history') {
      return { module: 'zikir_counter', appOverlay: 'history-report', isDeepLink: true };
    }
    if (lower[1] === 'add') {
      return { module: 'zikir_counter', appOverlay: 'zikr-add', isDeepLink: true };
    }
    return { module: 'zikir_counter', isDeepLink: true };
  }

  // Admin panel
  if (root === 'admin') {
    return { module: 'zikir_counter', isAdminRoute: true, isDeepLink: true };
  }

  // Auth routes: /login, /signin, /signup, /register
  if (root === 'login' || root === 'signin' || root === 'auth') {
    return {
      module: 'other',
      otherSub: 'my_account',
      accountTab: 'profile',
      accountSubModal: 'verified_auth',
      authMode: lower[1] === 'signup' ? 'signup' : 'signin',
      isDeepLink: true,
    };
  }
  if (root === 'signup' || root === 'register') {
    return {
      module: 'other',
      otherSub: 'my_account',
      accountTab: 'profile',
      accountSubModal: 'verified_auth',
      authMode: 'signup',
      isDeepLink: true,
    };
  }

  // Settings shortcut: /settings -> /account/settings
  if (root === 'settings') {
    return {
      module: 'other',
      otherSub: 'my_account',
      accountTab: 'settings',
      isDeepLink: true,
    };
  }

  // Account routes: /account, /account/settings, /account/edit, /account/bookmarks, /account/downloads, /account/feedback, /account/login
  if (root === 'account' || root === 'profile') {
    const sub = lower[1] || '';
    if (sub === 'settings') {
      return { module: 'other', otherSub: 'my_account', accountTab: 'settings', isDeepLink: true };
    }
    if (sub === 'login' || sub === 'signin') {
      return {
        module: 'other',
        otherSub: 'my_account',
        accountTab: 'profile',
        accountSubModal: 'verified_auth',
        authMode: 'signin',
        isDeepLink: true,
      };
    }
    if (sub === 'signup' || sub === 'register') {
      return {
        module: 'other',
        otherSub: 'my_account',
        accountTab: 'profile',
        accountSubModal: 'verified_auth',
        authMode: 'signup',
        isDeepLink: true,
      };
    }
    if (sub === 'edit') {
      return { module: 'other', otherSub: 'my_account', accountTab: 'profile', accountSubModal: 'edit_profile', isDeepLink: true };
    }
    if (sub === 'bookmarks') {
      return { module: 'other', otherSub: 'my_account', accountTab: 'profile', accountSubModal: 'bookmarks', isDeepLink: true };
    }
    if (sub === 'downloads') {
      return { module: 'other', otherSub: 'my_account', accountTab: 'profile', accountSubModal: 'downloads', isDeepLink: true };
    }
    if (sub === 'feedback') {
      return { module: 'other', otherSub: 'my_account', accountTab: 'profile', accountSubModal: 'feedback', isDeepLink: true };
    }
    return { module: 'other', otherSub: 'my_account', accountTab: 'profile', isDeepLink: true };
  }

  // Al-Quran: /quran, /quran/surah/:num, /quran/surah/:num/tafsir/:ayah, /quran/topics/:id, /quran/shikkha/:track/:mode/lesson/:id
  if (root === 'quran') {
    const sub = lower[1];
    if (!sub) {
      return { module: 'quran', hasExplicitQuranTab: false, isDeepLink: true };
    }
    if (sub === 'surah' || sub === 'sura') {
      const sNum = parseInt(lower[2] || '', 10);
      const validSurah = !isNaN(sNum) && sNum >= 1 && sNum <= 114 ? sNum : undefined;
      const tafsirAyah =
        lower[3] === 'tafsir' && lower[4] ? parseInt(lower[4], 10) || 1 : undefined;
      return {
        module: 'quran',
        hasExplicitQuranTab: true,
        quranTab: 'all',
        quranSurah: validSurah,
        quranTafsirAyah: tafsirAyah,
        isDeepLink: true,
      };
    }
    if (sub === 'topics') {
      return {
        module: 'quran',
        hasExplicitQuranTab: true,
        quranTab: 'topics',
        quranTopicId: segs[2] || undefined,
        isDeepLink: true,
      };
    }
    if (sub === 'shikkha' || sub === 'dikkha' || sub === 'learn') {
      const trackSeg = lower[2];
      const dikkhaTrack: DikkhaRouteTrack =
        trackSeg === 'ortho' || trackSeg === 'arabi' ? trackSeg : 'tajweed';
      let dikkhaMode: DikkhaRouteMode | undefined;
      let dikkhaLessonId: string | undefined;
      if (lower[3] === 'lesson' && segs[4]) {
        dikkhaLessonId = segs[4];
      } else if (lower[3] && DIKKHA_MODES.includes(lower[3] as DikkhaRouteMode)) {
        dikkhaMode = lower[3] as DikkhaRouteMode;
      } else if (lower[2] === 'lesson' && segs[3]) {
        dikkhaLessonId = segs[3];
      }
      return {
        module: 'quran',
        hasExplicitQuranTab: true,
        quranTab: 'dikkha',
        dikkhaTrack,
        dikkhaMode,
        dikkhaLessonId,
        isDeepLink: true,
      };
    }
    if (QURAN_TABS.includes(sub as QuranRouteTab)) {
      return {
        module: 'quran',
        hasExplicitQuranTab: true,
        quranTab: sub as QuranRouteTab,
        isDeepLink: true,
      };
    }
    // Support numeric /quran/36 shorthand
    const directSurah = parseInt(sub, 10);
    if (!isNaN(directSurah) && directSurah >= 1 && directSurah <= 114) {
      return {
        module: 'quran',
        hasExplicitQuranTab: true,
        quranTab: 'all',
        quranSurah: directSurah,
        isDeepLink: true,
      };
    }
    return { module: 'quran', hasExplicitQuranTab: false, isDeepLink: true };
  }

  // Salat Time: /salat, /salat/qibla, /salat/settings
  if (root === 'salat' || root === 'salat-time' || root === 'salalt' || root === 'prayer-times') {
    const sub = lower[1];
    return {
      module: 'salat_time',
      salatOverlay: sub === 'qibla' ? 'qibla' : sub === 'settings' ? 'settings' : undefined,
      isDeepLink: true,
    };
  }

  // Namaj Guide: /namaj, /namaj/five-fard, /namaj/rules-steps, /namaj/duas, /namaj/nafl, /namaj/qaza
  if (root === 'namaj' || root === 'namaz') {
    const sub = lower[1];
    let mappedTab: NamajRouteTab = 'five_fard';
    if (sub === 'rules-steps' || sub === 'rules_steps' || sub === 'steps' || sub === 'rules') {
      mappedTab = 'rules_steps';
    } else if (sub === 'nafl' || sub === 'nafl-prayers' || sub === 'nafl_prayers' || sub === 'sunnah') {
      mappedTab = 'nafl_prayers';
    } else if (sub === 'duas' || sub === 'prayer-duas' || sub === 'prayer_duas' || sub === 'dua') {
      mappedTab = 'prayer_duas';
    } else if (sub === 'qaza' || sub === 'qaza-tracker' || sub === 'qaza_tracker') {
      mappedTab = 'qaza_tracker';
    }
    return {
      module: 'namaj',
      namajTab: mappedTab,
      namajPrayerId: segs[2] || undefined,
      isDeepLink: true,
    };
  }

  // Aamal Tracker: /aamal, /aamal/checklist, /aamal/calendar, /aamal/trends, /aamal/leaderboard
  if (root === 'aamal' || root === 'aamal-tracker' || root === 'amal' || root === 'allaml' || root === 'aaml') {
    const sub = lower[1];
    const aamalTab: AamalRouteTab = AAMAL_TABS.includes(sub as AamalRouteTab)
      ? (sub as AamalRouteTab)
      : 'checklist';
    return {
      module: 'aamal_tracker',
      aamalTab,
      isDeepLink: true,
    };
  }

  // Other Islamic Hub + Sub-pages
  const matchedSub = SLUG_TO_OTHER_SUB[root];
  if (matchedSub) {
    // /hadith, /hadith/topics, /hadith/recent, /hadith/saved, /hadith/book/:id, /hadith/book/:id/chapter/:chapterId
    if (matchedSub === 'hadith') {
      const s1 = lower[1];
      if (s1 === 'book' || s1 === 'books') {
        const bookId = segs[2] || undefined;
        const chapterId = (lower[3] === 'chapter' || lower[3] === 'chapters') && segs[4] ? segs[4] : undefined;
        return {
          module: 'other',
          otherSub: 'hadith',
          hadithTab: 'books',
          hadithBookId: bookId,
          hadithChapterId: chapterId,
          isDeepLink: true,
        };
      }
      if (s1 === 'topics') {
        return {
          module: 'other',
          otherSub: 'hadith',
          hadithTab: 'topics',
          hadithTopic: segs[2] || 'all',
          isDeepLink: true,
        };
      }
      if (s1 === 'recent' || s1 === 'saved') {
        return {
          module: 'other',
          otherSub: 'hadith',
          hadithTab: s1,
          isDeepLink: true,
        };
      }
      return { module: 'other', otherSub: 'hadith', hadithTab: 'books', isDeepLink: true };
    }

    // /dua, /dua/topics/:id, /dua/chapters/:num
    if (matchedSub === 'dua') {
      const s1 = lower[1];
      if (s1 === 'chapters' || s1 === 'chapter') {
        const ch = segs[2] ? parseInt(segs[2], 10) : NaN;
        return {
          module: 'other',
          otherSub: 'dua',
          duaMode: 'chapters',
          duaChapter: !isNaN(ch) ? ch : undefined,
          isDeepLink: true,
        };
      }
      return {
        module: 'other',
        otherSub: 'dua',
        duaMode: 'topics',
        duaTopicId: s1 === 'topics' ? segs[2] || undefined : segs[1] || undefined,
        isDeepLink: true,
      };
    }

    // /daily-sunnah, /daily-sunnah/chapters/:catId, /daily-sunnah/rhythm, /daily-sunnah/saved
    if (matchedSub === 'daily_sunnah') {
      const s1 = lower[1];
      if (s1 === 'rhythm' || s1 === 'saved') {
        return { module: 'other', otherSub: 'daily_sunnah', sunnahTab: s1, isDeepLink: true };
      }
      return {
        module: 'other',
        otherSub: 'daily_sunnah',
        sunnahTab: 'chapters',
        sunnahCategoryId: s1 === 'chapters' ? segs[2] || undefined : segs[1] || undefined,
        isDeepLink: true,
      };
    }

    // /seerat/age/:age
    if (matchedSub === 'seerat_un_nabi') {
      const ageStr = lower[1] === 'age' ? segs[2] : segs[1];
      const ageNum = ageStr ? parseInt(ageStr, 10) : NaN;
      return {
        module: 'other',
        otherSub: 'seerat_un_nabi',
        seeratAge: !isNaN(ageNum) && ageNum >= 1 && ageNum <= 63 ? ageNum : undefined,
        isDeepLink: true,
      };
    }

    // /sahaba/:id
    if (matchedSub === 'hayatus_sahaba') {
      return {
        module: 'other',
        otherSub: 'hayatus_sahaba',
        sahabaId: segs[1] || undefined,
        isDeepLink: true,
      };
    }

    // /islamic-wars/:warId
    if (matchedSub === 'islamic_history_wars') {
      return {
        module: 'other',
        otherSub: 'islamic_history_wars',
        warId: segs[1] || undefined,
        isDeepLink: true,
      };
    }

    // /hajj, /hajj/umrah, /hajj/hajj-guide, /hajj/map, /hajj/duas, /hajj/sahaba
    if (matchedSub === 'hajj_checklist' || matchedSub === 'umrah_guide') {
      const s1 = lower[1];
      const hajjTab: HajjRouteTab =
        matchedSub === 'umrah_guide' || s1 === 'umrah'
          ? 'umrah_hub'
          : s1 === 'hajj-guide' || s1 === 'checklist' || s1 === 'guide'
          ? 'hajj_hub'
          : s1 === 'map'
          ? 'arabian_map'
          : s1 === 'duas' || s1 === 'essentials'
          ? 'essentials_hub'
          : s1 === 'sahaba'
          ? 'sahaba_hajj_book'
          : 'home_journey_hub';
      return {
        module: 'other',
        otherSub: 'hajj_checklist',
        hajjTab,
        isDeepLink: true,
      };
    }

    // /prophets, /prophets/family-tree, /prophets/list, /prophets/:id
    if (matchedSub === 'prophets_25') {
      const s1 = lower[1];
      if (s1 === 'family-tree' || s1 === 'tree') {
        return { module: 'other', otherSub: 'prophets_25', prophetSubPage: 'tree', isDeepLink: true };
      }
      if (s1 === 'list' || s1 === 'biographies') {
        return {
          module: 'other',
          otherSub: 'prophets_25',
          prophetSubPage: 'biographies',
          prophetId: segs[2] || undefined,
          isDeepLink: true,
        };
      }
      return {
        module: 'other',
        otherSub: 'prophets_25',
        prophetSubPage: segs[1] ? 'biographies' : 'hub',
        prophetId: segs[1] || undefined,
        isDeepLink: true,
      };
    }

    return {
      module: 'other',
      otherSub: matchedSub,
      isDeepLink: true,
    };
  }

  return { module: 'zikir_counter', isDeepLink: false };
}

export function getCurrentAppRoute(): ParsedAppRoute {
  if (typeof window === 'undefined') {
    return { module: 'zikir_counter', isDeepLink: false };
  }
  return parseAppPath(window.location.pathname, window.location.search);
}

export function buildQuranPath(opts: {
  tab?: QuranRouteTab;
  surahNumber?: number | null;
  tafsirAyah?: number | null;
  topicId?: string | null;
  dikkhaTrack?: DikkhaRouteTrack;
  dikkhaMode?: DikkhaRouteMode;
  dikkhaLessonId?: string | null;
}): string {
  if (opts.surahNumber) {
    if (opts.tafsirAyah) {
      return `/quran/surah/${opts.surahNumber}/tafsir/${opts.tafsirAyah}`;
    }
    return `/quran/surah/${opts.surahNumber}`;
  }
  if (opts.tab === 'topics') {
    return opts.topicId ? `/quran/topics/${encodeURIComponent(opts.topicId)}` : '/quran/topics';
  }
  if (opts.tab === 'dikkha') {
    const track = opts.dikkhaTrack || 'tajweed';
    if (track === 'tajweed') {
      if (opts.dikkhaLessonId) {
        return `/quran/shikkha/tajweed/lesson/${encodeURIComponent(opts.dikkhaLessonId)}`;
      }
      if (opts.dikkhaMode && opts.dikkhaMode !== 'lessons') {
        return `/quran/shikkha/tajweed/${opts.dikkhaMode}`;
      }
      return '/quran/shikkha/tajweed';
    }
    return `/quran/shikkha/${track}`;
  }
  if (opts.tab && opts.tab !== 'all') {
    return `/quran/${opts.tab}`;
  }
  return '/quran';
}

export function buildHadithPath(opts: {
  tab?: HadithRouteTab;
  bookId?: string | null;
  chapterId?: string | null;
  topic?: string | null;
}): string {
  if (opts.bookId) {
    if (opts.chapterId) {
      return `/hadith/book/${encodeURIComponent(opts.bookId)}/chapter/${encodeURIComponent(opts.chapterId)}`;
    }
    return `/hadith/book/${encodeURIComponent(opts.bookId)}`;
  }
  if (opts.tab === 'topics') {
    return opts.topic && opts.topic !== 'all'
      ? `/hadith/topics/${encodeURIComponent(opts.topic)}`
      : '/hadith/topics';
  }
  if (opts.tab === 'recent') return '/hadith/recent';
  if (opts.tab === 'saved') return '/hadith/saved';
  return '/hadith';
}

export function buildAccountPath(opts: {
  tab?: 'profile' | 'settings';
  subModal?: AccountRouteSubModal;
  authMode?: AuthModalMode;
}): string {
  if (opts.subModal === 'verified_auth') {
    return opts.authMode === 'signup' ? '/signup' : '/login';
  }
  if (opts.subModal === 'edit_profile') return '/account/edit';
  if (opts.subModal === 'bookmarks') return '/account/bookmarks';
  if (opts.subModal === 'downloads') return '/account/downloads';
  if (opts.subModal === 'feedback') return '/account/feedback';
  if (opts.tab === 'settings') return '/account/settings';
  return '/account';
}

export function deriveUrlFromHistoryState(state: Record<string, any> | null | undefined): string {
  if (!state || typeof state !== 'object') return '/';
  const mod = state.appModule as NavModule | undefined;

  if (!mod || mod === 'zikir_counter') {
    return '/';
  }
  if (mod === 'quran') {
    if (typeof state.quranSurah === 'number') {
      return `/quran/surah/${state.quranSurah}`;
    }
    return '/quran';
  }
  if (mod === 'salat_time') return '/salat';
  if (mod === 'namaj') return '/namaj';
  if (mod === 'aamal_tracker') return '/aamal';

  if (mod === 'other') {
    const sub = (state.appSub || 'hub') as OtherSubSection;
    if (sub === 'my_account') {
      return buildAccountPath({
        tab: state.accountTab === 'settings' ? 'settings' : 'profile',
        subModal: state.authMode ? 'verified_auth' : undefined,
        authMode: state.authMode,
      });
    }
    if (sub === 'seerat_un_nabi' && typeof state.seeratAge === 'number') {
      return `/seerat/age/${state.seeratAge}`;
    }
    if (sub === 'hayatus_sahaba' && state.sahabaId) {
      return `/sahaba/${encodeURIComponent(String(state.sahabaId))}`;
    }
    if (sub === 'islamic_history_wars' && state.warId) {
      return `/islamic-wars/${encodeURIComponent(String(state.warId))}`;
    }
    const slug = OTHER_SUB_TO_SLUG[sub] || 'explore';
    return `/${slug}`;
  }

  // Standalone modules rendered inside OtherIslamicHubView
  if (mod in OTHER_SUB_TO_SLUG) {
    return `/${OTHER_SUB_TO_SLUG[mod as OtherSubSection]}`;
  }
  if (mod === 'araber_gotro') return '/arab-tribes';
  return '/';
}

export function deriveTitleFromUrl(urlPath: string): string {
  const parsed = parseAppPath(urlPath.split('?')[0], urlPath.includes('?') ? urlPath.slice(urlPath.indexOf('?')) : '');
  const brand = 'Zikr+';

  if (parsed.isAdminRoute) return `Admin · ${brand}`;
  if (parsed.accountSubModal === 'verified_auth') {
    return parsed.authMode === 'signup' ? `Sign Up · ${brand}` : `Login · ${brand}`;
  }

  switch (parsed.module) {
    case 'zikir_counter':
      if (parsed.appOverlay === 'history-report') return `Report & History · ${brand}`;
      return `${brand} - Digital Zikr PWA`;
    case 'quran':
      if (parsed.quranSurah) {
        return parsed.quranTafsirAyah
          ? `Tafsir Surah ${parsed.quranSurah}:${parsed.quranTafsirAyah} · ${brand}`
          : `Surah ${parsed.quranSurah} · Al-Quran · ${brand}`;
      }
      if (parsed.quranTab === 'dikkha') return `Quran Shikkha · Al-Quran · ${brand}`;
      if (parsed.quranTab === 'topics') return `Quran Topics · Al-Quran · ${brand}`;
      return `Al-Quran · ${brand}`;
    case 'salat_time':
      if (parsed.salatOverlay === 'qibla') return `Qibla Compass · Salat Time · ${brand}`;
      if (parsed.salatOverlay === 'settings') return `Salat Settings · Salat Time · ${brand}`;
      return `Salat Time · ${brand}`;
    case 'namaj':
      return `Namaj Guide · ${brand}`;
    case 'aamal_tracker':
      if (parsed.aamalTab && parsed.aamalTab !== 'checklist') {
        const cap = parsed.aamalTab.charAt(0).toUpperCase() + parsed.aamalTab.slice(1);
        return `${cap} · Aamal Tracker · ${brand}`;
      }
      return `Aamal Tracker · ${brand}`;
    case 'other': {
      switch (parsed.otherSub) {
        case 'my_account':
          return parsed.accountTab === 'settings' ? `Settings · Account · ${brand}` : `My Account · ${brand}`;
        case 'hadith':
          if (parsed.hadithBookId && parsed.hadithChapterId) {
            return `Chapter ${parsed.hadithChapterId} · ${parsed.hadithBookId} · Hadith · ${brand}`;
          }
          if (parsed.hadithBookId) return `${parsed.hadithBookId} · Hadith · ${brand}`;
          return `Hadith Library · ${brand}`;
        case 'dua':
          return `Dua Library · ${brand}`;
        case 'daily_sunnah':
          return `Daily Sunnah · ${brand}`;
        case 'seerat_un_nabi':
          return parsed.seeratAge ? `Year ${parsed.seeratAge} · Seerat-un-Nabi · ${brand}` : `Seerat-un-Nabi · ${brand}`;
        case 'hayatus_sahaba':
          return `Hayatus Sahaba · ${brand}`;
        case 'nobi_24_hours':
          return `Prophet's 24 Hours · ${brand}`;
        case 'prophets_25':
          return `25 Prophets · ${brand}`;
        case 'history_timeline':
          return `Islamic History Map · ${brand}`;
        case 'islamic_history_wars':
          return `Islamic History Wars · ${brand}`;
        case 'arober_gotro':
          return `Arab Tribes & Personalities · ${brand}`;
        case 'allah_names':
          return `99 Names of Allah · ${brand}`;
        case 'tablig':
          return `Daily Tablig · ${brand}`;
        case 'hajj_checklist':
          return `Hajj & Umrah Guide · ${brand}`;
        case 'kitab':
          return `Kitab Library · ${brand}`;
        case 'saved':
          return `Saved Library · ${brand}`;
        case 'home_widgets':
          return `Widgets Studio · ${brand}`;
        case 'arabian_map':
          return `Arabian Illustrated Map · ${brand}`;
        default:
          return `Explore Islamic Library · ${brand}`;
      }
    }
    default:
      return `${brand} - Digital Zikr PWA`;
  }
}
