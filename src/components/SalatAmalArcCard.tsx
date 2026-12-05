import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Infinity as InfinityIcon,
  List,
  Sparkles,
  Sun,
  Sunrise as SunriseIcon,
  Sunset as SunsetIcon,
} from 'lucide-react';
import { FormattedPrayerTimes, formatTime12h } from '../utils/prayerTimes';
import { AamalDayLog, ThemeMode, ZikrLanguage } from '../types';
import {
  WAQT_SALAH_PLANS,
  getAamalLogForDate,
  getTodayDateKey,
  saveAamalLogForDate,
} from '../utils/aamalTrackerData';
import { formatLocalizedNumber, SALAT_TEXTS } from '../utils/salatTranslations';
import { soundHaptics } from '../utils/audioHaptics';

export type WaqtNodeKey = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
export type NaflNodeKey = 'Ishraq' | 'Chast' | 'Awwabin' | 'Tahajjud';

interface SalatAmalArcCardProps {
  prayerData: FormattedPrayerTimes;
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  soundEnabled: boolean;
  liveTick: number;
  completedPrayers: Record<string, boolean>;
  onSyncPrayerCompleted: (prayerKey: WaqtNodeKey, completed: boolean) => void;
  onOpenPrayerDetails?: (prayerKey: WaqtNodeKey) => void;
  activePrayerName?: string;
  liveCountdownStr?: string;
  activeWaqtProgress?: number;
  activeTimeRange?: string;
  nextPrayerLabel?: string;
  remainingLabel?: string;
  isFriday?: boolean;
}

type NaflFilterMode = 'nafl_all' | `nafl_${NaflNodeKey}`;
type ActiveFilterMode = 'all' | 'anytime' | WaqtNodeKey | NaflFilterMode;

interface Point2D {
  x: number;
  y: number;
}

// Smooth cubic Bezier control points calibrated to match the curved solar-prayer horizon arc
const ARC_P0: Point2D = { x: 48, y: 128 };   // Fajr (straddling dashed horizon on left)
const ARC_C1: Point2D = { x: 136, y: -4 };   // Upper-left climb control point
const ARC_C2: Point2D = { x: 316, y: 6 };    // Upper-right descent control point
const ARC_P3: Point2D = { x: 380, y: 146 };  // Isha (inside shaded below-horizon band on right)
const HORIZON_Y = 118;

// Parallel Nafl arc directly beneath the main prayer arc (after Fajr -> Tahajjud)
const NAFL_P0: Point2D = { x: 66, y: 214 };  // Ishraq (after Fajr / post-sunrise)
const NAFL_C1: Point2D = { x: 146, y: 126 }; // Parallel lower-left climb
const NAFL_C2: Point2D = { x: 296, y: 134 }; // Parallel lower-right descent
const NAFL_P3: Point2D = { x: 352, y: 222 }; // Tahajjud (last third of night before Fajr)

const NODE_T_MAP: Record<WaqtNodeKey, number> = {
  Fajr: 0.0,
  Dhuhr: 0.45,
  Asr: 0.68,
  Maghrib: 0.85,
  Isha: 1.0,
};

const NAFL_NODE_T_MAP: Record<NaflNodeKey, number> = {
  Ishraq: 0.0,
  Chast: 0.34,
  Awwabin: 0.70,
  Tahajjud: 1.0,
};

const WAQT_ORDER: WaqtNodeKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const NAFL_ORDER: NaflNodeKey[] = ['Ishraq', 'Chast', 'Awwabin', 'Tahajjud'];

const NAFL_ITEM_ID_BY_KEY: Record<NaflNodeKey, string> = {
  Ishraq: 'ishraq',
  Chast: 'duha',
  Awwabin: 'awwabin',
  Tahajjud: 'tahajjud',
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPoint(p1: Point2D, p2: Point2D, t: number): Point2D {
  return { x: lerp(p1.x, p2.x, t), y: lerp(p1.y, p2.y, t) };
}

function evalCubicBezierOn(
  p0: Point2D,
  c1: Point2D,
  c2: Point2D,
  p3: Point2D,
  t: number
): Point2D {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * c1.x + 3 * u * tt * c2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * c1.y + 3 * u * tt * c2.y + ttt * p3.y,
  };
}

function evalCubicBezier(t: number): Point2D {
  return evalCubicBezierOn(ARC_P0, ARC_C1, ARC_C2, ARC_P3, t);
}

// De Casteljau split for exact progress sub-curve from t = 0 to t = currentT
function getSubCubicBezierPathOn(
  p0: Point2D,
  c1: Point2D,
  c2: Point2D,
  p3: Point2D,
  t: number
): { path: string; endPoint: Point2D } {
  const clampedT = Math.max(0, Math.min(1, t));
  const p01 = lerpPoint(p0, c1, clampedT);
  const p12 = lerpPoint(c1, c2, clampedT);
  const p23 = lerpPoint(c2, p3, clampedT);
  const p012 = lerpPoint(p01, p12, clampedT);
  const p123 = lerpPoint(p12, p23, clampedT);
  const endPoint = lerpPoint(p012, p123, clampedT);

  const path = `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} C ${p01.x.toFixed(2)} ${p01.y.toFixed(2)}, ${p012.x.toFixed(2)} ${p012.y.toFixed(2)}, ${endPoint.x.toFixed(2)} ${endPoint.y.toFixed(2)}`;
  return { path, endPoint };
}

function getSubCubicBezierPath(t: number): { path: string; endPoint: Point2D } {
  return getSubCubicBezierPathOn(ARC_P0, ARC_C1, ARC_C2, ARC_P3, t);
}

const FULL_ARC_PATH = `M ${ARC_P0.x} ${ARC_P0.y} C ${ARC_C1.x} ${ARC_C1.y}, ${ARC_C2.x} ${ARC_C2.y}, ${ARC_P3.x} ${ARC_P3.y}`;
const FULL_NAFL_ARC_PATH = `M ${NAFL_P0.x} ${NAFL_P0.y} C ${NAFL_C1.x} ${NAFL_C1.y}, ${NAFL_C2.x} ${NAFL_C2.y}, ${NAFL_P3.x} ${NAFL_P3.y}`;

const FARDH_ID_BY_WAQT = (isFriday: boolean): Record<WaqtNodeKey, string> => ({
  Fajr: 'fajr',
  Dhuhr: isFriday ? 'jummah_fardh' : 'dhuhr',
  Asr: 'asr',
  Maghrib: 'maghrib',
  Isha: 'isha',
});

