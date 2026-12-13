import { Coordinates, CalculationMethod, PrayerTimes as AdhanPrayerTimes, Madhab, HighLatitudeRule } from 'adhan';

export type PrayerCalculationMethodId =
  | 'Karachi'
  | 'MuslimWorldLeague'
  | 'UmmAlQura'
  | 'ISNA'
  | 'Egyptian'
  | 'Dubai'
  | 'MoonsightingCommittee'
  | 'Kuwait'
  | 'Qatar'
  | 'Singapore'
  | 'Tehran'
  | 'Turkey';

export interface FardPrayerItem {
  id: string;
  name: string;
  arabic: string;
  startHMM: string;
  endHMM: string;
  timeRange: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  isNext: boolean;
  hasInfo?: boolean;
  hasCaution?: boolean;
}

export interface NafalPrayerItem {
  id: string;
  name: string;
  arabic: string;
  startTime: string;
  endTime: string;
  iconType: 'tahajjud' | 'ishraq' | 'chast' | 'jawwal' | 'awwabin';
  description: string;
  info: string;
  rakats: string;
}

export interface ProhibitedPrayerItem {
  id: string;
  name: string;
  arabic: string;
  startTime: string;
  endTime: string;
  timeRange: string;
  iconType: 'sunrise' | 'noon' | 'sunset';
  reason: string;
}

export type SolarPhaseType =
  | 'dawn'
  | 'sunrise'
  | 'ishraq'
  | 'duha'
  | 'noon'
  | 'asr'
  | 'golden_hour'
  | 'sunset'
  | 'after_sunset'
  | 'night'
  | 'tahajjud';

export interface SolarDetails {
  isDaytime: boolean;
  sunProgressPercent: number; // 0 to 100 during daylight, or 0-100 for night progress
  nightProgressPercent: number;
  solarAltitudeDeg: number; // estimated altitude angle in degrees
  solarAzimuthDeg: number; // estimated azimuth in degrees
  solarPhase: SolarPhaseType;
  solarPhaseLabel: string;
  daylightTotalFormatted: string;
  daylightRemainingFormatted: string;
  nightTotalFormatted: string;
  nightRemainingFormatted: string;
  solarNoonTime: string;
  solarNoonDate: Date;
  sunriseTime: string;
  sunriseDate: Date;
  sunsetTime: string;
  sunsetRange: string;
  sunsetDate: Date;
}

export interface FormattedPrayerTimes {
  cityName: string;
  country: string;
  cityTimeZone?: string;
  latitude: number;
  longitude: number;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  sunsetRange: string; // e.g. "5:50 PM - 6:05 PM"
  isha: string;
  midnight: string;
  tahajjud: string;

  // Modern App Layout from User Screenshot
  fardPrayers: FardPrayerItem[];
  nafalPrayers: NafalPrayerItem[];
  prohibitedPrayers: ProhibitedPrayerItem[];
  withCaution: boolean;
  
  // Date objects for status calculation
  fajrDate: Date;
  sunriseDate: Date;
  dhuhrDate: Date;
  asrDate: Date;
  maghribDate: Date;
  ishaDate: Date;
  midnightDate: Date;
  tahajjudDate: Date;

  // Next prayer
  nextPrayerName: string;
  nextPrayerArabic: string;
  nextPrayerFormattedTime: string;
  nextPrayerDate: Date;
  timeRemainingFormatted: string;
  secondsRemaining: number;
  currentPrayerName: string;

  // Solar Arc & Trajectory
  solar: SolarDetails;
  isDaytime: boolean;
  sunProgressPercent: number;
  daylightRemainingFormatted: string;
  daylightTotalFormatted: string;

  // Qibla
  qiblaBearing: number;
  qiblaCardinal: string;
  kaabaDistanceKm: number;

  // Hijri
  hijriFormatted: string;
  gregorianFormatted: string;
}

export interface CityOption {
  name: string;
  country: string;
  lat: number;
  lng: number;
  timeZone?: string;
}

export const KAABA_LAT = 21.422487;
export const KAABA_LNG = 39.826206;

export const POPULAR_CITIES: CityOption[] = [
  { name: 'Makkah al-Mukarramah', country: 'Saudi Arabia', lat: 21.4225, lng: 39.8262, timeZone: 'Asia/Riyadh' },
  { name: 'Madinah al-Munawwarah', country: 'Saudi Arabia', lat: 24.4672, lng: 39.6111, timeZone: 'Asia/Riyadh' },
  { name: 'Jerusalem (Al-Quds)', country: 'Palestine', lat: 31.7683, lng: 35.2137, timeZone: 'Asia/Jerusalem' },
  { name: 'Dhaka', country: 'Bangladesh', lat: 23.8103, lng: 90.4125, timeZone: 'Asia/Dhaka' },
  { name: 'Chittagong', country: 'Bangladesh', lat: 22.3569, lng: 91.7832, timeZone: 'Asia/Dhaka' },
  { name: 'Sylhet', country: 'Bangladesh', lat: 24.8949, lng: 91.8687, timeZone: 'Asia/Dhaka' },
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357, timeZone: 'Africa/Cairo' },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lng: 28.9784, timeZone: 'Europe/Istanbul' },
  { name: 'Dubai', country: 'UAE', lat: 25.2048, lng: 55.2708, timeZone: 'Asia/Dubai' },
  { name: 'Riyadh', country: 'Saudi Arabia', lat: 24.7136, lng: 46.6753, timeZone: 'Asia/Riyadh' },
  { name: 'Karachi', country: 'Pakistan', lat: 24.8607, lng: 67.0011, timeZone: 'Asia/Karachi' },
  { name: 'Lahore', country: 'Pakistan', lat: 31.5204, lng: 74.3587, timeZone: 'Asia/Karachi' },
  { name: 'Islamabad', country: 'Pakistan', lat: 33.6844, lng: 73.0479, timeZone: 'Asia/Karachi' },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2088, lng: 106.8456, timeZone: 'Asia/Jakarta' },
  { name: 'Kuala Lumpur', country: 'Malaysia', lat: 3.139, lng: 101.6869, timeZone: 'Asia/Kuala_Lumpur' },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lng: -0.1278, timeZone: 'Europe/London' },
  { name: 'Birmingham', country: 'United Kingdom', lat: 52.4862, lng: -1.8904, timeZone: 'Europe/London' },
  { name: 'New York', country: 'United States', lat: 40.7128, lng: -74.006, timeZone: 'America/New_York' },
  { name: 'Chicago', country: 'United States', lat: 41.8781, lng: -87.6298, timeZone: 'America/Chicago' },
  { name: 'Los Angeles', country: 'United States', lat: 34.0522, lng: -118.2437, timeZone: 'America/Los_Angeles' },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lng: -79.3832, timeZone: 'America/Toronto' },
  { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522, timeZone: 'Europe/Paris' },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lng: 151.2093, timeZone: 'Australia/Sydney' },
  { name: 'Casablanca', country: 'Morocco', lat: 33.5731, lng: -7.5898, timeZone: 'Africa/Casablanca' },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198, timeZone: 'Asia/Singapore' },
  { name: 'Rajshahi', country: 'Bangladesh', lat: 24.3745, lng: 88.6042, timeZone: 'Asia/Dhaka' },
  { name: 'Khulna', country: 'Bangladesh', lat: 22.8456, lng: 89.5403, timeZone: 'Asia/Dhaka' },
  { name: 'Barishal', country: 'Bangladesh', lat: 22.7010, lng: 90.3535, timeZone: 'Asia/Dhaka' },
  { name: 'Rangpur', country: 'Bangladesh', lat: 25.7439, lng: 89.2752, timeZone: 'Asia/Dhaka' },
  { name: 'Mymensingh', country: 'Bangladesh', lat: 24.7471, lng: 90.4203, timeZone: 'Asia/Dhaka' },
  { name: 'Comilla', country: 'Bangladesh', lat: 23.4607, lng: 91.1809, timeZone: 'Asia/Dhaka' },
  { name: 'Doha', country: 'Qatar', lat: 25.2854, lng: 51.5310, timeZone: 'Asia/Qatar' },
  { name: 'Kuwait City', country: 'Kuwait', lat: 29.3759, lng: 47.9774, timeZone: 'Asia/Kuwait' },
  { name: 'Abu Dhabi', country: 'UAE', lat: 24.4539, lng: 54.3773, timeZone: 'Asia/Dubai' },
  { name: 'Amman', country: 'Jordan', lat: 31.9454, lng: 35.9284, timeZone: 'Asia/Amman' },
  { name: 'Baghdad', country: 'Iraq', lat: 33.3152, lng: 44.3661, timeZone: 'Asia/Baghdad' },
  { name: 'Tehran', country: 'Iran', lat: 35.6892, lng: 51.3890, timeZone: 'Asia/Tehran' },
  { name: 'Tashkent', country: 'Uzbekistan', lat: 41.2995, lng: 69.2401, timeZone: 'Asia/Tashkent' },
  { name: 'Berlin', country: 'Germany', lat: 52.5200, lng: 13.4050, timeZone: 'Europe/Berlin' },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lng: 139.6503, timeZone: 'Asia/Tokyo' },
];

