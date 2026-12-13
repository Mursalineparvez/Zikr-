import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  Clock,
  BookMarked,
  Heart,
  Compass,
  Sparkles,
  Sunrise as SunriseIcon,
  Sunset as SunsetIcon,
  RefreshCw,
  MapPin,
  Check,
  Download,
  Smartphone,
  Pin,
  PinOff,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  Layers,
  FileCode,
  CheckCircle2,
  Sun,
  Moon,
  Share2,
} from 'lucide-react';
import {
  calculatePrayerTimes,
  CityOption,
  FormattedPrayerTimes,
  getDateKeyInTimeZone,
  getSavedSalatConfig,
  isFridayInTimeZone,
  POPULAR_CITIES,
} from '../utils/prayerTimes';
import { formatLocalizedNumber, getLocalizedHijriAndGregorian, SALAT_TEXTS } from '../utils/salatTranslations';
import { PRAYER_NAMES } from '../utils/appTranslations';
import { getBanglaDate, getLiveSunnahOrMakruhWindow } from '../utils/bengaliCalendar';
import { NavModule, ThemeMode, ZikrItem, ZikrLanguage } from '../types';
import { OtherSubSection } from './OtherIslamicHubView';
import { soundHaptics } from '../utils/audioHaptics';
import {
  buildOfflineHtmlWidgetFile,
  downloadAndroidAppWidgetKit,
  downloadOfflineHtmlWidget,
  exportWidgetElementAsPng,
  WidgetPresetId,
  WidgetSurfaceTheme,
} from '../utils/widgetExporter';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { copyToClipboard } from '../utils/clipboard';

export const PINNED_WIDGET_STORAGE_KEY = 'zikrplus_pinned_widget_preset';
export const PINNED_WIDGET_SURFACE_KEY = 'zikrplus_pinned_widget_surface';

type WallpaperBackdropId = 'crystal_teal' | 'midnight_dome' | 'emerald_mist' | 'sand_minimal';

export interface AppWidgetsViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  dailyTotal?: number;
  zikrs?: ZikrItem[];
  onQuickIncrementZikr?: (id: string) => void;
  onNavigateModule?: (mod: NavModule) => void;
  onNavigateSubSection?: (sub: OtherSubSection) => void;
  onBack?: () => void;
  onOpenInstallModal?: () => void;
}

function getFormattedDuration(ms: number, lang: ZikrLanguage): string {
  const safeMs = Math.max(0, ms);
  const totalSec = Math.floor(safeMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const raw =
    h > 0
      ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return formatLocalizedNumber(raw, lang);
}

function getSurfaceClasses(surface: WidgetSurfaceTheme) {
  switch (surface) {
    case 'obsidian':
      return {
        shell:
          'bg-gradient-to-br from-[#071115] via-[#0c1b22] to-[#08151a] text-slate-50 border border-amber-400/25 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)]',
        muted: 'text-slate-400',
        subtle: 'text-emerald-300/80',
        accent: 'text-amber-300',
        divider: 'border-white/10',
        railBg: 'bg-white/10',
        railFill: 'bg-gradient-to-r from-emerald-400 to-amber-300',
        activeTile: 'bg-amber-400/15 border border-amber-300/40 text-amber-200',
        inactiveTile: 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06]',
        dockItem: 'bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-slate-100',
        pillBtn: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
      };
    case 'emerald':
      return {
        shell:
          'bg-gradient-to-br from-[#032d22] via-[#054534] to-[#065742] text-white border border-amber-300/30 shadow-[0_18px_40px_-14px_rgba(3,45,34,0.75)]',
        muted: 'text-emerald-200/80',
        subtle: 'text-emerald-100/90',
        accent: 'text-amber-300',
        divider: 'border-white/15',
        railBg: 'bg-black/25',
        railFill: 'bg-gradient-to-r from-amber-300 to-emerald-300',
        activeTile: 'bg-white/16 border border-amber-300/45 text-amber-200',
        inactiveTile: 'bg-black/15 hover:bg-black/25 border border-white/10',
        dockItem: 'bg-white/10 hover:bg-white/18 border border-white/12 text-white',
        pillBtn: 'bg-amber-300 hover:bg-amber-200 text-emerald-950',
      };
    case 'snow':
      return {
        shell:
          'bg-white text-slate-900 border border-emerald-900/12 shadow-[0_16px_38px_-14px_rgba(15,23,42,0.18)]',
        muted: 'text-slate-500',
        subtle: 'text-emerald-700',
        accent: 'text-[#006A4E]',
        divider: 'border-slate-200/80',
        railBg: 'bg-slate-100',
        railFill: 'bg-gradient-to-r from-[#006A4E] to-emerald-400',
        activeTile: 'bg-emerald-50 border border-emerald-500/35 text-[#006A4E]',
        inactiveTile: 'bg-slate-50/70 hover:bg-slate-100 border border-slate-200/60',
        dockItem: 'bg-slate-50 hover:bg-emerald-50 border border-slate-200/80 text-slate-800',
        pillBtn: 'bg-[#006A4E] hover:bg-emerald-700 text-white',
      };
    case 'frosted':
    default:
      return {
        shell:
          'bg-white/84 backdrop-blur-xl text-slate-900 border border-white/75 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.28)]',
        muted: 'text-slate-600',
        subtle: 'text-[#006A4E]',
        accent: 'text-[#006A4E]',
        divider: 'border-slate-900/10',
        railBg: 'bg-slate-900/10',
        railFill: 'bg-gradient-to-r from-[#006A4E] via-emerald-500 to-amber-500',
        activeTile: 'bg-emerald-500/15 border border-emerald-600/35 text-[#006A4E]',
        inactiveTile: 'bg-white/55 hover:bg-white/80 border border-slate-900/[0.06]',
        dockItem: 'bg-white/65 hover:bg-white border border-slate-900/[0.07] text-slate-800',
        pillBtn: 'bg-[#006A4E] hover:bg-emerald-800 text-white',
      };
  }
}

export interface SlimLiveWidgetProps {
  presetId: WidgetPresetId;
  surface: WidgetSurfaceTheme;
  ultraSlim?: boolean;
  lang?: ZikrLanguage;
  prayerData: FormattedPrayerTimes;
  city: CityOption;
  now: Date;
  dailyZikrCount: number;
  activeZikrName?: string;
  onTapZikr?: () => void;
  onRefreshLocation?: () => void;
  isRefreshing?: boolean;
  onQuickAction?: (target: 'quran' | 'salat' | 'hadith' | 'dua' | 'seerat' | 'zikr') => void;
}