export const SalatAmalArcCard: React.FC<SalatAmalArcCardProps> = ({
  prayerData,
  themeMode,
  selectedLanguage,
  soundEnabled,
  liveTick,
  completedPrayers,
  onSyncPrayerCompleted,
  onOpenPrayerDetails,
  activePrayerName,
  liveCountdownStr,
  activeWaqtProgress = 0,
  activeTimeRange,
  nextPrayerLabel,
  remainingLabel,
  isFriday: isFridayProp,
}) => {
  const isDay = themeMode === 'day';
  const lang = selectedLanguage || 'bn';
  const isBn = lang === 'bn';
  const isAr = lang === 'ar';
  const isFriday = isFridayProp ?? new Date().getDay() === 5;
  const todayKey = getTodayDateKey();

  const [dayLog, setDayLog] = useState<AamalDayLog>(() => getAamalLogForDate(todayKey));
  const [activeFilter, setActiveFilter] = useState<ActiveFilterMode>('all');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  // Keep Aamal log synced when completedPrayers changes externally (e.g. from Tracker tab)
  useEffect(() => {
    const fardMap = FARDH_ID_BY_WAQT(isFriday);
    setDayLog((prev) => {
      let changed = false;
      const updatedItems = prev.items.map((item) => {
        for (const waqt of WAQT_ORDER) {
          if (item.id === fardMap[waqt]) {
            const externalVal = Boolean(completedPrayers[waqt]);
            if (item.completed !== externalVal) {
              changed = true;
              return { ...item, completed: externalVal };
            }
          }
        }
        return item;
      });
      if (!changed) return prev;
      const completedCount = updatedItems.filter((i) => i.completed).length;
      const nextLog: AamalDayLog = {
        ...prev,
        items: updatedItems,
        completedRatio: updatedItems.length > 0 ? completedCount / updatedItems.length : 0,
      };
      saveAamalLogForDate(todayKey, nextLog);
      return nextLog;
    });
  }, [completedPrayers, isFriday, todayKey]);

  // Build item-ID lookup for each of the 5 waqts, the 4 parallel Nafl prayers, and "Any time"
  const { waqtItemIds, naflItemIds, anytimeItemIds, itemById } = useMemo(() => {
    const map = new Map(dayLog.items.map((it) => [it.id, it]));
    const dhuhrPlanId = isFriday ? 'jummah' : 'dhuhr';
    const planLookup: Record<WaqtNodeKey, string> = {
      Fajr: 'fajr',
      Dhuhr: dhuhrPlanId,
      Asr: 'asr',
      Maghrib: 'maghrib',
      Isha: 'isha',
    };

    const wIds: Record<WaqtNodeKey, string[]> = {
      Fajr: [],
      Dhuhr: [],
      Asr: [],
      Maghrib: [],
      Isha: [],
    };
    const allWaqtSet = new Set<string>();

    for (const waqt of WAQT_ORDER) {
      const plan = WAQT_SALAH_PLANS.find((p) => p.waqtId === planLookup[waqt]);
      if (plan) {
        const ids = plan.items.map((i) => i.id).filter((id) => map.has(id));
        wIds[waqt] = ids;
        ids.forEach((id) => allWaqtSet.add(id));
      }
    }

    const nIds: Record<NaflNodeKey, string[]> = {
      Ishraq: [],
      Chast: [],
      Awwabin: [],
      Tahajjud: [],
    };
    const allNaflSet = new Set<string>();
    for (const nk of NAFL_ORDER) {
      const targetId = NAFL_ITEM_ID_BY_KEY[nk];
      if (map.has(targetId)) {
        nIds[nk] = [targetId];
        allNaflSet.add(targetId);
      }
    }

    // Exclude alternate Friday/regular Dhuhr items from anytime list
    const excludedAltPlanId = isFriday ? 'dhuhr' : 'jummah';
    const altPlan = WAQT_SALAH_PLANS.find((p) => p.waqtId === excludedAltPlanId);
    const altSet = new Set<string>(altPlan ? altPlan.items.map((i) => i.id) : []);

    const anyIds = dayLog.items
      .filter((item) => !allWaqtSet.has(item.id) && !allNaflSet.has(item.id) && !altSet.has(item.id))
      .map((item) => item.id);

    return { waqtItemIds: wIds, naflItemIds: nIds, anytimeItemIds: anyIds, itemById: map };
  }, [dayLog.items, isFriday]);

  // Compute completion counts per waqt, per nafl, anytime, and overall
  const stats = useMemo(() => {
    const perWaqt: Record<WaqtNodeKey, { done: number; total: number }> = {
      Fajr: { done: 0, total: 0 },
      Dhuhr: { done: 0, total: 0 },
      Asr: { done: 0, total: 0 },
      Maghrib: { done: 0, total: 0 },
      Isha: { done: 0, total: 0 },
    };

    let waqtDoneTotal = 0;
    let waqtTotalAll = 0;

    for (const waqt of WAQT_ORDER) {
      const ids = waqtItemIds[waqt];
      const done = ids.filter((id) => itemById.get(id)?.completed).length;
      perWaqt[waqt] = { done, total: ids.length };
      waqtDoneTotal += done;
      waqtTotalAll += ids.length;
    }

    const perNafl: Record<NaflNodeKey, { done: number; total: number }> = {
      Ishraq: { done: 0, total: 0 },
      Chast: { done: 0, total: 0 },
      Awwabin: { done: 0, total: 0 },
      Tahajjud: { done: 0, total: 0 },
    };
    let naflDoneTotal = 0;
    let naflTotalAll = 0;
    for (const nk of NAFL_ORDER) {
      const ids = naflItemIds[nk];
      const done = ids.filter((id) => itemById.get(id)?.completed).length;
      perNafl[nk] = { done, total: ids.length };
      naflDoneTotal += done;
      naflTotalAll += ids.length;
    }

    const anytimeDone = anytimeItemIds.filter((id) => itemById.get(id)?.completed).length;
    const anytimeTotal = anytimeItemIds.length;

    return {
      perWaqt,
      perNafl,
      naflDoneTotal,
      naflTotalAll,
      anytimeDone,
      anytimeTotal,
      totalDone: waqtDoneTotal + naflDoneTotal + anytimeDone,
      totalAll: waqtTotalAll + naflTotalAll + anytimeTotal,
    };
  }, [waqtItemIds, naflItemIds, anytimeItemIds, itemById]);

  // Live current time formatted + exact piecewise sun position along Fard arc & parallel Nafl arc
  const { nowFormatted, currentT, activeWaqtKey, currentNaflT, activeNaflKey } = useMemo(() => {
    const now = new Date();
    const nowMs = now.getTime();
    const formatted = formatTime12h(now);

    const fajrMs = prayerData.fajrDate.getTime();
    const dhuhrMs = prayerData.dhuhrDate.getTime();
    const asrMs = prayerData.asrDate.getTime();
    const maghribMs = prayerData.maghribDate.getTime();
    const ishaMs = prayerData.ishaDate.getTime();

    let t = 0;
    let active: WaqtNodeKey = 'Fajr';

    if (nowMs <= fajrMs) {
      t = 0;
      active = 'Isha';
    } else if (nowMs < dhuhrMs) {
      const ratio = (nowMs - fajrMs) / Math.max(1, dhuhrMs - fajrMs);
      t = lerp(NODE_T_MAP.Fajr, NODE_T_MAP.Dhuhr, ratio);
      active = 'Fajr';
    } else if (nowMs < asrMs) {
      const ratio = (nowMs - dhuhrMs) / Math.max(1, asrMs - dhuhrMs);
      t = lerp(NODE_T_MAP.Dhuhr, NODE_T_MAP.Asr, ratio);
      active = 'Dhuhr';
    } else if (nowMs < maghribMs) {
      const ratio = (nowMs - asrMs) / Math.max(1, maghribMs - asrMs);
      t = lerp(NODE_T_MAP.Asr, NODE_T_MAP.Maghrib, ratio);
      active = 'Asr';
    } else if (nowMs < ishaMs) {
      const ratio = (nowMs - maghribMs) / Math.max(1, ishaMs - maghribMs);
      t = lerp(NODE_T_MAP.Maghrib, NODE_T_MAP.Isha, ratio);
      active = 'Maghrib';
    } else {
      t = 1;
      active = 'Isha';
    }

    // Parallel Nafl Timeline: After Fajr (Sunrise + 15m) -> Chast -> Awwabin -> Tahajjud
    const sunriseMs = prayerData.sunriseDate.getTime();
    const ishraqStartMs = sunriseMs + 15 * 60000;
    const chastStartMs = sunriseMs + Math.round((dhuhrMs - sunriseMs) * 0.45);
    const zawalStartMs = dhuhrMs - 7 * 60000;
    const awwabinStartMs = maghribMs + 10 * 60000;
    const tahajjudStartMs = prayerData.tahajjudDate.getTime();
    const prevTahajjudMs = tahajjudStartMs - 86400000;

    let naflT = 0;
    let naflActive: NaflNodeKey | null = null;

    if (nowMs < fajrMs) {
      if (nowMs >= prevTahajjudMs) {
        naflT = 1;
        naflActive = 'Tahajjud';
      } else {
        naflT = 0;
        naflActive = null;
      }
    } else if (nowMs < ishraqStartMs) {
      naflT = 0;
      naflActive = null;
    } else if (nowMs < chastStartMs) {
      const ratio = (nowMs - ishraqStartMs) / Math.max(1, chastStartMs - ishraqStartMs);
      naflT = lerp(NAFL_NODE_T_MAP.Ishraq, NAFL_NODE_T_MAP.Chast, ratio);
      naflActive = 'Ishraq';
    } else if (nowMs < awwabinStartMs) {
      const ratio = (nowMs - chastStartMs) / Math.max(1, awwabinStartMs - chastStartMs);
      naflT = lerp(NAFL_NODE_T_MAP.Chast, NAFL_NODE_T_MAP.Awwabin, ratio);
      naflActive = nowMs < zawalStartMs ? 'Chast' : null;
    } else if (nowMs < tahajjudStartMs) {
      const ratio = (nowMs - awwabinStartMs) / Math.max(1, tahajjudStartMs - awwabinStartMs);
      naflT = lerp(NAFL_NODE_T_MAP.Awwabin, NAFL_NODE_T_MAP.Tahajjud, ratio);
      naflActive = nowMs < ishaMs ? 'Awwabin' : null;
    } else {
      naflT = 1;
      naflActive = 'Tahajjud';
    }

    return {
      nowFormatted: formatted,
      currentT: t,
      activeWaqtKey: active,
      currentNaflT: naflT,
      activeNaflKey: naflActive,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prayerData, liveTick]);

  // Live Nafl prayer countdown (matches Fard countdown format HH:MM:SS)
  const naflCountdown = useMemo(() => {
    const nowMs = Date.now();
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

    let key: NaflNodeKey = 'Tahajjud';
    let targetMs = tahajjudStartMs;
    let isActive = false;

    if (nowMs < fajrMs) {
      if (nowMs >= prevTahajjudMs) {
        key = 'Tahajjud';
        targetMs = fajrMs;
        isActive = true;
      } else {
        key = 'Tahajjud';
        targetMs = prevTahajjudMs;
        isActive = false;
      }
    } else if (nowMs < ishraqStartMs) {
      key = 'Ishraq';
      targetMs = ishraqStartMs;
      isActive = false;
    } else if (nowMs < chastStartMs) {
      key = 'Ishraq';
      targetMs = chastStartMs;
      isActive = true;
    } else if (nowMs < zawalStartMs) {
      key = 'Chast';
      targetMs = zawalStartMs;
      isActive = true;
    } else if (nowMs < awwabinStartMs) {
      key = 'Awwabin';
      targetMs = awwabinStartMs;
      isActive = false;
    } else if (nowMs < ishaMs) {
      key = 'Awwabin';
      targetMs = ishaMs;
      isActive = true;
    } else if (nowMs < tahajjudStartMs) {
      key = 'Tahajjud';
      targetMs = tahajjudStartMs;
      isActive = false;
    } else {
      key = 'Tahajjud';
      targetMs = tomorrowFajrMs;
      isActive = true;
    }

    const diffMs = Math.max(0, targetMs - nowMs);
    const totalSecs = Math.floor(diffMs / 1000);
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    const timeStr = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const name =
      key === 'Chast'
        ? isBn
          ? 'চাশত'
          : isAr
          ? 'الضحى'
          : lang === 'en'
          ? 'Duha'
          : (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>).Chast?.[lang] || 'Duha'
        : (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[key]?.[lang] || key;

    const statusLabel = isActive
      ? remainingLabel || (isBn ? 'বাকি' : isAr ? 'متبقي' : 'left')
      : isBn
      ? 'শুরু'
      : isAr
      ? 'يبدأ'
      : 'starts';

    return {
      key,
      filterKey: `nafl_${key}` as NaflFilterMode,
      name,
      timeStr,
      statusLabel,
      isActive,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prayerData, liveTick, lang, isBn, isAr, remainingLabel]);

  const { path: goldenProgressPath, endPoint: sunPoint } = useMemo(
    () => getSubCubicBezierPath(currentT),
    [currentT]
  );

  const { path: naflProgressPath, endPoint: naflDotPoint } = useMemo(
    () => getSubCubicBezierPathOn(NAFL_P0, NAFL_C1, NAFL_C2, NAFL_P3, currentNaflT),
    [currentNaflT]
  );

  // Live permissible vs prohibited (Makruh) solar window check (Sunrise, Zawal, Sunset)
  const waqtValidity = useMemo(() => {
    const nowMs = Date.now();
    const { sunriseDate, solarNoonDate, sunsetDate } = prayerData.solar;

    if (sunriseDate) {
      const ms = sunriseDate.getTime();
      if (nowMs >= ms - 2 * 60000 && nowMs <= ms + 16 * 60000) {
        return {
          isProhibited: true,
          label: isBn ? 'মাকরূহ ওয়াক্ত: সূর্যোদয়' : isAr ? 'وقت كراهة: الشروق' : 'Makruh: Sunrise',
        };
      }
    }
    if (solarNoonDate) {
      const ms = solarNoonDate.getTime();
      if (nowMs >= ms - 10 * 60000 && nowMs <= ms + 2 * 60000) {
        return {
          isProhibited: true,
          label: isBn ? 'মাকরূহ ওয়াক্ত: যাওয়াল' : isAr ? 'وقت كراهة: الزوال' : 'Makruh: Zawal',
        };
      }
    }
    if (sunsetDate) {
      const ms = sunsetDate.getTime();
      if (nowMs >= ms - 16 * 60000 && nowMs <= ms + 2 * 60000) {
        return {
          isProhibited: true,
          label: isBn ? 'মাকরূহ ওয়াক্ত: সূর্যাস্ত' : isAr ? 'وقت كراهة: الغروب' : 'Makruh: Sunset',
        };
      }
    }
    return {
      isProhibited: false,
      label: isBn ? 'সালাতের বৈধ ওয়াক্ত' : isAr ? 'وقت صلاة جائز' : 'Valid prayer time',
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prayerData.solar, liveTick, isBn, isAr]);

  // Precompute the 5 prayer node coordinates and start times
  const nodes = useMemo(() => {
    const startTimes: Record<WaqtNodeKey, string> = {
      Fajr: prayerData.fajr,
      Dhuhr: prayerData.dhuhr,
      Asr: prayerData.asr,
      Maghrib: prayerData.maghrib,
      Isha: prayerData.isha,
    };

    return WAQT_ORDER.map((key) => {
      const pt = evalCubicBezier(NODE_T_MAP[key]);
      const lookupKey = isFriday && key === 'Dhuhr' ? 'Jummah' : key;
      const localizedName =
        (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[lookupKey]?.[lang] ||
        lookupKey;
      const { done, total } = stats.perWaqt[key];
      return {
        key,
        name: localizedName,
        time: startTimes[key],
        x: pt.x,
        y: pt.y,
        done,
        total,
        isAllDone: total > 0 && done === total,
        isCurrent: activeWaqtKey === key,
      };
    });
  }, [prayerData, lang, stats.perWaqt, activeWaqtKey, isFriday]);

  // Precompute the 4 parallel Nafl node coordinates and timing windows (aligned vertically under Fajr, Dhuhr, Maghrib, Isha)
  const naflNodes = useMemo(() => {
    const ishraqInfo = prayerData.nafalPrayers.find((n) => n.id === 'ishraq');
    const chastInfo = prayerData.nafalPrayers.find((n) => n.id === 'chast');
    const awwabinInfo = prayerData.nafalPrayers.find((n) => n.id === 'awwabin');

    const timeRangeByKey: Record<NaflNodeKey, string> = {
      Ishraq: ishraqInfo ? `${ishraqInfo.startTime} - ${ishraqInfo.endTime}` : prayerData.sunrise,
      Chast: chastInfo ? `${chastInfo.startTime} - ${chastInfo.endTime}` : prayerData.sunrise,
      Awwabin: awwabinInfo ? `${awwabinInfo.startTime} - ${awwabinInfo.endTime}` : prayerData.maghrib,
      Tahajjud: `${prayerData.tahajjud} - ${prayerData.fajr}`,
    };

    // Align vertically below Fajr, Dhuhr, Maghrib, and Isha X positions
    const fajrPt = evalCubicBezier(NODE_T_MAP.Fajr);
    const dhuhrPt = evalCubicBezier(NODE_T_MAP.Dhuhr);
    const maghribPt = evalCubicBezier(NODE_T_MAP.Maghrib);
    const ishaPt = evalCubicBezier(NODE_T_MAP.Isha);

    const verticalY = 168; // Neat horizontal row directly underneath the 5-waqt arc

    const coords: Record<NaflNodeKey, Point2D> = {
      Ishraq: { x: fajrPt.x + 8, y: verticalY },
      Chast: { x: dhuhrPt.x - 14, y: verticalY },
      Awwabin: { x: maghribPt.x - 6, y: verticalY },
      Tahajjud: { x: ishaPt.x - 12, y: verticalY },
    };

    return NAFL_ORDER.map((key) => {
      const pt = coords[key];
      const shortName =
        key === 'Chast'
          ? isBn
            ? 'চাশত'
            : isAr
            ? 'الضحى'
            : lang === 'en'
            ? 'Duha'
            : (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>).Chast?.[lang] || 'Duha'
          : (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[key]?.[lang] || key;

      const { done, total } = stats.perNafl[key];
      return {
        key,
        filterKey: `nafl_${key}` as NaflFilterMode,
        name: shortName,
        fullName:
          (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[key]?.[lang] ||
          shortName,
        timeRange: timeRangeByKey[key],
        x: pt.x,
        y: pt.y,
        done,
        total,
        isAllDone: total > 0 && done === total,
        isCurrent: activeNaflKey === key,
        rakatsLabel:
          key === 'Ishraq'
            ? isBn
              ? '২-৪'
              : '2-4'
            : key === 'Chast'
            ? isBn
              ? '২-১২'
              : '2-12'
            : key === 'Awwabin'
            ? isBn
              ? '৬'
              : '6'
            : isBn
            ? '২-১২'
            : '2-12',
      };
    });
  }, [prayerData, lang, isBn, isAr, stats.perNafl, activeNaflKey]);

  const toggleItemCompleted = useCallback(
    (itemId: string) => {
      const fardMap = FARDH_ID_BY_WAQT(isFriday);
      setDayLog((prev) => {
        let nextVal = false;
        const updatedItems = prev.items.map((item) => {
          if (item.id === itemId) {
            nextVal = !item.completed;
            return { ...item, completed: nextVal };
          }
          return item;
        });

        const completedCount = updatedItems.filter((i) => i.completed).length;
        const nextLog: AamalDayLog = {
          ...prev,
          items: updatedItems,
          completedRatio: updatedItems.length > 0 ? completedCount / updatedItems.length : 0,
        };
        saveAamalLogForDate(todayKey, nextLog);

        // Sync if this item is one of the 5 Fardh prayers
        for (const waqt of WAQT_ORDER) {
          if (fardMap[waqt] === itemId) {
            onSyncPrayerCompleted(waqt, nextVal);
            break;
          }
        }

        if (soundEnabled) {
          if (nextVal) soundHaptics.playMilestone();
          else soundHaptics.playTap();
        }

        return nextLog;
      });
    },
    [isFriday, onSyncPrayerCompleted, soundEnabled, todayKey]
  );

  const handleSelectFilter = (mode: ActiveFilterMode) => {
    if (soundEnabled) soundHaptics.playTap();
    if (activeFilter === mode && drawerOpen) {
      setDrawerOpen(false);
    } else {
      setActiveFilter(mode);
      setDrawerOpen(true);
    }
  };

  // Filtered checklist items for the expandable amal panel
  const visibleChecklistItems = useMemo(() => {
    if (activeFilter === 'anytime') {
      return anytimeItemIds
        .map((id) => itemById.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
    }
    if (activeFilter === 'nafl_all') {
      return NAFL_ORDER.flatMap((nk) => naflItemIds[nk])
        .map((id) => itemById.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
    }
    if (activeFilter.startsWith('nafl_')) {
      const nk = activeFilter.replace('nafl_', '') as NaflNodeKey;
      return (naflItemIds[nk] || [])
        .map((id) => itemById.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
    }
    if (activeFilter === 'all') {
      const orderedIds = [
        ...WAQT_ORDER.flatMap((w) => waqtItemIds[w]),
        ...NAFL_ORDER.flatMap((nk) => naflItemIds[nk]),
        ...anytimeItemIds,
      ];
      return orderedIds
        .map((id) => itemById.get(id))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));
    }
    return (waqtItemIds[activeFilter as WaqtNodeKey] || [])
      .map((id) => itemById.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [activeFilter, waqtItemIds, naflItemIds, anytimeItemIds, itemById]);

  const activeFilterTitle = useMemo(() => {
    if (activeFilter === 'all') {
      return isBn ? 'সকল দৈনিক আমল' : isAr ? 'جميع الأعمال اليومية' : 'All Daily Amals';
    }
    if (activeFilter === 'anytime') {
      return isBn ? 'যেকোনো সময়ের আমল' : isAr ? 'أعمال في أي وقت' : 'Any Time Amals';
    }
    if (activeFilter === 'nafl_all') {
      return isBn
        ? 'দৈনিক নফল সালাত (ইশরাক → তাহাজ্জুদ)'
        : isAr
        ? 'النوافل اليومية (الإشراق ← التهجد)'
        : 'Daily Nafl Prayers (Ishraq → Tahajjud)';
    }
    if (activeFilter.startsWith('nafl_')) {
      const nk = activeFilter.replace('nafl_', '') as NaflNodeKey;
      const localizedNafl =
        (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[nk]?.[lang] || nk;
      return isBn
        ? `${localizedNafl} নফল সালাত`
        : isAr
        ? `نافلة ${localizedNafl}`
        : `${localizedNafl} Nafl Prayer`;
    }
    const lookupKey = isFriday && activeFilter === 'Dhuhr' ? 'Jummah' : activeFilter;
    const localizedWaqt =
      (SALAT_TEXTS.prayerNames as Record<string, Record<string, string>>)[lookupKey]?.[lang] ||
      lookupKey;
    return isBn
      ? `${localizedWaqt} ওয়াক্তের আমল`
      : isAr
      ? `أعمال وقت ${localizedWaqt}`
      : `${localizedWaqt} Amals`;
  }, [activeFilter, isAr, isBn, isFriday, lang]);

  // Localized labels matching the reference design
  const amalDoneText = isBn
    ? `${formatLocalizedNumber(stats.totalDone, lang)}/${formatLocalizedNumber(stats.totalAll, lang)} আমল সম্পন্ন`
    : isAr
    ? `${formatLocalizedNumber(stats.totalDone, lang)}/${formatLocalizedNumber(stats.totalAll, lang)} عمل مكتمل`
    : `${stats.totalDone}/${stats.totalAll} amal done`;

  const nowText = isBn
    ? `এখন - ${formatLocalizedNumber(nowFormatted, lang)}`
    : isAr
    ? `الآن - ${formatLocalizedNumber(nowFormatted, lang)}`
    : `Now - ${nowFormatted}`;

  const allAmalLabel = isBn ? 'সব আমল' : isAr ? 'كل الأعمال' : 'All amal';
  const naflGroupLabel = isBn
    ? `নফল - ${formatLocalizedNumber(stats.naflDoneTotal, lang)}/${formatLocalizedNumber(stats.naflTotalAll, lang)}`
    : isAr
    ? `النوافل - ${formatLocalizedNumber(stats.naflDoneTotal, lang)}/${formatLocalizedNumber(stats.naflTotalAll, lang)}`
    : `Nafl - ${stats.naflDoneTotal}/${stats.naflTotalAll}`;
  const anyTimeLabel = isBn
    ? `যেকোনো সময় - ${formatLocalizedNumber(stats.anytimeDone, lang)}/${formatLocalizedNumber(stats.anytimeTotal, lang)}`
    : isAr
    ? `أي وقت - ${formatLocalizedNumber(stats.anytimeDone, lang)}/${formatLocalizedNumber(stats.anytimeTotal, lang)}`
    : `Any time - ${stats.anytimeDone}/${stats.anytimeTotal}`;

  // Theme colors crafted to harmonize with the selected color palette in Day and Night modes
  const cardBg = isDay
    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900 shadow-sm'
    : 'bg-[var(--app-dark-surface,#08201b)] border-[var(--app-dark-border,#184850)] text-emerald-50 shadow-[0_16px_38px_-16px_rgba(0,0,0,0.65)]';
  const trayFill = isDay ? 'url(#salatNightBandDay)' : 'url(#salatNightBandNight)';
  const horizonStroke = isDay ? 'var(--app-border, #b8d8cb)' : 'var(--app-dark-border, #1e5446)';
  const dottedArcStroke = isDay ? 'var(--app-border, #c2ddd2)' : 'var(--app-dark-border, #245e4f)';
  const nodeFill = isDay ? 'var(--app-surface, #FFFFFF)' : 'var(--app-dark-surface-soft, #0b2b24)';
  const nodeRingDefault = isDay ? 'var(--app-border, #c6dfd4)' : 'var(--app-dark-border, #205749)';
  const nodeTextColor = isDay ? 'var(--app-ink, #132a22)' : '#F1F5F9';
  const nodeLabelColor = isDay ? 'var(--app-ink, #1d3b31)' : '#E2E8F0';
  const labelPillFill = isDay ? 'var(--app-surface, #f4fbf8)' : 'var(--app-dark-surface, #08211b)';
  const labelPillTrayFill = isDay ? 'var(--app-surface-soft, #e4f3ec)' : 'var(--app-dark-canvas, #071b16)';

  return (
    <section
      aria-label={isBn ? 'সালাত ও আমল সূর্য-কক্ষপথ' : 'Salat Time and Amal Arc'}
      className={`rounded-[26px] border transition-colors overflow-hidden ${cardBg}`}
    >
      {/* 1. Rich Theme-Matched Hero Header: Amal Progress, Active Waqt, Live Countdown & Adhan */}
      <div
        className={`relative overflow-hidden px-4 sm:px-5 pt-3.5 pb-3.5 text-white ${
          isDay
            ? 'bg-gradient-to-br from-[var(--app-primary-dark,#043b2c)] via-[var(--app-primary,#06523d)] to-[var(--app-primary-mid,#08674c)]'
            : 'bg-gradient-to-br from-[var(--app-dark-canvas,#03261c)] via-[var(--app-dark-surface,#06382a)] to-[var(--app-dark-surface-soft,#084c39)]'
        }`}
      >
        {/* Subtle Top Golden Specular Hairline */}
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent" />
        {/* Warm Ambient Corner Glow */}
        <div className="pointer-events-none absolute -right-10 -top-12 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl" />
        {/* Delicate Geometric Lattice Accent on Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 140"
          className="pointer-events-none absolute -right-4 -bottom-6 w-32 h-32 text-amber-200 opacity-[0.07]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <circle cx="70" cy="70" r="56" strokeDasharray="3 4" />
          <polygon points="70,12 86,54 128,70 86,86 70,128 54,86 12,70 54,54" />
          <circle cx="70" cy="70" r="22" />
        </svg>

        {/* Top Quiet Metadata Strip: "0/63 amal done" | "Now - 9:40 PM" */}
        <div className="relative z-10 flex items-center justify-between gap-2 text-[11.5px] sm:text-xs font-semibold text-emerald-100/85 tabular-nums">
          <span>{amalDoneText}</span>
          <span className="font-mono text-emerald-100/90">{nowText}</span>
        </div>

        {/* Active Waqt + Live Countdown & Live Nafl Countdown */}
        {activePrayerName && liveCountdownStr && (
          <div className="relative z-10 mt-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1.5 sm:gap-2.5 min-w-0">
                <span className="text-[16px] sm:text-2xl font-black tracking-tight leading-none text-amber-300 shrink-0">
                  {activePrayerName}
                </span>

                <span className="text-[17px] sm:text-[26px] font-mono font-black tracking-tight tabular-nums leading-none text-white shrink-0">
                  {formatLocalizedNumber(liveCountdownStr, lang)}
                </span>

                {remainingLabel && (
                  <span className="text-[10px] sm:text-[11px] font-semibold leading-none text-emerald-200/80 shrink-0">
                    {remainingLabel}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSelectFilter(naflCountdown.filterKey)}
                title={
                  isBn
                    ? `নফল সালাত: ${naflCountdown.name} (${naflCountdown.isActive ? 'সময় বাকি' : 'শুরু হতে বাকি'})`
                    : `Nafl Prayer: ${naflCountdown.name}`
                }
                className="flex items-baseline gap-1.5 sm:gap-2 min-w-0 shrink-0 text-right cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <span className="text-[14px] sm:text-xl font-black tracking-tight leading-none text-teal-300 truncate">
                  {naflCountdown.name}
                </span>

                <span className="text-[16px] sm:text-[24px] font-mono font-black tracking-tight tabular-nums leading-none text-white shrink-0">
                  {formatLocalizedNumber(naflCountdown.timeStr, lang)}
                </span>

                <span className="text-[10px] sm:text-[11px] font-semibold leading-none text-emerald-200/80 shrink-0">
                  {naflCountdown.statusLabel}
                </span>
              </button>
            </div>

            {/* Luminous Waqt Progress Bar */}
            <div className="relative w-full h-1.5 rounded-full mt-3 overflow-hidden bg-black/25">
              <div
                className="h-full bg-gradient-to-r from-emerald-300 via-amber-300 to-amber-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(251,191,36,0.55)]"
                style={{ width: `${Math.max(0, Math.min(100, activeWaqtProgress))}%` }}
              />
            </div>

            {/* Quiet Inline Metadata Row: Time Range · Valid/Makruh Status | Next Waqt */}
            {(activeTimeRange || nextPrayerLabel) && (
              <div className="flex items-center justify-between gap-2 mt-2.5 text-[11px] sm:text-xs font-semibold tabular-nums flex-wrap">
                <div className="flex items-center gap-2 min-w-0">
                  {activeTimeRange && (
                    <span className="flex items-center gap-1 font-mono text-emerald-100/85">
                      <Clock className="w-3 h-3 shrink-0 opacity-80" />
                      <span>{formatLocalizedNumber(activeTimeRange, lang)}</span>
                    </span>
                  )}
                  <span aria-hidden="true" className="text-emerald-200/35">·</span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                      waqtValidity.isProhibited ? 'text-rose-300' : 'text-emerald-200'
                    }`}
                  >
                    {waqtValidity.isProhibited ? (
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3 shrink-0 text-emerald-300" />
                    )}
                    <span className="truncate">{waqtValidity.label}</span>
                  </span>
                </div>

                {nextPrayerLabel && (
                  <span className="font-bold text-amber-200 truncate">
                    {nextPrayerLabel}
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. Curved Prayer & Solar Arc Visualization with Integrated Mosque Skyline Backdrop */}
      <div
        className={`relative px-2 sm:px-3 pt-2 pb-1.5 ${
          isDay
            ? 'bg-gradient-to-b from-[var(--app-surface-soft,#f0faf5)] via-[var(--app-surface,#f7fcfa)] to-[var(--app-surface,#ffffff)]'
            : 'bg-gradient-to-b from-[var(--app-dark-surface-soft,#071f1a)] via-[var(--app-dark-surface,#08221c)] to-[var(--app-dark-surface,#08201b)]'
        }`}
      >
        <svg
          viewBox="0 0 420 295"
          className="w-full h-auto block select-none overflow-visible"
          role="img"
          aria-label={
            isBn
              ? 'ফজর থেকে এশা এবং সমান্তরাল নফল নামাজের সময় ও আমলের বক্ররেখা'
              : 'Prayer schedule and parallel Nafl prayer arc from post-Fajr to Tahajjud'
          }
        >
          <defs>
            <filter id="salatSunGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="nodeSoftShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="3"
                floodColor={isDay ? 'var(--app-primary-dark, #054a37)' : '#000000'}
                floodOpacity={isDay ? '0.12' : '0.42'}
              />
            </filter>

            {/* UI-Harmonized Sky Glow under the Solar Arc */}
            <radialGradient id="arcAmbientGlow" cx="50%" cy="62%" r="52%">
              <stop offset="0%" stopColor={isDay ? '#f59e0b' : 'var(--app-primary-light, #34d399)'} stopOpacity={isDay ? '0.13' : '0.14'} />
              <stop offset="60%" stopColor="var(--app-primary-mid, #10b981)" stopOpacity={isDay ? '0.07' : '0.08'} />
              <stop offset="100%" stopColor={isDay ? 'var(--app-surface, #ffffff)' : 'var(--app-dark-surface, #08201b)'} stopOpacity="0" />
            </radialGradient>

            {/* Harmonious Theme Mosque Skyline Fill (Clearly Visible in Day & Night!) */}
            <linearGradient id="mosqueSkylineFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isDay ? 'var(--app-primary, #06664b)' : 'var(--app-primary-light, #34d399)'} stopOpacity={isDay ? '0.26' : '0.28'} />
              <stop offset="100%" stopColor={isDay ? 'var(--app-primary-mid, #0a7d5d)' : 'var(--app-primary-mid, #10b981)'} stopOpacity={isDay ? '0.10' : '0.10'} />
            </linearGradient>

            {/* Subtle Secondary Distant Mosque Layer */}
            <linearGradient id="mosqueDistantFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isDay ? 'var(--app-primary-mid, #0d8a68)' : 'var(--app-primary-light, #6ee7b7)'} stopOpacity={isDay ? '0.13' : '0.13'} />
              <stop offset="100%" stopColor={isDay ? 'var(--app-primary-mid, #0d8a68)' : 'var(--app-primary-mid, #10b981)'} stopOpacity="0.03" />
            </linearGradient>

            {/* Below-Horizon Soft Tinted Night Band */}
            <linearGradient id="salatNightBandDay" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--app-surface-tray, #dff3ea)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--app-surface-soft, #eef8f3)" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="salatNightBandNight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--app-dark-canvas, #041511)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--app-dark-surface, #061c17)" stopOpacity="0.85" />
            </linearGradient>

            {/* Golden Progress Arc Gradient */}
            <linearGradient id="goldenArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* Parallel Nafl Arc Progress Gradient (Serene Teal-Emerald) */}
            <linearGradient id="naflArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isDay ? '#0d9488' : '#2dd4bf'} />
              <stop offset="55%" stopColor={isDay ? '#059669' : '#34d399'} />
              <stop offset="100%" stopColor={isDay ? '#047857' : '#10b981'} />
            </linearGradient>
          </defs>

          {/* Soft Atmospheric Glow behind the Mosque & Arc */}
          <ellipse cx="210" cy="112" rx="190" ry="88" fill="url(#arcAmbientGlow)" />

          {/* Night Mode Delicate Twinkling Sky Stars */}
          {!isDay && (
            <g fill="#fde68a" opacity="0.45">
              <circle cx="64" cy="34" r="1.1" />
              <circle cx="118" cy="22" r="1.4" />
              <circle cx="152" cy="48" r="0.9" />
              <circle cx="272" cy="24" r="1.2" />
              <circle cx="326" cy="38" r="1.0" />
              <circle cx="364" cy="28" r="1.3" />
              <circle cx="388" cy="64" r="0.9" />
            </g>
          )}

          {/* Distant Soft Mosque Arches Layer (Depth) */}
          <path
            d="M 16,118 L 16,104 Q 34,90 52,104 L 78,104 Q 98,84 118,104 L 154,104 Q 178,76 202,104 L 246,104 Q 268,80 290,104 L 330,104 Q 350,88 370,104 L 404,104 L 404,118 Z"
            fill="url(#mosqueDistantFill)"
          />

          {/* Primary Serene Mosque Skyline Silhouette — Clearly Visible Rising from the Horizon */}
          <g>
            <path
              d="M 12,118 L 12,108 L 28,108 Q 42,95 56,108 L 70,108 L 70,74 L 72.5,64 L 75,74 L 75,108 L 94,108 Q 112,86 130,108 L 146,108 L 146,60 L 149.5,46 L 153,60 L 153,108 L 168,108 Q 210,48 252,108 L 267,108 L 267,60 L 270.5,46 L 274,60 L 274,108 L 290,108 Q 308,86 326,108 L 345,108 L 345,74 L 347.5,64 L 350,74 L 350,108 L 364,108 Q 378,95 392,108 L 408,108 L 408,118 Z"
              fill="url(#mosqueSkylineFill)"
              stroke={isDay ? 'var(--app-primary, #06664b)' : 'var(--app-primary-light, #34d399)'}
              strokeOpacity={isDay ? '0.24' : '0.28'}
              strokeWidth="0.8"
            />
            {/* Central Dome Finial & Crescent */}
            <line
              x1="210"
              y1="62"
              x2="210"
              y2="77"
              stroke={isDay ? '#d97706' : '#fcd34d'}
              strokeOpacity={isDay ? '0.5' : '0.65'}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M 212.5,58.5 A 3.4,3.4 0 1,1 207.8,61.8 A 2.6,2.6 0 1,0 212.5,58.5 Z"
              fill={isDay ? '#d97706' : '#fcd34d'}
              fillOpacity={isDay ? '0.65' : '0.78'}
            />
            {/* Twin Main Minaret Finials */}
            <circle cx="149.5" cy="43.5" r="1.5" fill={isDay ? '#d97706' : '#fcd34d'} fillOpacity="0.6" />
            <circle cx="270.5" cy="43.5" r="1.5" fill={isDay ? '#d97706' : '#fcd34d'} fillOpacity="0.6" />
            {/* Subtle Architectural Arch Windows on Central Mosque Facade */}
            <g fill={isDay ? 'var(--app-surface, #ffffff)' : 'var(--app-dark-canvas, #051612)'} fillOpacity={isDay ? '0.55' : '0.45'}>
              <path d="M 196,118 L 196,107 Q 200,101 204,107 L 204,118 Z" />
              <path d="M 206,118 L 206,104 Q 210,97 214,104 L 214,118 Z" />
              <path d="M 216,118 L 216,107 Q 220,101 224,107 L 224,118 Z" />
            </g>
          </g>

          {/* Shaded Below-Horizon Band (Houses the Parallel Nafl Prayer Arc: Post-Fajr -> Tahajjud) */}
          <rect
            x="10"
            y={HORIZON_Y + 2}
            width="400"
            height="165"
            rx="18"
            fill={trayFill}
            stroke={isDay ? 'var(--app-border, #cde6da)' : 'var(--app-dark-border, #133a30)'}
            strokeWidth="0.9"
          />

          {/* Subtle Inverted Mosque Water Reflection inside Below-Horizon Band */}
          <path
            d="M 168,120 Q 210,148 252,120 Z"
            fill={isDay ? 'var(--app-primary, #06664b)' : 'var(--app-primary-light, #34d399)'}
            fillOpacity={isDay ? '0.07' : '0.08'}
          />

          {/* Horizontal Dashed Horizon Divider */}
          <line
            x1="12"
            y1={HORIZON_Y}
            x2="408"
            y2={HORIZON_Y}
            stroke={horizonStroke}
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />

          {/* Full Dotted Prayer Arc from Fajr -> Dhuhr -> Asr -> Maghrib -> Isha */}
          <path
            d={FULL_ARC_PATH}
            fill="none"
            stroke={dottedArcStroke}
            strokeWidth="2.4"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />

          {/* Live Golden Progress Arc from Fajr up to the exact current time */}
          {currentT > 0.005 && (
            <>
              <path
                d={goldenProgressPath}
                fill="none"
                stroke="#f59e0b"
                strokeOpacity="0.22"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d={goldenProgressPath}
                fill="none"
                stroke="url(#goldenArcGrad)"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Glowing Golden Live Sun Dot at exact interpolated real-time position */}
          <g transform={`translate(${sunPoint.x.toFixed(2)}, ${sunPoint.y.toFixed(2)})`}>
            <circle
              r="14"
              fill="#F5B800"
              fillOpacity={isDay ? 0.24 : 0.30}
            />
            <circle
              r="7.5"
              fill="#E5A900"
              filter="url(#salatSunGlow)"
            />
          </g>

          {/* 5 Interactive Circular Prayer Nodes along the Arc */}
          {nodes.map((node) => {
            const isSelected = drawerOpen && activeFilter === node.key;
            const ringColor = isSelected
              ? '#E5A900'
              : node.isAllDone
              ? 'var(--app-primary-mid, #10B981)'
              : node.isCurrent
              ? '#E5A900'
              : nodeRingDefault;

            const isBelowHorizon = node.key === 'Fajr' || node.key === 'Isha';
            const labelY = node.y + 33;
            const fractionText = `${formatLocalizedNumber(node.done, lang)}/${formatLocalizedNumber(node.total, lang)}`;

            return (
              <g
                key={node.key}
                transform={`translate(${node.x.toFixed(1)}, ${node.y.toFixed(1)})`}
                onClick={() => handleSelectFilter(node.key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectFilter(node.key);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${node.name} ${node.done}/${node.total} (${node.time})`}
                className="cursor-pointer outline-none group"
              >
                {/* Invisible generous touch target (48x54) */}
                <circle r="27" fill="transparent" />

                {/* Active or Selection Halo */}
                {(isSelected || node.isCurrent) && (
                  <circle
                    r="26"
                    fill="#E5A900"
                    fillOpacity={isSelected ? '0.20' : '0.13'}
                  />
                )}

                {/* Crisp circular node with soft drop shadow */}
                <circle
                  r="21.5"
                  fill={nodeFill}
                  stroke={ringColor}
                  strokeWidth={isSelected || node.isCurrent ? '3.8' : '3.4'}
                  filter="url(#nodeSoftShadow)"
                  className="transition-all duration-200"
                />

                {/* Completed checkmark indicator if all amals in this waqt done */}
                {node.isAllDone && (
                  <circle
                    cx="15"
                    cy="-15"
                    r="6"
                    fill="var(--app-primary-mid, #10B981)"
                    stroke={nodeFill}
                    strokeWidth="1.5"
                  />
                )}

                {/* Fraction inside circle (e.g. 0/4) */}
                <text
                  x="0"
                  y="4.5"
                  textAnchor="middle"
                  fill={node.isAllDone ? 'var(--app-primary, #059669)' : nodeTextColor}
                  fontSize="12.5"
                  fontWeight="800"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {fractionText}
                </text>

                {/* Subtle Label Backing for Crisp Readability over Horizon & Skyline */}
                <rect
                  x={node.key === 'Maghrib' || (isFriday && node.key === 'Dhuhr') ? -27 : -22}
                  y={labelY - node.y - 10}
                  width={node.key === 'Maghrib' || (isFriday && node.key === 'Dhuhr') ? 54 : 44}
                  height="15.5"
                  rx="7.5"
                  fill={isBelowHorizon ? labelPillTrayFill : labelPillFill}
                  fillOpacity="0.94"
                />

                {/* Prayer Name directly beneath circle */}
                <text
                  x="0"
                  y={labelY - node.y + 1}
                  textAnchor="middle"
                  fill={isSelected || node.isCurrent ? (isDay ? '#B47600' : '#FCD34D') : nodeLabelColor}
                  fontSize="11"
                  fontWeight={isSelected || node.isCurrent ? '800' : '700'}
                >
                  {node.name}
                </text>
              </g>
            );
          })}

          {/* =============================================================== */}
          {/* SLIM HORIZONTAL LINE NAFL SALAH STRIP (Ishraq → Chast → Awwabin → Tahajjud) */}
          {/* =============================================================== */}
          <g>
            {/* Nafl Track Segments: Passed (Solid Emerald) vs Upcoming (Dashed Muted) */}
            {/* Segment 1: Ishraq to Chast (idx 0 -> 1, X: 95 -> 185) */}
            <line
              x1="24"
              y1="205"
              x2={Math.max(24, Math.min(396, 95 + currentNaflT * 270))}
              y2="205"
              stroke={isDay ? '#0d9488' : '#2dd4bf'}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <line
              x1={Math.max(24, Math.min(396, 95 + currentNaflT * 270))}
              y1="205"
              x2="396"
              y2="205"
              stroke={isDay ? '#99cbb9' : '#1b5548'}
              strokeWidth="2.2"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />

            {/* 4 Interactive Slim Nafl Nodes along the Straight Line */}
            {naflNodes.map((nNode, idx) => {
              const isSelected = drawerOpen && activeFilter === nNode.filterKey;
              // X positions: 95, 185, 275, 365 corresponding to NAFL_ORDER indices 0, 1, 2, 3
              const nodeTValues = [0.0, 0.34, 0.70, 1.0];
              const isPast = currentNaflT > nodeTValues[idx] + 0.05 && !nNode.isCurrent;

              const accentRing = isDay ? '#0d9488' : '#2dd4bf';
              const ringColor = isSelected || nNode.isCurrent
                ? '#E5A900'
                : nNode.isAllDone
                ? 'var(--app-primary-mid, #10B981)'
                : isPast
                ? isDay ? '#0f766e' : '#14b8a6'
                : isDay
                ? '#9ed3be'
                : '#1f5b4d';

              const circleFill = isPast
                ? isDay ? '#e6f4f1' : '#042f2b'
                : nodeFill;

              // Distribute X evenly across the slim line (X: 95, 185, 275, 365)
              const lineX = 95 + idx * 90;
              const lineY = 205;
              const fractionText = `${formatLocalizedNumber(nNode.done, lang)}/${formatLocalizedNumber(nNode.total, lang)}`;

              return (
                <g
                  key={nNode.key}
                  transform={`translate(${lineX.toFixed(1)}, ${lineY.toFixed(1)})`}
                  onClick={() => handleSelectFilter(nNode.filterKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectFilter(nNode.filterKey);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${nNode.fullName} ${nNode.done}/${nNode.total} (${nNode.timeRange})`}
                  className="cursor-pointer outline-none group"
                >
                  {/* Touch Target */}
                  <circle r="22" fill="transparent" />

                  {/* Active/Selection Glow */}
                  {(isSelected || nNode.isCurrent) && (
                    <circle
                      r="18"
                      fill={isSelected ? '#E5A900' : accentRing}
                      fillOpacity={isSelected ? '0.22' : '0.16'}
                    />
                  )}

                  {/* Slim Node Circle */}
                  <circle
                    r="13.5"
                    fill={circleFill}
                    stroke={ringColor}
                    strokeWidth={isSelected || nNode.isCurrent ? '3.2' : '2.6'}
                    filter="url(#nodeSoftShadow)"
                    className="transition-all duration-200"
                  />

                  {/* Completed Checkmark Indicator */}
                  {nNode.isAllDone && (
                    <circle
                      cx="9.5"
                      cy="-9.5"
                      r="4.2"
                      fill={accentRing}
                      stroke={nodeFill}
                      strokeWidth="1.2"
                    />
                  )}

                  {/* Fraction / Hadith Rakat text inside node */}
                  <text
                    x="0"
                    y="3.2"
                    textAnchor="middle"
                    fill={
                      nNode.isAllDone
                        ? isDay
                          ? '#0f766e'
                          : '#5eead4'
                        : nodeTextColor
                    }
                    fontSize="8.5"
                    fontWeight="800"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {formatLocalizedNumber(nNode.rakatsLabel, lang)}
                  </text>

                  {/* Label Pill Backing */}
                  <rect
                    x="-24"
                    y="17"
                    width="48"
                    height="14"
                    rx="7"
                    fill={labelPillTrayFill}
                    fillOpacity="0.95"
                  />

                  {/* Nafl Name directly beneath */}
                  <text
                    x="0"
                    y="27"
                    textAnchor="middle"
                    fill={
                      isSelected
                        ? isDay
                          ? '#B47600'
                          : '#FCD34D'
                        : nNode.isCurrent
                        ? isDay
                          ? '#0f766e'
                          : '#5eead4'
                        : nodeLabelColor
                    }
                    fontSize="9.5"
                    fontWeight={isSelected || nNode.isCurrent ? '800' : '700'}
                  >
                    {nNode.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* 3. Integrated Solar Milestones Strip (Sunrise · Zawal · Sunset · Daylight) */}
      <div className="px-3.5 sm:px-4 pb-3 pt-0.5">
        <div
          className={`grid grid-cols-4 divide-x rounded-2xl border py-2.5 px-1 text-center tabular-nums ${
            isDay
              ? 'bg-[var(--app-surface-soft,#f1faf6)] border-[var(--app-border,#cbe6d8)] divide-[var(--app-border,#cbe6d8)]'
              : 'bg-[var(--app-dark-canvas,#051713)]/85 border-[var(--app-dark-border,#184850)] divide-[var(--app-dark-border,#184850)]'
          }`}
        >
          <div className="px-1 flex flex-col items-center justify-center">
            <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-300">
              <SunriseIcon className="w-3 h-3 shrink-0" />
              <span className="truncate">{isBn ? 'সূর্যোদয়' : isAr ? 'الشروق' : 'Sunrise'}</span>
            </span>
            <span className={`text-[11px] font-mono font-extrabold mt-0.5 ${isDay ? 'text-slate-800' : 'text-white'}`}>
              {formatLocalizedNumber(prayerData.solar.sunriseTime, lang)}
            </span>
          </div>

          <div className="px-1 flex flex-col items-center justify-center">
            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              <Sun className="w-3 h-3 shrink-0" />
              <span className="truncate">{isBn ? 'মধ্যাহ্ন' : isAr ? 'الزوال' : 'Zawal'}</span>
            </span>
            <span className={`text-[11px] font-mono font-extrabold mt-0.5 ${isDay ? 'text-slate-800' : 'text-white'}`}>
              {formatLocalizedNumber(prayerData.solar.solarNoonTime, lang)}
            </span>
          </div>

          <div className="px-1 flex flex-col items-center justify-center">
            <span className="flex items-center gap-1 text-[10px] font-bold text-rose-600 dark:text-rose-300">
              <SunsetIcon className="w-3 h-3 shrink-0" />
              <span className="truncate">{isBn ? 'সূর্যাস্ত' : isAr ? 'الغروب' : 'Sunset'}</span>
            </span>
            <span className={`text-[11px] font-mono font-extrabold mt-0.5 ${isDay ? 'text-slate-800' : 'text-white'}`}>
              {formatLocalizedNumber(prayerData.solar.sunsetTime, lang)}
            </span>
          </div>

          <div className="px-1 flex flex-col items-center justify-center">
            <span className="flex items-center gap-1 text-[10px] font-bold text-sky-700 dark:text-sky-300">
              <Clock className="w-3 h-3 shrink-0" />
              <span className="truncate">{isBn ? 'দিনের আলো' : isAr ? 'النهار' : 'Daylight'}</span>
            </span>
            <span className={`text-[11px] font-mono font-extrabold mt-0.5 ${isDay ? 'text-slate-800' : 'text-white'}`}>
              {formatLocalizedNumber(prayerData.solar.daylightTotalFormatted, lang)}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Action Row: [All amal] [Nafl - X/4] [∞ Any time - X/Y] [Expand Chevron] */}
      <div className="flex items-center justify-between gap-2 px-3.5 sm:px-4 pb-3.5 pt-0.5 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => handleSelectFilter('all')}
            className={`min-h-[42px] px-4 py-2 rounded-full text-[13px] font-bold flex items-center gap-2 transition-all active:scale-95 cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-[#d99700] to-[#eab308] text-white shadow-sm shadow-amber-600/25'
                : isDay
                ? 'bg-[var(--app-surface-soft,#f1f8f4)] text-[var(--app-primary,#054a37)] border border-[var(--app-border,#cbe6d8)] hover:border-amber-500/60'
                : 'bg-[var(--app-dark-surface-soft,#0e2d26)] text-emerald-100 border border-[var(--app-dark-border,#184850)] hover:border-amber-400/50'
            }`}
          >
            <List className="w-4 h-4 shrink-0" />
            <span>{allAmalLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectFilter('nafl_all')}
            className={`min-h-[42px] px-3.5 py-2 rounded-full text-[12.5px] font-bold flex items-center gap-1.5 tabular-nums transition-all active:scale-95 cursor-pointer ${
              activeFilter === 'nafl_all' || activeFilter.startsWith('nafl_')
                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-sm shadow-teal-600/25'
                : isDay
                ? 'bg-[var(--app-surface-soft,#f1f8f4)] text-teal-800 border border-[var(--app-border,#cbe6d8)] hover:border-teal-500/60'
                : 'bg-[var(--app-dark-surface-soft,#0e2d26)] text-teal-200 border border-[var(--app-dark-border,#184850)] hover:border-teal-400/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{naflGroupLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectFilter('anytime')}
            className={`min-h-[42px] px-4 py-2 rounded-full text-[13px] font-bold flex items-center gap-2 tabular-nums transition-all active:scale-95 cursor-pointer ${
              activeFilter === 'anytime'
                ? 'bg-gradient-to-r from-[#d99700] to-[#eab308] text-white shadow-sm shadow-amber-600/25'
                : isDay
                ? 'bg-[var(--app-surface-soft,#f1f8f4)] text-[var(--app-ink,#143d30)] border border-[var(--app-border,#cbe6d8)] hover:border-amber-500/60'
                : 'bg-[var(--app-dark-surface-soft,#0e2d26)] text-emerald-100 border border-[var(--app-dark-border,#184850)] hover:border-amber-400/50'
            }`}
          >
            <InfinityIcon className="w-4 h-4 shrink-0 text-[var(--app-primary,#006A4E)] dark:text-amber-300" />
            <span>{anyTimeLabel}</span>
          </button>
        </div>

        {/* Subtle expand/collapse cue */}
        <button
          type="button"
          onClick={() => {
            if (soundEnabled) soundHaptics.playTap();
            setDrawerOpen((prev) => !prev);
          }}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? 'Collapse amals' : 'Expand amals'}
          className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center border transition cursor-pointer ${
            isDay
              ? 'bg-[var(--app-surface-soft,#f1f8f4)] border-[var(--app-border,#cbe6d8)] text-[var(--app-primary,#054a37)] hover:border-amber-500/70'
              : 'bg-[var(--app-dark-surface-soft,#0d2a23)] border-[var(--app-dark-border,#184850)] text-emerald-200 hover:border-amber-400/60'
          }`}
        >
          {drawerOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Interactive Expandable Amal Checklist Panel (opens when tapping a node or button) */}
      {drawerOpen && (
        <div
          className={`border-t px-4 sm:px-5 py-3.5 space-y-3 animate-in fade-in duration-200 ${
            isDay
              ? 'border-[var(--app-border,#cbe6d8)] bg-[var(--app-canvas,#f3faf6)]/70'
              : 'border-[var(--app-dark-border,#184850)] bg-[var(--app-dark-canvas,#061814)]/80'
          }`}
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-4 h-4 text-[#D99B00] shrink-0" />
              <h3 className="text-xs sm:text-sm font-extrabold truncate">
                {activeFilterTitle}
              </h3>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  isDay
                    ? 'bg-[var(--app-surface-tray,#dff2e8)] text-[var(--app-ink,#39403C)]'
                    : 'bg-emerald-900/60 text-emerald-200'
                }`}
              >
                {formatLocalizedNumber(
                  visibleChecklistItems.filter((i) => i.completed).length,
                  lang
                )}
                /{formatLocalizedNumber(visibleChecklistItems.length, lang)}
              </span>
            </div>

            {/* If a specific waqt is selected, show its live time & details button */}
            {activeFilter !== 'all' &&
              activeFilter !== 'anytime' &&
              activeFilter !== 'nafl_all' &&
              !activeFilter.startsWith('nafl_') && (
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-mono font-bold flex items-center gap-1 ${
                      isDay ? 'text-[#555B57]' : 'text-emerald-300/80'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {formatLocalizedNumber(
                      nodes.find((n) => n.key === activeFilter)?.time || '',
                      lang
                    )}
                  </span>
                  {onOpenPrayerDetails && (
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        onOpenPrayerDetails(activeFilter as WaqtNodeKey);
                      }}
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full transition cursor-pointer ${
                        isDay
                          ? 'bg-[#E5A900]/15 text-[#9A6E00] hover:bg-[#E5A900]/25'
                          : 'bg-amber-400/15 text-amber-300 hover:bg-amber-400/25'
                      }`}
                    >
                      {isBn ? 'বিস্তারিত' : isAr ? 'التفاصيل' : 'Details'}
                    </button>
                  )}
                </div>
              )}

            {/* If a specific parallel Nafl node is selected, show its live time window & "All Nafl" toggle */}
            {activeFilter.startsWith('nafl_') && activeFilter !== 'nafl_all' && (
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-mono font-bold flex items-center gap-1 ${
                    isDay ? 'text-teal-800' : 'text-teal-300/85'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  {formatLocalizedNumber(
                    naflNodes.find((n) => n.filterKey === activeFilter)?.timeRange || '',
                    lang
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setActiveFilter('nafl_all');
                  }}
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full transition cursor-pointer ${
                    isDay
                      ? 'bg-teal-500/15 text-teal-800 hover:bg-teal-500/25'
                      : 'bg-teal-400/15 text-teal-300 hover:bg-teal-400/25'
                  }`}
                >
                  {isBn ? 'সব নফল' : isAr ? 'كل النوافل' : 'All Nafl'}
                </button>
              </div>
            )}
          </div>

          {/* Checklist items */}
          <div className="max-h-64 overflow-y-auto pr-1 space-y-1.5">
            {visibleChecklistItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItemCompleted(item.id)}
                className={`w-full min-h-[44px] px-3 py-2 rounded-2xl border text-left flex items-center gap-3 transition-all active:scale-[0.99] cursor-pointer ${
                  item.completed
                    ? isDay
                      ? 'bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-primary-light,#6ee7b7)] text-slate-900'
                      : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-100'
                    : isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-800 hover:border-[#E5A900]/70'
                    : 'bg-[var(--app-dark-surface,#0a241e)] border-[var(--app-dark-border,#184850)] text-emerald-50 hover:border-amber-400/50'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                    item.completed
                      ? 'bg-[var(--app-primary,#006A4E)] border-[var(--app-primary,#006A4E)] text-white'
                      : isDay
                      ? 'border-[var(--app-border,#cbe6d8)] bg-[var(--app-canvas,#f3faf6)]'
                      : 'border-emerald-700 bg-[var(--app-dark-canvas,#071b16)]'
                  }`}
                >
                  {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </span>

                <div className="min-w-0 flex-1">
                  <div
                    className={`text-xs sm:text-[13px] font-bold leading-snug ${
                      item.completed ? 'line-through opacity-75' : ''
                    }`}
                  >
                    {item.label}
                  </div>
                  {item.details && (
                    <div
                      className={`text-[11px] truncate mt-0.5 ${
                        isDay ? 'text-[#666C68]' : 'text-emerald-300/65'
                      }`}
                    >
                      {item.details}
                    </div>
                  )}
                </div>

                {item.arabicLabel && (
                  <span
                    dir="rtl"
                    className={`font-quran text-xs shrink-0 hidden xs:inline ${
                      isDay ? 'text-[#8B7E52]' : 'text-amber-300/75'
                    }`}
                  >
                    {item.arabicLabel}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
