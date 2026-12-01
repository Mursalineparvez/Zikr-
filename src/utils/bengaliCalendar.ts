import { FormattedPrayerTimes, formatTimeHMM } from './prayerTimes';
import { ZikrLanguage } from '../types';
import { formatLocalizedNumber } from './salatTranslations';

const BANGLA_MONTHS = [
  'বৈশাখ',
  'জ্যৈষ্ঠ',
  'আষাঢ়',
  'শ্রাবণ',
  'ভাদ্র',
  'আশ্বিন',
  'কার্তিক',
  'অগ্রহায়ণ',
  'পৌষ',
  'মাঘ',
  'ফাল্গুন',
  'চৈত্র',
];

const BANGLA_MONTHS_EN = [
  'Boishakh',
  'Joishtho',
  'Asharh',
  'Shrabon',
  'Bhadro',
  'Ashwin',
  'Kartik',
  'Ogrohayon',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
];

const BANGLA_WEEKDAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

const ISLAMIC_WEEKDAYS_BN = [
  'ইয়াওমুল আহাদ',
  'ইয়াওমুল ইসনাইন',
  'ইয়াওমুস সুলাসা',
  'ইয়াওমুল আরবিয়া',
  'ইয়াওমুল খামীস',
  'ইয়াওমুল জুমুআহ',
  'ইয়াওমুস সাবত',
];

const ISLAMIC_WEEKDAYS_EN = [
  'Yawm al-Ahad',
  'Yawm al-Ithnayn',
  'Yawm ath-Thulatha',
  'Yawm al-Arbia',
  'Yawm al-Khamis',
  'Yawm al-Jumuah',
  'Yawm as-Sabt',
];

function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * Calculates the Revised Bangla Calendar (Bangladesh Bangla Academy 2019 revision):
 * - Boishakh (0) to Bhadro (4): 31 days each
 * - Ashwin (5) to Chaitra (11): 30 days each, EXCEPT Falgun (10) has 31 days in leap year
 * - Pohela Boishakh = April 14
 */
