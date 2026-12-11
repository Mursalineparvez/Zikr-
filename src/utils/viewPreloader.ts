/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';

// Central view and chunk preloader + auto-recovering React.lazy wrapper
// Guarantees instant offline navigation across all pages & subpages without reload loops

const prefetchCache = new Set<string>();
const loadedModuleCache = new Map<string, Promise<any>>();

export type PreloadableView =
  | 'quran'
  | 'salat_time'
  | 'namaj'
  | 'aamal_tracker'
  | 'other'
  | 'hayatus_sahaba'
  | 'islamic_history_wars'
  | 'seerat_un_nabi'
  | 'nobi_24_hours'
  | 'daily_sunnah'
  | 'home_widgets'
  | 'history_timeline'
  | 'arabian_map'
  | 'arober_gotro'
  | 'dua'
  | 'hadith'
  | 'kitab'
  | 'hajj_checklist'
  | 'tablig'
  | 'prophets_25'
  | 'allah_names'
  | 'saved'
  | 'settings'
  | 'zikr_modal'
  | 'profile_modal'
  | 'history_modal'
  | 'zikr_focus'
  | 'standalone_modal'
  | 'confirm_modal'
  | 'assistant_modal';

const viewLoaders: Record<PreloadableView, () => Promise<any>> = {
  other: () => import('../components/OtherIslamicHubView'),
  salat_time: () => import('../components/SalatTimeView'),
  namaj: () => import('../components/NamajView'),
  aamal_tracker: () => import('../components/AamalTrackerView'),
  quran: () => import('../components/QuranView'),
  hadith: () => import('../components/HadithView'),
  dua: () => import('../components/DuaView'),
  kitab: () => import('../components/KitabView'),
  prophets_25: () => import('../components/Prophets25View'),
  seerat_un_nabi: () => import('../components/SeeratUnNabiView'),
  hayatus_sahaba: () => import('../components/HayatusSahabaView'),
  islamic_history_wars: () => import('../components/IslamicHistoryWarsView'),
  daily_sunnah: () => import('../components/DailySunnahView'),
  nobi_24_hours: () => import('../components/Nobi24HoursView'),
  tablig: () => import('../components/DailyTabligView'),
  allah_names: () => import('../components/AllahNamesView'),
  hajj_checklist: () => import('../components/HajjUmrahView'),
  history_timeline: () => import('../components/HistoryTimelineView'),
  arabian_map: () => import('../components/ArabianIllustratedMapView'),
  arober_gotro: () => import('../components/AraberGotroByaktittoView'),
  home_widgets: () => import('../components/AppWidgetsView'),
  saved: () => import('../components/SavedView'),
  settings: () => import('../components/SettingsView'),
  zikr_modal: () => import('../components/ZikrModal'),
  profile_modal: () => import('../components/ProfileModal'),
  history_modal: () => import('../components/HistoryReportModal'),
  zikr_focus: () => import('../components/ZikrFocusMode'),
  standalone_modal: () => import('../components/StandaloneExportModal'),
  confirm_modal: () => import('../components/ConfirmModal'),
  assistant_modal: () => import('../components/AppAssistantModal'),
};

const ALL_WARMUP_ORDER: PreloadableView[] = [
  'other',
  'salat_time',
  'namaj',
  'aamal_tracker',
  'dua',
  'quran',
  'hadith',
  'prophets_25',
  'seerat_un_nabi',
  'hayatus_sahaba',
  'daily_sunnah',
  'nobi_24_hours',
  'kitab',
  'tablig',
  'allah_names',
  'hajj_checklist',
  'islamic_history_wars',
  'history_timeline',
  'arabian_map',
  'arober_gotro',
  'home_widgets',
  'saved',
  'settings',
  'zikr_focus',
  'zikr_modal',
  'profile_modal',
  'history_modal',
  'standalone_modal',
  'confirm_modal',
  'assistant_modal',
];

const CHUNK_AUTORELOAD_KEY = 'zikrmate_chunk_autoreload_ts';

