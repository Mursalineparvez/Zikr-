import React, { useState, useEffect } from 'react';
import { ThemeMode, ZikrLanguage, ZikrItem, DuaItem, AppSettings, UserProfile, NavModule, HistorySession } from '../types';
import {
  Heart,
  BookMarked,
  Users,
  Sparkles,
  Layers,
  Compass,
  Bookmark,
  User,
  Sun,
} from 'lucide-react';
import { soundHaptics } from '../utils/audioHaptics';
import { NAV_TRANSLATIONS, OTHER_HUB_UI } from '../utils/appTranslations';
import { prefetchView, lazyWithAutoRetry } from '../utils/viewPreloader';
import { getSavedLibrarySummary, SavedLibrarySummary } from '../utils/savedItems';
import type { CloudZikrState } from '../services/firebase';
import { pushAppHistoryState, stepBackOr, useBackLayer } from '../utils/backNavigation';
import { getCurrentAppRoute, AuthModalMode } from '../utils/appRouter';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { useOfflineSafePhoto } from '../utils/profilePhotoCache';

// Code-split sub-views with automatic retry & offline recovery
const SavedView = lazyWithAutoRetry(() => import('./SavedView').then((m) => ({ default: m.SavedView })), 'SavedView');
const DuaView = lazyWithAutoRetry(() => import('./DuaView').then((m) => ({ default: m.DuaView })), 'DuaView');
const HadithView = lazyWithAutoRetry(() => import('./HadithView').then((m) => ({ default: m.HadithView })), 'HadithView');
const KitabView = lazyWithAutoRetry(() => import('./KitabView').then((m) => ({ default: m.KitabView })), 'KitabView');
const DailyTabligView = lazyWithAutoRetry(() => import('./DailyTabligView').then((m) => ({ default: m.DailyTabligView })), 'DailyTabligView');
const Prophets25View = lazyWithAutoRetry(() => import('./Prophets25View').then((m) => ({ default: m.Prophets25View })), 'Prophets25View');
const AllahNamesView = lazyWithAutoRetry(() => import('./AllahNamesView').then((m) => ({ default: m.AllahNamesView })), 'AllahNamesView');
const HajjUmrahView = lazyWithAutoRetry(() => import('./HajjUmrahView').then((m) => ({ default: m.HajjUmrahView })), 'HajjUmrahView');
const HistoryTimelineView = lazyWithAutoRetry(() => import('./HistoryTimelineView').then((m) => ({ default: m.HistoryTimelineView })), 'HistoryTimelineView');
const ArabianIllustratedMapView = lazyWithAutoRetry(() => import('./ArabianIllustratedMapView').then((m) => ({ default: m.ArabianIllustratedMapView })), 'ArabianIllustratedMapView');
const IslamicHistoryWarsView = lazyWithAutoRetry(() => import('./IslamicHistoryWarsView').then((m) => ({ default: m.IslamicHistoryWarsView })), 'IslamicHistoryWarsView');
const HayatusSahabaView = lazyWithAutoRetry(() => import('./HayatusSahabaView').then((m) => ({ default: m.HayatusSahabaView })), 'HayatusSahabaView');
const SeeratUnNabiView = lazyWithAutoRetry(() => import('./SeeratUnNabiView').then((m) => ({ default: m.SeeratUnNabiView })), 'SeeratUnNabiView');
const AraberGotroByaktittoView = lazyWithAutoRetry(() => import('./AraberGotroByaktittoView').then((m) => ({ default: m.AraberGotroByaktittoView })), 'AraberGotroByaktittoView');
const Nobi24HoursView = lazyWithAutoRetry(() => import('./Nobi24HoursView').then((m) => ({ default: m.Nobi24HoursView })), 'Nobi24HoursView');
const DailySunnahView = lazyWithAutoRetry(() => import('./DailySunnahView').then((m) => ({ default: m.DailySunnahView })), 'DailySunnahView');
const AppWidgetsView = lazyWithAutoRetry(() => import('./AppWidgetsView').then((m) => ({ default: m.AppWidgetsView })), 'AppWidgetsView');
const ProfileModal = lazyWithAutoRetry(() => import('./ProfileModal').then((m) => ({ default: m.ProfileModal })), 'ProfileModal');

const toBnDigits = (num: number | string) =>
  String(num).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const SubViewFallback: React.FC<{ isDay: boolean; selectedLanguage?: ZikrLanguage }> = ({ isDay, selectedLanguage = 'bn' }) => (
  <div className="flex flex-col items-center justify-center min-h-[320px] py-16 space-y-3">
    <div className={`w-8 h-8 border-3 rounded-full animate-spin ${
      isDay ? 'border-[var(--app-primary,#006A4E)]/30 border-t-[var(--app-primary,#006A4E)]' : 'border-[var(--app-primary-light,#6ee7b7)]/30 border-t-[var(--app-primary-light,#6ee7b7)]'
    }`} />
    <span className={`text-xs font-bold animate-pulse ${
      isDay ? 'text-[var(--app-primary,#006A4E)]' : 'text-[var(--app-primary-light,#6ee7b7)]'
    }`}>
      {selectedLanguage === 'bn' ? 'লোড হচ্ছে...' : selectedLanguage === 'ar' ? 'جارٍ التحميل...' : 'Loading...'}
    </span>
  </div>
);

export type OtherSubSection =
  | 'hub'
  | 'my_account'
  | 'saved'
  | 'daily_sunnah'
  | 'nobi_24_hours'
  | 'seerat_un_nabi'
  | 'hayatus_sahaba'
  | 'islamic_history_wars'
  | 'arabian_map'
  | 'arober_gotro'
  | 'dua'
  | 'hadith'
  | 'kitab'
  | 'history_timeline'
  | 'hajj_checklist'
  | 'umrah_guide'
  | 'hajj_route_map'
  | 'hajj_essentials'
  | 'tablig'
  | 'prophets_25'
  | 'allah_names'
  | 'home_widgets';

