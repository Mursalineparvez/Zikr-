import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  X,
  ChevronLeft,
  User,
  Camera,
  Mail,
  Phone,
  Bookmark,
  BookOpen,
  Clock,
  MessageSquare,
  LogOut,
  Send,
  ExternalLink,
  Edit2,
  Check,
  MapPin,
  Smartphone,
  Info,
  ShieldCheck,
  Upload,
  Sparkles,
  Download,
  Settings,
  Sun,
  Moon,
  Globe,
  Volume2,
  VolumeX,
  FileText,
  Code,
  RotateCcw,
  SlidersHorizontal,
  ChevronRight,
  Cloud,
  RefreshCw,
  KeyRound,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Lock,
  Copy,
  Eye,
  EyeOff,
  Palette,
  Play,
  Square,
  BarChart3,
  FileSpreadsheet,
  Image as ImageIcon,
  LayoutGrid,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile, ThemeMode, ZikrLanguage, NavModule, ZikrItem, HistorySession, AppSettings, AppTheme } from '../types';
import { APP_LIGHT_THEMES } from '../utils/appThemes';
import { soundHaptics, playArabicVoice, stopAllVoicePlayback, VoiceGender } from '../utils/audioHaptics';
import { findSavedAccount, getAllSavedAccounts, saveAccountToRegistry, updateAccountPassword, normalizeIdentifier, SavedAccountRecord } from '../utils/accountRegistry';
import { SUPPORTED_LANGUAGES } from '../utils/constants';
import { SETTINGS_UI } from '../utils/appTranslations';
import { getDetectedDeviceInfo } from '../utils/deviceInfo';
import { HistoryChartsDashboard } from './HistoryChartsDashboard';
import { AppVersionChronicle } from './AppVersionChronicle';
import {
  HistoryPeriodRange,
  compileAggregatedReport,
  generateComprehensiveHistoryPdfReport,
} from '../utils/exportPdf';
import { getAllAamalLogs, exportAamalHistoryToCsv } from '../utils/aamalTrackerData';
import { sanitizeClonedDocForHtml2Canvas } from '../utils/html2canvasSanitizer';

import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOfflineSafePhoto } from '../utils/profilePhotoCache';
import { InstallAppModal } from './InstallAppModal';
import { useBackLayer, replaceAppRouteUrl } from '../utils/backNavigation';
import { getCurrentAppRoute, buildAccountPath, AuthModalMode } from '../utils/appRouter';
import {
  loadUserDataFromCloud,
  signInWithGoogleAuth,
  CloudZikrState,
  getDeviceId,
} from '../services/firebase';
import {
  signupWithEmailSession,
  loginWithEmailSession,
  loginWithGoogleTokenSession,
  sendServerEmailOtp,
  verifyServerEmailOtp,
  logoutServerSession,
  fetchActiveDeviceSessions,
  revokeDeviceSession,
  saveServerProfile,
  ServerSessionInfo,
} from '../services/authClient';
import { mergeSavedHighlights } from '../utils/savedItems';

