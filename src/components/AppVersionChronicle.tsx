import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Compass,
  Copy,
  Globe,
  History,
  Layers,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { soundHaptics } from '../utils/audioHaptics';

export const APP_VERSION_CODE = 'v411_38.1';
export const APP_RELEASE_DATE_EN = 'November 2026';
export const APP_RELEASE_DATE_BN = 'নভেম্বর ২০২৬';
export const APP_RELEASE_DATE_AR = 'نوفمبر ٢٠٢٦';

interface AppVersionChronicleProps {
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  soundEnabled?: boolean;
  deviceModel?: string;
  osVersion?: string;
  locationLabel?: string;
  compact?: boolean;
}

type ChronicleTab = 'highlights' | 'archive' | 'timeline' | 'colophon';

interface VersionUILabels {
  kicker: string;
  editionTitle: string;
  editionTagline: string;
  dropCapLead: string;
  tabs: Record<ChronicleTab, string>;
  tabDescs: Record<ChronicleTab, string>;
  copyEdition: string;
  copied: string;
  behindCraft: string;
  hideNote: string;
  backToTopics: string;
  chooseTopicHint: string;
  deviceHeading: string;
  dedicationTitle: string;
  dedicationBody: string;
  labels: {
    version: string;
    build: string;
    device: string;
    os: string;
    region: string;
    storage: string;
  };
}

const UI_BY_LANG: Partial<Record<ZikrLanguage, VersionUILabels>> = {
  bn: {
    kicker: 'সংস্করণ ৩৮.১ · বিল্ড ৪১১ · নভেম্বর ২০২৬',
    editionTitle: 'Zikr+ আল-এটলাস সংস্করণ',
    editionTagline: 'প্রাচীন ইসলামি মানচিত্র, কুরআনের বিষয়ভিত্তিক জ্ঞান ও দৈনন্দিন ইবাদতের এক জীবন্ত আর্কাইভ',
    dropCapLead:
      'প্রতিটি সংখ্যা, মানচিত্র ও আয়াতের মাঝে লুকিয়ে আছে উম্মাহর দীর্ঘ ইতিহাস। নতুন ৩৮.১ সংস্করণে সম্পূর্ণ কুরআনিক এটলাস, জীবন্ত রুট অ্যানিমেশন এবং ১৪টি ভাষার নির্ভুল পাঠ-অভিজ্ঞতা এক ছাদের নিচে সাজানো হয়েছে।',
    tabs: {
      highlights: 'নতুন চমক',
      archive: 'ভাণ্ডার পরিসংখ্যান',
      timeline: 'পথচলার ইতিহাস',
      colophon: 'যন্ত্র ও উৎসর্গ',
    },
    tabDescs: {
      highlights: '৪টি প্রধান সংযোজন ও কারুকাজ',
      archive: 'সূরা, এটলাস ও সারিয়্যাহ সংখ্যা',
      timeline: 'সংস্করণ ৩৫ থেকে ৩৮.১ বিবর্তন',
      colophon: 'ডিভাইস তথ্য ও পাঠকের প্রতি নিবেদন',
    },
    copyEdition: 'সংস্করণ তথ্য কপি',
    copied: 'কপি হয়েছে',
    behindCraft: 'বিস্তারিত পড়ুন',
    hideNote: 'তালিকায় ফিরুন',
    backToTopics: 'সূচিতে ফিরুন',
    chooseTopicHint: 'যেকোনো বিষয়ে ক্লিক করলে বিস্তারিত পাশে অথবা নতুন পাতায় খুলবে',
    deviceHeading: 'আপনার ডিভাইস ও পরিবেশ',
    dedicationTitle: 'পাঠকের প্রতি নিবেদন (সদকায়ে জারিয়াহ)',
    dedicationBody:
      '“যে ব্যক্তি কল্যাণের পথ দেখায়, সে তা পালনকারীর সমান সওয়াব লাভ করে।” (সহীহ মুসলিম) — আপনার প্রতিটি তাসবীহ, কুরআন অধ্যয়ন ও সীরাত পাঠ যেন শান্তি ও পরকালীন পাথেয় হয়।',
    labels: {
      version: 'রিলিজ সংস্করণ',
      build: 'বিল্ড নম্বর',
      device: 'ডিভাইস মডেল',
      os: 'অপারেটিং সিস্টেম',
      region: 'সময় ও অঞ্চল',
      storage: 'অফলাইন ক্যাশ',
    },
  },
  ar: {
    kicker: 'الإصدار ٣٨.١ · البناء ٤١١ · نوفمبر ٢٠٢٦',
    editionTitle: 'ذكر+ — إصدار الأطلس والهداية',
    editionTagline: 'أرشيف تفاعلي يجمع أطلس القرآن الكريم والسيرة النبوية والأذكار اليومية في تجربة قراءة هادئة',
    dropCapLead:
      'في هذا الإصدار (٣٨.١)، يلتقي أطلس القرآن الكريم الكامل مع مسارات الهجرة والغزوات التفاعلية، وأربعة عشر لساناً تحفظ قدسية النص العربي بوضوح وأناقة.',
    tabs: {
      highlights: 'أبرز المزايا',
      archive: 'كنوز التطبيق',
      timeline: 'سجل الإصدارات',
      colophon: 'الجهاز والإهداء',
    },
    tabDescs: {
      highlights: '٤ إضافات جوهرية وتفاصيلها',
      archive: 'إحصاءات السور والأطلس والسرايا',
      timeline: 'رحلة التطوير حتى الإصدار ٣٨.١',
      colophon: 'معلومات الجهاز وكلمة للقارئ',
    },
    copyEdition: 'نسخ بطاقة الإصدار',
    copied: 'تم النسخ',
    behindCraft: 'تعمّق في الفكرة',
    hideNote: 'رجوع للقائمة',
    backToTopics: 'العودة للفهرس',
    chooseTopicHint: 'اختر موضوعاً لعرضه في الصفحة الجانبية أو في صفحة مستقلة',
    deviceHeading: 'معلومات الجهاز والنظام',
    dedicationTitle: 'كلمة للقارئ الكريم',
    dedicationBody:
      '«الدال على الخير كفاعله» (صحيح مسلم) — نسأل الله أن يجعل كل آية تتأملها وكل تسبيحة ترددها نوراً وبركة وصدقة جارية.',
    labels: {
      version: 'رقم الإصدار',
      build: 'البناء',
      device: 'الجهاز',
      os: 'النظام',
      region: 'النطاق الزمني',
      storage: 'وضع عدم الاتصال',
    },
  },
};