interface OtherIslamicHubViewProps {
  onAddDuaToCounters: (dua: DuaItem) => void;
  activeCounters: ZikrItem[];
  soundEnabled: boolean;
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  initialSubSection?: OtherSubSection;
  subSectionSyncKey?: number;
  initialAccountTab?: 'profile' | 'settings';
  onSelectLanguage?: (lang: ZikrLanguage) => void;
  settings?: AppSettings;
  onUpdateSettings?: (newSettings: Partial<AppSettings>) => void;
  onGlobalReset?: () => void;
  onRestoreDefaults?: () => void;
  onExportPdf?: () => void;
  onExportBackupJson?: () => void;
  onImportBackupJson?: (file: File) => void;
  onOpenSettingsModal?: () => void;
  onNavigateToQuran?: () => void;
  onNavigateToNamaj?: () => void;
  userProfile?: UserProfile;
  onUpdateProfile?: (updated: UserProfile, preloadedCloudData?: CloudZikrState) => void | Promise<void>;
  onNavigateModule?: (module: NavModule) => void;
  onToggleThemeMode?: () => void;
  onToggleSound?: () => void;
  onToggleVibration?: () => void;
  onResetAllCounters?: () => void;
  onOpenStandaloneModal?: () => void;
  onCloudDataLoaded?: (data: CloudZikrState, targetEmailOrPhone?: string) => void;
  onTriggerCloudSync?: () => Promise<boolean>;
  isSyncingCloud?: boolean;
  lastCloudSyncTimestamp?: number;
  onOpenAdminPanel?: () => void;
  historySessions?: HistorySession[];
  lifetimeTotalCount?: number;
  dailyTotal?: number;
  completedGoals?: number;
  onOpenWelcomeScreen?: () => void;
  onOpenAssistant?: () => void;
  onActiveSubChange?: (sub: OtherSubSection) => void;
  autoOpenAuth?: boolean;
  onAutoOpenAuthHandled?: () => void;
  initialAuthMode?: AuthModalMode;
  onQuickIncrementZikr?: (id: string) => void;
}

const FALLBACK_GUEST_PROFILE: UserProfile = {
  name: 'Guest Account',
  emailOrPhone: '',
  photoUrl: '',
  isSignedIn: false,
};

