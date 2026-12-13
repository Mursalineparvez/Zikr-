import React, { useState, useEffect } from 'react';
import {
  UMRAH_STEPS,
  HAJJ_DAYS_GUIDE,
  IHRAM_PROHIBITIONS,
  IHRAM_PROHIBITIONS_EN,
  MIQAT_LOCATIONS,
  MADINAH_ZIYARAH_PLACES,
  PILGRIM_PACKING_LIST,
  HajjStepItem,
} from '../data/hajjUmrahData';
import {
  UMRAH_HOME_JOURNEY_STEPS,
  HAJJ_HOME_JOURNEY_STEPS,
  JourneyStep,
} from '../data/homeToHomeJourneyData';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  Compass,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  Award,
  Sparkles,
  RotateCcw,
  Plane,
  Luggage,
  MapPin,
  CheckSquare,
  Square,
  Footprints,
  PhoneCall,
  Languages,
  Info,
  ShieldAlert,
  Tv,
  Home,
  BookOpen,
  Camera,
} from 'lucide-react';
import { soundHaptics, playArabicVoice, VoiceGender } from '../utils/audioHaptics';
import { HAJJ_UMRAH_UI } from '../utils/appTranslations';
import { LiveAnimationStudio } from './LiveAnimationStudio';
import { ArabianIllustratedMapView } from './ArabianIllustratedMapView';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import { SahabiderHajjArchive } from './SahabiderHajjArchive';
import { replaceAppRouteUrl } from '../utils/backNavigation';

interface HajjUmrahViewProps {
  soundEnabled: boolean;
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  voiceGender?: VoiceGender;
  initialTab?: HajjTab;
}

type HajjTab = 'umrah_hub' | 'hajj_hub' | 'arabian_map' | 'home_journey_hub' | 'essentials_hub' | 'sahaba_hajj_book';
type JourneySubTab = 'umrah_journey' | 'hajj_journey';

interface HajjRoutePhotoItem {
  id: number;
  nameBn: string;
  nameEn: string;
  placeBn: string;
  placeEn: string;
  arabicName: string;
  imageUrl: string;
  descBn: string;
  descEn: string;
  checklistBn: string[];
  checklistEn: string[];
  duaArabic?: string;
  duaMeaningBn?: string;
  duaMeaningEn?: string;
}

