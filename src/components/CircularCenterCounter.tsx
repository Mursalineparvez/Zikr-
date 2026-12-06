import React, { useEffect, useState, useRef, useMemo } from 'react';
import { RotateCcw, BookmarkPlus, Sparkles, ChevronRight } from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { ZIKIR_UI } from '../utils/zikirTranslations';
import { calculatePrayerTimes, POPULAR_CITIES } from '../utils/prayerTimes';
import { formatLocalizedNumber, SALAT_TEXTS } from '../utils/salatTranslations';

interface CircularCenterCounterProps {
  totalCount: number;
  dailyCount?: number;
  totalZikrs: number;
  completedGoals: number;
  onGlobalReset: () => void;
  onSaveSession: () => void;
  onOpenSalat?: () => void;
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
}

export const CircularCenterCounter: React.FC<CircularCenterCounterProps> = React.memo(({
  totalCount,
  dailyCount,
  totalZikrs,
  completedGoals,
  onGlobalReset,
  onSaveSession,
  onOpenSalat,
  themeMode = 'day',
  selectedLanguage = 'bn',
}) => {
  const isDay = themeMode === 'day';
  const lang = selectedLanguage || 'bn';
  const isBn = lang === 'bn';
  const isAr = lang === 'ar';
  const effectiveDaily = typeof dailyCount === 'number' ? dailyCount : totalCount;

  const [isPopping, setIsPopping] = useState(false);
  const [popParticles, setPopParticles] = useState<{ id: number; text: string }[]>([]);
  const prevCountRef = useRef(totalCount);
  const [liveTick, setLiveTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setLiveTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const slimSalatInfo = useMemo(() => {
    let lat = POPULAR_CITIES[3].lat;
    let lng = POPULAR_CITIES[3].lng;
    let cityName = POPULAR_CITIES[3].name;
    let method: 'MuslimWorldLeague' | 'ISNA' | 'UmmAlQura' | 'Karachi' | 'Egyptian' = 'Karachi';
    let isHanafi = true;
    let hijriOffset = 0;
    let withCaution = true;

    try {
      const savedCity = localStorage.getItem('zikrmate_salat_city');
      if (savedCity) {
        const parsed = JSON.parse(savedCity);
        if (parsed && typeof parsed.lat === 'number' && typeof parsed.lng === 'number') {
          lat = parsed.lat;
          lng = parsed.lng;
          cityName = parsed.name || cityName;
        }
      }
      const savedMethod = localStorage.getItem('zikrmate_salat_method');
      if (savedMethod) method = JSON.parse(savedMethod);
      const savedHanafi = localStorage.getItem('zikrmate_salat_hanafi');
      if (savedHanafi !== null) isHanafi = JSON.parse(savedHanafi);
      const savedOffset = localStorage.getItem('zikrmate_hijri_offset');
      if (savedOffset) hijriOffset = Number(savedOffset) || 0;
      const savedCaution = localStorage.getItem('zikrmate_salat_caution');
      if (savedCaution !== null) withCaution = JSON.parse(savedCaution);
    } catch {}

    const now = new Date();
    const nowMs = now.getTime();
    const isFriday = now.getDay() === 5;
    const prayerData = calculatePrayerTimes(lat, lng, cityName, method, isHanafi, hijriOffset, withCaution, now);

    const activeFard =
      prayerData.fardPrayers.find((p) => p.isActive) ||
      prayerData.fardPrayers[prayerData.fardPrayers.length - 1];

    const activeLookupKey = isFriday && activeFard.id === 'Dhuhr' ? 'Jummah' : activeFard.id;
    const activeName =
      (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[activeLookupKey]?.[lang] ||
      activeFard.name;

    const targetFardMs = prayerData.nextPrayerDate ? prayerData.nextPrayerDate.getTime() : activeFard.endDate.getTime();
    const diffFardSecs = Math.max(0, Math.floor((targetFardMs - nowMs) / 1000));
    const fH = Math.floor(diffFardSecs / 3600);
    const fM = Math.floor((diffFardSecs % 3600) / 60);
    const fS = diffFardSecs % 60;
    const fardCountdown = `${String(fH).padStart(2, '0')}:${String(fM).padStart(2, '0')}:${String(fS).padStart(2, '0')}`;

    const startMs = activeFard.startDate.getTime();
    const endMs = activeFard.endDate.getTime();
    const progress =
      nowMs <= startMs ? 0 : nowMs >= endMs ? 100 : Math.min(100, Math.max(0, ((nowMs - startMs) / Math.max(1, endMs - startMs)) * 100));

    // Nafl countdown
    const fajrMs = prayerData.fajrDate.getTime();
    const sunriseMs = prayerData.sunriseDate.getTime();
    const dhuhrMs = prayerData.dhuhrDate.getTime();
    const maghribMs = prayerData.maghribDate.getTime();
    const ishaMs = prayerData.ishaDate.getTime();
    const ishaFard = prayerData.fardPrayers.find((f) => f.id === 'Isha');
    const tomorrowFajrMs = ishaFard ? ishaFard.endDate.getTime() : fajrMs + 86400000;

    const ishraqStartMs = sunriseMs + 15 * 60000;
    const chastStartMs = sunriseMs + Math.round((dhuhrMs - sunriseMs) * 0.45);
    const zawalStartMs = dhuhrMs - 7 * 60000;
    const awwabinStartMs = maghribMs + 10 * 60000;
    const tahajjudStartMs = prayerData.tahajjudDate.getTime();
    const prevTahajjudMs = tahajjudStartMs - 86400000;

    let naflKey: 'Ishraq' | 'Chast' | 'Awwabin' | 'Tahajjud' = 'Tahajjud';
    let naflTargetMs = tahajjudStartMs;
    let isNaflActive = false;

    if (nowMs < fajrMs) {
      if (nowMs >= prevTahajjudMs) {
        naflKey = 'Tahajjud';
        naflTargetMs = fajrMs;
        isNaflActive = true;
      } else {
        naflKey = 'Tahajjud';
        naflTargetMs = prevTahajjudMs;
        isNaflActive = false;
      }
    } else if (nowMs < ishraqStartMs) {
      naflKey = 'Ishraq';
      naflTargetMs = ishraqStartMs;
    } else if (nowMs < chastStartMs) {
      naflKey = 'Ishraq';
      naflTargetMs = chastStartMs;
      isNaflActive = true;
    } else if (nowMs < zawalStartMs) {
      naflKey = 'Chast';
      naflTargetMs = zawalStartMs;
      isNaflActive = true;
    } else if (nowMs < awwabinStartMs) {
      naflKey = 'Awwabin';
      naflTargetMs = awwabinStartMs;
    } else if (nowMs < ishaMs) {
      naflKey = 'Awwabin';
      naflTargetMs = ishaMs;
      isNaflActive = true;
    } else if (nowMs < tahajjudStartMs) {
      naflKey = 'Tahajjud';
      naflTargetMs = tahajjudStartMs;
    } else {
      naflKey = 'Tahajjud';
      naflTargetMs = tomorrowFajrMs;
      isNaflActive = true;
    }

    const diffNaflSecs = Math.max(0, Math.floor((naflTargetMs - nowMs) / 1000));
    const nH = Math.floor(diffNaflSecs / 3600);
    const nM = Math.floor((diffNaflSecs % 3600) / 60);
    const nS = diffNaflSecs % 60;
    const naflCountdown = `${String(nH).padStart(2, '0')}:${String(nM).padStart(2, '0')}:${String(nS).padStart(2, '0')}`;

    const naflName =
      naflKey === 'Chast'
        ? isBn
          ? 'চাশত'
          : isAr
          ? 'الضحى'
          : lang === 'en'
          ? 'Duha'
          : (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>).Chast?.[lang] || 'Duha'
        : (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[naflKey]?.[lang] || naflKey;

    const remainingText = (SALAT_TEXTS.hero.remaining as Record<string, string>)?.[lang] || (isBn ? 'বাকি' : 'left');
    const naflStatusText = isNaflActive
      ? remainingText
      : isBn
      ? 'শুরু'
      : isAr
      ? 'يبدأ'
      : 'starts';

    return {
      activeName,
      fardCountdown,
      remainingText,
      progress,
      naflName,
      naflCountdown,
      naflStatusText,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveTick, lang, isBn, isAr]);

  // Pop-up trigger when totalCount increments
  useEffect(() => {
    if (totalCount > prevCountRef.current) {
      setIsPopping(true);
      const newId = Date.now();
      setPopParticles((prev) => [...prev.slice(-4), { id: newId, text: '+1' }]);

      const timeout = setTimeout(() => {
        setIsPopping(false);
      }, 350);

      const particleTimeout = setTimeout(() => {
        setPopParticles((prev) => prev.filter((p) => p.id !== newId));
      }, 700);

      prevCountRef.current = totalCount;
      return () => {
        clearTimeout(timeout);
        clearTimeout(particleTimeout);
      };
    }
    prevCountRef.current = totalCount;
  }, [totalCount]);

  return (
    <section
      id="main-circular-center-counter"
      className={`relative overflow-hidden rounded-[28px] transition-all duration-300 pt-3.5 pb-5 px-4 sm:pt-4 sm:pb-6 sm:px-6 flex flex-col items-center justify-center text-center border shadow-sm ${
        isDay
          ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.06)]'
          : 'bg-[var(--app-dark-surface,#062024)] border-[var(--app-dark-border,#184850)] shadow-black/80'
      }`}
    >
      {/* Ambient background soft glow */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none animate-nur-breathe ${
          isDay ? 'bg-emerald-500/10' : 'bg-emerald-400/15'
        }`}
      />

      {/* Ultra-Slim Live Salat Countdown Card */}
      <button
        type="button"
        onClick={onOpenSalat}
        aria-label={isBn ? 'সালাতের সময়সূচি দেখুন' : 'View Salat Times'}
        className={`relative z-10 w-full max-w-xl mb-3 overflow-hidden rounded-2xl text-white text-left transition-all active:scale-[0.99] cursor-pointer shadow-xs ${
          isDay
            ? 'bg-gradient-to-r from-[var(--app-primary-dark,#043b2c)] via-[var(--app-primary,#06523d)] to-[var(--app-primary-mid,#08674c)]'
            : 'bg-gradient-to-r from-[#03261c] via-[#06382a] to-[#084c39] border border-teal-800/60'
        }`}
      >
        <div className="px-3.5 py-2 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1.5 sm:gap-2 min-w-0">
            <span className="text-[14px] sm:text-base font-black tracking-tight leading-none text-amber-300 shrink-0">
              {slimSalatInfo.activeName}
            </span>
            <span className="text-[15px] sm:text-[18px] font-mono font-black tracking-tight tabular-nums leading-none text-white shrink-0">
              {formatLocalizedNumber(slimSalatInfo.fardCountdown, lang)}
            </span>
            <span className="text-[10px] font-semibold leading-none text-emerald-200/80 shrink-0">
              {slimSalatInfo.remainingText}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 sm:gap-2 min-w-0 shrink-0">
            <span className="text-[13px] sm:text-[15px] font-black tracking-tight leading-none text-teal-300 truncate">
              {slimSalatInfo.naflName}
            </span>
            <span className="text-[14px] sm:text-[17px] font-mono font-black tracking-tight tabular-nums leading-none text-white shrink-0">
              {formatLocalizedNumber(slimSalatInfo.naflCountdown, lang)}
            </span>
            <span className="text-[10px] font-semibold leading-none text-emerald-200/80 shrink-0">
              {slimSalatInfo.naflStatusText}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-emerald-200/70 shrink-0 self-center" />
          </div>
        </div>

        <div className="w-full h-[3px] bg-black/25">
          <div
            className="h-full bg-gradient-to-r from-emerald-300 via-amber-300 to-amber-400 transition-all duration-1000"
            style={{ width: `${slimSalatInfo.progress}%` }}
          />
        </div>
      </button>

      {/* Large Circular Center Counter Gauge */}
      <div className="relative z-10 my-2 flex items-center justify-center">
        {/* Floating "+1" Pop Particles */}
        {popParticles.map((particle) => (
          <span
            key={particle.id}
            className="absolute -top-4 font-black text-lg text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)] drop-shadow-md pointer-events-none z-30 animate-out fade-out slide-out-to-top duration-700"
          >
            {particle.text}
          </span>
        ))}

        {/* Outer Circle Container */}
        <div
          className={`relative w-60 h-60 sm:w-68 sm:h-68 rounded-full p-3 transition-transform duration-200 ease-out flex items-center justify-center ${
            isPopping ? 'scale-105 ring-8 ring-emerald-500/20' : 'scale-100'
          } ${
            isDay
              ? 'bg-gradient-to-tr from-[var(--app-primary,#006A4E)] to-[var(--app-primary-mid,#059669)] shadow-md shadow-emerald-900/15'
              : 'bg-gradient-to-tr from-[var(--app-dark-canvas,#03171b)] via-[var(--app-dark-surface-soft,#0c3138)] to-[var(--app-primary-mid,#059669)] shadow-black/80'
          }`}
        >
          {/* Inner Dial Face */}
          <div
            className={`w-full h-full rounded-full flex flex-col items-center justify-center p-4 relative shadow-inner transition-transform duration-200 ${
              isPopping ? 'scale-[1.02]' : 'scale-100'
            } ${
              isDay
                ? 'bg-white border-2 border-white'
                : 'bg-gradient-to-b from-[var(--app-dark-surface,#062024)] via-[var(--app-dark-surface-soft,#0c3138)] to-[var(--app-dark-surface,#062024)] border border-[var(--app-dark-border,#184850)]'
            }`}
          >
            {/* Dotted Orbit Path Around Ring */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 200 200"
            >
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke={isDay ? 'var(--app-primary, #006A4E)' : 'var(--app-primary-light, #6ee7b7)'}
                strokeWidth="2.5"
                strokeDasharray="3 4"
              />
              {/* Individual Dotted Beads */}
              {Array.from({ length: 33 }).map((_, i) => {
                const angle = (i * 360) / 33 - 90;
                const rad = (angle * Math.PI) / 180;
                const r = 90;
                const cx = 100 + r * Math.cos(rad);
                const cy = 100 + r * Math.sin(rad);
                const currentBead = totalCount > 0 ? (totalCount - 1) % 33 : -1;
                const isCurrent = i === currentBead;
                const isPassed = totalCount > 0 && i <= currentBead;
                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r={isCurrent ? 4 : isPassed ? 2.5 : 1.8}
                    className="transition-all duration-200"
                    fill={
                      isCurrent
                        ? '#f59e0b'
                        : isDay
                        ? 'var(--app-primary, #006A4E)'
                        : 'var(--app-primary-light, #6ee7b7)'
                    }
                  />
                );
              })}
            </svg>

            {/* Upper Golden Star Label */}
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-[var(--app-primary-light,#6ee7b7)] mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span>{ZIKIR_UI.masterTasbeehCount[selectedLanguage] || 'Master Tasbeeh Count'}</span>
            </div>

            {/* Giant Bold Counter Digits */}
            <div
              className={`text-4xl sm:text-5xl font-black tracking-tight font-sans drop-shadow-xs select-none transition-all duration-150 ${
                isPopping
                  ? 'scale-110 text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)]'
                  : isDay
                  ? 'text-[var(--app-ink,#004D38)]'
                  : 'text-white'
              }`}
            >
              {totalCount.toLocaleString()}
            </div>

            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">
              {ZIKIR_UI.masterTasbeehCount[selectedLanguage] || 'Total Tasbeeh Count'}
            </span>

            {/* Breakdown Indicator inside circle (strictly user-earned, 0 when none) */}
            <div className="mt-2 flex items-center justify-center text-[10px] font-bold">
              <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[var(--app-surface-soft,#e9f6ef)] dark:bg-[var(--app-dark-surface-soft,#0c3138)] border border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border,#184850)] text-slate-700 dark:text-slate-200">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span>{ZIKIR_UI.todayDhikr[selectedLanguage] || "Today's Dhikr:"}</span>
                <span className="font-mono tabular-nums text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)] font-extrabold">
                  {effectiveDaily.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Controls beneath Circular Counter */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 mt-4 w-full max-w-sm">
        {/* Save Button: Save to History */}
        <button
          type="button"
          onClick={onSaveSession}
          className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold shadow-sm transition active:scale-95 cursor-pointer bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#00523c)] text-white"
        >
          <BookmarkPlus className="w-4 h-4 text-[var(--app-primary-light,#6ee7b7)]" />
          <span>{ZIKIR_UI.saveSession[selectedLanguage] || 'Save Session to History'}</span>
        </button>

        {/* Right Red Reset Button: Reset All */}
        <button
          type="button"
          onClick={onGlobalReset}
          className={`flex-1 min-w-[120px] flex items-center justify-center gap-1.5 py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold transition active:scale-95 cursor-pointer border ${
            isDay
              ? 'bg-[var(--app-surface,#ffffff)] hover:bg-rose-50 text-rose-600 border-rose-300 shadow-xs'
              : 'bg-[#221215] hover:bg-rose-950/60 text-rose-300 border-rose-900/50'
          }`}
        >
          <RotateCcw className="w-4 h-4 text-rose-500" />
          <span>{ZIKIR_UI.resetAll[selectedLanguage] || 'Reset All'}</span>
        </button>
      </div>
    </section>
  );
});