export function getCityTimeZone(cityName?: string): string | undefined {
  if (!cityName) return undefined;
  const matched = POPULAR_CITIES.find(
    (c) => c.name.toLowerCase() === cityName.trim().toLowerCase()
  );
  if (matched?.timeZone) return matched.timeZone;
  if (
    cityName === 'Current Location' ||
    cityName === 'বর্তমান অবস্থান' ||
    cityName === 'الموقع الحالي'
  ) {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export function getYMDInTimeZone(date: Date, timeZone?: string): { year: number; month: number; day: number } {
  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
      }).formatToParts(date);
      const y = Number(parts.find((p) => p.type === 'year')?.value);
      const m = Number(parts.find((p) => p.type === 'month')?.value);
      const d = Number(parts.find((p) => p.type === 'day')?.value);
      if (Number.isFinite(y) && Number.isFinite(m) && Number.isFinite(d)) {
        return { year: y, month: m, day: d };
      }
    } catch {}
  }
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  };
}

export function isFridayInTimeZone(date: Date, timeZone?: string): boolean {
  if (timeZone) {
    try {
      const wk = new Intl.DateTimeFormat('en-US', {
        timeZone,
        weekday: 'short',
      }).format(date);
      return wk === 'Fri';
    } catch {}
  }
  return date.getDay() === 5;
}

export function getDateKeyInTimeZone(date: Date, timeZone?: string): string {
  const { year, month, day } = getYMDInTimeZone(date, timeZone);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function formatTime12h(date: Date, timeZone?: string): string {
  try {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      ...(timeZone ? { timeZone } : {}),
    });
  } catch {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  }
}

export function formatTimeHMM(date: Date, timeZone?: string): string {
  if (timeZone) {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone,
      }).formatToParts(date);
      const h = parts.find((p) => p.type === 'hour')?.value;
      const m = parts.find((p) => p.type === 'minute')?.value;
      if (h && m) return `${h}:${m}`;
    } catch {}
  }
  const h = date.getHours() % 12 || 12;
  const m = date.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
}