export const SlimLiveWidgetCard: React.FC<SlimLiveWidgetProps> = ({
  presetId,
  surface,
  ultraSlim = true,
  lang = 'bn',
  prayerData,
  city,
  now,
  dailyZikrCount,
  activeZikrName,
  onTapZikr,
  onRefreshLocation,
  isRefreshing = false,
  onQuickAction,
}) => {
  const isBn = lang === 'bn';
  const s = getSurfaceClasses(surface);

  const savedHijriOffset = getSavedSalatConfig().hijriOffset;
  const widgetDayKey = getDateKeyInTimeZone(now, prayerData.cityTimeZone);
  const isAfterMaghrib = now.getTime() >= prayerData.maghribDate.getTime();
  const hijriObj = useMemo(
    () =>
      getLocalizedHijriAndGregorian(now, savedHijriOffset, lang, {
        maghribDate: prayerData.maghribDate,
        cityTimeZone: prayerData.cityTimeZone,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [widgetDayKey, isAfterMaghrib, savedHijriOffset, lang]
  );
  const banglaObj = useMemo(() => getBanglaDate(now), [widgetDayKey]);
  const liveWindow = useMemo(() => getLiveSunnahOrMakruhWindow(prayerData, now, lang), [prayerData, now.getMinutes(), lang]);

  // Compute exact 5 waqt list + active waqt elapsed & remaining
  const { waqts, activeIdx, elapsedStr, remainingStr, progressPct } = useMemo(() => {
    const isFriday = isFridayInTimeZone(now, prayerData.cityTimeZone);
    const list = [
      { id: 'Fajr', label: PRAYER_NAMES.Fajr?.[lang] || 'ফজর', startMs: prayerData.fajrDate.getTime(), time: prayerData.fajr.replace(/ AM| PM/g, ''), icon: 'dawn' },
      {
        id: 'Dhuhr',
        label: isFriday
          ? (SALAT_TEXTS.prayerNames.Jummah as Record<string, string>)?.[lang] || 'জুম্মা'
          : PRAYER_NAMES.Dhuhr?.[lang] || 'যুহর',
        startMs: prayerData.dhuhrDate.getTime(),
        time: prayerData.dhuhr.replace(/ AM| PM/g, ''),
        icon: 'sun',
      },
      { id: 'Asr', label: PRAYER_NAMES.Asr?.[lang] || 'আসর', startMs: prayerData.asrDate.getTime(), time: prayerData.asr.replace(/ AM| PM/g, ''), icon: 'asr' },
      { id: 'Maghrib', label: PRAYER_NAMES.Maghrib?.[lang] || 'মাগরিব', startMs: prayerData.maghribDate.getTime(), time: prayerData.maghrib.replace(/ AM| PM/g, ''), icon: 'sunset' },
      { id: 'Isha', label: PRAYER_NAMES.Isha?.[lang] || 'ইশা', startMs: prayerData.ishaDate.getTime(), time: prayerData.isha.replace(/ AM| PM/g, ''), icon: 'night' },
    ];
    const nowMs = now.getTime();
    let idx = 0;
    for (let i = 0; i < list.length; i++) {
      if (nowMs >= list[i].startMs) idx = i;
    }
    if (nowMs < list[0].startMs) {
      idx = 4; // Late night -> Isha window active
    }
    const activeStart =
      nowMs < list[0].startMs ? list[4].startMs - 86400000 : list[idx].startMs;
    const nextStart =
      nowMs >= list[4].startMs
        ? list[0].startMs + 86400000
        : nowMs < list[0].startMs
        ? list[0].startMs
        : list[idx + 1].startMs;

    const total = Math.max(1, nextStart - activeStart);
    const elapsed = Math.max(0, nowMs - activeStart);
    const remain = Math.max(0, nextStart - nowMs);
    const pct = Math.min(100, Math.max(4, Math.round((elapsed / total) * 100)));

    return {
      waqts: list,
      activeIdx: idx,
      elapsedStr: getFormattedDuration(elapsed, lang),
      remainingStr: getFormattedDuration(remain, lang),
      progressPct: pct,
    };
  }, [prayerData, now, lang]);

  const activeWaqt = waqts[activeIdx];
  const sunriseShort = formatLocalizedNumber(prayerData.sunrise.replace(/ AM| PM/g, ''), lang);
  const sunsetShort = formatLocalizedNumber(prayerData.sunsetRange.split('-')[0].replace(/ AM| PM/g, '').trim(), lang);

  // Clean concise Gregorian date
  const gregorianConcise = useMemo(() => {
    try {
      return now.toLocaleDateString(isBn ? 'bn-BD' : 'en-US', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      });
    } catch {
      return hijriObj.gregorian;
    }
  }, [now.toDateString(), isBn, hijriObj.gregorian]);

  const quickActions = [
    { key: 'quran' as const, label: isBn ? 'কুরআন' : 'Quran', icon: <BookOpen className="w-4 h-4 text-emerald-500" /> },
    { key: 'salat' as const, label: isBn ? 'সালাত' : 'Salat', icon: <Clock className="w-4 h-4 text-amber-500" /> },
    { key: 'hadith' as const, label: isBn ? 'হাদিস' : 'Hadith', icon: <BookMarked className="w-4 h-4 text-teal-500" /> },
    { key: 'dua' as const, label: isBn ? 'দোয়া' : 'Dua', icon: <Heart className="w-4 h-4 text-rose-500" /> },
    { key: 'seerat' as const, label: isBn ? 'সীরাত' : 'Seerat', icon: <Compass className="w-4 h-4 text-sky-500" /> },
    { key: 'zikr' as const, label: isBn ? 'জিকির' : 'Zikr', icon: <Sparkles className="w-4 h-4 text-violet-500" /> },
  ];

  // 1. ULTRA-SLIM HORIZON CAPSULE (4x1)
  if (presetId === 'horizon_slim') {
    return (
      <div
        className={`w-full rounded-[22px] ${ultraSlim ? 'px-3.5 py-2.5' : 'px-4 py-3'} transition-all select-none ${s.shell}`}
      >
        <div className="flex items-center justify-between gap-2.5">
          {/* Left: Active Waqt & Progress Track */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 leading-none">
              <span className={`text-[13px] font-black tracking-tight truncate ${s.accent}`}>
                {activeWaqt.label}
              </span>
              <span className={`text-[10px] font-medium ${s.muted}`}>·</span>
              <span className="text-[11.5px] font-mono tabular-nums font-extrabold">
                {formatLocalizedNumber(activeWaqt.time, lang)}
              </span>
              <span className={`text-[10px] font-mono tabular-nums font-bold ${s.muted} truncate`}>
                (-{remainingStr})
              </span>
            </div>

            <div className={`mt-1.5 h-[3px] w-full rounded-full overflow-hidden ${s.railBg}`}>
              <div
                className={`h-full rounded-full transition-all duration-500 ${s.railFill}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className={`mt-1.5 flex items-center gap-1.5 text-[10px] font-semibold truncate ${s.muted}`}>
              <span className="truncate">{hijriObj.hijriShort}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{banglaObj.formattedBn}</span>
            </div>
          </div>

          {/* Hairline Vertical Divider */}
          <div className={`w-px h-10 border-l ${s.divider} shrink-0`} />

          {/* Right: Solar Mini Readout + Quick Refresh */}
          <div className="shrink-0 text-right space-y-0.5 tabular-nums">
            <div className="flex items-center justify-end gap-1.5 text-[10px] font-bold">
              <span className="inline-flex items-center gap-0.5">
                <SunriseIcon className="w-3 h-3 text-amber-500 shrink-0" />
                <span className="font-mono">{sunriseShort}</span>
              </span>
              <span className="opacity-35">/</span>
              <span className="inline-flex items-center gap-0.5">
                <SunsetIcon className="w-3 h-3 text-orange-500 shrink-0" />
                <span className="font-mono">{sunsetShort}</span>
              </span>
            </div>
            <div className="flex items-center justify-end gap-1 text-[10px] font-bold">
              <MapPin className={`w-2.5 h-2.5 shrink-0 ${s.accent}`} />
              <span className="truncate max-w-[78px]">{city.name}</span>
              {onRefreshLocation && (
                <button
                  type="button"
                  onClick={onRefreshLocation}
                  className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition cursor-pointer"
                  title={isBn ? 'লোকেশন রিফ্রেশ' : 'Refresh location'}
                >
                  <RefreshCw className={`w-2.5 h-2.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. FIVE WAQT PRO SLIM (Improved 4x2 of Screenshot 2)
  if (presetId === 'waqt_pro') {
    return (
      <div
        className={`w-full rounded-[24px] ${ultraSlim ? 'px-3.5 py-2.5' : 'px-4 py-3.5'} transition-all select-none ${s.shell}`}
      >
        {/* Top Slim Line: Brand Crescent + Hijri & Bangla + Sunrise/Sunset */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 font-black text-xs ${s.activeTile}`}>
              <Moon className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="text-[11.5px] font-black truncate">{hijriObj.hijriShort}</div>
              <div className={`text-[9.5px] font-semibold truncate ${s.muted}`}>
                {banglaObj.formattedBn} · {city.name}
              </div>
            </div>
          </div>

          <div className="shrink-0 text-right leading-tight tabular-nums">
            <div className="flex items-center justify-end gap-1 text-[10.5px] font-bold">
              <SunriseIcon className="w-3 h-3 text-amber-500" />
              <span className="font-mono">{sunriseShort}</span>
            </div>
            <div className={`flex items-center justify-end gap-1 text-[9.5px] font-semibold mt-0.5 ${s.muted}`}>
              <SunsetIcon className="w-2.5 h-2.5 text-orange-500" />
              <span className="font-mono">{sunsetShort}</span>
            </div>
          </div>
        </div>

        {/* 5-Waqt Precision Strip */}
        <div className={`grid grid-cols-5 gap-1 ${ultraSlim ? 'my-2' : 'my-2.5'}`}>
          {waqts.map((w, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => onQuickAction?.('salat')}
                className={`py-1.5 px-1 rounded-xl text-center transition cursor-pointer ${
                  isActive ? s.activeTile : s.inactiveTile
                }`}
              >
                <div className={`text-[9.5px] font-bold truncate ${isActive ? '' : s.muted}`}>
                  {w.label}
                </div>
                <div className="text-[11px] font-mono tabular-nums font-black mt-0.5 leading-none">
                  {formatLocalizedNumber(w.time, lang)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Slim Integrated Progress Bar & Dual Timer Footer */}
        <div className="space-y-1">
          <div className={`h-[2.5px] w-full rounded-full overflow-hidden ${s.railBg}`}>
            <div
              className={`h-full rounded-full transition-all duration-500 ${s.railFill}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className={`flex items-center justify-between gap-2 text-[9.5px] font-bold tabular-nums ${s.muted}`}>
            <span className="truncate">
              {isBn
                ? `${activeWaqt.label} চলছে · অতিবাহিত ${elapsedStr}`
                : `${activeWaqt.label} active · Elapsed ${elapsedStr}`}
            </span>
            <span className={`font-mono shrink-0 ${s.accent}`}>
              {isBn ? `বাকি ${remainingStr}` : `Left ${remainingStr}`}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 3. IBADAT COMMAND SLIM DOCK (Creative Improved 4x2 of Screenshot 1)
  if (presetId === 'command_dock') {
    const ringRadius = 19;
    const circumference = 2 * Math.PI * ringRadius;
    const strokeDashoffset = circumference * (1 - progressPct / 100);

    return (
      <div
        className={`w-full rounded-[24px] ${ultraSlim ? 'px-3.5 py-2.5' : 'px-4 py-3.5'} transition-all select-none ${s.shell}`}
      >
        {/* Top Asymmetric Split: Tri-Calendar (Left) + Solar/Countdown Ring (Right) */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1 space-y-0.5 leading-tight">
            <div className={`text-[12px] font-black truncate ${s.accent}`}>{hijriObj.hijri}</div>
            <div className="text-[10.5px] font-bold truncate">{banglaObj.formattedBnWithDay}</div>
            <div className={`text-[10px] font-medium truncate ${s.muted}`}>{gregorianConcise}</div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right leading-tight tabular-nums">
              <div className="flex items-center justify-end gap-1 text-[10px] font-bold">
                <SunriseIcon className="w-3 h-3 text-amber-500" />
                <span className="font-mono">{sunriseShort}</span>
                <span className="opacity-30">·</span>
                <SunsetIcon className="w-3 h-3 text-orange-500" />
                <span className="font-mono">{sunsetShort}</span>
              </div>
              <div className={`mt-1 flex items-center justify-end gap-1 text-[10px] font-bold ${s.muted}`}>
                <MapPin className="w-2.5 h-2.5" />
                <span className="truncate max-w-[70px]">{city.name}</span>
                {onRefreshLocation && (
                  <button
                    type="button"
                    onClick={onRefreshLocation}
                    className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                    title={isBn ? 'লোকেশন রিফ্রেশ' : 'Refresh'}
                  >
                    <RefreshCw className={`w-2.5 h-2.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                  </button>
                )}
              </div>
            </div>

            {/* Compact Circular Waqt Progress Dial */}
            <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="opacity-15"
                />
                <circle
                  cx="24"
                  cy="24"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className={s.accent}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
                <span className="text-[8.5px] font-black truncate max-w-[36px]">{activeWaqt.label}</span>
                <span className="text-[7.5px] font-mono tabular-nums opacity-80 mt-0.5">
                  {remainingStr.slice(0, 5)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Thin Status Line (Current Sunnah / Nafl + Today Zikr) */}
        <div
          className={`mt-2 pt-1.5 border-t ${s.divider} flex items-center justify-between gap-2 text-[10px] font-bold`}
        >
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <Sun
              className={`w-3 h-3 shrink-0 ${
                liveWindow.isProhibited ? 'text-rose-500' : 'text-amber-500'
              }`}
            />
            <span className={`truncate ${liveWindow.isProhibited ? 'text-rose-500' : ''}`}>
              {isBn ? liveWindow.labelBn : liveWindow.labelEn}:{' '}
              <span className="font-mono tabular-nums">{liveWindow.rangeText}</span>
            </span>
          </div>
          <span className={`shrink-0 font-mono tabular-nums ${s.accent}`}>
            {isBn ? `জিকির ${formatLocalizedNumber(dailyZikrCount, lang)}` : `Zikr ${dailyZikrCount}`}
          </span>
        </div>

        {/* Bottom 6 Clean Quick-Launch Tiles */}
        <div className="mt-2 grid grid-cols-6 gap-1.5">
          {quickActions.map((act) => (
            <button
              key={act.key}
              type="button"
              onClick={() => onQuickAction?.(act.key)}
              className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-1 transition active:scale-95 cursor-pointer ${s.dockItem}`}
              title={act.label}
            >
              {act.icon}
              <span className="text-[9px] font-bold leading-none truncate w-full text-center">
                {act.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 4. DUAL MICRO & LOCKSCREEN DUO (Two Slim 2x2 Companion Widgets Side-by-Side)
  return (
    <div className="w-full grid grid-cols-2 gap-2.5 select-none">
      {/* Left 2x2: Interactive Live Zikr Counter + Qibla Micro */}
      <div className={`rounded-[22px] p-3 flex flex-col justify-between transition-all ${s.shell}`}>
        <div className="flex items-center justify-between gap-1">
          <span className={`text-[10px] font-extrabold truncate ${s.accent}`}>
            {activeZikrName || (isBn ? 'সুবহানাল্লাহ' : 'SubhanAllah')}
          </span>
          <span className={`text-[9.5px] font-mono tabular-nums font-bold ${s.muted}`}>
            {formatLocalizedNumber(prayerData.qiblaBearing, lang)}° {prayerData.qiblaCardinal}
          </span>
        </div>

        <div className="my-2 flex items-baseline justify-between gap-2">
          <div>
            <div className="text-2xl font-black font-mono tabular-nums leading-none">
              {formatLocalizedNumber(dailyZikrCount, lang)}
            </div>
            <div className={`text-[9.5px] font-semibold mt-0.5 ${s.muted}`}>
              {isBn ? 'আজকের মোট জিকির' : 'Today Zikr'}
            </div>
          </div>

          <button
            type="button"
            onClick={onTapZikr}
            className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm shadow-sm active:scale-90 transition cursor-pointer shrink-0 ${s.pillBtn}`}
            title={isBn ? '+১ জিকির যোগ করুন' : 'Tap to count +1'}
          >
            <Plus className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        <div className={`pt-1.5 border-t ${s.divider} flex items-center justify-between text-[9.5px] font-bold ${s.muted}`}>
          <span>{activeWaqt.label}</span>
          <span className="font-mono tabular-nums">{remainingStr}</span>
        </div>
      </div>

      {/* Right 2x2: Next Waqt & Daily Sunnah Window */}
      <div
        onClick={() => onQuickAction?.('salat')}
        className={`rounded-[22px] p-3 flex flex-col justify-between transition-all cursor-pointer ${s.shell}`}
      >
        <div className="flex items-center justify-between gap-1">
          <span className={`text-[10px] font-extrabold truncate ${s.accent}`}>
            {isBn ? 'পরবর্তী ওয়াক্ত' : 'Next Waqt'}
          </span>
          <SunriseIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        </div>

        <div className="my-1.5">
          <div className="text-base font-black leading-tight truncate">
            {PRAYER_NAMES[prayerData.nextPrayerName]?.[lang] || prayerData.nextPrayerName}
          </div>
          <div className="text-lg font-mono tabular-nums font-black leading-none mt-0.5">
            {formatLocalizedNumber(prayerData.nextPrayerFormattedTime, lang)}
          </div>
          <div className={`text-[9.5px] font-semibold mt-1 truncate ${s.muted}`}>
            {hijriObj.hijriShort}
          </div>
        </div>

        <div className={`pt-1.5 border-t ${s.divider} text-[9.5px] font-bold truncate ${s.muted}`}>
          {isBn ? liveWindow.labelBn : liveWindow.labelEn}
        </div>
      </div>
    </div>
  );
};

export const AppWidgetsView: React.FC<AppWidgetsViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  dailyTotal = 0,
  zikrs = [],
  onQuickIncrementZikr,
  onNavigateModule,
  onNavigateSubSection,
  onBack,
  onOpenInstallModal,
}) => {
  const isDay = themeMode === 'day';
  const lang = selectedLanguage || 'bn';
  const isBn = lang === 'bn';

  const [now, setNow] = useState<Date>(() => new Date());
  const [selectedCity, setSelectedCity] = useState<CityOption>(() => {
    try {
      const saved = localStorage.getItem('zikrmate_salat_city');
      if (saved) return JSON.parse(saved);
    } catch {}
    return POPULAR_CITIES[3]; // Dhaka
  });

  const [activePreset, setActivePreset] = useState<WidgetPresetId>('command_dock');
  const [surfaceTheme, setSurfaceTheme] = useState<WidgetSurfaceTheme>('frosted');
  const [wallpaper, setWallpaper] = useState<WallpaperBackdropId>('crystal_teal');
  const [ultraSlim, setUltraSlim] = useState<boolean>(true);
  const [isRefreshingLoc, setIsRefreshingLoc] = useState<boolean>(false);
  const [localTapBonus, setLocalTapBonus] = useState<number>(0);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [pinnedPreset, setPinnedPreset] = useState<WidgetPresetId | null>(() => {
    try {
      const saved = localStorage.getItem(PINNED_WIDGET_STORAGE_KEY);
      return saved ? (saved as WidgetPresetId) : null;
    } catch {
      return null;
    }
  });

  const previewCaptureRef = useRef<HTMLDivElement | null>(null);
  const { isInstallable, isInstalled, install } = usePWAInstall();

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const prayerData = useMemo(() => {
    const cfg = getSavedSalatConfig();
    return calculatePrayerTimes(
      selectedCity.lat,
      selectedCity.lng,
      selectedCity.name,
      cfg.method,
      cfg.isHanafi,
      cfg.hijriOffset,
      cfg.withCaution,
      now
    );
  }, [selectedCity, now]);

  const presetMeta: Array<{
    id: WidgetPresetId;
    titleBn: string;
    titleEn: string;
    size: string;
    descBn: string;
    descEn: string;
  }> = [
    {
      id: 'command_dock',
      titleBn: 'ইবাদত কমান্ড স্লিম ডক',
      titleEn: 'Ibadat Command Slim Dock',
      size: '4×2',
      descBn: 'ত্রি-ক্যালেন্ডার (হিজরি, বঙ্গাব্দ, ইংরেজি), লাইভ ওয়াক্ত ডায়াল, চাশত/মাকরূহ ও ৬টি কুইক ডক',
      descEn: 'Tri-calendar, live waqt ring gauge, solar readout & 6 one-tap app shortcuts',
    },
    {
      id: 'waqt_pro',
      titleBn: 'পাঁচ ওয়াক্ত স্লিম প্রো',
      titleEn: '5-Waqt Precision Slim',
      size: '4×2',
      descBn: 'হিজরি ও বাংলা তারিখসহ ৫ ওয়াক্তের স্লিম স্ট্রিপ এবং অতিবাহিত ও বাকি সময়ের প্রোগ্রেস বার',
      descEn: 'Slim 5-waqt bar with dual elapsed/remaining progress & sunrise/sunset',
    },
    {
      id: 'horizon_slim',
      titleBn: 'নূর হরাইজন আল্ট্রা-স্লিম',
      titleEn: 'Noor Horizon Ultra-Slim',
      size: '4×1',
      descBn: 'সবচেয়ে পাতলা ৭৬px ক্যাপসুল উইজেট — এক নজরে সক্রিয় ওয়াক্ত, প্রোগ্রেস ও সূর্যোদয়/সূর্যাস্ত',
      descEn: 'Ultra-compact 76px capsule showing active waqt countdown, solar times & dates',
    },
    {
      id: 'micro_duo',
      titleBn: 'লকস্ক্রিন ও জিকির মাইক্রো জুটি',
      titleEn: 'Dual Micro & Lockscreen',
      size: '2×2 + 2×2',
      descBn: 'উইজেট থেকেই সরাসরি +১ জিকির গণনা, কিবলা ডিগ্রি এবং পরবর্তী ওয়াক্ত টাইমার',
      descEn: 'Interactive +1 Tasbeeh counter, live Qibla degree & next prayer micro cards',
    },
  ];

  const activeMetaIdx = presetMeta.findIndex((p) => p.id === activePreset);
  const activeMeta = presetMeta[activeMetaIdx] || presetMeta[0];

  const handleRefreshGPS = () => {
    if (soundEnabled) soundHaptics.playTap();
    setIsRefreshingLoc(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const updated: CityOption = {
            name: selectedCity.name,
            country: selectedCity.country,
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          };
          setSelectedCity(updated);
          try {
            localStorage.setItem('zikrmate_salat_city', JSON.stringify(updated));
          } catch {}
          setIsRefreshingLoc(false);
          setExportStatus(isBn ? 'জিপিএস অনুযায়ী সময় হালনাগাদ হয়েছে' : 'Prayer times synced to GPS');
          setTimeout(() => setExportStatus(null), 2600);
        },
        () => {
          setIsRefreshingLoc(false);
          setExportStatus(isBn ? `${selectedCity.name}-এর সময় সচল রয়েছে` : `${selectedCity.name} times refreshed`);
          setTimeout(() => setExportStatus(null), 2400);
        },
        { timeout: 5000 }
      );
    } else {
      setIsRefreshingLoc(false);
    }
  };

  const handleTapWidgetZikr = () => {
    if (soundEnabled) soundHaptics.playTap();
    if (onQuickIncrementZikr && zikrs.length > 0) {
      onQuickIncrementZikr(zikrs[0].id);
    } else {
      setLocalTapBonus((p) => p + 1);
    }
  };

  const handleQuickAction = (target: 'quran' | 'salat' | 'hadith' | 'dua' | 'seerat' | 'zikr') => {
    if (soundEnabled) soundHaptics.playTap();
    if (target === 'quran') {
      onNavigateModule?.('quran');
    } else if (target === 'salat') {
      onNavigateModule?.('salat_time');
    } else if (target === 'zikr') {
      onNavigateModule?.('zikir_counter');
    } else if (target === 'hadith') {
      onNavigateSubSection ? onNavigateSubSection('hadith') : onNavigateModule?.('hadith');
    } else if (target === 'dua') {
      onNavigateSubSection ? onNavigateSubSection('dua') : onNavigateModule?.('dua');
    } else if (target === 'seerat') {
      onNavigateSubSection ? onNavigateSubSection('seerat_un_nabi') : onNavigateModule?.('seerat_un_nabi');
    }
  };

  const handleTogglePin = () => {
    if (soundEnabled) soundHaptics.playTap();
    if (pinnedPreset === activePreset) {
      setPinnedPreset(null);
      try {
        localStorage.removeItem(PINNED_WIDGET_STORAGE_KEY);
      } catch {}
      setExportStatus(isBn ? 'হোম উইজেট আনপিন করা হয়েছে' : 'Widget unpinned from Salat view');
    } else {
      setPinnedPreset(activePreset);
      try {
        localStorage.setItem(PINNED_WIDGET_STORAGE_KEY, activePreset);
        localStorage.setItem(PINNED_WIDGET_SURFACE_KEY, surfaceTheme);
      } catch {}
      setExportStatus(isBn ? 'সফলভাবে পিন হয়েছে! সালাত পেজের উপরে লাইভ দেখা যাবে' : 'Pinned! Live widget now appears on Salat page');
    }
    setTimeout(() => setExportStatus(null), 3000);
  };

  const handleDownloadPng = async () => {
    if (soundEnabled) soundHaptics.playTap();
    if (!previewCaptureRef.current) return;
    const ok = await exportWidgetElementAsPng(
      previewCaptureRef.current,
      `ZikrPlus-Widget-${activePreset}`
    );
    setExportStatus(
      ok
        ? isBn
          ? 'HD স্বচ্ছ PNG উইজেট ডাউনলোড সম্পন্ন হয়েছে!'
          : 'HD Transparent PNG widget downloaded!'
        : isBn
        ? 'PNG তৈরিতে সমস্যা হয়েছে'
        : 'PNG export failed'
    );
    setTimeout(() => setExportStatus(null), 2800);
  };

  const handleDownloadOfflineHtmlWidget = () => {
    if (soundEnabled) soundHaptics.playTap();
    const cfg = getSavedSalatConfig();
    const hijriObj = getLocalizedHijriAndGregorian(now, cfg.hijriOffset, lang, {
      maghribDate: prayerData.maghribDate,
      cityTimeZone: prayerData.cityTimeZone,
    });
    const banglaObj = getBanglaDate(now);
    const appOrigin =
      typeof window !== 'undefined' ? window.location.origin + '/' : 'https://zikrplus.app/';
    const html = buildOfflineHtmlWidgetFile({
      presetId: activePreset,
      surface: surfaceTheme,
      city: selectedCity,
      prayerData,
      hijriStr: hijriObj.hijri,
      banglaDateStr: banglaObj.formattedBnWithDay,
      gregorianStr: hijriObj.gregorian,
      appUrl: appOrigin,
    });
    downloadOfflineHtmlWidget(`ZikrPlus-LiveWidget-${activePreset}`, html);
    setExportStatus(
      isBn
        ? 'অফলাইন HTML লাইভ উইজেট ডাউনলোড হয়েছে! Android Web/KWGT বা ব্রাউজারে ব্যবহার করুন।'
        : 'Offline HTML live widget downloaded!'
    );
    setTimeout(() => setExportStatus(null), 3200);
  };

  const handleAddAppWidgetShortcut = async () => {
    if (soundEnabled) soundHaptics.playTap();
    if (isInstallable && !isInstalled) {
      const success = await install();
      if (success) {
        setExportStatus(
          isBn
            ? 'অ্যাপ ইনস্টল সম্পন্ন! আইকনে লং-প্রেস করলে শর্টকাট উইজেট মেনু পাবেন।'
            : 'App installed! Long-press app icon for home shortcuts.'
        );
        setTimeout(() => setExportStatus(null), 3500);
        return;
      }
    }
    const widgetUrl = `${window.location.origin}/?tab=widgets`;
    void copyToClipboard(widgetUrl);
    if (onOpenInstallModal) {
      onOpenInstallModal();
    } else {
      setExportStatus(
        isBn
          ? 'উইজেট ডিপ-লিংক কপি হয়েছে! Chrome মেনু > Add to Home screen ব্যবহার করুন।'
          : 'Widget deep-link copied! Use Browser Menu > Add to Home screen.'
      );
      setTimeout(() => setExportStatus(null), 3200);
    }
  };

  const wallpaperStyles: Record<WallpaperBackdropId, { nameBn: string; nameEn: string; bg: string }> = {
    crystal_teal: {
      nameBn: 'ক্রিস্টাল ব্লু',
      nameEn: 'Crystal Blue',
      bg: 'bg-[radial-gradient(circle_at_25%_30%,#38bdf8_0%,#0ea5e9_20%,#1e3a8a_55%,#0f172a_100%)]',
    },
    midnight_dome: {
      nameBn: 'মিডনাইট মসজিদ',
      nameEn: 'Midnight Dusk',
      bg: 'bg-[radial-gradient(circle_at_75%_20%,#065f46_0%,#022c22_45%,#020617_100%)]',
    },
    emerald_mist: {
      nameBn: 'মদিনা এমারেল্ড',
      nameEn: 'Emerald Silk',
      bg: 'bg-[linear-gradient(145deg,#0f766e_0%,#064e3b_55%,#042f2e_100%)]',
    },
    sand_minimal: {
      nameBn: 'স্যান্ডস্টোন লাইট',
      nameEn: 'Warm Sand',
      bg: 'bg-[linear-gradient(160deg,#e2e8f0_0%,#cbd5e1_50%,#94a3b8_100%)]',
    },
  };

  const effectiveZikrTotal = (dailyTotal || 0) + localTapBonus;
  const activeZikrTitle = zikrs[0]?.name || (isBn ? 'সুবহানাল্লাহ' : 'SubhanAllah');

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div
        className={`pb-3 border-b flex items-center justify-between gap-2 ${
          isDay ? 'border-emerald-200/80' : 'border-emerald-900/50'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition cursor-pointer ${
                isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                  : 'bg-[#072125] border-emerald-800/60 text-emerald-200 hover:border-emerald-500'
              }`}
              aria-label="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div className="min-w-0">
            <h1
              className={`text-lg sm:text-xl font-black tracking-tight truncate ${
                isDay ? 'text-[#006A4E]' : 'text-white'
              }`}
            >
              {isBn ? 'স্মার্ট অ্যাপ উইজেট স্টুডিও' : 'Smart App Widgets Studio'}
            </h1>
            <p className={`text-[11px] font-medium truncate ${isDay ? 'text-slate-500' : 'text-emerald-200/70'}`}>
              {isBn
                ? 'স্লিম, ক্রিয়েটিভ ও লাইভ হোম-স্ক্রিন উইজেট কালেকশন'
                : 'Slim, creative & live interactive home-screen widget suite'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleTogglePin}
          className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shrink-0 ${
            pinnedPreset === activePreset
              ? 'bg-amber-500 text-slate-950 shadow-sm'
              : isDay
              ? 'bg-[#006A4E] text-white hover:bg-emerald-800'
              : 'bg-emerald-600 text-white hover:bg-emerald-500'
          }`}
        >
          {pinnedPreset === activePreset ? (
            <>
              <PinOff className="w-3.5 h-3.5" />
              <span>{isBn ? 'পিন করা আছে' : 'Pinned'}</span>
            </>
          ) : (
            <>
              <Pin className="w-3.5 h-3.5" />
              <span>{isBn ? 'অ্যাপে পিন করুন' : 'Pin to App'}</span>
            </>
          )}
        </button>
      </div>

      {/* Feedback Banner */}
      {exportStatus && (
        <div className="px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-2 shadow-sm animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{exportStatus}</span>
        </div>
      )}

      {/* Widget Selector Tabs (Single-Line Scrollable Controls) */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
        {presetMeta.map((item) => {
          const isActive = item.id === activePreset;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setActivePreset(item.id);
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? 'bg-[#006A4E] text-white border-[#006A4E] shadow-xs'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                  : 'bg-[#061f24] text-emerald-100 border-emerald-800/60 hover:border-emerald-500'
              }`}
            >
              <span>{isBn ? item.titleBn : item.titleEn}</span>
              <span className="font-mono text-[10px] opacity-75">{item.size}</span>
            </button>
          );
        })}
      </div>

      {/* Realistic Phone Wallpaper Stage (Inspired by Android Add Widget Picker, Refined & Live) */}
      <div
        className={`relative rounded-[28px] overflow-hidden border transition-all duration-300 ${
          wallpaperStyles[wallpaper].bg
        } ${isDay ? 'border-slate-300/80' : 'border-emerald-700/40'}`}
      >
        {/* Top Phone Status Bar Hint */}
        <div className="px-5 pt-3.5 pb-1 flex items-center justify-between text-[11px] font-bold text-white/90">
          <span className="font-mono tabular-nums">
            {now.toLocaleTimeString(isBn ? 'bn-BD' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="text-xs font-black tracking-wide">Zikr+</span>
          <span className="text-[10px] opacity-85">{activeMeta.size} · {ultraSlim ? 'Slim' : 'Standard'}</span>
        </div>

        {/* Center Glass Carousel Frame */}
        <div className="px-3 sm:px-6 py-6 sm:py-9 flex flex-col items-center justify-center">
          <div className="w-full max-w-[420px] rounded-[30px] bg-white/10 backdrop-blur-md border border-white/20 p-3.5 sm:p-5 shadow-2xl">
            <div ref={previewCaptureRef} className="w-full">
              <SlimLiveWidgetCard
                presetId={activePreset}
                surface={surfaceTheme}
                ultraSlim={ultraSlim}
                lang={lang}
                prayerData={prayerData}
                city={selectedCity}
                now={now}
                dailyZikrCount={effectiveZikrTotal}
                activeZikrName={activeZikrTitle}
                onTapZikr={handleTapWidgetZikr}
                onRefreshLocation={handleRefreshGPS}
                isRefreshing={isRefreshingLoc}
                onQuickAction={handleQuickAction}
              />
            </div>

            {/* Description & Live Pagination Controls */}
            <div className="mt-4 flex items-center justify-between gap-2 text-white">
              <button
                type="button"
                onClick={() => {
                  const prevIdx = (activeMetaIdx - 1 + presetMeta.length) % presetMeta.length;
                  setActivePreset(presetMeta[prevIdx].id);
                }}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer shrink-0"
                aria-label="Previous widget"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {presetMeta.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePreset(p.id)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      p.id === activePreset ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
                    }`}
                    aria-label={p.titleEn}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextIdx = (activeMetaIdx + 1) % presetMeta.length;
                  setActivePreset(presetMeta[nextIdx].id);
                }}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer shrink-0"
                aria-label="Next widget"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="mt-3 text-center text-[11px] font-semibold text-white/90 max-w-md px-2">
            {isBn ? activeMeta.descBn : activeMeta.descEn}
          </p>
        </div>

        {/* Bottom Primary CTA inside Stage */}
        <div className="px-4 pb-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleAddAppWidgetShortcut}
            className="min-h-[42px] px-5 py-2 rounded-full bg-white hover:bg-emerald-50 text-slate-900 font-black text-xs shadow-lg flex items-center gap-2 transition active:scale-95 cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#006A4E]" />
            <span>{isBn ? 'হোম স্ক্রিনে উইজেট / অ্যাপ যোগ করুন' : 'Add Widget / Shortcut'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            className="min-h-[42px] px-4 py-2 rounded-full bg-black/35 hover:bg-black/50 text-white border border-white/25 font-bold text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isBn ? 'PNG কার্ড' : 'PNG Card'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadOfflineHtmlWidget}
            className="min-h-[42px] px-4 py-2 rounded-full bg-black/35 hover:bg-black/50 text-white border border-white/25 font-bold text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>{isBn ? 'অফলাইন উইজেট (.html)' : 'Live HTML Widget'}</span>
          </button>
        </div>
      </div>

      {/* Studio Controls: Surface Theme, Wallpaper, Slim Density & City */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Material Surface & Slimness */}
        <div
          className={`p-3.5 rounded-2xl border space-y-3 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#062024] border-emerald-900/50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black">
              {isBn ? 'উইজেটের ডিজাইন ও পাতলা মাপ' : 'Widget Material & Slimness'}
            </span>
            <button
              type="button"
              onClick={() => setUltraSlim((v) => !v)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                ultraSlim
                  ? 'bg-[#006A4E] text-white border-[#006A4E]'
                  : isDay
                  ? 'bg-slate-100 text-slate-700 border-slate-200'
                  : 'bg-[#0b2b30] text-emerald-200 border-emerald-800'
              }`}
            >
              {ultraSlim
                ? isBn
                  ? 'আল্ট্রা-স্লিম: চালু'
                  : 'Ultra-Slim: ON'
                : isBn
                ? 'স্ট্যান্ডার্ড সাইজ'
                : 'Standard Size'}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'frosted', labelBn: 'ফ্রস্টেড গ্লাস', labelEn: 'Frosted' },
                { id: 'obsidian', labelBn: 'ওবসিডিয়ান', labelEn: 'Obsidian' },
                { id: 'emerald', labelBn: 'এমারেল্ড', labelEn: 'Emerald' },
                { id: 'snow', labelBn: 'ক্লিন হোয়াইট', labelEn: 'Snow' },
              ] as const
            ).map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => setSurfaceTheme(theme.id)}
                className={`py-2 px-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer truncate ${
                  surfaceTheme === theme.id
                    ? 'bg-[#006A4E] text-white border-[#006A4E]'
                    : isDay
                    ? 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                    : 'bg-[#0b2b30] text-slate-200 border-emerald-900/60 hover:border-emerald-500'
                }`}
              >
                {isBn ? theme.labelBn : theme.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Wallpaper & City Sync */}
        <div
          className={`p-3.5 rounded-2xl border space-y-3 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#062024] border-emerald-900/50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black">
              {isBn ? 'ফোন ওয়ালপেপার প্রিভিউ ও শহর' : 'Wallpaper Backdrop & City'}
            </span>
            <select
              value={selectedCity.name}
              onChange={(e) => {
                const found = POPULAR_CITIES.find((c) => c.name === e.target.value);
                if (found) {
                  setSelectedCity(found);
                  try {
                    localStorage.setItem('zikrmate_salat_city', JSON.stringify(found));
                  } catch {}
                }
              }}
              className={`text-[11px] font-bold px-2 py-1 rounded-lg border outline-none cursor-pointer ${
                isDay
                  ? 'bg-slate-50 border-slate-200 text-slate-800'
                  : 'bg-[#0b2b30] border-emerald-800 text-emerald-100'
              }`}
            >
              {POPULAR_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(Object.keys(wallpaperStyles) as WallpaperBackdropId[]).map((wpKey) => (
              <button
                key={wpKey}
                type="button"
                onClick={() => setWallpaper(wpKey)}
                className={`py-2 px-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer truncate ${
                  wallpaper === wpKey
                    ? 'bg-[#006A4E] text-white border-[#006A4E]'
                    : isDay
                    ? 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400'
                    : 'bg-[#0b2b30] text-slate-200 border-emerald-900/60 hover:border-emerald-500'
                }`}
              >
                {isBn ? wallpaperStyles[wpKey].nameBn : wallpaperStyles[wpKey].nameEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* All 4 Live Slim Widgets Side-by-Side Showcase */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black">
            {isBn ? 'সকল স্লিম উইজেট একসাথে প্রিভিউ (ট্যাপ করে টেস্ট করুন)' : 'All Slim Live Widgets'}
          </h2>
          <span className={`text-[11px] font-semibold ${isDay ? 'text-slate-500' : 'text-emerald-300/75'}`}>
            {isBn ? 'লাইভ সময় ও জিকির সক্রিয়' : 'Live sync active'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {presetMeta.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-2xl border space-y-2 ${
                isDay ? 'bg-slate-100/80 border-slate-200/80' : 'bg-[#04161a] border-emerald-900/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-extrabold truncate">{isBn ? item.titleBn : item.titleEn}</span>
                <button
                  type="button"
                  onClick={() => setActivePreset(item.id)}
                  className={`text-[10.5px] font-bold px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    activePreset === item.id
                      ? 'bg-[#006A4E] text-white'
                      : isDay
                      ? 'bg-white text-slate-700 border border-slate-200'
                      : 'bg-[#0b2b30] text-emerald-200'
                  }`}
                >
                  {activePreset === item.id
                    ? isBn
                      ? 'নির্বাচিত'
                      : 'Selected'
                    : isBn
                    ? 'সিলেক্ট করুন'
                    : 'Select'}
                </button>
              </div>

              <SlimLiveWidgetCard
                presetId={item.id}
                surface={surfaceTheme}
                ultraSlim={ultraSlim}
                lang={lang}
                prayerData={prayerData}
                city={selectedCity}
                now={now}
                dailyZikrCount={effectiveZikrTotal}
                activeZikrName={activeZikrTitle}
                onTapZikr={handleTapWidgetZikr}
                onRefreshLocation={handleRefreshGPS}
                isRefreshing={isRefreshingLoc}
                onQuickAction={handleQuickAction}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Honest Android System Widgets Drawer Guide + Native Kit Download */}
      <div
        className={`p-4 rounded-2xl border space-y-3 ${
          isDay ? 'bg-amber-50/75 border-amber-200/90 text-slate-800' : 'bg-[#071f23] border-amber-500/30 text-slate-200'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className={`text-xs sm:text-sm font-black ${isDay ? 'text-amber-900' : 'text-amber-300'}`}>
              {isBn
                ? 'ফোনের সিস্টেম "Apps | Widgets" লিস্টে কেন দেখায় না ও কীভাবে বসাবেন?'
                : 'Why Web/PWA Apps Do Not Appear in Android "Widgets" List & How to Setup'}
            </h3>
            <p className="text-[11px] leading-relaxed mt-1 opacity-90">
              {isBn
                ? 'Android সিস্টেমের নিয়ম অনুযায়ী শুধু Play Store বা নেটিভ .APK ফাইলের ভেতরে থাকা Kotlin AppWidgetProvider কোডই ফোনের "Widgets" ড্রয়ারে দেখায় (যেমন মুসলিম বাংলা)। ব্রাউজার/PWA অ্যাপকে Android সরাসরি সেখানে দেখায় না—তবে নিচের ২টি উপায়ে আজই হোম স্ক্রিনে ব্যবহার করতে পারবেন:'
                : 'Android OS only lists native .APK AppWidgetProviders in the system launcher Widgets drawer. Web/PWA apps use these 2 working alternatives today:'}
            </p>
          </div>
        </div>

        <ol className="text-[11px] space-y-1.5 pl-4 list-decimal leading-relaxed opacity-90">
          {isBn ? (
            <>
              <li>
                <strong>HTML / Web Widget দিয়ে হোম স্ক্রিনে:</strong> উপরের <em>&quot;অফলাইন উইজেট (.html)&quot;</em> ডাউনলোড করে Android-এর যেকোনো ফ্রি <em>HTML Widget / Web Widget</em> অ্যাপে সেট করলে হিজরি, বঙ্গাব্দ ও ৫ ওয়াক্তের লাইভ উইজেট হোম স্ক্রিনে চলবে।
              </li>
              <li>
                <strong>অ্যাপ আইকন ও পিন করা উইজেট:</strong> Chrome থেকে Zikr+ ইনস্টল করলে হোম স্ক্রিন আইকনে লং-প্রেস করে শর্টকাট পাবেন, আর উপরে <em>&quot;অ্যাপে পিন করুন&quot;</em> চাপলে সালাত পেজে লাইভ উইজেটটি স্থায়ীভাবে থাকবে।
              </li>
              <li>
                <strong>নিজস্ব Native APK বানালে:</strong> নিচের বাটন থেকে <em>Android AppWidgetProvider (Kotlin + XML)</em> কোড কিট ডাউনলোড করে Android Studio প্রজেক্টে দিলে ফোনের সিস্টেম Widgets মেনুতেও দেখাবে।
              </li>
            </>
          ) : (
            <>
              <li>
                <strong>Offline Live HTML Widget:</strong> Download the self-contained <em>.html</em> widget above and load it in any Android HTML/WebView Widget app or KWGT setup.
              </li>
              <li>
                <strong>Pinned App Shortcuts:</strong> Install Zikr+ via Chrome and long-press the home icon for quick shortcuts, or tap <em>Pin to App</em> above.
              </li>
              <li>
                <strong>For Native APK Builds:</strong> Download the Kotlin <em>AppWidgetProvider + XML</em> starter bundle below to register native launcher widgets in Android Studio.
              </li>
            </>
          )}
        </ol>

        <div className="pt-1 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              downloadAndroidAppWidgetKit(selectedCity);
              setExportStatus(
                isBn
                  ? 'Android Native AppWidget কোড কিট (.txt) ডাউনলোড হয়েছে!'
                  : 'Android Native AppWidget starter kit downloaded!'
              );
              setTimeout(() => setExportStatus(null), 3000);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
              isDay
                ? 'bg-white border-amber-300 text-amber-900 hover:bg-amber-100'
                : 'bg-amber-500/15 border-amber-400/35 text-amber-200 hover:bg-amber-500/25'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>
              {isBn
                ? 'Android APK উইজেট কোড কিট ডাউনলোড (Kotlin + XML)'
                : 'Download Android APK Widget Kit (Kotlin + XML)'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