function triggerGuardedAutoReloadOnce(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  try {
    const lastTs = Number(sessionStorage.getItem(CHUNK_AUTORELOAD_KEY) || '0');
    if (Date.now() - lastTs < 20000) {
      return false;
    }
    sessionStorage.setItem(CHUNK_AUTORELOAD_KEY, String(Date.now()));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

/**
 * React.lazy wrapper with silent retries, single-shot online stale-chunk auto-reload,
 * and automatic online-recovery fallback (never shows a jarring "Reload Page" wall offline).
 */
export function lazyWithAutoRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
  moduleKey?: string,
  options?: { silentOffline?: boolean }
): React.LazyExoticComponent<T> {
  const silentOffline = Boolean(options?.silentOffline);

  return React.lazy(async (): Promise<{ default: T }> => {
    const cacheId = moduleKey || importer.toString().slice(0, 120);
    const cached = loadedModuleCache.get(cacheId);
    if (cached) {
      try {
        return await cached;
      } catch {
        loadedModuleCache.delete(cacheId);
      }
    }

    const attemptImport = async (): Promise<{ default: T }> => {
      let lastErr: unknown;
      const delays = [0, 250, 750];
      for (let i = 0; i < delays.length; i++) {
        if (delays[i] > 0) {
          await new Promise((r) => setTimeout(r, delays[i]));
        }
        try {
          const mod = await importer();
          if (mod && typeof mod.default === 'function') {
            return mod;
          }
          throw new Error('Invalid lazy module export');
        } catch (err) {
          lastErr = err;
        }
      }
      throw lastErr;
    };

    const promise = attemptImport().catch((err): Promise<{ default: T }> | { default: T } => {
      loadedModuleCache.delete(cacheId);

      // If online and a deploy changed chunk hashes, automatically refresh once silently
      if (typeof navigator !== 'undefined' && navigator.onLine !== false) {
        if (triggerGuardedAutoReloadOnce()) {
          // Keep Suspense spinner visible while the browser reloads cleanly
          return new Promise<{ default: T }>(() => {});
        }
      }

      // If offline (or auto-reload already attempted), render an auto-recovering wrapper
      // that listens for connectivity and mounts the real view automatically with zero manual reload
      const OfflineAutoRecoverWrapper: React.FC<any> = (props) => {
        const [ResolvedComp, setResolvedComp] = useState<T | null>(null);
        const [retrying, setRetrying] = useState(false);

        useEffect(() => {
          let cancelled = false;

          const tryRecover = async () => {
            if (cancelled) return;
            setRetrying(true);
            try {
              const mod = await importer();
              if (!cancelled && mod && typeof mod.default === 'function') {
                setResolvedComp(() => mod.default);
              }
            } catch {
              // Still offline or unavailable; wait for next online signal / gentle retry
            } finally {
              if (!cancelled) setRetrying(false);
            }
          };

          const onOnline = () => {
            void tryRecover();
          };

          window.addEventListener('online', onOnline);
          const intervalId = window.setInterval(() => {
            if (typeof navigator === 'undefined' || navigator.onLine !== false) {
              void tryRecover();
            }
          }, 2500);

          // Try once right away in case Service Worker finished caching asynchronously
          const immediateTimer = window.setTimeout(() => {
            void tryRecover();
          }, 600);

          return () => {
            cancelled = true;
            window.removeEventListener('online', onOnline);
            window.clearInterval(intervalId);
            window.clearTimeout(immediateTimer);
          };
        }, []);

        if (ResolvedComp) {
          return React.createElement(ResolvedComp, props);
        }

        if (silentOffline) {
          return null;
        }

        const isBn =
          typeof localStorage !== 'undefined'
            ? (localStorage.getItem('zikr_language') || 'bn') === 'bn'
            : true;

        return React.createElement(
          'div',
          {
            className:
              'flex flex-col items-center justify-center min-h-[280px] px-4 py-12 text-center space-y-3',
          },
          React.createElement('div', {
            className:
              'w-8 h-8 border-3 rounded-full animate-spin border-emerald-500/30 border-t-emerald-500',
          }),
          React.createElement(
            'p',
            { className: 'text-sm font-bold text-slate-700 dark:text-slate-200' },
            isBn
              ? retrying
                ? 'পেজটি প্রস্তুত করা হচ্ছে...'
                : 'নেটওয়ার্ক ফিরে এলেই অটোমেটিক চালু হবে...'
              : retrying
              ? 'Preparing page...'
              : 'Will auto-load as soon as connection returns...'
          ),
          React.createElement(
            'button',
            {
              type: 'button',
              onClick: () => {
                if (typeof window !== 'undefined' && window.history.length > 1) {
                  window.history.back();
                }
              },
              className:
                'px-4 py-2 rounded-xl bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold cursor-pointer',
            },
            isBn ? 'আগের পেজে ফিরুন' : 'Go Back'
          )
        );
      };

      console.warn('[Zikr+ LazyRetry] Deferring uncached chunk cleanly:', moduleKey || err);
      return { default: OfflineAutoRecoverWrapper as unknown as T };
    });

    loadedModuleCache.set(cacheId, promise);
    return promise;
  });
}

/**
 * Preload a specific view chunk into memory & browser/SW cache
 */
export function prefetchView(view: PreloadableView | string): void {
  if (prefetchCache.has(view)) return;
  const loader = viewLoaders[view as PreloadableView];
  if (loader) {
    prefetchCache.add(view);
    loader().catch(() => {
      prefetchCache.delete(view);
    });
  }
}

let warmupStarted = false;
let onlineWarmupBound = false;

/**
 * Pre-warm ALL app pages and subpages in small non-blocking idle batches
 * whenever online, and ask the Service Worker to cache all secondary chunks.
 */
export function warmupViewsIdle(): void {
  if (typeof window !== 'undefined' && !onlineWarmupBound) {
    onlineWarmupBound = true;
    window.addEventListener('online', () => {
      warmupStarted = false;
      warmupViewsIdle();
    });
  }

  if (warmupStarted) return;
  if (typeof navigator !== 'undefined') {
    if (!navigator.onLine) return;
    if ((navigator as any).connection?.saveData) return;
  }
  warmupStarted = true;

  // Ask active Service Worker to verify all secondary chunks are in CacheStorage
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((reg) => {
        reg.active?.postMessage({ type: 'WARMUP_OFFLINE_CACHE' });
      })
      .catch(() => {});
  }

  const runBatch = (startIndex: number) => {
    if (startIndex >= ALL_WARMUP_ORDER.length) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      warmupStarted = false; // Resume automatically when back online
      return;
    }

    const batch = ALL_WARMUP_ORDER.slice(startIndex, startIndex + 3);
    batch.forEach((view) => prefetchView(view));

    const scheduleNext = () => runBatch(startIndex + 3);
    setTimeout(() => {
      if (typeof (window as any).requestIdleCallback === 'function') {
        (window as any).requestIdleCallback(scheduleNext, { timeout: 1200 });
      } else {
        scheduleNext();
      }
    }, 350);
  };

  setTimeout(() => {
    if (typeof (window as any).requestIdleCallback === 'function') {
      (window as any).requestIdleCallback(() => runBatch(0), { timeout: 2000 });
    } else {
      runBatch(0);
    }
  }, 1200);
}
