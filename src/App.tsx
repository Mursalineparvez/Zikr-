/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ZikrItem, HistorySession, AppSettings, DuaItem, NavModule, ThemeMode, ZikrLanguage, UserProfile, ZikrRefreshMode } from './types';
import { DEFAULT_ZIKRS, SUPPORTED_LANGUAGES, getTargetForZikrMode } from './utils/constants';
import { getLightThemePalette } from './utils/appThemes';
import { soundHaptics, setPreferredVoiceGender } from './utils/audioHaptics';
import { NAV_TRANSLATIONS } from './utils/navTranslations';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ZikirCounterView } from './components/ZikirCounterView';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { OtherSubSection } from './components/OtherIslamicHubView';
import { prefetchView, warmupViewsIdle, lazyWithAutoRetry } from './utils/viewPreloader';
import { getSavedHighlights, mergeSavedHighlights } from './utils/savedItems';
import { pushAppHistoryState, useBackLayer } from './utils/backNavigation';
import { getCurrentAppRoute, deriveTitleFromUrl, buildAccountPath, AuthModalMode } from './utils/appRouter';

const ONBOARDING_STORAGE_KEY = 'zikr_onboarding_v1_completed';
const TOUR_STORAGE_KEY = 'zikr_tour_v1_completed';

// Code-split heavy non-initial views and modals with automatic retry & offline recovery
const FirstTimeOnboarding = lazyWithAutoRetry(() => import('./components/FirstTimeOnboarding').then((m) => ({ default: m.FirstTimeOnboarding })), 'FirstTimeOnboarding', { silentOffline: true });
const GuidedAppTour = lazyWithAutoRetry(() => import('./components/FirstTimeOnboarding').then((m) => ({ default: m.GuidedAppTour })), 'GuidedAppTour', { silentOffline: true });
const QuickScrollNavigator = lazyWithAutoRetry(() => import('./components/QuickScrollNavigator').then((m) => ({ default: m.QuickScrollNavigator })), 'QuickScrollNavigator', { silentOffline: true });
const UniversalSelectionHighlighter = lazyWithAutoRetry(() => import('./components/UniversalSelectionHighlighter').then((m) => ({ default: m.UniversalSelectionHighlighter })), 'UniversalSelectionHighlighter', { silentOffline: true });
const QuranView = lazyWithAutoRetry(() => import('./components/QuranView').then((m) => ({ default: m.QuranView })), 'QuranView');
const SalatTimeView = lazyWithAutoRetry(() => import('./components/SalatTimeView').then((m) => ({ default: m.SalatTimeView })), 'SalatTimeView');
const NamajView = lazyWithAutoRetry(() => import('./components/NamajView').then((m) => ({ default: m.NamajView })), 'NamajView');
const AamalTrackerView = lazyWithAutoRetry(() => import('./components/AamalTrackerView').then((m) => ({ default: m.AamalTrackerView })), 'AamalTrackerView');
const OtherIslamicHubView = lazyWithAutoRetry(() => import('./components/OtherIslamicHubView').then((m) => ({ default: m.OtherIslamicHubView })), 'OtherIslamicHubView');
const ZikrModal = lazyWithAutoRetry(() => import('./components/ZikrModal').then((m) => ({ default: m.ZikrModal })), 'ZikrModal');
const StandaloneExportModal = lazyWithAutoRetry(() => import('./components/StandaloneExportModal').then((m) => ({ default: m.StandaloneExportModal })), 'StandaloneExportModal');
const HistoryReportModal = lazyWithAutoRetry(() => import('./components/HistoryReportModal').then((m) => ({ default: m.HistoryReportModal })), 'HistoryReportModal');
const ProfileModal = lazyWithAutoRetry(() => import('./components/ProfileModal').then((m) => ({ default: m.ProfileModal })), 'ProfileModal');
const AdminPanelModal = lazyWithAutoRetry(() => import('./components/AdminPanelModal').then((m) => ({ default: m.AdminPanelModal })), 'AdminPanelModal');
const ConfirmModal = lazyWithAutoRetry(() => import('./components/ConfirmModal').then((m) => ({ default: m.ConfirmModal })), 'ConfirmModal');
const AppAssistantModal = lazyWithAutoRetry(() => import('./components/AppAssistantModal').then((m) => ({ default: m.AppAssistantModal })), 'AppAssistantModal');

const AppViewLoadingFallback: React.FC<{ isDay: boolean; isBn?: boolean }> = ({ isDay, isBn = false }) => (
  <div className="flex flex-col items-center justify-center min-h-[350px] py-20 space-y-3">
    <div className={`w-9 h-9 border-3 rounded-full animate-spin ${
      isDay ? 'border-teal-600/30 border-t-teal-600' : 'border-emerald-500/30 border-t-emerald-400'
    }`} />
    <span className={`text-xs font-bold animate-pulse ${
      isDay ? 'text-teal-800' : 'text-emerald-400'
    }`}>
      {isBn ? 'লোড হচ্ছে...' : 'Loading...'}
    </span>
  </div>
);
import { findSavedAccount, saveAccountToRegistry } from './utils/accountRegistry';
import {
  createInitialDayLog,
  recordZikrIncrementInAamal,
  syncTodayAamalWithLiveZikrs,
  getAllAamalLogs,
  clearAllAamalLogs,
  replaceAllAamalLogs,
  getTodayDateKey,
  getTodayDhikrTotal,
  resetTodayDhikrTotal,
  getAamalLogForDate,
  mergeAamalDayLogs,
} from './utils/aamalTrackerData';
import {
  saveUserDataToCloud,
  loadUserDataFromCloud,
  subscribeToUserDataInCloud,
  updateDeviceTelemetry,
  checkGoogleRedirectResult,
  listenToAuthChanges,
  signOutFirebaseUser,
  saveLibraryHighlightsToCloud,
  loadLibraryHighlightsFromCloud,
  testFirestoreConnection,
  mergeCloudZikrStates,
} from './services/firebaseLazy';
import {
  restoreServerSession,
  loginWithGoogleTokenSession,
  logoutServerSession,
  saveServerUserData,
  saveServerProfile,
} from './services/authClient';
import type { CloudZikrState } from './services/firebase';
import { BookmarkCheck, Sparkles, Plus, Bot, MessageCircle } from 'lucide-react';
import { getDetectedDeviceInfo, getDeviceId } from './utils/deviceInfo';
import { getCurrentPrayerSegmentDetails, PrayerSegmentDetails } from './utils/prayerTimes';