const HAJJ_ROUTE_PHOTOS: HajjRoutePhotoItem[] = [
  {
    id: 1,
    nameBn: '৮ই জিলহজ (১ম দিন)',
    nameEn: '8th Dhul Hijjah (Day 1)',
    placeBn: 'মিনা তাঁবুর শহর',
    placeEn: 'Mina Tent City',
    arabicName: 'مِينَى - مَدِينَةُ الخِيَامِ',
    imageUrl: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=1200&q=80',
    descBn: '৮ই জিলহজ সকালে মক্কা বা হোটেল থেকে ইহরাম বেঁধে মিনার তাঁবুর শহরে পৌঁছাতে হয়। এখানে জোহর, আসর, মাগরিব, এশা ও ৯ই জিলহজ ফজর নামাজ কসর করে আদায় করা সুন্নাত।',
    descEn: 'On the 8th of Dhul Hijjah, pilgrims proceed to Mina tent city in Ihram, offering 5 daily prayers (shortened).',
    checklistBn: [
      'মক্কায় নিজ হোটেল থেকে ইহরামের পোশাক পরিধান করুন।',
      'মিনার তাঁবুতে নিজের নির্ধারিত ব্লকে অবস্থান নিন।',
      'জোহর, আসর, মাগরিব, এশা ও ফজর সালাত কসর করে আদায় করুন।',
      'বেশি বেশি তালবিয়াহ পাঠ ও আল্লাহর জিকিরে সময় কাটান।'
    ],
    checklistEn: [
      'Don Ihram garments at hotel before departing for Mina.',
      'Settle in assigned tent block in Mina.',
      'Pray 5 daily prayers shortened (Kasr).',
      'Recite Talbiyah and Dhikr continuously.'
    ],
    duaArabic: 'لَبَّيْكَ اللَّهُمَّ حَجًّا، لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ',
    duaMeaningBn: 'আমি হজের উদ্দেশ্যে হাজির হে আল্লাহ, আমি হাজির।',
    duaMeaningEn: 'Here I am, O Allah, for Hajj; here I am.',
  },
  {
    id: 2,
    nameBn: '৯ই জিলহজ (২য় দিন - বেলা)',
    nameEn: '9th Dhul Hijjah (Day 2 - Day)',
    placeBn: 'আরাফাতের ময়দান ও জাবালে রহমত',
    placeEn: 'Plains of Arafah & Mount Mercy',
    arabicName: 'عَرَفَةَ - جَبَلُ الرَّحْمَةِ',
    imageUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80',
    descBn: 'হজের সবচেয়ে গুরুত্বপূর্ণ ও প্রধান রোকন হলো ৯ই জিলহজ জোহর থেকে সূর্যাস্ত পর্যন্ত আরাফাতের ময়দানে অবস্থান (ওকুফ)। এখানে মসজিদে নামিরা থেকে খুতবা সম্প্রচার করা হয় এবং জোহর-আসর একসাথে পড়া হয়।',
    descEn: 'Wuquf in Arafah is the peak ritual of Hajj from Zuhr to sunset on the 9th of Dhul Hijjah.',
    checklistBn: [
      '৯ই জিলহজ সকালে মিনা থেকে আরাফাতের ময়দানে গমন করুন।',
      'জোহর ও আসর নামাজ কসর ও জমা করে একসাথে পড়ুন।',
      'সূর্যাস্ত পর্যন্ত কেবলামুখী হয়ে দু হাত তুলে অঝোর ধারায় কান্নাকাটি করে দোয়া করুন।',
      'আরাফাতের দিনে বেশি বেশি ইস্তিগফার ও লা-ইলাহা ইল্লাল্লাহু পড়ুন।'
    ],
    checklistEn: [
      'Proceed from Mina to Arafah on the 9th morning.',
      'Combine and shorten Zuhr and Asr prayers.',
      'Face Qibla and make intense supplications until sunset.',
      'Recite Istighfar and Kalimah Tayyibah abundantly.'
    ],
    duaArabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    duaMeaningBn: 'আল্লাহ ছাড়া কোনো মাবুদ নেই, তিনি একক, তাঁর কোনো শরিক নেই। রাজত্ব ও প্রশংসা তাঁরই।',
    duaMeaningEn: 'There is no deity worthy of worship except Allah alone without partner; to Him belongs the dominion and all praise, and He has power over everything.',
  },
  {
    id: 3,
    nameBn: '৯ই জিলহজ (২য় দিন - রাত)',
    nameEn: '9th Dhul Hijjah (Day 2 - Night)',
    placeBn: 'মুজদালিফা (খোলা আকাশ)',
    placeEn: 'Muzdalifah Night Under Open Sky',
    arabicName: 'المُزْدَلِفَةُ',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80',
    descBn: 'আরাফাতে সূর্যাস্তের পর মাগরিব না পড়ে মুজদালিফার দিকে রওয়ানা হতে হয়। মুজদালিফায় পৌঁছে মাগরিব ও এশা একসাথে পড়ে খোলা আকাশের নিচে পাথরের ওপর রাত্রিযাপন করা ও জামারাতের জন্য কঙ্কর সংগ্রহ করা সুন্নাত।',
    descEn: 'After sunset in Arafah, travel to Muzdalifah, combine Maghrib and Isha, rest under the stars and collect pebbles.',
    checklistBn: [
      'আরাফাতে সূর্যাস্তের সাথে সাথে মুজদালিফার উদ্দেশ্যে রওয়ানা হোন।',
      'মুজদালিফায় পৌঁছে মাগরিব ও এশা সালাত একসাথে আদায় করুন।',
      'খোলা আকাশের নিচে বিশ্রাম নিন ও ফজর পর্যন্ত রাত্রিযাপন করুন।',
      'জামারাত শয়তানকে পাথর মারার জন্য অন্তত ৭০টি ছোট কঙ্কর সংগ্রহ করুন।'
    ],
    checklistEn: [
      'Depart Arafah after sunset for Muzdalifah.',
      'Combine Maghrib and Isha prayers upon arrival.',
      'Rest under open sky until Fajr.',
      'Collect 70 small pebbles for Jamarat stoning.'
    ],
    duaArabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ المَغْفِرَةَ وَالعَافِيَةَ',
    duaMeaningBn: 'হে আল্লাহ, আমি আপনার কাছে ক্ষমা ও নিরাপত্তা প্রার্থনা করছি।',
    duaMeaningEn: 'O Allah, I ask You for forgiveness and well-being.',
  },
  {
    id: 4,
    nameBn: '১০ই জিলহজ (৩য় দিন - কোরবানির দিন)',
    nameEn: '10th Dhul Hijjah (Day 3 - Eid Day)',
    placeBn: 'জামারাত ও মক্কা শরিফ',
    placeEn: 'Jamarat Stoning Bridge & Makkah',
    arabicName: 'الجَمَرَاتُ وَمَكَّةُ',
    imageUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80',
    descBn: '১০ই জিলহজ সকালে মুজদালিফা থেকে মিনায় ফিরে শুধু বড় শয়তানকে (জামরাতুল আকাবা) ৭টি কঙ্কর মারা, কোরবানি সম্পন্ন করা, মাথা মুণ্ডন (হলক) করে ইহরাম খোলা এবং মক্কায় গিয়ে তাওয়াফে ইফাদা করা।',
    descEn: 'On 10th Dhul Hijjah, stone Jamrat al-Aqaba with 7 pebbles, sacrifice animal, shave head, and perform Tawaf al-Ifadah.',
    checklistBn: [
      'মুজদালিফায় ফজর পড়ে মিনায় এসে বড় শয়তানকে ৭টি কঙ্কর মারুন।',
      'হাদি বা কোরবানি সম্পন্ন করুন।',
      'মাথা মুণ্ডন (হলক) বা চুল ছেঁটে (তাকসির) ইহরামের বিধিনিষেধ থেকে মুক্ত হোন।',
      'মক্কায় মসজিদুল হারামে গিয়ে হজের ফরজ তাওয়াফ (তাওয়াফে ইফাদা) ও সাঈ করুন।'
    ],
    checklistEn: [
      'Stone Jamrat al-Aqaba with 7 pebbles.',
      'Fulfill animal sacrifice (Qurbani).',
      'Shave or trim hair to exit Ihram.',
      'Perform obligatory Tawaf al-Ifadah and Sa\'i in Makkah.'
    ],
    duaArabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ، رَغْمًا لِلشَّيْطَانِ وَرِضًا لِلرَّحْمَنِ',
    duaMeaningBn: 'আল্লাহর নামে, আল্লাহ সর্বশ্রেষ্ঠ। শয়তানের অপমানের জন্য এবং দয়াময়ের সন্তুষ্টির জন্য।',
    duaMeaningEn: 'In the name of Allah, Allah is the Greatest—in defiance of Satan and seeking the pleasure of the Most Merciful.',
  },
  {
    id: 5,
    nameBn: '১১-১৩ই জিলহজ (৪র্থ ও ৫ম দিন)',
    nameEn: '11th-13th Dhul Hijjah (Days 4 & 5)',
    placeBn: 'মিনা তাঁবু ও বিদায়ী তাওয়াফ',
    placeEn: 'Mina Stoning & Farewell Tawaf',
    arabicName: 'أَيَّامُ التَّشْرِيقِ وَطَوَافُ الوَدَاعِ',
    imageUrl: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=80',
    descBn: 'আইয়ামে তাশরিকের দিনগুলোতে মিনায় তাঁবুতে রাত্রিযাপন করে প্রতিদিন জোহরের পর ছোট, মধ্যম ও বড় ৩টি শয়তানকেই ৭টি করে মোট ২১টি কঙ্কর মারা এবং মক্কা ত্যাগের পূর্বে বিদায়ী তাওয়াফ (তাওয়াফে ওয়াদা) সম্পন্ন করা।',
    descEn: 'Stay in Mina, stone all 3 Jamarat pillars daily with 21 pebbles, then complete Farewell Tawaf in Makkah.',
    checklistBn: [
      '১১ ও ১২ই জিলহজ মিনায় তাঁবুতে রাত্রিযাপন করুন।',
      'প্রতিদিন জোহরের পর ছোট, মধ্যম ও বড় তিন শয়তানকে ৭টি করে মোট ২১টি কঙ্কর মারুন।',
      'মক্কা ত্যাগ করার পূর্বে ৭ চক্কর বিদায়ী তাওয়াফ (তাওয়াফে ওয়াদা) সম্পন্ন করুন।',
      'আল্লাহর অশেষ শুকরিয়া আদায় করে নিজ দেশে ও পরিবারে ফিরে আসুন।'
    ],
    checklistEn: [
      'Stay overnight in Mina tents on 11th & 12th Dhul Hijjah.',
      'Stone all three Jamarat pillars daily with 21 pebbles.',
      'Perform Farewell Tawaf before departing Makkah.',
      'Return home safely with deep gratitude to Allah.'
    ],
    duaArabic: 'اللَّهُمَّ لَا تَجْعَلْ هَذَا آخِرَ العَهْدِ مِنْ بَيْتِكَ الحَرَامِ',
    duaMeaningBn: 'হে আল্লাহ, আপনি আমার এই সফরকে আপনার পবিত্র ঘরের শেষ সাক্ষাত বানাবেন না।',
    duaMeaningEn: 'O Allah, do not make this my final visit to Your Sacred House.',
  },
];