export function getBanglaDate(date: Date = new Date()): {
  day: number;
  monthIndex: number;
  monthBn: string;
  monthEn: string;
  year: number;
  weekdayBn: string;
  islamicWeekdayBn: string;
  islamicWeekdayEn: string;
  formattedBn: string;
  formattedBnWithDay: string;
  formattedEn: string;
} {
  const gYear = date.getFullYear();
  const cleanDate = new Date(gYear, date.getMonth(), date.getDate());
  const pohelaBoishakhThisYear = new Date(gYear, 3, 14); // April 14

  let banglaYear: number;
  let startDate: Date;

  if (cleanDate >= pohelaBoishakhThisYear) {
    banglaYear = gYear - 593;
    startDate = pohelaBoishakhThisYear;
  } else {
    banglaYear = gYear - 594;
    startDate = new Date(gYear - 1, 3, 14);
  }

  // Falgun occurs in Feb-Mar of the ending Gregorian year (startDate year + 1)
  const falgunGregorianYear = startDate.getFullYear() + 1;
  const monthLengths = [
    31, // Boishakh (Apr 14)
    31, // Joishtho
    31, // Asharh
    31, // Shrabon
    31, // Bhadro
    30, // Ashwin
    30, // Kartik
    30, // Ogrohayon
    30, // Poush
    30, // Magh
    isGregorianLeapYear(falgunGregorianYear) ? 31 : 30, // Falgun
    30, // Chaitra
  ];

  const diffDays = Math.round(
    (cleanDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  let remaining = Math.max(0, diffDays);
  let monthIndex = 0;

  while (monthIndex < 11 && remaining >= monthLengths[monthIndex]) {
    remaining -= monthLengths[monthIndex];
    monthIndex++;
  }

  const day = remaining + 1;
  const weekdayIdx = date.getDay();
  const monthBn = BANGLA_MONTHS[monthIndex];
  const monthEn = BANGLA_MONTHS_EN[monthIndex];
  const bnDayStr = formatLocalizedNumber(day, 'bn');
  const bnYearStr = formatLocalizedNumber(banglaYear, 'bn');

  return {
    day,
    monthIndex,
    monthBn,
    monthEn,
    year: banglaYear,
    weekdayBn: BANGLA_WEEKDAYS[weekdayIdx],
    islamicWeekdayBn: ISLAMIC_WEEKDAYS_BN[weekdayIdx],
    islamicWeekdayEn: ISLAMIC_WEEKDAYS_EN[weekdayIdx],
    formattedBn: `${bnDayStr} ${monthBn} ${bnYearStr}`,
    formattedBnWithDay: `${ISLAMIC_WEEKDAYS_BN[weekdayIdx]}, ${bnDayStr} ${monthBn} ${bnYearStr}`,
    formattedEn: `${day} ${monthEn} ${banglaYear}`,
  };
}

export interface LiveNaflOrStatusWindow {
  id: 'tahajjud' | 'makruh_sunrise' | 'ishraq' | 'chasht' | 'makruh_zawal' | 'makruh_sunset' | 'awwabin' | 'masnoon_evening';
  isProhibited: boolean;
  labelBn: string;
  labelEn: string;
  rangeText: string;
  badgeTextBn: string;
  badgeTextEn: string;
}

/**
 * Computes the live Sunnah/Nafl or Makruh prayer window from today's exact PrayerTimes
 */
export function getLiveSunnahOrMakruhWindow(
  prayerData: FormattedPrayerTimes,
  now: Date = new Date(),
  lang: ZikrLanguage = 'bn'
): LiveNaflOrStatusWindow {
  const ms = now.getTime();
  const sunriseMs = prayerData.sunriseDate.getTime();
  const dhuhrMs = prayerData.dhuhrDate.getTime();
  const maghribMs = prayerData.maghribDate.getTime();
  const ishaMs = prayerData.ishaDate.getTime();
  const fajrMs = prayerData.fajrDate.getTime();

  const formatRange = (aMs: number, bMs: number) =>
    `${formatLocalizedNumber(formatTimeHMM(new Date(aMs)), lang)}–${formatLocalizedNumber(formatTimeHMM(new Date(bMs)), lang)}`;

  // 1. Sunrise Prohibited (Sunrise -> Sunrise + 15m)
  const sunriseEndMs = sunriseMs + 15 * 60000;
  if (ms >= sunriseMs && ms < sunriseEndMs) {
    return {
      id: 'makruh_sunrise',
      isProhibited: true,
      labelBn: 'সূর্যোদয় (নিষিদ্ধ সময়)',
      labelEn: 'Sunrise (Prohibited)',
      rangeText: formatRange(sunriseMs, sunriseEndMs),
      badgeTextBn: 'মাকরূহ ওয়াক্ত',
      badgeTextEn: 'Prohibited',
    };
  }

  // 2. Ishraq (Sunrise + 15m -> Sunrise + 75m)
  const ishraqEndMs = sunriseMs + 75 * 60000;
  if (ms >= sunriseEndMs && ms < ishraqEndMs) {
    return {
      id: 'ishraq',
      isProhibited: false,
      labelBn: 'ইশরাক ও চাশত',
      labelEn: 'Ishraq Window',
      rangeText: formatRange(sunriseEndMs, ishraqEndMs),
      badgeTextBn: 'নফল আমল',
      badgeTextEn: 'Sunnah Nafl',
    };
  }

  // 3. Chasht / Duha (Ishraq end -> Zawal start [Dhuhr - 10m])
  const zawalStartMs = dhuhrMs - 10 * 60000;
  if (ms >= ishraqEndMs && ms < zawalStartMs) {
    return {
      id: 'chasht',
      isProhibited: false,
      labelBn: 'চাশত (সালাতুদ দুহা)',
      labelEn: 'Chasht (Duha)',
      rangeText: formatRange(ishraqEndMs, zawalStartMs),
      badgeTextBn: 'সর্বোত্তম নফল',
      badgeTextEn: 'Duha Window',
    };
  }

  // 4. Zawal Prohibited (Dhuhr - 10m -> Dhuhr)
  if (ms >= zawalStartMs && ms < dhuhrMs) {
    return {
      id: 'makruh_zawal',
      isProhibited: true,
      labelBn: 'যাওয়াল (নিষিদ্ধ সময়)',
      labelEn: 'Zawal (Prohibited)',
      rangeText: formatRange(zawalStartMs, dhuhrMs),
      badgeTextBn: 'মাকরূহ ওয়াক্ত',
      badgeTextEn: 'Prohibited',
    };
  }

  // 5. Sunset Prohibited (Maghrib - 15m -> Maghrib)
  const sunsetStartMs = maghribMs - 15 * 60000;
  if (ms >= sunsetStartMs && ms < maghribMs) {
    return {
      id: 'makruh_sunset',
      isProhibited: true,
      labelBn: 'সূর্যাস্ত (নিষিদ্ধ সময়)',
      labelEn: 'Sunset (Prohibited)',
      rangeText: formatRange(sunsetStartMs, maghribMs),
      badgeTextBn: 'মাকরূহ ওয়াক্ত',
      badgeTextEn: 'Prohibited',
    };
  }

  // 6. Awwabin (Maghrib + 5m -> Isha - 5m)
  if (ms >= maghribMs && ms < ishaMs) {
    return {
      id: 'awwabin',
      isProhibited: false,
      labelBn: 'আওয়াবীন ও মাগরিব',
      labelEn: 'Awwabin Window',
      rangeText: formatRange(maghribMs + 5 * 60000, ishaMs),
      badgeTextBn: 'নফল আমল',
      badgeTextEn: 'Awwabin',
    };
  }

  // 7. Evening / Tahajjud before Fajr
  if (ms >= ishaMs || ms < fajrMs) {
    return {
      id: 'tahajjud',
      isProhibited: false,
      labelBn: 'তাহাজ্জুদ ও রাতের আমল',
      labelEn: 'Tahajjud & Night',
      rangeText: `${formatLocalizedNumber(prayerData.tahajjud, lang)}–${formatLocalizedNumber(prayerData.fajr, lang)}`,
      badgeTextBn: 'রাতের নফল',
      badgeTextEn: 'Night Prayer',
    };
  }

  // Default Afternoon Masnoon Evening Azkar before Sunset
  return {
    id: 'masnoon_evening',
    isProhibited: false,
    labelBn: 'বিকালের মাসনুন জিকির',
    labelEn: 'Afternoon Dhikr',
    rangeText: formatRange(prayerData.asrDate.getTime(), sunsetStartMs),
    badgeTextBn: 'সুন্নাহ সময়',
    badgeTextEn: 'Sunnah Time',
  };
}