export default function App() {
  const initialRoute = useMemo(() => getCurrentAppRoute(), []);


  // Refresh Mode state ('fard' | 'maghrib' | 'manual')
  const [refreshMode, setRefreshMode] = useState<ZikrRefreshMode>(() => {
    try {
      const saved = localStorage.getItem('zikrmate_refresh_mode');
      if (saved === 'fard' || saved === 'maghrib' || saved === 'manual') {
        return saved as ZikrRefreshMode;
      }
    } catch {}
    return 'fard';
  });

  // Track current prayer segment details in reactive state
  const [currentPrayerSegment, setCurrentPrayerSegment] = useState<PrayerSegmentDetails>(() => {
    return getCurrentPrayerSegmentDetails();
  });

  // 1. LocalStorage state persistence for Zikr Items
  const [zikrs, setZikrs] = useState<ZikrItem[]>(() => {
    const currentSegment = getCurrentPrayerSegmentDetails();
    const lastActiveSegment = localStorage.getItem('zikrmate_last_active_fard_segment');
    const lastActiveDate = localStorage.getItem('zikrmate_last_active_date_key');
    const lastMaghribDay = localStorage.getItem('zikrmate_last_maghrib_day');

    const activeRefreshMode = (() => {
      try {
        const savedMode = localStorage.getItem('zikrmate_refresh_mode');
        if (savedMode === 'fard' || savedMode === 'maghrib' || savedMode === 'manual') {
          return savedMode as ZikrRefreshMode;
        }
      } catch {}
      return 'fard';
    })();

    let isSavedSignedIn = false;
    try {
      const p = localStorage.getItem('zikrmate_user_profile');
      if (p) isSavedSignedIn = Boolean(JSON.parse(p)?.isSignedIn);
    } catch {}

    const guestZeroInit = localStorage.getItem('zikrmate_guest_zero_initialized_v3') === 'true';

    // If unauthenticated guest visitor, start strictly at count 0 for every zikr:
    if (!isSavedSignedIn && !guestZeroInit) {
      localStorage.setItem('zikrmate_guest_zero_initialized_v3', 'true');
      localStorage.removeItem('noor_zikr_items');
      localStorage.removeItem('noor_zikr_history');
      localStorage.setItem('zikrmate_lifetime_total_count', '0');
      clearAllAamalLogs();
      resetTodayDhikrTotal(getTodayDateKey());
      return DEFAULT_ZIKRS.map((item, idx) => ({
        ...item,
        count: 0,
        target: getTargetForZikrMode(item, activeRefreshMode, idx),
      }));
    }

    try {
      const saved = localStorage.getItem('noor_zikr_items');
      let parsed: any[] | null = null;
      if (saved) {
        try {
          const json = JSON.parse(saved);
          if (Array.isArray(json) && json.length > 0) {
            parsed = json;
          }
        } catch {}
      }

      if (parsed && Array.isArray(parsed) && parsed.length > 0) {
        // Check if saved counts are from a previous prayer window or previous day
        const maxUpdatedAt = Math.max(0, ...parsed.map((p: any) => p.updatedAt || 0));
        const isFardExpired = activeRefreshMode === 'fard' && (
          (lastActiveSegment && lastActiveSegment !== currentSegment.segmentKey) ||
          (maxUpdatedAt > 0 && maxUpdatedAt < currentSegment.segmentStart.getTime())
        );
        const isMaghribExpired = activeRefreshMode === 'maghrib' && (
          (lastMaghribDay && lastMaghribDay !== currentSegment.islamicDayKey)
        );
        const isDayExpired = Boolean(lastActiveDate && lastActiveDate !== currentSegment.calendarDateKey);
        
        const shouldZeroLiveCounters =
          activeRefreshMode === 'fard'
            ? isFardExpired
            : activeRefreshMode === 'maghrib'
            ? isMaghribExpired
            : false;

        if (isFardExpired || activeRefreshMode === 'fard') {
          localStorage.setItem('zikrmate_last_active_fard_segment', currentSegment.segmentKey);
        }
        if (isMaghribExpired || activeRefreshMode === 'maghrib') {
          localStorage.setItem('zikrmate_last_maghrib_day', currentSegment.islamicDayKey);
        }
        if (isDayExpired) {
          localStorage.setItem('zikrmate_last_active_date_key', currentSegment.calendarDateKey);
          resetTodayDhikrTotal(currentSegment.calendarDateKey);
        }

        if (shouldZeroLiveCounters) {
          try {
            localStorage.removeItem('zikrmate_active_zikrs_backup');
          } catch {}
        }

        const parsedMap = new Map<string, any>(parsed.map((item: any) => [item.id, item]));
        const nameMap = new Map<string, any>(
          parsed.map((item: any) => [
            (item.name || item.pronunciationBn || '').toLowerCase().replace(/[^a-z0-9]/g, ''),
            item,
          ])
        );

        // Populate all Common Zikrs, restoring counts and syncing target to current refresh mode
        const mergedList: ZikrItem[] = DEFAULT_ZIKRS.map((defaultItem, defaultIdx) => {
          const normalizedName = defaultItem.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const existing = parsedMap.get(defaultItem.id) || nameMap.get(normalizedName);
          const targetForMode = getTargetForZikrMode(defaultItem, activeRefreshMode, defaultIdx);
          if (existing) {
            const rawCount = typeof existing.count === 'number' ? Math.max(0, existing.count) : 0;
            return {
              ...defaultItem,
              count: shouldZeroLiveCounters ? 0 : rawCount,
              updatedAt: existing.updatedAt || defaultItem.updatedAt,
              target: targetForMode,
            };
          }
          return {
            ...defaultItem,
            target: targetForMode,
          };
        });

        // Also preserve any custom items the user may have added
        const defaultIds = new Set(DEFAULT_ZIKRS.map((d) => d.id));
        const customItems = parsed.filter(
          (item: any) =>
            item.id &&
            !defaultIds.has(item.id) &&
            !nameMap.has((item.name || '').toLowerCase().replace(/[^a-z0-9]/g, ''))
        ).map((c: any) => ({
          ...c,
          count: shouldZeroLiveCounters ? 0 : (typeof c.count === 'number' ? Math.max(0, c.count) : 0),
        }));

        const finalList = [...mergedList, ...customItems];
        try {
          localStorage.setItem('noor_zikr_items', JSON.stringify(finalList));
        } catch {}
        return finalList;
      }
    } catch {
      // Fallback
    }

    localStorage.setItem('zikrmate_last_active_fard_segment', currentSegment.segmentKey);
    localStorage.setItem('zikrmate_last_maghrib_day', currentSegment.islamicDayKey);
    localStorage.setItem('zikrmate_last_active_date_key', currentSegment.calendarDateKey);

    return DEFAULT_ZIKRS.map((item, idx) => ({
      ...item,
      target: getTargetForZikrMode(item, activeRefreshMode, idx),
    }));
  });

  // History session archives
  const [historySessions, setHistorySessions] = useState<HistorySession[]>(() => {
    try {
      const saved = localStorage.getItem('noor_zikr_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [];
  });

  // App settings state (Defaulting to 'night' - the requested sleek black type with upper given teal colors)
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('noor_zikr_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          voiceGender: parsed.voiceGender || 'male',
        };
      }
    } catch {}
    return {
      soundEnabled: true,
      vibrationEnabled: true,
      screenAwake: false,
      theme: 'emerald',
      themeMode: 'day',
      voiceGender: 'male',
    };
  });

  // Sync document theme classes & dynamic color theme attribute with settings
  useEffect(() => {
    setPreferredVoiceGender(settings.voiceGender === 'female' ? 'female' : 'male');
    try {
      localStorage.setItem('noor_zikr_settings', JSON.stringify(settings));
    } catch {}
    const activeTheme = settings.theme || 'emerald';
    document.documentElement.dataset.appTheme = activeTheme;
    const palette = getLightThemePalette(activeTheme);
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        settings.themeMode === 'day' ? palette.primary : palette.darkCanvas
      );
    }
    if (settings.themeMode === 'day') {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark', 'theme-night');
      document.body.classList.add('theme-day');
    } else {
      document.documentElement.classList.add('dark');
      document.body.classList.remove('theme-day');
      document.body.classList.add('dark', 'theme-night');
    }
  }, [settings]);

  // Selected language state for Arabic pronunciation & meaning (defaults to Bengali 'bn')
  const [selectedLanguage, setSelectedLanguage] = useState<ZikrLanguage>(() => {
    try {
      const saved = localStorage.getItem('noor_zikr_selected_lang');
      if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
        return saved as ZikrLanguage;
      }
    } catch {}
    return 'bn';
  });

  const selectedLanguageRef = useRef<ZikrLanguage>(selectedLanguage);

  // Save selected language to localStorage
  useEffect(() => {
    selectedLanguageRef.current = selectedLanguage;
    try {
      localStorage.setItem('noor_zikr_selected_lang', selectedLanguage);
    } catch {}
  }, [selectedLanguage]);

  // Active module navigation with React Concurrent Transition for sub-second, instant zero-lag switching
  const [activeModule, setActiveModule] = useState<NavModule>(() => initialRoute.module);
  const [, startNavTransition] = React.useTransition();

  const [otherInitialSub, setOtherInitialSub] = useState<OtherSubSection>(
    () => initialRoute.otherSub || 'hub'
  );
  const [currentOtherSub, setCurrentOtherSub] = useState<OtherSubSection>(
    () => initialRoute.otherSub || 'hub'
  );
  const [otherAccountTab, setOtherAccountTab] = useState<'profile' | 'settings'>(
    () => initialRoute.accountTab || 'profile'
  );
  const [initialAuthMode, setInitialAuthMode] = useState<AuthModalMode>(
    () => initialRoute.authMode || 'signin'
  );
  const [otherNavTick, setOtherNavTick] = useState(0);

  const activeModuleRef = useRef<NavModule>(activeModule);
  useEffect(() => {
    activeModuleRef.current = activeModule;
  }, [activeModule]);

  const navigateToMyAccount = (tab: 'profile' | 'settings' = 'profile', authMode?: AuthModalMode) => {
    setIsProfileModalOpen(false);
    setShowFirstDownloadWelcome(false);
    setOtherAccountTab(tab);
    if (authMode) setInitialAuthMode(authMode);
    setOtherInitialSub('my_account');
    setOtherNavTick((t) => t + 1);
    const nextState: Record<string, any> = {
      appModule: 'other',
      appSub: 'my_account',
      accountTab: tab,
      ...(authMode ? { authMode } : {}),
    };
    pushAppHistoryState(nextState);
    if (activeModule !== 'other') {
      startNavTransition(() => {
        setActiveModule('other');
      });
    }
  };

  const handleNavigate = (targetModule: NavModule, skipPushState = false) => {
    if (targetModule === 'other') {
      setOtherInitialSub('hub');
      setOtherNavTick((t) => t + 1);
      if (activeModule === 'other') {
        if (settings.soundEnabled) soundHaptics.playTap();
        if (
          !skipPushState &&
          (currentOtherSub !== 'hub' ||
            (window.history.state?.appSub && window.history.state.appSub !== 'hub'))
        ) {
          pushAppHistoryState({ appModule: 'other', appSub: 'hub' });
        }
        return;
      }
    }
    if (targetModule === activeModule) return;
    if (settings.soundEnabled) soundHaptics.playTap();
    if (!skipPushState) {
      pushAppHistoryState(
        targetModule === 'other'
          ? { appModule: 'other', appSub: 'hub' }
          : { appModule: targetModule }
      );
    }
    startNavTransition(() => {
      setActiveModule(targetModule);
    });
  };

  // Browser & Native Device Back Button Navigation History Stack Management
  useEffect(() => {
    try {
      const currentFullUrl = window.location.pathname + window.location.search;
      if (!window.history.state || !window.history.state.appModule) {
        if (
          initialRoute.module === 'quran' &&
          (initialRoute.quranSurah || initialRoute.quranTopicId || initialRoute.quranTab === 'dikkha')
        ) {
          window.history.replaceState(
            {
              appModule: 'zikir_counter',
              __zikrAppStep: 0,
            },
            '',
            '/'
          );
          pushAppHistoryState(
            { appModule: 'quran' },
            currentFullUrl || '/quran'
          );
        } else {
          window.history.replaceState(
            {
              appModule: initialRoute.module,
              ...(initialRoute.otherSub ? { appSub: initialRoute.otherSub } : {}),
              ...(initialRoute.accountTab ? { accountTab: initialRoute.accountTab } : {}),
              ...(initialRoute.authMode && initialRoute.accountSubModal === 'verified_auth'
                ? { authMode: initialRoute.authMode }
                : {}),
              __zikrAppStep: 0,
            },
            '',
            currentFullUrl || '/'
          );
        }
      }
      document.title = deriveTitleFromUrl(currentFullUrl || '/');
    } catch {}

    const handlePopState = (event: PopStateEvent) => {
      const state = event.state;
      if (state && state.appModule) {
        if (state.appModule === 'other') {
          if (state.appSub && activeModuleRef.current !== 'other') {
            setOtherInitialSub(state.appSub as OtherSubSection);
            setOtherNavTick((t) => t + 1);
          }
          if (state.accountTab === 'profile' || state.accountTab === 'settings') {
            setOtherAccountTab(state.accountTab);
          }
        }
        startNavTransition(() => {
          setActiveModule(state.appModule);
        });
      } else {
        const parsed = getCurrentAppRoute();
        if (parsed.module === 'other' && parsed.otherSub) {
          setOtherInitialSub(parsed.otherSub);
          if (parsed.accountTab) setOtherAccountTab(parsed.accountTab);
          setOtherNavTick((t) => t + 1);
        }
        setActiveModule((prev) => (prev !== parsed.module ? parsed.module : prev));
      }
      try {
        document.title = deriveTitleFromUrl(window.location.pathname + window.location.search);
      } catch {}
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // View warmup runs inside deferred startup effect below to avoid blocking initial mount

  // Auto-scroll to top whenever entering or switching any page/module
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeModule]);

  // Lifetime Cumulative Grand Total Count (Persists across sessions until manual Reset All)
  const [lifetimeTotalCount, setLifetimeTotalCount] = useState<number>(() => {
    let isSignedIn = false;
    try {
      const p = localStorage.getItem('zikrmate_user_profile');
      if (p) isSignedIn = Boolean(JSON.parse(p)?.isSignedIn);
    } catch {}

    // Visitors / unauthenticated guests start strictly at 0!
    if (!isSignedIn) {
      return 0;
    }

    let savedTotal = 0;
    try {
      const saved = localStorage.getItem('zikrmate_lifetime_total_count');
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          savedTotal = parsed;
        }
      }
    } catch {}

    let historyTotal = 0;
    try {
      const histRaw = localStorage.getItem('noor_zikr_history');
      if (histRaw) {
        const parsedHist = JSON.parse(histRaw);
        if (Array.isArray(parsedHist)) {
          historyTotal = parsedHist.reduce((acc: number, s: any) => acc + (s.totalCount || 0), 0);
        }
      }
    } catch {}

    const activeSum = zikrs.reduce((acc, curr) => acc + (curr.count || 0), 0);
    return Math.max(savedTotal, historyTotal + activeSum, activeSum);
  });

  const lifetimeTotalCountRef = useRef(lifetimeTotalCount);
  useEffect(() => {
    lifetimeTotalCountRef.current = lifetimeTotalCount;
  }, [lifetimeTotalCount]);

  useEffect(() => {
    try {
      localStorage.setItem('zikrmate_lifetime_total_count', String(lifetimeTotalCount));
    } catch {}
  }, [lifetimeTotalCount]);

  // User Profile Account state (Guest by default until signed in)
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const detected = getDetectedDeviceInfo();
    const devId = getDeviceId();
    const shortDevId = devId.replace(/[^a-z0-9]/g, '').slice(-6).toUpperCase();

    try {
      const saved = localStorage.getItem('zikrmate_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.isSignedIn === 'boolean') {
          // If not signed in, auto assign clean unique guest username
          if (!parsed.isSignedIn) {
            parsed.name = `User #${shortDevId}`;
            parsed.emailOrPhone = `guest_${shortDevId}`;
            parsed.userId = `USR-${shortDevId}`;
            parsed.photoUrl = '';
          }
          if (!parsed.deviceModel || parsed.deviceModel.includes('vivo ~~ V2144')) {
            parsed.deviceModel = detected.model;
          }
          if (!parsed.osVersion || parsed.osVersion === '35_15') {
            parsed.osVersion = detected.osVersion;
          }
          if (!parsed.location || parsed.location.includes('4C2J')) {
            parsed.location = detected.location;
          }
          if (!parsed.appVersion) {
            parsed.appVersion = detected.appVersion;
          }
          return parsed;
        }
      }
    } catch {}
    return {
      name: `User #${shortDevId}`,
      emailOrPhone: `guest_${shortDevId}`,
      photoUrl: '',
      isSignedIn: false,
      userId: `USR-${shortDevId}`,
      userSerial: 0,
      location: detected.location,
      deviceModel: detected.model,
      osVersion: detected.osVersion,
      appVersion: detected.appVersion,
    };
  });

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [autoOpenAuthModal, setAutoOpenAuthModal] = useState(
    () => initialRoute.accountSubModal === 'verified_auth'
  );
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(() => Boolean(initialRoute.isAdminRoute));
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [showFirstDownloadWelcome, setShowFirstDownloadWelcome] = useState<boolean>(() => {
    if (initialRoute.isDeepLink) return false;
    try {
      const v1Done = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      if (!v1Done) {
        return true;
      }
    } catch {}
    return false;
  });

  const [showGuidedTour, setShowGuidedTour] = useState<boolean>(false);

  const [profileModalTab, setProfileModalTab] = useState<'profile' | 'settings'>('profile');

  const handleOpenProfileModal = (tab: 'profile' | 'settings' = 'profile') => {
    setProfileModalTab(tab);
    navigateToMyAccount(tab);
  };

  const zikrsRef = useRef(zikrs);
  useEffect(() => {
    zikrsRef.current = zikrs;
  }, [zikrs]);

  const [aamalUpdateTick, setAamalUpdateTick] = useState(0);
  const aamalHistorySumRef = useRef<number>(0);

  useEffect(() => {
    const handleAamalUpdated = () => {
      try {
        const allLogs = getAllAamalLogs();
        aamalHistorySumRef.current = Object.values(allLogs).reduce((acc, log) => acc + (log.dhikrCount || 0), 0);
        setDailyTotalState(getTodayDhikrTotal(getTodayDateKey()));
      } catch {}
      setAamalUpdateTick((t) => t + 1);
    };
    window.addEventListener('zikrplus-aamal-updated', handleAamalUpdated);
    return () => window.removeEventListener('zikrplus-aamal-updated', handleAamalUpdated);
  }, []);

  useEffect(() => {
    try {
      if (userProfile?.isSignedIn) {
        const allLogs = getAllAamalLogs();
        aamalHistorySumRef.current = Object.values(allLogs).reduce((acc, log) => acc + (log.dhikrCount || 0), 0);
      } else {
        aamalHistorySumRef.current = 0;
      }
    } catch {}
  }, [userProfile?.isSignedIn, userProfile?.emailOrPhone]);

  // Master Grand Total Count (Grand cumulative total of all zikrs including history logs sum)
  const masterGrandTotal = useMemo(() => {
    const activeSum = zikrs.reduce((acc, curr) => acc + (curr.count || 0), 0);
    const sessionHistorySum = historySessions.reduce((acc, s) => acc + (s.totalCount || 0), 0);

    // If user is not signed in (Guest Mode), total count strictly equals their active beads and sessions
    if (!userProfile?.isSignedIn) {
      return Math.max(0, activeSum + sessionHistorySum);
    }

    if (activeSum === 0 && sessionHistorySum === 0 && lifetimeTotalCount === 0) {
      return 0;
    }
    const aamalHistorySum = aamalHistorySumRef.current;
    return Math.max(lifetimeTotalCount, aamalHistorySum, sessionHistorySum, activeSum);
  }, [zikrs, lifetimeTotalCount, historySessions, userProfile?.isSignedIn, aamalUpdateTick]);

  // Keep lifetimeTotalCount state in sync with masterGrandTotal
  useEffect(() => {
    if (masterGrandTotal > lifetimeTotalCount) {
      setLifetimeTotalCount(masterGrandTotal);
    }
  }, [masterGrandTotal, lifetimeTotalCount]);

  const [isSyncingCloud, setIsSyncingCloud] = useState(false);
  const [lastCloudSyncTimestamp, setLastCloudSyncTimestamp] = useState<number | undefined>(() => {
    return userProfile.lastSyncedAt;
  });

  // Helper to compute a unique signature of the app state for preventing sync feedback loops
  const getStateSignature = (
    currentZikrs: ZikrItem[],
    currentHistory: HistorySession[],
    currentLifetime: number,
    currentProfile: UserProfile,
    currentSettings: AppSettings
  ) => {
    try {
      const zikrSummary = (currentZikrs || []).map((z) => `${z.id}:${z.count}:${z.target || 0}`).join('|');
      const histSummary = (currentHistory || []).length;
      const profSummary = `${currentProfile.name || ''}:${currentProfile.photoUrl || ''}`;
      const setSummary = `${currentSettings.themeMode}:${currentSettings.soundEnabled}:${currentSettings.vibrationEnabled}`;
      const todayKey = getTodayDateKey();
      const todayLog = getAamalLogForDate(todayKey);
      const aamalSummary = `${todayKey}:${todayLog.completedRatio}:${todayLog.dhikrCount}:${todayLog.quranPagesRead || 0}:${(todayLog.items || []).filter((i) => i.completed).length}`;
      return `${zikrSummary}_${histSummary}_${currentLifetime}_${profSummary}_${setSummary}_${aamalSummary}`;
    } catch {
      return '';
    }
  };

  // Multi-Device Cloud Synchronization Refs
  const isCloudSyncReadyRef = useRef<boolean>(false);
  const isApplyingRemoteUpdateRef = useRef<boolean>(false);
  const lastSyncedSignatureRef = useRef<string>('');

  // One-time sanitization: if a guest enters the app or downloads without signing up,
  // ensure all stale leftover data is purged and everything starts strictly at 0
  useEffect(() => {
    if (!userProfile.isSignedIn) {
      const hasGuestZeroInitialized = localStorage.getItem('zikrmate_guest_zero_initialized_v3') === 'true';
      if (!hasGuestZeroInitialized) {
        localStorage.setItem('zikrmate_guest_zero_initialized_v3', 'true');
        localStorage.setItem('zikrmate_lifetime_total_count', '0');
        localStorage.removeItem('noor_zikr_items');
        localStorage.removeItem('noor_zikr_history');
        localStorage.removeItem('zikrmate_active_zikrs_backup');
        clearAllAamalLogs();
        resetTodayDhikrTotal(getTodayDateKey());

        setZikrs(DEFAULT_ZIKRS.map((item, idx) => ({
          ...item,
          count: 0,
          target: getTargetForZikrMode(item, refreshMode, idx),
        })));
        setLifetimeTotalCount(0);
        setHistorySessions([]);
        setDailyTotalState(0);
      }
    }
  }, [userProfile.isSignedIn, refreshMode]);
  const lastLocalActionTimestampRef = useRef<number>(0);

  // Helper: Merge raw cloud zikrs with default translations and metadata using smart Math.max across local and cloud
  const mergeCloudZikrsWithDefaults = (
    cloudZikrs: any[],
    activeRefreshMode: string = 'fard',
    currentLocalZikrs: ZikrItem[] = []
  ): ZikrItem[] => {
    const localMap = new Map<string, ZikrItem>(currentLocalZikrs.map((item) => [item.id, item]));
    const localNameMap = new Map<string, ZikrItem>(
      currentLocalZikrs.map((item) => [
        (item.name || '').toLowerCase().replace(/[^a-z0-9]/g, ''),
        item,
      ])
    );

    if (!cloudZikrs || !Array.isArray(cloudZikrs) || cloudZikrs.length === 0) {
      return DEFAULT_ZIKRS.map((item, idx) => {
        const localItem = localMap.get(item.id) || localNameMap.get(item.name.toLowerCase().replace(/[^a-z0-9]/g, ''));
        return {
          ...item,
          count: localItem && typeof localItem.count === 'number' ? localItem.count : 0,
          target: getTargetForZikrMode(item, activeRefreshMode as any, idx),
        };
      });
    }

    const cloudMap = new Map<string, any>(cloudZikrs.map((item) => [item.id, item]));
    const nameMap = new Map<string, any>(
      cloudZikrs.map((item) => [
        (item.name || '').toLowerCase().replace(/[^a-z0-9]/g, ''),
        item,
      ])
    );

    const mergedList: ZikrItem[] = DEFAULT_ZIKRS.map((defaultItem, defaultIdx) => {
      const normalizedName = defaultItem.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      const cloudItem = cloudMap.get(defaultItem.id) || nameMap.get(normalizedName);
      const localItem = localMap.get(defaultItem.id) || localNameMap.get(normalizedName);
      const targetForMode = getTargetForZikrMode(defaultItem, activeRefreshMode as any, defaultIdx);

      const localCount = localItem && typeof localItem.count === 'number' ? Math.max(0, localItem.count) : 0;
      const cloudCount = cloudItem && typeof cloudItem.count === 'number' ? Math.max(0, cloudItem.count) : 0;
      const finalCount = Math.max(localCount, cloudCount);

      if (cloudItem) {
        return {
          ...defaultItem,
          count: finalCount,
          target: cloudItem.target !== undefined ? cloudItem.target : targetForMode,
          fardTarget: cloudItem.fardTarget !== undefined ? cloudItem.fardTarget : defaultItem.fardTarget,
          maghribTarget: cloudItem.maghribTarget !== undefined ? cloudItem.maghribTarget : defaultItem.maghribTarget,
          manualTarget: cloudItem.manualTarget !== undefined ? cloudItem.manualTarget : defaultItem.manualTarget,
          updatedAt: Math.max(cloudItem.updatedAt || 0, localItem?.updatedAt || 0, Date.now()),
        };
      }
      return {
        ...defaultItem,
        count: finalCount,
        target: targetForMode,
      };
    });

    const defaultIds = new Set(DEFAULT_ZIKRS.map((d) => d.id));
    const customItems = cloudZikrs.filter(
      (item: any) =>
        item.id &&
        !defaultIds.has(item.id) &&
        !nameMap.has((item.name || '').toLowerCase().replace(/[^a-z0-9]/g, ''))
    ).map((c: any) => {
      const localItem = localMap.get(c.id);
      const localCount = localItem && typeof localItem.count === 'number' ? Math.max(0, localItem.count) : 0;
      const cloudCount = typeof c.count === 'number' ? Math.max(0, c.count) : 0;
      return {
        ...c,
        count: Math.max(localCount, cloudCount),
      };
    });

    return [...mergedList, ...customItems];
  };

  // Helper: Apply cloud data snapshot to active state (Strictly scoped per user!)
  const applyCloudDataToState = (
    cloudData: CloudZikrState,
    isFromOtherDevice: boolean = false,
    isInitialSnapshot: boolean = false,
    replaceExisting: boolean = false
  ) => {
    if (!cloudData || !cloudData.foundInCloud) return;

    isApplyingRemoteUpdateRef.current = true;
    isCloudSyncReadyRef.current = true;

    const incomingOwner = (cloudData.profile?.emailOrPhone || userProfile.emailOrPhone || '').toLowerCase().trim();
    const prevOwner = (() => {
      try {
        return localStorage.getItem('zikrmate_active_data_owner') || '';
      } catch {
        return '';
      }
    })();
    const shouldReplaceAll = replaceExisting || (Boolean(prevOwner) && Boolean(incomingOwner) && prevOwner !== incomingOwner);

    if (incomingOwner) {
      try {
        localStorage.setItem('zikrmate_active_data_owner', incomingOwner);
      } catch {}
    }

    // 1. Synchronize Profile (photoUrl, name, location) for this user
    let mergedProfile = userProfile;
    if (cloudData.profile) {
      const incomingPhoto = cloudData.profile.photoUrl;
      const incomingName = cloudData.profile.name;
      const incomingLoc = cloudData.profile.location;

      setUserProfile((prev) => {
        const merged: UserProfile = {
          ...prev,
          name: incomingName || prev.name,
          photoUrl: incomingPhoto || prev.photoUrl,
          location: incomingLoc || prev.location,
          isSignedIn: true,
          emailOrPhone: incomingOwner || prev.emailOrPhone || '',
        };
        mergedProfile = merged;
        try {
          localStorage.setItem('zikrmate_user_profile', JSON.stringify(merged));
          saveAccountToRegistry(merged);
        } catch {}
        return merged;
      });
    }

    // 2. Apply Cloud Zikrs (if switching/replacing, never merge with prior account's zikr counts!)
    const zeroedBaselineZikrs = DEFAULT_ZIKRS.map((item, idx) => ({
      ...item,
      count: 0,
      target: getTargetForZikrMode(item, refreshMode, idx),
    }));
    let appliedZikrs = shouldReplaceAll ? zeroedBaselineZikrs : zikrsRef.current;
    if (cloudData.zikrs && Array.isArray(cloudData.zikrs)) {
      appliedZikrs = mergeCloudZikrsWithDefaults(
        cloudData.zikrs,
        refreshMode,
        shouldReplaceAll ? zeroedBaselineZikrs : zikrsRef.current
      );
      setZikrs(appliedZikrs);
      try {
        localStorage.setItem('noor_zikr_items', JSON.stringify(appliedZikrs));
      } catch {}
    } else if (shouldReplaceAll) {
      setZikrs(appliedZikrs);
      try {
        localStorage.setItem('noor_zikr_items', JSON.stringify(appliedZikrs));
      } catch {}
    }

    // 3. Synchronize History Sessions (strictly scoped to this user when replacing)
    const historyMap = new Map<string, HistorySession>();
    if (!shouldReplaceAll) {
      historySessions.forEach((s) => historyMap.set(s.id, s));
    }
    if (cloudData.history && Array.isArray(cloudData.history)) {
      cloudData.history.forEach((s) => historyMap.set(s.id, s));
    }
    const mergedHistory = Array.from(historyMap.values()).sort((a, b) => b.timestamp - a.timestamp);
    setHistorySessions(mergedHistory);
    try {
      localStorage.setItem('noor_zikr_history', JSON.stringify(mergedHistory));
    } catch {}

    // 4. Synchronize Aamal Logs FIRST so aamalHistorySumRef reflects strictly this user
    if (shouldReplaceAll) {
      replaceAllAamalLogs(cloudData.aamalLogs || {});
    } else if (cloudData.aamalLogs && typeof cloudData.aamalLogs === 'object') {
      try {
        for (const [dateKey, logData] of Object.entries(cloudData.aamalLogs)) {
          const localLog = getAamalLogForDate(dateKey);
          const mergedLog = mergeAamalDayLogs(localLog, logData);
          localStorage.setItem(`zikrmate_aamal_${dateKey}`, JSON.stringify(mergedLog));
        }
      } catch {}
    }

    let userAamalSum = 0;
    try {
      const updatedAllAamal = getAllAamalLogs();
      userAamalSum = Object.values(updatedAllAamal).reduce((acc, log) => acc + (log.dhikrCount || 0), 0);
      aamalHistorySumRef.current = userAamalSum;
      const todayKey = getTodayDateKey();
      setDailyTotalState(getTodayDhikrTotal(todayKey));
    } catch {}

    // 5. Synchronize Lifetime Total Count (strictly scoped to this user when replacing!)
    const cloudLifetime = typeof cloudData.lifetimeTotalCount === 'number' ? cloudData.lifetimeTotalCount : 0;
    const activeZikrSum = appliedZikrs.reduce((acc, z) => acc + (z.count || 0), 0);
    const sessionHistorySum = mergedHistory.reduce((acc, s) => acc + (s.totalCount || 0), 0);
    const resolvedLifetime = shouldReplaceAll
      ? Math.max(cloudLifetime, userAamalSum, sessionHistorySum, activeZikrSum)
      : Math.max(lifetimeTotalCountRef.current, cloudLifetime, masterGrandTotal, activeZikrSum, userAamalSum);

    setLifetimeTotalCount(resolvedLifetime);
    try {
      localStorage.setItem('zikrmate_lifetime_total_count', String(resolvedLifetime));
    } catch {}

    // 6. Synchronize App Settings
    let appliedSettings = settings;
    if (cloudData.settings && typeof cloudData.settings === 'object') {
      appliedSettings = { ...settings, ...cloudData.settings };
      setSettings(appliedSettings);
      try {
        localStorage.setItem('zikrmate_settings', JSON.stringify(appliedSettings));
      } catch {}
    }

    // Record applied state signature to ensure this incoming cloud state is not treated as a new local edit
    lastSyncedSignatureRef.current = getStateSignature(
      appliedZikrs,
      mergedHistory,
      resolvedLifetime,
      mergedProfile,
      appliedSettings
    );

    const now = Date.now();
    setLastCloudSyncTimestamp(now);

    // If same user's local device had higher counts than cloud on initial load, push merged state back
    const cloudZikrSum = Array.isArray(cloudData.zikrs)
      ? cloudData.zikrs.reduce((acc, curr) => acc + (curr.count || 0), 0)
      : 0;
    if (
      !shouldReplaceAll &&
      isInitialSnapshot &&
      (resolvedLifetime > cloudLifetime || activeZikrSum > cloudZikrSum || mergedHistory.length > (cloudData.history?.length || 0))
    ) {
      if (incomingOwner) {
        saveUserDataToCloud(
          incomingOwner,
          mergedProfile,
          appliedZikrs,
          mergedHistory,
          resolvedLifetime,
          appliedSettings,
          getAllAamalLogs()
        ).catch(() => {});
      }
    }
  };

  // Helper: Initialize fresh ZERO state when a brand-new user signs up
  const initializeFreshZeroUserState = async (targetProfile: UserProfile) => {
    isApplyingRemoteUpdateRef.current = true;
    isCloudSyncReadyRef.current = true;

    const targetEmail = (targetProfile.emailOrPhone || '').toLowerCase().trim();
    if (targetEmail) {
      try {
        localStorage.setItem('zikrmate_active_data_owner', targetEmail);
        localStorage.removeItem('zikrmate_explicitly_logged_out');
      } catch {}
    }

    // 1. Reset all zikrs to count 0
    const freshZikrs: ZikrItem[] = DEFAULT_ZIKRS.map((item, idx) => ({
      ...item,
      count: 0,
      target: getTargetForZikrMode(item, refreshMode, idx),
      updatedAt: Date.now(),
    }));
    setZikrs(freshZikrs);

    // 2. Reset lifetime total count & daily total to 0
    aamalHistorySumRef.current = 0;
    setLifetimeTotalCount(0);
    setDailyTotalState(0);

    // 3. Reset history sessions to empty
    setHistorySessions([]);

    // 4. Replace aamal logs with a single blank today log and purge stale localStorage cache
    try {
      localStorage.removeItem('noor_zikr_items');
      localStorage.removeItem('noor_zikr_history');
      localStorage.setItem('zikrmate_lifetime_total_count', '0');
      localStorage.removeItem('zikrmate_active_zikrs_backup');
    } catch {}

    const todayKey = getTodayDateKey();
    const freshAamal = { [todayKey]: createInitialDayLog(todayKey) };
    replaceAllAamalLogs(freshAamal);

    // 5. Save zero baseline state to cloud for this user
    if (targetEmail) {
      await saveUserDataToCloud(
        targetEmail,
        targetProfile,
        freshZikrs,
        [],
        0,
        settings,
        freshAamal
      );
      lastSyncedSignatureRef.current = getStateSignature(freshZikrs, [], 0, targetProfile, settings);
    }

    const now = Date.now();
    setLastCloudSyncTimestamp(now);
    showToast(
      selectedLanguageRef.current === 'bn'
        ? '✨ স্বাগতম! আপনার অ্যাকাউন্ট নতুনভাবে ০ থেকে শুরু হয়েছে। এখন থেকে আপনার সকল জিকির গণনা ও হিস্ট্রি সংরক্ষিত হবে।'
        : '✨ Welcome! Your account has been initialized at 0. All your Zikr counts and history will now be synced.'
    );
  };

  // Detect ?open_auth=1 (from standalone new-tab launcher) and open Sign-In modal immediately
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('open_auth') === '1') {
        url.searchParams.delete('open_auth');
        window.history.replaceState(window.history.state, '', '/login');
        document.title = deriveTitleFromUrl('/login');
        setShowFirstDownloadWelcome(false);
        setAutoOpenAuthModal(true);
        setInitialAuthMode('signin');
        navigateToMyAccount('profile', 'signin');
      }
    } catch {}
  }, []);

  // Google Redirect Login Result Check & Firebase Auth State Listener (Deferred to protect cold startup speed)
  useEffect(() => {
    let unsubAuth: (() => void) | null = null;
    let isCancelled = false;

    const isRedirectPending =
      typeof sessionStorage !== 'undefined' &&
      sessionStorage.getItem('zikrmate_google_redirect_in_progress') === 'true';
    const isAuthRoute = initialRoute.accountSubModal === 'verified_auth';
    const shouldInitFirebaseOnBoot =
      isRedirectPending || isAuthRoute || Boolean(userProfileRef.current.isSignedIn);

    const delayMs = isRedirectPending ? 250 : 1200;

    const startupTimer = setTimeout(() => {
      if (isCancelled) return;

      // Start gentle background view warmup only when app is fully mounted and idle
      warmupViewsIdle();

      if (isRedirectPending) {
        try {
          sessionStorage.removeItem('zikrmate_google_redirect_in_progress');
        } catch {}
      }

      if (shouldInitFirebaseOnBoot) {
        // Non-blocking startup Firestore connectivity verification (only when signed-in or signing in)
        testFirestoreConnection().catch(() => {});
      }

      const explicitlyLoggedOut = (() => {
        try {
          return localStorage.getItem('zikrmate_explicitly_logged_out') === 'true';
        } catch {
          return false;
        }
      })();

      if (!explicitlyLoggedOut) {
        restoreServerSession()
          .then((sess) => {
            if (isCancelled || !sess.authenticated || !sess.user) return;
            const targetEmail = sess.user.email.toLowerCase().trim();
            const detected = getDetectedDeviceInfo();
            const existing = findSavedAccount(targetEmail);
            const restoredProfile: UserProfile = {
              name: sess.user.name || existing?.name || targetEmail.split('@')[0],
              emailOrPhone: targetEmail,
              photoUrl: sess.profile?.photo || existing?.photoUrl || '',
              location: sess.profile?.preferences?.location || existing?.location || userProfileRef.current.location || 'Bangladesh',
              deviceModel: detected.model,
              osVersion: detected.osVersion,
              isSignedIn: true,
              isVerified: true,
              verificationMethod: sess.user.auth_provider === 'google' ? 'google' : 'email',
              verificationDate: sess.user.created_at || new Date().toISOString(),
              authProvider: sess.user.auth_provider === 'google' ? 'google' : 'email',
              lastSyncedAt: sess.userData?.activity?.lastSyncedAt || Date.now(),
            };
            saveAccountToRegistry(restoredProfile);
            try {
              localStorage.setItem('zikrmate_active_data_owner', targetEmail);
            } catch {}
            if (sess.userData?.saved_items?.libraryHighlights?.length) {
              mergeSavedHighlights(sess.userData.saved_items.libraryHighlights);
            }
            applyCloudDataToState(
              {
                foundInCloud: true,
                hasZikrData: Boolean(sess.userData?.saved_items?.zikrs?.length),
                profile: restoredProfile,
                zikrs: sess.userData?.saved_items?.zikrs || [],
                history: sess.userData?.saved_items?.historySessions || [],
                settings: sess.userData?.settings as any,
                lifetimeTotalCount: sess.userData?.activity?.lifetimeTotalCount || 0,
                aamalLogs: sess.userData?.activity?.aamalLogs || {},
                lastSyncedAt: sess.userData?.activity?.lastSyncedAt || Date.now(),
              },
              false,
              true,
              true
            );
          })
          .catch(() => {});
      }

      if (isRedirectPending) {
        checkGoogleRedirectResult()
          .then(async (result) => {
            if (isCancelled) return;
            if (result && result.success && result.user && result.user.email) {
              const targetEmail = result.user.email.toLowerCase().trim();
              const detected = getDetectedDeviceInfo();
              const existing = findSavedAccount(targetEmail);
              const loc = existing?.location || userProfileRef.current.location || 'Bangladesh';
              let serverAuth: Awaited<ReturnType<typeof loginWithGoogleTokenSession>> | null = null;
              if (result.user.idToken) {
                serverAuth = await loginWithGoogleTokenSession({
                  idToken: result.user.idToken,
                  device: detected.model,
                  location: loc,
                }).catch(() => null);
              }
              const srvUser = serverAuth?.data?.user;
              const srvProfile = serverAuth?.data?.profile;
              const srvData = serverAuth?.data?.userData;
              const updated: UserProfile = {
                name: srvUser?.name || result.user.name || existing?.name || targetEmail.split('@')[0],
                emailOrPhone: targetEmail,
                photoUrl: srvProfile?.photo || result.user.photoUrl || existing?.photoUrl || '',
                location: srvProfile?.preferences?.location || loc,
                deviceModel: detected.model,
                osVersion: detected.osVersion,
                isSignedIn: true,
                isVerified: true,
                verificationMethod: 'google',
                verificationDate: srvUser?.created_at || new Date().toISOString(),
                authProvider: 'google',
                lastSyncedAt: Date.now(),
              };
              if (srvData?.saved_items?.libraryHighlights?.length) {
                mergeSavedHighlights(srvData.saved_items.libraryHighlights);
              }
              const preloadedCloudData: CloudZikrState | undefined = srvData
                ? {
                    profile: updated,
                    zikrs: srvData.saved_items?.zikrs || [],
                    history: srvData.saved_items?.historySessions || [],
                    settings: srvData.settings as any,
                    lifetimeTotalCount: srvData.activity?.lifetimeTotalCount || 0,
                    aamalLogs: srvData.activity?.aamalLogs || {},
                    lastSyncedAt: srvData.activity?.lastSyncedAt || Date.now(),
                    foundInCloud: true,
                    hasZikrData: Array.isArray(srvData.saved_items?.zikrs) && srvData.saved_items.zikrs.length > 0,
                  }
                : undefined;
              saveAccountToRegistry(updated);
              await handleUpdateProfileRef.current(updated, preloadedCloudData);
            }
          })
          .catch(() => {});
      }

      if (shouldInitFirebaseOnBoot) {
        // Listen to Firebase Auth persistence state changes gently in the background
        listenToAuthChanges(async (authUser) => {
        if (isCancelled) return;
        if (authUser && authUser.email) {
          try {
            if (localStorage.getItem('zikrmate_explicitly_logged_out') === 'true') {
              return;
            }
          } catch {}
          const targetEmail = authUser.email.toLowerCase().trim();
          const current = userProfileRef.current;
          if (current.isSignedIn && (current.emailOrPhone || '').toLowerCase().trim() === targetEmail) {
            return;
          }
          if (current.isSignedIn) {
            return;
          }
          const detected = getDetectedDeviceInfo();
          const existing = findSavedAccount(targetEmail);
          const loc = existing?.location || current.location || 'Bangladesh';
          let serverAuth: Awaited<ReturnType<typeof loginWithGoogleTokenSession>> | null = null;
          if (authUser.idToken) {
            serverAuth = await loginWithGoogleTokenSession({
              idToken: authUser.idToken,
              device: detected.model,
              location: loc,
            }).catch(() => null);
          }
          const srvUser = serverAuth?.data?.user;
          const srvProfile = serverAuth?.data?.profile;
          const srvData = serverAuth?.data?.userData;
          const updated: UserProfile = {
            name: srvUser?.name || authUser.name || existing?.name || targetEmail.split('@')[0],
            emailOrPhone: targetEmail,
            photoUrl: srvProfile?.photo || authUser.photoUrl || existing?.photoUrl || '',
            location: srvProfile?.preferences?.location || loc,
            deviceModel: detected.model,
            osVersion: detected.osVersion,
            isSignedIn: true,
            isVerified: true,
            verificationMethod: 'google',
            verificationDate: srvUser?.created_at || new Date().toISOString(),
            authProvider: 'google',
            lastSyncedAt: Date.now(),
          };
          if (srvData?.saved_items?.libraryHighlights?.length) {
            mergeSavedHighlights(srvData.saved_items.libraryHighlights);
          }
          const preloadedCloudData: CloudZikrState | undefined = srvData
            ? {
                profile: updated,
                zikrs: srvData.saved_items?.zikrs || [],
                history: srvData.saved_items?.historySessions || [],
                settings: srvData.settings as any,
                lifetimeTotalCount: srvData.activity?.lifetimeTotalCount || 0,
                aamalLogs: srvData.activity?.aamalLogs || {},
                lastSyncedAt: srvData.activity?.lastSyncedAt || Date.now(),
                foundInCloud: true,
                hasZikrData: Array.isArray(srvData.saved_items?.zikrs) && srvData.saved_items.zikrs.length > 0,
              }
            : undefined;
          saveAccountToRegistry(updated);
          handleUpdateProfileRef.current(updated, preloadedCloudData).catch(() => {});
        }
      })
        .then((unsub) => {
          if (isCancelled && typeof unsub === 'function') {
            unsub();
          } else {
            unsubAuth = unsub;
          }
        })
        .catch(() => {});
      }
    }, delayMs);

    return () => {
      isCancelled = true;
      clearTimeout(startupTimer);
      if (typeof unsubAuth === 'function') {
        unsubAuth();
      }
    };
  }, []);


  // 1. Real-time Multi-Device Cloud Subscription & Telemetry Auto-Registration
  useEffect(() => {
    // Only subscribe & save for signed-in accounts to conserve Firestore quota
    if (!userProfile.isSignedIn || !userProfile.emailOrPhone) {
      return;
    }

    const currentDeviceId = getDeviceId();
    const detected = getDetectedDeviceInfo();
    const targetKey = userProfile.emailOrPhone.trim().toLowerCase();

    let unsubCloudPromise: Promise<() => void> | null = null;
    let isCloudEffectCancelled = false;
    let hlSyncTimer: number | null = null;
    let idleInitTimer: number | null = null;

    // Listen to local highlight mutations & debounce-sync them to Firestore
    const handleSavedHighlightsChanged = () => {
      if (hlSyncTimer) window.clearTimeout(hlSyncTimer);
      hlSyncTimer = window.setTimeout(() => {
        const list = getSavedHighlights();
        if (list.length >= 0) {
          saveLibraryHighlightsToCloud(targetKey, JSON.stringify(list.slice(0, 500))).catch(() => {});
        }
      }, 2500);
    };
    window.addEventListener('zikrplus-saved-updated', handleSavedHighlightsChanged);

    const startCloudSync = () => {
      if (isCloudEffectCancelled) return;

      // Safely register device telemetry without touching zikr counts, history, or totals!
      updateDeviceTelemetry(targetKey, detected).catch(() => {});

      unsubCloudPromise = subscribeToUserDataInCloud(targetKey, (cloudData, isInitial) => {
        if (isCloudEffectCancelled) return;
        const activeOwnerNow = (() => {
          try {
            return localStorage.getItem('zikrmate_active_data_owner') || '';
          } catch {
            return '';
          }
        })();
        const ownerMismatch = Boolean(activeOwnerNow && activeOwnerNow !== targetKey);

        if (!cloudData.foundInCloud) {
          if (ownerMismatch) {
            initializeFreshZeroUserState({ ...userProfile, emailOrPhone: targetKey, isSignedIn: true }).catch(() => {});
            return;
          }
          // Push local device state to cloud for this user
          saveUserDataToCloud(
            targetKey,
            userProfile,
            zikrsRef.current,
            historySessions,
            Math.max(lifetimeTotalCountRef.current, masterGrandTotal),
            settings,
            getAllAamalLogs()
          ).catch(() => {});
          try {
            localStorage.setItem('zikrmate_active_data_owner', targetKey);
          } catch {}
          isCloudSyncReadyRef.current = true;
          return;
        }

        // Check if update came from a different device (e.g. mobile app vs web)
        const isFromOtherDevice = !!(cloudData.senderDeviceId && cloudData.senderDeviceId !== currentDeviceId);

        // Apply latest cloud data to local state (replace cleanly if active owner changed)
        applyCloudDataToState(cloudData, isFromOtherDevice, isInitial, ownerMismatch);

        if (isFromOtherDevice && !isInitial) {
          showToast(
            selectedLanguageRef.current === 'bn'
              ? '🔄 অন্য ডিভাইস থেকে জিকির লাইভ সিঙ্ক হয়েছে!'
              : '🔄 Zikr counts live-synced from another device!'
          );
        }
      });

      // Also pull and merge user's saved highlights from Firestore on sign-in
      loadLibraryHighlightsFromCloud(targetKey)
        .then((remoteHighlights) => {
          if (!isCloudEffectCancelled && remoteHighlights && remoteHighlights.length > 0) {
            mergeSavedHighlights(remoteHighlights);
          }
        })
        .catch(() => {});
    };

    // Defer 560KB Firebase bundle download until after initial render is interactive
    idleInitTimer = window.setTimeout(() => {
      if (typeof (window as any).requestIdleCallback === 'function') {
        (window as any).requestIdleCallback(startCloudSync, { timeout: 1500 });
      } else {
        startCloudSync();
      }
    }, 1500);

    return () => {
      isCloudEffectCancelled = true;
      if (idleInitTimer) window.clearTimeout(idleInitTimer);
      if (hlSyncTimer) window.clearTimeout(hlSyncTimer);
      window.removeEventListener('zikrplus-saved-updated', handleSavedHighlightsChanged);
      if (unsubCloudPromise) {
        unsubCloudPromise.then((unsub) => {
          if (typeof unsub === 'function') unsub();
        });
      }
    };
  }, [userProfile.isSignedIn, userProfile.emailOrPhone]);

  // 2. Safe Debounced Auto-Save to Cloud (Prevents loops and preserves Firestore daily quota)
  const cloudSyncDebounceRef = useRef<any>(null);
  useEffect(() => {
    // Do NOT push local blank state before cloud data has been initialized
    if (!isCloudSyncReadyRef.current) return;

    // If change was triggered by incoming cloud update, DO NOT echo back!
    if (isApplyingRemoteUpdateRef.current) {
      isApplyingRemoteUpdateRef.current = false;
      return;
    }

    // Only save to cloud if user is signed in, OR if guest has made actual counts (>0)
    const localZikrSum = zikrs.reduce((acc, curr) => acc + (curr.count || 0), 0);
    if (!userProfile.isSignedIn && localZikrSum === 0 && lifetimeTotalCount === 0) {
      return;
    }

    // Check if current state is already identical to what was loaded/synced
    const currentSignature = getStateSignature(zikrs, historySessions, lifetimeTotalCount, userProfile, settings);
    if (currentSignature && currentSignature === lastSyncedSignatureRef.current) {
      return; // No local modifications, do not re-save
    }

    if (cloudSyncDebounceRef.current) clearTimeout(cloudSyncDebounceRef.current);
    cloudSyncDebounceRef.current = setTimeout(async () => {
      const currentDeviceId = getDeviceId();
      const detected = getDetectedDeviceInfo();
      const targetKey = userProfile.isSignedIn && userProfile.emailOrPhone
        ? userProfile.emailOrPhone.trim().toLowerCase()
        : (localZikrSum > 0 || lifetimeTotalCount > 0 ? `guest_${currentDeviceId}` : null);

      if (!targetKey) return;

      const activeProfile: UserProfile = {
        ...userProfile,
        deviceModel: userProfile.deviceModel && !userProfile.deviceModel.includes('vivo ~~ V2144') ? userProfile.deviceModel : detected.model,
        osVersion: userProfile.osVersion && userProfile.osVersion !== '35_15' ? userProfile.osVersion : detected.osVersion,
        location: userProfile.location && !userProfile.location.includes('4C2J') ? userProfile.location : detected.location,
      };

      const allAamal = getAllAamalLogs();
      const trueLifetime = Math.max(lifetimeTotalCount, masterGrandTotal);
      const [cloudOk, srvRes] = await Promise.all([
        saveUserDataToCloud(
          targetKey,
          activeProfile,
          zikrs,
          historySessions,
          trueLifetime,
          settings,
          allAamal
        ),
        userProfile.isSignedIn
          ? saveServerUserData({
              saved_items: {
                zikrs,
                historySessions,
                libraryHighlights: getSavedHighlights().slice(0, 500),
              },
              settings,
              activity: {
                lifetimeTotalCount: trueLifetime,
                aamalLogs: allAamal,
              },
            })
          : Promise.resolve({ ok: false }),
      ]);
      if (cloudOk || srvRes.ok) {
        lastSyncedSignatureRef.current = getStateSignature(zikrs, historySessions, trueLifetime, userProfile, settings);
        const now = Date.now();
        setLastCloudSyncTimestamp(now);
      }
    }, 2000); // 2000ms debounce protects Firestore daily write quota

    return () => {
      if (cloudSyncDebounceRef.current) clearTimeout(cloudSyncDebounceRef.current);
    };
  }, [zikrs, historySessions, lifetimeTotalCount, masterGrandTotal, userProfile, settings, aamalUpdateTick]);

  // Handler when user signs in with email/phone and cloud data is restored
  const handleCloudDataLoaded = (cloudData: CloudZikrState, targetEmailOrPhone?: string) => {
    const targetEmail = (targetEmailOrPhone || userProfile.emailOrPhone || '').toLowerCase().trim();
    if (!cloudData.foundInCloud) {
      initializeFreshZeroUserState({ ...userProfile, emailOrPhone: targetEmail, isSignedIn: true }).catch(() => {});
      return;
    }

    applyCloudDataToState(cloudData, true, true, true);
  };

  // Manual Trigger Cloud Sync
  const handleTriggerCloudSync = async (): Promise<boolean> => {
    if (!userProfile.isSignedIn || !userProfile.emailOrPhone) {
      showToast(
        selectedLanguage === 'bn'
          ? 'লগইন করুন ক্লাউডে ডাটা সেভ করার জন্য'
          : 'Please sign in to save your data to the cloud'
      );
      return false;
    }

    setIsSyncingCloud(true);
    const allAamal = getAllAamalLogs();
    const trueLifetime = Math.max(lifetimeTotalCount, masterGrandTotal);
    const [cloudOk, srvRes] = await Promise.all([
      saveUserDataToCloud(
        userProfile.emailOrPhone,
        userProfile,
        zikrs,
        historySessions,
        trueLifetime,
        settings,
        allAamal
      ),
      saveServerUserData({
        saved_items: {
          zikrs,
          historySessions,
          libraryHighlights: getSavedHighlights().slice(0, 500),
        },
        settings,
        activity: {
          lifetimeTotalCount: trueLifetime,
          aamalLogs: allAamal,
        },
      }),
    ]);
    const ok = cloudOk || srvRes.ok;
    setIsSyncingCloud(false);

    if (ok) {
      const now = Date.now();
      setLastCloudSyncTimestamp(now);
      setUserProfile((prev) => ({ ...prev, lastSyncedAt: now }));
      showToast(
        selectedLanguage === 'bn'
          ? '☁️ ক্লাউডে সব জিকির হিস্ট্রি ও প্রোফাইল সফলভাবে সিঙ্ক হয়েছে!'
          : '☁️ All Zikr history & profile synced to the cloud!'
      );
      return true;
    } else {
      showToast(
        selectedLanguage === 'bn'
          ? '⚠️ ক্লাউড সিঙ্কে সমস্যা হয়েছে, অফলাইনে ডাটা সুরক্ষিত আছে'
          : '⚠️ Cloud sync issue; your data remains safely saved offline'
      );
      return false;
    }
  };

  const handleUpdateProfile = async (updated: UserProfile, preloadedCloudData?: CloudZikrState) => {
    const wasSignedIn = userProfile.isSignedIn;
    const oldEmail = (userProfile.emailOrPhone || '').toLowerCase().trim();
    const newEmail = (updated.emailOrPhone || '').toLowerCase().trim();
    const isLoginOrSwitch = updated.isSignedIn && (!wasSignedIn || oldEmail !== newEmail);

    try {
      // 1. Handle LOGOUT: Save to cloud first and strictly wipe all local per-user records to 0
      if (wasSignedIn && !updated.isSignedIn) {
        if (cloudSyncDebounceRef.current) clearTimeout(cloudSyncDebounceRef.current);
        isCloudSyncReadyRef.current = false;
        lastSyncedSignatureRef.current = '';

        const trueLifetime = Math.max(lifetimeTotalCount, masterGrandTotal);
        if (oldEmail) {
          saveAccountToRegistry({
            ...userProfile,
            isSignedIn: false,
          });
          const allAamal = getAllAamalLogs();
          await saveUserDataToCloud(
            oldEmail,
            userProfile,
            zikrs,
            historySessions,
            trueLifetime,
            settings,
            allAamal
          ).catch(() => {});
        }
        logoutServerSession().catch(() => {});
        signOutFirebaseUser().catch(() => {});
        try {
          sessionStorage.removeItem('zikrmate_admin_session_auth');
          localStorage.removeItem('zikrmate_admin_session_auth');
        } catch {}

        setUserProfile(updated);
        const freshZikrs = DEFAULT_ZIKRS.map((item, idx) => ({
          ...item,
          count: 0,
          target: getTargetForZikrMode(item, refreshMode, idx),
          updatedAt: Date.now(),
        }));
        aamalHistorySumRef.current = 0;
        setZikrs(freshZikrs);
        setLifetimeTotalCount(0);
        setHistorySessions([]);
        setDailyTotalState(0);

        clearAllAamalLogs();
        resetTodayDhikrTotal(getTodayDateKey());
        try {
          localStorage.setItem('zikrmate_user_profile', JSON.stringify(updated));
          localStorage.setItem('zikrmate_explicitly_logged_out', 'true');
          localStorage.removeItem('zikrmate_active_data_owner');
          localStorage.removeItem('noor_zikr_items');
          localStorage.removeItem('noor_zikr_history');
          localStorage.setItem('zikrmate_lifetime_total_count', '0');
          localStorage.removeItem('zikrmate_active_zikrs_backup');
        } catch {}

        showToast(
          selectedLanguage === 'bn'
            ? 'লগআউট সম্পন্ন হয়েছে। আপনার ডাটা ক্লাউডে সুরক্ষিত আছে এবং স্ক্রিন কাউন্টার ০ করা হয়েছে।'
            : 'Logged out successfully. Your data is safe in the cloud and screen counters were reset to 0.'
        );
        return;
      }

      // 2. Handle LOGIN or SWITCHING ACCOUNT (strict per-user isolation + Cloud/Server merge!)
      if (isLoginOrSwitch && newEmail) {
        if (cloudSyncDebounceRef.current) clearTimeout(cloudSyncDebounceRef.current);
        isCloudSyncReadyRef.current = false;
        isApplyingRemoteUpdateRef.current = true;
        lastSyncedSignatureRef.current = '';

        // Preserve outgoing signed-in user's latest data before clearing local cache
        if (wasSignedIn && oldEmail && oldEmail !== newEmail) {
          const oldLifetime = Math.max(lifetimeTotalCount, masterGrandTotal);
          saveAccountToRegistry({ ...userProfile, isSignedIn: false });
          await saveUserDataToCloud(
            oldEmail,
            userProfile,
            zikrs,
            historySessions,
            oldLifetime,
            settings,
            getAllAamalLogs()
          ).catch(() => {});
        }

        // Purge prior active user's local storage & memory state immediately before loading target user
        const zeroedZikrs = DEFAULT_ZIKRS.map((item, idx) => ({
          ...item,
          count: 0,
          target: getTargetForZikrMode(item, refreshMode, idx),
          updatedAt: Date.now(),
        }));
        aamalHistorySumRef.current = 0;
        setZikrs(zeroedZikrs);
        setHistorySessions([]);
        setLifetimeTotalCount(0);
        setDailyTotalState(0);
        clearAllAamalLogs();
        resetTodayDhikrTotal(getTodayDateKey());
        try {
          localStorage.removeItem('zikrmate_explicitly_logged_out');
          localStorage.setItem('zikrmate_active_data_owner', newEmail);
          localStorage.removeItem('noor_zikr_items');
          localStorage.removeItem('noor_zikr_history');
          localStorage.setItem('zikrmate_lifetime_total_count', '0');
          localStorage.removeItem('zikrmate_active_zikrs_backup');
        } catch {}

        setUserProfile(updated);
        try {
          localStorage.setItem('zikrmate_user_profile', JSON.stringify(updated));
        } catch {}
        saveAccountToRegistry(updated);
        navigateToMyAccount('profile');

        // Fetch cloud + server DB data strictly for newEmail and merge deterministically with preloadedCloudData
        const cloudData = await loadUserDataFromCloud(newEmail);
        let resolvedCloudData: CloudZikrState | null = cloudData;
        if (cloudData?.foundInCloud && preloadedCloudData?.foundInCloud) {
          resolvedCloudData = await mergeCloudZikrStates(cloudData, preloadedCloudData);
        } else if (preloadedCloudData?.foundInCloud) {
          resolvedCloudData = preloadedCloudData;
        }

        if (resolvedCloudData && resolvedCloudData.foundInCloud) {
          applyCloudDataToState(resolvedCloudData, true, true, true);
          if (
            preloadedCloudData?.foundInCloud &&
            (!cloudData?.foundInCloud ||
              (preloadedCloudData.lifetimeTotalCount || 0) > (cloudData?.lifetimeTotalCount || 0))
          ) {
            saveUserDataToCloud(
              newEmail,
              updated,
              resolvedCloudData.zikrs || [],
              resolvedCloudData.history || [],
              resolvedCloudData.lifetimeTotalCount || 0,
              (resolvedCloudData.settings as AppSettings) || settings,
              resolvedCloudData.aamalLogs || {}
            ).catch(() => {});
          }
          showToast(
            selectedLanguage === 'bn'
              ? `✨ স্বাগতম ${updated.name || 'ইউজার'}! আপনার আলাদা অ্যাকাউন্ট ডাটা ও রিপোর্ট লোড হয়েছে।`
              : `✨ Welcome ${updated.name || 'User'}! Your separate account data & report have been loaded.`
          );
          return;
        } else {
          // Brand new account: initialize with fresh zero state (all zikrs & aamal strictly 0)
          await initializeFreshZeroUserState(updated);
          return;
        }
      }

      setUserProfile(updated);
      try {
        localStorage.setItem('zikrmate_user_profile', JSON.stringify(updated));
      } catch {}

      // 3. Same user profile edits (e.g. updating name, avatar photo, settings)
      if (updated.isSignedIn && newEmail) {
        saveAccountToRegistry(updated);
        await Promise.all([
          saveServerProfile({
            name: updated.name,
            photo: updated.photoUrl,
            preferences: { location: updated.location },
          }).catch(() => {}),
          saveUserDataToCloud(
            newEmail,
            updated,
            zikrs,
            historySessions,
            lifetimeTotalCount,
            settings,
            getAllAamalLogs()
          ).catch(() => {}),
        ]);
        showToast(
          selectedLanguage === 'bn'
            ? '✓ প্রোফাইল তথ্য ক্লাউডে সফলভাবে সংরক্ষিত হয়েছে!'
            : '✓ Profile information saved to the cloud!'
        );
      }
    } catch (e) {
      console.error('Error in handleUpdateProfile:', e);
    }
  };

  const userProfileRef = useRef(userProfile);
  const handleUpdateProfileRef = useRef(handleUpdateProfile);
  useEffect(() => {
    userProfileRef.current = userProfile;
    handleUpdateProfileRef.current = handleUpdateProfile;
  });

  useEffect(() => {
    try {
      localStorage.setItem('zikrmate_user_profile', JSON.stringify(userProfile));
      if (userProfile.isSignedIn && userProfile.emailOrPhone && !userProfile.emailOrPhone.startsWith('guest_')) {
        saveAccountToRegistry(userProfile);
      }
    } catch {}
  }, [userProfile]);

  // Modals state
  const [isZikrModalOpen, setIsZikrModalOpen] = useState(() => initialRoute.appOverlay === 'zikr-add');
  const [zikrToEdit, setZikrToEdit] = useState<ZikrItem | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isHistoryReportModalOpen, setIsHistoryReportModalOpen] = useState(
    () => initialRoute.appOverlay === 'history-report'
  );
  const [isStandaloneModalOpen, setIsStandaloneModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Wake lock sentinel ref
  const wakeLockRef = useRef<any>(null);

  // Save zikrs to localStorage on every change and sync with today's Aamal day log
  useEffect(() => {
    try {
      localStorage.setItem('noor_zikr_items', JSON.stringify(zikrs));
      syncTodayAamalWithLiveZikrs(zikrs);
    } catch (e: any) {
      try {
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && (k.startsWith('zikrmate_cloud_cache_') || k.startsWith('noor_quran_cache_') || k.includes('backup'))) {
            localStorage.removeItem(k);
          }
        }
        localStorage.setItem('noor_zikr_items', JSON.stringify(zikrs));
      } catch (inner) {
        console.error('Failed to save zikrs to localStorage even after pruning', inner);
      }
    }
  }, [zikrs]);

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('noor_zikr_history', JSON.stringify(historySessions));
    } catch (e) {
      console.error('Failed to save history to localStorage', e);
    }
  }, [historySessions]);

  // Save settings and sync body classes
  useEffect(() => {
    try {
      localStorage.setItem('noor_zikr_settings', JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
    const isDay = settings.themeMode === 'day';
    document.documentElement.dataset.appTheme = settings.theme || 'emerald';
    document.body.classList.toggle('theme-day', isDay);
    document.body.classList.toggle('theme-night', !isDay);
    document.documentElement.classList.toggle('dark', !isDay);
    document.body.classList.toggle('dark', !isDay);
  }, [settings]);

  // Dedicated State for Today's Dhikr Count (Resets to 0 on a new day or when reset)
  const [dailyTotalState, setDailyTotalState] = useState<number>(() => {
    let isSignedIn = false;
    try {
      const p = localStorage.getItem('zikrmate_user_profile');
      if (p) isSignedIn = Boolean(JSON.parse(p)?.isSignedIn);
    } catch {}

    // For unauthenticated guest visitors, today's count starts strictly at 0
    if (!isSignedIn) {
      return 0;
    }

    const todayKey = getTodayDateKey();
    const lastActiveDate = localStorage.getItem('zikrmate_last_active_date_key');
    if (lastActiveDate && lastActiveDate !== todayKey) {
      return 0;
    }
    return getTodayDhikrTotal(todayKey);
  });

  const dailyTotal = dailyTotalState;

  // Auto-Refresh Effect based on refreshMode (fard, maghrib, manual) & Calendar Day Transitions
  useEffect(() => {
    const checkAutoRefresh = () => {
      try {
        const currentSegment = getCurrentPrayerSegmentDetails();
        setCurrentPrayerSegment(currentSegment);
        const now = Date.now();
        const todayKey = currentSegment.calendarDateKey;
        const lastActiveDate = localStorage.getItem('zikrmate_last_active_date_key');

        // 1. Calendar Day Transition (00:00 midnight)
        if (lastActiveDate && lastActiveDate !== todayKey) {
          localStorage.setItem('zikrmate_last_active_date_key', todayKey);
          setDailyTotalState(0);
          resetTodayDhikrTotal(todayKey);
        } else if (!lastActiveDate) {
          localStorage.setItem('zikrmate_last_active_date_key', todayKey);
        }

        // 2. Mode: Every Fard Salah (Every fard prayer transition / window end)
        if (refreshMode === 'fard') {
          const lastFardSegment = localStorage.getItem('zikrmate_last_active_fard_segment');

          if (!lastFardSegment) {
            localStorage.setItem('zikrmate_last_active_fard_segment', currentSegment.segmentKey);
          } else if (lastFardSegment !== currentSegment.segmentKey) {
            // Previous fard prayer window or Duha period has ended!
            localStorage.setItem('zikrmate_last_active_fard_segment', currentSegment.segmentKey);
            const hasCounts = zikrsRef.current.some((z) => z.count > 0);
            if (hasCounts) {
              lastLocalActionTimestampRef.current = now;
              localStorage.setItem('zikrmate_last_reset_timestamp', String(now));
              const zeroedZikrs = zikrsRef.current.map((z) => ({ ...z, count: 0, updatedAt: now }));
              setZikrs(zeroedZikrs);
              try {
                localStorage.setItem('noor_zikr_items', JSON.stringify(zeroedZikrs));
                localStorage.removeItem('zikrmate_active_zikrs_backup');
              } catch {}

              const curDevId = getDeviceId();
              const targetKey = userProfile.isSignedIn && userProfile.emailOrPhone
                ? userProfile.emailOrPhone.trim().toLowerCase()
                : `guest_${curDevId}`;
              saveUserDataToCloud(targetKey, userProfile, zeroedZikrs, historySessions, lifetimeTotalCountRef.current, settings, getAllAamalLogs()).catch(() => {});

              lastSyncedSignatureRef.current = getStateSignature(zeroedZikrs, historySessions, lifetimeTotalCountRef.current, userProfile, settings);

              showToast(
                selectedLanguage === 'bn'
                  ? '🕌 ফরজ নামাজের পর সকল যিকির কাউন্টার ০ করা হয়েছে!'
                  : '🕌 Counters reset to 0 after Fard prayer!'
              );
            }
          }
        }

        // 3. Mode: Daily After Maghrib
        else if (refreshMode === 'maghrib') {
          const lastMaghribDay = localStorage.getItem('zikrmate_last_maghrib_day');

          if (!lastMaghribDay) {
            localStorage.setItem('zikrmate_last_maghrib_day', currentSegment.islamicDayKey);
          } else if (lastMaghribDay !== currentSegment.islamicDayKey) {
            // Maghrib time entered! New Islamic day begins!
            localStorage.setItem('zikrmate_last_maghrib_day', currentSegment.islamicDayKey);
            const hasCounts = zikrsRef.current.some((z) => z.count > 0);
            if (hasCounts) {
              lastLocalActionTimestampRef.current = now;
              localStorage.setItem('zikrmate_last_reset_timestamp', String(now));
              const zeroedZikrs = zikrsRef.current.map((z) => ({ ...z, count: 0, updatedAt: now }));
              setZikrs(zeroedZikrs);
              try {
                localStorage.setItem('noor_zikr_items', JSON.stringify(zeroedZikrs));
                localStorage.removeItem('zikrmate_active_zikrs_backup');
              } catch {}

              const curDevId = getDeviceId();
              const targetKey = userProfile.isSignedIn && userProfile.emailOrPhone
                ? userProfile.emailOrPhone.trim().toLowerCase()
                : `guest_${curDevId}`;
              saveUserDataToCloud(targetKey, userProfile, zeroedZikrs, historySessions, lifetimeTotalCountRef.current, settings, getAllAamalLogs()).catch(() => {});

              lastSyncedSignatureRef.current = getStateSignature(zeroedZikrs, historySessions, lifetimeTotalCountRef.current, userProfile, settings);

              showToast(
                selectedLanguage === 'bn'
                  ? '🌅 মাগরিবের ওয়াক্ত হওয়ায় সকল যিকির কাউন্টার ০ করা হয়েছে!'
                  : '🌅 Counters reset to 0 at Maghrib prayer time!'
              );
            }
          }
        }
      } catch (e) {
        console.error('Error checking auto-refresh:', e);
      }
    };

    checkAutoRefresh();
    const interval = setInterval(checkAutoRefresh, 10000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkAutoRefresh();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', checkAutoRefresh);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', checkAutoRefresh);
    };
  }, [refreshMode, selectedLanguage]);

  // Handle Refresh Mode switch by user
  const handleRefreshModeChange = (newMode: ZikrRefreshMode) => {
    setRefreshMode(newMode);
    try {
      localStorage.setItem('zikrmate_refresh_mode', newMode);
    } catch {}

    setZikrs((prev) => {
      const updatedList = prev.map((item, idx) => {
        const is11or12 =
          item.id === 'dua_yunus' ||
          item.id === 'lailaha_illallahu_wahdahu' ||
          idx === 10 ||
          idx === 11;

        const fardTarget = is11or12 ? 20 : 100;
        const maghribTarget = is11or12 ? 100 : 500;
        const manualTarget = is11or12 ? 200 : 1000;

        const updatedItem = {
          ...item,
          fardTarget,
          maghribTarget,
          manualTarget,
        };

        const newTarget = getTargetForZikrMode(updatedItem, newMode, idx);

        return {
          ...updatedItem,
          target: newTarget,
          updatedAt: Date.now(),
        };
      });

      try {
        localStorage.setItem('noor_zikr_items', JSON.stringify(updatedList));
      } catch {}

      return updatedList;
    });

    const modeLabels: Record<ZikrRefreshMode, { bn: string; en: string }> = {
      fard: {
        bn: 'রিফ্রেশ মোড: প্রত্যেক ফরজ নামাজ (টার্গেট: ১-১০ নং ১০০ বার, ১১-১২ নং ২০ বার)',
        en: 'Refresh Mode: Every Fard Salah (Target 1-10: 100x, 11-12: 20x)',
      },
      maghrib: {
        bn: 'রিফ্রেশ মোড: প্রতিদিন মাগরিবের পর (টার্গেট: ১-১০ নং ৫০০ বার, ১১-১২ নং ১০০ বার)',
        en: 'Refresh Mode: Daily After Maghrib (Target 1-10: 500x, 11-12: 100x)',
      },
      manual: {
        bn: 'রিফ্রেশ মোড: ম্যানুয়ালি (টার্গেট: ১-১০ নং ১০০০ বার, ১১-১২ নং ২০০ বার)',
        en: 'Refresh Mode: Manually (Target 1-10: 1000x, 11-12: 200x)',
      },
    };
    showToast(modeLabels[newMode][selectedLanguage === 'bn' ? 'bn' : 'en']);
  };

  // Manual counter refresh button handler
  const handleManualCounterRefresh = () => {
    setConfirmDialog({
      isOpen: true,
      title: selectedLanguage === 'bn' ? 'সব কাউন্টার ০ করুন' : 'Reset All Counters',
      message: selectedLanguage === 'bn'
        ? 'আপনি কি নিশ্চিত যে সমস্ত যিকির কাউন্টার ও আজকের গণনা ০ করতে চান? (আপনার মাস্টার টোটাল এবং হিস্ট্রি সুরক্ষিত থাকবে)'
        : 'Are you sure you want to reset all individual Zikr counters and today\'s count to 0? (Master total and history will remain safe)',
      confirmLabel: selectedLanguage === 'bn' ? 'হ্যাঁ, ০ করুন' : 'Yes, Reset to 0',
      isDanger: false,
      onConfirm: async () => {
        const now = Date.now();
        lastLocalActionTimestampRef.current = now;
        localStorage.setItem('zikrmate_last_reset_timestamp', String(now));
        try {
          localStorage.removeItem('zikrmate_active_zikrs_backup');
        } catch {}

        const zeroed = zikrs.map((item) => ({ ...item, count: 0, updatedAt: now }));
        setZikrs(zeroed);
        resetTodayDhikrTotal();
        setDailyTotalState(0);

        try {
          localStorage.setItem('noor_zikr_items', JSON.stringify(zeroed));
        } catch {}

        const curDevId = getDeviceId();
        const targetKey = userProfile.isSignedIn && userProfile.emailOrPhone
          ? userProfile.emailOrPhone.trim().toLowerCase()
          : `guest_${curDevId}`;

        saveUserDataToCloud(
          targetKey,
          userProfile,
          zeroed,
          historySessions,
          lifetimeTotalCount,
          settings,
          getAllAamalLogs()
        ).catch(() => {});

        lastSyncedSignatureRef.current = getStateSignature(zeroed, historySessions, lifetimeTotalCount, userProfile, settings);

        if (settings.vibrationEnabled) soundHaptics.vibrate(50);
        if (settings.soundEnabled) soundHaptics.playReset();
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        showToast(selectedLanguage === 'bn' ? 'সকল যিকির কাউন্টার ০ করা হয়েছে' : 'All Zikr counters reset to 0');
      },
    });
  };


  // Screen Awake Lock management
  useEffect(() => {
    const requestWakeLock = async () => {
      if ('wakeLock' in navigator && settings.screenAwake) {
        try {
          wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
        } catch {
          // Ignored
        }
      } else if (wakeLockRef.current) {
        try {
          await wakeLockRef.current.release();
          wakeLockRef.current = null;
        } catch {}
      }
    };
    requestWakeLock();
  }, [settings.screenAwake]);


  // Completed Goals Count
  const completedGoals = useMemo(() => {
    return zikrs.filter((z) => z.target && z.target > 0 && z.count >= z.target).length;
  }, [zikrs]);

  // Toast feedback helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Toggle Day and Night Mode
  const handleToggleThemeMode = () => {
    const newMode: ThemeMode = settings.themeMode === 'day' ? 'night' : 'day';
    setSettings((prev) => ({ ...prev, themeMode: newMode }));
    if (settings.soundEnabled) soundHaptics.playTap();
    showToast(newMode === 'night' ? 'Switched to Black Type Theme 🌙' : 'Switched to Light Mint Theme ☀️');
  };

  // Sound toggle
  const handleToggleSound = () => {
    const nextVal = !settings.soundEnabled;
    setSettings((prev) => ({ ...prev, soundEnabled: nextVal }));
    showToast(nextVal ? 'Sound effects enabled' : 'Muted audio');
  };

  // Vibration toggle
  const handleToggleVibration = () => {
    const nextVal = !settings.vibrationEnabled;
    setSettings((prev) => ({ ...prev, vibrationEnabled: nextVal }));
    if (nextVal && navigator.vibrate) navigator.vibrate(50);
    showToast(nextVal ? 'Vibration enabled' : 'Vibration disabled');
  };

  // Increment Zikr
  const handleIncrement = (id: string) => {
    lastSyncedSignatureRef.current = '';
    const targetZikr = zikrs.find((item) => item.id === id);
    if (!targetZikr) return;

    const newCount = targetZikr.count + 1;
    const isGoalJustReached = targetZikr.target && newCount === targetZikr.target;
    const now = Date.now();

    const curSeg = getCurrentPrayerSegmentDetails(new Date(now));
    localStorage.setItem('zikrmate_last_active_fard_segment', curSeg.segmentKey);
    localStorage.setItem('zikrmate_last_maghrib_day', curSeg.islamicDayKey);
    localStorage.setItem('zikrmate_last_active_date_key', curSeg.calendarDateKey);
    lastLocalActionTimestampRef.current = now;

    setZikrs((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: newCount, updatedAt: now } : item
      )
    );

    // Increment today's daily count
    setDailyTotalState((prev) => prev + 1);

    // Increment Lifetime Grand Total
    setLifetimeTotalCount((prev) => prev + 1);

    // Permanently record in today's Aamal Tracker History (persists even if zikr counter is reset)
    recordZikrIncrementInAamal(targetZikr, 1, curSeg.calendarDateKey);

    if (settings.vibrationEnabled) {
      if (isGoalJustReached) {
        soundHaptics.triggerVibration('target');
      } else {
        soundHaptics.triggerVibration('tap');
      }
    }

    if (settings.soundEnabled) {
      if (isGoalJustReached) {
        soundHaptics.playMilestone();
      } else {
        soundHaptics.playTap();
      }
    }

    if (isGoalJustReached) {
      import('canvas-confetti').then((module) => {
        const confettiFn = (module.default ?? module) as unknown as (opts?: Record<string, unknown>) => void;
        if (typeof confettiFn === 'function') {
          confettiFn({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#006747', '#10b981', '#f59e0b', '#10b981'],
          });
        }
      }).catch(() => {});
      showToast(`Mabrook! Goal completed for ${targetZikr.name}!`);
    }
  };

  // Decrement Zikr
  const handleDecrement = (id: string) => {
    lastSyncedSignatureRef.current = '';
    const targetZikr = zikrs.find((item) => item.id === id);
    if (!targetZikr || targetZikr.count <= 0) return;

    const now = Date.now();
    lastLocalActionTimestampRef.current = now;

    setZikrs((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, count: Math.max(0, item.count - 1), updatedAt: now }
          : item
      )
    );

    setDailyTotalState((prev) => Math.max(0, prev - 1));
    setLifetimeTotalCount((prev) => Math.max(0, prev - 1));

    if (settings.vibrationEnabled) soundHaptics.vibrate(30);
    if (settings.soundEnabled) soundHaptics.playTap();
  };

  // Move Zikr up/down
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setZikrs((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index - 1];
      copy[index - 1] = temp;
      return copy;
    });
  };

  const handleMoveDown = (index: number) => {
    if (index >= zikrs.length - 1) return;
    setZikrs((prev) => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index + 1];
      copy[index + 1] = temp;
      return copy;
    });
  };

  // Confirmation modal dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    isDanger: boolean;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmLabel: 'Confirm',
    isDanger: false,
    onConfirm: () => {},
  });

  // Register top-level modals for step-by-step hardware & Escape Back handling
  useBackLayer(
    isProfileModalOpen,
    () => setIsProfileModalOpen(false),
    'profile-modal',
    buildAccountPath({ tab: profileModalTab })
  );
  useBackLayer(isAdminPanelOpen, () => setIsAdminPanelOpen(false), 'admin-panel-modal', '/admin');
  useBackLayer(isAssistantOpen, () => setIsAssistantOpen(false), 'ai-assistant');
  useBackLayer(isZikrModalOpen, () => setIsZikrModalOpen(false), 'zikr-modal', '/zikr/add');
  useBackLayer(isHistoryReportModalOpen, () => setIsHistoryReportModalOpen(false), 'history-report-modal', '/zikr/report');
  useBackLayer(isStandaloneModalOpen, () => setIsStandaloneModalOpen(false), 'standalone-export-modal');
  useBackLayer(
    confirmDialog.isOpen,
    () => setConfirmDialog((prev) => ({ ...prev, isOpen: false })),
    'confirm-dialog'
  );

  const handleNavigateFromAssistant = (rawModuleId: string) => {
    try {
      window.dispatchEvent(new CustomEvent('zikrplus-close-submodals'));
    } catch {}
    const normalized = rawModuleId === 'arober_gotro' ? 'araber_gotro' : rawModuleId;
    if (normalized === 'saved' || normalized === 'my_account' || normalized === 'arabian_map') {
      setOtherInitialSub(normalized);
      setOtherNavTick((t) => t + 1);
      if (activeModule !== 'other') {
        handleNavigate('other');
      } else {
        if (settings.soundEnabled) soundHaptics.playTap();
        pushAppHistoryState({ appModule: 'other', appSub: normalized });
      }
      return;
    }
    const validModules: NavModule[] = [
      'zikir_counter', 'quran', 'salat_time', 'namaj', 'aamal_tracker', 'other',
      'kitab', 'hadith', 'dua', 'tablig', 'prophets_25', 'allah_names',
      'hajj_checklist', 'umrah_guide', 'hajj_route_map', 'hajj_essentials',
      'history_timeline', 'hayatus_sahaba', 'islamic_history_wars',
      'seerat_un_nabi', 'araber_gotro', 'nobi_24_hours', 'daily_sunnah',
    ];
    if (validModules.includes(normalized as NavModule)) {
      if (normalized === activeModule && normalized !== 'other') {
        setOtherNavTick((t) => t + 1);
        if (settings.soundEnabled) soundHaptics.playTap();
      } else {
        handleNavigate(normalized as NavModule);
      }
    } else {
      handleNavigate('other');
    }
  };

  // Reset single Zikr
  const handleConfirmResetIndividual = (zikr: ZikrItem) => {
    setConfirmDialog({
      isOpen: true,
      title: `Reset ${zikr.name}?`,
      message: `Are you sure you want to reset the count of "${zikr.name}" from ${zikr.count} back to 0?`,
      confirmLabel: 'Reset to 0',
      isDanger: false,
      onConfirm: () => {
        lastSyncedSignatureRef.current = '';
        const now = Date.now();
        lastLocalActionTimestampRef.current = now;
        setZikrs((prev) =>
          prev.map((item) =>
            item.id === zikr.id ? { ...item, count: 0, updatedAt: now } : item
          )
        );
        if (settings.vibrationEnabled) soundHaptics.vibrate(60);
        if (settings.soundEnabled) soundHaptics.playReset();
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        showToast(`Reset ${zikr.name} to 0`);
      },
    });
  };

  // Delete Zikr
  const handleConfirmDelete = (zikr: ZikrItem) => {
    setConfirmDialog({
      isOpen: true,
      title: `Delete ${zikr.name}?`,
      message: `This will permanently remove "${zikr.name}" (Count: ${zikr.count}) from your counters.`,
      confirmLabel: 'Delete Forever',
      isDanger: true,
      onConfirm: () => {
        lastSyncedSignatureRef.current = '';
        setZikrs((prev) => prev.filter((item) => item.id !== zikr.id));
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        showToast(`Deleted ${zikr.name}`);
      },
    });
  };

  // Global Reset
  const handleGlobalReset = () => {
    setConfirmDialog({
      isOpen: true,
      title: selectedLanguage === 'bn' ? 'সব কাউন্টার রিসেট (রিসেট অল)' : 'Global Counter Reset',
      message:
        selectedLanguage === 'bn'
          ? `আপনি কি নিশ্চিত যে সকল কাউন্টার, আজকের গণনা ও সর্বমোট গণনা (${lifetimeTotalCount.toLocaleString()}) রিসেট করতে চান?`
          : `Are you sure you want to reset all counters, today's total, and grand total (${lifetimeTotalCount.toLocaleString()}) back to 0?`,
      confirmLabel: selectedLanguage === 'bn' ? 'হ্যাঁ, সব ০ করুন' : 'Yes, Reset All to 0',
      isDanger: true,
      onConfirm: async () => {
        const now = Date.now();
        lastLocalActionTimestampRef.current = now;
        localStorage.setItem('zikrmate_last_reset_timestamp', String(now));
        const zeroed = zikrs.map((item) => ({ ...item, count: 0, updatedAt: now }));
        setZikrs(zeroed);
        setLifetimeTotalCount(0);
        resetTodayDhikrTotal();
        setDailyTotalState(0);
        try {
          localStorage.setItem('noor_zikr_items', JSON.stringify(zeroed));
          localStorage.removeItem('zikrmate_active_zikrs_backup');
        } catch {}

        const curDevId = getDeviceId();
        const targetKey = userProfile.isSignedIn && userProfile.emailOrPhone
          ? userProfile.emailOrPhone.trim().toLowerCase()
          : `guest_${curDevId}`;

        saveUserDataToCloud(
          targetKey,
          userProfile,
          zeroed,
          historySessions,
          0,
          settings,
          getAllAamalLogs()
        ).catch(() => {});

        lastSyncedSignatureRef.current = getStateSignature(zeroed, historySessions, 0, userProfile, settings);

        if (settings.vibrationEnabled) soundHaptics.vibrate([70, 50, 70]);
        if (settings.soundEnabled) soundHaptics.playReset();
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        showToast('All counters & Grand Total reset to 0');
      },
    });
  };

  // Save current counts to History archive
  const handleSaveSession = () => {
    if (dailyTotal === 0 && lifetimeTotalCount === 0) {
      showToast('Cannot save empty session (Total is 0)');
      return;
    }

    const currentTotal = dailyTotal > 0 ? dailyTotal : lifetimeTotalCount;

    const newSession: HistorySession = {
      id: `session_${Date.now()}`,
      timestamp: Date.now(),
      dateStr: new Date().toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      totalCount: currentTotal,
      breakdown: zikrs.map((z) => ({
        name: z.name,
        count: z.count,
        target: z.target,
        arabic: z.arabic,
      })),
    };

    lastSyncedSignatureRef.current = '';
    setHistorySessions((prev) => [newSession, ...prev]);
    if (settings.soundEnabled) soundHaptics.playMilestone();
    showToast(`Saved session: ${currentTotal} total counts archived!`);
  };

  // Save Add/Edit Zikr
  const handleSaveZikr = (
    data: Omit<ZikrItem, 'id' | 'createdAt' | 'count' | 'updatedAt'>,
    id?: string
  ) => {
    lastSyncedSignatureRef.current = '';
    const now = Date.now();
    if (id) {
      setZikrs((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...data, updatedAt: now } : item
        )
      );
      showToast(`Updated "${data.name}"`);
    } else {
      const newZikr: ZikrItem = {
        ...data,
        id: `custom_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        count: 0,
        createdAt: now,
        updatedAt: now,
      };
      setZikrs((prev) => [...prev, newZikr]);
      showToast(`Added "${data.name}" to counters`);
    }
    setIsZikrModalOpen(false);
    setZikrToEdit(null);
  };

  // Restore Default Zikrs
  const handleRestoreDefaults = () => {
    setConfirmDialog({
      isOpen: true,
      title: 'Restore Default Counters',
      message: 'This will reset your counters list back to the authentic traditional Sunnah invocations.',
      confirmLabel: 'Restore Defaults',
      isDanger: false,
      onConfirm: () => {
        const restored = DEFAULT_ZIKRS.map((d, idx) => ({
          ...d,
          target: getTargetForZikrMode(d, refreshMode, idx),
        }));
        setZikrs(restored);
        try {
          localStorage.setItem('noor_zikr_items', JSON.stringify(restored));
        } catch {}
        setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        showToast('Restored default zikrs');
      },
    });
  };

  // Add Dua to Counters
  const handleAddDuaToCounters = (dua: DuaItem) => {
    const existing = zikrs.find(
      (z) => z.name.toLowerCase() === dua.title.toLowerCase() || z.arabic === dua.arabic
    );
    if (existing) {
      showToast(`"${dua.title}" is already in your counters!`);
      setActiveModule('zikir_counter');
      return;
    }

    const now = Date.now();
    const newZikr: ZikrItem = {
      id: `dua_${dua.id}_${now}`,
      name: dua.title,
      arabic: dua.arabic,
      transliteration: dua.transliteration,
      meaning: dua.translation,
      count: 0,
      target: dua.suggestedCount || 33,
      createdAt: now,
      updatedAt: now,
    };

    setZikrs((prev) => [...prev, newZikr]);
    if (settings.soundEnabled) soundHaptics.playMilestone();
    showToast(`Added "${dua.title}" to counters!`);
    setActiveModule('zikir_counter');
  };

  // PDF Export - Opens the Comprehensive Multi-Period Report Generator (1 Day / 1 Month / 4 Months / 1 Year / 10 Years)
  const handleExportPdf = () => {
    setIsHistoryReportModalOpen(true);
    if (settings.soundEnabled) soundHaptics.playTap();
  };

  // Primary 5 module items metadata (Zikir Counter, Quran, Salat Time, Aamal Tracker, Other)
  const otherModules: NavModule[] = [
    'other',
    'daily_sunnah',
    'nobi_24_hours',
    'seerat_un_nabi',
    'hayatus_sahaba',
    'islamic_history_wars',
    'dua',
    'hadith',
    'kitab',
    'hajj_checklist',
    'umrah_guide',
    'hajj_route_map',
    'hajj_essentials',
    'tablig',
    'prophets_25',
    'allah_names',
    'history_timeline',
    'araber_gotro',
    'home_widgets',
  ];
  const isOtherActive = otherModules.includes(activeModule);

  const isDay = settings.themeMode === 'day';

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 pb-8 selection:bg-[var(--app-primary,#006A4E)] selection:text-white ${
        isDay ? 'bg-[var(--app-canvas,#f3faf6)] text-slate-900' : 'bg-[var(--app-dark-canvas,#03171b)] text-[#e6f4f2]'
      }`}
    >
      {/* Top Header */}
      <Header
        activeModule={activeModule}
        onModuleChange={handleNavigate}
        soundEnabled={settings.soundEnabled}
        onToggleSound={handleToggleSound}
        themeMode={settings.themeMode}
        onToggleThemeMode={handleToggleThemeMode}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={(lang) => {
          setSelectedLanguage(lang);
          const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === lang);
          showToast(lang === 'bn' ? `ভাষা পরিবর্তন: ${langObj?.label || lang}` : `Language changed: ${langObj?.label || lang}`);
        }}
        onExportPdf={handleExportPdf}
        isExportingPdf={isExportingPdf}
        onOpenStandaloneModal={() => setIsStandaloneModalOpen(true)}
        userProfile={userProfile}
        onOpenProfile={(tab = 'profile') => handleOpenProfileModal(tab)}
      />

      {/* Toast Notification Popup */}
      {toastMessage && (
        <div
          className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl text-xs font-bold shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2 border ${
            isDay
              ? 'bg-[var(--app-primary,#006A4E)] text-white border-white/25'
              : 'bg-[var(--app-dark-surface,#061f24)] text-[var(--app-primary-light,#6ee7b7)] border-[var(--app-dark-border,#184850)] shadow-black/80'
          }`}
        >
          <BookmarkCheck className="w-4 h-4 text-[var(--app-primary-light,#6ee7b7)]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-2 sm:px-3.5 py-2.5 sm:py-3.5 pb-24 sm:pb-20 space-y-4">

        {/* 1. ZIKIR COUNTER VIEW (HOME PAGE) */}
        <ErrorBoundary resetKey={`${activeModule}_${otherNavTick}`}>
        {activeModule === 'zikir_counter' && (
          <div key="zikir_counter" className="animate-view-entrance">
            <ZikirCounterView
              masterTotal={masterGrandTotal}
              dailyTotal={dailyTotal}
              zikrs={zikrs}
              completedGoals={completedGoals}
              refreshMode={refreshMode}
              currentPrayerSegment={currentPrayerSegment}
              onRefreshModeChange={handleRefreshModeChange}
              onManualCounterRefresh={handleManualCounterRefresh}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onReset={handleConfirmResetIndividual}
              onDelete={handleConfirmDelete}
              onEdit={(item) => {
                setZikrToEdit(item);
                setIsZikrModalOpen(true);
              }}
              onMoveUp={handleMoveUp}
              onMoveDown={handleMoveDown}
              onGlobalReset={handleGlobalReset}
              onSaveSession={handleSaveSession}
              onOpenAddModal={() => {
                setZikrToEdit(null);
                setIsZikrModalOpen(true);
              }}
              onRestoreDefaults={handleRestoreDefaults}
              onExportPdf={handleExportPdf}
              isExportingPdf={isExportingPdf}
              themeMode={settings.themeMode}
              selectedLanguage={selectedLanguage}
              soundEnabled={settings.soundEnabled}
              onOpenInstallModal={() => setIsStandaloneModalOpen(true)}
              onOpenSalat={() => handleNavigate('salat_time')}
            />
          </div>
        )}

        {/* 2. QURAN VIEW */}
        {activeModule === 'quran' && (
          <div key="quran" className="animate-view-entrance">
            <React.Suspense fallback={<AppViewLoadingFallback isDay={isDay} isBn={selectedLanguage === 'bn'} />}>
              <QuranView
                soundEnabled={settings.soundEnabled}
                themeMode={settings.themeMode}
                selectedLanguage={selectedLanguage}
                onSelectLanguage={setSelectedLanguage}
                voiceGender={settings.voiceGender || 'male'}
                onUpdateVoiceGender={(gender) => setSettings((prev) => ({ ...prev, voiceGender: gender }))}
              />
            </React.Suspense>
          </div>
        )}

        {/* 3. SALAT TIME VIEW */}
        {activeModule === 'salat_time' && (
          <div key="salat_time" className="animate-view-entrance">
            <React.Suspense fallback={<AppViewLoadingFallback isDay={isDay} isBn={selectedLanguage === 'bn'} />}>
              <SalatTimeView
                soundEnabled={settings.soundEnabled}
                themeMode={settings.themeMode}
                selectedLanguage={selectedLanguage}
                onOpenWidgets={() => handleNavigate('home_widgets')}
                dailyTotal={dailyTotal}
                onNavigateModule={handleNavigate}
              />
            </React.Suspense>
          </div>
        )}

        {/* 3.1 NAMAJ VIEW (NAMAZ GUIDE, 5 PRAYERS BREAKDOWN, STEP-BY-STEP, DUAS & QAZA CALCULATOR) */}
        {activeModule === 'namaj' && (
          <div key="namaj" className="animate-view-entrance">
            <React.Suspense fallback={<AppViewLoadingFallback isDay={isDay} isBn={selectedLanguage === 'bn'} />}>
              <NamajView
                soundEnabled={settings.soundEnabled}
                themeMode={settings.themeMode}
                selectedLanguage={selectedLanguage}
                onNavigateToSalatTime={() => handleNavigate('salat_time')}
              />
            </React.Suspense>
          </div>
        )}

        {/* 4. AAMAL TRACKER VIEW */}
        {activeModule === 'aamal_tracker' && (
          <div key="aamal_tracker" className="animate-view-entrance">
            <React.Suspense fallback={<AppViewLoadingFallback isDay={isDay} isBn={selectedLanguage === 'bn'} />}>
              <AamalTrackerView
                soundEnabled={settings.soundEnabled}
                themeMode={settings.themeMode}
                selectedLanguage={selectedLanguage}
                userProfile={userProfile}
                liveZikrs={zikrs}
                historySessions={historySessions}
                masterTotal={masterGrandTotal}
              />
            </React.Suspense>
          </div>
        )}

        {/* 5. OTHER ISLAMIC HUB VIEW (DUA, HADITH, KITAB, DAILY TABLIG, ALLAH 99 NAMES, HAJJ & UMRAH, SETTINGS) */}
        {isOtherActive && (
          <div key="other_hub" className="animate-view-entrance">
            <React.Suspense fallback={<AppViewLoadingFallback isDay={isDay} isBn={selectedLanguage === 'bn'} />}>
              <OtherIslamicHubView
                onAddDuaToCounters={handleAddDuaToCounters}
                activeCounters={zikrs}
                soundEnabled={settings.soundEnabled}
                themeMode={settings.themeMode}
                selectedLanguage={selectedLanguage}
                onSelectLanguage={(lang) => {
                  setSelectedLanguage(lang);
                  const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === lang);
                  showToast(lang === 'bn' ? `ভাষা পরিবর্তন: ${langObj?.label || lang}` : `Language changed: ${langObj?.label || lang}`);
                }}
                settings={settings}
                onUpdateSettings={(newSettings) => setSettings((prev) => ({ ...prev, ...newSettings }))}
                onGlobalReset={handleGlobalReset}
                onRestoreDefaults={handleRestoreDefaults}
                onExportPdf={handleExportPdf}
                onOpenSettingsModal={() => handleOpenProfileModal('settings')}
                onNavigateToQuran={() => handleNavigate('quran')}
                onNavigateToNamaj={() => handleNavigate('namaj')}
                userProfile={userProfile}
                onUpdateProfile={handleUpdateProfile}
                onNavigateModule={handleNavigate}
                onToggleThemeMode={handleToggleThemeMode}
                onToggleSound={handleToggleSound}
                onToggleVibration={handleToggleVibration}
                onResetAllCounters={handleGlobalReset}
                onOpenStandaloneModal={() => setIsStandaloneModalOpen(true)}
                onCloudDataLoaded={handleCloudDataLoaded}
                onTriggerCloudSync={handleTriggerCloudSync}
                isSyncingCloud={isSyncingCloud}
                lastCloudSyncTimestamp={lastCloudSyncTimestamp}
                onOpenAdminPanel={
                  Boolean(
                    userProfile.isSignedIn &&
                    (userProfile.emailOrPhone || '').toLowerCase().trim() === 'mdmursalineparvez@gmail.com'
                  )
                    ? () => setIsAdminPanelOpen(true)
                    : undefined
                }
                historySessions={historySessions}
                lifetimeTotalCount={masterGrandTotal}
                dailyTotal={dailyTotal}
                completedGoals={completedGoals}
                onOpenWelcomeScreen={() => setShowFirstDownloadWelcome(true)}
                onOpenAssistant={() => setIsAssistantOpen(true)}
                onActiveSubChange={setCurrentOtherSub}
                onQuickIncrementZikr={handleIncrement}
                autoOpenAuth={autoOpenAuthModal}
                onAutoOpenAuthHandled={() => setAutoOpenAuthModal(false)}
                subSectionSyncKey={otherNavTick}
                initialAccountTab={otherAccountTab}
                initialAuthMode={initialAuthMode}
                initialSubSection={
                  activeModule === 'daily_sunnah'
                    ? 'daily_sunnah'
                    : activeModule === 'home_widgets'
                    ? 'home_widgets'
                    : activeModule === 'nobi_24_hours'
                    ? 'nobi_24_hours'
                    : activeModule === 'seerat_un_nabi'
                    ? 'seerat_un_nabi'
                    : activeModule === 'hayatus_sahaba'
                    ? 'hayatus_sahaba'
                    : activeModule === 'islamic_history_wars'
                    ? 'islamic_history_wars'
                    : activeModule === 'dua'
                    ? 'dua'
                    : activeModule === 'hadith'
                    ? 'hadith'
                    : activeModule === 'kitab'
                    ? 'kitab'
                    : activeModule === 'hajj_checklist'
                    ? 'hajj_checklist'
                    : activeModule === 'umrah_guide'
                    ? 'umrah_guide'
                    : activeModule === 'hajj_route_map'
                    ? 'hajj_route_map'
                    : activeModule === 'hajj_essentials'
                    ? 'hajj_essentials'
                    : activeModule === 'tablig'
                    ? 'tablig'
                    : activeModule === 'prophets_25'
                    ? 'prophets_25'
                    : activeModule === 'allah_names'
                    ? 'allah_names'
                    : activeModule === 'history_timeline'
                    ? 'history_timeline'
                    : activeModule === 'araber_gotro'
                    ? 'arober_gotro'
                    : otherInitialSub
                }
              />
            </React.Suspense>
          </div>
        )}
        </ErrorBoundary>
      </main>



      <React.Suspense fallback={null}>
        {/* Universal Text-Selection Highlighter (Works across Quran, Hadith, Dua, Stories & all views) */}
        <UniversalSelectionHighlighter
          activeModule={activeModule}
          themeMode={settings.themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={settings.soundEnabled}
          onHighlightSaved={(msg) => showToast(msg)}
        />

        {/* Universal Floating Scroll Navigator (Scroll To Top, Scroll To Bottom & Live Progress) */}
        <QuickScrollNavigator
          themeMode={settings.themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={settings.soundEnabled}
          activeModule={activeModule}
        />
      </React.Suspense>

      {/* Universal Bottom Dock across all pages & sub-pages */}
      {!(isAdminPanelOpen || isProfileModalOpen || isStandaloneModalOpen || showFirstDownloadWelcome) && (
        <BottomNav
          activeModule={activeModule}
          activeSubSection={activeModule === 'other' ? currentOtherSub : 'hub'}
          onModuleChange={handleNavigate}
          onNavigateAnyPage={handleNavigateFromAssistant}
          onOpenAddModal={() => {
            setZikrToEdit(null);
            setIsZikrModalOpen(true);
          }}
          onOpenAssistant={() => setIsAssistantOpen(true)}
          themeMode={settings.themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={settings.soundEnabled}
          counterBadge={dailyTotal || masterGrandTotal || 0}
        />
      )}

      <React.Suspense fallback={null}>
        {/* Add / Edit Zikr Modal */}
        {isZikrModalOpen && (
          <ZikrModal
            isOpen={isZikrModalOpen}
            zikrToEdit={zikrToEdit}
            onSave={handleSaveZikr}
            onClose={() => {
              setIsZikrModalOpen(false);
              setZikrToEdit(null);
            }}
          />
        )}

        {/* Confirmation Prompt Modal */}
        <ConfirmModal
          isOpen={confirmDialog.isOpen}
          title={confirmDialog.title}
          message={confirmDialog.message}
          confirmLabel={confirmDialog.confirmLabel}
          isDanger={confirmDialog.isDanger}
          onConfirm={confirmDialog.onConfirm}
          onCancel={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
        />

        {/* Standalone HTML & APK Guide Modal */}
        {isStandaloneModalOpen && (
          <StandaloneExportModal
            isOpen={isStandaloneModalOpen}
            onClose={() => setIsStandaloneModalOpen(false)}
            selectedLanguage={selectedLanguage}
          />
        )}

        {/* Multi-Period History & PDF Report Generator Modal (1 Day, 1 Month, 4 Months, 1 Year, 10 Years) */}
        {isHistoryReportModalOpen && (
          <HistoryReportModal
            isOpen={isHistoryReportModalOpen}
            onClose={() => setIsHistoryReportModalOpen(false)}
            soundEnabled={settings.soundEnabled}
            themeMode={settings.themeMode}
            selectedLanguage={selectedLanguage}
            userProfile={userProfile}
            liveZikrs={zikrs}
            historySessions={historySessions}
            masterTotal={masterGrandTotal}
          />
        )}

        {/* User Profile Account Modal (With Embedded Settings & Firebase Cloud Sync) */}
        {isProfileModalOpen && (
          <ProfileModal
            isOpen={isProfileModalOpen}
            onClose={() => setIsProfileModalOpen(false)}
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            onNavigateModule={setActiveModule}
            onOpenWidgets={() => {
              setIsProfileModalOpen(false);
              handleNavigate('home_widgets');
            }}
            autoOpenAuth={autoOpenAuthModal}
            onAutoOpenAuthHandled={() => setAutoOpenAuthModal(false)}
            initialAuthMode={initialAuthMode}
            themeMode={settings.themeMode}
            onToggleThemeMode={handleToggleThemeMode}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={(lang) => {
              setSelectedLanguage(lang);
              const langObj = SUPPORTED_LANGUAGES.find((l) => l.code === lang);
              showToast(lang === 'bn' ? `ভাষা পরিবর্তন: ${langObj?.label || lang}` : `Language changed: ${langObj?.label || lang}`);
            }}
            soundEnabled={settings.soundEnabled}
            onToggleSound={handleToggleSound}
            vibrationEnabled={settings.vibrationEnabled}
            onToggleVibration={handleToggleVibration}
            onExportPdf={handleExportPdf}
            onOpenStandaloneModal={() => setIsStandaloneModalOpen(true)}
            onResetAllCounters={handleGlobalReset}
            initialTab={profileModalTab}
            onCloudDataLoaded={handleCloudDataLoaded}
            onTriggerCloudSync={handleTriggerCloudSync}
            isSyncingCloud={isSyncingCloud}
            lastCloudSyncTimestamp={lastCloudSyncTimestamp}
            onOpenAdminPanel={
              Boolean(
                userProfile.isSignedIn &&
                (userProfile.emailOrPhone || '').toLowerCase().trim() === 'mdmursalineparvez@gmail.com'
              )
                ? () => setIsAdminPanelOpen(true)
                : undefined
            }
            zikrs={zikrs}
            historySessions={historySessions}
            lifetimeTotalCount={masterGrandTotal}
            dailyTotal={dailyTotal}
            completedGoals={completedGoals}
            voiceGender={settings.voiceGender || 'male'}
            onUpdateVoiceGender={(gender) => setSettings((prev) => ({ ...prev, voiceGender: gender }))}
            onOpenWelcomeScreen={() => setShowFirstDownloadWelcome(true)}
            appSettings={settings}
            onUpdateSettings={(newSettings) => setSettings((prev) => ({ ...prev, ...newSettings }))}
            onRestoreDefaults={handleRestoreDefaults}
          />
        )}

        {/* First-Time 7-Step Guided Onboarding Wizard */}
        {showFirstDownloadWelcome && (
          <FirstTimeOnboarding
            selectedLanguage={selectedLanguage}
            onSelectLanguage={(lang) => {
              setSelectedLanguage(lang);
            }}
            currentThemeMode={settings.themeMode}
            currentAppTheme={settings.theme}
            onApplyTheme={(themeMode, appTheme) => {
              setSettings((prev) => ({
                ...prev,
                themeMode,
                theme: appTheme,
              }));
            }}
            soundEnabled={settings.soundEnabled}
            onComplete={({ selectedCity, startPreset, customSelectedZikrs }) => {
              try {
                localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
                localStorage.setItem('zikrmate_onboarding_completed', 'true');
                if (selectedCity) {
                  localStorage.setItem('zikrmate_salat_city', JSON.stringify(selectedCity));
                }
              } catch {}
              if (startPreset === 'custom_270' && customSelectedZikrs && customSelectedZikrs.length > 0) {
                setZikrs(customSelectedZikrs);
                try {
                  localStorage.setItem('zikrmate_zikrs_list', JSON.stringify(customSelectedZikrs));
                } catch {}
              }
              setShowFirstDownloadWelcome(false);
              try {
                if (!localStorage.getItem(TOUR_STORAGE_KEY)) {
                  setShowGuidedTour(true);
                }
              } catch {
                setShowGuidedTour(true);
              }
            }}
            onSignIn={() => {
              try {
                localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
                localStorage.setItem('zikrmate_onboarding_completed', 'true');
                localStorage.setItem(TOUR_STORAGE_KEY, 'true');
              } catch {}
              setShowFirstDownloadWelcome(false);
              setAutoOpenAuthModal(true);
              setInitialAuthMode('signin');
              navigateToMyAccount('profile', 'signin');
            }}
          />
        )}

        {/* Post-Onboarding Interactive Spotlight Feature Tour */}
        {showGuidedTour && !showFirstDownloadWelcome && (
          <GuidedAppTour
            selectedLanguage={selectedLanguage}
            soundEnabled={settings.soundEnabled}
            onClose={() => {
              try {
                localStorage.setItem(TOUR_STORAGE_KEY, 'true');
              } catch {}
              setShowGuidedTour(false);
            }}
          />
        )}

        {/* Super Admin Dashboard Modal (Strictly only for mdmursalineparvez@gmail.com WHEN SIGNED IN) */}
        {isAdminPanelOpen &&
          Boolean(
            userProfile.isSignedIn &&
            (userProfile.emailOrPhone || '').toLowerCase().trim() === 'mdmursalineparvez@gmail.com'
          ) && (
          <AdminPanelModal
            isOpen={isAdminPanelOpen}
            onClose={() => setIsAdminPanelOpen(false)}
            currentUserProfile={userProfile}
            soundEnabled={settings.soundEnabled}
            isDayTheme={settings.themeMode === 'day'}
            selectedLanguage={selectedLanguage}
            currentMasterTotal={masterGrandTotal}
            currentZikrs={zikrs}
            currentDailyTotal={dailyTotal}
            currentHistorySessions={historySessions}
          />
        )}

        {/* Zikr+ AI Knowledge Assistant Modal */}
        {isAssistantOpen && (
          <AppAssistantModal
            isOpen={isAssistantOpen}
            onClose={() => setIsAssistantOpen(false)}
            activeModule={activeModule}
            selectedLanguage={selectedLanguage}
            themeMode={settings.themeMode}
            soundEnabled={settings.soundEnabled}
            userProfile={userProfile}
            onNavigateModule={handleNavigateFromAssistant}
            onToast={showToast}
          />
        )}

        {/* Floating Right-Side Zikr+ Chatbot Button (Always visible on right side above BottomNav & Add button) */}
        {!isAssistantOpen && typeof document !== 'undefined' &&
          createPortal(
            <div
              className={`fixed right-3.5 sm:right-6 z-[66] transition-all duration-300 ${
                activeModule === 'zikir_counter'
                  ? 'bottom-[8.75rem] sm:bottom-[8.875rem]'
                  : 'bottom-[4.75rem] sm:bottom-[4.75rem]'
              }`}
            >
              <button
                type="button"
                onMouseEnter={() => {
                  import('./utils/appKnowledgeSearch').then((m) => m.warmupKnowledgeIndex()).catch(() => {});
                }}
                onTouchStart={() => {
                  import('./utils/appKnowledgeSearch').then((m) => m.warmupKnowledgeIndex()).catch(() => {});
                }}
                onClick={() => {
                  if (settings.soundEnabled) soundHaptics.playTap();
                  setIsAssistantOpen(true);
                }}
                className="group relative flex items-center justify-center gap-1 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#00965e] hover:bg-[#007f4f] text-white shadow-[0_8px_24px_rgba(0,150,94,0.45)] hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white/40 cursor-pointer"
                aria-label={selectedLanguage === 'bn' ? 'Zikr+ চ্যাটবট খুলুন' : 'Open Zikr+ Chatbot'}
                title={
                  selectedLanguage === 'bn'
                    ? `Zikr+ চ্যাটবট${userProfile?.isSignedIn && userProfile?.name ? ` • ${userProfile.name}` : ''}`
                    : `Zikr+ Chatbot${userProfile?.isSignedIn && userProfile?.name ? ` • ${userProfile.name}` : ''}`
                }
              >
                <Bot className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.2]" />
                <MessageCircle className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.2]" />
                <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-300 border-2 border-white" />
                </span>
              </button>
            </div>,
            document.body
          )}
      </React.Suspense>
    </div>
  );
}