export const HajjUmrahView: React.FC<HajjUmrahViewProps> = ({
  soundEnabled,
  themeMode = 'night',
  selectedLanguage = 'bn',
  voiceGender = 'male',
  initialTab = 'home_journey_hub',
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const [activeTab, setActiveTab] = useState<HajjTab>(initialTab);
  const [journeySubTab, setJourneySubTab] = useState<JourneySubTab>('umrah_journey');
  const [showStudioModal, setShowStudioModal] = useState<boolean>(false);
  const [activeHajjMapDay, setActiveHajjMapDay] = useState<number>(1);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const slugMap: Record<HajjTab, string> = {
      home_journey_hub: '/hajj',
      umrah_hub: '/hajj/umrah',
      hajj_hub: '/hajj/hajj-guide',
      arabian_map: '/hajj/map',
      essentials_hub: '/hajj/duas',
      sahaba_hajj_book: '/hajj/sahaba',
    };
    const expected = slugMap[activeTab] || '/hajj';
    if (window.location.pathname + window.location.search !== expected) {
      replaceAppRouteUrl(expected, { appModule: 'other', appSub: 'hajj_checklist' });
    }
  }, [activeTab]);

  // Individual Action Checklist Item States (Persistent)
  const [actionCheckedState, setActionCheckedState] = useState<Record<string, boolean>>(() => {
    try {
      const s = localStorage.getItem('zikrmate_action_items_checked');
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });

  // Packing Checklist State (Persistent)
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>(() => {
    try {
      const s = localStorage.getItem('zikrmate_hajj_packing_checked');
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });

  const toggleActionItem = (stepId: string, index: number) => {
    const key = `${stepId}_act_${index}`;
    setActionCheckedState((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('zikrmate_action_items_checked', JSON.stringify(next));
      } catch {}
      return next;
    });
    if (soundEnabled) soundHaptics.playTap();
  };

  const togglePackedItem = (id: string) => {
    setPackedItems((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('zikrmate_hajj_packing_checked', JSON.stringify(next));
      } catch {}
      return next;
    });
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleSpeakArabic = (text: string) => {
    if (soundEnabled) soundHaptics.playTap();
    playArabicVoice(text, voiceGender);
  };

  const [shareState, setShareState] = useState<{
    content: ShareableContent;
    focus: 'share' | 'download';
  } | null>(null);

  // Selected Hajj Route Photo Item
  const activeRouteDetail = HAJJ_ROUTE_PHOTOS.find((r) => r.id === activeHajjMapDay) || HAJJ_ROUTE_PHOTOS[0];

  const openHajjPageShare = (focus: 'share' | 'download') => {
    const fullDoc = [
      `=== ${isBn ? 'ওমরাহের ধাপসমূহ' : 'Umrah Steps'} ===\n` +
        UMRAH_STEPS.map(
          (s) =>
            `${isBn ? s.dayOrStageBn : s.dayOrStageEn}: ${isBn ? s.titleBn : s.titleEn}\n${isBn ? s.summaryBn : s.summaryEn}\n` +
            (isBn ? s.actionItems : s.actionItemsEn).map((a) => `• ${a}`).join('\n')
        ).join('\n\n'),
      `=== ${isBn ? 'হজের ৫ দিন' : '5 Days of Hajj'} ===\n` +
        HAJJ_ROUTE_PHOTOS.map(
          (r) =>
            `${isBn ? r.nameBn : r.nameEn} (${isBn ? r.placeBn : r.placeEn})\n${isBn ? r.descBn : r.descEn}\n` +
            (isBn ? r.checklistBn : r.checklistEn).map((c) => `• ${c}`).join('\n')
        ).join('\n\n'),
    ].join('\n\n====================================\n\n');

    setShareState({
      focus,
      content: {
        badge: isBn ? 'হজ্জ ও ওমরাহ গাইড' : 'Hajj & Umrah Complete Guide',
        title: HAJJ_UMRAH_UI.bannerTitle[selectedLanguage],
        subtitle: HAJJ_UMRAH_UI.bannerSub[selectedLanguage],
        arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ',
        body: isBn
          ? 'ওমরাহ ও হজের ৫ দিনের পূর্ণাঙ্গ গাইড, সচিত্র মানচিত্র, করণীয় চেকলিস্ট, মিকাত এবং প্রামাণ্য দোয়া সমূহ।'
          : 'Complete guide to Umrah, 5 Days of Hajj, Miqat locations, action checklists, and authentic supplications.',
        fullDocumentText: fullDoc,
        fileNamePrefix: 'Hajj-Umrah-Complete-Guide',
      },
    });
  };

  // If user opened the dedicated Studio Page
  if (showStudioModal) {
    return (
      <LiveAnimationStudio
        onBack={() => setShowStudioModal(false)}
        soundEnabled={soundEnabled}
        themeMode={themeMode}
        selectedLanguage={selectedLanguage}
        voiceGender={voiceGender}
      />
    );
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Simple Flat Hajj & Umrah Header */}
      <div
        className={`pb-4 border-b transition-colors ${
          isDay ? 'border-[#dcebe8]' : 'border-[#163640]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-0.5 min-w-0 flex-1">
            <div className={`flex items-center gap-1.5 text-[11px] sm:text-xs font-bold min-w-0 ${isDay ? 'text-emerald-700' : 'text-emerald-300'}`}>
              <Compass className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isDay ? 'text-amber-600' : 'text-amber-400'}`} />
              <span className="font-arabic text-xs sm:text-sm truncate">الحَجُّ وَالعُمْرَةُ</span>
              <span className="opacity-40 hidden md:inline">•</span>
              <span className="hidden md:inline">All Duas, Ayats &amp; Real Location Photos</span>
            </div>

            <h2 className={`text-base sm:text-2xl font-black tracking-tight truncate ${isDay ? 'text-[#006747]' : 'text-white'}`}>
              {HAJJ_UMRAH_UI.bannerTitle[selectedLanguage]}
            </h2>

            <p className={`text-[11px] sm:text-sm max-w-2xl leading-snug truncate ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
              {HAJJ_UMRAH_UI.bannerSub[selectedLanguage]}
            </p>
          </div>

          <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0">
            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => openHajjPageShare('share')}
              onDownload={() => openHajjPageShare('download')}
            />
            <button
              onClick={() =>
                handleSpeakArabic(
                  'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ'
                )
              }
              className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-[11px] sm:text-xs transition active:scale-95 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 border border-amber-300"
              title={isBn ? (voiceGender === 'female' ? 'তালবিয়া অডিও শুনুন (নারী কণ্ঠে)' : 'তালবিয়া অডিও শুনুন (পুরুষ কণ্ঠে)') : (voiceGender === 'female' ? 'Play Talbiyah Audio (Female Voice)' : 'Play Talbiyah Audio (Male Voice)')}
            >
              <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-950 shrink-0" />
              <span className="sm:hidden">{isBn ? 'তালবিয়াহ' : 'Talbiyah'}</span>
              <span className="hidden sm:inline">{isBn ? 'তালবিয়াহ অডিও শুনুন' : 'Play Talbiyah'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 MASTER TABS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 p-1.5 rounded-2xl bg-slate-200 dark:bg-[#081f24] border border-slate-300 dark:border-[#14424a] shadow-inner">
        <button
          onClick={() => {
            setActiveTab('umrah_hub');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'umrah_hub'
              ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 scale-[1.02] border border-amber-300'
              : 'text-slate-700 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-[#0e2f36]'
          }`}
        >
          <span className="text-base">🕋</span>
          <span className="truncate">{isBn ? 'ওমরাহ গাইড' : 'Umrah'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('hajj_hub');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'hajj_hub'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/30 scale-[1.02] border border-emerald-400/50'
              : 'text-slate-700 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-[#0e2f36]'
          }`}
        >
          <span className="text-base">⛺</span>
          <span className="truncate">{isBn ? 'হজের ৫ দিন' : '5 Days Hajj'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('arabian_map');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'arabian_map'
              ? 'bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/30 scale-[1.02] border border-amber-300'
              : 'text-slate-700 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-[#0e2f36]'
          }`}
        >
          <span className="text-base">🗺️</span>
          <span className="truncate">{isBn ? 'সচিত্র মানচিত্র' : 'Pictorial Map'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('home_journey_hub');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'home_journey_hub'
              ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-950/30 scale-[1.02] border border-teal-400/50'
              : 'text-slate-700 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-[#0e2f36]'
          }`}
        >
          <span className="text-base">🏠</span>
          <span className="truncate">{isBn ? 'হজ চেকলিস্ট' : 'Checklists'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('essentials_hub');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'essentials_hub'
              ? 'bg-gradient-to-r from-teal-700 to-emerald-800 text-white shadow-lg shadow-teal-950/30 scale-[1.02] border border-teal-400/50'
              : 'text-slate-700 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-[#0e2f36]'
          }`}
        >
          <span className="text-base">🎒</span>
          <span className="truncate">{isBn ? 'মিকাত ও ব্যাগ' : 'Essentials'}</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('sahaba_hajj_book');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`py-3 px-2 sm:px-3 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer col-span-2 sm:col-span-1 lg:col-span-1 ${
            activeTab === 'sahaba_hajj_book'
              ? 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/30 scale-[1.02] border border-amber-300'
              : 'text-slate-700 dark:text-emerald-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/50 dark:hover:bg-[#0e2f36]'
          }`}
        >
          <span className="text-base">📖</span>
          <span className="truncate">{isBn ? 'সাহাবীদের হজ ও উমরাহ' : 'Sahaba Hajj Book'}</span>
        </button>
      </div>

      {/* ======================================================= */}
      {/* 🕋 TAB 1: COMPLETE UMRAH HUB                              */}
      {/* ======================================================= */}
      {activeTab === 'umrah_hub' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className={`pb-2.5 border-b flex items-center justify-between ${isDay ? 'border-[#dcebe8] text-[#006747]' : 'border-[#163640] text-amber-300'}`}>
            <h3 className="text-sm font-black">{isBn ? '🕋 ওমরাহের ধাপসমূহ, দোয়া ও প্র্যাকটিক্যাল নির্দেশিকা' : '🕋 Umrah Steps, Duas & Practical Guide'}</h3>
          </div>

          {UMRAH_STEPS.map((step: HajjStepItem) => {
            return (
              <div
                key={step.id}
                className={`p-6 rounded-3xl border shadow-xl space-y-5 ${
                  isDay ? 'bg-white border-slate-200' : 'bg-[#0a242a] border-[#16444e]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-teal-900/40 pb-4">
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">
                      {isBn ? step.dayOrStageBn : step.dayOrStageEn}
                    </span>
                    <h4 className={`text-sm sm:text-lg font-black truncate ${isDay ? 'text-slate-900' : 'text-white'}`}>
                      {isBn ? step.titleBn : step.titleEn}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {step.arabicTitle && (
                      <span className="hidden md:inline font-arabic text-base text-amber-600 dark:text-amber-400 font-bold px-3 py-1 rounded-xl bg-amber-500/10">
                        {step.arabicTitle}
                      </span>
                    )}
                    <ShareDownloadButtons
                      variant="compact"
                      selectedLanguage={selectedLanguage}
                      themeMode={themeMode}
                      onShare={() => {
                        const actions = (isBn ? step.actionItems : step.actionItemsEn) || [];
                        setShareState({
                          focus: 'share',
                          content: {
                            badge: isBn ? step.dayOrStageBn : step.dayOrStageEn,
                            title: isBn ? step.titleBn : step.titleEn,
                            arabic: step.arabicTitle,
                            body: isBn ? step.summaryBn : step.summaryEn,
                            highlights: actions,
                            fileNamePrefix: `Umrah-${step.id}`,
                          },
                        });
                      }}
                      onDownload={() => {
                        const actions = (isBn ? step.actionItems : step.actionItemsEn) || [];
                        setShareState({
                          focus: 'download',
                          content: {
                            badge: isBn ? step.dayOrStageBn : step.dayOrStageEn,
                            title: isBn ? step.titleBn : step.titleEn,
                            arabic: step.arabicTitle,
                            body: isBn ? step.summaryBn : step.summaryEn,
                            highlights: actions,
                            fileNamePrefix: `Umrah-${step.id}`,
                          },
                        });
                      }}
                    />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-emerald-300 leading-relaxed">
                  {isBn ? step.summaryBn : step.summaryEn}
                </p>

                {/* INDIVIDUAL ACTION CHECKLIST ITEMS */}
                <div className="space-y-2.5 pt-1">
                  <div className="text-xs font-bold text-slate-500 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                    <span>{isBn ? 'করণীয় চেকলিস্ট (প্রতিটি আলাদা টিক দিন):' : 'Action Checklist (Tick Individually):'}</span>
                  </div>
                  {(isBn ? step.actionItems : step.actionItemsEn).map((act, aIdx) => {
                    const itemKey = `${step.id}_act_${aIdx}`;
                    const isItemChecked = !!actionCheckedState[itemKey];
                    return (
                      <div
                        key={aIdx}
                        onClick={() => toggleActionItem(step.id, aIdx)}
                        className={`p-3.5 rounded-2xl border text-xs sm:text-sm flex items-start gap-3 transition-all cursor-pointer select-none ${
                          isItemChecked
                            ? isDay ? 'bg-amber-50 border-amber-300 text-slate-900 opacity-90' : 'bg-amber-950/30 border-amber-500/40 text-amber-100 opacity-90'
                            : isDay ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800' : 'bg-[#071d22] hover:bg-teal-950/40 border-teal-900/40 text-teal-100'
                        }`}
                      >
                        <button className="shrink-0 mt-0.5 pointer-events-none">
                          {isItemChecked ? (
                            <CheckSquare className="w-5 h-5 text-amber-500" />
                          ) : (
                            <Square className="w-5 h-5 text-slate-400" />
                          )}
                        </button>
                        <span className={`leading-relaxed ${isItemChecked ? 'line-through text-slate-400 dark:text-teal-400' : ''}`}>{act}</span>
                      </div>
                    );
                  })}
                </div>

                {/* ESSENTIAL DUAS IF ATTACHED TO THIS STEP */}
                {step.essentialDuas && step.essentialDuas.length > 0 && (
                  <div className="space-y-3 pt-2">
                    {step.essentialDuas.map((d, dIdx) => (
                      <div key={dIdx} className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${isDay ? 'bg-white border-[#dcebe8] shadow-md ring-1 ring-slate-100 text-slate-800' : 'bg-[#0f292d] border-amber-500/30 text-white shadow-md'}`}>
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-teal-900/40">
                          <span className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                            {isBn ? d.titleBn : d.titleEn}
                          </span>
                          <button
                            onClick={() => handleSpeakArabic(d.arabic)}
                            className={`p-2 rounded-xl cursor-pointer flex items-center justify-center transition active:scale-95 shadow-md ${
                              isDay ? 'bg-[#006747] hover:bg-[#00553a] text-white' : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                            }`}
                            title={isBn ? (voiceGender === 'female' ? 'অডিও শুনুন (নারী কণ্ঠে)' : 'অডিও শুনুন (পুরুষ কণ্ঠে)') : (voiceGender === 'female' ? 'Play Audio (Female Voice)' : 'Play Audio (Male Voice)')}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p dir="rtl" className={`font-arabic text-xl sm:text-2xl text-right leading-loose font-bold ${isDay ? 'text-[#063327]' : 'text-amber-100'}`}>
                          {d.arabic}
                        </p>
                        <p className={`text-xs sm:text-sm font-medium italic ${isDay ? 'text-[#166534]' : 'text-emerald-300'}`}>
                          {isBn ? d.meaningBn : d.meaningEn}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================= */}
      {/* ⛺ TAB 2: COMPLETE 5 DAYS HAJJ HUB WITH REAL LOCATION PHOTOS */}
      {/* ======================================================= */}
      {activeTab === 'hajj_hub' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div
            className={`p-5 sm:p-6 rounded-3xl border shadow-xl space-y-4 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#0a242a] border-[#16444e]'
            }`}
          >
            <div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-emerald-500" />
                <span>{isBn ? 'হজের ৫ দিনের অরিজিনাল ছবি ও রুট ম্যাপ' : 'Hajj 5 Days Real Photos & Interactive Route'}</span>
              </span>
              <h3 className={`text-base sm:text-lg font-black ${isDay ? 'text-slate-900' : 'text-white'} mt-1`}>
                {isBn ? 'নিচের যে কোনো ধাপে ক্লিক করুন - সেই স্থানের আসল ছবি ও বিস্তারিত নিয়ম নিচে ভেসে উঠবে' : 'Click any step below to view recent photo & exact guide'}
              </h3>
            </div>

            {/* Quick banner to open the full pictorial map */}
            <div className="flex items-center justify-between gap-2 p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-emerald-500/10 to-transparent border border-amber-500/30">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0" />
                <div className="text-xs truncate min-w-0">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {isBn ? 'ঐতিহ্যবাহী সচিত্র মানচিত্র (Pictorial Map)' : 'Illustrated Cartographic Map'}
                  </span>
                  <span className="opacity-75 ml-1.5 hidden sm:inline">
                    {isBn ? '— সৌদি আরব, মক্কা-মদিনা, ৫টি মিকাত ও লোহিত সাগরের পূর্ণ ভৌগোলিক দৃশ্য' : '— Full geographic view with Kaaba, 5 Miqats & topography'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('arabian_map');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] sm:text-xs transition active:scale-95 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="hidden sm:inline">{isBn ? 'পূর্ণ সচিত্র মানচিত্র খুলুন' : 'Open Pictorial Map'}</span>
                <span className="sm:hidden">{isBn ? 'মানচিত্র' : 'Map'}</span>
              </button>
            </div>

            {/* 5 Step Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {HAJJ_ROUTE_PHOTOS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveHajjMapDay(item.id);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition cursor-pointer active:scale-95 flex flex-col justify-between space-y-1.5 ${
                    activeHajjMapDay === item.id
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-xl font-bold ring-2 ring-emerald-400'
                      : isDay
                      ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      : 'bg-[#07191d] hover:bg-teal-950/40 text-emerald-300 border-teal-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-md bg-black/20">
                      Step {item.id}
                    </span>
                    {activeHajjMapDay === item.id && <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />}
                  </div>
                  <div>
                    <div className="text-xs font-black">{isBn ? item.nameBn : item.nameEn}</div>
                    <div className="text-[11px] font-bold text-amber-300 dark:text-amber-200 mt-0.5">{isBn ? item.placeBn : item.placeEn}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* REAL LOCATION PHOTO DISPLAY CARD BELOW BUTTONS */}
            <div className={`p-5 sm:p-6 rounded-3xl border shadow-2xl space-y-5 animate-in fade-in duration-300 ${isDay ? 'bg-slate-50 border-slate-200' : 'bg-[#071a1d] border-teal-900/50'}`}>
              <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border border-slate-700/60 shadow-xl group">
                <img
                  src={activeRouteDetail.imageUrl}
                  alt={isBn ? activeRouteDetail.placeBn : activeRouteDetail.placeEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <div className="absolute bottom-3.5 sm:bottom-4 left-3.5 sm:left-4 right-3.5 sm:right-4 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0 flex-1">
                    <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-emerald-500 text-slate-950 font-black text-[11px] sm:text-xs inline-block">
                      {isBn ? activeRouteDetail.nameBn : activeRouteDetail.nameEn}
                    </span>
                    <h4 className="text-base sm:text-2xl font-black text-white mt-1 drop-shadow-md truncate">
                      {isBn ? activeRouteDetail.placeBn : activeRouteDetail.placeEn}
                    </h4>
                  </div>
                  <span className="font-arabic text-amber-300 font-bold text-sm sm:text-xl drop-shadow-md shrink-0 whitespace-nowrap">
                    {activeRouteDetail.arabicName}
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-2.5">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-teal-100 leading-relaxed font-medium min-w-0 flex-1">
                  {isBn ? activeRouteDetail.descBn : activeRouteDetail.descEn}
                </p>
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  className="shrink-0"
                  onShare={() =>
                    setShareState({
                      focus: 'share',
                      content: {
                        badge: isBn ? activeRouteDetail.nameBn : activeRouteDetail.nameEn,
                        title: isBn ? activeRouteDetail.placeBn : activeRouteDetail.placeEn,
                        arabic: activeRouteDetail.duaArabic || activeRouteDetail.arabicName,
                        body: isBn ? activeRouteDetail.descBn : activeRouteDetail.descEn,
                        highlights: isBn ? activeRouteDetail.checklistBn : activeRouteDetail.checklistEn,
                        fileNamePrefix: `Hajj-Day-${activeRouteDetail.id}`,
                      },
                    })
                  }
                  onDownload={() =>
                    setShareState({
                      focus: 'download',
                      content: {
                        badge: isBn ? activeRouteDetail.nameBn : activeRouteDetail.nameEn,
                        title: isBn ? activeRouteDetail.placeBn : activeRouteDetail.placeEn,
                        arabic: activeRouteDetail.duaArabic || activeRouteDetail.arabicName,
                        body: isBn ? activeRouteDetail.descBn : activeRouteDetail.descEn,
                        highlights: isBn ? activeRouteDetail.checklistBn : activeRouteDetail.checklistEn,
                        fileNamePrefix: `Hajj-Day-${activeRouteDetail.id}`,
                      },
                    })
                  }
                />
              </div>

              {/* Action Checklist */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{isBn ? 'এই ধাপের প্রধান আমল ও করণীয়:' : 'Key Rituals at this Step:'}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(isBn ? activeRouteDetail.checklistBn : activeRouteDetail.checklistEn).map((act, aIdx) => (
                    <div
                      key={aIdx}
                      className={`p-3 rounded-2xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                        isDay ? 'bg-white border-slate-200 text-slate-800' : 'bg-[#0a2327] border-teal-900/40 text-teal-100'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono">
                        {aIdx + 1}
                      </span>
                      <span className="leading-relaxed">{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Location Dua */}
              {activeRouteDetail.duaArabic && (
                <div className={`p-4 sm:p-5 rounded-2xl border space-y-3 ${isDay ? 'bg-white border-[#dcebe8] shadow-md ring-1 ring-slate-100 text-slate-800' : 'bg-[#0f292d] border-amber-500/30 text-white shadow-md'}`}>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-teal-900/40">
                    <span className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                      {isBn ? 'পবিত্র দোয়া:' : 'Recommended Dua:'}
                    </span>
                    <button
                      onClick={() => handleSpeakArabic(activeRouteDetail.duaArabic!)}
                      className={`p-2 rounded-xl cursor-pointer flex items-center justify-center transition active:scale-95 shadow-md ${
                        isDay ? 'bg-[#006747] hover:bg-[#00553a] text-white' : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                      }`}
                      title={voiceGender === 'female' ? 'Play Audio (নারী কণ্ঠে)' : 'Play Audio (পুরুষ কণ্ঠে)'}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p dir="rtl" className={`font-arabic text-xl sm:text-2xl text-right leading-loose font-bold ${isDay ? 'text-[#063327]' : 'text-amber-100'}`}>
                    {activeRouteDetail.duaArabic}
                  </p>
                  <p className={`text-xs sm:text-sm font-medium italic ${isDay ? 'text-[#166534]' : 'text-emerald-300'}`}>
                    {isBn ? activeRouteDetail.duaMeaningBn : (activeRouteDetail.duaMeaningEn || activeRouteDetail.duaMeaningBn)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* 🗺️ TAB: ILLUSTRATED ARABIAN & HOLY LANDS MAP (PICTORIAL) */}
      {/* ======================================================= */}
      {activeTab === 'arabian_map' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <ArabianIllustratedMapView
            themeMode={themeMode}
            selectedLanguage={selectedLanguage}
            soundEnabled={soundEnabled}
          />
        </div>
      )}

      {/* ======================================================= */}
      {/* 🏠 TAB 3: ALL DUAS, AYATS, HADITHS & CHECKLISTS TOGETHER */}
      {/* ======================================================= */}
      {activeTab === 'home_journey_hub' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-200 dark:bg-[#07191d] border border-slate-300 dark:border-teal-900/50">
            <button
              onClick={() => {
                setJourneySubTab('umrah_journey');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-black transition flex items-center justify-center gap-2 cursor-pointer ${
                journeySubTab === 'umrah_journey'
                  ? 'bg-amber-500 text-slate-950 shadow-lg'
                  : 'text-slate-600 dark:text-emerald-300 hover:text-white'
              }`}
            >
              <span>🕋</span>
              <span>{isBn ? 'ওমরাহ রুট, সকল দোয়া ও চেকলিস্ট' : 'Umrah Duas & Checklists'}</span>
            </button>

            <button
              onClick={() => {
                setJourneySubTab('hajj_journey');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-black transition flex items-center justify-center gap-2 cursor-pointer ${
                journeySubTab === 'hajj_journey'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-600 dark:text-emerald-300 hover:text-white'
              }`}
            >
              <span>⛺</span>
              <span>{isBn ? 'হজ রুট, সকল দোয়া ও চেকলিস্ট' : 'Hajj Duas & Checklists'}</span>
            </button>
          </div>

          {/* UMRAH HOME JOURNEY CHECKLIST WITH ALL DUAS */}
          {journeySubTab === 'umrah_journey' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${isDay ? 'bg-amber-50 border-amber-200 text-slate-900' : 'bg-[#0a242a] border-amber-500/40 text-white'}`}>
                <h3 className="text-sm font-black">{isBn ? '🕋 ওমরাহের সকল দোয়া, আয়াত, হাদিস ও চেকলিস্ট একই সাথে' : '🕋 Umrah All Duas, Ayats & Checklists Together'}</h3>
              </div>

              {UMRAH_HOME_JOURNEY_STEPS.map((step: JourneyStep) => {
                return (
                  <div
                    key={step.id}
                    className={`p-6 rounded-3xl border shadow-xl space-y-5 ${
                      isDay ? 'bg-white border-slate-200' : 'bg-[#0a242a] border-[#16444e]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-teal-900/40 pb-4">
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono">
                          {isBn ? step.phaseBn : step.phaseEn}
                        </span>
                        <h4 className={`text-sm sm:text-lg font-black truncate ${isDay ? 'text-slate-900' : 'text-white'}`}>
                          {isBn ? step.titleBn : step.titleEn}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {step.arabicTitle && (
                          <span className="hidden md:inline font-arabic text-base text-amber-600 dark:text-amber-400 font-bold px-3 py-1 rounded-xl bg-amber-500/10">
                            {step.arabicTitle}
                          </span>
                        )}
                        <ShareDownloadButtons
                          variant="compact"
                          selectedLanguage={selectedLanguage}
                          themeMode={themeMode}
                          onShare={() =>
                            setShareState({
                              focus: 'share',
                              content: {
                                badge: isBn ? step.phaseBn : step.phaseEn,
                                title: isBn ? step.titleBn : step.titleEn,
                                arabic: step.arabicTitle,
                                body: isBn ? step.descriptionBn : step.descriptionEn,
                                highlights: isBn ? step.actionChecklistBn : step.actionChecklistEn,
                                fileNamePrefix: `Umrah-Journey-${step.id}`,
                              },
                            })
                          }
                          onDownload={() =>
                            setShareState({
                              focus: 'download',
                              content: {
                                badge: isBn ? step.phaseBn : step.phaseEn,
                                title: isBn ? step.titleBn : step.titleEn,
                                arabic: step.arabicTitle,
                                body: isBn ? step.descriptionBn : step.descriptionEn,
                                highlights: isBn ? step.actionChecklistBn : step.actionChecklistEn,
                                fileNamePrefix: `Umrah-Journey-${step.id}`,
                              },
                            })
                          }
                        />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-emerald-300 leading-relaxed">
                      {isBn ? step.descriptionBn : step.descriptionEn}
                    </p>

                    {/* INDIVIDUAL ACTION CHECKLIST ITEMS */}
                    <div className="space-y-2.5 pt-1">
                      <div className="text-xs font-bold text-slate-500 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-500" />
                        <span>{isBn ? 'করণীয় চেকলিস্ট (প্রতিটি আলাদা টিক দিন):' : 'Action Checklist (Tick Individually):'}</span>
                      </div>
                      {(isBn ? step.actionChecklistBn : step.actionChecklistEn).map((act, aIdx) => {
                        const itemKey = `${step.id}_act_${aIdx}`;
                        const isItemChecked = !!actionCheckedState[itemKey];
                        return (
                          <div
                            key={aIdx}
                            onClick={() => toggleActionItem(step.id, aIdx)}
                            className={`p-3.5 rounded-2xl border text-xs sm:text-sm flex items-start gap-3 transition-all cursor-pointer select-none ${
                              isItemChecked
                                ? isDay ? 'bg-amber-50 border-amber-300 text-slate-900 opacity-90' : 'bg-amber-950/30 border-amber-500/40 text-amber-100 opacity-90'
                                : isDay ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800' : 'bg-[#071d22] hover:bg-teal-950/40 border-teal-900/40 text-teal-100'
                            }`}
                          >
                            <button className="shrink-0 mt-0.5 pointer-events-none">
                              {isItemChecked ? (
                                <CheckSquare className="w-5 h-5 text-amber-500" />
                              ) : (
                                <Square className="w-5 h-5 text-slate-400" />
                              )}
                            </button>
                            <span className={`leading-relaxed ${isItemChecked ? 'line-through text-slate-400 dark:text-teal-400' : ''}`}>{act}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* ESSENTIAL DUAS INCLUDED AT THE SAME TIME */}
                    {step.essentialDuas && step.essentialDuas.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDay ? 'text-[#065f46]' : 'text-amber-400'}`}>
                          <BookOpen className="w-4 h-4 text-emerald-500" />
                          <span>{isBn ? 'এই ধাপের প্রয়োজনীয় সকল দোয়া:' : 'Essential Duas for this Step:'}</span>
                        </div>
                        {step.essentialDuas.map((dua, dIdx) => (
                          <div
                            key={dIdx}
                            className={`p-4 sm:p-5 rounded-2xl border space-y-3.5 shadow-md ${
                              isDay
                                ? 'bg-white border-[#dcebe8] text-slate-800 ring-1 ring-slate-100 shadow-slate-200/50'
                                : 'bg-[#082328] border-amber-500/30 text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-teal-900/40">
                              <span className={`font-bold text-xs sm:text-sm ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                                {isBn ? dua.titleBn : dua.titleEn}
                              </span>
                              <button
                                onClick={() => handleSpeakArabic(dua.arabic)}
                                className={`p-2 rounded-xl flex items-center justify-center transition active:scale-95 cursor-pointer shadow-md ${
                                  isDay
                                    ? 'bg-[#006747] hover:bg-[#00553a] text-white shadow-emerald-950/20'
                                    : 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-black/40'
                                }`}
                                title={isBn ? (voiceGender === 'female' ? 'অডিও শুনুন (নারী কণ্ঠে)' : 'অডিও শুনুন (পুরুষ কণ্ঠে)') : (voiceGender === 'female' ? 'Play Audio (Female Voice)' : 'Play Audio (Male Voice)')}
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p dir="rtl" className={`font-arabic text-xl sm:text-2xl text-right leading-loose font-bold ${isDay ? 'text-[#042f2e]' : 'text-amber-100'}`}>
                              {dua.arabic}
                            </p>
                            <p className={`text-xs sm:text-sm font-medium italic ${isDay ? 'text-[#166534]' : 'text-emerald-300'}`}>
                              {dua.transliteration}
                            </p>
                            <p className={`text-xs sm:text-sm font-medium leading-relaxed ${isDay ? 'text-[#1e293b]' : 'text-slate-100'}`}>
                              <strong className={isDay ? 'text-[#006747] font-bold' : 'text-amber-400 font-bold'}>{isBn ? 'অর্থ: ' : 'Meaning: '}</strong>
                              {isBn ? dua.meaningBn : dua.meaningEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* HAJJ HOME JOURNEY CHECKLIST WITH ALL DUAS */}
          {journeySubTab === 'hajj_journey' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className={`p-4 rounded-2xl border flex items-center justify-between ${isDay ? 'bg-emerald-50 border-emerald-200 text-slate-900' : 'bg-[#0a242a] border-emerald-500/40 text-white'}`}>
                <h3 className="text-sm font-black">{isBn ? '⛺ হজের সকল দোয়া, আয়াত, হাদিস ও চেকলিস্ট একই সাথে' : '⛺ Hajj All Duas, Ayats & Checklists Together'}</h3>
              </div>

              {HAJJ_HOME_JOURNEY_STEPS.map((step: JourneyStep) => {
                return (
                  <div
                    key={step.id}
                    className={`p-6 rounded-3xl border shadow-xl space-y-5 ${
                      isDay ? 'bg-white border-slate-200' : 'bg-[#0a242a] border-[#16444e]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-teal-900/40 pb-4">
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                          {isBn ? step.phaseBn : step.phaseEn}
                        </span>
                        <h4 className={`text-sm sm:text-lg font-black truncate ${isDay ? 'text-slate-900' : 'text-white'}`}>
                          {isBn ? step.titleBn : step.titleEn}
                        </h4>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {step.arabicTitle && (
                          <span className="hidden md:inline font-arabic text-base text-emerald-600 dark:text-emerald-400 font-bold px-3 py-1 rounded-xl bg-emerald-500/10">
                            {step.arabicTitle}
                          </span>
                        )}
                        <ShareDownloadButtons
                          variant="compact"
                          selectedLanguage={selectedLanguage}
                          themeMode={themeMode}
                          onShare={() =>
                            setShareState({
                              focus: 'share',
                              content: {
                                badge: isBn ? step.phaseBn : step.phaseEn,
                                title: isBn ? step.titleBn : step.titleEn,
                                arabic: step.arabicTitle,
                                body: isBn ? step.descriptionBn : step.descriptionEn,
                                highlights: isBn ? step.actionChecklistBn : step.actionChecklistEn,
                                fileNamePrefix: `Hajj-Journey-${step.id}`,
                              },
                            })
                          }
                          onDownload={() =>
                            setShareState({
                              focus: 'download',
                              content: {
                                badge: isBn ? step.phaseBn : step.phaseEn,
                                title: isBn ? step.titleBn : step.titleEn,
                                arabic: step.arabicTitle,
                                body: isBn ? step.descriptionBn : step.descriptionEn,
                                highlights: isBn ? step.actionChecklistBn : step.actionChecklistEn,
                                fileNamePrefix: `Hajj-Journey-${step.id}`,
                              },
                            })
                          }
                        />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-emerald-300 leading-relaxed">
                      {isBn ? step.descriptionBn : step.descriptionEn}
                    </p>

                    {/* INDIVIDUAL ACTION CHECKLIST ITEMS */}
                    <div className="space-y-2.5 pt-1">
                      <div className="text-xs font-bold text-slate-500 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>{isBn ? 'করণীয় চেকলিস্ট (প্রতিটি আলাদা টিক দিন):' : 'Action Checklist (Tick Individually):'}</span>
                      </div>
                      {(isBn ? step.actionChecklistBn : step.actionChecklistEn).map((act, aIdx) => {
                        const itemKey = `${step.id}_act_${aIdx}`;
                        const isItemChecked = !!actionCheckedState[itemKey];
                        return (
                          <div
                            key={aIdx}
                            onClick={() => toggleActionItem(step.id, aIdx)}
                            className={`p-3.5 rounded-2xl border text-xs sm:text-sm flex items-start gap-3 transition-all cursor-pointer select-none ${
                              isItemChecked
                                ? isDay ? 'bg-emerald-50 border-emerald-300 text-slate-900 opacity-90' : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100 opacity-90'
                                : isDay ? 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800' : 'bg-[#071d22] hover:bg-teal-950/40 border-teal-900/40 text-teal-100'
                            }`}
                          >
                            <button className="shrink-0 mt-0.5 pointer-events-none">
                              {isItemChecked ? (
                                <CheckSquare className="w-5 h-5 text-emerald-500" />
                              ) : (
                                <Square className="w-5 h-5 text-slate-400" />
                              )}
                            </button>
                            <span className={`leading-relaxed ${isItemChecked ? 'line-through text-slate-400 dark:text-teal-400' : ''}`}>{act}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* ESSENTIAL DUAS INCLUDED AT THE SAME TIME */}
                    {step.essentialDuas && step.essentialDuas.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <div className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDay ? 'text-[#065f46]' : 'text-emerald-400'}`}>
                          <BookOpen className="w-4 h-4 text-emerald-500" />
                          <span>{isBn ? 'এই ধাপের প্রয়োজনীয় সকল দোয়া:' : 'Essential Duas for this Step:'}</span>
                        </div>
                        {step.essentialDuas.map((dua, dIdx) => (
                          <div
                            key={dIdx}
                            className={`p-4 sm:p-5 rounded-2xl border space-y-3.5 shadow-md ${
                              isDay
                                ? 'bg-white border-[#dcebe8] text-slate-800 ring-1 ring-slate-100 shadow-slate-200/50'
                                : 'bg-[#082328] border-teal-500/30 text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-teal-900/40">
                              <span className={`font-bold text-xs sm:text-sm ${isDay ? 'text-[#006747]' : 'text-emerald-300'}`}>
                                {isBn ? dua.titleBn : dua.titleEn}
                              </span>
                              <button
                                onClick={() => handleSpeakArabic(dua.arabic)}
                                className={`p-2 rounded-xl flex items-center justify-center transition active:scale-95 cursor-pointer shadow-md ${
                                  isDay
                                    ? 'bg-[#006747] hover:bg-[#00553a] text-white shadow-emerald-950/20'
                                    : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-black/40'
                                }`}
                                title={isBn ? (voiceGender === 'female' ? 'অডিও শুনুন (নারী কণ্ঠে)' : 'অডিও শুনুন (পুরুষ কণ্ঠে)') : (voiceGender === 'female' ? 'Play Audio (Female Voice)' : 'Play Audio (Male Voice)')}
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p dir="rtl" className={`font-arabic text-xl sm:text-2xl text-right leading-loose font-bold ${isDay ? 'text-[#042f2e]' : 'text-emerald-100'}`}>
                              {dua.arabic}
                            </p>
                            <p className={`text-xs sm:text-sm font-medium italic ${isDay ? 'text-[#166534]' : 'text-emerald-300'}`}>
                              {dua.transliteration}
                            </p>
                            <p className={`text-xs sm:text-sm font-medium leading-relaxed ${isDay ? 'text-[#1e293b]' : 'text-slate-100'}`}>
                              <strong className={isDay ? 'text-[#006747] font-bold' : 'text-emerald-400 font-bold'}>{isBn ? 'অর্থ: ' : 'Meaning: '}</strong>
                              {isBn ? dua.meaningBn : dua.meaningEn}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ======================================================= */}
      {/* 🎒 TAB 4: ESSENTIALS (MIQAT, MADINAH, PACKING)          */}
      {/* ======================================================= */}
      {activeTab === 'essentials_hub' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="space-y-3">
            <h3 className={`text-base font-bold px-1 ${isDay ? 'text-slate-900' : 'text-white'}`}>
              {isBn ? 'মিকাত ও বিমান যাত্রার নিয়মাবলী' : 'Miqat Locations & Air Travel Rules'}
            </h3>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* 📖 TAB 6: SAHABIDER HAJJ BOOK ARCHIVE & READER           */}
      {/* ======================================================= */}
      {activeTab === 'sahaba_hajj_book' && (
        <SahabiderHajjArchive
          soundEnabled={soundEnabled}
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          voiceGender={voiceGender}
          onOpenShareModal={(content, focus) => setShareState({ content, focus })}
        />
      )}
      <ContentShareModal
        isOpen={!!shareState}
        onClose={() => setShareState(null)}
        content={shareState?.content || null}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareState?.focus}
      />
    </div>
  );
};