const COUNTRY_CODES = [
  { code: '+880', flag: '🇧🇩', name: 'Bangladesh' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+1', flag: '🇺🇸', name: 'USA / Canada' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
  { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
  { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
  { code: '+90', flag: '🇹🇷', name: 'Turkey' },
];

const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (updated: UserProfile, preloadedCloudData?: CloudZikrState) => void | Promise<void>;
  onNavigateModule: (module: NavModule) => void;
  themeMode: ThemeMode;
  onToggleThemeMode?: () => void;
  selectedLanguage: ZikrLanguage;
  onSelectLanguage?: (lang: ZikrLanguage) => void;
  soundEnabled: boolean;
  onToggleSound?: () => void;
  vibrationEnabled?: boolean;
  onToggleVibration?: () => void;
  onExportPdf?: () => void;
  onOpenStandaloneModal?: () => void;
  onResetAllCounters?: () => void;
  initialTab?: 'profile' | 'settings';
  onCloudDataLoaded?: (data: CloudZikrState, targetEmailOrPhone?: string) => void;
  onTriggerCloudSync?: () => Promise<boolean>;
  isSyncingCloud?: boolean;
  lastCloudSyncTimestamp?: number;
  onOpenAdminPanel?: () => void;
  zikrs?: ZikrItem[];
  historySessions?: HistorySession[];
  lifetimeTotalCount?: number;
  dailyTotal?: number;
  completedGoals?: number;
  voiceGender?: VoiceGender;
  onUpdateVoiceGender?: (gender: VoiceGender) => void;
  onOpenWelcomeScreen?: () => void;
  appSettings?: AppSettings;
  onUpdateSettings?: (newSettings: Partial<AppSettings>) => void;
  onRestoreDefaults?: () => void;
  onExportBackupJson?: () => void;
  onImportBackupJson?: (file: File) => void;
  embedded?: boolean;
  onBackToHub?: () => void;
  onOpenSaved?: () => void;
  onOpenWidgets?: () => void;
  autoOpenAuth?: boolean;
  onAutoOpenAuthHandled?: () => void;
  initialAuthMode?: AuthModalMode;
}

const DEFAULT_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onUpdateProfile,
  onNavigateModule,
  themeMode,
  onToggleThemeMode,
  selectedLanguage,
  onSelectLanguage,
  soundEnabled,
  onToggleSound,
  vibrationEnabled = true,
  onToggleVibration,
  onExportPdf,
  onOpenStandaloneModal,
  onResetAllCounters,
  initialTab = 'profile',
  onCloudDataLoaded,
  onTriggerCloudSync,
  isSyncingCloud = false,
  lastCloudSyncTimestamp,
  onOpenAdminPanel,
  zikrs = [],
  historySessions = [],
  lifetimeTotalCount = 0,
  dailyTotal = 0,
  completedGoals = 0,
  voiceGender = 'male',
  onUpdateVoiceGender,
  onOpenWelcomeScreen,
  appSettings,
  onUpdateSettings,
  onRestoreDefaults,
  onExportBackupJson,
  onImportBackupJson,
  embedded = false,
  onBackToHub,
  onOpenSaved,
  onOpenWidgets,
  autoOpenAuth = false,
  onAutoOpenAuthHandled,
  initialAuthMode = 'signin',
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const isAr = selectedLanguage === 'ar';
  const toBnDigits = (v: number | string) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
  const toArDigits = (v: number | string) => String(v).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  const formatNum = (n: number) => {
    const s = n.toLocaleString('en-US');
    return isBn ? toBnDigits(s) : isAr ? toArDigits(s) : s;
  };
  const t = (bn: string, ar: string, en: string) => (isBn ? bn : isAr ? ar : en);
  const {
    src: offlineSafePhotoSrc,
    hasPhoto: hasOfflineSafePhoto,
    onError: handleOfflinePhotoError,
  } = useOfflineSafePhoto(userProfile?.photoUrl);

  const [activeTab, setActiveTab] = useState<'profile' | 'settings'>(initialTab || 'profile');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isPlayingSample, setIsPlayingSample] = useState(false);

  const playVoiceSampleForGender = (gender: VoiceGender) => {
    setIsPlayingSample(true);
    playArabicVoice(
      'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ',
      gender,
      () => {
        setIsPlayingSample(false);
      }
    );
  };

  const handlePlayVoiceSample = () => {
    if (isPlayingSample) {
      stopAllVoicePlayback();
      setIsPlayingSample(false);
      return;
    }
    playVoiceSampleForGender(voiceGender || 'male');
  };

  const handleDefaultExportBackup = () => {
    try {
      const backupData = {
        settings: appSettings || {
          theme: 'emerald',
          themeMode,
          soundEnabled,
          vibrationEnabled,
          screenAwake: false,
          voiceGender,
        },
        savedAt: new Date().toISOString(),
        version: 'v411_38.1',
      };
      const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `zikrmate_backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDefaultImportBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (parsed.settings && onUpdateSettings) {
          onUpdateSettings(parsed.settings);
        }
      } catch (err) {
        console.error('Failed to import backup JSON', err);
      }
    };
    reader.readAsText(file);
  };

  const appearanceThemes = APP_LIGHT_THEMES;

  // Per-User Account Visual Report & Charts State
  const [accountReportRange, setAccountReportRange] = useState<HistoryPeriodRange>('1month');
  const [aamalRefreshTick, setAamalRefreshTick] = useState(0);
  const [isGeneratingAccountPdf, setIsGeneratingAccountPdf] = useState(false);
  const [isCapturingAccountPng, setIsCapturingAccountPng] = useState(false);
  const [accountReportToast, setAccountReportToast] = useState<string | null>(null);
  const accountChartsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleAamalChange = () => setAamalRefreshTick((prev) => prev + 1);
    window.addEventListener('zikrplus-aamal-updated', handleAamalChange);
    return () => window.removeEventListener('zikrplus-aamal-updated', handleAamalChange);
  }, []);

  const accountAllLogs = useMemo(
    () => getAllAamalLogs(),
    [isOpen, embedded, userProfile.emailOrPhone, userProfile.isSignedIn, aamalRefreshTick, lifetimeTotalCount, dailyTotal]
  );

  const accountReportData = useMemo(
    () => compileAggregatedReport(accountAllLogs, accountReportRange, undefined, zikrs),
    [accountAllLogs, accountReportRange, zikrs]
  );

  const handleAccountDownloadPdf = async () => {
    try {
      setIsGeneratingAccountPdf(true);
      if (soundEnabled) soundHaptics.playMilestone();
      await generateComprehensiveHistoryPdfReport(accountReportData, userProfile);
      setAccountReportToast(
        t('অ্যাকাউন্ট পিডিএফ রিপোর্ট ডাউনলোড হয়েছে!', 'تم تحميل تقرير PDF للحساب!', 'Account PDF Report downloaded!')
      );
      setTimeout(() => setAccountReportToast(null), 3500);
    } catch (e) {
      console.error('Account PDF error', e);
    } finally {
      setIsGeneratingAccountPdf(false);
    }
  };

  const handleAccountDownloadPng = async () => {
    if (!accountChartsRef.current) return;
    try {
      setIsCapturingAccountPng(true);
      if (soundEnabled) soundHaptics.playMilestone();
      const { default: html2canvasFn } = await import('html2canvas');
      const canvas = await html2canvasFn(accountChartsRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: isDay ? '#f4f7f6' : '#051619',
        onclone: (doc) => sanitizeClonedDocForHtml2Canvas(doc),
      });
      const link = document.createElement('a');
      const safeUser = (userProfile.name || 'user').replace(/[^a-zA-Z0-9]/g, '_');
      link.download = `ZikrPlus_${safeUser}_Report_${accountReportRange}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setAccountReportToast(
        t('অ্যাকাউন্ট চার্ট ইমেজ (.png) ডাউনলোড হয়েছে!', 'تم تحميل صورة الرسم البياني (.png)!', 'Account Charts Snapshot (.png) downloaded!')
      );
      setTimeout(() => setAccountReportToast(null), 3500);
    } catch (e) {
      console.error('Account PNG error', e);
    } finally {
      setIsCapturingAccountPng(false);
    }
  };

  const handleAccountDownloadCsv = () => {
    exportAamalHistoryToCsv(accountReportRange === '1month' ? accountReportData.startDate.slice(0, 7) : undefined);
    if (soundEnabled) soundHaptics.playMilestone();
    setAccountReportToast(
      t('এক্সেল স্প্রেডশিট (.csv) ডাউনলোড হয়েছে!', 'تم تحميل جدول البيانات (.csv)!', 'Excel Spreadsheet (.csv) downloaded!')
    );
    setTimeout(() => setAccountReportToast(null), 3500);
  };

  // PWA Install capabilities inside Settings
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showInstallGuideModal, setShowInstallGuideModal] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);

  const handleInstallApp = async () => {
    if (soundEnabled) soundHaptics.playTap();
    if (isInstalled) {
      setShowInstallGuideModal(true);
      return;
    }
    if (isInstallable) {
      setIsInstalling(true);
      const res = await install();
      setIsInstalling(false);
      if (res) {
        setInstallFeedback(
          t(
            '✓ অভিনন্দন! Zikr+ অ্যাপটি হোম স্ক্রিনে ইনস্টল হয়েছে!',
            '✓ مبروك! تم تثبيت تطبيق Zikr+ على الشاشة الرئيسية!',
            '✓ Congratulations! Zikr+ has been installed on your home screen!'
          )
        );
        try { confetti({ particleCount: 65, spread: 65, origin: { y: 0.6 } }); } catch {}
        setTimeout(() => setInstallFeedback(null), 4000);
      } else {
        setShowInstallGuideModal(true);
      }
    } else {
      setShowInstallGuideModal(true);
    }
  };

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  // Sub-modals / views
  const [activeSubModal, setActiveSubModal] = useState<
    'none' | 'verified_auth' | 'edit_profile' | 'feedback' | 'bookmarks' | 'downloads' | 'logout_confirm'
  >(() => {
    if (isOpen || embedded) {
      const r = getCurrentAppRoute();
      if (r.otherSub === 'my_account' && r.accountSubModal && r.accountSubModal !== 'none') {
        return r.accountSubModal;
      }
    }
    return 'none';
  });

  // Register Profile sub-modals & install guide for step-by-step reverse back navigation
  const isProfileActive = Boolean(isOpen || embedded);
  useBackLayer(
    isProfileActive && showInstallGuideModal,
    () => setShowInstallGuideModal(false),
    'profile-install-guide'
  );

  // Unified Ultra-Simple Auth Form State
  const [inputEmail, setInputEmail] = useState('');
  const [inputPhone, setInputPhone] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState('+880');
  const [inputName, setInputName] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [verificationStep, setVerificationStep] = useState<
    'input' | 'otp' | 'forgot_password' | 'reset_password' | 'success'
  >('input');
  const [maskedTargetDisplay, setMaskedTargetDisplay] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpCountdown, setOtpCountdown] = useState(60);
  const [otpErrorMessage, setOtpErrorMessage] = useState<string | null>(null);
  const [cloudSyncMessage, setCloudSyncMessage] = useState<string | null>(null);
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Forgot Password & Reset State
  const [forgotTarget, setForgotTarget] = useState('');
  const [forgotMethod, setForgotMethod] = useState<'email' | 'phone'>('email');
  const [tempPasswordInput, setTempPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmNewPasswordInput, setConfirmNewPasswordInput] = useState('');
  const [forgotErrorMessage, setForgotErrorMessage] = useState<string | null>(null);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [showResetNewPassword, setShowResetNewPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] = useState(false);

  // Creative UI Flow state (matching reference design)
  const [authFlowMode, setAuthFlowMode] = useState<'signin' | 'signup' | 'profile_setup'>(
    () => initialAuthMode || 'signin'
  );

  const activeSubModalUrl =
    activeSubModal === 'verified_auth'
      ? buildAccountPath({
          tab: activeTab,
          subModal: 'verified_auth',
          authMode: authFlowMode === 'signup' ? 'signup' : 'signin',
        })
      : activeSubModal !== 'none' && activeSubModal !== 'logout_confirm'
      ? buildAccountPath({ tab: activeTab, subModal: activeSubModal })
      : undefined;

  useBackLayer(
    isProfileActive && activeSubModal !== 'none',
    () => setActiveSubModal('none'),
    'profile-submodal',
    activeSubModalUrl
  );

  useEffect(() => {
    if (!isProfileActive || activeSubModal !== 'none' || typeof window === 'undefined') return;
    const expected = buildAccountPath({ tab: activeTab });
    const current = window.location.pathname + window.location.search;
    if (current !== expected) {
      replaceAppRouteUrl(expected, {
        appModule: 'other',
        appSub: 'my_account',
        accountTab: activeTab,
      });
    }
  }, [isProfileActive, activeSubModal, activeTab]);
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [profileSetupStep, setProfileSetupStep] = useState<1 | 2 | 3>(1);
  const [profileGender, setProfileGender] = useState('Male');
  const [profileDob, setProfileDob] = useState('1995-01-01');
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [googleFallbackInfo, setGoogleFallbackInfo] = useState<{
    inIframe?: boolean;
    popupBlocked?: boolean;
    unauthorizedDomain?: boolean;
    currentHostname?: string;
    errorCode?: string;
    message?: string;
  } | null>(null);
  const authEmailInputRef = useRef<HTMLInputElement | null>(null);
  const [activeSessions, setActiveSessions] = useState<ServerSessionInfo[]>([]);
  const [revokingSessionId, setRevokingSessionId] = useState<string | null>(null);

  const savedDeviceAccounts = useMemo(() => {
    try {
      const all = getAllSavedAccounts();
      return Object.values(all)
        .filter((rec) => rec?.profile?.emailOrPhone && rec.profile.emailOrPhone.includes('@'))
        .sort((a, b) => new Date(b.savedAt || 0).getTime() - new Date(a.savedAt || 0).getTime());
    } catch {
      return [] as SavedAccountRecord[];
    }
  }, [activeSubModal, userProfile.emailOrPhone, userProfile.isSignedIn]);

  // OTP Countdown timer
  useEffect(() => {
    let timer: any;
    if (verificationStep === 'otp' && otpCountdown > 0) {
      timer = setInterval(() => {
        setOtpCountdown((c) => (c > 0 ? c - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [verificationStep, otpCountdown]);

  // Edit Profile Form State (User-editable)
  const [editName, setEditName] = useState(userProfile.name);
  const [editEmailOrPhone, setEditEmailOrPhone] = useState(userProfile.emailOrPhone);
  const [editPhotoUrl, setEditPhotoUrl] = useState(userProfile.photoUrl);
  const [editLocation, setEditLocation] = useState(userProfile.location || '');
  const [editDeviceModel, setEditDeviceModel] = useState(userProfile.deviceModel || '');
  const [editOsVersion, setEditOsVersion] = useState(userProfile.osVersion || '');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Feedback Form State
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackUserEmail, setFeedbackUserEmail] = useState(userProfile.emailOrPhone || '');
  const [feedbackLocation, setFeedbackLocation] = useState(userProfile.location || '');
  const [feedbackModel, setFeedbackModel] = useState(userProfile.deviceModel || '');
  const [feedbackOsVersion, setFeedbackOsVersion] = useState(userProfile.osVersion || '');
  const [feedbackChannel, setFeedbackChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [showDeviceSettings, setShowDeviceSettings] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Real GPS & Timezone Location detector
  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(4);
          const lon = pos.coords.longitude.toFixed(4);
          const locStr = `${lat}°, ${lon}° (GPS, BD)`;
          setEditLocation(locStr);
          setFeedbackLocation(locStr);
          setIsDetectingLocation(false);
          if (soundEnabled) soundHaptics.playTap();
        },
        () => {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka';
          const locStr = tz.includes('Dhaka') ? 'Dhaka, Bangladesh' : tz.replace('_', ' ');
          setEditLocation(locStr);
          setFeedbackLocation(locStr);
          setIsDetectingLocation(false);
          if (soundEnabled) soundHaptics.playTap();
        },
        { timeout: 6000 }
      );
    } else {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka';
      const locStr = tz.includes('Dhaka') ? 'Dhaka, Bangladesh' : tz.replace('_', ' ');
      setEditLocation(locStr);
      setFeedbackLocation(locStr);
      setIsDetectingLocation(false);
    }
  };

  useEffect(() => {
    const detected = getDetectedDeviceInfo();
    setEditName(userProfile.name);
    setEditEmailOrPhone(userProfile.emailOrPhone);
    setEditPhotoUrl(userProfile.photoUrl);
    setEditDeviceModel(detected.model);
    setEditOsVersion(detected.osVersion);

    if (userProfile.emailOrPhone) {
      setFeedbackUserEmail(userProfile.emailOrPhone);
    }
    setFeedbackModel(detected.model);
    setFeedbackOsVersion(detected.osVersion);

    if (isOpen) {
      const ipTimer = setTimeout(() => {
        fetch('https://ipapi.co/json/')
          .then((res) => res.json())
          .then((data) => {
            if (data && data.city && data.country_name) {
              const netLoc = `${data.city}, ${data.country_name}`;
              setEditLocation(netLoc);
              setFeedbackLocation(netLoc);
            }
          })
          .catch(() => {});
      }, 500);
      return () => clearTimeout(ipTimer);
    }
  }, [isOpen, userProfile]);

  useEffect(() => {
    if (!(isOpen || embedded) || !userProfile.isSignedIn) {
      setActiveSessions([]);
      return;
    }
    let cancelled = false;
    fetchActiveDeviceSessions().then((list) => {
      if (!cancelled) setActiveSessions(list);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, embedded, userProfile.isSignedIn, userProfile.emailOrPhone]);

  useEffect(() => {
    if ((isOpen || embedded) && autoOpenAuth) {
      setVerificationStep('input');
      setAuthFlowMode(initialAuthMode || 'signin');
      setOtpErrorMessage(null);
      setAuthErrorCode(null);
      setGoogleFallbackInfo(null);
      setOtpDigits(['', '', '', '', '', '']);
      setCloudSyncMessage(null);
      setActiveSubModal('verified_auth');
      onAutoOpenAuthHandled?.();
    }
  }, [isOpen, embedded, autoOpenAuth, initialAuthMode, onAutoOpenAuthHandled]);

  if (!isOpen) return null;

  // Open Verified Auth Sub-modal
  const handleOpenVerifiedAuth = (initialMode: 'signin' | 'signup' = 'signin') => {
    setVerificationStep('input');
    setAuthFlowMode(initialMode);
    setOtpErrorMessage(null);
    setGoogleFallbackInfo(null);
    setOtpDigits(['', '', '', '', '', '']);
    setCloudSyncMessage(null);

    if (userProfile.emailOrPhone) {
      if (userProfile.emailOrPhone.includes('@')) {
        setInputEmail(userProfile.emailOrPhone);
      } else {
        setInputPhone(userProfile.emailOrPhone.replace(/\D/g, ''));
      }
    }
    if (userProfile.name) {
      setInputName(userProfile.name);
    }

    setActiveSubModal('verified_auth');
  };

  // Process Server Session Sign-In / Sign-Up (scrypt + HttpOnly Cookie + Session Store)
  const handleInstantPasswordAuth = async () => {
    setOtpErrorMessage(null);
    setAuthErrorCode(null);
    const emailClean = inputEmail.trim().toLowerCase();
    const phoneClean = inputPhone.trim().replace(/\D/g, '');

    if (!emailClean || !emailClean.includes('@') || !emailClean.includes('.')) {
      setOtpErrorMessage(
        t(
          'অনুগ্রহ করে সঠিক জিমেইল বা ইমেইল লিখুন (যেমন: name@gmail.com)',
          'يرجى إدخال بريد إلكتروني صحيح (مثل: name@gmail.com)',
          'Please enter a valid email address (e.g. name@gmail.com)'
        )
      );
      return;
    }

    if (!inputPassword.trim() || inputPassword.trim().length < 4) {
      setOtpErrorMessage(
        t(
          'কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড দিন',
          'يرجى إدخال كلمة مرور لا تقل عن ٤ أحرف',
          'Please enter a password of at least 4 characters'
        )
      );
      return;
    }

    setIsVerifying(true);
    const targetKey = emailClean;
    const pass = inputPassword.trim();
    const detected = getDetectedDeviceInfo();
    const fullPhone = phoneClean ? `${selectedCountryCode}${phoneClean.replace(/^0+/, '')}` : '';
    const isSignupFlow = authFlowMode === 'signup' || authFlowMode === 'profile_setup';

    const authResult = isSignupFlow
      ? await signupWithEmailSession({
          name: inputName.trim() || emailClean.split('@')[0],
          email: targetKey,
          password: pass,
          phone: fullPhone,
          photo: editPhotoUrl && editPhotoUrl !== userProfile.photoUrl ? editPhotoUrl : '',
          preferences: {
            location: userProfile.location || detected.location || 'Dhaka, Bangladesh',
            gender: profileGender,
            dob: profileDob,
          },
          device: detected.model,
        })
      : await loginWithEmailSession({
          email: targetKey,
          password: pass,
          device: detected.model,
        });

    if (!authResult.ok || !authResult.data?.authenticated || !authResult.data?.user) {
      setIsVerifying(false);
      setAuthErrorCode(authResult.data?.errorCode || null);
      setOtpErrorMessage(
        authResult.data?.error ||
          t(
            'ভুল ইমেইল বা পাসওয়ার্ড! সঠিক তথ্য দিন।',
            'بيانات الدخول غير صحيحة!',
            'Invalid email or password. Please check your credentials.'
          )
      );
      if (soundEnabled) soundHaptics.playTap();
      return;
    }

    const srvUser = authResult.data.user;
    const srvProfile = authResult.data.profile;
    const srvData = authResult.data.userData;
    const existing = findSavedAccount(targetKey);

    const updated: UserProfile = {
      name: srvUser.name || inputName.trim() || existing?.name || emailClean.split('@')[0],
      emailOrPhone: targetKey,
      photoUrl: srvProfile?.photo || existing?.photoUrl || DEFAULT_AVATARS[0],
      location: srvProfile?.preferences?.location || existing?.location || userProfile.location || detected.location || 'Bangladesh',
      deviceModel: detected.model,
      osVersion: detected.osVersion,
      isSignedIn: true,
      isVerified: true,
      verificationMethod: 'email',
      verificationDate: srvUser.created_at || new Date().toISOString(),
      authProvider: 'email',
      lastSyncedAt: Date.now(),
    };

    if (srvData?.saved_items?.libraryHighlights?.length) {
      mergeSavedHighlights(srvData.saved_items.libraryHighlights);
    }

    const preloadedState: CloudZikrState | undefined = srvData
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
    await onUpdateProfile(updated, preloadedState);

    if (!isSignupFlow) {
      setCloudSyncMessage(
        t(
          'লগইন সফল! আপনার সুরক্ষিত সেশন ও ডাটা লোড হয়েছে...',
          'تم تسجيل الدخول بنجاح! جارٍ تحميل بياناتك...',
          'Sign-in successful! Loading your authenticated session & data...'
        )
      );
    } else {
      setCloudSyncMessage(
        t(
          'নতুন অ্যাকাউন্ট তৈরি হয়েছে! সেশন ও প্রোফাইল সংরক্ষিত হয়েছে।',
          'تم إنشاء حساب جديد وتفعيل الجلسة بنجاح.',
          'New account created! Secure session initialized.'
        )
      );
    }

    setVerificationStep('success');
    confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
    if (soundEnabled) soundHaptics.playMilestone();
    setIsVerifying(false);

    fetchActiveDeviceSessions().then(setActiveSessions).catch(() => {});

    setTimeout(() => {
      setActiveSubModal('none');
      setVerificationStep('input');
      if (!embedded) onClose();
    }, 1000);
  };

  // Send Verification OTP to Email via Server
  const handleSendOtp = async () => {
    setOtpErrorMessage(null);
    setAuthErrorCode(null);
    const emailClean = inputEmail.trim().toLowerCase();

    if (!emailClean || !emailClean.includes('@') || !emailClean.includes('.')) {
      setOtpErrorMessage(
        t(
          'OTP পেতে আগে সঠিক জিমেইল বা ইমেইল লিখুন (যেমন: name@gmail.com)',
          'يرجى إدخال بريد إلكتروني صحيح (مثل: name@gmail.com)',
          'Please enter a valid email address first (e.g. name@gmail.com)'
        )
      );
      return;
    }

    setIsSendingCode(true);
    const res = await sendServerEmailOtp({ email: emailClean, purpose: 'login' });
    setIsSendingCode(false);

    if (!res.ok) {
      setAuthErrorCode(res.errorCode || null);
      setOtpErrorMessage(
        res.error ||
          t(
            'OTP পাঠানো যায়নি। দয়া করে ইমেইল ও পাসওয়ার্ড দিয়ে লগইন বা নতুন অ্যাকাউন্ট তৈরি করুন।',
            'تعذر إرسال الرمز. استخدم البريد الإلكتروني وكلمة المرور.',
            'Could not deliver OTP email right now. Please sign in or sign up with Email & Password.'
          )
      );
      if (soundEnabled) soundHaptics.playTap();
      return;
    }

    const parts = emailClean.split('@');
    const masked =
      parts[0].length > 2
        ? `${parts[0].slice(0, 2)}***@${parts[1]}`
        : `${parts[0][0] || '*'}***@${parts[1]}`;
    setMaskedTargetDisplay(res.maskedTarget || masked);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpCountdown(60);
    setVerificationStep('otp');
    if (soundEnabled) soundHaptics.playTap();
  };

  // Confirm OTP code via Server
  const handleConfirmOtp = async () => {
    const fullEntered = otpDigits.join('');
    if (fullEntered.length < 6) {
      setOtpErrorMessage(
        t(
          '৬ ডিজিটের সম্পূর্ণ কোডটি লিখুন',
          'يرجى إدخال الرمز المكون من ٦ أرقام كاملاً',
          'Please enter the complete 6-digit code'
        )
      );
      return;
    }

    const emailClean = inputEmail.trim().toLowerCase();
    setIsVerifying(true);
    setOtpErrorMessage(null);
    const detected = getDetectedDeviceInfo();
    const existing = findSavedAccount(emailClean);

    const verificationResult = await verifyServerEmailOtp({
      email: emailClean,
      code: fullEntered,
      name: inputName.trim() || existing?.name || emailClean.split('@')[0],
      device: detected.model,
      location: existing?.location || userProfile.location || detected.location || 'Bangladesh',
    });

    if (!verificationResult.ok || !verificationResult.data?.authenticated || !verificationResult.data?.user) {
      setIsVerifying(false);
      setOtpErrorMessage(
        verificationResult.data?.error ||
          t(
            'কোডটি সঠিক নয় বা মেয়াদ শেষ হয়েছে।',
            'الرمز غير صحيح أو منتهي الصلاحية.',
            'Invalid or expired verification code.'
          )
      );
      if (soundEnabled) soundHaptics.playTap();
      return;
    }

    const srvUser = verificationResult.data.user;
    const srvProfile = verificationResult.data.profile;
    const srvData = verificationResult.data.userData;

    const updated: UserProfile = {
      name: srvUser.name || inputName.trim() || existing?.name || emailClean.split('@')[0],
      emailOrPhone: emailClean,
      photoUrl: srvProfile?.photo || existing?.photoUrl || userProfile.photoUrl || DEFAULT_AVATARS[0],
      location: srvProfile?.preferences?.location || existing?.location || userProfile.location || 'Bangladesh',
      deviceModel: detected.model,
      osVersion: detected.osVersion,
      isSignedIn: true,
      isVerified: true,
      verificationMethod: 'email',
      verificationDate: srvUser.created_at || new Date().toISOString(),
      authProvider: 'email',
      lastSyncedAt: Date.now(),
    };

    if (srvData?.saved_items?.libraryHighlights?.length) {
      mergeSavedHighlights(srvData.saved_items.libraryHighlights);
    }

    const preloadedState: CloudZikrState | undefined = srvData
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
    await onUpdateProfile(updated, preloadedState);

    setVerificationStep('success');
    setCloudSyncMessage(
      t(
        'ভেরিফিকেশন সফল! ক্লাউড থেকে আপনার ডাটা সিঙ্ক হয়েছে।',
        'تم التحقق بنجاح! تمت مزامنة بياناتك من السحابة.',
        'Verification successful! Your data has synced from the cloud.'
      )
    );
    confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
    if (soundEnabled) soundHaptics.playMilestone();
    setIsVerifying(false);
    fetchActiveDeviceSessions().then(setActiveSessions).catch(() => {});

    setTimeout(() => {
      setActiveSubModal('none');
      setVerificationStep('input');
      if (!embedded) onClose();
    }, 1000);
  };

  // Google Account Chooser Trigger (shows all Gmail accounts signed into phone/laptop)
  const handleTriggerGoogleAuth = async (loginHintEmail?: string) => {
    const cleanHint = typeof loginHintEmail === 'string' ? loginHintEmail.trim() : undefined;
    setIsVerifying(true);
    setOtpErrorMessage(null);
    setGoogleFallbackInfo(null);

    try {
      const result = await signInWithGoogleAuth(cleanHint);
      if (result.success && result.user && result.user.email) {
        const targetEmail = result.user.email.toLowerCase().trim();
        const existing = findSavedAccount(targetEmail);
        const detected = getDetectedDeviceInfo();

        let serverAuth: Awaited<ReturnType<typeof loginWithGoogleTokenSession>> | null = null;
        if (result.user.idToken) {
          serverAuth = await loginWithGoogleTokenSession({
            idToken: result.user.idToken,
            device: detected.model,
            location: existing?.location || userProfile.location || detected.location,
          });
        }

        const srvUser = serverAuth?.data?.user;
        const srvProfile = serverAuth?.data?.profile;
        const srvData = serverAuth?.data?.userData;

        const updated: UserProfile = {
          name: srvUser?.name || result.user.name || existing?.name || targetEmail.split('@')[0],
          emailOrPhone: targetEmail,
          photoUrl: srvProfile?.photo || result.user.photoUrl || existing?.photoUrl || DEFAULT_AVATARS[0],
          location: srvProfile?.preferences?.location || existing?.location || userProfile.location || detected.location || 'Bangladesh',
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

        const preloadedState: CloudZikrState | undefined = srvData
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
        await onUpdateProfile(updated, preloadedState);

        fetchActiveDeviceSessions().then(setActiveSessions).catch(() => {});

        setIsVerifying(false);
        setActiveSubModal('none');
        confetti({ particleCount: 75, spread: 60, origin: { y: 0.6 } });
        if (soundEnabled) soundHaptics.playMilestone();
        if (!embedded) {
          setTimeout(() => {
            onClose();
          }, 800);
        }
        return;
      }

      if (result.isRedirecting) {
        return;
      }

      setIsVerifying(false);

      if (result.cancelled) {
        setOtpErrorMessage(
          t(
            'গুগল অ্যাকাউন্ট নির্বাচন বাতিল হয়েছে। পছন্দের Gmail বেছে নিতে আবার "গুগল দিয়ে চালিয়ে যান" চাপুন।',
            'تم إلغاء اختيار حساب Google. اضغط مرة أخرى لاختيار بريدك.',
            'Google account selection was cancelled. Tap "Continue With Google" again to pick a Gmail account.'
          )
        );
        return;
      }

      setGoogleFallbackInfo({
        inIframe: result.inIframe,
        popupBlocked: result.popupBlocked,
        unauthorizedDomain: result.unauthorizedDomain,
        currentHostname: result.currentHostname,
        errorCode: result.errorCode,
        message: result.error,
      });
    } catch (err: any) {
      setIsVerifying(false);
      const code = String(err?.code || '');
      setGoogleFallbackInfo({
        inIframe: typeof window !== 'undefined' && window.self !== window.top,
        popupBlocked: code !== 'auth/unauthorized-domain',
        unauthorizedDomain: code === 'auth/unauthorized-domain',
        currentHostname: typeof window !== 'undefined' ? window.location.hostname : '',
        errorCode: code,
        message: err?.message,
      });
    }
  };

  const handleQuickSwitchSavedAccount = (record: SavedAccountRecord) => {
    const targetEmail = (record.profile.emailOrPhone || '').toLowerCase().trim();
    if (!targetEmail) return;
    setOtpErrorMessage(null);
    setGoogleFallbackInfo(null);
    if (record.profile.authProvider === 'google') {
      handleTriggerGoogleAuth(targetEmail);
      return;
    }
    setInputEmail(targetEmail);
    setInputPassword('');
    setAuthFlowMode('signin');
    setVerificationStep('input');
    setOtpErrorMessage(
      t(
        `${targetEmail} দিয়ে প্রবেশ করতে পাসওয়ার্ড দিন অথবা OTP ব্যবহার করুন।`,
        `أدخل كلمة المرور أو استخدم OTP للدخول إلى ${targetEmail}.`,
        `Enter your password or use OTP to sign in to ${targetEmail}.`
      )
    );
    setTimeout(() => {
      authEmailInputRef.current?.focus();
    }, 50);
  };

  // OTP digit keyboard handler
  const handleOtpDigitChange = (index: number, val: string) => {
    setOtpErrorMessage(null);
    const clean = val.replace(/\D/g, '');

    if (clean.length > 1) {
      const digits = clean.slice(0, 6).split('');
      const next = [...otpDigits];
      digits.forEach((d, i) => {
        next[i] = d;
      });
      setOtpDigits(next);
      const focusIdx = Math.min(digits.length, 5);
      otpInputsRef.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);

    if (clean && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditPhotoUrl(event.target.result as string);
          if (soundEnabled) soundHaptics.playMilestone();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const existing = findSavedAccount(editEmailOrPhone);
    const updated: UserProfile = {
      ...userProfile,
      name: editName.trim() || existing?.name || 'User',
      emailOrPhone: editEmailOrPhone.trim() || '',
      photoUrl: editPhotoUrl || existing?.photoUrl || DEFAULT_AVATARS[0],
      location: editLocation.trim() || existing?.location || 'Dhaka, Bangladesh',
      deviceModel: editDeviceModel.trim() || existing?.deviceModel || 'Mobile Device',
      osVersion: editOsVersion.trim() || existing?.osVersion || 'Android',
      isSignedIn: true,
      isVerified: true,
    };
    saveAccountToRegistry(updated);
    onUpdateProfile(updated);
    saveServerProfile({
      name: updated.name,
      photo: updated.photoUrl,
      preferences: { location: updated.location },
    }).catch(() => {});
    setActiveSubModal('none');
    if (soundEnabled) soundHaptics.playMilestone();
  };

  const handleSendFeedback = () => {
    const msg = feedbackMessage.trim() || t('[আপনার ফিডব্যাক বা প্রশ্ন]', '[ملاحظاتك أو سؤالك]', '[Your feedback or question]');
    const emailVal = feedbackUserEmail.trim() || userProfile.emailOrPhone || 'user@zikrplus.app';
    const formattedText = `Zikr+ Feedback\nEmail: ${emailVal}\nLocation: ${feedbackLocation}\nModel: ${feedbackModel}\n\n${msg}`;

    if (feedbackChannel === 'whatsapp') {
      const url = `https://wa.me/8801567963471?text=${encodeURIComponent(formattedText)}`;
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.location.href = `mailto:mdmursalineparvez@gmail.com?subject=Zikr+ Feedback&body=${encodeURIComponent(formattedText)}`;
    }

    if (soundEnabled) soundHaptics.playMilestone();
    setActiveSubModal('none');
    setFeedbackMessage('');
  };

  const sampleBookmarks = [
    { title: t('সূরা মুলক', 'سورة الملك', 'Surah Al-Mulk'), category: t('কুরআন', 'القرآن', 'Quran'), module: 'quran' as NavModule },
    { title: t('সূরা ইয়াসিন', 'سورة يس', 'Surah Yasin'), category: t('কুরআন', 'القرآن', 'Quran'), module: 'quran' as NavModule },
    { title: t('আয়াতুল কুরসী', 'آية الكرسي', 'Ayatul Kursi'), category: t('দোয়া', 'الدعاء', 'Dua'), module: 'dua' as NavModule },
    { title: t('সাইয়্যিদুল ইস্তিগফার', 'سيد الاستغفار', 'Sayyidul Istighfar'), category: t('দোয়া', 'الدعاء', 'Dua'), module: 'dua' as NavModule },
    { title: t('সহিহ আল-বুখারী #১', 'صحيح البخاري ١', 'Sahih al-Bukhari #1'), category: t('হাদিস', 'الحديث', 'Hadith'), module: 'hadith' as NavModule },
  ];

  const sampleDownloads = [
    { title: t('রিয়াদুস সালিহীন', 'رياض الصالحين', 'Riyadus Salihin'), size: isBn ? toBnDigits('4.2 MB') : '4.2 MB', status: t('প্রস্তুত', 'جاهز', 'Ready') },
    { title: t('হিসনুল মুসলিম', 'حصن المسلم', 'Hisnul Muslim'), size: isBn ? toBnDigits('2.8 MB') : '2.8 MB', status: t('প্রস্তুত', 'جاهز', 'Ready') },
    { title: t('কিতাবুত তাওহীদ', 'كتاب التوحيد', 'Kitabut Tawheed'), size: isBn ? toBnDigits('1.9 MB') : '1.9 MB', status: t('প্রস্তুত', 'جاهز', 'Ready') },
  ];

  return (
    <div
      className={
        embedded
          ? 'w-full animate-in fade-in duration-200'
          : 'fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-200'
      }
    >
      <div
        className={
          embedded
            ? `w-full rounded-3xl border shadow-sm flex flex-col overflow-hidden ${
                isDay
                  ? 'bg-[var(--app-canvas,#f3faf6)] text-slate-900 border-[var(--app-border,#cbe6d8)]'
                  : 'bg-[var(--app-dark-canvas,#071c21)] text-white border-[var(--app-dark-border,#143b44)]'
              }`
            : `w-full h-full flex flex-col overflow-hidden ${
                isDay ? 'bg-[var(--app-canvas,#f6f9f8)] text-slate-900' : 'bg-[var(--app-dark-canvas,#0a2328)] text-white'
              }`
        }
      >
        {/* HEADER BAR */}
        <div
          className={`px-4 py-3.5 flex items-center justify-between select-none shrink-0 ${
            embedded
              ? isDay
                ? 'bg-[var(--app-surface,#fafdfb)] border-b border-[var(--app-border,#cbe6d8)] text-slate-900'
                : 'bg-[var(--app-dark-surface,#0a262c)] border-b border-[var(--app-dark-border,#143b44)] text-white'
              : 'bg-[var(--app-primary,#006A4E)] text-white shadow-md'
          }`}
        >
          <div className="flex items-center gap-3">
            {(embedded ? onBackToHub : true) && (
              <button
                type="button"
                onClick={embedded ? onBackToHub : onClose}
                className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition active:scale-95 cursor-pointer ${
                  embedded
                    ? isDay
                      ? 'hover:bg-[var(--app-surface-soft,#e9f6ef)] text-slate-700'
                      : 'hover:bg-white/10 text-emerald-300'
                    : 'hover:bg-white/20 text-white'
                }`}
                title={t('পিছনে যান', 'رجوع', 'Back')}
              >
                <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
              </button>
            )}
            <div>
              <h2 className="text-lg font-black tracking-tight leading-tight">
                {embedded
                  ? t('আমার অ্যাকাউন্ট', 'حسابي', 'My Account')
                  : activeTab === 'settings'
                  ? t('অ্যাপ সেটিংস', 'إعدادات التطبيق', 'Settings')
                  : t('আমার অ্যাকাউন্ট', 'حسابي', 'My Account')}
              </h2>
            </div>
          </div>

          {!embedded && (
            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/20 transition active:scale-95 cursor-pointer"
              title={t('বন্ধ করুন', 'إغلاق', 'Close')}
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* TOP NAVIGATION TABS */}
        <div
          className={`px-4 py-2.5 flex items-center justify-center shrink-0 border-b ${
            embedded
              ? isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)]/70 border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-canvas,#06181c)] border-[var(--app-dark-border,#133841)]'
              : 'bg-[var(--app-primary-dark,#00523c)] border-white/15'
          }`}
        >
          <div
            className={`w-full max-w-md grid grid-cols-2 p-1 rounded-full border text-xs font-bold ${
              embedded
                ? isDay
                  ? 'bg-[var(--app-surface-tray,#dff2e8)] border-[var(--app-border,#cbe6d8)] text-slate-700'
                  : 'bg-[var(--app-dark-surface,#0b262d)] border-[var(--app-dark-border,#17444e)] text-slate-300'
                : 'bg-black/25 backdrop-blur-md border-white/10 text-white shadow-inner'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab('profile');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`min-h-[40px] py-2 px-3 rounded-full flex items-center justify-center gap-2 transition cursor-pointer ${
                activeTab === 'profile'
                  ? embedded
                    ? 'bg-[var(--app-primary,#006A4E)] text-white shadow-sm font-extrabold'
                    : 'bg-white text-[var(--app-primary,#006A4E)] shadow-md font-extrabold'
                  : embedded
                  ? isDay
                    ? 'text-slate-700 hover:text-slate-900'
                    : 'text-slate-300 hover:text-white'
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{t('প্রোফাইল ও অ্যাকাউন্ট', 'الملف الشخصي', 'Profile')}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('settings');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`min-h-[40px] py-2 px-3 rounded-full flex items-center justify-center gap-2 transition cursor-pointer ${
                activeTab === 'settings'
                  ? embedded
                    ? 'bg-[var(--app-primary,#006A4E)] text-white shadow-sm font-extrabold'
                    : 'bg-white text-[var(--app-primary,#006A4E)] shadow-md font-extrabold'
                  : embedded
                  ? isDay
                    ? 'text-slate-700 hover:text-slate-900'
                    : 'text-slate-300 hover:text-white'
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{t('সেটিংস', 'الإعدادات', 'Settings')}</span>
            </button>
          </div>
        </div>

        {/* BODY CONTENT */}
        <div className={embedded ? 'p-4 sm:p-6 space-y-5' : 'flex-1 overflow-y-auto p-4 space-y-4'}>
          {/* TAB 1: PROFILE / AUTH */}
          {activeTab === 'profile' && (
            <>
              {/* CENTERED UPPER-PIC PROFILE HERO (Matching User Reference Screenshot) */}
              <div
                className={`p-6 sm:p-7 rounded-3xl border text-center flex flex-col items-center space-y-3 transition-all ${
                  isDay
                    ? 'bg-gradient-to-b from-[var(--app-surface-soft,#e9f6ef)] to-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900 shadow-2xs'
                    : 'bg-gradient-to-b from-[var(--app-dark-surface-soft,#0b272e)] to-[var(--app-dark-surface,#081f25)] border-[var(--app-dark-border,#1a4b56)] text-white shadow-md'
                }`}
              >
                {/* Centered Avatar with Floating Edit Pencil Badge */}
                <div className="relative inline-block">
                  <div
                    className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 shadow-lg flex items-center justify-center ${
                      isDay
                        ? 'border-white bg-[var(--app-surface-soft,#e9f6ef)] ring-1 ring-[var(--app-border,#cbe6d8)]'
                        : 'border-[var(--app-dark-border,#154550)] bg-[var(--app-dark-canvas)] ring-1 ring-emerald-500/30'
                    }`}
                  >
                    {userProfile.isSignedIn && hasOfflineSafePhoto ? (
                      <img
                        src={offlineSafePhotoSrc}
                        alt={userProfile.name}
                        className="w-full h-full object-cover"
                        onError={handleOfflinePhotoError}
                      />
                    ) : hasOfflineSafePhoto ? (
                      <img
                        src={offlineSafePhotoSrc}
                        alt={userProfile.name || 'User'}
                        className="w-full h-full object-cover opacity-90"
                        onError={handleOfflinePhotoError}
                      />
                    ) : (
                      <User className="w-11 h-11 text-[var(--app-primary,#006A4E)] dark:text-emerald-300" />
                    )}
                  </div>

                  {/* Overlapping Bottom-Right Pencil Edit Button */}
                  <button
                    type="button"
                    onClick={() => {
                      if (userProfile.isSignedIn) {
                        setActiveSubModal('edit_profile');
                      } else {
                        handleOpenVerifiedAuth();
                      }
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className="absolute -bottom-0.5 -right-0.5 w-9 h-9 rounded-full bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#005740)] text-white border-2 border-white dark:border-[var(--app-dark-canvas,#0a2328)] shadow-md flex items-center justify-center transition active:scale-95 cursor-pointer"
                    title={
                      userProfile.isSignedIn
                        ? t('প্রোফাইল ও ছবি সম্পাদনা করুন', 'تعديل الملف الشخصي والصورة', 'Edit Profile & Photo')
                        : t('সাইন ইন করুন', 'تسجيل الدخول', 'Sign In')
                    }
                    aria-label={t('প্রোফাইল সম্পাদনা', 'تعديل الملف الشخصي', 'Edit Profile')}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Centered Name & Email */}
                <div className="space-y-1 max-w-sm">
                  <div className="flex items-center justify-center gap-1.5">
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                      {userProfile.isSignedIn && userProfile.name
                        ? userProfile.name
                        : userProfile.name || t('গেস্ট অ্যাকাউন্ট', 'حساب زائر', 'Guest Account')}
                    </h3>
                    {userProfile.isSignedIn && (
                      <span
                        className="w-5 h-5 rounded-full bg-[#006A4E] text-white inline-flex items-center justify-center shrink-0"
                        title={t('ভেরিফায়েড অ্যাকাউন্ট', 'حساب موثق', 'Verified Account')}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <p className={`text-xs sm:text-sm font-medium break-all ${isDay ? 'text-stone-600' : 'text-emerald-200/80'}`}>
                    {userProfile.isSignedIn && userProfile.emailOrPhone
                      ? userProfile.emailOrPhone
                      : t(
                          'সাইন ইন করে আপনার জিকির ও সেটিংস সিঙ্ক করুন',
                          'سجّل الدخول لمزامنة أذكارك وإعداداتك',
                          'Sign in to sync your Zikr, Saved & Profile'
                        )}
                  </p>
                </div>

                {/* Primary Centered Pill Action Buttons */}
                {userProfile.isSignedIn ? (
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={async () => {
                        if (onTriggerCloudSync) {
                          await onTriggerCloudSync();
                        }
                        setCloudSyncMessage(
                          t(
                            '✓ অ্যাপের সকল কাউন্ট ক্লাউডে সফলভাবে আপলোড হয়েছে!',
                            '✓ تم رفع جميع العدادات إلى السحابة بنجاح!',
                            '✓ All counts uploaded to cloud successfully!'
                          )
                        );
                        setTimeout(() => setCloudSyncMessage(null), 4000);
                        if (soundEnabled) soundHaptics.playMilestone();
                      }}
                      disabled={isSyncingCloud}
                      className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#006A4E] hover:bg-[#005740] text-white font-bold text-xs sm:text-sm shadow-md inline-flex items-center gap-2 transition active:scale-95 cursor-pointer"
                    >
                      <RefreshCw className={`w-4 h-4 ${isSyncingCloud ? 'animate-spin' : ''}`} />
                      <span>
                        {isSyncingCloud
                          ? t('সিঙ্ক হচ্ছে...', 'جارٍ المزامنة...', 'Syncing...')
                          : t('ক্লাউড সিঙ্ক করুন', 'المزامنة السحابية نشطة', 'Cloud Sync Active')}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleOpenVerifiedAuth('signin');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`min-h-[44px] px-4 py-2.5 rounded-full border font-bold text-xs sm:text-sm shadow-sm inline-flex items-center gap-2 transition active:scale-95 cursor-pointer ${
                        isDay
                          ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                          : 'bg-[#08242a] hover:bg-[#0e343c] border-[#1c5763] text-emerald-200'
                      }`}
                    >
                      <GoogleIcon />
                      <span>{t('অন্য Gmail / অ্যাকাউন্ট', 'تبديل الحساب', 'Switch Gmail')}</span>
                    </button>
                  </div>
                ) : (
                  <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleOpenVerifiedAuth('signin')}
                      className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#006A4E] hover:bg-[#005740] text-white font-bold text-xs sm:text-sm shadow-md inline-flex items-center gap-2 transition active:scale-95 cursor-pointer"
                    >
                      <span>
                        {t('সাইন ইন / পূর্ণ অ্যাক্সেস নিন', 'تسجيل الدخول / وصول كامل', 'Get Full Access · Sign In')}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      disabled={isVerifying}
                      onClick={() => {
                        handleOpenVerifiedAuth('signin');
                        handleTriggerGoogleAuth();
                      }}
                      className={`min-h-[44px] px-4 py-2.5 rounded-full border font-bold text-xs sm:text-sm shadow-sm inline-flex items-center gap-2 transition active:scale-95 cursor-pointer disabled:opacity-60 ${
                        isDay
                          ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                          : 'bg-[#08242a] hover:bg-[#0e343c] border-[#1c5763] text-emerald-200'
                      }`}
                    >
                      <GoogleIcon />
                      <span>{t('Gmail দিয়ে লগইন', 'دخول عبر Google', 'Google Sign In')}</span>
                    </button>
                  </div>
                )}

                {cloudSyncMessage && (
                  <div className="w-full p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-xs font-bold animate-in fade-in">
                    {cloudSyncMessage}
                  </div>
                )}
              </div>

              {/* ZIKR STATS & CLOUD OVERVIEW CARD FOR THIS ACCOUNT (When Signed In) */}
              {userProfile.isSignedIn && userProfile.name && (
                <div
                  className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                    isDay
                      ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                      : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-extrabold text-xs flex items-center gap-1.5 text-[var(--app-primary,#006A4E)] dark:text-emerald-400">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {t(
                          'এই অ্যাকাউন্টের সর্বমোট জিকির পরিসংখ্যান',
                          'إحصائيات الذكر لهذا الحساب',
                          'Account Zikr Statistics'
                        )}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[var(--app-primary,#006A4E)] dark:text-emerald-300 flex items-center gap-1">
                      <Cloud className="w-3.5 h-3.5" />
                      <span>{t('সিঙ্কড', 'تمت المزامنة', 'Synced')}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className={`p-3 rounded-xl border ${isDay ? 'bg-[var(--app-surface-soft,#e9f6ef)]/60 border-[var(--app-border,#cbe6d8)]' : 'bg-[var(--app-dark-canvas,#05161a)] border-[var(--app-dark-border,#184850)]'}`}>
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        {t('সর্বমোট পুঞ্জীভূত জিকির', 'إجمالي الأذكار المتراكمة', 'Total Cumulative Zikr')}
                      </div>
                      <div className="text-xl font-black font-mono tabular-nums text-[var(--app-primary,#006A4E)] dark:text-amber-300 mt-0.5">
                        {formatNum(lifetimeTotalCount)}
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-teal-400/80 mt-0.5">
                        {t('সকল দিন ও ডিভাইসের মোট যোগফল', 'المجموع الكلي لجميع الأيام والأجهزة', 'Total across all days & devices')}
                      </div>
                    </div>

                    <div className={`p-3 rounded-xl border ${isDay ? 'bg-[var(--app-surface-soft,#e9f6ef)]/60 border-[var(--app-border,#cbe6d8)]' : 'bg-[var(--app-dark-canvas,#05161a)] border-[var(--app-dark-border,#184850)]'}`}>
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        {t('আজকের দৈনন্দিন গণনা', 'إجمالي الذكر اليومي', "Today's Daily Count")}
                      </div>
                      <div className="text-xl font-black font-mono tabular-nums text-[var(--app-primary-mid,#059669)] dark:text-emerald-400 mt-0.5">
                        {formatNum(dailyTotal || 0)}
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-teal-400/80 mt-0.5">
                        {t('আজকের পাঠ করা জিকির', 'الأذكار المقروءة اليوم', 'Zikr recited today')}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 p-2.5 rounded-xl bg-black/5 dark:bg-black/20 border border-black/5 dark:border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between font-semibold">
                      <span>{t('সক্রিয় দানার মোট গণনা:', 'مجموع الحبات النشطة:', 'Active Beads Total:')}</span>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {formatNum(zikrs.reduce((acc, curr) => acc + (curr.count || 0), 0))}
                      </span>
                    </div>
                    <div className="flex items-center justify-between font-semibold">
                      <span>{t('সংরক্ষিত সেশন ইতিহাস:', 'سجل الجلسات المحفوظة:', 'Saved History Sessions:')}</span>
                      <span className="font-mono font-bold text-teal-600 dark:text-teal-400">
                        {isBn
                          ? `${formatNum(historySessions.length)}টি সেশন`
                          : isAr
                          ? `${formatNum(historySessions.length)} جلسات`
                          : `${historySessions.length} ${historySessions.length === 1 ? 'session' : 'sessions'}`}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTIVE LOGIN SESSIONS CARD (Normalized Session Store) */}
              {userProfile.isSignedIn && activeSessions.length > 0 && (
                <div
                  className={`p-4 rounded-2xl border shadow-sm space-y-2.5 ${
                    isDay
                      ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                      : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="font-extrabold text-xs flex items-center gap-1.5 text-[var(--app-primary,#006A4E)] dark:text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span>{t('সক্রিয় ডিভাইস সেশনসমূহ', 'الجلسات النشطة', 'Active Device Sessions')}</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                      {formatNum(activeSessions.length)}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {activeSessions.slice(0, 5).map((sess) => (
                      <div
                        key={sess.id}
                        className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs ${
                          isDay
                            ? 'bg-white border-slate-200'
                            : 'bg-[#072025] border-[#184850]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-bold truncate flex items-center gap-1.5">
                            <Smartphone className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span className="truncate">{sess.device || 'Web Browser'}</span>
                            {sess.is_current && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold shrink-0">
                                {t('বর্তমান', 'الحالي', 'Current')}
                              </span>
                            )}
                          </div>
                          <div className={`text-[10px] mt-0.5 ${isDay ? 'text-slate-500' : 'text-emerald-200/70'}`}>
                            {t('সর্বশেষ সক্রিয়:', 'آخر نشاط:', 'Last active:')}{' '}
                            {new Date(sess.last_seen_at).toLocaleString()}
                          </div>
                        </div>
                        {!sess.is_current && (
                          <button
                            type="button"
                            disabled={revokingSessionId === sess.id}
                            onClick={async () => {
                              setRevokingSessionId(sess.id);
                              const ok = await revokeDeviceSession(sess.id);
                              setRevokingSessionId(null);
                              if (ok) {
                                setActiveSessions((prev) => prev.filter((x) => x.id !== sess.id));
                                if (soundEnabled) soundHaptics.playTap();
                              }
                            }}
                            className="px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-300 font-bold text-[10px] shrink-0 cursor-pointer"
                          >
                            {revokingSessionId === sess.id ? '...' : t('বাতিল', 'إنهاء', 'Revoke')}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PER-USER ACCOUNT HISTORY & AAMAL VISUAL REPORT + CHARTS (Matches History Analytics View) */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border shadow-sm space-y-4 ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                {/* Section Header + Active User Isolation Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[var(--app-primary,#006A4E)]/12 text-[var(--app-primary,#006A4E)] dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-black text-sm sm:text-base leading-tight">
                        {t(
                          'আপনার অ্যাকাউন্টের আমল ও জিকির চার্ট রিপোর্ট',
                          'تقرير الرسوم البيانية للأذكار والأعمال',
                          'Personal Aamal & Zikr Charts Report'
                        )}
                      </h4>
                      <p className={`text-[11px] truncate ${isDay ? 'text-slate-600' : 'text-emerald-300/80'}`}>
                        {userProfile.isSignedIn && userProfile.emailOrPhone
                          ? `${userProfile.name} • ${userProfile.emailOrPhone}`
                          : t('বর্তমান ডিভাইস গেস্ট অ্যাকাউন্ট (সাইন ইন করলে আলাদা প্রোফাইল রিপোর্ট সংরক্ষিত হবে)', 'حساب الزائر الحالي', 'Active Guest Session (Sign in for separate cloud profile reports)')}
                      </p>
                    </div>
                  </div>

                  {onExportPdf && (
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        onExportPdf();
                      }}
                      className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-[var(--app-surface-soft,#e9f6ef)] dark:bg-[#082024] text-[var(--app-primary,#006A4E)] dark:text-emerald-300 border border-[var(--app-border,#cbe6d8)] dark:border-[#1c5763] hover:opacity-90 transition cursor-pointer shrink-0"
                    >
                      {t('পূর্ণাঙ্গ টেবিল রিপোর্ট', 'التقرير الكامل', 'Full Ledger View')}
                    </button>
                  )}
                </div>

                {accountReportToast && (
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{accountReportToast}</span>
                  </div>
                )}

                {/* Period Filter Buttons (1 Day / 1 Month / 4 Months / 1 Year / 10 Years) */}
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {(
                    [
                      { id: '1day', bn: '১ দিন', ar: 'يوم', en: '1 Day' },
                      { id: '1month', bn: '১ মাস', ar: 'شهر', en: '1 Month' },
                      { id: '4months', bn: '৪ মাস', ar: '٤ أشهر', en: '4 Months' },
                      { id: '1year', bn: '১ বছর', ar: 'سنة', en: '1 Year' },
                      { id: '10years', bn: '১০ বছর', ar: '١٠ سنوات', en: '10 Years' },
                    ] as const
                  ).map((rng) => {
                    const active = accountReportRange === rng.id;
                    return (
                      <button
                        key={rng.id}
                        type="button"
                        onClick={() => {
                          setAccountReportRange(rng.id);
                          if (soundEnabled) soundHaptics.playTap();
                        }}
                        className={`py-2 px-2.5 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                          active
                            ? 'bg-[var(--app-primary,#006A4E)] text-white border-[var(--app-primary,#006A4E)] shadow-sm'
                            : isDay
                            ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                            : 'bg-[#082024] hover:bg-[#0e3036] border-[#153e46] text-emerald-300'
                        }`}
                      >
                        {t(rng.bn, rng.ar, rng.en)}
                      </button>
                    );
                  })}
                </div>

                {/* 4 KPI Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className={`p-3 rounded-xl border text-center ${isDay ? 'bg-white border-slate-200' : 'bg-[#082024] border-[#153e46]'}`}>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-emerald-300 uppercase">
                      {t('সর্বমোট জিকির', 'إجمالي الذكر', 'Total Dhikr')}
                    </div>
                    <div className="text-xl font-black font-mono tabular-nums text-[var(--app-primary,#006A4E)] dark:text-amber-300 mt-0.5">
                      {formatNum(
                        accountReportRange === '10years'
                          ? Math.max(lifetimeTotalCount, accountReportData.totalDhikrSum)
                          : accountReportData.totalDhikrSum
                      )}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl border text-center ${isDay ? 'bg-white border-slate-200' : 'bg-[#082024] border-[#153e46]'}`}>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-emerald-300 uppercase">
                      {t('ফরজ নামাজ', 'الصلوات المفروضة', 'Fardh Salah')}
                    </div>
                    <div className="text-xl font-black font-mono tabular-nums text-teal-600 dark:text-emerald-400 mt-0.5">
                      {formatNum(accountReportData.prayerStats.fardhTotal)}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl border text-center ${isDay ? 'bg-white border-slate-200' : 'bg-[#082024] border-[#153e46]'}`}>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-emerald-300 uppercase">
                      {t('কুরআন তিলাওয়াত', 'تلاوة القرآن', 'Quran Pages')}
                    </div>
                    <div className="text-xl font-black font-mono tabular-nums text-blue-600 dark:text-blue-400 mt-0.5">
                      {formatNum(accountReportData.totalQuranPagesSum)}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl border text-center ${isDay ? 'bg-white border-slate-200' : 'bg-[#082024] border-[#153e46]'}`}>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-emerald-300 uppercase">
                      {t('গড় আমল স্কোর', 'معدل الإنجاز', 'Avg Score')}
                    </div>
                    <div className="text-xl font-black font-mono tabular-nums text-purple-600 dark:text-purple-400 mt-0.5">
                      {formatNum(accountReportData.avgCompletionRate)}%
                    </div>
                  </div>
                </div>

                {/* Embedded Visual Charts Dashboard */}
                <div ref={accountChartsRef} className="space-y-4">
                  <HistoryChartsDashboard
                    reportData={accountReportData}
                    allLogs={accountAllLogs}
                    selectedRange={accountReportRange}
                    themeMode={themeMode}
                    selectedLanguage={selectedLanguage}
                    liveZikrs={zikrs}
                    historySessions={historySessions}
                    masterTotal={lifetimeTotalCount}
                  />
                </div>

                {/* Export Controls (PNG / CSV / PDF) */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleAccountDownloadPng}
                    disabled={isCapturingAccountPng}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer active:scale-95 disabled:opacity-50 ${
                      isDay
                        ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                        : 'bg-[#082024] hover:bg-[#0d2d34] border-[#153e46] text-emerald-300'
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">
                      {isCapturingAccountPng ? t('তৈরি হচ্ছে...', 'جاري...', 'Saving...') : t('চার্ট PNG', 'صورة PNG', 'Chart PNG')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAccountDownloadCsv}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer active:scale-95 ${
                      isDay
                        ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                        : 'bg-[#082024] hover:bg-[#0d2d34] border-[#153e46] text-emerald-300'
                    }`}
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                    <span className="truncate">{t('CSV ডাটা', 'ملف CSV', 'Export CSV')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAccountDownloadPdf}
                    disabled={isGeneratingAccountPdf}
                    className="py-2.5 px-3 rounded-xl bg-[var(--app-primary,#006A4E)] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer active:scale-95 disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {isGeneratingAccountPdf ? t('তৈরি হচ্ছে...', 'جاري...', 'PDF...') : t('PDF রিপোর্ট', 'تقرير PDF', 'PDF Report')}
                    </span>
                  </button>
                </div>
              </div>

              {/* MENU OPTIONS LIST */}
              <div
                className={`rounded-2xl border shadow-sm divide-y overflow-hidden ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] divide-[var(--app-border,#cbe6d8)]/70 text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] divide-[var(--app-dark-border,#184850)] text-white'
                }`}
              >
                {/* App Settings Quick Entry inside Profile List */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('settings');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`w-full p-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                    isDay ? 'hover:bg-[var(--app-surface-soft,#e9f6ef)]/60' : 'hover:bg-[var(--app-dark-surface-soft,#0c3138)]/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-[#006A4E] dark:text-emerald-400 flex items-center justify-center">
                      <Settings className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">
                        {t('অ্যাপ সেটিংস ও ভাষা', 'إعدادات التطبيق واللغة', 'App Settings & Language')}
                      </div>
                      <div className={`text-[11px] ${isDay ? 'text-slate-600' : 'text-emerald-200/80'}`}>
                        {t(
                          'ভাষা, থিম, অডিও ভয়েস, ব্যাকআপ ও রিসেট',
                          'اللغة، المظهر، الصوت، النسخ الاحتياطي وإعادة الضبط',
                          'Language, themes, voice reciter, backup & reset'
                        )}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>

                {/* Bookmark */}
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenSaved) {
                      onOpenSaved();
                    } else {
                      setActiveSubModal('bookmarks');
                    }
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`w-full p-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                    isDay ? 'hover:bg-slate-50' : 'hover:bg-teal-950/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Bookmark className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t('বুকমার্ক', 'العلامات المرجعية', 'Bookmarks')}</div>
                      <div className={`text-[11px] ${isDay ? 'text-slate-700 font-semibold' : 'text-emerald-200/80'}`}>
                        {t(
                          'সংরক্ষিত সূরা, আয়াত, হাদিস ও দোয়া',
                          'السور والآيات والأحاديث والأدعية المحفوظة',
                          'Saved Surahs, Ayahs, Hadith & Duas'
                        )}
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-mono font-black ${isDay ? 'text-slate-800' : 'text-slate-300'}`}>
                    {t('৫টি', '٥ عناصر', '5 items')}
                  </span>
                </button>

                {/* Downloaded Books */}
                <button
                  onClick={() => {
                    setActiveSubModal('downloads');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`w-full p-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                    isDay ? 'hover:bg-slate-50' : 'hover:bg-teal-950/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t('ডাউনলোডকৃত কিতাব', 'الكتب المحملة', 'Downloaded Books')}</div>
                      <div className={`text-[11px] ${isDay ? 'text-slate-700 font-semibold' : 'text-emerald-200/80'}`}>
                        {t(
                          'অফলাইন কিতাব ও লাইব্রেরি পিডিএফ',
                          'كتب القراءة دون اتصال ومكتبة PDF',
                          'Offline books & library PDF'
                        )}
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-mono font-black ${isDay ? 'text-slate-800' : 'text-slate-300'}`}>
                    {t('৩টি কিতাব', '٣ كتب', '3 books')}
                  </span>
                </button>

                {/* Feedback */}
                <button
                  onClick={() => {
                    setActiveSubModal('feedback');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`w-full p-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                    isDay ? 'hover:bg-slate-50' : 'hover:bg-teal-950/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t('মতামত ও ফিডব্যাক', 'الملاحظات والتواصل', 'Feedback')}</div>
                      <div className={`text-[11px] ${isDay ? 'text-slate-700 font-semibold' : 'text-emerald-200/80'}`}>
                        {t(
                          'হোয়াটসঅ্যাপ (০১৫৬৭৯৬৩৪৭১) বা ইমেইলে মতামত জানান',
                          'أرسل ملاحظاتك عبر واتساب (01567963471) أو البريد الإلكتروني',
                          'Share feedback via WhatsApp (01567963471) or Email'
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">💬</span>
                </button>

                {/* Admin Dashboard (Exclusively visible ONLY to mdmursalineparvez@gmail.com WHEN SIGNED IN) */}
                {onOpenAdminPanel &&
                  Boolean(
                    userProfile.isSignedIn &&
                    (userProfile.emailOrPhone || '').toLowerCase().trim() === 'mdmursalineparvez@gmail.com'
                  ) && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenAdminPanel();
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`w-full p-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                      isDay ? 'hover:bg-amber-50/70' : 'hover:bg-amber-950/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                        <ShieldAlert className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
                          <span>{t('অ্যাডমিন ড্যাশবোর্ড', 'لوحة تحكم المشرف', 'Admin Dashboard')}</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-900 uppercase font-black">
                            {t('সুপার অ্যাডমিন', 'المشرف العام', 'Super Admin')}
                          </span>
                        </div>
                        <div className={`text-[11px] ${isDay ? 'text-slate-700 font-semibold' : 'text-emerald-200/80'}`}>
                          {t(
                            'লাইভ ডিভাইস, ইউজার ও জিকির রিপোর্ট',
                            'تقارير الأجهزة والمستخدمين والأذكار المباشرة',
                            'Live devices, users & Zikr reports'
                          )}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-amber-500" />
                  </button>
                )}

                {/* Logout */}
                {userProfile.isSignedIn && (
                  <button
                    onClick={() => {
                      setActiveSubModal('logout_confirm');
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`w-full p-3.5 flex items-center justify-between text-left transition cursor-pointer ${
                      isDay ? 'hover:bg-rose-50/70' : 'hover:bg-rose-950/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                        <LogOut className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-rose-600 dark:text-rose-400">
                          {t('লগআউট', 'تسجيل الخروج', 'Logout')}
                        </div>
                        <div className={`text-[11px] ${isDay ? 'text-slate-700 font-semibold' : 'text-emerald-200/80'}`}>
                          {t('অ্যাকাউন্ট থেকে লগআউট করুন', 'تسجيل الخروج من الحساب', 'Sign out of your account')}
                        </div>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </>
          )}

          {/* TAB 2: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* 0. Profile & Account Summary Card (Moved inside Settings) */}
              <button
                type="button"
                onClick={() => {
                  setActiveTab('profile');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`w-full p-4 rounded-2xl border shadow-sm flex items-center justify-between gap-3 text-left transition active:scale-[0.99] cursor-pointer ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] hover:bg-[var(--app-surface-soft,#e9f6ef)]/60 border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] hover:bg-[var(--app-dark-surface-soft,#13404a)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[var(--app-primary,#006A4E)] shadow-xs shrink-0 bg-[var(--app-surface-soft,#e9f6ef)] dark:bg-emerald-950 flex items-center justify-center">
                    {userProfile?.isSignedIn && hasOfflineSafePhoto ? (
                      <img
                        src={offlineSafePhotoSrc}
                        alt={userProfile.name}
                        className="w-full h-full object-cover"
                        onError={handleOfflinePhotoError}
                      />
                    ) : (
                      <User className="w-5 h-5 text-[var(--app-primary,#006A4E)] dark:text-emerald-300" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm truncate">
                        {userProfile?.isSignedIn ? (userProfile.name || t('ব্যবহারকারী', 'مستخدم', 'User')) : t('প্রোফাইল ও অ্যাকাউন্ট', 'الملف الشخصي والحساب', 'Profile & Account')}
                      </span>
                      {userProfile?.isSignedIn && (
                        <span className="p-0.5 rounded-full bg-[var(--app-primary,#006A4E)] text-white shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <p className={`text-xs truncate ${isDay ? 'text-slate-600' : 'text-emerald-200/80'}`}>
                      {userProfile?.isSignedIn
                        ? (userProfile.emailOrPhone || t('ভেরিফায়েড জিকির+ অ্যাকাউন্ট', 'حساب Zikr+ موثق', 'Verified Zikr+ Account'))
                        : t('সাইন-ইন, ক্লাউড সিঙ্ক ও বুকমার্ক', 'تسجيل الدخول والمزامنة السحابية والعلامات', 'Sign in, Cloud Sync & Bookmarks')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-[var(--app-primary,#006A4E)] dark:text-emerald-400 shrink-0">
                  <span>{userProfile?.isSignedIn ? t('প্রোফাইল', 'الملف الشخصي', 'Profile') : t('সাইন ইন', 'تسجيل الدخول', 'Sign In')}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>

              {/* 1. Language Selection (14 World Languages) */}
              <div
                className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[var(--app-primary,#006A4E)] dark:text-emerald-400" />
                    <span>{SETTINGS_UI.appLanguage[selectedLanguage] || 'App Language'}</span>
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                    isDay 
                      ? 'bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)] border-[var(--app-border,#cbe6d8)] font-extrabold'
                      : 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
                  }`}>
                    {SUPPORTED_LANGUAGES.find((l) => l.code === selectedLanguage)?.nativeName || selectedLanguage}
                  </span>
                </div>
                <p className={`text-xs font-bold leading-relaxed ${
                  isDay ? 'text-[var(--app-primary,#006A4E)]' : 'text-emerald-200/90'
                }`}>
                  {SETTINGS_UI.languageDesc[selectedLanguage] ||
                    'আরবি হরফ ব্যতীত সকল মেনু, অনুবাদ ও নির্দেশিকা স্বয়ংক্রিয়ভাবে পরিবর্তিত হবে'}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                  {SUPPORTED_LANGUAGES.map((langItem) => {
                    const isSelected = selectedLanguage === langItem.code;
                    return (
                      <button
                        key={langItem.code}
                        type="button"
                        onClick={() => {
                          if (onSelectLanguage) onSelectLanguage(langItem.code);
                          if (soundEnabled) soundHaptics.playTap();
                        }}
                        className={`p-2.5 rounded-xl border text-left transition active:scale-95 cursor-pointer flex items-center justify-between gap-1.5 ${
                          isSelected
                            ? 'bg-[var(--app-primary,#006A4E)] text-white border-[var(--app-primary-dark,#00523c)] shadow-md ring-2 ring-[var(--app-primary-light,#6ee7b7)]/50 font-bold'
                            : isDay
                            ? 'bg-[var(--app-canvas,#f3faf6)] hover:bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)] text-slate-900 font-bold'
                            : 'bg-[var(--app-dark-canvas,#092226)] hover:bg-[var(--app-dark-surface-soft,#133941)] border-[var(--app-dark-border,#184850)] text-emerald-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xl shrink-0">{langItem.flag}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate leading-tight">
                              {langItem.nativeName}
                            </div>
                            <div className={`text-[10px] truncate ${isDay ? 'text-slate-600 font-semibold' : 'opacity-75'}`}>
                              {langItem.label}
                            </div>
                          </div>
                        </div>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-white text-[var(--app-primary,#006A4E)] flex items-center justify-center shrink-0 shadow-xs">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* App Install */}
              <div
                className={`p-4 rounded-2xl border shadow-md space-y-3 ${
                  isDay
                    ? 'bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-gradient-to-r from-[var(--app-dark-canvas,#07242a)] via-[var(--app-dark-surface,#0c333a)] to-[var(--app-dark-surface-soft,#0f3d46)] border-[var(--app-dark-border,#1f5c68)] text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--app-primary,#006A4E)] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`font-extrabold text-sm ${isDay ? 'text-slate-900' : 'text-white'}`}>
                      {t('মোবাইলে Zikr+ অ্যাপ ইনস্টল', 'تثبيت تطبيق Zikr+ على الهاتف', 'Install Zikr+ App on Mobile')}
                    </h4>
                    <p className={`text-[11px] font-semibold ${isDay ? 'text-[var(--app-ink,#0d2e24)]' : 'text-emerald-200/90'}`}>
                      {t(
                        'আলাদা কোনো APK ডাউনলোড ছাড়াই Chrome থেকে ১-ক্লিকে ইনস্টল হয়।',
                        'ثبّته بنقرة واحدة من Chrome دون تنزيل APK خارجي.',
                        'Install in 1 click directly from Chrome without any separate APK download.'
                      )}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleInstallApp}
                  disabled={isInstalling}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#00523c)] text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition cursor-pointer active:scale-98"
                >
                  <Download className="w-4 h-4" />
                  <span>{isInstalled
                    ? t('অ্যাপটি ইনস্টল আছে ✓ (নির্দেশিকা দেখুন)', 'التطبيق مثبّت ✓ (عرض الدليل)', 'App Installed ✓ (View Guide)')
                    : t('অ্যাপ ইনস্টল করুন', 'تثبيت التطبيق', 'Install App')}</span>
                </button>

                {onOpenStandaloneModal && (
                  <button
                    type="button"
                    onClick={onOpenStandaloneModal}
                    className={`w-full py-2 px-3 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isDay
                        ? 'border-[var(--app-border,#cbe6d8)] text-[var(--app-primary,#006A4E)] hover:bg-[var(--app-surface,#fafdfb)]'
                        : 'border-[var(--app-dark-border,#1f5c68)] text-emerald-300 hover:bg-white/5'
                    }`}
                  >
                    <span>
                      {t(
                        '📱 অ্যাপ ও অফলাইন প্যাকেজ তথ্য',
                        '📱 معلومات التطبيق والحزمة دون اتصال',
                        '📱 App & Offline Package Info'
                      )}
                    </span>
                  </button>
                )}

                {installFeedback && (
                  <div className="p-2 rounded-xl text-center text-xs font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                    {installFeedback}
                  </div>
                )}
              </div>

              {/* Smart App Widgets Studio Entry (Inside Account > Settings) */}
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  if (onOpenWidgets) {
                    onOpenWidgets();
                  } else {
                    onNavigateModule('home_widgets');
                    if (!embedded) onClose();
                  }
                }}
                className={`w-full p-4 rounded-2xl border shadow-sm flex items-center justify-between gap-3 text-left transition active:scale-[0.99] cursor-pointer ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] hover:bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] hover:bg-[var(--app-dark-surface-soft,#133d46)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-500 flex items-center justify-center shrink-0">
                    <LayoutGrid className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-extrabold text-sm truncate ${isDay ? 'text-slate-900' : 'text-white'}`}>
                        {t('স্মার্ট অ্যাপ উইজেট স্টুডিও', 'استوديو الودجات الذكية', 'Smart App Widgets Studio')}
                      </span>
                      <span className="text-[10px] font-bold text-amber-600 dark:text-amber-300 shrink-0">
                        {t('৪টি স্লিম উইজেট', '٤ ودجات', '4 Slim')}
                      </span>
                    </div>
                    <p className={`text-[11px] truncate mt-0.5 ${isDay ? 'text-slate-600' : 'text-emerald-200/80'}`}>
                      {t(
                        'স্লিম ৫ ওয়াক্ত বার, ত্রি-ক্যালেন্ডার, পিন উইজেট ও অফলাইন HTML এক্সপোর্ট',
                        'شريط الصلوات الخمس، التقويم الهجري، وتصدير الودجت',
                        'Slim 5-waqt bar, tri-calendar, pin to app & offline HTML widget'
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-[var(--app-primary,#006A4E)] dark:text-emerald-400 shrink-0">
                  <span>{t('খুলুন', 'فتح', 'Open')}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>

              {/* Theme Switcher */}
              <div
                className={`p-4 rounded-2xl border shadow-sm space-y-2.5 ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>{t('থিম মোড', 'وضع المظهر', 'Theme Mode')}</span>
                  </span>
                  <span className={`text-xs font-bold ${isDay ? 'text-amber-700 font-black' : 'text-emerald-400'}`}>
                    {isDay ? t('দিন ☀️', 'نهار ☀️', 'Day ☀️') : t('রাত 🌙', 'ليل 🌙', 'Night 🌙')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isDay && onToggleThemeMode) onToggleThemeMode();
                    }}
                    className={`min-h-[42px] py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      isDay
                        ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-sm font-black'
                        : 'bg-[var(--app-dark-canvas,#092226)] text-slate-300 border-[var(--app-dark-border,#184850)]'
                    }`}
                  >
                    {SETTINGS_UI.dayMode[selectedLanguage] || '☀️ Day Mode'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isDay && onToggleThemeMode) onToggleThemeMode();
                    }}
                    className={`min-h-[42px] py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      !isDay
                        ? 'bg-[var(--app-primary,#006A4E)] text-white border-[var(--app-primary-light,#6ee7b7)] shadow-sm font-black'
                        : 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-slate-800 border-[var(--app-border,#cbe6d8)]'
                    }`}
                  >
                    {SETTINGS_UI.nightMode[selectedLanguage] || '🌙 Night Mode'}
                  </button>
                </div>
              </div>

              {/* Voice Reciter Selection */}
              <div
                className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{t('অডিও তেলাওয়াত কণ্ঠ নির্বাচন', 'اختيار صوت التلاوة', 'Voice Recitation Gender')}</span>
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                    isDay
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                      : 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30'
                  }`}>
                    {voiceGender === 'female' ? t('👩 নারী কণ্ঠ', '👩 صوت نسائي', '👩 Female') : t('👨 পুরুষ কণ্ঠ', '👨 صوت رجالي', '👨 Male')}
                  </span>
                </div>
                <p className={`text-xs ${isDay ? 'text-slate-600' : 'text-emerald-200/80'}`}>
                  {t(
                    'দোআ, হজ ও ওমরাহ তেলাওয়াতের জন্য পুরুষ কণ্ঠ (গভীর) বা নারী কণ্ঠ (সুমধুর) নির্বাচন করুন',
                    'اختر الصوت الرجالي أو النسائي لتلاوة الأدعية ومناسك الحج والعمرة',
                    'Choose Male baritone or Female melodious voice for prayer recitation'
                  )}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-700 w-full sm:w-auto justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (onUpdateVoiceGender) onUpdateVoiceGender('male');
                        playVoiceSampleForGender('male');
                      }}
                      className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        voiceGender !== 'female'
                          ? 'bg-emerald-600 text-white shadow ring-1 ring-emerald-400'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>👨</span>
                      <span>{t('পুরুষ কণ্ঠ', 'رجالي', 'Male')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (onUpdateVoiceGender) onUpdateVoiceGender('female');
                        playVoiceSampleForGender('female');
                      }}
                      className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        voiceGender === 'female'
                          ? 'bg-teal-600 text-white shadow ring-1 ring-teal-400'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>👩</span>
                      <span>{t('নারী কণ্ঠ', 'نسائي', 'Female')}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handlePlayVoiceSample}
                    className={`w-full sm:w-auto px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition active:scale-95 cursor-pointer ${
                      isPlayingSample
                        ? 'bg-amber-600 text-white border-amber-500 animate-pulse'
                        : isDay
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                        : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60'
                    }`}
                  >
                    {isPlayingSample ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>{t('থামুন', 'إيقاف', 'Stop Sample')}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{t('কণ্ঠ শুনুন', 'استمع للصوت', 'Test Voice')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Appearance Theme Selection (Syncs Entire App Day + Night Colors) */}
              {onUpdateSettings && (
                <div
                  className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                    isDay
                      ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                      : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Palette className="w-4 h-4 text-[var(--app-primary,#006A4E)] dark:text-emerald-400" />
                    <span>{SETTINGS_UI.themeTitle[selectedLanguage] || 'Appearance Theme'}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {appearanceThemes.map((th) => {
                      const isSelected = (appSettings?.theme || 'emerald') === th.id;
                      return (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => {
                            onUpdateSettings({ theme: th.id });
                            if (soundEnabled) soundHaptics.playTap();
                          }}
                          className="p-3 rounded-2xl border text-left transition flex items-center gap-3 cursor-pointer active:scale-[0.98]"
                          style={{
                            backgroundColor: isDay
                              ? isSelected
                                ? th.softBg
                                : th.cardBg
                              : isSelected
                              ? th.darkSurfaceSoft
                              : th.darkSurface,
                            borderColor: isDay
                              ? isSelected
                                ? th.primary
                                : th.border
                              : isSelected
                              ? th.primaryLight
                              : th.darkBorder,
                            boxShadow: isSelected ? `0 0 0 2px ${th.primary}35` : undefined,
                          }}
                        >
                          <div
                            className="w-8 h-8 rounded-xl shrink-0 border flex items-center justify-center"
                            style={{ backgroundColor: th.primary, borderColor: th.primaryDark }}
                          >
                            {isSelected && <Check className="w-4 h-4 text-white stroke-[2.8]" />}
                          </div>
                          <div className="min-w-0">
                            <div
                              className="text-xs font-extrabold truncate"
                              style={{ color: isDay ? th.ink : '#f8fafc' }}
                            >
                              {selectedLanguage === 'bn' ? th.nameBn : th.nameEn}
                            </div>
                            <div
                              className={`text-[10px] leading-tight line-clamp-1 ${
                                isDay ? 'text-slate-600' : 'text-slate-300'
                              }`}
                            >
                              {selectedLanguage === 'bn' ? th.descBn : th.descEn}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Feedback & Sensory Controls (Audio, Haptics, Screen Wake Lock) */}
              <div
                className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  <SlidersHorizontal className="w-4 h-4 text-[var(--app-primary,#006A4E)] dark:text-emerald-400" />
                  <span>{SETTINGS_UI.audioHaptics[selectedLanguage] || 'Feedback & Sensory Controls'}</span>
                </div>

                <div className={`divide-y text-xs ${isDay ? 'divide-[var(--app-border,#cbe6d8)]/60' : 'divide-[var(--app-dark-border,#184850)]'}`}>
                  {/* Bead Click Audio Toggle */}
                  {onToggleSound && (
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm">
                          {SETTINGS_UI.soundLabel[selectedLanguage] || 'Bead Click Audio'}
                        </div>
                        <div className={`text-[11px] ${isDay ? 'text-slate-600' : 'text-emerald-200/75'}`}>
                          {SETTINGS_UI.soundDesc[selectedLanguage] || 'Synthesized acoustic wooden bead click on every count'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onToggleSound}
                        className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out cursor-pointer shrink-0 ${
                          soundEnabled ? 'bg-[var(--app-primary,#006A4E)]' : 'bg-slate-400 dark:bg-slate-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${
                            soundEnabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  )}

                  {/* Tactile Vibration Toggle */}
                  {onToggleVibration && (
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm">
                          {SETTINGS_UI.vibrationLabel[selectedLanguage] || 'Tactile Vibration Haptics'}
                        </div>
                        <div className={`text-[11px] ${isDay ? 'text-slate-600' : 'text-emerald-200/75'}`}>
                          {SETTINGS_UI.vibrationDesc[selectedLanguage] || 'Soft pulse feedback on tap, milestone chords for targets'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onToggleVibration}
                        className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out cursor-pointer shrink-0 ${
                          vibrationEnabled ? 'bg-[var(--app-primary,#006A4E)]' : 'bg-slate-400 dark:bg-slate-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${
                            vibrationEnabled ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  )}

                  {/* Keep Screen Awake (Wake Lock) */}
                  {onUpdateSettings && (
                    <div className="py-2.5 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm">
                          {SETTINGS_UI.wakeLockLabel[selectedLanguage] || 'Keep Screen Awake (Wake Lock)'}
                        </div>
                        <div className={`text-[11px] ${isDay ? 'text-slate-600' : 'text-emerald-200/75'}`}>
                          {SETTINGS_UI.wakeLockDesc[selectedLanguage] || 'Prevents phone display from sleeping while reciting'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onUpdateSettings({ screenAwake: !(appSettings?.screenAwake) })}
                        className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 ease-in-out cursor-pointer shrink-0 ${
                          appSettings?.screenAwake ? 'bg-[var(--app-primary,#006A4E)]' : 'bg-slate-400 dark:bg-slate-700'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${
                            appSettings?.screenAwake ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Export & Data Backup (PDF Report, Backup JSON, Restore JSON) */}
              <div
                className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                  isDay
                    ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900'
                    : 'bg-[var(--app-dark-surface,#0f343c)] border-[var(--app-dark-border,#1c5763)] text-white'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  <FileText className="w-4 h-4 text-[var(--app-primary,#006A4E)] dark:text-emerald-400" />
                  <span>{SETTINGS_UI.dataBackup[selectedLanguage] || 'Export & Data Backup'}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {onExportPdf && (
                    <button
                      type="button"
                      onClick={onExportPdf}
                      className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer ${
                        isDay
                          ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] border-[var(--app-border,#cbe6d8)] text-[var(--app-primary,#006A4E)]'
                          : 'bg-[var(--app-dark-surface-soft,#0c3138)] hover:bg-[var(--app-dark-border)]/40 border-[var(--app-dark-border,#184850)] text-emerald-200'
                      }`}
                    >
                      <FileText className="w-4 h-4 text-amber-500" />
                      <span>{SETTINGS_UI.exportPdf[selectedLanguage] || 'Export PDF'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onExportBackupJson || handleDefaultExportBackup}
                    className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer ${
                      isDay
                        ? 'bg-[var(--app-canvas,#f3faf6)] hover:bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)] text-slate-800'
                        : 'bg-[var(--app-dark-canvas,#092226)] hover:bg-[var(--app-dark-surface-soft,#123840)] border-[var(--app-dark-border,#184850)] text-slate-200'
                    }`}
                  >
                    <Download className="w-4 h-4 text-[var(--app-primary-mid,#059669)]" />
                    <span>{SETTINGS_UI.backupJson[selectedLanguage] || 'Backup JSON'}</span>
                  </button>

                  <label
                    className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer ${
                      isDay
                        ? 'bg-[var(--app-canvas,#f3faf6)] hover:bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)] text-slate-800'
                        : 'bg-[var(--app-dark-canvas,#092226)] hover:bg-[var(--app-dark-surface-soft,#123840)] border-[var(--app-dark-border,#184850)] text-slate-200'
                    }`}
                  >
                    <Upload className="w-4 h-4 text-[var(--app-primary,#006A4E)]" />
                    <span>{SETTINGS_UI.restoreJson[selectedLanguage] || 'Restore JSON'}</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          if (onImportBackupJson) onImportBackupJson(file);
                          else handleDefaultImportBackup(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Data Reset Controls (Danger Zone) */}
              {(onResetAllCounters || onRestoreDefaults) && (
                <div
                  className={`p-4 rounded-2xl border shadow-sm space-y-3 ${
                    isDay ? 'bg-rose-50/60 border-rose-200 text-slate-900' : 'bg-[#1a1114] border-red-900/50 text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-rose-600 dark:text-red-400">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{SETTINGS_UI.dangerZone[selectedLanguage] || 'Data Reset Controls'}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onResetAllCounters && (
                      <button
                        type="button"
                        onClick={onResetAllCounters}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition active:scale-95 cursor-pointer flex items-center gap-1.5 ${
                          isDay
                            ? 'bg-rose-600 hover:bg-rose-700 border-rose-700 text-white'
                            : 'bg-red-950/70 hover:bg-red-900 border-red-800/60 text-red-200'
                        }`}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{SETTINGS_UI.resetCounters[selectedLanguage] || 'Reset All Counters to 0'}</span>
                      </button>
                    )}

                    {onRestoreDefaults && (
                      <button
                        type="button"
                        onClick={onRestoreDefaults}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition active:scale-95 cursor-pointer ${
                          isDay
                            ? 'bg-[var(--app-surface,#fafdfb)] hover:bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)] text-slate-800'
                            : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                        }`}
                      >
                        {SETTINGS_UI.restoreAzkar[selectedLanguage] || 'Restore Default Azkar'}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* App Edition & Living Release Chronicle */}
              <AppVersionChronicle
                compact
                themeMode={themeMode}
                selectedLanguage={selectedLanguage}
                soundEnabled={soundEnabled}
                deviceModel={userProfile.deviceModel || 'Android Phone'}
                osVersion={userProfile.osVersion || 'Android 10'}
                locationLabel={userProfile.location || 'Asia/Dhaka'}
              />

              {/* Onboarding Welcome Screen Preview Trigger */}
              {onOpenWelcomeScreen && (
                <div
                  className={`p-4 rounded-2xl border text-xs space-y-2 ${
                    isDay
                      ? 'bg-[var(--app-surface-soft,#e9f6ef)]/70 border-[var(--app-border,#cbe6d8)] text-slate-900'
                      : 'bg-[var(--app-dark-surface,#082830)] border-[var(--app-dark-border,#184850)] text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-extrabold text-xs text-[var(--app-primary,#006A4E)] dark:text-emerald-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t('প্রথম ডাউনলোড ওয়েলকাম স্ক্রিন', 'شاشة الترحيب الأولى', 'First Download Welcome Screen')}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/70 mt-0.5">
                        {t(
                          'অ্যাপ ইন্সটলের পর প্রদর্শিত নান্দনিক পূর্ণাঙ্গ সাইন-ইন ইন্টারফেস',
                          'شاشة الترحيب وتسجيل الدخول المعروضة عند أول تشغيل للتطبيق',
                          'Show the initial onboarding & sign-in screen'
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenWelcomeScreen();
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#00523c)] text-white font-bold text-xs shadow-xs transition active:scale-95 cursor-pointer shrink-0"
                    >
                      {t('স্ক্রিন দেখুন', 'معاينة', 'Preview')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ----------------- SUB-MODAL: CREATIVE SIGN-IN & LOGIN FLOW (MATCHING REFERENCE UI) ----------------- */}
        {activeSubModal === 'verified_auth' && (
          <div
            className={`fixed inset-0 z-[120] w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-300 ${
              isDay
                ? 'bg-gradient-to-br from-sky-100 via-teal-50 to-blue-100 text-slate-800'
                : 'bg-gradient-to-br from-[#041014] via-[#07252c] to-[#051417] text-white'
            }`}
          >
            <div className="w-full h-full flex flex-col overflow-hidden max-w-md mx-auto relative px-4 py-6">
              {/* Top Bar with Back Arrow */}
              <div className="flex items-center justify-between pb-4 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (verificationStep === 'otp') {
                      setVerificationStep('input');
                    } else if (authFlowMode === 'profile_setup' && profileSetupStep > 1) {
                      setProfileSetupStep((s) => (s - 1) as any);
                    } else {
                      setActiveSubModal('none');
                      setVerificationStep('input');
                      setOtpErrorMessage(null);
                    }
                  }}
                  className="w-10 h-10 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white shadow-sm flex items-center justify-center text-slate-700 dark:text-white transition active:scale-95 cursor-pointer"
                  aria-label="Back"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {authFlowMode === 'profile_setup' && (
                  <div className="text-xs font-bold px-3 py-1 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
                    {t(`০${profileSetupStep} অব ০৩`, `0${profileSetupStep} of 03`, `0${profileSetupStep} of 03`)}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setActiveSubModal('none');
                    setVerificationStep('input');
                    setOtpErrorMessage(null);
                  }}
                  className="w-10 h-10 rounded-full bg-white/80 dark:bg-white/10 hover:bg-white shadow-sm flex items-center justify-center text-slate-700 dark:text-white transition active:scale-95 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Form Body */}
              <div className="flex-1 overflow-y-auto space-y-5 pb-8 pt-2">
                {verificationStep === 'success' ? (
                  <div className="text-center py-12 space-y-4 animate-in zoom-in-95">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center border-4 border-emerald-500 shadow-xl">
                      <Check className="w-10 h-10 stroke-[3]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        {t('সফলভাবে লগইন হয়েছে!', 'تم تسجيل الدخول بنجاح!', 'Successfully Signed In!')}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-teal-200 mt-1">
                        {cloudSyncMessage || t('আপনার অ্যাকাউন্ট সিঙ্ক করা হয়েছে...', 'تم مزامنة حسابك...', 'Your account is synced...')}
                      </p>
                    </div>
                  </div>
                ) : verificationStep === 'otp' ? (
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                        {t('সিকিউরিটি কোড দিন 🔐', 'أدخل رمز الأمان 🔐', 'Enter Security Code 🔐')}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-teal-200">
                        {t(
                          `আপনার ইমেইলে (${maskedTargetDisplay || inputEmail}) প্রেরিত ৬-সংখ্যার কোডটি লিখুন।`,
                          `أدخل رمز الـ ٦ أرقام المرسل إلى بريدك.`,
                          `Enter the 6-digit code sent to your email.`
                        )}
                      </p>
                    </div>

                    <div className="flex justify-between gap-2 pt-2">
                      {[0, 1, 2, 3, 4, 5].map((idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpInputsRef.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={otpDigits[idx]}
                          onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          className="w-12 h-14 text-center text-xl font-mono font-black rounded-2xl bg-white dark:bg-[#06191f] border-2 border-sky-300 dark:border-teal-700 text-slate-900 dark:text-white shadow-sm focus:outline-none focus:border-sky-500 transition"
                        />
                      ))}
                    </div>

                    {otpErrorMessage && (
                      <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold">
                        {otpErrorMessage}
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={isVerifying || otpDigits.join('').length < 6}
                      onClick={handleConfirmOtp}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer disabled:opacity-50"
                    >
                      {isVerifying ? <RefreshCw className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                      <span>{t('ভেরিফাই করুন', 'تحقق', 'Verify Code')}</span>
                    </button>
                  </div>
                ) : authFlowMode === 'profile_setup' ? (
                  <div className="space-y-4 animate-in fade-in">
                    <div className="space-y-1">
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                        {t('প্রোফাইল সেটআপ ✨', 'إعداد الملف الشخصي ✨', 'Profile Setup ✨')}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-teal-200">
                        {t('আপনার ব্যক্তিগত বিবরণ দিয়ে প্রোফাইল সাজান', 'أضف تفاصيلك الشخصية', 'Add your details to customize profile')}
                      </p>
                    </div>

                    <div className="flex flex-col items-center justify-center py-2">
                      <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-sky-500 to-blue-600 shadow-lg">
                        <img
                          src={editPhotoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                          alt="Avatar"
                          className="w-full h-full rounded-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="absolute bottom-0 right-0 p-2 rounded-full bg-sky-600 text-white shadow-md hover:bg-sky-500 cursor-pointer"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (evt) => {
                              if (evt.target?.result) setEditPhotoUrl(evt.target.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                        {t('পূর্ণ নাম *', 'الاسم الكامل *', 'Full Name *')}
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          value={inputName || editName}
                          onChange={(e) => {
                            setInputName(e.target.value);
                            setEditName(e.target.value);
                          }}
                          placeholder={t('যেমন: Mursaline Parvez', 'مثل: Mursaline Parvez', 'e.g. Mursaline Parvez')}
                          className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] pl-10 pr-4 py-3 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                        {t('মোবাইল নম্বর', 'رقم الهاتف', 'Phone Number')}
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={selectedCountryCode}
                          onChange={(e) => setSelectedCountryCode(e.target.value)}
                          className="rounded-2xl bg-white/90 dark:bg-[#06191f] px-3 py-3 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.flag} {c.code}
                            </option>
                          ))}
                        </select>
                        <div className="relative flex-1">
                          <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                          <input
                            type="tel"
                            value={inputPhone}
                            onChange={(e) => setInputPhone(e.target.value)}
                            placeholder="01712345678"
                            className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] pl-10 pr-4 py-3 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                          {t('লিঙ্গ', 'الجنس', 'Gender')}
                        </label>
                        <select
                          value={profileGender}
                          onChange={(e) => setProfileGender(e.target.value)}
                          className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] px-3.5 py-3 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none cursor-pointer"
                        >
                          <option value="Male">{t('পুরুষ', 'ذكر', 'Male')}</option>
                          <option value="Female">{t('মহিলা', 'أنثى', 'Female')}</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                          {t('জন্ম তারিখ', 'تاريخ الميلاد', 'Date of Birth')}
                        </label>
                        <input
                          type="date"
                          value={profileDob}
                          onChange={(e) => setProfileDob(e.target.value)}
                          className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] px-3.5 py-3 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    {otpErrorMessage && (
                      <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500" />
                        <span>{otpErrorMessage}</span>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={isVerifying}
                      onClick={() => {
                        handleInstantPasswordAuth();
                      }}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer mt-4 disabled:opacity-50"
                    >
                      {isVerifying ? <RefreshCw className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                      <span>{t('সম্পন্ন করুন (Complete)', 'إنهاء', 'Complete Setup')}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 animate-in fade-in">
                    <div className="space-y-1">
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{t('Hello there', 'مرحباً', 'Hello there')}</span>
                        <span className="inline-block animate-bounce">👋</span>
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-teal-200 font-medium">
                        {authFlowMode === 'signin'
                          ? t('আপনার অ্যাকাউন্টে প্রবেশ করতে ইমেইল ও পাসওয়ার্ড দিন বা Google বেছে নিন', 'أدخل بريدك وكلمة المرور لتسجيل الدخول أو اختر Google', 'Please enter your email & password or choose a Gmail via Google')
                          : t('নতুন অ্যাকাউন্ট খুলতে ইমেইল ও পাসওয়ার্ড দিন (১ ধাপেই সম্পন্ন হবে)', 'أدخل بريدك وكلمة المرور لإنشاء حساب جديد', 'Create a new account in one quick step with your email & password')}
                      </p>
                    </div>

                    {authFlowMode === 'signup' && (
                      <div className="space-y-1 animate-in fade-in">
                        <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                          {t('আপনার নাম (ঐচ্ছিক)', 'الاسم الكامل (اختياري)', 'Your Name (Optional)')}
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            value={inputName}
                            onChange={(e) => {
                              setInputName(e.target.value);
                              setEditName(e.target.value);
                            }}
                            placeholder={t('যেমন: Mursaline Parvez', 'مثل: Mursaline Parvez', 'e.g. Mursaline Parvez')}
                            className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] pl-10 pr-4 py-3.5 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                        {t('ইমেইল অ্যাড্রেস', 'البريد الإلكتروني', 'Email Address')}
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          ref={authEmailInputRef}
                          type="email"
                          required
                          value={inputEmail}
                          onChange={(e) => {
                            setInputEmail(e.target.value);
                            setOtpErrorMessage(null);
                            setAuthErrorCode(null);
                          }}
                          placeholder="name@gmail.com"
                          className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] pl-10 pr-10 py-3.5 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                        />
                        {inputEmail.includes('@') && inputEmail.includes('.') && (
                          <Check className="absolute right-3.5 top-3.5 w-4 h-4 text-sky-500" />
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                        {t('পাসওয়ার্ড', 'كلمة المرور', 'Password')}
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={inputPassword}
                          onChange={(e) => setInputPassword(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && authFlowMode === 'signin') handleInstantPasswordAuth();
                          }}
                          placeholder="••••••"
                          className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] pl-10 pr-10 py-3.5 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {authFlowMode === 'signup' && (
                      <div className="space-y-1 animate-in fade-in">
                        <label className="text-xs font-bold text-slate-700 dark:text-teal-200">
                          {t('পাসওয়ার্ড নিশ্চিত করুন', 'تأكيد كلمة المرور', 'Confirm Password')}
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={confirmPasswordInput}
                            onChange={(e) => setConfirmPasswordInput(e.target.value)}
                            placeholder="••••••"
                            className="w-full rounded-2xl bg-white/90 dark:bg-[#06191f] pl-10 pr-10 py-3.5 border border-sky-200 dark:border-teal-800 text-xs font-bold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs pt-1">
                      {authFlowMode === 'signin' ? (
                        <>
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={rememberMe}
                              onChange={(e) => setRememberMe(e.target.checked)}
                              className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                            />
                            <span className="font-bold text-slate-700 dark:text-teal-200">
                              {t('রিমেম্বার মি', 'تذكرني', 'Remember Me')}
                            </span>
                          </label>
                          <button
                            type="button"
                            disabled={isSendingCode}
                            onClick={handleSendOtp}
                            className="font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer disabled:opacity-50"
                          >
                            {isSendingCode
                              ? t('কোড পাঠানো হচ্ছে...', 'جارٍ الإرسال...', 'Sending OTP...')
                              : t('OTP দিয়ে লগইন / ভুলে গেছেন?', 'تسجيل بالرمز / نسيت؟', 'Forgot Password / OTP')}
                          </button>
                        </>
                      ) : (
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={agreedTerms}
                            onChange={(e) => setAgreedTerms(e.target.checked)}
                            className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
                          />
                          <span className="font-bold text-slate-700 dark:text-teal-200 text-[11px]">
                            {t(
                              'আমি Zikr+ এর শর্তাবলি ও প্রাইভেসি পলিসিতে সম্মত আছি',
                              'أوافق على اتفاقية وشروط الاستخدام',
                              'I agree to Zikr+ Terms & Privacy Policy'
                            )}
                          </span>
                        </label>
                      )}
                    </div>

                    {otpErrorMessage && (
                      <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-bold space-y-2">
                        <div className="flex items-start gap-2">
                          <ShieldAlert className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                          <span>{otpErrorMessage}</span>
                        </div>
                        {authErrorCode === 'EMAIL_EXISTS' && authFlowMode === 'signup' && (
                          <button
                            type="button"
                            onClick={() => {
                              setAuthFlowMode('signin');
                              setOtpErrorMessage(null);
                              setAuthErrorCode(null);
                              setGoogleFallbackInfo(null);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-[11px] transition cursor-pointer"
                          >
                            {t('লগইন পেজে যান (Sign In)', 'الذهاب لتسجيل الدخول', 'Switch to Sign In')}
                          </button>
                        )}
                        {authErrorCode === 'GOOGLE_ONLY_ACCOUNT' && authFlowMode === 'signin' && (
                          <div className="flex flex-wrap gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleTriggerGoogleAuth(inputEmail.trim().toLowerCase())}
                              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-[11px] transition cursor-pointer"
                            >
                              {t('গুগল দিয়ে প্রবেশ করুন', 'تسجيل عبر Google', 'Continue with Google')}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setAuthFlowMode('signup');
                                setInputEmail('');
                                setInputPassword('');
                                setConfirmPasswordInput('');
                                setOtpErrorMessage(null);
                                setAuthErrorCode(null);
                                setGoogleFallbackInfo(null);
                              }}
                              className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#06191f] border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-200 font-bold text-[11px] transition cursor-pointer"
                            >
                              {t('অন্য ইমেইল দিয়ে Sign up', 'تسجيل ببريد آخر', 'Sign up with another email')}
                            </button>
                          </div>
                        )}
                        {authErrorCode === 'BACKEND_API_UNAVAILABLE' && (
                          <div className="flex flex-wrap gap-2 pt-0.5">
                            <a
                              href="https://ais-dev-kyejffxgvcxgaczth75fiz-14069114036.asia-southeast1.run.app/?open_auth=1"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-[11px] inline-flex items-center gap-1.5 transition"
                            >
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span>{t('পূর্ণ অ্যাপ লিংকে লগইন করুন', 'فتح التطبيق الكامل', 'Open Full App URL')}</span>
                            </a>
                            <a
                              href="https://console.firebase.google.com/project/imperial-oven-c83d0/authentication/settings"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#06191f] border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-200 font-bold text-[11px] inline-flex items-center gap-1.5 transition"
                            >
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span>{t('Firebase-এ ডোমেইন যোগ করুন', 'إضافة النطاق في Firebase', 'Add Domain in Firebase')}</span>
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    {googleFallbackInfo && (
                      <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-[#082229] border border-sky-200 dark:border-teal-700 text-slate-800 dark:text-sky-100 text-xs space-y-3 shadow-sm animate-in fade-in">
                        <div className="flex items-start gap-2">
                          <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                          <p className="font-bold leading-relaxed">
                            {googleFallbackInfo.unauthorizedDomain || googleFallbackInfo.errorCode === 'auth/unauthorized-domain'
                              ? t(
                                  `এই ডোমেইন (${googleFallbackInfo.currentHostname || (typeof window !== 'undefined' ? window.location.hostname : '')}) Firebase Authentication-এ অনুমোদিত নয়। সরাসরি এই ডোমেইনে গুগল লগইন চালু করতে Firebase Console-এ ডোমেইনটি যোগ করুন, অথবা অনুমোদিত পূর্ণ অ্যাপ লিংকে খুলুন:`,
                                  `النطاق الحالي (${googleFallbackInfo.currentHostname || ''}) غير مصرح به في Firebase. أضف النطاق في Firebase Console أو افتح رابط التطبيق المعتمد:`,
                                  `Domain "${googleFallbackInfo.currentHostname || ''}" is not in Firebase Authorized Domains. Add it in Firebase Console -> Authentication -> Settings -> Authorized domains, or open the authorized app URL:`
                                )
                              : googleFallbackInfo.inIframe
                              ? t(
                                  'প্রিভিউ উইন্ডোতে ব্রাউজার গুগল পপআপ আটকে দিয়েছে। আপনার ফোন বা ল্যাপটপের সব Gmail অ্যাকাউন্ট সরাসরি দেখতে নিচের বাটনে ট্যাপ করে অ্যাপটি নতুন ব্রাউজার ট্যাবে খুলুন:',
                                  'تم حظر نافذة Google المنبثقة داخل المعاينة. افتح التطبيق في علامة تبويب جديدة لعرض جميع حسابات Gmail على جهازك:',
                                  'Your browser blocked the Google popup inside the preview frame. Open in a browser tab to view all Gmail accounts on your phone or laptop:'
                                )
                              : t(
                                  'গুগল সাইন-ইন পপআপ সম্পন্ন করা যায়নি। ব্রাউজার সেটিংস থেকে পপআপ চালু করে আবার "গুগল দিয়ে চালিয়ে যান" চাপুন, অথবা উপরে ইমেইল ও পাসওয়ার্ড ব্যবহার করুন।',
                                  'لم تكتمل نافذة Google المنبثقة. اسمح بالنوافذ المنبثقة وحاول مرة أخرى، أو استخدم البريد وكلمة المرور.',
                                  'Google popup could not be completed. Allow popups in your browser settings and try again, or sign in with email & password above.'
                                )}
                          </p>
                        </div>

                        {(googleFallbackInfo.unauthorizedDomain || googleFallbackInfo.errorCode === 'auth/unauthorized-domain') &&
                          typeof window !== 'undefined' && (
                            <div className="space-y-2">
                              {![
                                'ais-dev-kyejffxgvcxgaczth75fiz-14069114036.asia-southeast1.run.app',
                                'ais-pre-kyejffxgvcxgaczth75fiz-14069114036.asia-southeast1.run.app',
                              ].includes(window.location.hostname) && (
                                <a
                                  href="https://ais-dev-kyejffxgvcxgaczth75fiz-14069114036.asia-southeast1.run.app/?open_auth=1"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-sm transition active:scale-95"
                                >
                                  <ExternalLink className="w-4 h-4 shrink-0" />
                                  <span>{t('অনুমোদিত অ্যাপ লিংকে গুগল লগইন করুন', 'فتح الرابط المعتمد لتسجيل الدخول', 'Open Authorized App URL for Google Sign-In')}</span>
                                </a>
                              )}
                              <a
                                href="https://console.firebase.google.com/project/imperial-oven-c83d0/authentication/settings"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-2 px-3 rounded-xl bg-white dark:bg-[#05171c] hover:bg-sky-100/70 dark:hover:bg-[#0d2e36] border border-sky-300 dark:border-teal-700 text-sky-700 dark:text-sky-300 font-extrabold text-[11px] flex items-center justify-center gap-2 transition"
                              >
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {t(
                                    `Firebase Console-এ "${googleFallbackInfo.currentHostname || window.location.hostname}" যোগ করুন`,
                                    `إضافة النطاق في Firebase Console`,
                                    `Add "${googleFallbackInfo.currentHostname || window.location.hostname}" in Firebase Console`
                                  )}
                                </span>
                              </a>
                            </div>
                          )}

                        {!googleFallbackInfo.unauthorizedDomain &&
                          googleFallbackInfo.errorCode !== 'auth/unauthorized-domain' &&
                          googleFallbackInfo.inIframe &&
                          typeof window !== 'undefined' && (
                            <a
                              href={(() => {
                                try {
                                  const u = new URL(window.location.href);
                                  u.searchParams.set('open_auth', '1');
                                  return u.toString();
                                } catch {
                                  return window.location.href;
                                }
                              })()}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-sm transition active:scale-95"
                            >
                              <ExternalLink className="w-4 h-4 shrink-0" />
                              <span>{t('নতুন ট্যাবে খুলুন (সব Gmail দেখাবে)', 'فتح في علامة تبويب جديدة', 'Open in Browser Tab (Show All Gmail)')}</span>
                            </a>
                          )}

                        {(googleFallbackInfo.errorCode || googleFallbackInfo.message) && !googleFallbackInfo.inIframe && (
                          <div className="text-[11px] font-mono opacity-80 break-all px-1">
                            {googleFallbackInfo.errorCode ? `${googleFallbackInfo.errorCode}: ` : ''}
                            {googleFallbackInfo.message || ''}
                          </div>
                        )}

                        {savedDeviceAccounts.length > 0 && (
                          <div className="space-y-1.5 pt-1 border-t border-sky-200/70 dark:border-teal-800">
                            <div className="text-[11px] font-extrabold text-slate-600 dark:text-teal-300">
                              {t('এই ডিভাইসে পূর্বে ব্যবহৃত অ্যাকাউন্ট (বেছে নিয়ে ভেরিফাই করুন):', 'الحسابات المحفوظة على هذا الجهاز:', 'Saved accounts on this device (tap to verify):')}
                            </div>
                            <div className="space-y-1.5 max-h-40 overflow-y-auto">
                              {savedDeviceAccounts.map((rec) => (
                                <button
                                  key={rec.profile.emailOrPhone}
                                  type="button"
                                  disabled={isVerifying}
                                  onClick={() => handleQuickSwitchSavedAccount(rec)}
                                  className="w-full p-2.5 rounded-xl bg-white dark:bg-[#05171c] hover:bg-sky-100/70 dark:hover:bg-[#0d2e36] border border-sky-200 dark:border-teal-800 flex items-center justify-between gap-2 text-left transition cursor-pointer"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-7 h-7 rounded-full bg-sky-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                                      {(rec.profile.name || rec.profile.emailOrPhone || 'G').charAt(0).toUpperCase()}
                                    </div>
                                    <div className="min-w-0">
                                      <div className="font-bold text-xs truncate text-slate-900 dark:text-white">
                                        {rec.profile.name || rec.profile.emailOrPhone.split('@')[0]}
                                      </div>
                                      <div className="text-[10px] text-slate-500 dark:text-teal-300 truncate">
                                        {rec.profile.emailOrPhone}
                                      </div>
                                    </div>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-sky-500 shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-3 pt-2">
                      <button
                        type="button"
                        disabled={isVerifying}
                        onClick={() => {
                          if (authFlowMode === 'signup') {
                            const emailClean = inputEmail.trim().toLowerCase();
                            if (!emailClean || !emailClean.includes('@') || !emailClean.includes('.')) {
                              setOtpErrorMessage(
                                t(
                                  'অনুগ্রহ করে সঠিক জিমেইল বা ইমেইল লিখুন (যেমন: name@gmail.com)',
                                  'يرجى إدخال بريد إلكتروني صحيح',
                                  'Please enter a valid email address (e.g. name@gmail.com)'
                                )
                              );
                              return;
                            }
                            if (inputPassword.trim().length < 4) {
                              setOtpErrorMessage(
                                t(
                                  'কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড দিন',
                                  'يرجى إدخال كلمة مرور لا تقل عن ٤ أحرف',
                                  'Please enter a password of at least 4 characters'
                                )
                              );
                              return;
                            }
                            if (inputPassword.trim() !== confirmPasswordInput.trim()) {
                              setOtpErrorMessage(
                                t(
                                  'পাসওয়ার্ড দুটি মিলছে না! একই পাসওয়ার্ড দিন।',
                                  'كلمتا المرور غير متطابقتين!',
                                  'Passwords do not match!'
                                )
                              );
                              return;
                            }
                            if (!agreedTerms) {
                              setOtpErrorMessage(
                                t(
                                  'অনুগ্রহ করে শর্তাবলিতে সম্মতি দিন',
                                  'يرجى الموافقة على الشروط',
                                  'Please agree to the terms and privacy policy'
                                )
                              );
                              return;
                            }
                            handleInstantPasswordAuth();
                          } else {
                            handleInstantPasswordAuth();
                          }
                        }}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black text-sm shadow-xl flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer disabled:opacity-50"
                      >
                        {isVerifying ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-amber-300" />}
                        <span>
                          {authFlowMode === 'signin'
                            ? t('এগিয়ে চলুন (Continue)', 'متابعة', 'Continue')
                            : t('অ্যাকাউন্ট তৈরি করুন', 'إنشاء حساب', 'Create Account')}
                        </span>
                      </button>

                      <div className="flex items-center gap-3 text-xs font-bold text-slate-400 py-1">
                        <div className="flex-1 h-px bg-slate-300 dark:bg-teal-800" />
                        <span>{t('অথবা', 'أو', 'Or')}</span>
                        <div className="flex-1 h-px bg-slate-300 dark:bg-teal-800" />
                      </div>

                      <button
                        type="button"
                        disabled={isVerifying}
                        onClick={() => handleTriggerGoogleAuth()}
                        className="w-full py-3.5 px-4 rounded-2xl bg-white dark:bg-[#06191f] hover:bg-slate-50 text-slate-800 dark:text-white font-bold text-xs border border-sky-200 dark:border-teal-800 shadow-sm flex items-center justify-center gap-3 transition active:scale-95 cursor-pointer disabled:opacity-60"
                      >
                        {isVerifying ? <RefreshCw className="w-4 h-4 animate-spin text-sky-600" /> : <GoogleIcon />}
                        <span>{t('গুগল দিয়ে চালিয়ে যান (সব Gmail দেখাবে)', 'المتابعة باستخدام Google', 'Continue With Google')}</span>
                      </button>
                    </div>

                    <div className="text-center pt-2 text-xs font-bold text-slate-600 dark:text-teal-200">
                      {authFlowMode === 'signin' ? (
                        <span>
                          {t('নতুন অ্যাকাউন্ট?', 'جديد هنا؟', 'New here? ')}{' '}
                          <button
                            type="button"
                            onClick={() => {
                              setAuthFlowMode('signup');
                              setOtpErrorMessage(null);
                              setGoogleFallbackInfo(null);
                            }}
                            className="text-sky-600 dark:text-sky-400 font-black hover:underline cursor-pointer"
                          >
                            {t('সাইন আপ করুন (Sign up)', 'إنشاء حساب', 'Create an account. Sign up')}
                          </button>
                        </span>
                      ) : (
                        <span>
                          {t('ইতিমধ্যে অ্যাকাউন্ট আছে?', 'لديك حساب بالفعل؟', 'Already have an account? ')}{' '}
                          <button
                            type="button"
                            onClick={() => {
                              setAuthFlowMode('signin');
                              setOtpErrorMessage(null);
                              setGoogleFallbackInfo(null);
                            }}
                            className="text-sky-600 dark:text-sky-400 font-black hover:underline cursor-pointer"
                          >
                            {t('লগইন করুন (Login)', 'تسجيل الدخول', 'Login')}
                          </button>
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL: EDIT PROFILE */}

        {/* SUB-MODAL: EDIT PROFILE */}
        {activeSubModal === 'edit_profile' && (
          <div
            className={`fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in ${
              isDay
                ? 'bg-[var(--app-canvas,#f3faf6)] text-slate-800'
                : 'bg-[var(--app-dark-canvas,#0f343c)] text-white'
            }`}
          >
            <div className="w-full h-full flex flex-col overflow-hidden">
              <div className="px-4 py-3.5 sm:px-6 flex items-center justify-between border-b border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border,#184850)] bg-[var(--app-surface,#fafdfb)] dark:bg-[var(--app-dark-surface,#062024)] shrink-0">
                <h3 className="font-bold text-base flex items-center gap-2">
                  <User className="w-4 h-4 text-[var(--app-primary,#006A4E)]" />
                  <span>{t('প্রোফাইল সম্পাদনা করুন', 'تعديل الملف الشخصي', 'Edit Account Profile')}</span>
                </h3>
                <button
                  onClick={() => setActiveSubModal('none')}
                  className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-teal-900/40 cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold block mb-1 text-slate-500 dark:text-emerald-300">
                    {t('পূর্ণ নাম', 'الاسم الكامل', 'Full Name')}
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 border font-semibold focus:outline-none ${
                      isDay
                        ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900 focus:border-[var(--app-primary,#006A4E)]'
                        : 'bg-[var(--app-dark-surface,#092226)] border-[var(--app-dark-border,#184850)] text-white focus:border-emerald-500'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1 text-slate-500 dark:text-emerald-300">
                    {t('ইমেইল / মোবাইল', 'البريد الإلكتروني / الهاتف', 'Email / Phone')}
                  </label>
                  <input
                    type="text"
                    required
                    value={editEmailOrPhone}
                    onChange={(e) => setEditEmailOrPhone(e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 border font-semibold focus:outline-none ${
                      isDay
                        ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-slate-900 focus:border-[var(--app-primary,#006A4E)]'
                        : 'bg-[var(--app-dark-surface,#092226)] border-[var(--app-dark-border,#184850)] text-white focus:border-emerald-500'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveSubModal('none')}
                    className="flex-1 py-2.5 rounded-xl border border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border)] font-bold hover:bg-[var(--app-surface-soft)] transition"
                  >
                    {t('বাতিল', 'إلغاء', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#00523c)] text-white font-bold transition shadow-md active:scale-95"
                  >
                    {t('পরিবর্তন সংরক্ষণ করুন', 'حفظ التغييرات', 'Save Changes')}
                  </button>
                </div>
              </form>
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL: FEEDBACK */}
        {activeSubModal === 'feedback' && (
          <div
            className={`fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in ${
              isDay
                ? 'bg-[var(--app-canvas,#f3faf6)] text-slate-800'
                : 'bg-[var(--app-dark-canvas,#0f343c)] text-white'
            }`}
          >
            <div className="w-full h-full flex flex-col overflow-hidden">
              <div className="px-4 py-3.5 sm:px-6 flex items-center justify-between border-b border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border,#184850)] bg-[var(--app-surface,#fafdfb)] dark:bg-[var(--app-dark-surface,#062024)] shrink-0">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[var(--app-primary,#006A4E)]" />
                  <h3 className="font-bold text-base">{t('মতামত পাঠান', 'إرسال الملاحظات', 'Send Feedback')}</h3>
                </div>
                <button
                  onClick={() => setActiveSubModal('none')}
                  className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-teal-900/40 cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs">
                <div>
                  <label className="font-bold block text-slate-500 dark:text-emerald-300 mb-1">
                    {t('মাধ্যম নির্বাচন করুন:', 'الوسيلة:', 'Channel:')}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFeedbackChannel('whatsapp')}
                      className={`py-2 px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 ${
                        feedbackChannel === 'whatsapp'
                          ? 'bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-primary,#006A4E)] text-[var(--app-primary,#006A4E)]'
                          : 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)]'
                      }`}
                    >
                      <span>{t('💬 হোয়াটসঅ্যাপ', '💬 واتساب', '💬 WhatsApp')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedbackChannel('email')}
                      className={`py-2 px-3 rounded-xl border font-bold flex items-center justify-center gap-1.5 ${
                        feedbackChannel === 'email'
                          ? 'bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-primary,#006A4E)] text-[var(--app-primary,#006A4E)]'
                          : 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)]'
                      }`}
                    >
                      <Mail className="w-4 h-4 text-rose-500" />
                      <span>{t('ইমেইল', 'البريد الإلكتروني', 'Email')}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="font-bold block text-slate-500 dark:text-emerald-300 mb-1">
                    {t('আপনার ইমেইল / মোবাইল:', 'بريدك الإلكتروني / رقم هاتفك:', 'Your Email / Phone:')}
                  </label>
                  <input
                    type="text"
                    value={feedbackUserEmail}
                    onChange={(e) => setFeedbackUserEmail(e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 border font-medium ${
                      isDay
                        ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)]'
                        : 'bg-[var(--app-dark-surface,#092226)] border-[var(--app-dark-border,#184850)] text-white'
                    }`}
                  />
                </div>

                <div>
                  <label className="font-bold block text-slate-500 dark:text-emerald-300 mb-1">
                    {t('আপনার মতামত:', 'رسالتك:', 'Your Message:')}
                  </label>
                  <textarea
                    rows={3}
                    value={feedbackMessage}
                    onChange={(e) => setFeedbackMessage(e.target.value)}
                    placeholder={t('এখানে আপনার মতামত বা পরামর্শ লিখুন...', 'اكتب رسالتك هنا...', 'Type your message here...')}
                    className={`w-full rounded-xl p-3 border ${
                      isDay
                        ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)]'
                        : 'bg-[var(--app-dark-surface,#092226)] border-[var(--app-dark-border,#184850)] text-white'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveSubModal('none')}
                    className="flex-1 py-2.5 rounded-xl border border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border)] font-bold hover:bg-[var(--app-surface-soft)]"
                  >
                    {t('বাতিল', 'إلغاء', 'Cancel')}
                  </button>
                  <button
                    type="button"
                    onClick={handleSendFeedback}
                    className="flex-1 py-2.5 rounded-xl bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#00523c)] text-white font-bold flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t('বার্তা পাঠান', 'إرسال', 'Send Message')}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL: BOOKMARKS */}
        {activeSubModal === 'bookmarks' && (
          <div
            className={`fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in ${
              isDay
                ? 'bg-[var(--app-canvas,#f3faf6)] text-slate-800'
                : 'bg-[var(--app-dark-canvas,#0f343c)] text-white'
            }`}
          >
            <div className="w-full h-full flex flex-col overflow-hidden">
              <div className="px-4 py-3.5 sm:px-6 flex items-center justify-between border-b border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border,#184850)] bg-[var(--app-surface,#fafdfb)] dark:bg-[var(--app-dark-surface,#062024)] shrink-0">
                <div className="flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[var(--app-primary,#006A4E)] fill-current" />
                  <h3 className="font-bold text-base">{t('আপনার বুকমার্কসমূহ', 'علاماتك المرجعية', 'Your Bookmarks')}</h3>
                </div>
                <button
                  onClick={() => setActiveSubModal('none')}
                  className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 p-4 sm:p-6 space-y-2.5 overflow-y-auto">
                {sampleBookmarks.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                      isDay
                        ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)]'
                        : 'bg-[var(--app-dark-surface,#092226)] border-[var(--app-dark-border,#184850)]'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{item.title}</div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)] font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        onNavigateModule(item.module);
                        setActiveSubModal('none');
                        onClose();
                      }}
                      className="px-2.5 py-1 rounded-xl bg-[var(--app-primary,#006A4E)] text-white text-[10px] font-bold"
                    >
                      {t('খুলুন →', 'فتح ←', 'Open →')}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL: DOWNLOADS */}
        {activeSubModal === 'downloads' && (
          <div
            className={`fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in ${
              isDay
                ? 'bg-[var(--app-canvas,#f3faf6)] text-slate-800'
                : 'bg-[var(--app-dark-canvas,#0f343c)] text-white'
            }`}
          >
            <div className="w-full h-full flex flex-col overflow-hidden">
              <div className="px-4 py-3.5 sm:px-6 flex items-center justify-between border-b border-[var(--app-border,#cbe6d8)] dark:border-[var(--app-dark-border,#184850)] bg-[var(--app-surface,#fafdfb)] dark:bg-[var(--app-dark-surface,#062024)] shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--app-primary,#006A4E)]" />
                  <h3 className="font-bold text-base">{t('ডাউনলোডকৃত কিতাব', 'الكتب المحملة', 'Downloaded Books')}</h3>
                </div>
                <button
                  onClick={() => setActiveSubModal('none')}
                  className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 p-4 sm:p-6 space-y-2.5 overflow-y-auto">
                {sampleDownloads.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-2xl border flex items-center justify-between gap-2 ${
                      isDay
                        ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)]'
                        : 'bg-[var(--app-dark-surface,#092226)] border-[var(--app-dark-border,#184850)]'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{item.title}</div>
                      <span className="text-[10px] text-slate-400 font-mono">{item.size}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)] font-bold">
                      {item.status} ✓
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUB-MODAL: LOGOUT CONFIRMATION */}
        {activeSubModal === 'logout_confirm' && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
            <div
              className={`w-full max-w-xs rounded-3xl border p-5 shadow-2xl text-center space-y-3 ${
                isDay
                  ? 'bg-[var(--app-surface,#fafdfb)] text-slate-800 border-[var(--app-border,#cbe6d8)]'
                  : 'bg-[var(--app-dark-surface,#0f343c)] text-white border-[var(--app-dark-border,#1c5763)]'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-600 mx-auto flex items-center justify-center border border-rose-500/30">
                <LogOut className="w-6 h-6" />
              </div>
              <h4 className="font-black text-base">{t('লগআউট নিশ্চিত করুন', 'تأكيد تسجيل الخروج', 'Confirm Logout')}</h4>
              <p className="text-xs text-slate-500 dark:text-emerald-200/80">
                {t(
                  'লগআউট করলে আপনার ক্লাউড একাউন্ট থেকে ডিসকানেক্ট হবেন। পুনরায় একই জিমেইল দিয়ে সাইন-ইন করলেই সব ডাটা ফিরে আসবে।',
                  'سيتم فصلك عن حسابك السحابي عند تسجيل الخروج. عند تسجيل الدخول مرة أخرى بنفس البريد ستعود جميع بياناتك.',
                  'Signing out disconnects your cloud account. Sign back in with the same email anytime to restore all your data.'
                )}
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveSubModal('none')}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 font-bold text-xs"
                >
                  {t('বাতিল', 'إلغاء', 'Cancel')}
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await logoutServerSession();
                    const devId = getDeviceId();
                    const shortDevId = devId.replace(/[^a-z0-9]/g, '').slice(-6).toUpperCase();
                    const loggedOutProf: UserProfile = {
                      name: `User #${shortDevId}`,
                      emailOrPhone: `guest_${shortDevId}`,
                      photoUrl: '',
                      isSignedIn: false,
                      isVerified: false,
                      userId: `USR-${shortDevId}`,
                      userSerial: 0,
                      location: userProfile.location || 'Bangladesh',
                      deviceModel: userProfile.deviceModel || 'Mobile Device',
                      osVersion: userProfile.osVersion || 'Android',
                      appVersion: userProfile.appVersion,
                    };
                    try {
                      sessionStorage.removeItem('zikrmate_admin_session_auth');
                      localStorage.removeItem('zikrmate_admin_session_auth');
                      localStorage.removeItem('zikrmate_guest_zero_initialized_v3');
                      localStorage.setItem('zikrmate_user_profile', JSON.stringify(loggedOutProf));
                    } catch {}
                    setActiveSessions([]);
                    onUpdateProfile(loggedOutProf);
                    setActiveSubModal('none');
                    if (soundEnabled) soundHaptics.playMilestone();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  {t('হ্যাঁ, লগআউট করুন', 'نعم، تسجيل الخروج', 'Yes, Logout')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Universal PWA Install Guide Modal */}
        <InstallAppModal
          isOpen={showInstallGuideModal}
          onClose={() => setShowInstallGuideModal(false)}
          isDay={isDay}
          selectedLanguage={selectedLanguage}
        />
      </div>
    </div>
  );
};