const DEFAULT_EN_LABELS: VersionUILabels = {
  kicker: 'EDITION 38.1 · BUILD 411 · NOVEMBER 2026',
  editionTitle: 'Zikr+ Al-Atlas Edition',
  editionTagline: 'A curated living archive uniting Qur’anic cartography, Prophetic Seerah, and daily remembrance',
  dropCapLead:
    'Crafted like an illuminated archive for modern readers, Edition 38.1 brings the complete Qur’anic Atlas beside topic-wise verses, interactive route playback, and effortless offline study across 14 languages.',
  tabs: {
    highlights: 'Edition Highlights',
    archive: 'Inside the Archive',
    timeline: 'Release Chronicle',
    colophon: 'Device & Dedication',
  },
  tabDescs: {
    highlights: '4 flagship upgrades & design craft',
    archive: 'Surahs, plates, Saraya & sources',
    timeline: 'Evolution from v35.0 to v38.1',
    colophon: 'Runtime environment & intention',
  },
  copyEdition: 'Copy Edition Card',
  copied: 'Copied',
  behindCraft: 'Read Craft Note',
  hideNote: 'Back to List',
  backToTopics: 'Back to Index',
  chooseTopicHint: 'Select any topic to open it beside the index or in a dedicated subpage',
  deviceHeading: 'Device & Runtime Environment',
  dedicationTitle: 'Reader’s Colophon & Intention',
  dedicationBody:
    '“Whoever guides someone to goodness will have a reward like one who did it.” (Sahih Muslim) — May every step traced across sacred geography and every dhikr counted bring tranquility to your heart.',
  labels: {
    version: 'Release Edition',
    build: 'Build Index',
    device: 'Device Model',
    os: 'Operating System',
    region: 'Timezone Region',
    storage: 'Offline PWA',
  },
};

const COMPACT_TAB_OVERRIDES: Partial<Record<ZikrLanguage, Partial<VersionUILabels['tabs']>>> = {
  ur: { highlights: 'نئی جھلکیاں', archive: 'مواد کے اعداد', timeline: 'سفرِ ارتقا', colophon: 'آلہ و انتساب' },
  hi: { highlights: 'मुख्य विशेषताएँ', archive: 'संग्रह आँकड़े', timeline: 'संस्करण इतिहास', colophon: 'डिवाइस व समर्पण' },
  id: { highlights: 'Sorotan 38.1', archive: 'Isi Arsip', timeline: 'Kronik Rilis', colophon: 'Perangkat & Dedikasi' },
  tr: { highlights: 'Sürüm Yenilikleri', archive: 'Arşiv Özeti', timeline: 'Sürüm Günlüğü', colophon: 'Cihaz ve İthaf' },
  ms: { highlights: 'Sorotan 38.1', archive: 'Arkib Ilmu', timeline: 'Kronologi Versi', colophon: 'Peranti & Dedikasi' },
  fr: { highlights: 'Nouveautés 38.1', archive: 'Archives', timeline: 'Chronologie', colophon: 'Appareil & Dédicace' },
  es: { highlights: 'Novedades 38.1', archive: 'Archivo', timeline: 'Crónica', colophon: 'Dispositivo y Nota' },
  ru: { highlights: 'Главное в 38.1', archive: 'Архив знаний', timeline: 'Хроника версий', colophon: 'Устройство и слово' },
  fa: { highlights: 'ویژگی‌های ۳۸.۱', archive: 'گنجینه برنامه', timeline: 'گاه‌شمار نسخه‌ها', colophon: 'دستگاه و تقدیم' },
  de: { highlights: 'Edition 38.1', archive: 'Archiv-Zahlen', timeline: 'Versionschronik', colophon: 'Gerät & Widmung' },
  sw: { highlights: 'Mapya 38.1', archive: 'Hifadhi ya Elimu', timeline: 'Historia ya Toleo', colophon: 'Kifaa na Ujumbe' },
};

function getLabels(lang: ZikrLanguage): VersionUILabels {
  if (UI_BY_LANG[lang]) return UI_BY_LANG[lang]!;
  const tabOverrides = COMPACT_TAB_OVERRIDES[lang];
  if (tabOverrides) {
    return {
      ...DEFAULT_EN_LABELS,
      tabs: { ...DEFAULT_EN_LABELS.tabs, ...tabOverrides },
    };
  }
  return DEFAULT_EN_LABELS;
}

