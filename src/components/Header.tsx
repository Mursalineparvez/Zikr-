import React, { useEffect, useState } from 'react';
import { User } from 'lucide-react';
import { useOfflineSafePhoto } from '../utils/profilePhotoCache';
import { NavModule, ThemeMode, ZikrLanguage, UserProfile } from '../types';
import { getLocalizedHijriAndGregorian } from '../utils/salatTranslations';
import { getCityTimeZone, getSavedSalatConfig, POPULAR_CITIES } from '../utils/prayerTimes';

interface HeaderProps {
  activeModule: NavModule;
  onModuleChange: (mod: NavModule) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  themeMode: ThemeMode;
  onToggleThemeMode: () => void;
  selectedLanguage: ZikrLanguage;
  onSelectLanguage: (lang: ZikrLanguage) => void;
  onExportPdf: () => void;
  isExportingPdf: boolean;
  onOpenStandaloneModal: () => void;
  userProfile?: UserProfile;
  onOpenProfile?: (tab?: 'profile' | 'settings') => void;
  onOpenAssistant?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedLanguage = 'bn',
  userProfile,
  onOpenProfile,
}) => {
  const {
    src: profilePhotoSrc,
    hasPhoto: hasProfilePhoto,
    onError: handlePhotoError,
  } = useOfflineSafePhoto(userProfile?.photoUrl);

  const [showHijriDate, setShowHijriDate] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [cycleKey, setCycleKey] = useState(0);
  const [, setConfigVersion] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShowHijriDate((prev) => !prev);
      setNow(new Date());
    }, 5000);
    return () => window.clearInterval(timer);
  }, [cycleKey]);

  useEffect(() => {
    const handleConfigUpdate = () => {
      setConfigVersion((v) => v + 1);
      setNow(new Date());
    };
    window.addEventListener('zikrmate_salat_config_updated', handleConfigUpdate);
    window.addEventListener('storage', handleConfigUpdate);
    return () => {
      window.removeEventListener('zikrmate_salat_config_updated', handleConfigUpdate);
      window.removeEventListener('storage', handleConfigUpdate);
    };
  }, []);

  const salatCfg = getSavedSalatConfig();
  const cityTimeZone =
    POPULAR_CITIES.find((c) => c.name === salatCfg.cityName)?.timeZone ||
    getCityTimeZone(salatCfg.cityName);

  const hijriInfo = getLocalizedHijriAndGregorian(now, salatCfg.hijriOffset, selectedLanguage, {
    cityTimeZone,
  });
  const hijriDateText = hijriInfo.hijriCompact;

  const gregorianLocale =
    selectedLanguage === 'bn'
      ? 'bn-BD'
      : selectedLanguage === 'ar'
      ? 'ar-SA'
      : selectedLanguage === 'ur'
      ? 'ur-PK'
      : selectedLanguage === 'hi'
      ? 'hi-IN'
      : selectedLanguage === 'id'
      ? 'id-ID'
      : selectedLanguage === 'tr'
      ? 'tr-TR'
      : 'en-US';

  const gregorianDateText = now.toLocaleDateString(gregorianLocale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...(cityTimeZone ? { timeZone: cityTimeZone } : {}),
  });

  return (
    <header className="sticky top-0 z-40 transition-all duration-300">
      {/* Compact Header Bar: User Profile Avatar + Salam & Name + Live Alternating Date */}
      <div className="bg-[var(--app-surface,#fafdfb)]/95 dark:bg-[var(--app-dark-surface,#062024)]/95 backdrop-blur-md border-b border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border,#184850)] px-3 sm:px-4 py-2 text-slate-700 dark:text-slate-200 shadow-xs transition-colors duration-300">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 text-xs">
          {/* Left User Profile Picture + Salam Greeting & User Name */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => onOpenProfile?.('profile')}
              aria-label={
                selectedLanguage === 'bn'
                  ? 'অ্যাকাউন্টের বিস্তারিত দেখুন'
                  : selectedLanguage === 'ar'
                  ? 'عرض تفاصيل الحساب'
                  : 'View account details'
              }
              title={
                selectedLanguage === 'bn'
                  ? 'অ্যাকাউন্টের সব তথ্য দেখুন'
                  : selectedLanguage === 'ar'
                  ? 'عرض جميع تفاصيل الحساب'
                  : 'View full account details'
              }
              className="w-9 h-9 rounded-full border border-[var(--app-primary,#006A4E)]/30 bg-[var(--app-surface-soft,#e9f6ef)] dark:bg-[var(--app-dark-surface-soft,#0c3138)] flex items-center justify-center shadow-sm transition transform hover:scale-105 active:scale-95 overflow-hidden shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--app-primary,#006A4E)]/40"
            >
              {hasProfilePhoto ? (
                <img
                  src={profilePhotoSrc}
                  alt={userProfile?.name || 'User Profile'}
                  className="w-full h-full object-cover rounded-full"
                  onError={handlePhotoError}
                />
              ) : (
                <User className="w-5 h-5 text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)]" />
              )}
            </button>

            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)] font-extrabold leading-tight select-none truncate">
                {selectedLanguage === 'bn'
                  ? 'আসসালামু আলাইকুম'
                  : selectedLanguage === 'ar' || selectedLanguage === 'ur'
                  ? 'السَّلَامُ عَلَيْكُمْ'
                  : selectedLanguage === 'hi'
                  ? 'अस्सलामु अलैकुम'
                  : 'Assalamu Alaikum'}
              </span>
              {userProfile?.isSignedIn && userProfile?.name?.trim() && (
                <span className="text-[0.6875rem] sm:text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight truncate">
                  {userProfile.name.trim()}
                </span>
              )}
            </div>
          </div>

          {/* Right Live Date: Alternates every 5s between Gregorian & Localized Hijri (advances after Maghrib + moon sighting offset) */}
          <button
            type="button"
            onClick={() => {
              setShowHijriDate((prev) => !prev);
              setNow(new Date());
              setCycleKey((k) => k + 1);
            }}
            title={
              selectedLanguage === 'bn'
                ? 'প্রতি ৫ সেকেন্ড পরপর পরিবর্তন হয় • মাগরিবের পর ও চাঁদ দেখার সমন্বয়ে হিজরি তারিখ পরিবর্তিত হয়'
                : selectedLanguage === 'ar'
                ? 'يتغير كل ٥ ثوانٍ • يتغير التاريخ الهجري بعد صلاة المغرب وحسب رؤية الهلال'
                : 'Switches every 5s • Hijri date advances after Maghrib & moon sighting offset'
            }
            className="flex items-center justify-end min-h-[1.375rem] whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 text-right focus:outline-none"
            aria-label={showHijriDate ? hijriDateText : gregorianDateText}
          >
            {showHijriDate ? (
              <span
                key="hijri-date"
                dir={selectedLanguage === 'ar' || selectedLanguage === 'ur' ? 'rtl' : undefined}
                className="text-emerald-700 dark:text-emerald-300 font-bold text-xs leading-none animate-in fade-in duration-300"
              >
                {hijriDateText}
              </span>
            ) : (
              <span
                key="gregorian-date"
                className="text-slate-500 dark:text-slate-300 font-semibold text-xs leading-none animate-in fade-in duration-300"
              >
                {gregorianDateText}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