// Calculate Great Circle Distance in KM to Kaaba
export function calculateKaabaDistance(lat: number, lng: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((KAABA_LAT - lat) * Math.PI) / 180;
  const dLng = ((KAABA_LNG - lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat * Math.PI) / 180) *
      Math.cos((KAABA_LAT * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

// Calculate Qibla angle from location coordinates to Kaaba
export function calculateQiblaBearing(lat: number, lng: number): number {
  const kaabaLat = (KAABA_LAT * Math.PI) / 180;
  const kaabaLng = (KAABA_LNG * Math.PI) / 180;
  const userLat = (lat * Math.PI) / 180;
  const userLng = (lng * Math.PI) / 180;

  const y = Math.sin(kaabaLng - userLng);
  const x =
    Math.cos(userLat) * Math.tan(kaabaLat) -
    Math.sin(userLat) * Math.cos(kaabaLng - userLng);

  let qibla = (Math.atan2(y, x) * 180) / Math.PI;
  return Math.round((qibla + 360) % 360);
}

export function bearingToCardinal(bearing: number): string {
  const cardinals = [
    'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW', 'N'
  ];
  const index = Math.round(bearing / 22.5) % 16;
  return cardinals[index];
}

function getCalculationParams(
  methodName: PrayerCalculationMethodId,
  isHanafi: boolean,
  coordinates: Coordinates
) {
  let params;
  switch (methodName) {
    case 'ISNA':
      params = CalculationMethod.NorthAmerica();
      break;
    case 'UmmAlQura':
      params = CalculationMethod.UmmAlQura();
      break;
    case 'Karachi':
      params = CalculationMethod.Karachi();
      break;
    case 'Egyptian':
      params = CalculationMethod.Egyptian();
      break;
    case 'Dubai':
      params = CalculationMethod.Dubai();
      break;
    case 'MoonsightingCommittee':
      params = CalculationMethod.MoonsightingCommittee();
      break;
    case 'Kuwait':
      params = CalculationMethod.Kuwait();
      break;
    case 'Qatar':
      params = CalculationMethod.Qatar();
      break;
    case 'Singapore':
      params = CalculationMethod.Singapore();
      break;
    case 'Tehran':
      params = CalculationMethod.Tehran();
      break;
    case 'Turkey':
      params = CalculationMethod.Turkey();
      break;
    default:
      params = CalculationMethod.MuslimWorldLeague();
  }

  params.madhab = isHanafi ? Madhab.Hanafi : Madhab.Shafi;
  params.highLatitudeRule = HighLatitudeRule.recommended(coordinates);
  return params;
}

export interface IslamicHijriContext {
  cityTimeZone?: string;
  maghribDate: Date;
  isAfterMaghrib: boolean;
  hijriOffset: number;
  civilYMD: { year: number; month: number; day: number };
  effectiveHijriUtcDate: Date;
}

let cachedMaghribLookup: { key: string; maghribMs: number; baseDayOffset: number } | null = null;

/**
 * Resolves the active Islamic (Hijri) calendar reference date.
 * In Islam, the new Hijri date begins at Maghrib (sunset), not midnight.
 * Applies both the post-Maghrib (+1 day) transition for the user's configured
 * city/location and the manual moon-sighting offset (`zikrmate_hijri_offset`).
 */
export function getIslamicHijriContext(
  date: Date = new Date(),
  overrideOffsetDays?: number,
  precomputed?: { maghribDate?: Date; cityTimeZone?: string }
): IslamicHijriContext {
  const cfg = getSavedSalatConfig();
  const cityObj = POPULAR_CITIES.find((c) => c.name === cfg.cityName);
  const cityTimeZone = precomputed?.cityTimeZone ?? cityObj?.timeZone ?? getCityTimeZone(cfg.cityName);
  const civilYMD = getYMDInTimeZone(date, cityTimeZone);
  const hijriOffset =
    overrideOffsetDays !== undefined && Number.isFinite(overrideOffsetDays)
      ? overrideOffsetDays
      : cfg.hijriOffset;

  let maghribDate: Date;
  let baseDayOffset = 0;

  if (precomputed?.maghribDate) {
    maghribDate = precomputed.maghribDate;
  } else {
    const cacheKey = cityTimeZone
      ? `${cfg.lat.toFixed(4)},${cfg.lng.toFixed(4)},${cfg.method},${cityTimeZone},${civilYMD.year}-${civilYMD.month}-${civilYMD.day}`
      : '';
    if (cacheKey && cachedMaghribLookup && cachedMaghribLookup.key === cacheKey) {
      maghribDate = new Date(cachedMaghribLookup.maghribMs);
      baseDayOffset = cachedMaghribLookup.baseDayOffset;
    } else {
      const coordinates = new Coordinates(cfg.lat, cfg.lng);
      const params = getCalculationParams(cfg.method, cfg.isHanafi, coordinates);
      let prayerTimes = new AdhanPrayerTimes(
        coordinates,
        new Date(civilYMD.year, civilYMD.month - 1, civilYMD.day, 12, 0, 0),
        params
      );
      const yesterdayPrayers = new AdhanPrayerTimes(
        coordinates,
        new Date(civilYMD.year, civilYMD.month - 1, civilYMD.day - 1, 12, 0, 0),
        params
      );
      const tomorrowPrayers = new AdhanPrayerTimes(
        coordinates,
        new Date(civilYMD.year, civilYMD.month - 1, civilYMD.day + 1, 12, 0, 0),
        params
      );

      if (date.getTime() >= tomorrowPrayers.fajr.getTime()) {
        baseDayOffset = 1;
      } else if (date.getTime() < yesterdayPrayers.fajr.getTime()) {
        baseDayOffset = -1;
      }
      if (baseDayOffset !== 0) {
        prayerTimes = new AdhanPrayerTimes(
          coordinates,
          new Date(civilYMD.year, civilYMD.month - 1, civilYMD.day + baseDayOffset, 12, 0, 0),
          params
        );
      }

      maghribDate = prayerTimes.maghrib;
      if (cacheKey) {
        cachedMaghribLookup = {
          key: cacheKey,
          maghribMs: maghribDate.getTime(),
          baseDayOffset,
        };
      }
    }
  }

  const isAfterMaghrib = date.getTime() >= maghribDate.getTime();
  const effectiveShiftDays = baseDayOffset + hijriOffset + (isAfterMaghrib ? 1 : 0);
  const effectiveHijriUtcDate = new Date(
    Date.UTC(civilYMD.year, civilYMD.month - 1, civilYMD.day + effectiveShiftDays, 12, 0, 0)
  );

  return {
    cityTimeZone,
    maghribDate,
    isAfterMaghrib,
    hijriOffset,
    civilYMD,
    effectiveHijriUtcDate,
  };
}

export function getHijriDate(
  date: Date = new Date(),
  offsetDays?: number,
  precomputed?: { maghribDate?: Date; cityTimeZone?: string }
): string {
  const ctx = getIslamicHijriContext(date, offsetDays, precomputed);

  try {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
    const formatted = formatter.format(ctx.effectiveHijriUtcDate);
    return /\bAH\b/i.test(formatted) ? formatted : `${formatted} AH`;
  } catch {
    return '13 Rabi al-Awwal 1448 AH';
  }
}

export function calculatePrayerTimes(
  latitude: number = 23.8103,
  longitude: number = 90.4125,
  cityName: string = 'Dhaka',
  methodName: PrayerCalculationMethodId = 'Karachi',
  isHanafi: boolean = true,
  hijriOffset: number = 0,
  withCaution: boolean = true,
  targetDate: Date = new Date()
): FormattedPrayerTimes {
  const coordinates = new Coordinates(latitude, longitude);
  const now = targetDate;
  const params = getCalculationParams(methodName, isHanafi, coordinates);

  const cityObj = POPULAR_CITIES.find((c) => c.name === cityName);
  const cityTimeZone = cityObj?.timeZone || getCityTimeZone(cityName);

  // Resolve exact calendar date in the selected city's timezone (never fall behind when browser TZ differs!)
  const cityYMD = getYMDInTimeZone(now, cityTimeZone);
  let baseDayOffset = 0;
  let prayerTimes = new AdhanPrayerTimes(
    coordinates,
    new Date(cityYMD.year, cityYMD.month - 1, cityYMD.day, 12, 0, 0),
    params
  );
  let yesterdayPrayers = new AdhanPrayerTimes(
    coordinates,
    new Date(cityYMD.year, cityYMD.month - 1, cityYMD.day - 1, 12, 0, 0),
    params
  );
  let tomorrowPrayers = new AdhanPrayerTimes(
    coordinates,
    new Date(cityYMD.year, cityYMD.month - 1, cityYMD.day + 1, 12, 0, 0),
    params
  );

  // Solar-day containment fallback in case cityTimeZone wasn't known (e.g. custom coords in foreign TZ)
  if (now.getTime() >= tomorrowPrayers.fajr.getTime()) {
    baseDayOffset = 1;
  } else if (now.getTime() < yesterdayPrayers.fajr.getTime()) {
    baseDayOffset = -1;
  }
  if (baseDayOffset !== 0) {
    prayerTimes = new AdhanPrayerTimes(
      coordinates,
      new Date(cityYMD.year, cityYMD.month - 1, cityYMD.day + baseDayOffset, 12, 0, 0),
      params
    );
    yesterdayPrayers = new AdhanPrayerTimes(
      coordinates,
      new Date(cityYMD.year, cityYMD.month - 1, cityYMD.day + baseDayOffset - 1, 12, 0, 0),
      params
    );
    tomorrowPrayers = new AdhanPrayerTimes(
      coordinates,
      new Date(cityYMD.year, cityYMD.month - 1, cityYMD.day + baseDayOffset + 1, 12, 0, 0),
      params
    );
  }

  const fajrStr = formatTime12h(prayerTimes.fajr, cityTimeZone);
  const sunriseStr = formatTime12h(prayerTimes.sunrise, cityTimeZone);
  const dhuhrStr = formatTime12h(prayerTimes.dhuhr, cityTimeZone);
  const asrStr = formatTime12h(prayerTimes.asr, cityTimeZone);
  const maghribStr = formatTime12h(prayerTimes.maghrib, cityTimeZone);
  const ishaStr = formatTime12h(prayerTimes.isha, cityTimeZone);

  // Sunset range (15 mins Makruh pre-sunset window up to exact Maghrib)
  const sunsetMakruhStart = new Date(prayerTimes.maghrib.getTime() - 15 * 60 * 1000);
  const sunsetRange = `${formatTime12h(sunsetMakruhStart, cityTimeZone)} - ${formatTime12h(prayerTimes.maghrib, cityTimeZone)}`;

  const isBeforeFajr = now < prayerTimes.fajr;
  const activeNightStart = isBeforeFajr ? yesterdayPrayers.maghrib : prayerTimes.maghrib;
  const activeNightEnd = isBeforeFajr ? prayerTimes.fajr : tomorrowPrayers.fajr;
  const nightDurationMs = Math.max(1, activeNightEnd.getTime() - activeNightStart.getTime());

  const midnightDate = new Date(activeNightStart.getTime() + nightDurationMs / 2);
  const tahajjudStartDate = new Date(activeNightStart.getTime() + (nightDurationMs * 2) / 3);

  const midnightStr = formatTime12h(midnightDate, cityTimeZone);
  const tahajjudStr = formatTime12h(tahajjudStartDate, cityTimeZone);

  // Next prayer resolution (pass explicit `now`)
  const nextPrayer = prayerTimes.nextPrayer(now);
  let nextPrayerName = 'Fajr';
  let nextPrayerArabic = 'الفجر';
  let nextPrayerTime = prayerTimes.fajr;

  if (nextPrayer === 'fajr') {
    nextPrayerName = 'Fajr';
    nextPrayerArabic = 'الفجر';
    nextPrayerTime = prayerTimes.fajr;
  } else if (nextPrayer === 'sunrise') {
    nextPrayerName = 'Sunrise';
    nextPrayerArabic = 'الشروق';
    nextPrayerTime = prayerTimes.sunrise;
  } else if (nextPrayer === 'dhuhr') {
    nextPrayerName = 'Dhuhr';
    nextPrayerArabic = 'الظهر';
    nextPrayerTime = prayerTimes.dhuhr;
  } else if (nextPrayer === 'asr') {
    nextPrayerName = 'Asr';
    nextPrayerArabic = 'العصر';
    nextPrayerTime = prayerTimes.asr;
  } else if (nextPrayer === 'maghrib') {
    nextPrayerName = 'Maghrib';
    nextPrayerArabic = 'المغرب';
    nextPrayerTime = prayerTimes.maghrib;
  } else if (nextPrayer === 'isha') {
    nextPrayerName = 'Isha';
    nextPrayerArabic = 'العشاء';
    nextPrayerTime = prayerTimes.isha;
  } else {
    nextPrayerTime = tomorrowPrayers.fajr;
    nextPrayerName = 'Fajr';
    nextPrayerArabic = 'الفجر';
  }

  // Active / Current Prayer
  let currentPrayerName = 'Isha';
  if (now >= prayerTimes.fajr && now < prayerTimes.sunrise) {
    currentPrayerName = 'Fajr';
  } else if (now >= prayerTimes.sunrise && now < prayerTimes.dhuhr) {
    currentPrayerName = 'Duha';
  } else if (now >= prayerTimes.dhuhr && now < prayerTimes.asr) {
    currentPrayerName = 'Dhuhr';
  } else if (now >= prayerTimes.asr && now < prayerTimes.maghrib) {
    currentPrayerName = 'Asr';
  } else if (now >= prayerTimes.maghrib && now < prayerTimes.isha) {
    currentPrayerName = 'Maghrib';
  } else {
    currentPrayerName = 'Isha';
  }

  // 1. Fard Prayers with Caution-Adjusted Start & End windows
  const fajrStartDate = prayerTimes.fajr;
  const fajrEndDate = withCaution
    ? new Date(prayerTimes.sunrise.getTime() - 2 * 60000)
    : prayerTimes.sunrise;

  const dhuhrStartDate = withCaution
    ? new Date(prayerTimes.dhuhr.getTime() + 2 * 60000)
    : prayerTimes.dhuhr;
  const dhuhrEndDate = withCaution
    ? new Date(prayerTimes.asr.getTime() - 1 * 60000)
    : prayerTimes.asr;

  const asrStartDate = withCaution
    ? new Date(prayerTimes.asr.getTime() + 1 * 60000)
    : prayerTimes.asr;
  const asrEndDate = withCaution
    ? new Date(prayerTimes.maghrib.getTime() - 2 * 60000)
    : prayerTimes.maghrib;

  const maghribStartDate = withCaution
    ? new Date(prayerTimes.maghrib.getTime() + 2 * 60000)
    : prayerTimes.maghrib;
  const maghribEndDate = withCaution
    ? new Date(prayerTimes.isha.getTime() - 1 * 60000)
    : prayerTimes.isha;

  const activeIshaRawStart = isBeforeFajr ? yesterdayPrayers.isha : prayerTimes.isha;
  const activeIshaRawEnd = isBeforeFajr ? prayerTimes.fajr : tomorrowPrayers.fajr;

  const ishaStartDate = withCaution
    ? new Date(activeIshaRawStart.getTime() + 1 * 60000)
    : activeIshaRawStart;
  const ishaEndDate = withCaution
    ? new Date(activeIshaRawEnd.getTime() - 2 * 60000)
    : activeIshaRawEnd;

  const fajrStartHMM = formatTimeHMM(fajrStartDate, cityTimeZone);
  const fajrEndHMM = formatTimeHMM(fajrEndDate, cityTimeZone);
  const dhuhrStartHMM = formatTimeHMM(dhuhrStartDate, cityTimeZone);
  const dhuhrEndHMM = formatTimeHMM(dhuhrEndDate, cityTimeZone);
  const asrStartHMM = formatTimeHMM(asrStartDate, cityTimeZone);
  const asrEndHMM = formatTimeHMM(asrEndDate, cityTimeZone);
  const maghribStartHMM = formatTimeHMM(maghribStartDate, cityTimeZone);
  const maghribEndHMM = formatTimeHMM(maghribEndDate, cityTimeZone);
  const ishaStartHMM = formatTimeHMM(ishaStartDate, cityTimeZone);
  const ishaEndHMM = formatTimeHMM(ishaEndDate, cityTimeZone);

  const fardPrayers: FardPrayerItem[] = [
    {
      id: 'Fajr',
      name: 'Fajr',
      arabic: 'الفجر',
      startHMM: fajrStartHMM,
      endHMM: fajrEndHMM,
      timeRange: `${fajrStartHMM} - ${fajrEndHMM}`,
      startDate: fajrStartDate,
      endDate: prayerTimes.sunrise,
      isActive: currentPrayerName === 'Fajr',
      isNext: nextPrayerName === 'Fajr',
      hasCaution: withCaution,
    },
    {
      id: 'Dhuhr',
      name: 'Dhuhr',
      arabic: 'الظهر',
      startHMM: dhuhrStartHMM,
      endHMM: dhuhrEndHMM,
      timeRange: `${dhuhrStartHMM} - ${dhuhrEndHMM}`,
      startDate: prayerTimes.dhuhr,
      endDate: prayerTimes.asr,
      isActive: currentPrayerName === 'Dhuhr',
      isNext: nextPrayerName === 'Dhuhr',
      hasCaution: withCaution,
    },
    {
      id: 'Asr',
      name: 'Asr',
      arabic: 'العصر',
      startHMM: asrStartHMM,
      endHMM: asrEndHMM,
      timeRange: `${asrStartHMM} - ${asrEndHMM}`,
      startDate: prayerTimes.asr,
      endDate: prayerTimes.maghrib,
      isActive: currentPrayerName === 'Asr',
      isNext: nextPrayerName === 'Asr',
      hasInfo: true,
    },
    {
      id: 'Maghrib',
      name: 'Magrib',
      arabic: 'المغرب',
      startHMM: maghribStartHMM,
      endHMM: maghribEndHMM,
      timeRange: `${maghribStartHMM} - ${maghribEndHMM}`,
      startDate: prayerTimes.maghrib,
      endDate: prayerTimes.isha,
      isActive: currentPrayerName === 'Maghrib',
      isNext: nextPrayerName === 'Maghrib',
      hasCaution: withCaution,
    },
    {
      id: 'Isha',
      name: 'Isha',
      arabic: 'العشاء',
      startHMM: ishaStartHMM,
      endHMM: ishaEndHMM,
      timeRange: `${ishaStartHMM} - ${ishaEndHMM}`,
      startDate: activeIshaRawStart,
      endDate: activeIshaRawEnd,
      isActive: currentPrayerName === 'Isha',
      isNext: nextPrayerName === 'Isha',
      hasCaution: withCaution,
    },
  ];

  // 2. Nafal Prayers (Tahajjud, Ishraq, Chast, Jawwal, Awwabin)
  const ishraqStartTime = formatTimeHMM(new Date(prayerTimes.sunrise.getTime() + 15 * 60000), cityTimeZone);
  const ishraqEndTime = formatTimeHMM(new Date(prayerTimes.dhuhr.getTime() - 7 * 60000), cityTimeZone);

  const chastStartTime = formatTimeHMM(
    new Date(prayerTimes.sunrise.getTime() + Math.round((prayerTimes.dhuhr.getTime() - prayerTimes.sunrise.getTime()) * 0.45)),
    cityTimeZone
  );
  const chastEndTime = formatTimeHMM(new Date(prayerTimes.dhuhr.getTime() - 7 * 60000), cityTimeZone);

  const nafalPrayers: NafalPrayerItem[] = [
    {
      id: 'tahajjud',
      name: 'Tahajjud',
      arabic: 'التهجد',
      startTime: formatTimeHMM(tahajjudStartDate, cityTimeZone),
      endTime: formatTimeHMM(activeNightEnd, cityTimeZone),
      iconType: 'tahajjud',
      description: 'Performed in the last third of the night before Fajr',
      info: 'Voluntary night prayer with immense spiritual reward',
      rakats: '2 to 8+ Rakats',
    },
    {
      id: 'ishraq',
      name: 'Ishraq',
      arabic: 'الإشراق',
      startTime: ishraqStartTime,
      endTime: ishraqEndTime,
      iconType: 'ishraq',
      description: 'Performed ~15 minutes after sunrise until before noon',
      info: 'Equivalent reward of a complete Hajj and Umrah when done after Fajr remembrance',
      rakats: '2 to 4 Rakats',
    },
    {
      id: 'chast',
      name: 'Chast',
      arabic: 'صلاة الضحى',
      startTime: chastStartTime,
      endTime: chastEndTime,
      iconType: 'chast',
      description: 'Mid-morning Duha prayer before noon Zawal',
      info: 'Serves as charity (sadaqah) for all 360 joints of the body daily',
      rakats: '2, 4, or 8 Rakats',
    },
    {
      id: 'jawwal',
      name: 'Jawwal',
      arabic: 'الزوال',
      startTime: dhuhrStartHMM,
      endTime: formatTimeHMM(prayerTimes.asr, cityTimeZone),
      iconType: 'jawwal',
      description: 'Voluntary prayer after sun crosses the meridian',
      info: 'The gates of the heavens are opened at this hour',
      rakats: '2 to 4 Rakats',
    },
    {
      id: 'awwabin',
      name: 'Awwabin',
      arabic: 'الأوابين',
      startTime: formatTimeHMM(new Date(prayerTimes.maghrib.getTime() + 10 * 60000), cityTimeZone),
      endTime: formatTimeHMM(prayerTimes.isha, cityTimeZone),
      iconType: 'awwabin',
      description: 'Performed between Maghrib and Isha prayers',
      info: 'Prayer of the oft-returning and penitent believers',
      rakats: '6 Rakats',
    },
  ];

  // 3. Prohibited Prayer Time (Unified with Makruh Solar Windows: Sunrise +15m, Zawal -7m, Sunset -15m)
  const sunriseProhibitedStart = formatTimeHMM(prayerTimes.sunrise, cityTimeZone);
  const sunriseProhibitedEnd = formatTimeHMM(new Date(prayerTimes.sunrise.getTime() + 15 * 60000), cityTimeZone);

  const noonProhibitedStart = formatTimeHMM(new Date(prayerTimes.dhuhr.getTime() - 7 * 60000), cityTimeZone);
  const noonProhibitedEnd = formatTimeHMM(prayerTimes.dhuhr, cityTimeZone);

  const sunsetProhibitedStart = formatTimeHMM(new Date(prayerTimes.maghrib.getTime() - 15 * 60000), cityTimeZone);
  const sunsetProhibitedEnd = formatTimeHMM(prayerTimes.maghrib, cityTimeZone);

  const prohibitedPrayers: ProhibitedPrayerItem[] = [
    {
      id: 'sunrise',
      name: 'Sunrise',
      arabic: 'الشروق',
      startTime: sunriseProhibitedStart,
      endTime: sunriseProhibitedEnd,
      timeRange: `${sunriseProhibitedStart} - ${sunriseProhibitedEnd}`,
      iconType: 'sunrise',
      reason: 'From the beginning of sunrise until the sun has risen above a spear’s length (15 mins). Any prayer is strictly prohibited.',
    },
    {
      id: 'noon',
      name: 'Noon',
      arabic: 'نصف النهار',
      startTime: noonProhibitedStart,
      endTime: noonProhibitedEnd,
      timeRange: `${noonProhibitedStart} - ${noonProhibitedEnd}`,
      iconType: 'noon',
      reason: 'When the sun is at its absolute zenith (meridian) until it begins to decline at Dhuhr (~7 mins). Haram to pray.',
    },
    {
      id: 'sunset',
      name: 'Sunset',
      arabic: 'الغروب',
      startTime: sunsetProhibitedStart,
      endTime: sunsetProhibitedEnd,
      timeRange: `${sunsetProhibitedStart} - ${sunsetProhibitedEnd}`,
      iconType: 'sunset',
      reason: 'When the sun becomes dull yellow/reddish before sinking until Maghrib (15 mins). Haram to pray except current day\'s missed Asr.',
    },
  ];

  // Time remaining
  const diffMs = nextPrayerTime.getTime() - now.getTime();
  const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const timeRemainingFormatted =
    hours > 0
      ? `${hours}h ${minutes}m ${seconds}s`
      : `${minutes}m ${seconds}s`;

  // Solar Trajectory & Arc Calculations
  const sunriseMs = prayerTimes.sunrise.getTime();
  const sunsetMs = prayerTimes.maghrib.getTime();
  const dhuhrMs = prayerTimes.dhuhr.getTime();
  const nowMs = now.getTime();
  const isDaytime = nowMs >= sunriseMs && nowMs <= sunsetMs;

  const totalDaylightMs = Math.max(1, sunsetMs - sunriseMs);
  const totalDaylightHours = Math.floor(totalDaylightMs / 3600000);
  const totalDaylightMins = Math.floor((totalDaylightMs % 3600000) / 60000);
  const daylightTotalFormatted = `${totalDaylightHours}h ${totalDaylightMins}m`;

  let sunProgressPercent = 0;
  let daylightRemainingFormatted = '0m';

  if (nowMs < sunriseMs) {
    sunProgressPercent = 0;
    daylightRemainingFormatted = daylightTotalFormatted;
  } else if (nowMs > sunsetMs) {
    sunProgressPercent = 100;
    daylightRemainingFormatted = '0m (Night)';
  } else {
    sunProgressPercent = Math.min(100, Math.max(0, ((nowMs - sunriseMs) / totalDaylightMs) * 100));
    const remMs = sunsetMs - nowMs;
    const remHours = Math.floor(remMs / 3600000);
    const remMins = Math.floor((remMs % 3600000) / 60000);
    daylightRemainingFormatted = remHours > 0 ? `${remHours}h ${remMins}m` : `${remMins}m`;
  }

  // Night progress (accurate both before Fajr using yesterday's Maghrib and after Maghrib using tomorrow's Fajr)
  const nightTotalMs = Math.max(1, activeNightEnd.getTime() - activeNightStart.getTime());
  const nightTotalHours = Math.floor(nightTotalMs / 3600000);
  const nightTotalMins = Math.floor((nightTotalMs % 3600000) / 60000);
  const nightTotalFormatted = `${nightTotalHours}h ${nightTotalMins}m`;

  let nightProgressPercent = 0;
  let nightRemainingFormatted = '0m';

  if (nowMs >= activeNightStart.getTime() && nowMs <= activeNightEnd.getTime()) {
    const elapsedNight = nowMs - activeNightStart.getTime();
    nightProgressPercent = Math.min(100, Math.max(0, (elapsedNight / nightTotalMs) * 100));
    const remNightMs = Math.max(0, activeNightEnd.getTime() - nowMs);
    const remNHours = Math.floor(remNightMs / 3600000);
    const remNMins = Math.floor((remNightMs % 3600000) / 60000);
    nightRemainingFormatted = remNHours > 0 ? `${remNHours}h ${remNMins}m` : `${remNMins}m`;
  }

  // Determine Current Solar Phase & Label
  let solarPhase: SolarPhaseType = 'after_sunset';
  let solarPhaseLabel = 'After Sunset';

  if (now < prayerTimes.fajr) {
    solarPhase = now >= tahajjudStartDate ? 'tahajjud' : 'night';
    solarPhaseLabel = now >= tahajjudStartDate ? 'Tahajjud Window' : 'Deep Night';
  } else if (now >= prayerTimes.fajr && now < prayerTimes.sunrise) {
    solarPhase = 'dawn';
    solarPhaseLabel = 'Dawn Twilight (Fajr)';
  } else if (now >= prayerTimes.sunrise && now < new Date(prayerTimes.sunrise.getTime() + 20 * 60000)) {
    solarPhase = 'sunrise';
    solarPhaseLabel = 'Sunrise Horizon';
  } else if (now >= new Date(prayerTimes.sunrise.getTime() + 20 * 60000) && now < new Date(prayerTimes.dhuhr.getTime() - 45 * 60000)) {
    solarPhase = 'ishraq';
    solarPhaseLabel = 'Morning (Ishraq / Duha)';
  } else if (now >= new Date(prayerTimes.dhuhr.getTime() - 45 * 60000) && now < new Date(prayerTimes.dhuhr.getTime() + 15 * 60000)) {
    solarPhase = 'noon';
    solarPhaseLabel = 'Solar Noon (Zawal)';
  } else if (now >= prayerTimes.dhuhr && now < prayerTimes.asr) {
    solarPhase = 'duha';
    solarPhaseLabel = 'Midday (Dhuhr)';
  } else if (now >= prayerTimes.asr && now < new Date(prayerTimes.maghrib.getTime() - 30 * 60000)) {
    solarPhase = 'asr';
    solarPhaseLabel = 'Afternoon (Asr)';
  } else if (now >= new Date(prayerTimes.maghrib.getTime() - 30 * 60000) && now < prayerTimes.maghrib) {
    solarPhase = 'golden_hour';
    solarPhaseLabel = 'Golden Hour (Pre-Sunset)';
  } else if (now >= prayerTimes.maghrib && now < new Date(prayerTimes.maghrib.getTime() + 25 * 60000)) {
    solarPhase = 'sunset';
    solarPhaseLabel = 'After Sunset';
  } else if (now >= new Date(prayerTimes.maghrib.getTime() + 25 * 60000) && now < prayerTimes.isha) {
    solarPhase = 'after_sunset';
    solarPhaseLabel = 'Dusk Twilight';
  } else {
    solarPhase = now >= tahajjudStartDate ? 'tahajjud' : 'night';
    solarPhaseLabel = now >= tahajjudStartDate ? 'Tahajjud Window' : 'Night Sky (Isha)';
  }

  // Approximate Solar Altitude Angle in degrees
  let solarAltitudeDeg = 0;
  if (isDaytime) {
    // Peak at solar noon (approx 65° to 85° depending on latitude)
    const midDayFraction = Math.sin((sunProgressPercent / 100) * Math.PI);
    const maxAltitude = Math.max(30, 90 - Math.abs(latitude));
    solarAltitudeDeg = Math.round(midDayFraction * maxAltitude * 10) / 10;
  } else {
    // Below horizon (-6° to -50°)
    solarAltitudeDeg = -Math.round((1 - Math.sin((nightProgressPercent / 100) * Math.PI)) * 40 * 10) / 10;
  }

  // Approximate Solar Azimuth Angle in degrees
  let solarAzimuthDeg = Math.round((90 + (sunProgressPercent / 100) * 180) % 360);

  const solar: SolarDetails = {
    isDaytime,
    sunProgressPercent,
    nightProgressPercent,
    solarAltitudeDeg,
    solarAzimuthDeg,
    solarPhase,
    solarPhaseLabel,
    daylightTotalFormatted,
    daylightRemainingFormatted,
    nightTotalFormatted,
    nightRemainingFormatted,
    solarNoonTime: formatTime12h(prayerTimes.dhuhr, cityTimeZone),
    solarNoonDate: prayerTimes.dhuhr,
    sunriseTime: formatTime12h(prayerTimes.sunrise, cityTimeZone),
    sunriseDate: prayerTimes.sunrise,
    sunsetTime: formatTime12h(prayerTimes.maghrib, cityTimeZone),
    sunsetRange,
    sunsetDate: prayerTimes.maghrib,
  };

  // Qibla calculations
  const qiblaBearing = calculateQiblaBearing(latitude, longitude);
  const qiblaCardinal = bearingToCardinal(qiblaBearing);
  const kaabaDistanceKm = calculateKaabaDistance(latitude, longitude);

  const country = cityObj ? cityObj.country : 'World';

  // Dates (formatted in city's timezone)
  const gregorianFormatted = now.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...(cityTimeZone ? { timeZone: cityTimeZone } : {}),
  });
  const hijriFormatted = getHijriDate(now, hijriOffset, {
    maghribDate: prayerTimes.maghrib,
    cityTimeZone,
  });

  return {
    cityName,
    country,
    cityTimeZone,
    latitude,
    longitude,
    fajr: fajrStr,
    sunrise: sunriseStr,
    dhuhr: dhuhrStr,
    asr: asrStr,
    maghrib: maghribStr,
    sunsetRange,
    isha: ishaStr,
    midnight: midnightStr,
    tahajjud: tahajjudStr,
    fardPrayers,
    nafalPrayers,
    prohibitedPrayers,
    withCaution,
    fajrDate: prayerTimes.fajr,
    sunriseDate: prayerTimes.sunrise,
    dhuhrDate: prayerTimes.dhuhr,
    asrDate: prayerTimes.asr,
    maghribDate: prayerTimes.maghrib,
    ishaDate: prayerTimes.isha,
    midnightDate,
    tahajjudDate: tahajjudStartDate,
    nextPrayerName,
    nextPrayerArabic,
    nextPrayerFormattedTime: formatTime12h(nextPrayerTime, cityTimeZone),
    nextPrayerDate: nextPrayerTime,
    timeRemainingFormatted,
    secondsRemaining: totalSeconds,
    currentPrayerName,
    solar,
    isDaytime,
    sunProgressPercent,
    daylightRemainingFormatted,
    daylightTotalFormatted,
    qiblaBearing,
    qiblaCardinal,
    kaabaDistanceKm,
    hijriFormatted,
    gregorianFormatted,
  };
}

/**
 * Fast lightweight prayer time helper for auto-refresh and background checks
 */
export interface PrayerSegmentDetails {
  segmentKey: string; // Unique prayer segment identifier (e.g., "2026-09-30_fajr", "2026-09-30_duha", "2026-09-30_dhuhr")
  currentPrayer: 'Fajr' | 'Duha' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
  isFardActive: boolean;
  prayerNameBn: string;
  prayerNameEn: string;
  segmentStart: Date;
  segmentEnd: Date;
  nextTransitionNameBn: string;
  nextTransitionNameEn: string;
  islamicDayKey: string; // Changes strictly at Maghrib (sunset)
  calendarDateKey: string; // YYYY-MM-DD
}

export interface SavedSalatConfig {
  lat: number;
  lng: number;
  cityName: string;
  country: string;
  method: PrayerCalculationMethodId;
  isHanafi: boolean;
  hijriOffset: number;
  withCaution: boolean;
}

export function getRegionalDefaultHijriOffset(
  cityName?: string,
  country?: string,
  lat?: number,
  lng?: number
): number {
  const matchedCity = POPULAR_CITIES.find(
    (c) => cityName && c.name.toLowerCase() === cityName.trim().toLowerCase()
  );
  const resolvedCountry = (country || matchedCity?.country || '').toLowerCase();
  const resolvedTz = matchedCity?.timeZone || getCityTimeZone(cityName);

  const southAsianCountries = ['bangladesh', 'india', 'pakistan', 'sri lanka', 'nepal'];
  if (southAsianCountries.includes(resolvedCountry)) {
    return -1;
  }

  const southAsianTimeZones = [
    'Asia/Dhaka',
    'Asia/Karachi',
    'Asia/Kolkata',
    'Asia/Calcutta',
    'Asia/Colombo',
    'Asia/Kathmandu',
  ];
  if (resolvedTz && southAsianTimeZones.includes(resolvedTz)) {
    return -1;
  }

  if (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    lat >= 5 &&
    lat <= 37 &&
    lng >= 60 &&
    lng <= 97
  ) {
    return -1;
  }

  return 0;
}

export function getSavedSalatConfig(): SavedSalatConfig {
  let lat = POPULAR_CITIES[3].lat;
  let lng = POPULAR_CITIES[3].lng;
  let cityName = POPULAR_CITIES[3].name;
  let country = POPULAR_CITIES[3].country;
  let method: PrayerCalculationMethodId = 'Karachi';
  let isHanafi = true;
  let hijriOffset = -1;
  let withCaution = true;

  try {
    const savedCity = localStorage.getItem('zikrmate_salat_city');
    if (savedCity) {
      const parsed = JSON.parse(savedCity);
      if (parsed && typeof parsed.lat === 'number' && typeof parsed.lng === 'number') {
        lat = parsed.lat;
        lng = parsed.lng;
        cityName = parsed.name || cityName;
        country = parsed.country || country;
      }
    } else {
      const sLat = localStorage.getItem('salat_city_lat');
      const sLng = localStorage.getItem('salat_city_lng');
      if (sLat && sLng) {
        lat = parseFloat(sLat);
        lng = parseFloat(sLng);
      }
    }

    const savedMethod = localStorage.getItem('zikrmate_salat_method');
    if (savedMethod) {
      method = JSON.parse(savedMethod);
    } else {
      const legacyMethod = localStorage.getItem('salat_method');
      if (legacyMethod) method = legacyMethod as PrayerCalculationMethodId;
    }

    const savedHanafi = localStorage.getItem('zikrmate_salat_hanafi');
    if (savedHanafi !== null) {
      isHanafi = JSON.parse(savedHanafi);
    } else {
      const legacyMadhab = localStorage.getItem('salat_madhab');
      if (legacyMadhab) isHanafi = legacyMadhab !== 'Shafi';
    }

    const regionalDefault = getRegionalDefaultHijriOffset(cityName, country, lat, lng);
    const hasManualOffset = localStorage.getItem('zikrmate_hijri_offset_manual') === '1';
    const savedOffset = localStorage.getItem('zikrmate_hijri_offset');
    const parsedSavedOffset = savedOffset !== null ? Number(savedOffset) : NaN;

    if (hasManualOffset && Number.isFinite(parsedSavedOffset)) {
      hijriOffset = parsedSavedOffset;
    } else if (Number.isFinite(parsedSavedOffset) && parsedSavedOffset !== 0) {
      hijriOffset = parsedSavedOffset;
    } else {
      hijriOffset = regionalDefault;
    }

    const savedCaution = localStorage.getItem('zikrmate_salat_caution');
    if (savedCaution !== null) withCaution = JSON.parse(savedCaution);
  } catch {
    hijriOffset = getRegionalDefaultHijriOffset(cityName, country, lat, lng);
  }

  return { lat, lng, cityName, country, method, isHanafi, hijriOffset, withCaution };
}

export interface LiveNaflWindow {
  key: 'Ishraq' | 'Chast' | 'Jawwal' | 'Awwabin' | 'QiyamulLail' | 'Tahajjud';
  isActive: boolean;
  targetMs: number;
  timeStr: string;
}

export function getLiveNaflCountdown(
  prayerData: FormattedPrayerTimes,
  nowMs: number = Date.now()
): LiveNaflWindow {
  const fajrMs = prayerData.fajrDate.getTime();
  const sunriseMs = prayerData.sunriseDate.getTime();
  const dhuhrMs = prayerData.dhuhrDate.getTime();
  const asrMs = prayerData.asrDate.getTime();
  const maghribMs = prayerData.maghribDate.getTime();
  const ishaMs = prayerData.ishaDate.getTime();
  const ishaFard = prayerData.fardPrayers.find((f) => f.id === 'Isha');
  const nextFajrMs = ishaFard ? ishaFard.endDate.getTime() : fajrMs + 86400000;

  const ishraqStartMs = sunriseMs + 15 * 60000;
  const chastStartMs = sunriseMs + Math.round((dhuhrMs - sunriseMs) * 0.45);
  const zawalStartMs = dhuhrMs - 7 * 60000;
  const jawwalStartMs = prayerData.withCaution ? dhuhrMs + 2 * 60000 : dhuhrMs;
  const awwabinStartMs = maghribMs + 10 * 60000;
  const tahajjudStartMs = prayerData.tahajjudDate.getTime();

  let key: LiveNaflWindow['key'] = 'Tahajjud';
  let targetMs = tahajjudStartMs;
  let isActive = false;

  if (nowMs < fajrMs) {
    if (nowMs >= tahajjudStartMs) {
      key = 'Tahajjud';
      targetMs = fajrMs;
      isActive = true;
    } else {
      key = 'QiyamulLail';
      targetMs = tahajjudStartMs;
      isActive = true;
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
  } else if (nowMs < jawwalStartMs) {
    key = 'Jawwal';
    targetMs = jawwalStartMs;
    isActive = false;
  } else if (nowMs < asrMs) {
    key = 'Jawwal';
    targetMs = asrMs;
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
    key = 'QiyamulLail';
    targetMs = tahajjudStartMs;
    isActive = true;
  } else {
    key = 'Tahajjud';
    targetMs = nextFajrMs;
    isActive = true;
  }

  const diffSecs = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  const hrs = Math.floor(diffSecs / 3600);
  const mins = Math.floor((diffSecs % 3600) / 60);
  const secs = diffSecs % 60;
  const timeStr = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return { key, isActive, targetMs, timeStr };
}

export function getCurrentPrayerSegmentDetails(date: Date = new Date()): PrayerSegmentDetails {
  const cfg = getSavedSalatConfig();

  const times = calculatePrayerTimes(
    cfg.lat,
    cfg.lng,
    cfg.cityName,
    cfg.method,
    cfg.isHanafi,
    cfg.hijriOffset,
    cfg.withCaution,
    date
  );

  const now = date;
  const nowMs = now.getTime();
  const cityTimeZone = times.cityTimeZone;
  const todayDateKey = getDateKeyInTimeZone(now, cityTimeZone);

  const yesterday = new Date(nowMs - 86400000);
  const yesterdayDateKey = getDateKeyInTimeZone(yesterday, cityTimeZone);
  const isFriday = isFridayInTimeZone(now, cityTimeZone);

  const fajrMs = times.fajrDate.getTime();
  const sunriseMs = times.sunriseDate.getTime();
  const dhuhrMs = times.dhuhrDate.getTime();
  const asrMs = times.asrDate.getTime();
  const maghribMs = times.maghribDate.getTime();
  const ishaMs = times.ishaDate.getTime();

  // In Islam, a new Islamic day starts at Maghrib (sunset)
  const islamicDayKey = nowMs >= maghribMs ? `${todayDateKey}_islamic` : `${yesterdayDateKey}_islamic`;

  if (nowMs < fajrMs) {
    // Before Fajr (late night continuation from yesterday's Isha)
    return {
      segmentKey: `${yesterdayDateKey}_isha`,
      currentPrayer: 'Isha',
      isFardActive: true,
      prayerNameBn: 'ইশা',
      prayerNameEn: 'Isha',
      segmentStart: times.ishaDate,
      segmentEnd: times.fajrDate,
      nextTransitionNameBn: 'ফজর ওয়াক্ত শুরু',
      nextTransitionNameEn: 'Fajr Start',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  } else if (nowMs >= fajrMs && nowMs < sunriseMs) {
    // Fajr active window: ends at sunrise!
    return {
      segmentKey: `${todayDateKey}_fajr`,
      currentPrayer: 'Fajr',
      isFardActive: true,
      prayerNameBn: 'ফজর',
      prayerNameEn: 'Fajr',
      segmentStart: times.fajrDate,
      segmentEnd: times.sunriseDate,
      nextTransitionNameBn: 'ফজর ওয়াক্ত শেষ (সূর্যোদয়)',
      nextTransitionNameEn: 'Sunrise (Fajr End)',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  } else if (nowMs >= sunriseMs && nowMs < dhuhrMs) {
    // Post-Fajr: Sunrise to Dhuhr (Duha / Ishraq period)
    return {
      segmentKey: `${todayDateKey}_duha`,
      currentPrayer: 'Duha',
      isFardActive: false,
      prayerNameBn: 'দুহা / চাশত',
      prayerNameEn: 'Duha',
      segmentStart: times.sunriseDate,
      segmentEnd: times.dhuhrDate,
      nextTransitionNameBn: isFriday ? 'জুম্মা ওয়াক্ত শুরু' : 'যোহর ওয়াক্ত শুরু',
      nextTransitionNameEn: isFriday ? "Jumu'ah Start" : 'Dhuhr Start',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  } else if (nowMs >= dhuhrMs && nowMs < asrMs) {
    // Dhuhr / Friday Jummah active window: ends at Asr
    return {
      segmentKey: `${todayDateKey}_dhuhr`,
      currentPrayer: 'Dhuhr',
      isFardActive: true,
      prayerNameBn: isFriday ? 'জুম্মা' : 'যোহর',
      prayerNameEn: isFriday ? "Jumu'ah" : 'Dhuhr',
      segmentStart: times.dhuhrDate,
      segmentEnd: times.asrDate,
      nextTransitionNameBn: isFriday ? 'আসর ওয়াক্ত শুরু (জুম্মা শেষ)' : 'আসর ওয়াক্ত শুরু (যোহর শেষ)',
      nextTransitionNameEn: isFriday ? "Asr Start (Jumu'ah End)" : 'Asr Start (Dhuhr End)',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  } else if (nowMs >= asrMs && nowMs < maghribMs) {
    // Asr active window: ends at Maghrib
    return {
      segmentKey: `${todayDateKey}_asr`,
      currentPrayer: 'Asr',
      isFardActive: true,
      prayerNameBn: 'আসর',
      prayerNameEn: 'Asr',
      segmentStart: times.asrDate,
      segmentEnd: times.maghribDate,
      nextTransitionNameBn: 'মাগরিব ওয়াক্ত শুরু (আসর শেষ)',
      nextTransitionNameEn: 'Maghrib Start (Asr End)',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  } else if (nowMs >= maghribMs && nowMs < ishaMs) {
    // Maghrib active window: ends at Isha
    return {
      segmentKey: `${todayDateKey}_maghrib`,
      currentPrayer: 'Maghrib',
      isFardActive: true,
      prayerNameBn: 'মাগরিব',
      prayerNameEn: 'Maghrib',
      segmentStart: times.maghribDate,
      segmentEnd: times.ishaDate,
      nextTransitionNameBn: 'ইশা ওয়াক্ত শুরু (মাগরিব শেষ)',
      nextTransitionNameEn: 'Isha Start (Maghrib End)',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  } else {
    // nowMs >= ishaMs: Isha active window until tomorrow's Fajr
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowTimes = calculatePrayerTimes(
      cfg.lat,
      cfg.lng,
      cfg.cityName,
      cfg.method,
      cfg.isHanafi,
      cfg.hijriOffset,
      cfg.withCaution,
      tomorrow
    );
    return {
      segmentKey: `${todayDateKey}_isha`,
      currentPrayer: 'Isha',
      isFardActive: true,
      prayerNameBn: 'ইশা',
      prayerNameEn: 'Isha',
      segmentStart: times.ishaDate,
      segmentEnd: tomorrowTimes.fajrDate,
      nextTransitionNameBn: 'ফজর ওয়াক্ত শুরু (ইশা শেষ)',
      nextTransitionNameEn: 'Fajr Start (Isha End)',
      islamicDayKey,
      calendarDateKey: todayDateKey,
    };
  }
}

export function getQuickCurrentPrayerInfo(date: Date = new Date()): {
  currentPrayer: string;
  maghribDate: Date;
} {
  const cfg = getSavedSalatConfig();

  const times = calculatePrayerTimes(
    cfg.lat,
    cfg.lng,
    cfg.cityName,
    cfg.method,
    cfg.isHanafi,
    cfg.hijriOffset,
    cfg.withCaution,
    date
  );
  return {
    currentPrayer: (times.currentPrayerName || '').toLowerCase(),
    maghribDate: times.maghribDate,
  };
}