export const OtherIslamicHubView: React.FC<OtherIslamicHubViewProps> = ({
  onAddDuaToCounters,
  activeCounters,
  soundEnabled,
  themeMode = 'night',
  selectedLanguage = 'bn',
  initialSubSection = 'hub',
  subSectionSyncKey = 0,
  initialAccountTab = 'profile',
  onSelectLanguage,
  settings,
  onUpdateSettings,
  onGlobalReset,
  onRestoreDefaults,
  onExportPdf,
  onExportBackupJson,
  onImportBackupJson,
  onOpenSettingsModal,
  onNavigateToQuran,
  onNavigateToNamaj,
  userProfile = FALLBACK_GUEST_PROFILE,
  onUpdateProfile,
  onNavigateModule,
  onToggleThemeMode,
  onToggleSound,
  onToggleVibration,
  onResetAllCounters,
  onOpenStandaloneModal,
  onCloudDataLoaded,
  onTriggerCloudSync,
  isSyncingCloud = false,
  lastCloudSyncTimestamp,
  onOpenAdminPanel,
  historySessions = [],
  lifetimeTotalCount = 0,
  dailyTotal = 0,
  completedGoals = 0,
  onOpenWelcomeScreen,
  onOpenAssistant,
  onActiveSubChange,
  autoOpenAuth,
  onAutoOpenAuthHandled,
  initialAuthMode = 'signin',
  onQuickIncrementZikr,
}) => {
  const isDay = themeMode === 'day';
  const {
    src: hubPhotoSrc,
    hasPhoto: hubPhotoHas,
    onError: handleHubPhotoError,
  } = useOfflineSafePhoto(userProfile?.photoUrl);
  const [activeSub, setActiveSub] = useState<OtherSubSection>(initialSubSection);
  const [accountTab, setAccountTab] = useState<'profile' | 'settings'>(initialAccountTab);
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');
  useBackLayer(Boolean(shareModalContent), () => setShareModalContent(null), 'other-hub-share');

  // Sync activeSub state with initialSubSection prop changes
  useEffect(() => {
    if (initialSubSection) {
      setActiveSub(initialSubSection);
    }
  }, [initialSubSection, subSectionSyncKey]);

  useEffect(() => {
    onActiveSubChange?.(activeSub);
  }, [activeSub, onActiveSubChange]);

  useEffect(() => {
    if (initialAccountTab) {
      setAccountTab(initialAccountTab);
    }
  }, [initialAccountTab, subSectionSyncKey]);

  // Auto-scroll to top whenever switching sub-module
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeSub]);

  const [savedStats, setSavedStats] = useState<SavedLibrarySummary>({
    totalItems: 0,
    activeTopicCount: 0,
    bookmarksCount: 0,
    highlightsCount: 0,
    notesAndVaultCount: 0,
  });

  useEffect(() => {
    const updateCounts = () => {
      setSavedStats(getSavedLibrarySummary());
    };
    updateCounts();
    window.addEventListener('zikrplus-saved-updated', updateCounts);
    window.addEventListener('storage', updateCounts);
    return () => {
      window.removeEventListener('zikrplus-saved-updated', updateCounts);
      window.removeEventListener('storage', updateCounts);
    };
  }, [activeSub]);

  const hubItems = [
    {
      id: 'dua' as OtherSubSection,
      title: NAV_TRANSLATIONS.dua[selectedLanguage],
      arabic: 'الأدعية المأثورة',
      desc: OTHER_HUB_UI.duaDesc[selectedLanguage],
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      color: 'from-rose-500/15 to-pink-500/10 border-rose-500/30',
      badge: OTHER_HUB_UI.badgeDua[selectedLanguage],
    },
    {
      id: 'hadith' as OtherSubSection,
      title:
        selectedLanguage === 'bn'
          ? 'হাদিস গ্রন্থাগার'
          : selectedLanguage === 'ar'
          ? 'مكتبة الحديث الشريف'
          : selectedLanguage === 'ur'
          ? 'مفصل احادیث لائبریری'
          : 'Hadith Library',
      arabic: 'كتب الحديث الشريف',
      desc:
        selectedLanguage === 'bn'
          ? 'সহীহ বুখারী (৭,৫৬৩), সহীহ মুসলিম (৭,৫৬৩), নাসাঈ, আবূ দাউদ, তিরমিযী, ইবনে মাজাহ, রিয়াদুস সালেহীনসহ ১৭টি পূর্ণাঙ্গ কিতাব ও ৫৩,০০০+ হাদিস'
          : 'Complete 17 canonical Hadith books (Bukhari, Muslim, Nasai, Abu Dawud, Tirmidhi, Ibn Majah, Riyad as-Salihin, Mishkat & more) with zero missed hadiths.',
      icon: <BookMarked className="w-6 h-6 text-emerald-500" />,
      color: 'from-emerald-600/25 via-teal-500/15 to-amber-500/10 border-emerald-500/45',
      badge: selectedLanguage === 'bn' ? '১৭ কিতাব · ৫৩,০০০+ হাদিস' : '17 Books · 53,000+ Hadiths',
    },
    {
      id: 'daily_sunnah' as OtherSubSection,
      title: NAV_TRANSLATIONS.daily_sunnah?.[selectedLanguage] || (selectedLanguage === 'bn' ? 'দৈনন্দিন সুন্নাহ' : 'Daily Sunnah'),
      arabic: 'السنن اليومية',
      desc:
        selectedLanguage === 'bn'
          ? 'ঘুম থেকে ওঠা, খাওয়া-দাওয়া, ওজু-পবিত্রতা, নামাজের ৫ ধাপ, সফর ও সামাজিক জীবনের ৩৮টি অধ্যায়ে ৩৪২টি হাদিসভিত্তিক দৈনন্দিন সুন্নাহ'
          : '38 daily life Sunnah categories and 342 authenticated Sunnahs from waking up, eating, purification, 5 prayer stages to social manners.',
      icon: <Sun className="w-6 h-6 text-amber-500" />,
      color: 'from-amber-500/20 via-emerald-500/15 to-teal-500/10 border-amber-500/40',
      badge: selectedLanguage === 'bn' ? '৩৮ অধ্যায় · ৩৪২ সুন্নাহ' : '38 Topics · 342 Sunnahs',
    },
    {
      id: 'nobi_24_hours' as OtherSubSection,
      title: NAV_TRANSLATIONS.nobi_24_hours?.[selectedLanguage] || (selectedLanguage === 'bn' ? 'নবীজির ২৪ ঘণ্টা' : "Prophet's 24 Hours"),
      arabic: '٢٤ ساعة في حياة النبي ﷺ',
      desc:
        selectedLanguage === 'bn'
          ? 'নবীজির ২৪ ঘণ্টা রুটিনের আলোকে সুন্নাহ গাইডলাইন, ১৪টি ধারাবাহিক সময় পর্ব, ১২টি জীবনঘনিষ্ঠ অধ্যায় ও মাসনুন দোয়া'
          : selectedLanguage === 'ar'
          ? 'دليل السنة النبوية المستند إلى روتين الـ ٢٤ ساعة، ١٤ مرحلة زمنية، ١٢ فصلاً والأدعية المأثورة'
          : selectedLanguage === 'ur'
          ? 'نبی کریم ﷺ کے ۲۴ گھنٹے کے معمول پر مبنی سنت گائیڈ لائن، ۱۴ اوقات، ۱۲ ابواب اور مسنون دعائیں'
          : selectedLanguage === 'hi'
          ? 'नबीजी ﷺ के २४ घंटे की दिनचर्या पर आधारित सुन्नत गाइडलाइन, १४ भाग, १२ अध्याय और मसनून दुआएं'
          : selectedLanguage === 'id'
          ? 'Panduan Sunnah berdasarkan rutinitas 24 jam Nabi ﷺ, 14 segmen waktu, 12 bab dan doa-doa masnun'
          : selectedLanguage === 'tr'
          ? 'Peygamberimizin ﷺ 24 saatlik rutinine dayalı Sünnet rehberi, 14 zaman dilimi, 12 bölüm ve dualar'
          : "Sunnah Guideline based on Prophet's 24 hours routine with 14 timeline slots, 12 book chapters and daily duas.",
      icon: <span className="text-2xl">⏰</span>,
      color: 'from-emerald-600/30 via-teal-600/20 to-amber-500/10 border-emerald-500/50',
      badge: selectedLanguage === 'bn' ? '১২ মাসের আমল ও ক্যালেন্ডার' : '12 Months Calendar',
    },
    {
      id: 'seerat_un_nabi' as OtherSubSection,
      title: NAV_TRANSLATIONS.seerat_un_nabi[selectedLanguage] || 'সিরাতুন নবী (সা.)',
      arabic: 'سيرة رسول الله ﷺ',
      desc: selectedLanguage === 'bn'
        ? 'রাসূলুল্লাহ ﷺ-এর জন্ম থেকে ওফাত পর্যন্ত ১ থেকে ৬৩ বছর বয়সের প্রতি বছরের পূর্ণাঙ্গ ধারাবাহিক ঘটনাপ্রবাহ, হৃদয়স্পর্শী ইতিহাস, সূচিপত্র ও মূল শিক্ষা'
        : 'Complete chronological year-by-year life journey of Prophet Muhammad ﷺ from Year 1 to 63 with Table of Contents and enduring lessons.',
      icon: <span className="text-2xl">🌱</span>,
      color: 'from-emerald-600/25 via-teal-500/15 to-amber-500/10 border-emerald-500/40',
      badge: selectedLanguage === 'bn' ? '১–৬৩ বছর সূচিপত্র' : 'Ages 1-63 TOC',
    },
    {
      id: 'hayatus_sahaba' as OtherSubSection,
      title: NAV_TRANSLATIONS.hayatus_sahaba[selectedLanguage] || (selectedLanguage === 'bn' ? 'হায়াতুস সাহাবা' : 'Hayatus Sahaba'),
      arabic: 'حياة الصحابة رضي الله عنهم',
      desc: selectedLanguage === 'bn' ? 'মর্যাদা ও জনপ্রিয়তার ক্রমানুসারে ২৬৬+ জন সাহাবির ইসলাম গ্রহণ, হৃদয়স্পর্শী ইতিহাস, আত্মত্যাগ ও সহিহ হাদিসের দলিল' : 'Ranked biographical accounts of 266+ prominent Sahaba, their sacrifices, emotional stories and authentic hadith citations.',
      icon: <span className="text-2xl">📜</span>,
      color: 'from-emerald-500/20 via-amber-500/15 to-teal-500/10 border-emerald-500/40',
      badge: selectedLanguage === 'bn' ? '২৬৬+ সাহাবি' : '266+ Sahaba',
    },
    {
      id: 'prophets_25' as OtherSubSection,
      title:
        selectedLanguage === 'bn'
          ? 'নবী ও রাসূল'
          : selectedLanguage === 'ar'
          ? 'الأنبياء والرسل'
          : 'Prophets & Messengers',
      arabic: 'الأنبياء والرسل',
      desc:
        selectedLanguage === 'bn'
          ? 'হযরত আদম (আ.) থেকে শেষনবী মুহাম্মাদ (ﷺ) পর্যন্ত ২৫ জন নবী ও রাসূলের বিস্তারিত জীবনী এবং বংশলতিকা ট্রি চার্ট'
          : 'Comprehensive biographies of the 25 Prophets & Messengers in the Quran along with an interactive Prophets Family Tree.',
      icon: <span className="text-2xl">📜</span>,
      color: 'from-emerald-600/25 via-amber-500/15 to-teal-500/10 border-emerald-500/40',
      badge: selectedLanguage === 'bn' ? 'জীবনী ও বংশলতিকা' : 'Biographies & Tree',
    },
    {
      id: 'history_timeline' as OtherSubSection,
      title: NAV_TRANSLATIONS.history_timeline[selectedLanguage] || 'ইতিহাসের পাতা',
      arabic: 'خريطة التاريخ الإسلامي',
      desc: selectedLanguage === 'bn' ? '৫৭০ খ্রি. থেকে ২০২৬ খ্রি. পর্যন্ত সকল ঐতিহাসিক ঘটনা, অবস্থান ও ইন্টারঅ্যাক্টিভ মানচিত্র' : 'Interactive history map & events from 570 AD to 2026 AD.',
      icon: <Compass className="w-6 h-6 text-amber-400" />,
      color: 'from-amber-500/15 to-emerald-500/10 border-amber-500/30',
      badge: selectedLanguage === 'bn' ? 'ইন্টারেক্টিভ ম্যাপ' : 'History Map',
    },
    {
      id: 'islamic_history_wars' as OtherSubSection,
      title: selectedLanguage === 'bn' ? 'ইসলামের ইতিহাসের যুদ্ধ' : 'Islamic History Wars',
      arabic: 'حروب التاريخ الإسلامي',
      desc: selectedLanguage === 'bn' ? 'বইয়ের সূচিপত্র অনুযায়ী নববি যুগ, খিলাফতে রাশিদা, উমাইয়া, আব্বাসি ও আন্দালুসের ঐতিহাসিক যুদ্ধসমূহ' : 'Comprehensive battles from the Prophet\'s era to modern times categorized by era.',
      icon: <span className="text-2xl">⚔️</span>,
      color: 'from-amber-500/20 via-rose-500/15 to-emerald-500/10 border-amber-500/40',
      badge: selectedLanguage === 'bn' ? 'বইয়ের সূচিপত্র' : 'Battles',
    },

    {
      id: 'arober_gotro' as OtherSubSection,
      title: selectedLanguage === 'bn' ? 'আরবের গোত্র ও ব্যক্তিত্ব' : 'Arab Tribes & Personalities',
      arabic: 'قبائل وشخصيات العرب',
      desc: selectedLanguage === 'bn'
        ? 'মক্কা, মদিনা ও সমগ্র আরবের ৪০টি ঐতিহাসিক গোত্রের বংশপরিচয়, পবিত্র কাবার দায়িত্ব বণ্টন, বংশধারা ও বিশিষ্ট ব্যক্তিবর্গের পূর্ণাঙ্গ সংকলন'
        : 'Complete study of Arabian tribes, Makkah & Madinah clans, official duties, genealogy trees, and all 40 clans with Sahaba & citations.',
      icon: <span className="text-2xl">🛡️</span>,
      color: 'from-amber-600/25 via-emerald-600/20 to-teal-500/10 border-amber-500/40',
      badge: selectedLanguage === 'bn' ? 'বিষয়ভিত্তিক সূচিপত্র' : 'Topic-Wise Index',
    },
    {
      id: 'allah_names' as OtherSubSection,
      title: NAV_TRANSLATIONS.allah_names[selectedLanguage],
      arabic: 'أسماء الله الحسنى',
      desc: OTHER_HUB_UI.allahNamesDesc[selectedLanguage],
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      color: 'from-amber-500/15 to-orange-500/10 border-amber-500/30',
      badge: OTHER_HUB_UI.badgeAllahNames[selectedLanguage],
    },
    {
      id: 'tablig' as OtherSubSection,
      title: NAV_TRANSLATIONS.tablig[selectedLanguage],
      arabic: 'الدعوة والتبليغ',
      desc: OTHER_HUB_UI.tabligDesc[selectedLanguage],
      icon: <Users className="w-6 h-6 text-emerald-500" />,
      color: 'from-emerald-500/15 to-teal-500/10 border-emerald-500/30',
      badge: OTHER_HUB_UI.badgeTablig[selectedLanguage],
    },
    {
      id: 'hajj_checklist' as OtherSubSection,
      title: NAV_TRANSLATIONS.hajj_checklist[selectedLanguage],
      arabic: 'دليل الحج والعمرة',
      desc: selectedLanguage === 'bn' ? '৩ডি লাইভ অ্যানিমেটেড তাওয়াফ/সাঈ সিমুলেশন, প্রস্তুতকারী চেকলিস্ট, ৫ দিনের হজ ম্যাপ ও মিকাত গাইড' : '3D live animated Tawaf/Sa\'i simulation, preparation checklist, 5 days route map & Miqat guide.',
      icon: <span className="text-2xl">🕋</span>,
      color: 'from-teal-500/15 to-amber-500/10 border-teal-500/30',
      badge: selectedLanguage === 'bn' ? 'কমপ্লিট গাইড' : 'Full Guide',
    },
    ...(onNavigateToNamaj
      ? [
          {
            id: 'namaj' as any,
            title: selectedLanguage === 'bn' ? 'নামাজ শিক্ষা ও পূর্ণাঙ্গ গাইড' : 'Namaz Guide & Rules',
            arabic: 'تعليم الصلاة والأحكام',
            desc: selectedLanguage === 'bn'
              ? '৫ ওয়াক্ত ফরজ ও নফল নামাজের নিয়ম, ১০টি ধারাবাহিক ধাপ, সকল বৈঠকের দোয়া ও কাজা ক্যালকুলেটর'
              : 'Complete prayer rules, 5 daily fard/nafl rakats, step-by-step procedure and qaza counter.',
            icon: <span className="text-2xl">🕌</span>,
            color: 'from-emerald-700/30 via-teal-600/20 to-emerald-500/10 border-emerald-500/50',
            badge: selectedLanguage === 'bn' ? 'নামাজ শিক্ষা' : 'Prayer Guide',
            action: onNavigateToNamaj,
          },
        ]
      : []),
    {
      id: 'saved' as OtherSubSection,
      title: selectedLanguage === 'bn' ? 'সংরক্ষিত লাইব্রেরি' : selectedLanguage === 'ar' ? 'المحفوظات' : 'Saved',
      arabic: 'المحفوظات',
      desc: selectedLanguage === 'bn'
        ? 'আপনার সংরক্ষিত বুকমার্ক, হাইলাইট এবং নোটসমূহ'
        : selectedLanguage === 'ar'
        ? 'الإشارات المرجعية والتمييزات والملاحظات المحفوظة'
        : 'Your bookmarks, highlights, and notes',
      icon: <Bookmark className="w-6 h-6 text-[#006A4E] dark:text-emerald-300" />,
      color: 'from-emerald-600/20 to-teal-500/10 border-emerald-500/30',
      badge: selectedLanguage === 'bn' ? 'বুকমার্ক ও নোটস' : selectedLanguage === 'ar' ? 'المحفوظات والملاحظات' : 'Bookmarks & Notes',
    },
    {
      id: 'my_account' as OtherSubSection,
      title: selectedLanguage === 'bn' ? 'আমার অ্যাকাউন্ট' : selectedLanguage === 'ar' ? 'حسابي' : 'My Account',
      arabic: 'حسابي والإعدادات',
      desc: selectedLanguage === 'bn'
        ? 'প্রোফাইল, ক্লাউড সিঙ্ক ও সকল অ্যাপ সেটিংস'
        : selectedLanguage === 'ar'
        ? 'الملف الشخصي والمزامنة وإعدادات التطبيق'
        : 'Profile, Cloud Sync & App Settings',
      icon: hubPhotoHas ? (
        <img
          src={hubPhotoSrc}
          alt={userProfile.name || (selectedLanguage === 'bn' ? 'আমার অ্যাকাউন্ট' : 'My Account')}
          className="w-full h-full object-cover rounded-2xl"
          onError={handleHubPhotoError}
        />
      ) : (
        <User className="w-6 h-6 text-[#006A4E] dark:text-emerald-300" />
      ),
      color: 'from-emerald-600/20 to-teal-500/10 border-emerald-500/30',
      badge: selectedLanguage === 'bn' ? 'প্রোফাইল ও সেটিংস' : selectedLanguage === 'ar' ? 'الحساب والإعدادات' : 'Profile & Settings',
      action: () => {
        setAccountTab('profile');
        handleSelectSub('my_account');
      },
    },
  ];

  const [, startSubTransition] = React.useTransition();

  const handleSelectSub = (sub: OtherSubSection, skipPushState = false) => {
    if (sub === activeSub) return;
    if (soundEnabled) soundHaptics.playTap();
    if (!skipPushState) {
      pushAppHistoryState({ appModule: 'other', appSub: sub });
    }
    startSubTransition(() => {
      setActiveSub(sub);
    });
  };

  const handleBackStep = () => {
    if (soundEnabled) soundHaptics.playTap();
    stepBackOr(() => {
      startSubTransition(() => {
        setActiveSub('hub');
      });
    });
  };

  useEffect(() => {
    const handleSubPopState = (event: PopStateEvent) => {
      const state = event.state;
      if (state && state.appModule === 'other') {
        const targetSub = state.appSub || 'hub';
        startSubTransition(() => {
          setActiveSub(targetSub);
        });
      } else if (state && state.appModule) {
        // Main App.tsx handles top-level module switching
      } else {
        startSubTransition(() => {
          setActiveSub('hub');
        });
      }
    };

    window.addEventListener('popstate', handleSubPopState);
    return () => {
      window.removeEventListener('popstate', handleSubPopState);
    };
  }, []);

  return (
    <div className="space-y-5 animate-in fade-in duration-200 pb-6">
      {activeSub === 'hub' && (
        <div className="space-y-5">
          {/* Simple Flat Header */}
          <div
            className={`pb-3.5 border-b ${
              isDay ? 'border-[var(--app-border,#cbe6d8)]' : 'border-[var(--app-dark-border,#184850)]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className={`flex items-center gap-2 text-xs font-bold mb-1 ${isDay ? 'text-[var(--app-primary,#006A4E)]' : 'text-[var(--app-primary-light,#6ee7b7)]'}`}>
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    {selectedLanguage === 'bn'
                      ? 'ইসলামিক জ্ঞান ও আমলের পূর্ণাঙ্গ সমাহার'
                      : selectedLanguage === 'ar'
                      ? 'المكتبة والمعرفة الإسلامية'
                      : selectedLanguage === 'ur'
                      ? 'اسلامی کتب خانہ اور علم کا خزانہ'
                      : 'Comprehensive Islamic Suite'}
                  </span>
                </div>
                <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDay ? 'text-[var(--app-primary,#006A4E)]' : 'text-white'}`}>
                  {OTHER_HUB_UI.bannerTitle[selectedLanguage] || OTHER_HUB_UI.bannerTitle.en}
                </h2>
                <p className={`text-xs sm:text-sm mt-1 max-w-xl ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                  {OTHER_HUB_UI.bannerSub[selectedLanguage] || OTHER_HUB_UI.bannerSub.en}
                </p>
              </div>
              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => {
                  const isBn = selectedLanguage === 'bn';
                  const lines = hubItems.map((it, idx) => `${idx + 1}. ${it.title} (${it.arabic})\n   ${it.desc}`);
                  setShareModalFocus('share');
                  setShareModalContent({
                    id: 'other-islamic-hub-index',
                    badge: OTHER_HUB_UI.bannerTitle[selectedLanguage] || 'Islamic Knowledge Hub',
                    title: OTHER_HUB_UI.bannerTitle[selectedLanguage] || 'Islamic Library & Knowledge Hub',
                    subtitle: OTHER_HUB_UI.bannerSub[selectedLanguage] || OTHER_HUB_UI.bannerSub.en,
                    arabic: 'المكتبة والمعرفة الإسلامية',
                    body: isBn
                      ? `মোট ${toBnDigits(hubItems.length)}টি প্রামাণিক ইসলামী জ্ঞান ও আমল বিভাগের সম্পূর্ণ সূচিপত্র।`
                      : `Complete index of ${hubItems.length} Islamic knowledge & worship modules.`,
                    fullDocumentText: lines.join('\n\n'),
                    reference: isBn ? 'যিকর+ ইসলামী জ্ঞানকোষ' : 'Zikr+ Islamic Encyclopedia',
                    fileNamePrefix: 'ZikrPlus-Knowledge-Hub-Index',
                  });
                }}
                onDownload={() => {
                  const isBn = selectedLanguage === 'bn';
                  const lines = hubItems.map((it, idx) => `${idx + 1}. ${it.title} (${it.arabic})\n   ${it.desc}`);
                  setShareModalFocus('download');
                  setShareModalContent({
                    id: 'other-islamic-hub-index',
                    badge: OTHER_HUB_UI.bannerTitle[selectedLanguage] || 'Islamic Knowledge Hub',
                    title: OTHER_HUB_UI.bannerTitle[selectedLanguage] || 'Islamic Library & Knowledge Hub',
                    subtitle: OTHER_HUB_UI.bannerSub[selectedLanguage] || OTHER_HUB_UI.bannerSub.en,
                    arabic: 'المكتبة والمعرفة الإسلامية',
                    body: isBn
                      ? `মোট ${toBnDigits(hubItems.length)}টি প্রামাণিক ইসলামী জ্ঞান ও আমল বিভাগের সম্পূর্ণ সূচিপত্র।`
                      : `Complete index of ${hubItems.length} Islamic knowledge & worship modules.`,
                    fullDocumentText: lines.join('\n\n'),
                    reference: isBn ? 'যিকর+ ইসলামী জ্ঞানকোষ' : 'Zikr+ Islamic Encyclopedia',
                    fileNamePrefix: 'ZikrPlus-Knowledge-Hub-Index',
                  });
                }}
              />
            </div>
          </div>

          {/* Feature Cards Grid matching user uploaded reference image */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {hubItems.map((item) => {
              const actionText =
                item.id === 'nobi_24_hours'
                  ? selectedLanguage === 'bn'
                    ? 'রুটিন দেখুন >'
                    : selectedLanguage === 'ar'
                    ? 'عرض الجدول >'
                    : selectedLanguage === 'ur'
                    ? 'معمول دیکھیں >'
                    : selectedLanguage === 'hi'
                    ? 'दिनचर्या देखें >'
                    : selectedLanguage === 'id'
                    ? 'Lihat Jadwal >'
                    : selectedLanguage === 'tr'
                    ? 'Çizelgeyi Gör >'
                    : 'View Routine >'
                  : item.id === 'daily_sunnah' || item.id === 'seerat_un_nabi' || item.id === 'hayatus_sahaba' || item.id === 'dua' || item.id === 'hadith' || item.id === 'tablig' || item.id === 'prophets_25'
                  ? selectedLanguage === 'bn' ? 'পড়ুন >' : 'Read >'
                  : item.id === 'home_widgets'
                  ? selectedLanguage === 'bn' ? 'উইজেট দেখুন >' : 'Open Studio >'
                  : item.id === 'saved' || item.id === 'my_account'
                  ? selectedLanguage === 'bn' ? 'খুলুন >' : 'Open >'
                  : item.id === 'namaj'
                  ? selectedLanguage === 'bn' ? 'সময় দেখুন >' : 'View >'
                  : selectedLanguage === 'bn' ? 'দেখুন >' : 'View >';

              const subText =
                item.id === 'my_account'
                  ? userProfile?.isSignedIn && userProfile?.name
                    ? userProfile.name
                    : selectedLanguage === 'bn'
                    ? 'প্রোফাইল ও সেটিংস'
                    : 'Profile & Settings'
                  : item.id === 'saved'
                  ? savedStats.totalItems > 0
                    ? selectedLanguage === 'bn'
                      ? `${toBnDigits(savedStats.totalItems)} সংরক্ষিত · ${toBnDigits(savedStats.activeTopicCount)} টপিক`
                      : `${savedStats.totalItems} Saved · ${savedStats.activeTopicCount} Topics`
                    : selectedLanguage === 'bn'
                    ? 'টপিক অনুযায়ী যেকোনো কিছু সেভ'
                    : 'Notes, Links, Quotes & Topics'
                  : item.id === 'nobi_24_hours'
                  ? selectedLanguage === 'bn'
                    ? 'সুন্নাহ গাইডলাইন'
                    : selectedLanguage === 'ar'
                    ? 'منهج السنة النبوية'
                    : selectedLanguage === 'ur'
                    ? 'سنت گائیڈ لائن'
                    : selectedLanguage === 'hi'
                    ? 'सुन्नत गाइडलाइन'
                    : selectedLanguage === 'id'
                    ? 'Panduan Sunnah'
                    : selectedLanguage === 'tr'
                    ? 'Sünnet Rehberi'
                    : 'Sunnah Guideline'
                  : item.id === 'daily_sunnah'
                  ? selectedLanguage === 'bn'
                    ? '৩৮ অধ্যায় · ৩৪২ সুন্নাহ'
                    : selectedLanguage === 'ar'
                    ? '٣٨ باباً · ٣٤٢ سنة'
                    : '38 Topics · 342 Sunnahs'
                  : item.id === 'seerat_un_nabi'
                  ? selectedLanguage === 'bn' ? '১ থেকে ৬৩ বছর' : 'Ages 1 to 63'
                  : item.id === 'hayatus_sahaba'
                  ? selectedLanguage === 'bn' ? 'সাহাবি জীবনী' : 'Sahaba Stories'
                  : item.id === 'arober_gotro'
                  ? selectedLanguage === 'bn' ? 'আরবের গোত্র' : 'Arab Clans'
                  : item.id === 'islamic_history_wars'
                  ? selectedLanguage === 'bn' ? 'ঐতিহাসিক যুদ্ধ' : 'Battles'
                  : item.id === 'history_timeline'
                  ? selectedLanguage === 'bn' ? 'ইতিহাসের মানচিত্র' : 'History Map'
                  : item.id === 'arabian_map'
                  ? selectedLanguage === 'bn' ? 'সচিত্র মানচিত্র' : 'Pictorial Map'
                  : item.id === 'dua'
                  ? selectedLanguage === 'bn' ? 'সহিহ দোয়াসমূহ' : 'Authentic Duas'
                  : item.id === 'hadith'
                  ? selectedLanguage === 'bn' ? '১৭ পূর্ণাঙ্গ কিতাব' : '17 Complete Books'
                  : item.id === 'namaj'
                  ? selectedLanguage === 'bn' ? 'নামাজের সময়' : 'Prayer Rules'
                  : item.id === 'hajj_checklist'
                  ? selectedLanguage === 'bn' ? 'হজ ও ওমরাহ' : 'Hajj & Umrah'
                  : item.id === 'prophets_25'
                  ? selectedLanguage === 'bn' ? 'জীবনী ও বংশলতিকা' : 'Biographies & Tree'
                  : item.id === 'home_widgets'
                  ? selectedLanguage === 'bn' ? 'হোম স্ক্রিন ও স্লিম বার' : '4 Slim Live Widgets'
                  : item.id === 'tablig'
                  ? selectedLanguage === 'bn' ? 'দাওয়াত ও আমল' : 'Dawah & Amal'
                  : selectedLanguage === 'bn' ? '৯৯টি নাম ও জিকির' : '99 Names';

              return (
                <div
                  key={item.id}
                  onPointerEnter={() => prefetchView(item.id === 'my_account' ? 'profile_modal' : item.id)}
                  onTouchStart={() => prefetchView(item.id === 'my_account' ? 'profile_modal' : item.id)}
                  onClick={() => {
                    if ((item as any).action) {
                      (item as any).action();
                    } else {
                      handleSelectSub(item.id);
                    }
                  }}
                  className={`p-3 sm:p-3.5 rounded-2xl border shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col items-center justify-between text-center min-h-[9.6875rem] cursor-pointer group ${
                    isDay
                      ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] hover:border-[var(--app-primary,#006A4E)]'
                      : 'bg-[var(--app-dark-surface,#062024)] border-[var(--app-dark-border,#184850)] hover:border-[var(--app-primary-light,#6ee7b7)]/50'
                  }`}
                >
                  {/* Centered Top Icon */}
                  <div
                    className={`w-12 h-12 rounded-2xl overflow-hidden flex items-center justify-center text-2xl mb-1.5 transition-transform group-hover:scale-105 shadow-2xs ${
                      isDay
                        ? 'bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)]'
                        : 'bg-[var(--app-dark-surface-soft,#0c3138)] text-[var(--app-primary-light,#6ee7b7)]'
                    }`}
                  >
                    {item.icon}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-0.5 my-auto w-full">
                    <h3
                      className={`text-sm sm:text-base font-black transition-colors ${
                        item.id === 'prophets_25' ? 'line-clamp-2 leading-snug' : 'line-clamp-1'
                      } ${
                        isDay
                          ? 'text-slate-900 group-hover:text-[var(--app-primary,#006A4E)]'
                          : 'text-white group-hover:text-[var(--app-primary-light,#6ee7b7)]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[0.6875rem] font-medium line-clamp-1 text-slate-400">
                      {subText}
                    </p>
                  </div>

                  {/* Bottom Action Pill Button */}
                  <div
                    className={`mt-2.5 px-4 py-1.5 rounded-full border text-xs font-bold flex items-center justify-center gap-1 shadow-2xs transition-all ${
                      isDay
                        ? 'border-[var(--app-border,#cbe6d8)] bg-[var(--app-surface,#fafdfb)] group-hover:bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)]'
                        : 'border-[var(--app-dark-border,#184850)] bg-[var(--app-dark-canvas,#03171b)] group-hover:bg-[var(--app-dark-surface-soft,#0c3138)] text-[var(--app-primary-light,#6ee7b7)]'
                    }`}
                  >
                    <span>{actionText}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <React.Suspense fallback={<SubViewFallback isDay={isDay} selectedLanguage={selectedLanguage} />}>
        {/* Sub-view: Smart App Widgets Studio */}
        {activeSub === 'home_widgets' && (
          <AppWidgetsView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            dailyTotal={dailyTotal}
            zikrs={activeCounters}
            onQuickIncrementZikr={onQuickIncrementZikr}
            onNavigateModule={onNavigateModule}
            onNavigateSubSection={(sub) => handleSelectSub(sub)}
            onBack={handleBackStep}
            onOpenInstallModal={onOpenStandaloneModal}
          />
        )}

        {/* Sub-view: Daily Sunnah (38 Categories, 342 Sunnahs) */}
        {activeSub === 'daily_sunnah' && (
          <DailySunnahView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onBackToHub={handleBackStep}
          />
        )}

        {/* Sub-view: Nobi Karim (SA) 24 Hours Sunnah Guideline */}
        {activeSub === 'nobi_24_hours' && (
          <Nobi24HoursView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onBackToHub={handleBackStep}
          />
        )}

        {/* Sub-view: Seerat-un-Nabi (PBUH) */}
        {activeSub === 'seerat_un_nabi' && (
          <SeeratUnNabiView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onBackToHub={handleBackStep}
          />
        )}

        {/* Sub-view: Hayatus Sahaba */}
        {activeSub === 'hayatus_sahaba' && (
          <HayatusSahabaView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onBackToHub={handleBackStep}
          />
        )}

        {/* Sub-view: Islamic History Wars */}
        {activeSub === 'islamic_history_wars' && (
          <IslamicHistoryWarsView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            onBackToHub={handleBackStep}
          />
        )}



        {/* Sub-view: Arabian Illustrated Pictorial Map */}
        {activeSub === 'arabian_map' && (
          <ArabianIllustratedMapView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
          />
        )}

        {/* Sub-view: Araber Gotro O Byaktitto */}
        {activeSub === 'arober_gotro' && (
          <AraberGotroByaktittoView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onBack={handleBackStep}
          />
        )}

        {/* Sub-view: History Timeline & Interactive Map */}
        {activeSub === 'history_timeline' && (
          <HistoryTimelineView
            soundEnabled={soundEnabled}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
          />
        )}

        {/* Sub-view: Dua */}
        {activeSub === 'dua' && (
          <DuaView
            onAddDuaToCounters={onAddDuaToCounters}
            activeCounters={activeCounters}
            soundEnabled={soundEnabled}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            voiceGender={settings?.voiceGender || 'male'}
          />
        )}

        {/* Sub-view: Hadith */}
        {activeSub === 'hadith' && (
          <HadithView
            soundEnabled={soundEnabled}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
          />
        )}

        {/* Sub-view: Kitab */}
        {activeSub === 'kitab' && (
          <KitabView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
          />
        )}

        {/* Sub-view: Tablig */}
        {activeSub === 'tablig' && (
          <DailyTabligView
            soundEnabled={soundEnabled}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
          />
        )}

        {/* Sub-view: 25 Prophets in the Quran */}
        {activeSub === 'prophets_25' && (
          <Prophets25View
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onBackToHub={handleBackStep}
          />
        )}

        {/* Sub-view: Allah Names */}
        {activeSub === 'allah_names' && (
          <AllahNamesView
            soundEnabled={soundEnabled}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            voiceGender={settings?.voiceGender || 'male'}
          />
        )}

        {/* Sub-view: Saved (Bookmarks, Highlights & Notes) */}
        {activeSub === 'saved' && (
          <SavedView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
            onNavigateToQuran={onNavigateToQuran}
            onBackToHub={handleBackStep}
          />
        )}

        {/* Sub-view: My Account (Embedded Profile & App Settings) */}
        {activeSub === 'my_account' && (
          <ProfileModal
            embedded={true}
            isOpen={true}
            onClose={handleBackStep}
            onBackToHub={handleBackStep}
            onOpenSaved={() => handleSelectSub('saved')}
            onOpenWidgets={() => {
              setAccountTab('settings');
              handleSelectSub('home_widgets');
            }}
            userProfile={userProfile}
            onUpdateProfile={onUpdateProfile || (() => {})}
            onNavigateModule={onNavigateModule || (() => {})}
            themeMode={themeMode}
            onToggleThemeMode={onToggleThemeMode}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={onSelectLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            vibrationEnabled={settings?.vibrationEnabled ?? true}
            onToggleVibration={onToggleVibration}
            onExportPdf={onExportPdf}
            onOpenStandaloneModal={onOpenStandaloneModal}
            onResetAllCounters={onResetAllCounters || onGlobalReset}
            initialTab={accountTab}
            onCloudDataLoaded={onCloudDataLoaded}
            onTriggerCloudSync={onTriggerCloudSync}
            isSyncingCloud={isSyncingCloud}
            lastCloudSyncTimestamp={lastCloudSyncTimestamp}
            onOpenAdminPanel={onOpenAdminPanel}
            zikrs={activeCounters}
            historySessions={historySessions}
            lifetimeTotalCount={lifetimeTotalCount}
            dailyTotal={dailyTotal}
            completedGoals={completedGoals}
            voiceGender={settings?.voiceGender || 'male'}
            onUpdateVoiceGender={(gender) => onUpdateSettings?.({ voiceGender: gender })}
            onOpenWelcomeScreen={onOpenWelcomeScreen}
            appSettings={settings}
            autoOpenAuth={autoOpenAuth}
            onAutoOpenAuthHandled={onAutoOpenAuthHandled}
            initialAuthMode={initialAuthMode}
            onUpdateSettings={onUpdateSettings}
            onRestoreDefaults={onRestoreDefaults}
            onExportBackupJson={onExportBackupJson}
            onImportBackupJson={onImportBackupJson}
          />
        )}

        {/* Sub-view: Hajj & Umrah Checklist */}
        {activeSub === 'hajj_checklist' && (
          <HajjUmrahView
            soundEnabled={soundEnabled}
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            voiceGender={settings?.voiceGender || 'male'}
            initialTab={getCurrentAppRoute().hajjTab || 'home_journey_hub'}
          />
        )}
      </React.Suspense>

      <ContentShareModal
        content={shareModalContent}
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareModalFocus}
      />
    </div>
  );
};