export const AppVersionChronicle: React.FC<AppVersionChronicleProps> = ({
  themeMode,
  selectedLanguage,
  soundEnabled = true,
  deviceModel = 'Android Mobile Device',
  osVersion = 'Android OS',
  locationLabel = 'Asia/Dhaka',
  compact = false,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const isAr = selectedLanguage === 'ar';
  const ui = getLabels(selectedLanguage);

  const rootRef = useRef<HTMLElement>(null);
  const [selectedTopic, setSelectedTopic] = useState<ChronicleTab | null>(null);
  const [selectedHighlightId, setSelectedHighlightId] = useState<string | null>(null);
  const [selectedReleaseVer, setSelectedReleaseVer] = useState<string | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);

  const scrollCardTop = () => {
    setTimeout(() => {
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 10);
  };

  const openTopic = (tab: ChronicleTab) => {
    setSelectedTopic(tab);
    setSelectedHighlightId(null);
    setSelectedReleaseVer(null);
    if (soundEnabled) soundHaptics.playTap();
    scrollCardTop();
  };

  const backToIndex = () => {
    setSelectedTopic(null);
    setSelectedHighlightId(null);
    setSelectedReleaseVer(null);
    if (soundEnabled) soundHaptics.playTap();
    scrollCardTop();
  };

  const highlightsData = [
    {
      id: 'atlas',
      num: '01',
      title: isBn
        ? 'সম্পূর্ণ কুরআনিক এটলাস ও রুট প্লেব্যাক'
        : isAr
        ? 'أطلس القرآن الكامل ومسارات التتبع التفاعلية'
        : 'Complete Qur’anic Atlas & Route Playback',
      subtitle: isBn
        ? 'সকল ঐতিহাসিক অধ্যায়, মানচিত্র ও ৪৫টি আকর তথ্যসূত্র'
        : isAr
        ? 'جميع المحاور والخرائط التفاعلية مع ٤٥ مصدراً أصيلاً'
        : 'Every historical study, schematic plate & 45 classical sources',
      craftNote: isBn
        ? 'নবী-রাসূলগণের হিজরত, বদর-উহুদ-খন্দকের কৌশলগত ব্যূহ, হজ্জের ৪টি ঐতিহাসিক পথ এবং ৪৮টি পরিশিষ্ট আয়াতকে এমনভাবে সংযুক্ত করা হয়েছে যাতে মানচিত্র থেকে এক ক্লিকেই মূল কুরআনের আয়াতে পৌঁছানো যায়।'
        : isAr
        ? 'تم ربط مسارات الأنبياء وغزوات بدر وأحد والخندق وطرق الحج الأربعة مباشرة بآيات القرآن الكريم للانتقال الفوري أثناء التصفح.'
        : 'Every historical map pin, 56 Saraya, 27 Ghazawat, and 48 Verse Appendix entries links directly back into the Surah reader—turning geography into an immediate tafsir companion.',
    },
    {
      id: 'mushaf',
      num: '02',
      title: isBn
        ? '১১৪ সূরা, বিষয়ভিত্তিক আয়াত ও শব্দার্থ বিশ্লেষণ'
        : isAr
        ? '١١٤ سورة وآيات موضوعية وتحليل دلالي'
        : '114 Surahs, Topic Concordance & Deep Study',
      subtitle: isBn
        ? 'পাঠ-উপযোগী নুরানী ও আধুনিক লেআউট, বুকমার্ক ও দ্রুত সার্চ'
        : isAr
        ? 'تلاوة ميسّرة مع المصحف والبحث الموضوعي الفوري'
        : 'Calm dual-theme reading alongside instant topic & ayah lookup',
      craftNote: isBn
        ? 'বিষয়ভিত্তিক আয়াতের ঠিক পাশেই এটলাস রাখায় কুরআনের কোনো জাতি, শহর বা যুদ্ধের বর্ণনা পড়ার সাথে সাথেই সেই স্থানের ভৌগোলিক ও প্রত্নতাত্ত্বিক প্রমাণ দেখা যায়।'
        : isAr
        ? 'وجود الأطلس بجوار الآيات الموضوعية يمنح القارئ سياقاً مكانياً وتاريخياً متكاملاً دون مغادرة الصفحة.'
        : 'Placed right alongside Topic Verses inside the Quran tab so readers never lose context between scripture and sacred geography.',
    },
    {
      id: 'seerah',
      num: '03',
      title: isBn
        ? 'সীরাতুন নবী ﷺ, ২৫ নবী ও সাহাবা আর্কাইভ'
        : isAr
        ? 'السيرة النبوية وسير ٢٥ نبياً والصحابة الكرام'
        : 'Living Seerah, 25 Prophets & Sahaba Lineage',
      subtitle: isBn
        ? 'নবীজির ২৪ ঘণ্টা, জীবনের শেষ ৪০ ঘণ্টা ও আরবের গোত্র-বংশলতিকা'
        : isAr
        ? 'يوميات النبي ﷺ وأواخر ٤٠ ساعة وأنساب قبائل العرب'
        : 'Prophetic 24-hour rhythm, final 40 hours & Arabian tribal genealogies',
      craftNote: isBn
        ? 'হায়াতুস সাহাবা, যুদ্ধ-বিগ্রহের কালপঞ্জি ও ম্যাপগুলোকে ইতিহাসের ধারাবাহিকতা অনুযায়ী সাজানো হয়েছে, যাতে পাঠক কেবল তথ্য নয়, সময়ের প্রবাহ অনুভব করতে পারেন।'
        : isAr
        ? 'تم تنظيم سير الصحابة والغزوات بتسلسل زمني يقرّب الصورة التاريخية إلى ذهن القارئ.'
        : 'Chronological timelines and family trees turn scattered historical names into a connected human tapestry.',
    },
    {
      id: 'craft',
      num: '04',
      title: isBn
        ? '১৪টি ভাষা ও নেট ছাড়া বিদ্যুদ্বেগে অফলাইন ব্যবহার'
        : isAr
        ? '١٤ لغة عالمية وأداء فوري دون إنترنت'
        : '14 World Languages & Offline Sanctuary',
      subtitle: isBn
        ? 'কাঠের তাসবীহর প্রাকৃতিক শব্দ, ডে/নাইট আর্কাইভাল থিম ও স্মার্ট রিমাইন্ডার'
        : isAr
        ? 'صوت تسبيح واقعي مع سمات نهارية وليلية مريحة للعين'
        : 'Acoustic bead feedback, archival paper palettes & offline Service Worker caching',
      craftNote: isBn
        ? 'মূল আরবি উচ্চারণ ও আয়াত অক্ষুণ্ণ রেখে বাংলা, ইংরেজি, আরবি, উর্দু, হিন্দি, তুর্কি, মালয় ও ইন্দোনেশিয়াসহ ১৪টি ভাষায় ইন্টারফেস ও নির্দেশিকা অনুবাদ করা হয়েছে।'
        : isAr
        ? 'تتبدل الواجهة فوراً بين ١٤ لغة عالمية مع بقاء النص القرآني والأذكار العربية سليمة تماماً.'
        : 'Switch seamlessly between 14 global languages while preserving sacred Arabic script with high-contrast legibility day and night.',
    },
  ];

  const archiveStats = [
    {
      value: '114',
      label: isBn ? 'সূরা ও পূর্ণ মুসহাফ' : isAr ? 'سورة بالمصحف' : 'Surahs & Mushaf',
      sub: isBn ? 'বুকমার্ক ও বিষয়ভিত্তিক সূচি' : 'Topic index & search',
    },
    {
      value: '48',
      label: isBn ? 'এটলাস অধ্যায় ও পরিশিষ্ট' : isAr ? 'موضوعاً في الأطلس' : 'Atlas Plates & Appendix',
      sub: isBn ? '১২টি কৌশলগত ডায়াগ্রামসহ' : 'With 12 interactive diagrams',
    },
    {
      value: '56 / 27',
      label: isBn ? 'সারিয়্যাহ ও গাযওয়াহ' : isAr ? 'سرية وغزوة' : 'Saraya & Ghazawat',
      sub: isBn ? 'হিজরি তারিখ ও সেনাপতি তালিকা' : 'Complete historical registries',
    },
    {
      value: '25',
      label: isBn ? 'নবী-রাসূলগণের মানচিত্র' : isAr ? 'نبياً ورسولاً' : 'Prophets Chronology',
      sub: isBn ? 'আদম (আ.) থেকে ঈসা (আ.)' : 'From Adam to ‘Isa (AS)',
    },
    {
      value: '14',
      label: isBn ? 'বিশ্বব্যাপী ভাষা' : isAr ? 'لغة عالمية' : 'Supported Languages',
      sub: isBn ? 'মূল আরবিসহ তাৎক্ষণিক অনুবাদ' : 'Instant localized reader UI',
    },
    {
      value: '45',
      label: isBn ? 'আকর ও প্রামাণ্য তথ্যসূত্র' : isAr ? 'مرجعاً ومصدراً' : 'Classical Sources',
      sub: isBn ? 'ক্লাসিক্যাল তাফসীর ও ইতিহাস' : 'Classical tafsir & history',
    },
  ];

  const releasesTimeline = [
    {
      ver: '38.1',
      build: 'Build 411',
      date: isBn ? 'নভেম্বর ২০২৬' : isAr ? 'نوفمبر ٢٠٢٦' : 'Nov 2026',
      name: isBn ? 'আল-এটলাস ও মিউজিয়াম এডিশন' : isAr ? 'إصدار الأطلس التفاعلي' : 'Al-Atlas & Editorial Plate Edition',
      notes: isBn
        ? [
            'কুরআন বিভাগে সম্পূর্ণ কুরআনিক এটলাস ও বিষয়ভিত্তিক মানচিত্র সংযোজন।',
            'মানচিত্রে রুট প্লেব্যাক, ১২টি কৌশলগত ডায়াগ্রাম ও আয়াত-সংখ্যা চার্ট সংযোজন।',
            'নিরবচ্ছিন্ন পড়ার জন্য নতুন আর্কাইভাল পেপার ও গভীর টিল রঙের সমন্বয়।',
          ]
        : isAr
        ? [
            'إدراج أطلس القرآن الكريم التفاعلي الكامل في تبويب القرآن الكريم.',
            'إضافة محاكاة المسارات على الخريطة و١٢ مخططاً تكتيكياً وتاريخياً.',
            'تصميم قراءة هادئ متوافق مع القراءة النهارية والليلية.',
          ]
        : [
            'Integrated the complete Qur’anic Atlas & historical map suite next to Topic Verses.',
            'Added route playback controls, all 12 schematic diagrams, and Verse Frequency chart view.',
            'Refined editorial archival reading layout across day & dark modes.',
          ],
    },
    {
      ver: '37.0',
      build: 'Build 392',
      date: isBn ? 'অক্টোবর ২০২৬' : isAr ? 'أكتوبر ٢٠٢٦' : 'Oct 2026',
      name: isBn ? 'সীরাত ২৪ ঘণ্টা ও সাহাবা সংস্করণ' : isAr ? 'إصدار السيرة ٢٤ ساعة' : 'Seerah 24 Hours & Sahaba Lineage',
      notes: isBn
        ? [
            'নবীজির দৈনন্দিন ২৪ ঘণ্টা ও ওফাতের শেষ ৪০ ঘণ্টার বিস্তারিত বিবরণ যুক্ত।',
            'হায়াতুস সাহাবা, আরবের গোত্র-বংশতালিকা এবং ম্যাপ ইন্টিগ্রেশন।',
          ]
        : isAr
        ? [
            'إضافة يوميات النبي ﷺ في ٢٤ ساعة وتفاصيل الساعات الأربعين الأخيرة.',
            'تطوير شجرة الأنساب العربية وخرائط الغزوات.',
          ]
        : [
            'Introduced Prophet’s 24-Hour daily Sunnah schedule and Passing 40 Hours chronicle.',
            'Expanded Hayatus Sahaba, Arabian Tribes genealogy, and historic battle coordinates.',
          ],
    },
    {
      ver: '36.0',
      build: 'Build 364',
      date: isBn ? 'আগস্ট ২০২৬' : isAr ? 'أغسطس ٢٠٢٦' : 'Aug 2026',
      name: isBn ? 'বিশ্বব্যাপী ১৪-ভাষা ও হিসনুল মুসলিম' : isAr ? 'إصدار اللغات الأربع عشرة' : '14-Language Sacred Engine',
      notes: isBn
        ? [
            'তাখরীজ ও হাদীসের সূত্রসহ সম্পূর্ণ হিসনুল মুসলিম ও দোয়া ভাণ্ডার সমৃদ্ধকরণ।',
            'বিশ্বজুড়ে পাঠকদের জন্য ১৪টি ভাষার তাৎক্ষণিক রূপান্তর সুবিধা।',
          ]
        : isAr
        ? [
            'إثراء حصن المسلم بتخريج الأحاديث والروايات الموثقة.',
            'دعم ١٤ لغة عالمية مع بقاء المتن العربي.',
          ]
        : [
            'Enriched Hisnul Muslim with verified Hadith references across collections.',
            'Rolled out 14-language localization while keeping sacred Arabic script untouched.',
          ],
    },
    {
      ver: '35.0',
      build: 'Build 320',
      date: isBn ? 'জুন ২০২৬' : isAr ? 'يونيو ٢٠٢٦' : 'Jun 2026',
      name: isBn ? 'স্মার্ট রিফ্রেশ ও অফলাইন স্যাঙ্কচুয়ারি' : isAr ? 'الملاذ الهادئ دون إنترنت' : 'Offline Sanctuary & Maghrib Refresh',
      notes: isBn
        ? [
            'প্রতি ফরজ সালাত, মাগরিব ও ম্যানুয়াল মোডে স্বয়ংক্রিয় তাসবীহ রিফ্রেশ সিস্টেম।',
            'সার্ভিস ওয়ার্কার ক্যাশিং-এর মাধ্যমে সম্পূর্ণ অফলাইন PWA ইনস্টলেশন।',
          ]
        : isAr
        ? [
            'نظام تجديد الأذكار التلقائي عند الصلوات أو صلاة المغرب.',
            'دعم التثبيت كتطبيق ويب تقدمي يعمل بالكامل دون اتصال.',
          ]
        : [
            'Launched automatic Prayer/Maghrib/Manual counter refresh modes.',
            'Built offline-first PWA core shell precaching for instant startup anywhere.',
          ],
    },
  ];

  const topicsMeta: { id: ChronicleTab; num: string; icon: typeof Sparkles; label: string; desc: string }[] = [
    { id: 'highlights', num: '01', icon: Sparkles, label: ui.tabs.highlights, desc: ui.tabDescs.highlights },
    { id: 'archive', num: '02', icon: Layers, label: ui.tabs.archive, desc: ui.tabDescs.archive },
    { id: 'timeline', num: '03', icon: History, label: ui.tabs.timeline, desc: ui.tabDescs.timeline },
    { id: 'colophon', num: '04', icon: Smartphone, label: ui.tabs.colophon, desc: ui.tabDescs.colophon },
  ];

  const surfaceBg = isDay
    ? 'bg-[#FBF9F5] border-stone-200 text-stone-900'
    : 'bg-[#06181f] border-[#184850] text-slate-100';
  const subtleBg = isDay ? 'bg-[#F3EEE4]/70' : 'bg-[#09222b]';
  const hairline = isDay ? 'border-stone-200' : 'border-teal-900/50';
  const accentText = isDay ? 'text-[#006747]' : 'text-emerald-300';

  const handleCopyEdition = () => {
    const summaryText = `${ui.editionTitle} (${APP_VERSION_CODE})\n${ui.editionTagline}\n\n${ui.dropCapLead}\n\n${ui.labels.device}: ${deviceModel} · ${ui.labels.os}: ${osVersion}`;
    copyToClipboard(summaryText);
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2400);
    if (soundEnabled) soundHaptics.playTap();
  };

  // Topic detail pane renderer (used both BESIDE on md+ desktop and as NEW SUBPAGE on mobile/compact)
  const renderTopicContent = (tab: ChronicleTab) => {
    if (tab === 'highlights') {
      const activeHighlight = selectedHighlightId
        ? highlightsData.find((h) => h.id === selectedHighlightId) || null
        : null;
      if (activeHighlight) {
        return (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setSelectedHighlightId(null);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                isDay
                  ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                  : 'bg-[#09222b] border-teal-800 text-emerald-300 hover:bg-[#0d2f3b]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{ui.hideNote}</span>
            </button>
            <div className={`p-4 rounded-xl border space-y-2.5 ${isDay ? 'bg-white border-stone-200' : 'bg-[#082029] border-teal-900/50'}`}>
              <div className={`text-xs font-mono font-bold tabular-nums ${accentText}`}>
                {activeHighlight.num}
              </div>
              <h4 className="text-base sm:text-lg font-extrabold font-serif leading-snug">
                {activeHighlight.title}
              </h4>
              <p className="text-xs text-stone-500 dark:text-slate-400">
                {activeHighlight.subtitle}
              </p>
              <p className={`pt-2.5 border-t ${hairline} text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-slate-200`}>
                {activeHighlight.craftNote}
              </p>
            </div>
          </div>
        );
      }

      return (
        <div className={`divide-y ${isDay ? 'divide-stone-200' : 'divide-teal-900/50'}`}>
          {highlightsData.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedHighlightId(item.id);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className="w-full text-left py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 cursor-pointer group"
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className={`text-xs font-mono font-bold tabular-nums shrink-0 ${accentText}`}>
                  {item.num}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <h4 className="text-sm sm:text-base font-bold font-serif leading-snug group-hover:underline">
                    {item.title}
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      );
    }

    if (tab === 'archive') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 border border-stone-200 dark:border-teal-900/50 rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-teal-900/50 bg-white dark:bg-[#082029]">
          {archiveStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-4 space-y-1 ${
                idx >= 2 ? 'sm:border-t border-stone-200 dark:border-teal-900/50' : ''
              }`}
            >
              <div className={`text-2xl sm:text-3xl font-extrabold font-serif tabular-nums ${accentText}`}>
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold">{stat.label}</div>
              <div className="text-[11px] text-stone-500 dark:text-slate-400">{stat.sub}</div>
            </div>
          ))}
        </div>
      );
    }

    if (tab === 'timeline') {
      const activeRel = selectedReleaseVer
        ? releasesTimeline.find((r) => r.ver === selectedReleaseVer) || null
        : null;
      if (activeRel) {
        return (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setSelectedReleaseVer(null);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                isDay
                  ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                  : 'bg-[#09222b] border-teal-800 text-emerald-300 hover:bg-[#0d2f3b]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{ui.hideNote}</span>
            </button>
            <div className={`p-4 rounded-xl border space-y-3 ${isDay ? 'bg-white border-stone-200' : 'bg-[#082029] border-teal-900/50'}`}>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className={`text-sm font-mono font-bold tabular-nums ${accentText}`}>
                  v{activeRel.ver}
                </span>
                <span className="text-xs font-mono tabular-nums text-stone-500 dark:text-slate-400">
                  · {activeRel.build} · {activeRel.date}
                </span>
              </div>
              <h4 className="text-base font-extrabold font-serif">{activeRel.name}</h4>
              <ol className={`space-y-2 pt-2 border-t ${hairline} text-xs sm:text-sm text-stone-700 dark:text-slate-200`}>
                {activeRel.notes.map((line, lIdx) => (
                  <li key={lIdx} className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] tabular-nums text-stone-400 dark:text-slate-500 shrink-0">
                      {String(lIdx + 1).padStart(2, '0')}
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        );
      }

      return (
        <div className={`divide-y ${isDay ? 'divide-stone-200' : 'divide-teal-900/50'}`}>
          {releasesTimeline.map((rel) => (
            <button
              key={rel.ver}
              type="button"
              onClick={() => {
                setSelectedReleaseVer(rel.ver);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className="w-full text-left py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 cursor-pointer group"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                <span className={`text-sm font-mono font-bold tabular-nums ${accentText}`}>
                  v{rel.ver}
                </span>
                <span className="text-xs sm:text-sm font-bold font-serif group-hover:underline">
                  {rel.name}
                </span>
                <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                  · {rel.build} · {rel.date}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#006747] dark:text-emerald-400" />
            <span>{ui.deviceHeading}</span>
          </h4>
          <dl className={`grid grid-cols-1 sm:grid-cols-2 border rounded-xl overflow-hidden ${hairline} bg-white dark:bg-[#082029]`}>
            {[
              { k: ui.labels.version, v: APP_VERSION_CODE },
              { k: ui.labels.build, v: '411 (Web & PWA)' },
              { k: ui.labels.device, v: deviceModel },
              { k: ui.labels.os, v: osVersion },
              { k: ui.labels.region, v: locationLabel },
              { k: ui.labels.storage, v: isBn ? 'সক্রিয় · অফলাইন প্রস্তুত' : isAr ? 'مفعّل · جاهز دون اتصال' : 'Active · Offline Ready' },
            ].map((row, idx) => (
              <div
                key={row.k}
                className={`px-3.5 py-2.5 flex items-baseline justify-between gap-2 text-xs border-b ${hairline} ${
                  idx % 2 === 0 ? 'sm:border-r' : ''
                } ${idx >= 4 ? 'sm:border-b-0 last:border-b-0' : ''}`}
              >
                <dt className="text-stone-500 dark:text-slate-400 font-medium">{row.k}</dt>
                <dd className="font-mono font-bold tabular-nums text-right truncate max-w-[60%]">
                  {row.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`p-4 rounded-xl border space-y-1.5 ${isDay ? 'bg-white border-stone-200' : 'bg-[#082029] border-teal-900/50'}`}>
          <div className={`text-xs font-bold flex items-center gap-1.5 ${accentText}`}>
            <Globe className="w-3.5 h-3.5" />
            <span>{ui.dedicationTitle}</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-slate-200 italic font-serif">
            {ui.dedicationBody}
          </p>
        </div>
      </div>
    );
  };

  const AstrolabeSeal = (
    <div className="shrink-0" aria-hidden="true">
      <svg viewBox="0 0 72 72" className="w-14 h-14">
        <circle
          cx="36"
          cy="36"
          r="33"
          fill="none"
          stroke={isDay ? '#006747' : '#6ee7b7'}
          strokeWidth="1"
          strokeOpacity="0.35"
        />
        <circle
          cx="36"
          cy="36"
          r="28"
          fill="none"
          stroke={isDay ? '#b45309' : '#fcd34d'}
          strokeWidth="0.8"
          strokeDasharray="2 3"
          strokeOpacity="0.5"
        />
        <rect
          x="17"
          y="17"
          width="38"
          height="38"
          rx="2"
          fill={isDay ? '#006747' : '#064e3b'}
          fillOpacity={isDay ? '0.07' : '0.45'}
          stroke={isDay ? '#006747' : '#6ee7b7'}
          strokeWidth="1.25"
        />
        <rect
          x="17"
          y="17"
          width="38"
          height="38"
          rx="2"
          transform="rotate(45 36 36)"
          fill="none"
          stroke={isDay ? '#006747' : '#6ee7b7'}
          strokeWidth="1.25"
        />
        <circle
          cx="36"
          cy="36"
          r="14"
          fill={isDay ? '#FBF9F5' : '#06181f'}
          stroke={isDay ? '#b45309' : '#fcd34d'}
          strokeWidth="1"
        />
        <text
          x="36"
          y="40"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fontFamily="serif"
          fill={isDay ? '#006747' : '#6ee7b7'}
        >
          38.1
        </text>
      </svg>
    </div>
  );

  // Active topic shown BESIDE on desktop (!compact md+), defaults to 'highlights' when none explicitly opened yet
  const desktopTopic: ChronicleTab = selectedTopic ?? 'highlights';
  const activeMeta = topicsMeta.find((t) => t.id === (selectedTopic ?? desktopTopic))!;

  // 1) DEDICATED SUBPAGE MODE (when compact=true OR on mobile < md when a topic is clicked)
  const renderSubpage = (topic: ChronicleTab, wrapperClassName: string) => {
    const meta = topicsMeta.find((t) => t.id === topic)!;
    const Icon = meta.icon;
    return (
      <div className={wrapperClassName}>
        <div className={`px-4 sm:px-5 py-3 border-b ${hairline} ${subtleBg} flex items-center justify-between gap-3`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={backToIndex}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                isDay
                  ? 'bg-white border-stone-300 text-stone-800 hover:bg-stone-100'
                  : 'bg-[#082029] border-teal-800 text-emerald-300 hover:bg-[#0d2f3b]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{ui.backToTopics}</span>
            </button>
            <div className="min-w-0 flex items-center gap-2">
              <Icon className={`w-4 h-4 shrink-0 ${accentText}`} />
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-extrabold font-serif truncate">{meta.label}</h4>
              </div>
            </div>
          </div>
          <span className={`text-xs font-mono font-bold tabular-nums shrink-0 ${accentText}`}>
            {meta.num} / 04
          </span>
        </div>
        <div className="p-4 sm:p-5">{renderTopicContent(topic)}</div>
      </div>
    );
  };

  // 2) COMPACT MODAL MODE: pure Index -> New Subpage switch (never opens underneath!)
  if (compact) {
    return (
      <section ref={rootRef} className={`rounded-2xl border overflow-hidden ${surfaceBg}`}>
        {selectedTopic ? (
          renderSubpage(selectedTopic, '')
        ) : (
          <>
            <div className={`p-4 sm:p-5 border-b ${hairline} ${subtleBg}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  {AstrolabeSeal}
                  <div className="min-w-0 space-y-1">
                    <div className="text-[11px] font-mono tabular-nums tracking-wider uppercase text-stone-500 dark:text-slate-400">
                      {ui.kicker}
                    </div>
                    <h3 className={`text-base sm:text-lg font-extrabold font-serif text-balance leading-snug ${accentText}`}>
                      {ui.editionTitle}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                      {ui.editionTagline}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEdition}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                    copiedToast
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : isDay
                      ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                      : 'bg-[#0c2731] border-teal-800 text-slate-200 hover:bg-[#123644]'
                  }`}
                >
                  {copiedToast ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{copiedToast ? ui.copied : ui.copyEdition}</span>
                </button>
              </div>
              <p
                className={`mt-3.5 pt-3 border-t ${hairline} text-xs leading-relaxed text-stone-700 dark:text-slate-200`}
              >
                {ui.dropCapLead}
              </p>
            </div>

            <div className="p-4 sm:p-5 space-y-2.5">
              <div className="text-[11px] text-stone-500 dark:text-slate-400 font-medium">
                {ui.chooseTopicHint}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {topicsMeta.map((topic) => {
                  const Icon = topic.icon;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => openTopic(topic.id)}
                      className={`text-left p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-3 group ${
                        isDay
                          ? 'bg-white border-stone-200 hover:border-[#006747]/50 hover:bg-[#FBF9F5]'
                          : 'bg-[#082029] border-teal-900/50 hover:border-emerald-400/50 hover:bg-[#0c2b37]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className={`text-xs font-mono font-bold tabular-nums mt-0.5 shrink-0 ${accentText}`}>
                          {topic.num}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold font-serif flex items-center gap-1.5 group-hover:underline">
                            <Icon className={`w-3.5 h-3.5 shrink-0 ${accentText}`} />
                            <span className="truncate">{topic.label}</span>
                          </div>
                          <div className="text-[11px] text-stone-500 dark:text-slate-400 truncate mt-0.5">
                            {topic.desc}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-stone-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </section>
    );
  }

  // 3) FULL SETTINGS VIEW:
  //    - Mobile (< md): Index Screen -> New Subpage (with Back button)
  //    - Desktop (md+): Side-by-Side (Left Index Rail + Right Reading Pane BESIDE IT — never underneath!)
  return (
    <section ref={rootRef} className={`rounded-2xl border overflow-hidden ${surfaceBg}`}>
      {/* Mobile (< md): Subpage when a topic is selected */}
      {selectedTopic && renderSubpage(selectedTopic, 'md:hidden')}

      {/* Mobile (< md): Topic Index when no subpage is open */}
      {!selectedTopic && (
        <div className="md:hidden">
          <div className={`p-4 border-b ${hairline} ${subtleBg}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                {AstrolabeSeal}
                <div className="min-w-0 space-y-1">
                  <div className="text-[11px] font-mono tabular-nums tracking-wider uppercase text-stone-500 dark:text-slate-400">
                    {ui.kicker}
                  </div>
                  <h3 className={`text-base font-extrabold font-serif leading-snug ${accentText}`}>
                    {ui.editionTitle}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                    {ui.editionTagline}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEdition}
                aria-label={ui.copyEdition}
                className={`p-2 rounded-lg border text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer transition ${
                  copiedToast
                    ? 'bg-[#006747] text-white border-[#006747]'
                    : isDay
                    ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    : 'bg-[#0c2731] border-teal-800 text-slate-200 hover:bg-[#123644]'
                }`}
              >
                {copiedToast ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className={`mt-3 pt-3 border-t ${hairline} text-xs leading-relaxed text-stone-700 dark:text-slate-200`}>
              {ui.dropCapLead}
            </p>
          </div>
          <div className="p-4 space-y-2.5">
            {topicsMeta.map((topic) => {
              const Icon = topic.icon;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-3 group ${
                    isDay
                      ? 'bg-white border-stone-200 hover:border-[#006747]/50'
                      : 'bg-[#082029] border-teal-900/50 hover:border-emerald-400/50'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`text-xs font-mono font-bold tabular-nums mt-0.5 shrink-0 ${accentText}`}>
                      {topic.num}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold font-serif flex items-center gap-1.5">
                        <Icon className={`w-3.5 h-3.5 shrink-0 ${accentText}`} />
                        <span className="truncate">{topic.label}</span>
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-slate-400 truncate mt-0.5">
                        {topic.desc}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop (md+): Side-by-Side Split Layout (Index Rail on Left + Active Topic BESIDE on Right) */}
      <div className="hidden md:grid md:grid-cols-12">
        {/* Left Navigation & Edition Masthead Rail */}
        <div className={`md:col-span-5 border-r ${hairline} ${subtleBg} p-5 flex flex-col justify-between gap-5`}>
          <div className="space-y-4">
            <div className="flex items-start gap-3.5">
              {AstrolabeSeal}
              <div className="min-w-0 space-y-1">
                <div className="text-[10px] font-mono tabular-nums tracking-wider uppercase text-stone-500 dark:text-slate-400">
                  {ui.kicker}
                </div>
                <h3 className={`text-lg font-extrabold font-serif leading-snug ${accentText}`}>
                  {ui.editionTitle}
                </h3>
                <p className="text-xs text-stone-600 dark:text-slate-300 leading-relaxed">
                  {ui.editionTagline}
                </p>
              </div>
            </div>

            <p
              className={`pt-3 border-t ${hairline} text-xs leading-relaxed text-stone-700 dark:text-slate-200 first-letter:text-2xl first-letter:font-serif first-letter:font-extrabold first-letter:float-left first-letter:mr-2 first-letter:leading-none ${
                isDay ? 'first-letter:text-[#006747]' : 'first-letter:text-emerald-300'
              }`}
            >
              {ui.dropCapLead}
            </p>

            {/* Vertical Topic Selector */}
            <nav className="space-y-1.5 pt-1" aria-label={ui.editionTitle}>
              {topicsMeta.map((topic) => {
                const Icon = topic.icon;
                const active = desktopTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => openTopic(topic.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2.5 ${
                      active
                        ? 'bg-[#006747] text-white border-[#006747] shadow-xs'
                        : isDay
                        ? 'bg-white border-stone-200 text-stone-800 hover:bg-stone-100'
                        : 'bg-[#082029] border-teal-900/50 text-slate-200 hover:bg-[#0d2d39]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`text-xs font-mono font-bold tabular-nums shrink-0 ${
                          active ? 'text-emerald-200' : accentText
                        }`}
                      >
                        {topic.num}
                      </span>
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold font-serif truncate">{topic.label}</div>
                        <div
                          className={`text-[10px] truncate ${
                            active ? 'text-emerald-100/85' : 'text-stone-500 dark:text-slate-400'
                          }`}
                        >
                          {topic.desc}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : 'text-stone-400'}`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          <button
            type="button"
            onClick={handleCopyEdition}
            className={`w-full px-3 py-2 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
              copiedToast
                ? 'bg-[#006747] text-white border-[#006747]'
                : isDay
                ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                : 'bg-[#0c2731] border-teal-800 text-slate-200 hover:bg-[#123644]'
            }`}
          >
            {copiedToast ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedToast ? ui.copied : ui.copyEdition}</span>
          </button>
        </div>

        {/* Right Side-by-Side Reading Pane (BESIDE the left index) */}
        <div className="md:col-span-7 flex flex-col">
          <div className={`px-6 py-4 border-b ${hairline} flex items-center justify-between gap-3`}>
            <div className="flex items-center gap-2.5 min-w-0">
              {(() => {
                const ActiveIcon = activeMeta.icon;
                return <ActiveIcon className={`w-4 h-4 shrink-0 ${accentText}`} />;
              })()}
              <div className="min-w-0">
                <h4 className="text-base font-extrabold font-serif truncate">{activeMeta.label}</h4>
                <p className="text-[11px] text-stone-500 dark:text-slate-400 truncate">{activeMeta.desc}</p>
              </div>
            </div>
            <span className={`text-xs font-mono font-bold tabular-nums shrink-0 ${accentText}`}>
              {activeMeta.num} / 04
            </span>
          </div>
          <div className="p-6 flex-1">{renderTopicContent(desktopTopic)}</div>
        </div>
      </div>
    </section>
  );
};
