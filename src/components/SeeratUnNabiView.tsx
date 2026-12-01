/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ThemeMode, ZikrLanguage } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import {
  BookOpen,
  Calendar,
  Sparkles,
  Search,
  ChevronRight,
  ChevronLeft,
  X,
  Compass,
  ArrowLeft,
  Copy,
  Heart,
  ScrollText,
  MapPin,
  Check,
  Award,
  Layers,
  Clock,
  ShieldCheck,
  Quote,
  Volume2,
  VolumeX,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
  Sliders,
  Filter,
  BookMarked,
  Sparkle,
  Users,
  Feather,
  Info,
} from 'lucide-react';
import { soundHaptics } from '../utils/audioHaptics';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';
import { SwipeFloatingFeedback, QuickReaderSwitcherStrip } from './SwipeNavigationOverlay';
import {
  SeeratAgeItem,
  SeeratPhaseKey,
  ClassicalSourceRef,
  KeySahabiInvolved,
  SEERAT_PHASES,
  SEERAT_DATABASE,
  SEERAT_UI,
} from '../data/seeratData';
import { SEERAT_LOCATIONS, getLocationForAge } from '../data/seeratLocations';
import { SeeratHistoricMapView } from './SeeratHistoricMapView';
import { SeeratTimelineView } from './SeeratTimelineView';
import { SeeratChapterMiniMap } from './SeeratChapterMiniMap';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import { HighlightMarkerButton } from './HighlightMarkerButton';
import { ProphetPassing40HoursSection } from './ProphetPassing40HoursSection';
import { pushAppHistoryState, stepBackOr, useBackLayer } from '../utils/backNavigation';

interface SeeratUnNabiViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onBackToHub?: () => void;
}

type ViewMode = 'toc' | 'timeline' | 'map' | 'cards';
type ReaderTab = 'biography' | 'references' | 'companions' | 'lessons';

const STORAGE_KEYS = {
  COMPLETED_AGES: 'zikr_seerat_completed_ages',
  BOOKMARKED_AGES: 'zikr_seerat_bookmarks',
  LAST_READ_AGE: 'zikr_seerat_last_read_age',
  FONT_SIZE: 'zikr_seerat_font_size',
};

// Convert Bengali digits & Hijri era phrasing for non-Bengali views
const formatSeeratHijri = (hijri: string, isBn: boolean): string => {
  if (isBn || !hijri) return hijri;
  const bnToEnDigits: Record<string, string> = {
    '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
    '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9',
  };
  let out = hijri.replace(/[০-৯]/g, (d) => bnToEnDigits[d] || d);
  out = out
    .replace(/নবুওয়াত-পূর্ব\s*(\d+)\s*বছর/g, '$1 Years Pre-Prophethood')
    .replace(/নবুওয়াত-পূর্ব/g, 'Pre-Prophethood')
    .replace(/(\d+)(?:ম|য়|য়|র্থ|ষ্ঠ|তম|শে|ই)\s*নবুওয়াত\s*বর্ষ/g, 'Year $1 of Prophethood')
    .replace(/নবুওয়াত\s*বর্ষ/g, 'Prophetic Year')
    .replace(/(\d+)(?:ম|য়|য়|র্থ|ষ্ঠ|তম|শে|ই)\s*হিজরি/g, '$1 AH')
    .replace(/হিজরি/g, 'AH')
    .replace(/হিজরত ও প্রতিষ্ঠা/g, 'Hijrah & Establishment')
    .replace(/প্রথমার্ধ/g, 'First Half')
    .replace(/দ্বিতীয়ার্ধ/g, 'Second Half')
    .replace(/বছর/g, 'Years');
  return out;
};

// Fallback provider for authentic classical sources across any chapter
const getBaseClassicalSources = (item: SeeratAgeItem): ClassicalSourceRef[] => {
  if (item.classicalSources && item.classicalSources.length > 0) {
    return item.classicalSources;
  }

  const phase = item.phaseKey;
  if (phase === 'infancy_childhood') {
    return [
      {
        bookBn: 'আর-রাহীকুল মাখতূম (صفوة الرحيق المختوم)',
        bookEn: 'Ar-Raheeq Al-Makhtum (The Sealed Nectar)',
        authorBn: 'আল্লামা সফিউর রহমান মুবারকপুরী (র.)',
        authorEn: 'Allamah Safiur Rahman Mubarakpuri (RA)',
        volumePage: 'অধ্যায়: শুভ জন্ম ও প্রাক-নবুওয়াত কাল (পৃষ্ঠা ৪১ - ৫৮)',
        volumePageEn: 'Chapter: Blessed Birth & Early Years (pp. 41–58)',
        referenceDetailBn: 'সহিহ সনদে বর্ণিত শৈশব, হালিমা আস-সাদিয়ার পরিবারে বরকত ও প্রথম বক্ষ বিদারণ।',
        referenceDetailEn: 'Authentic accounts of infancy, blessings in Halima As-Sa\'diyah\'s household, and the first opening of the chest.',
      },
      {
        bookBn: 'সীরাতে ইবনে হিশাম (سيرة ابن هشام)',
        bookEn: 'Seerat Ibn Hisham',
        authorBn: 'আবদুল মালিক ইবনে হিশাম (র.)',
        authorEn: 'Abd al-Malik ibn Hisham (RA)',
        volumePage: 'খণ্ড ১, পৃষ্ঠা ১৫৫ - ১৮০',
        volumePageEn: 'Vol. 1, pp. 155–180',
        referenceDetailBn: 'কুরাইশদের প্রথা, মা আমিনার কোলে আগমন ও দাদা আবদুল মুত্তালিবের অভিভাবকত্ব।',
        referenceDetailEn: 'Quraysh customs, return to Mother Aminah, and guardianship under grandfather Abdul Muttalib.',
      },
      {
        bookBn: 'সহীহ আল-বুখারী (صحيح البخاري)',
        bookEn: 'Sahih al-Bukhari',
        authorBn: 'ইমাম মুহাম্মদ ইবনে ইসমাইল আল-বুখারী (র.)',
        authorEn: 'Imam Muhammad ibn Ismail al-Bukhari (RA)',
        volumePage: 'কিতাবুম মানাকিব (হাদিস নং ৩৮৮৭, ৩৯৫২)',
        volumePageEn: 'Kitab al-Manaqib (Hadith 3887, 3952)',
        referenceDetailBn: 'রাসুল (সা.)-এর শুভ জন্ম, দুধপান ও শৈশবের পবিত্র ঘটনাবলী।',
        referenceDetailEn: 'Blessed birth of the Prophet (PBUH), nursing years, and pure events of childhood.',
      },
    ];
  } else if (phase === 'youth_preprophetic') {
    return [
      {
        bookBn: 'আর-রাহীকুল মাখতূম (صفوة الرحيق المختوم)',
        bookEn: 'Ar-Raheeq Al-Makhtum',
        authorBn: 'আল্লামা সফিউর রহমান মুবারকপুরী (র.)',
        authorEn: 'Allamah Safiur Rahman Mubarakpuri (RA)',
        volumePage: 'অধ্যায়: যৌবন ও আল-আমীন চরিত্র (পৃষ্ঠা ৫৯ - ৭২)',
        volumePageEn: 'Chapter: Youth & Al-Amin Character (pp. 59–72)',
        referenceDetailBn: 'হিলফুল ফুজুল চুক্তি, ব্যবসা-বাণিজ্য ও খাদিজা (রা.)-এর সাথে মোবারক বিবাহ।',
        referenceDetailEn: 'Pact of Hilf al-Fudul, trade journeys, and blessed marriage to Khadijah (RA).',
      },
      {
        bookBn: 'জাদুল মাআদ (زاد المعاد في هدي خير العباد)',
        bookEn: 'Zad al-Ma\'ad',
        authorBn: 'ইমাম ইবনুল কাইয়্যিম আল-জাওযিয়্যাহ (র.)',
        authorEn: 'Imam Ibn Qayyim al-Jawziyya (RA)',
        volumePage: 'খণ্ড ১, পৃষ্ঠা ৮১ - ৯৫',
        volumePageEn: 'Vol. 1, pp. 81–95',
        referenceDetailBn: 'হাজরে আসওয়াদ পুনর্স্থাপন ও কুরাইশদের মধ্যকার বিবাদ মীমাংসা।',
        referenceDetailEn: 'Placing the Black Stone (Hajar al-Aswad) and resolving the Quraysh dispute.',
      },
      {
        bookBn: 'সহীহ আল-বুখারী (صحيح البخاري)',
        bookEn: 'Sahih al-Bukhari',
        authorBn: 'ইমাম আল-বুখারী (র.)',
        authorEn: 'Imam al-Bukhari (RA)',
        volumePage: 'কিতাবুত তিজারাহ (হাদিস নং ২২৮২, ৩৮১৫)',
        volumePageEn: 'Kitab al-Tijarah (Hadith 2282, 3815)',
        referenceDetailBn: 'সততা ও আমানতদারীর মাধ্যমে ব্যবসায়িক সাফল্য ও আল-আমীন উপাধি।',
        referenceDetailEn: 'Commercial integrity, trustworthiness, and earning the title Al-Amin.',
      },
    ];
  } else if (phase === 'makki_prophetic') {
    return [
      {
        bookBn: 'সহীহ আল-বুখারী (صحيح البخاري)',
        bookEn: 'Sahih al-Bukhari',
        authorBn: 'ইমাম মুহাম্মদ ইবনে ইসমাইল আল-বুখারী (র.)',
        authorEn: 'Imam Muhammad ibn Ismail al-Bukhari (RA)',
        volumePage: 'কিতাবু বাদইল ওয়াহি (হাদিস নং ৩, ৪, ৩৮৯২)',
        volumePageEn: 'Kitab Bad\' al-Wahy (Hadith 3, 4, 3892)',
        referenceDetailBn: 'হেরা গুহায় জিব্রাইল (আ.)-এর আগমন, প্রথম ওহী নাজিল ও মিরাজ গমন।',
        referenceDetailEn: 'Arrival of Jibril (AS) in Cave Hira, first revelation, and Al-Isra wal-Mi\'raj.',
      },
      {
        bookBn: 'সহীহ মুসলিম (صحيح مسلم)',
        bookEn: 'Sahih Muslim',
        authorBn: 'ইমাম মুসলিম ইবনুল হাজ্জাজ (র.)',
        authorEn: 'Imam Muslim ibn al-Hajjaj (RA)',
        volumePage: 'কিতাবুল ঈমান (হাদিস নং ১৬২ - ১৬৪)',
        volumePageEn: 'Kitab al-Iman (Hadith 162–164)',
        referenceDetailBn: 'ইসরা ও মিরাজের পূর্ণাঙ্গ বিবরণ এবং পাঁচ ওয়াক্ত সালাত ফরজ হওয়া।',
        referenceDetailEn: 'Complete account of the Night Journey & Ascension and obligation of the five daily prayers.',
      },
      {
        bookBn: 'সীরাতে ইবনে হিশাম (سيرة ابن هشام)',
        bookEn: 'Seerat Ibn Hisham',
        authorBn: 'আল-হাফিজ ইবনে হিশাম (র.)',
        authorEn: 'Al-Hafiz Ibn Hisham (RA)',
        volumePage: 'খণ্ড ১-২ (প্রকাশ্য দাওয়াত ও মক্কার নির্যাতন)',
        volumePageEn: 'Vols. 1–2 (Open Call & Makkan Persecution)',
        referenceDetailBn: 'হাবশায় হিজরত, বয়কট ও শিয়াবে আবি তালিবে ৩ বছর বন্দিদশা।',
        referenceDetailEn: 'Migration to Abyssinia, social boycott, and three-year siege in Shi\'b Abi Talib.',
      },
      {
        bookBn: 'আল-বিদায়া ওয়ান নিহায়া (البداية والنهاية)',
        bookEn: 'Al-Bidayah wan-Nihayah',
        authorBn: 'আল-হাফিজ ইবনে কাছীর (র.)',
        authorEn: 'Al-Hafiz Ibn Kathir (RA)',
        volumePage: 'খণ্ড ৩, পৃষ্ঠা ১৫ - ১২০',
        volumePageEn: 'Vol. 3, pp. 15–120',
        referenceDetailBn: 'তায়েফ সফর, আসহাবে আল-আকাবা বায়আত ও হিজরতের পূর্ব প্রস্তুতি।',
        referenceDetailEn: 'Journey to Taif, Pledges of Al-Aqabah, and preparations for the Hijrah.',
      },
    ];
  } else if (phase === 'madani_early') {
    return [
      {
        bookBn: 'আর-রাহীকুল মাখতূম (صفوة الرحيق المختوم)',
        bookEn: 'Ar-Raheeq Al-Makhtum',
        authorBn: 'আল্লামা সফিউর রহমান মুবারকপুরী (র.)',
        authorEn: 'Allamah Safiur Rahman Mubarakpuri (RA)',
        volumePage: 'অধ্যায়: হিজরত ও মদিনা রাষ্ট্র গঠন (পৃষ্ঠা ১৫১ - ১৮০)',
        volumePageEn: 'Chapter: Hijrah & State of Madinah (pp. 151–180)',
        referenceDetailBn: 'সাওর গুহায় আত্মগোপন, কুবা মসজিদ ও আনসার-মুহাজির ভ্রাতৃত্ব।',
        referenceDetailEn: 'Refuge in Cave Thawr, Quba Mosque, and brotherhood between Ansar and Muhajirun.',
      },
      {
        bookBn: 'সহীহ আল-বুখারী (صحيح البخاري)',
        bookEn: 'Sahih al-Bukhari',
        authorBn: 'ইমাম আল-বুখারী (র.)',
        authorEn: 'Imam al-Bukhari (RA)',
        volumePage: 'কিতাবুম মানাকিবিল আনসার (হাদিস নং ৩৯০৫, ৩৯১১)',
        volumePageEn: 'Kitab Manaqib al-Ansar (Hadith 3905, 3911)',
        referenceDetailBn: 'মদিনায় শুভ আগমন ও বিশ্ব ইতিহাসর প্রথম লিখিত সংবিধান (মদিনা সনদ)।',
        referenceDetailEn: 'Blessed arrival in Madinah and establishment of the Charter of Madinah.',
      },
      {
        bookBn: 'সীরাতে ইবনে হিশাম (سيرة ابن هشام)',
        bookEn: 'Seerat Ibn Hisham',
        authorBn: 'আল-হাফিজ ইবনে হিশাম (র.)',
        authorEn: 'Al-Hafiz Ibn Hisham (RA)',
        volumePage: 'খণ্ড ২, পৃষ্ঠা ৫০০ - ৫৫০',
        volumePageEn: 'Vol. 2, pp. 500–550',
        referenceDetailBn: 'মসজিদে নববী নির্মাণ ও কিবলা বায়তুল মাকদিস থেকে কাবার দিকে পরিবর্তন।',
        referenceDetailEn: 'Construction of Al-Masjid an-Nabawi and the change of Qiblah toward the Kaaba.',
      },
    ];
  } else if (phase === 'madani_battles') {
    return [
      {
        bookBn: 'সহীহ আল-বুখারী (صحيح البخاري)',
        bookEn: 'Sahih al-Bukhari',
        authorBn: 'ইমাম আল-বুখারী (র.)',
        authorEn: 'Imam al-Bukhari (RA)',
        volumePage: 'কিতাবুল মাগাজী (হাদিস নং ৩৯৪৭ - ৪২১২)',
        volumePageEn: 'Kitab al-Maghazi (Hadith 3947–4212)',
        referenceDetailBn: 'ঐতিহাসিক বদর, উহুদ, খন্দক (আহজাব) ও হুদাইবিয়ার সন্ধির প্রামাণ্য বিবরণ।',
        referenceDetailEn: 'Authentic narrations of Badr, Uhud, Trench (Al-Ahzab), and Treaty of Hudaybiyyah.',
      },
      {
        bookBn: 'সহীহ মুসলিম (صحيح مسلم)',
        bookEn: 'Sahih Muslim',
        authorBn: 'ইমাম মুসলিম (র.)',
        authorEn: 'Imam Muslim (RA)',
        volumePage: 'কিতাবুল জিহাদ ওয়াস সিয়ার (হাদিস নং ১৭৬৩ - ১৮০২)',
        volumePageEn: 'Kitab al-Jihad was-Siyar (Hadith 1763–1802)',
        referenceDetailBn: 'সাহাবিদের আত্মত্যাগ, আল্লাহর আসমানি সাহায্য ও সন্ধির দূরদর্শী শর্তাবলী।',
        referenceDetailEn: 'Sacrifice of the Companions, divine assistance, and far-sighted treaty terms.',
      },
      {
        bookBn: 'জাদুল মাআদ (زاد المعاد)',
        bookEn: 'Zad al-Ma\'ad',
        authorBn: 'ইমাম ইবনুল কাইয়্যিম (র.)',
        authorEn: 'Imam Ibn Qayyim al-Jawziyya (RA)',
        volumePage: 'খণ্ড ৩ (গাজওয়াতু বদর ও হুদাইবিয়ার ফিকহ)',
        volumePageEn: 'Vol. 3 (Fiqh of Badr & Hudaybiyyah)',
        referenceDetailBn: 'যুদ্ধনীতি, বন্দিদের প্রতি মানবিক আচরণ ও বিশ্বনেতাদের নিকট পত্র প্রেরণ।',
        referenceDetailEn: 'Ethics of engagement, humane treatment of captives, and epistles to world rulers.',
      },
    ];
  } else {
    // victory & farewell
    return [
      {
        bookBn: 'সহীহ আল-বুখারী (صحيح البخاري)',
        bookEn: 'Sahih al-Bukhari',
        authorBn: 'ইমাম আল-বুখারী (র.)',
        authorEn: 'Imam al-Bukhari (RA)',
        volumePage: 'কিতাবুল মাগাজী ও কিতাবুল হজ্জ (হাদিস নং ৪২৮৬, ৪৩৪০)',
        volumePageEn: 'Kitab al-Maghazi & Kitab al-Hajj (Hadith 4286, 4340)',
        referenceDetailBn: 'রক্তপাতহীন মক্কা বিজয়, সাধারণ ক্ষমা ঘোষণা ও বিদায় হজের মহাসনদ।',
        referenceDetailEn: 'Bloodless Conquest of Makkah, general amnesty, and the Farewell Pilgrimage sermon.',
      },
      {
        bookBn: 'সহীহ মুসলিম (صحيح مسلم)',
        bookEn: 'Sahih Muslim',
        authorBn: 'ইমাম মুসলিম (র.)',
        authorEn: 'Imam Muslim (RA)',
        volumePage: 'হাদিস নং ১২১৮ (জাবের রা. বর্ণিত বিদায় হজের বর্ণনা)',
        volumePageEn: 'Hadith 1218 (Jabir RA narration of Farewell Hajj)',
        referenceDetailBn: 'বিদায় হজের আরাফাত ময়দানে প্রদত্ত ঐতিহাসিক মানবাধিকার ভাষণ।',
        referenceDetailEn: 'Historic universal human rights sermon delivered on the Plain of Arafat.',
      },
      {
        bookBn: 'আর-রাহীকুল মাখতূম (صفوة الرحيق المختوم)',
        bookEn: 'Ar-Raheeq Al-Makhtum',
        authorBn: 'আল্লামা সফিউর রহমান মুবারকপুরী (র.)',
        authorEn: 'Allamah Safiur Rahman Mubarakpuri (RA)',
        volumePage: 'অধ্যায়: রফীকুল আলায় যাত্রা ও পবিত্র ওফাত (পৃষ্ঠা ৪৬৫ - ৪৮৫)',
        volumePageEn: 'Chapter: Journey to Al-Rafiq al-A\'la (pp. 465–485)',
        referenceDetailBn: 'নবীজি (সা.)-এর শেষ অসুস্থতা, উম্মাহর জন্য অসিয়ত ও পরলোকে প্রস্থান।',
        referenceDetailEn: 'The Prophet\'s final illness, parting counsel to the Ummah, and return to Allah.',
      },
    ];
  }
};

export const getChapterClassicalSources = (item: SeeratAgeItem): ClassicalSourceRef[] => {
  const baseSources = getBaseClassicalSources(item);
  if (!item.verifiedEvents || item.verifiedEvents.length === 0) {
    return baseSources;
  }

  const existingKeys = new Set(
    baseSources.map((s) => `${s.bookBn}|${s.volumePage || ''}`.toLowerCase())
  );

  const eventSources: ClassicalSourceRef[] = [];
  item.verifiedEvents.forEach((ev) => {
    const key = `${ev.sourceBn}|${ev.titleBn}`.toLowerCase();
    if (!existingKeys.has(key)) {
      existingKeys.add(key);
      eventSources.push({
        bookBn: ev.sourceBn,
        bookEn: ev.sourceEn,
        authorBn: ev.partLabelBn,
        authorEn: ev.partLabelEn,
        volumePage: ev.titleBn,
        volumePageEn: ev.titleEn,
        referenceDetailBn: ev.pointsBn.join(' '),
        referenceDetailEn: ev.pointsEn.join(' '),
      });
    }
  });

  return [...baseSources, ...eventSources];
};

// Fallback provider for Key Sahaba involved
export const getChapterKeySahaba = (item: SeeratAgeItem): KeySahabiInvolved[] => {
  if (item.keySahabaInvolved && item.keySahabaInvolved.length > 0) {
    return item.keySahabaInvolved;
  }

  const phase = item.phaseKey;
  if (phase === 'infancy_childhood') {
    return [
      { nameBn: 'আমিনা বিনতে ওয়াহাব (মা)', nameEn: 'Aminah bint Wahb', roleBn: 'রত্নগর্ভা জননী', roleEn: 'Mother' },
      { nameBn: 'হালিমা আস-সাদিয়া (ধাত্রী মা)', nameEn: 'Halima As-Sa\'diyah', roleBn: 'দুধমা ও লালনকারী', roleEn: 'Foster Mother' },
      { nameBn: 'আবদুল মুত্তালিব (দাদা)', nameEn: 'Abdul Muttalib', roleBn: 'অভিভাবক ও কাবা রক্ষণাবেক্ষণকারী', roleEn: 'Grandfather' },
      { nameBn: 'আবু তালিব (চাচ্চু)', nameEn: 'Abu Talib', roleBn: 'পিতা সমতুল্য আশ্রয়দাতা চাচা', roleEn: 'Uncle & Protector' },
    ];
  } else if (phase === 'youth_preprophetic') {
    return [
      { nameBn: 'হজরত খাদিজাতুল কুবরা (রা.)', nameEn: 'Khadijah bint Khuwaylid (R.A.)', roleBn: 'পবিত্র সহধর্মিণী ও প্রথম বিশ্বাসী', roleEn: 'Beloved Wife & 1st Believer' },
      { nameBn: 'আবু তালিব (চাচ্চু)', nameEn: 'Abu Talib', roleBn: 'বাণিজ্য কাফেলা শিক্ষক ও অভিভাবক', roleEn: 'Uncle & Guardian' },
      { nameBn: 'হজরত আবু বকর সিদ্দিক (রা.)', nameEn: 'Abu Bakr Al-Siddiq (R.A.)', roleBn: 'ঘনিষ্ঠ বাল্যবন্ধু ও সত্যনিষ্ঠ সঙ্গী', roleEn: 'Intimate Friend' },
      { nameBn: 'হজরত জায়েদ ইবনে বনি হারেসা (রা.)', nameEn: 'Zayd ibn Harithah (R.A.)', roleBn: 'প্রিয় পালিত পুত্র ও সঙ্গী', roleEn: 'Adopted Son & Companion' },
    ];
  } else if (phase === 'makki_prophetic') {
    return [
      { nameBn: 'হজরত আবু বকর সিদ্দিক (রা.)', nameEn: 'Abu Bakr Al-Siddiq (R.A.)', roleBn: 'প্রথম পুরুষ মুসলমান ও হিজরতের সাথী', roleEn: 'First Male Muslim & Hijrah Companion' },
      { nameBn: 'হজরত খাদিজাতুল কুবরা (রা.)', nameEn: 'Khadijah bint Khuwaylid (R.A.)', roleBn: 'ইসলামের প্রথম আশ্রয়দাত্রী ও সান্ত্বনাদাত্রী', roleEn: 'First Believer & Pillar of Support' },
      { nameBn: 'হজরত আলী ইবনে আবী তালিব (রা.)', nameEn: 'Ali ibn Abi Talib (R.A.)', roleBn: 'প্রথম বালক মুসলমান ও বীর যোদ্ধা', roleEn: 'First Child Muslim & Hero' },
      { nameBn: 'হজরত উমর ইবনুল খাত্তাব (রা.)', nameEn: 'Umar ibn Al-Khattab (R.A.)', roleBn: 'ইসলামের দ্বিতীয় খলিফা ও শক্তিমান সাহাবি', roleEn: '2nd Caliph & Pillar of Islam' },
      { nameBn: 'হজরত হামজা ইবনে আবদুল মুত্তালিব (রা.)', nameEn: 'Hamza ibn Abd al-Muttalib (R.A.)', roleBn: 'সাইয়্যিদুশ শুহাদা ও প্রিয় চাচা', roleEn: 'Leader of Martyrs & Uncle' },
      { nameBn: 'হজরত বিলাল ইবনে রবাহ (রা.)', nameEn: 'Bilal ibn Rabah (R.A.)', roleBn: 'ঈমানের অবিচল পাহাড় ও প্রথম মুয়াজ্জিন', roleEn: 'Pillar of Faith & 1st Muezzin' },
    ];
  } else if (phase === 'madani_early') {
    return [
      { nameBn: 'হজরত আবু বকর সিদ্দিক (রা.)', nameEn: 'Abu Bakr Al-Siddiq (R.A.)', roleBn: 'সাওর গুহার সাথী ও আস-সিদ্দিক', roleEn: 'Companion of Cave Thawr' },
      { nameBn: 'হজরত মুসআব ইবনে উমাইর (রা.)', nameEn: 'Mus\'ab ibn \'Umair (R.A.)', roleBn: 'মদিনার প্রথম প্রিসিপটর ও দূত', roleEn: 'First Ambassador to Madinah' },
      { nameBn: 'হজরত আসআদ ইবনে জুরারাহ (রা.)', nameEn: 'As\'ad ibn Zurarah (R.A.)', roleBn: 'মদিনার প্রথম আনসার প্রধান', roleEn: 'Ansar Leader' },
      { nameBn: 'হজরত আয়েশা সিদ্দিকা (রা.)', nameEn: 'Aisha bint Abu Bakr (R.A.)', roleBn: 'উম্মুল মুমিনীন ও এলেমের ভান্ডার', roleEn: 'Mother of Believers & Scholar' },
    ];
  } else if (phase === 'madani_battles') {
    return [
      { nameBn: 'হজরত আলী ইবনে আবী তালিব (রা.)', nameEn: 'Ali ibn Abi Talib (R.A.)', roleBn: 'খাইবার ও বদরের পতাকা বাহক বীর সেনানী', roleEn: 'Standard Bearer & Hero' },
      { nameBn: 'হজরত উমর ফারূক (রা.)', nameEn: 'Umar ibn Al-Khattab (R.A.)', roleBn: 'সাহসী উপদেষ্টা ও সেনাপতি', roleEn: 'Advisor & Commander' },
      { nameBn: 'হজরত খালিদ ইবনে আল-ওয়ালিদ (রা.)', nameEn: 'Khalid ibn al-Walid (R.A.)', roleBn: 'সাইফুল্লাহ (আল্লাহর তরবারি)', roleEn: 'Sword of Allah' },
      { nameBn: 'হজরত আবু উবায়দা ইবনুল জাররাহ (রা.)', nameEn: 'Abu Ubaidah ibn al-Jarrah (R.A.)', roleBn: 'উম্মাহর বিশ্বস্ত ব্যক্তি (আমীনুল উম্মাহ)', roleEn: 'Trustworthy of the Ummah' },
    ];
  } else {
    // victory & farewell
    return [
      { nameBn: 'হজরত আবু বকর সিদ্দিক (রা.)', nameEn: 'Abu Bakr Al-Siddiq (R.A.)', roleBn: 'সালাতের ইমাম ও প্রথম খলিফা', roleEn: 'Imam of Prayer & 1st Caliph' },
      { nameBn: 'হজরত ফাতেমাতুজ জোহরা (রা.)', nameEn: 'Fatimah al-Zahra (R.A.)', roleBn: 'কলিজার টুকরো কন্যা', roleEn: 'Beloved Daughter' },
      { nameBn: 'হজরত আল-আব্বাস (রা.)', nameEn: 'Al-Abbas ibn Abd al-Muttalib (R.A.)', roleBn: 'শ্রদ্ধেয় চাচা ও আশ্রয়দাতা', roleEn: 'Uncle of the Prophet' },
      { nameBn: 'হজরত উসামা ইবনে জায়েদ (রা.)', nameEn: 'Usama ibn Zayd (R.A.)', roleBn: 'সর্বশেষ বাহিনীর কনিষ্ঠ সেনাপতি', roleEn: 'Young General' },
    ];
  }
};

// Fallback provider for Prophetic character traits
export const getChapterCharacterTraits = (item: SeeratAgeItem, isBn = true): string[] => {
  if (!isBn) {
    if (item.characterTraitsEn && item.characterTraitsEn.length > 0) {
      return item.characterTraitsEn;
    }
    const phase = item.phaseKey;
    if (phase === 'infancy_childhood') {
      return ['Innate Purity', 'Heavenly Blessings', 'Humility & Grace', 'Signs of Truthfulness'];
    } else if (phase === 'youth_preprophetic') {
      return ['Al-Amin (Trustworthiness)', 'As-Sadiq (Truthfulness)', 'Justice & Wisdom', 'Dignity & Modesty'];
    } else if (phase === 'makki_prophetic') {
      return ['Unwavering Patience (Sabr)', 'Reliance on Allah (Tawakkul)', 'Forgiving Enemies', 'Eloquent Invitation'];
    } else if (phase === 'madani_early') {
      return ['Visionary Leadership', 'Brotherhood & Compassion', 'Just Governance', 'Humility & Simplicity'];
    } else if (phase === 'madani_battles') {
      return ['Fearless Courage', 'Mercy & Ethics in Battle', 'Honoring Treaties', 'Devotion to Martyrs'];
    } else {
      return ['Mercy to the Worlds', 'General Amnesty & Forgiveness', 'Boundless Love for the Ummah', 'Nearness to Allah'];
    }
  }
  if (item.characterTraitsBn && item.characterTraitsBn.length > 0) {
    return item.characterTraitsBn;
  }
  const phase = item.phaseKey;
  if (phase === 'infancy_childhood') {
    return ['সহজাত পবিত্রতা', 'আসমানি বরকত', 'নম্রতা ও গাম্ভীর্য', 'সত্যবাদিতার পূর্বাভাস'];
  } else if (phase === 'youth_preprophetic') {
    return ['আল-আমীন (বিশ্বস্ততা)', 'আস-সাদিক (সত্যবাদিতা)', 'ইনসাফ ও বিচারবুদ্ধি', 'মর্যাদা ও শালীনতা'];
  } else if (phase === 'makki_prophetic') {
    return ['অবিচল সাবর (ধৈর্য)', 'তাওয়াক্কুল (আল্লাহর উপর ভরসা)', 'শত্রুর প্রতি ক্ষমা', 'উত্তম বক্তৃতা ও দাওয়াত'];
  } else if (phase === 'madani_early') {
    return ['দূরদর্শী নেতৃত্ব', 'ভ্রাতৃত্ব ও সহমর্মিতা', 'ইনসাফপূর্ণ বিচারব্যবস্থা', 'বিনয় ও সহজ সরল জীবন'];
  } else if (phase === 'madani_battles') {
    return ['অসীম সাহসিকতা', 'যুদ্ধক্ষেত্রে ক্ষমা ও ইনসাফ', 'চুক্তির প্রতি অনুগত থাকা', 'শহীদদের প্রতি ভালোবাসা'];
  } else {
    return ['রহমাতুল্লিল আলামীন (বিশ্বের জন্য দয়া)', 'ক্ষমাশীলতা (সাধারণ ক্ষমা)', 'উম্মাহর প্রতি অপার মমতা', 'আল্লাহর নৈকট্য লাভ'];
  }
};

export const SeeratUnNabiView: React.FC<SeeratUnNabiViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onBackToHub,
}) => {
  const isDay = themeMode === 'day';
  const lang = selectedLanguage || 'bn';
  const isBn = lang === 'bn';
  const isAr = lang === 'ar';

  const t = (key: string): string => {
    const dict = SEERAT_UI[key];
    if (!dict) return '';
    return dict[lang] || dict['en'] || dict['bn'] || '';
  };

  const [viewMode, setViewMode] = useState<ViewMode>('toc');
  const [selectedAge, setSelectedAge] = useState<number | null>(null);
  const [readerTab, setReaderTab] = useState<ReaderTab>('biography');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [copiedChapter, setCopiedChapter] = useState(false);
  const [filterOnlyBookmarked, setFilterOnlyBookmarked] = useState(false);

  // Map state
  const [selectedMapLocationId, setSelectedMapLocationId] = useState<string | null>(null);
  const [showFullMapModal, setShowFullMapModal] = useState(false);

  // Share & Download Modal state
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('share');
  const [showBibliographyModal, setShowBibliographyModal] = useState(false);

  const openShareModal = (content: ShareableContent, focus: 'share' | 'download') => {
    setShareModalContent(content);
    setShareModalFocus(focus);
  };

  // Register Seerat overlays & modals for step-by-step reverse back navigation
  useBackLayer(showFullMapModal, () => setShowFullMapModal(false), 'seerat-full-map');
  useBackLayer(showBibliographyModal, () => setShowBibliographyModal(false), 'seerat-bibliography');
  useBackLayer(Boolean(shareModalContent), () => setShareModalContent(null), 'seerat-share');

  // Reader Settings
  const [fontSizeLevel, setFontSizeLevel] = useState<'normal' | 'large' | 'xl'>('normal');

  // Audio Speech Synthesis state
  const [isNarrating, setIsNarrating] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Progress & Bookmarks (LocalStorage backed)
  const [completedAges, setCompletedAges] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPLETED_AGES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookmarkedAges, setBookmarkedAges] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BOOKMARKED_AGES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastReadAge, setLastReadAge] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LAST_READ_AGE);
      return saved ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  const [, startTransition] = React.useTransition();

  // Save changes to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLETED_AGES, JSON.stringify(completedAges));
    } catch {
      // ignore
    }
  }, [completedAges]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKMARKED_AGES, JSON.stringify(bookmarkedAges));
    } catch {
      // ignore
    }
  }, [bookmarkedAges]);

  useEffect(() => {
    if (selectedAge !== null) {
      try {
        localStorage.setItem(STORAGE_KEYS.LAST_READ_AGE, String(selectedAge));
        setLastReadAge(selectedAge);
      } catch {
        // ignore
      }
    }
  }, [selectedAge]);

  // Scroll to top on changing chapter
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
    }
    setReaderTab('biography');
  }, [selectedAge]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const selectedAgeRef = useRef<number | null>(selectedAge);
  selectedAgeRef.current = selectedAge;

  const handleSelectAge = (age: number | null, skipPushState = false) => {
    if (soundEnabled) soundHaptics.playTap();
    if (age === null && !skipPushState) {
      stepBackOr(() => {
        startTransition(() => {
          setSelectedAge(null);
        });
      });
      return;
    }
    if (age !== null && !skipPushState) {
      pushAppHistoryState({ appModule: 'other', appSub: 'seerat_un_nabi', seeratAge: age });
    }
    startTransition(() => {
      setSelectedAge(age);
    });
  };

  useEffect(() => {
    const handleSeeratPopState = (event: PopStateEvent) => {
      const state = event.state;
      if (state && typeof state.seeratAge === 'number') {
        if (selectedAgeRef.current !== state.seeratAge) {
          handleSelectAge(state.seeratAge, true);
        }
      } else if (selectedAgeRef.current !== null) {
        setSelectedAge(null);
      }
    };

    window.addEventListener('popstate', handleSeeratPopState);
    return () => {
      window.removeEventListener('popstate', handleSeeratPopState);
    };
  }, []);

  const toggleBookmark = (age: number) => {
    if (soundEnabled) soundHaptics.playTargetChime();
    setBookmarkedAges((prev) =>
      prev.includes(age) ? prev.filter((a) => a !== age) : [...prev, age]
    );
  };

  const toggleCompleted = (age: number) => {
    if (soundEnabled) soundHaptics.playTargetChime();
    setCompletedAges((prev) =>
      prev.includes(age) ? prev.filter((a) => a !== age) : [...prev, age]
    );
  };

  const activeItem = useMemo(() => {
    if (selectedAge === null) return null;
    return SEERAT_DATABASE.find((item) => item.age === selectedAge) || null;
  }, [selectedAge]);

  const agesByPhase = useMemo(() => {
    const map: Record<SeeratPhaseKey, SeeratAgeItem[]> = {
      infancy_childhood: [],
      youth_preprophetic: [],
      makki_prophetic: [],
      madani_early: [],
      madani_battles: [],
      madani_victory_farewell: [],
    };

    SEERAT_DATABASE.forEach((item) => {
      if (map[item.phaseKey]) {
        map[item.phaseKey].push(item);
      }
    });

    return map;
  }, []);

  const filteredAges = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SEERAT_DATABASE.filter((item) => {
      if (filterOnlyBookmarked && !bookmarkedAges.includes(item.age)) {
        return false;
      }

      if (!query) return true;

      const ageStr = String(item.age);
      const yearStr = String(item.yearCE);
      const titleBn = item.titleBn.toLowerCase();
      const titleEn = item.titleEn.toLowerCase();
      const titleAr = (item.titleAr || '').toLowerCase();
      const locBn = item.locationBn.toLowerCase();
      const locEn = item.locationEn.toLowerCase();
      const highlights = [...item.highlightsBn, ...item.highlightsEn].join(' ').toLowerCase();
      const verifiedEventsText = (item.verifiedEvents || [])
        .map((ev) =>
          [ev.titleBn, ev.titleEn, ...ev.pointsBn, ...ev.pointsEn, ev.sourceBn, ev.sourceEn].join(' ')
        )
        .join(' ')
        .toLowerCase();

      return (
        ageStr.includes(query) ||
        yearStr.includes(query) ||
        titleBn.includes(query) ||
        titleEn.includes(query) ||
        titleAr.includes(query) ||
        locBn.includes(query) ||
        locEn.includes(query) ||
        highlights.includes(query) ||
        verifiedEventsText.includes(query)
      );
    });
  }, [searchQuery, filterOnlyBookmarked, bookmarkedAges]);

  const handleToggleAudio = () => {
    if (!('speechSynthesis' in window) || !activeItem) return;

    if (isNarrating) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
      return;
    }

    const narrative = isBn ? activeItem.historicalNarrativeBn : activeItem.historicalNarrativeEn;
    const emotional = isBn ? activeItem.emotionalStoryBn : activeItem.emotionalStoryEn;
    const title = isAr && activeItem.titleAr ? activeItem.titleAr : isBn ? activeItem.titleBn : activeItem.titleEn;

    const fullText = `${title}. ${narrative} ${emotional ? (isBn ? 'হৃদয়স্পর্শী ঘটনা: ' : 'Heart-Touching Moment: ') + emotional : ''}`;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = speechRate;
    utterance.lang = isBn ? 'bn-BD' : isAr ? 'ar-SA' : 'en-US';

    utterance.onend = () => {
      setIsNarrating(false);
    };

    utterance.onerror = () => {
      setIsNarrating(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsNarrating(true);
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleCopyChapter = () => {
    if (!activeItem) return;
    const title = isAr && activeItem.titleAr ? activeItem.titleAr : isBn ? activeItem.titleBn : activeItem.titleEn;
    const loc = isBn ? activeItem.locationBn : activeItem.locationEn;
    const narrative = isBn ? activeItem.historicalNarrativeBn : activeItem.historicalNarrativeEn;
    const emotional = isBn ? activeItem.emotionalStoryBn : activeItem.emotionalStoryEn;
    const sources = getChapterClassicalSources(activeItem);
    const hijriLabel = formatSeeratHijri(activeItem.yearHijri, isBn);

    let text = `📜 ${title}\n📅 ${isBn ? 'বয়স:' : 'Age:'} ${activeItem.age} ${isBn ? 'বছর' : 'Years'} (${activeItem.yearCE} CE | ${hijriLabel})\n📍 ${isBn ? 'স্থান:' : 'Location:'} ${loc}\n\n`;
    if (activeItem.verifiedEvents && activeItem.verifiedEvents.length > 0) {
      text += `${isBn ? 'বয়সভিত্তিক প্রামাণ্য ঘটনাবলি:' : 'Verified Chronological Events:'}\n`;
      activeItem.verifiedEvents.forEach((ev) => {
        text += `• ${isBn ? ev.titleBn : ev.titleEn}\n  ${(isBn ? ev.pointsBn : ev.pointsEn).join(' ')}\n  (${isBn ? 'সূত্র' : 'Source'}: ${isBn ? ev.sourceBn : ev.sourceEn})\n`;
      });
      text += '\n';
    }
    text += `${isBn ? 'পূর্ণাঙ্গ ইতিহাস:' : 'Historical Chronicle:'}\n${narrative}\n\n`;
    if (emotional) {
      text += `${isBn ? 'হৃদয়স্পর্শী ঘটনা:' : 'Heart-Touching Moments:'}\n"${emotional}"\n\n`;
    }

    if (activeItem.quranRef) {
      text += `📖 ${isBn ? 'কুরআনের আয়াত:' : 'Quranic Verse:'} (${isBn ? 'সূরা' : 'Surah'} ${activeItem.quranRef.surah} : ${activeItem.quranRef.ayah})\n"${isBn ? activeItem.quranRef.meaningBn : activeItem.quranRef.meaningEn}"\n\n`;
    }

    if (activeItem.hadithRef) {
      text += `💬 ${isBn ? 'সহিহ হাদিস:' : 'Authentic Hadith:'} (${activeItem.hadithRef.source}) - ${isBn ? activeItem.hadithRef.textBn : activeItem.hadithRef.textEn}\n\n`;
    }

    if (sources.length > 0) {
      text += `📚 ${isBn ? 'প্রামাণ্য সিরাত বইয়ের সংকেত:' : 'Seerah Source Books:'}\n- ${sources.map((s) => (isBn ? s.bookBn : s.bookEn)).join('\n- ')}\n\n`;
    }

    text += `— Zikr+ App (zikrplus.app)`;

    void copyToClipboard(text);
    setCopiedChapter(true);
    if (soundEnabled) soundHaptics.playTargetChime();
    setTimeout(() => setCopiedChapter(false), 2000);
  };

  const handleOpenLocationOnMap = (locationId: string) => {
    setSelectedMapLocationId(locationId);
    setShowFullMapModal(true);
  };

  const buildSeeratChapterShareContent = (item: SeeratAgeItem): ShareableContent => {
    const cTitle = isAr && item.titleAr ? item.titleAr : isBn ? item.titleBn : item.titleEn;
    const cPhase = isAr
      ? SEERAT_PHASES.find((p) => p.key === item.phaseKey)?.titleAr || item.phaseNameEn
      : isBn
      ? item.phaseNameBn
      : item.phaseNameEn;
    const cLoc = isBn ? item.locationBn : item.locationEn;
    const cHighlights = isBn ? item.highlightsBn : item.highlightsEn;
    const cNarrative = isBn ? item.historicalNarrativeBn : item.historicalNarrativeEn;
    const cEmotional = isBn ? item.emotionalStoryBn : item.emotionalStoryEn;
    const cLessons = isBn ? item.lessonsBn : item.lessonsEn;
    const cSources = getChapterClassicalSources(item);
    const cSahaba = getChapterKeySahaba(item);
    const hijri = formatSeeratHijri(item.yearHijri, isBn);

    const docParts: string[] = [
      `${cPhase} — ${t('ageLabel')} ${item.age} ${isBn ? 'বছর' : 'Years'} (${item.yearCE} CE | ${hijri})`,
      `${isBn ? 'স্থান' : 'Location'}: ${cLoc}`,
      '',
      `${isBn ? 'মূল ঘটনাসমূহ' : 'Key Highlights'}:`,
      ...cHighlights.map((h) => `• ${h}`),
      ...(item.verifiedEvents && item.verifiedEvents.length > 0
        ? [
            '',
            `${isBn ? 'বয়সভিত্তিক প্রামাণ্য সীরাত ঘটনাবলি' : 'Verified Chronological Seerah Events'}:`,
            ...item.verifiedEvents.map(
              (ev) =>
                `• ${isBn ? ev.titleBn : ev.titleEn}: ${(isBn ? ev.pointsBn : ev.pointsEn).join(' ')} (${isBn ? 'সূত্র' : 'Source'}: ${isBn ? ev.sourceBn : ev.sourceEn})`
            ),
          ]
        : []),
      '',
      `${isBn ? 'পূর্ণাঙ্গ ঐতিহাসিক বিবরণ' : 'Historical Chronicle'}:`,
      cNarrative,
    ];

    if (cEmotional) {
      docParts.push('', `${isBn ? 'হৃদয়স্পর্শী ঘটনা' : 'Heart-Touching Moment'}:`, cEmotional);
    }
    if (item.quranRef) {
      docParts.push(
        '',
        `${isBn ? 'কুরআনের আয়াত' : 'Quranic Reference'} (${item.quranRef.surah}:${item.quranRef.ayah}):`,
        item.quranRef.arabic || '',
        isBn ? item.quranRef.meaningBn : item.quranRef.meaningEn
      );
    }
    if (item.hadithRef) {
      docParts.push(
        '',
        `${isBn ? 'সহিহ হাদিস' : 'Authentic Hadith'} (${item.hadithRef.source}):`,
        isBn ? item.hadithRef.textBn : item.hadithRef.textEn
      );
    }
    if (cSahaba.length > 0) {
      docParts.push(
        '',
        `${isBn ? 'সংশ্লিষ্ট সাহাবীগণ' : 'Key Companions'}:`,
        ...cSahaba.map((s) => `• ${isBn ? s.nameBn : s.nameEn} — ${isBn ? s.roleBn : s.roleEn}`)
      );
    }
    if (cLessons.length > 0) {
      docParts.push(
        '',
        `${isBn ? 'উম্মাহর জন্য শিক্ষা' : 'Lessons for the Ummah'}:`,
        ...cLessons.map((l, i) => `${i + 1}. ${l}`)
      );
    }
    if (cSources.length > 0) {
      docParts.push(
        '',
        `${isBn ? 'তথ্যসূত্র' : 'Classical Sources'}:`,
        ...cSources.map((s) => `• ${isBn ? s.bookBn : s.bookEn}`)
      );
    }

    return {
      id: `seerat-age-${item.age}`,
      badge: isBn ? `সিরাতুন নবী (সা.) • বয়স ${item.age}` : `Seerat-un-Nabi • Age ${item.age}`,
      title: cTitle,
      subtitle: `${cPhase} • ${item.yearCE} CE (${hijri})`,
      arabic: item.titleAr || item.quranRef?.arabic,
      body: cNarrative,
      highlights: cHighlights.slice(0, 4),
      meta: [
        { label: isBn ? 'বয়স' : 'Age', value: isBn ? `${item.age} বছর` : `${item.age} yrs` },
        { label: isBn ? 'সন' : 'Year', value: `${item.yearCE} CE` },
        { label: isBn ? 'হিজরি' : 'Hijri', value: hijri },
        { label: isBn ? 'স্থান' : 'Location', value: cLoc },
      ],
      reference: cSources.map((s) => (isBn ? s.bookBn : s.bookEn)).slice(0, 2).join(' • '),
      fullDocumentText: docParts.join('\n'),
      fileNamePrefix: `Seerat-Age-${item.age}`,
    };
  };

  const openSeeratOverviewShare = (focus: 'share' | 'download') => {
    const list = filteredAges.length > 0 ? filteredAges : SEERAT_DATABASE;
    const summaryBody = isBn
      ? `নবী করিম (সা.)-এর পবিত্র জীবনের ১ থেকে ৬৩ বছর বয়স পর্যন্ত ধারাবাহিক ইতিহাস ও শিক্ষা (${list.length}টি অধ্যায়)।`
      : `Chronological biography of Prophet Muhammad (PBUH) from Age 1 to 63 (${list.length} chapters).`;

    const fullDoc = list
      .map((item) => {
        const cTitle = isAr && item.titleAr ? item.titleAr : isBn ? item.titleBn : item.titleEn;
        const cLoc = isBn ? item.locationBn : item.locationEn;
        const cNar = isBn ? item.historicalNarrativeBn : item.historicalNarrativeEn;
        const cLes = isBn ? item.lessonsBn : item.lessonsEn;
        return [
          `========================================`,
          `${isBn ? 'বয়স' : 'Age'} ${item.age} (${item.yearCE} CE | ${formatSeeratHijri(item.yearHijri, isBn)}) — ${cTitle}`,
          `${isBn ? 'স্থান' : 'Location'}: ${cLoc}`,
          `----------------------------------------`,
          cNar,
          cLes.length > 0 ? `\n${isBn ? 'শিক্ষা' : 'Lessons'}:\n${cLes.map((l) => `• ${l}`).join('\n')}` : '',
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n\n');

    openShareModal(
      {
        id: 'seerat-overview',
        badge: isBn ? 'সিরাতুন নবী (সা.) বিশ্বকোষ' : 'Seerat-un-Nabi Encyclopedia',
        title: t('mainTitle'),
        subtitle: t('subTitle'),
        body: summaryBody,
        highlights: list.slice(0, 5).map((item) => `${item.age}. ${isBn ? item.titleBn : item.titleEn} (${item.yearCE} CE)`),
        meta: [
          { label: isBn ? 'অধ্যায় সংখ্যা' : 'Chapters', value: `${list.length}` },
          { label: isBn ? 'সময়কাল' : 'Span', value: '570 – 632 CE' },
        ],
        reference: isBn ? 'আর-রাহীকুল মাখতূম, সীরাতে ইবনে হিশাম, সহিহ বুখারি' : 'Ar-Raheeq Al-Makhtum, Ibn Hisham, Sahih Bukhari',
        fullDocumentText: fullDoc,
        fileNamePrefix: 'Seerat-Un-Nabi-Complete',
      },
      focus
    );
  };

  const seeratSwipe = useHorizontalSwipe({
    enabled: Boolean(activeItem) && !showFullMapModal && !shareModalContent && !showBibliographyModal,
    canSwipeLeft: Boolean(activeItem && activeItem.age < 63),
    canSwipeRight: Boolean(activeItem && activeItem.age > 1),
    onSwipeLeft: () => {
      if (activeItem && activeItem.age < 63) handleSelectAge(activeItem.age + 1);
    },
    onSwipeRight: () => {
      if (activeItem && activeItem.age > 1) handleSelectAge(activeItem.age - 1);
    },
  });

  // =========================================================================
  // CHAPTER READER VIEW (DETAILED BIOGRAPHY FOR A SPECIFIC AGE)
  // =========================================================================
  if (activeItem) {
    const title = isAr && activeItem.titleAr ? activeItem.titleAr : isBn ? activeItem.titleBn : activeItem.titleEn;
    const phaseName = isAr
      ? SEERAT_PHASES.find((p) => p.key === activeItem.phaseKey)?.titleAr || activeItem.phaseNameEn
      : isBn
      ? activeItem.phaseNameBn
      : activeItem.phaseNameEn;
    const location = isBn ? activeItem.locationBn : activeItem.locationEn;
    const highlights = isBn ? activeItem.highlightsBn : activeItem.highlightsEn;
    const narrative = isBn ? activeItem.historicalNarrativeBn : activeItem.historicalNarrativeEn;
    const emotional = isBn ? activeItem.emotionalStoryBn : activeItem.emotionalStoryEn;
    const lessons = isBn ? activeItem.lessonsBn : activeItem.lessonsEn;

    const sources = getChapterClassicalSources(activeItem);
    const keySahaba = getChapterKeySahaba(activeItem);
    const characterTraits = getChapterCharacterTraits(activeItem, isBn);
    const hijriLabel = formatSeeratHijri(activeItem.yearHijri, isBn);

    const hasPrev = activeItem.age > 1;
    const hasNext = activeItem.age < 63;
    const isCompleted = completedAges.includes(activeItem.age);
    const isBookmarked = bookmarkedAges.includes(activeItem.age);
    const locGeo = getLocationForAge(activeItem.age);

    const fontClass =
      fontSizeLevel === 'xl'
        ? 'text-lg sm:text-xl leading-relaxed'
        : fontSizeLevel === 'large'
        ? 'text-base sm:text-lg leading-relaxed'
        : 'text-sm sm:text-base leading-relaxed';

    return (
      <div
        {...seeratSwipe.touchHandlers}
        style={
          seeratSwipe.swipeOffset !== 0
            ? { transform: `translateX(${seeratSwipe.swipeOffset * 0.35}px)`, transition: 'none' }
            : { transition: 'transform 180ms ease-out' }
        }
        className="w-full space-y-4 pb-28 animate-in fade-in duration-300 relative"
      >
        <SwipeFloatingFeedback
          swipeDirection={seeratSwipe.swipeDirection}
          isReadyToTrigger={seeratSwipe.isReadyToTrigger}
          canSwipeLeft={hasNext}
          canSwipeRight={hasPrev}
          prevLabel={hasPrev ? `${t('ageLabel')} ${activeItem.age - 1}` : undefined}
          nextLabel={hasNext ? `${t('ageLabel')} ${activeItem.age + 1}` : undefined}
          selectedLanguage={selectedLanguage}
        />
        {/* Sticky Top Header Controls */}
        <div
          className={`sticky top-0 z-40 border-b backdrop-blur-md px-1 sm:px-2 py-2.5 flex items-center justify-between gap-2 transition-colors ${
            isDay
              ? 'bg-[#F4FAF7]/95 border-[#dcebe8] text-slate-900'
              : 'bg-[#04171d]/95 border-[#163640] text-white'
          }`}
        >
          <button
            onClick={() => handleSelectAge(null)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border active:scale-95 transition text-xs font-bold shrink-0 cursor-pointer ${
              isDay
                ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-emerald-200'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{t('backToToc')}</span>
          </button>

          <div className="text-center min-w-0 flex-1 px-1">
            <span
              className={`text-[10px] sm:text-xs block truncate font-medium ${
                isDay ? 'text-[#006A4E]' : 'text-emerald-200'
              }`}
            >
              {phaseName} ({activeItem.yearCE} CE)
            </span>
            <h2 className="text-xs sm:text-sm md:text-base font-extrabold truncate">
              {t('ageLabel')} {activeItem.age} {isBn ? 'বছর' : 'Years'} — {title}
            </h2>
          </div>

          {/* Controls: Audio, Speed, Font, Bookmark, Share, Copy, Close */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Audio Speech Speed Toggle */}
            {isNarrating && (
              <button
                onClick={() => {
                  const nextRate = speechRate === 1.0 ? 1.25 : speechRate === 1.25 ? 1.5 : 0.8;
                  setSpeechRate(nextRate);
                  if (utteranceRef.current && window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                    setIsNarrating(false);
                  }
                }}
                className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold ${
                  isDay
                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                    : 'bg-amber-500/30 text-amber-300 border-amber-400/40'
                }`}
                title="Speed Rate"
              >
                {speechRate}x
              </button>
            )}

            {/* Audio Listen Button */}
            <button
              onClick={handleToggleAudio}
              className={`p-2 rounded-xl border transition cursor-pointer flex items-center gap-1 text-xs font-bold ${
                isNarrating
                  ? 'bg-amber-500 text-white border-amber-400 animate-pulse'
                  : isDay
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-white'
              }`}
              title={isNarrating ? t('audioStop') : t('audioListen')}
            >
              {isNarrating ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span className="hidden md:inline text-[11px]">
                {isNarrating ? t('audioPlaying') : t('audioListen')}
              </span>
            </button>

            {/* Font Size Selector */}
            <button
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setFontSizeLevel((prev) =>
                  prev === 'normal' ? 'large' : prev === 'large' ? 'xl' : 'normal'
                );
              }}
              className={`p-2 rounded-xl border transition cursor-pointer text-xs font-bold ${
                isDay
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-white'
              }`}
              title="Font Size (A / A+ / A++)"
            >
              <span className="font-serif font-black text-xs">
                {fontSizeLevel === 'normal' ? 'A' : fontSizeLevel === 'large' ? 'A+' : 'A++'}
              </span>
            </button>

            {/* Bookmark Button */}
            <button
              onClick={() => toggleBookmark(activeItem.age)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-500 text-white border-amber-400'
                  : isDay
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-white'
              }`}
              title={t('bookmark')}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
            </button>

            {/* Highlight / Marker Button */}
            <HighlightMarkerButton
              itemKey={`seerat:${activeItem.age}`}
              text={`${title}\n${narrative}`}
              source={`${t('ageLabel')} ${activeItem.age} — ${title}`}
              section="seerat_un_nabi"
              selectedLanguage={lang}
              themeMode={themeMode}
              soundEnabled={soundEnabled}
              variant="icon"
            />

            {/* Share & Download Buttons */}
            <ShareDownloadButtons
              variant="card"
              selectedLanguage={lang}
              themeMode={themeMode}
              onShare={() => openShareModal(buildSeeratChapterShareContent(activeItem), 'share')}
              onDownload={() => openShareModal(buildSeeratChapterShareContent(activeItem), 'download')}
            />

            {/* Copy Text */}
            <button
              onClick={handleCopyChapter}
              className={`p-2 rounded-xl border active:scale-95 transition text-xs font-bold flex items-center gap-1 cursor-pointer ${
                isDay
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                  : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-white'
              }`}
              title={t('copySummary')}
            >
              {copiedChapter ? (
                <Check className={`w-4 h-4 ${isDay ? 'text-emerald-600' : 'text-emerald-300'}`} />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={() => handleSelectAge(null)}
              className={`p-2 rounded-xl border active:scale-95 transition cursor-pointer ${
                isDay
                  ? 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600'
                  : 'bg-[#0a2328] hover:bg-[#11333a] border-[#16444e] text-white'
              }`}
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Direct Chapter Quick-Switcher & Swipe Hint Strip */}
        <QuickReaderSwitcherStrip
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          hasPrev={hasPrev}
          hasNext={hasNext}
          prevLabel={hasPrev ? `${t('ageLabel')} ${activeItem.age - 1}` : null}
          nextLabel={hasNext ? `${t('ageLabel')} ${activeItem.age + 1}` : null}
          onPrev={() => hasPrev && handleSelectAge(activeItem.age - 1)}
          onNext={() => hasNext && handleSelectAge(activeItem.age + 1)}
        />

        {/* Quick Horizontal Age Navigator (1 to 63) */}
        <div
          className={`p-2 rounded-2xl border flex items-center gap-1.5 overflow-x-auto scrollbar-thin scrollbar-thumb-emerald-700 ${
            isDay ? 'bg-emerald-50/80 border-emerald-200' : 'bg-[#061b17] border-emerald-800/60'
          }`}
        >
          <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap pl-2 shrink-0">
            {t('quickAgeJump')}:
          </span>
          {SEERAT_DATABASE.map((item) => {
            const isCurrent = item.age === activeItem.age;
            const isDone = completedAges.includes(item.age);
            const isMarked = bookmarkedAges.includes(item.age);

            return (
              <button
                key={item.age}
                onClick={() => handleSelectAge(item.age)}
                className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-all cursor-pointer relative ${
                  isCurrent
                    ? 'bg-amber-500 text-white shadow-md ring-2 ring-amber-300 scale-105'
                    : isDone
                    ? 'bg-emerald-600 text-white'
                    : isDay
                    ? 'bg-white text-slate-700 hover:bg-emerald-100 border border-slate-200'
                    : 'bg-[#08221d] text-emerald-200 hover:bg-[#0f342c] border border-emerald-800/40'
                }`}
                title={`${isBn ? 'বয়স' : 'Age'} ${item.age}: ${isAr && item.titleAr ? item.titleAr : isBn ? item.titleBn : item.titleEn}`}
              >
                {item.age}
                {isMarked && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 border border-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Primary Chapter Content Article Box */}
        <article
          className={`rounded-3xl p-5 sm:p-8 border shadow-xl space-y-6 transition-all ${
            isDay ? 'bg-white border-slate-200/90 text-slate-900' : 'bg-[#061c18] border-emerald-800/40 text-emerald-50'
          }`}
        >
          {/* Islamic Decorative Bismillah Banner */}
          <div className="text-center py-2 px-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-amber-500/15 to-emerald-500/10 border border-emerald-500/20">
            <p className="font-arabic text-xl sm:text-2xl text-emerald-800 dark:text-emerald-300 font-bold tracking-wide" dir="rtl">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400/80 font-medium mt-0.5">
              {isBn
                ? 'পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি'
                : 'In the Name of Allah, the Most Gracious, the Most Merciful'}
            </p>
          </div>

          {/* Header Metadata Section */}
          <div className="space-y-3 pb-5 border-b border-slate-200 dark:border-emerald-800/40">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                <span className="px-2.5 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold tracking-wide border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 truncate">
                  {phaseName} · {t('ageLabel')} {activeItem.age} {isBn ? 'বছর' : 'Years'}
                </span>

                {/* Mark as Completed Toggle */}
                <button
                  onClick={() => toggleCompleted(activeItem.age)}
                  className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold transition active:scale-95 cursor-pointer border whitespace-nowrap shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                      : isDay
                      ? 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-emerald-50'
                      : 'bg-[#09221d] border-emerald-700/60 text-emerald-300 hover:bg-[#0c2e27]'
                  }`}
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isCompleted ? 'text-white' : ''}`} />
                  <span className="hidden sm:inline">{isCompleted ? (isBn ? 'পঠিত সম্পন্ন ✓' : 'Completed ✓') : (isBn ? 'পঠিত চিহ্নিত করুন' : 'Mark as Read')}</span>
                  <span className="sm:hidden">{isCompleted ? (isBn ? 'পঠিত ✓' : 'Done ✓') : (isBn ? 'পঠিত' : 'Read')}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-emerald-300/80 shrink-0">
                <span className="hidden sm:flex items-center gap-1 whitespace-nowrap">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{activeItem.yearCE} CE ({hijriLabel})</span>
                </span>
                <span className="hidden sm:inline">·</span>
                <button
                  onClick={() => handleOpenLocationOnMap(locGeo.id)}
                  className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
                  title="View on Map"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{location}</span>
                </button>
              </div>
            </div>

            {/* Title & Arabic Honorific */}
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                {title}
              </h1>
              {activeItem.titleAr && (
                <p className="font-arabic text-lg sm:text-xl text-emerald-700 dark:text-emerald-300/90 font-bold" dir="rtl">
                  {activeItem.titleAr}
                </p>
              )}
            </div>
          </div>

          {/* Tab Navigation inside Chapter Reader */}
          <div className="flex border-b border-slate-200 dark:border-emerald-800/40 overflow-x-auto scrollbar-none gap-2 text-xs font-extrabold">
            <button
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setReaderTab('biography');
              }}
              className={`pb-2.5 px-3 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                readerTab === 'biography'
                  ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300 font-black'
                  : 'border-transparent text-slate-500 dark:text-emerald-400/60 hover:text-slate-800 dark:hover:text-emerald-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t('tabBiography')}</span>
            </button>

            <button
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setReaderTab('references');
              }}
              className={`pb-2.5 px-3 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                readerTab === 'references'
                  ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300 font-black'
                  : 'border-transparent text-slate-500 dark:text-emerald-400/60 hover:text-slate-800 dark:hover:text-emerald-200'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5 text-amber-500" />
              <span>{t('tabReferences')}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-300 text-[10px] font-mono">
                {sources.length + (activeItem.quranRef ? 1 : 0) + (activeItem.hadithRef ? 1 : 0)}
              </span>
            </button>

            <button
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setReaderTab('companions');
              }}
              className={`pb-2.5 px-3 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                readerTab === 'companions'
                  ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300 font-black'
                  : 'border-transparent text-slate-500 dark:text-emerald-400/60 hover:text-slate-800 dark:hover:text-emerald-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{t('tabCompanions')}</span>
            </button>

            <button
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setReaderTab('lessons');
              }}
              className={`pb-2.5 px-3 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                readerTab === 'lessons'
                  ? 'border-emerald-600 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300 font-black'
                  : 'border-transparent text-slate-500 dark:text-emerald-400/60 hover:text-slate-800 dark:hover:text-emerald-200'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span>{t('tabLessons')}</span>
            </button>
          </div>

          {/* TAB 1: FULL BIOGRAPHY & HISTORICAL CHRONICLE */}
          {readerTab === 'biography' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Key Highlights / Milestones */}
              <div
                className={`rounded-2xl p-4 sm:p-5 border transition-all ${
                  isDay
                    ? 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950'
                    : 'bg-[#092620]/90 border-emerald-700/50 text-emerald-100'
                }`}
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t('keyHighlights')}</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-2 shrink-0" />
                      <span className="leading-relaxed font-medium">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Age-Matched Verified Seerah Events with Sources */}
              {activeItem.verifiedEvents && activeItem.verifiedEvents.length > 0 && (
                <div
                  className={`rounded-2xl p-4 sm:p-5 border space-y-3 transition-all ${
                    isDay
                      ? 'bg-gradient-to-br from-amber-50/60 via-white to-emerald-50/50 border-emerald-200/90 text-slate-900'
                      : 'bg-gradient-to-br from-[#07211b] via-[#092721] to-[#081f1a] border-emerald-700/50 text-emerald-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-emerald-200/70 dark:border-emerald-800/50">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                      <BookMarked className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>
                        {isBn
                          ? 'প্রামাণ্য সীরাত ঘটনাবলি (সূত্রসহ)'
                          : 'Verified Seerah Events & Sources'}
                      </span>
                    </div>
                    <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0">
                      {isBn
                        ? `${String(activeItem.verifiedEvents.length).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)])}টি ঘটনা`
                        : `${activeItem.verifiedEvents.length} ${activeItem.verifiedEvents.length === 1 ? 'Event' : 'Events'}`}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {activeItem.verifiedEvents.map((ev) => (
                      <div
                        key={ev.slideNo}
                        className={`rounded-xl p-3.5 sm:p-4 border space-y-2 ${
                          isDay
                            ? 'bg-white/95 border-emerald-200/80 shadow-2xs'
                            : 'bg-[#061b17]/90 border-emerald-800/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-black text-emerald-900 dark:text-amber-300 min-w-0 flex-1 truncate">
                            {isBn ? ev.titleBn : ev.titleEn}
                          </h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 shrink-0 whitespace-nowrap">
                            {isBn ? ev.partLabelBn : ev.partLabelEn}
                          </span>
                        </div>

                        <ul className="space-y-1.5 text-xs sm:text-[13px]">
                          {(isBn ? ev.pointsBn : ev.pointsEn).map((pt, idx) => (
                            <li key={idx} className="flex items-start gap-2 leading-relaxed">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                              <span className={isDay ? 'text-slate-800 font-medium' : 'text-emerald-100/95'}>
                                {pt}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div
                          className={`pt-2 border-t flex items-start gap-1.5 text-[11px] font-semibold ${
                            isDay
                              ? 'border-slate-100 text-slate-600'
                              : 'border-emerald-800/40 text-emerald-300/85'
                          }`}
                        >
                          <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                          <span>
                            {isBn ? 'সূত্র: ' : 'Source: '}
                            {isBn ? ev.sourceBn : ev.sourceEn}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Geographic Location & Mini-Map */}
              <SeeratChapterMiniMap
                location={locGeo}
                themeMode={themeMode}
                selectedLanguage={selectedLanguage}
                onOpenFullMap={handleOpenLocationOnMap}
              />

              {/* Detailed Historical Narrative Text */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-slate-200 dark:border-emerald-800/40">
                  <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{t('narrativeTitle')}</span>
                  </div>

                  {isNarrating && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-amber-500 font-bold animate-pulse">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{t('audioPlaying')}</span>
                    </span>
                  )}
                </div>

                <div className="space-y-4 font-serif">
                  {narrative.split('\n\n').map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`${fontClass} ${isDay ? 'text-slate-900 font-normal' : 'text-emerald-100'} leading-relaxed font-serif ${
                        idx === 0
                          ? `first-letter:float-left first-letter:text-3xl sm:first-letter:text-4xl first-letter:font-black first-letter:mr-2.5 first-letter:mt-0.5 ${isDay ? 'first-letter:text-emerald-800' : 'first-letter:text-emerald-400'}`
                          : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DIVINE & CLASSICAL BOOK REFERENCES */}
          {readerTab === 'references' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Divine Quranic Verse Reference */}
              {activeItem.quranRef && (
                <div
                  className={`rounded-2xl p-5 border space-y-3 ${
                    isDay
                      ? 'bg-teal-50/80 border-teal-200 text-teal-950'
                      : 'bg-[#082224]/90 border-teal-700/50 text-teal-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-300">
                    <span className="flex items-center gap-1.5 uppercase tracking-wider">
                      <ScrollText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                      <span>{t('quranReferenceTitle')}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/30 font-mono">
                      {isBn ? 'সূরা' : 'Surah'} {activeItem.quranRef.surah} : {activeItem.quranRef.ayah}
                    </span>
                  </div>
                  {activeItem.quranRef.arabic && (
                    <p className="font-arabic text-lg sm:text-xl text-teal-900 dark:text-teal-200 text-right leading-loose pt-1 font-bold" dir="rtl">
                      {activeItem.quranRef.arabic}
                    </p>
                  )}
                  <p className={`text-xs sm:text-sm leading-relaxed italic p-3 rounded-xl border border-teal-300/30 ${
                    isDay ? 'text-slate-900 bg-white/80 font-medium' : 'text-teal-100 bg-black/20'
                  }`}>
                    "{isBn ? activeItem.quranRef.meaningBn : activeItem.quranRef.meaningEn}"
                  </p>
                </div>
              )}

              {/* Authentic Hadith Citation */}
              {activeItem.hadithRef && (
                <div
                  className={`rounded-2xl p-5 border space-y-3 ${
                    isDay
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                      : 'bg-[#0c1815] border-emerald-800/60 text-emerald-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <span className="flex items-center gap-1.5 uppercase tracking-wider">
                      <Quote className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>{t('hadithReferenceTitle')}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                      {activeItem.hadithRef.source}
                    </span>
                  </div>
                  <p className={`text-xs font-medium ${isDay ? 'text-slate-700' : 'text-emerald-300'}`}>
                    {isBn ? 'বর্ণনাকারী:' : 'Narrator:'} <span className={`font-bold ${isDay ? 'text-slate-900' : 'text-emerald-200'}`}>{activeItem.hadithRef.narrator}</span>
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed italic font-serif p-3 rounded-xl border border-emerald-300/30 ${
                    isDay ? 'text-slate-900 bg-white/80 font-medium' : 'text-emerald-100 bg-black/20'
                  }`}>
                    "{isBn ? activeItem.hadithRef.textBn : activeItem.hadithRef.textEn}"
                  </p>
                </div>
              )}

              {/* Authentic Classical Seerah Books List */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-emerald-800/40">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>{t('classicalRefTitle')}</span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {sources.map((src, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border transition-all space-y-1.5 ${
                        isDay
                          ? 'bg-amber-50/50 border-amber-200/90 text-slate-900 hover:bg-amber-50'
                          : 'bg-[#08221d] border-emerald-800/60 text-emerald-100 hover:bg-[#0c2e27]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                          <span>{isBn ? src.bookBn : src.bookEn}</span>
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold">
                          {isBn ? (src.volumePage || 'মূল গ্রন্থ') : (src.volumePageEn || 'Primary Source')}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-emerald-300/80 font-medium">
                        {isBn ? 'লেখক / সংকলক:' : 'Author:'} <span className="font-semibold text-slate-800 dark:text-emerald-100">{isBn ? src.authorBn : (src.authorEn || src.authorBn)}</span>
                      </p>

                      {(isBn ? src.referenceDetailBn : (src.referenceDetailEn || src.referenceDetailBn)) && (
                        <p className="text-xs text-slate-600 dark:text-emerald-200/90 leading-relaxed font-serif bg-white/50 dark:bg-black/30 p-2.5 rounded-xl border border-amber-200/40">
                          {isBn ? src.referenceDetailBn : (src.referenceDetailEn || src.referenceDetailBn)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: KEY SAHABA INVOLVED & PROPHETIC CHARACTER VIRTUES */}
          {readerTab === 'companions' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Prophetic Noble Virtues (আখলাকে হাসানা) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-emerald-800/40">
                  <Feather className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t('characterTraitsTitle')}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {characterTraits.map((trait, idx) => (
                    <div
                      key={idx}
                      className={`px-3.5 py-2 rounded-2xl border text-xs font-extrabold flex items-center gap-1.5 shadow-xs ${
                        isDay
                          ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 text-emerald-900'
                          : 'bg-[#092822] border-emerald-700/60 text-emerald-200'
                      }`}
                    >
                      <Sparkle className="w-3.5 h-3.5 text-amber-500" />
                      <span>{trait}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Noble Sahaba Involved */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-emerald-800/40">
                  <Users className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>{t('keySahabaTitle')}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {keySahaba.map((sahabi, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                        isDay
                          ? 'bg-slate-50 border-slate-200 text-slate-900'
                          : 'bg-[#08221d] border-emerald-800/60 text-emerald-100'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span>{isBn ? sahabi.nameBn : sahabi.nameEn}</span>
                        </h4>
                        <p className="text-[11px] text-slate-500 dark:text-emerald-300/80 font-medium pl-3.5">
                          {isBn ? sahabi.roleBn : sahabi.roleEn}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                        رضي الله عنه
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LESSONS FOR UMMAH & HEART-TOUCHING STORY */}
          {readerTab === 'lessons' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Heart-Touching Emotional Story */}
              {emotional && (
                <div
                  className={`rounded-2xl p-5 border relative overflow-hidden space-y-2 ${
                    isDay
                      ? 'bg-amber-50/90 border-amber-300 text-slate-900'
                      : 'bg-[#1a1c12]/90 border-amber-700/50 text-amber-100'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>{t('emotionalStoryTitle')}</span>
                  </div>
                  <p className={`${fontClass} italic whitespace-pre-line font-serif leading-relaxed ${
                    isDay ? 'text-slate-900 font-medium' : 'text-amber-100'
                  }`}>
                    "{emotional}"
                  </p>
                </div>
              )}

              {/* Enduring Lessons for the Ummah */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-emerald-800/40">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t('lessonsTitle')}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {lessons.map((les, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border flex items-start gap-2.5 ${
                        isDay
                          ? 'bg-slate-50/90 border-slate-200 text-slate-800'
                          : 'bg-[#09221d] border-emerald-800/50 text-emerald-100'
                      }`}
                    >
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0 font-bold" />
                      <span className="text-xs sm:text-sm leading-relaxed font-medium">{les}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Prev / Next Navigation Footer */}
          <div className="pt-6 border-t border-slate-200 dark:border-emerald-800/40 flex items-center justify-between gap-2">
            <button
              disabled={!hasPrev}
              onClick={() => handleSelectAge(activeItem.age - 1)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold transition active:scale-95 cursor-pointer ${
                hasPrev
                  ? 'bg-slate-100 dark:bg-emerald-900/40 hover:bg-slate-200 dark:hover:bg-emerald-800/50 text-slate-800 dark:text-white border border-slate-300 dark:border-emerald-700/50'
                  : 'opacity-40 cursor-not-allowed text-slate-400'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t('prevAge')} ({activeItem.age - 1})</span>
            </button>

            <button
              onClick={() => handleSelectAge(null)}
              className="px-4 py-2.5 rounded-2xl text-xs font-bold transition active:scale-95 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
            >
              {t('backToToc')}
            </button>

            <button
              disabled={!hasNext}
              onClick={() => handleSelectAge(activeItem.age + 1)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold transition active:scale-95 cursor-pointer ${
                hasNext
                  ? 'bg-slate-100 dark:bg-emerald-900/40 hover:bg-slate-200 dark:hover:bg-emerald-800/50 text-slate-800 dark:text-white border border-slate-300 dark:border-emerald-700/50'
                  : 'opacity-40 cursor-not-allowed text-slate-400'
              }`}
            >
              <span>{t('nextAge')} ({activeItem.age + 1})</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        <ContentShareModal
          isOpen={Boolean(shareModalContent)}
          onClose={() => setShareModalContent(null)}
          content={shareModalContent}
          selectedLanguage={lang}
          soundEnabled={soundEnabled}
          initialFocus={shareModalFocus}
        />

        {/* Full Historic Map Modal if triggered */}
        {showFullMapModal && (
          <div className="fixed inset-0 z-50 w-full h-[100dvh] bg-black overflow-hidden animate-in fade-in">
            <div className="w-full h-full relative">
              <SeeratHistoricMapView
                themeMode={themeMode}
                selectedLanguage={selectedLanguage}
                soundEnabled={soundEnabled}
                selectedLocationId={selectedMapLocationId}
                isModal={true}
                onClose={() => setShowFullMapModal(false)}
                onSelectAgeChapter={(age) => {
                  setShowFullMapModal(false);
                  handleSelectAge(age);
                }}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MAIN SEERAT-UN-NABI OVERVIEW (TOC, TIMELINE, MAP, CARDS)
  // =========================================================================
  const completionPercentage = Math.round((completedAges.length / 63) * 100);

  return (
    <div className="w-full space-y-5 animate-in fade-in duration-300">
      {/* Unified Flat Overview Header */}
      <div
        className={`pb-3.5 border-b space-y-2.5 transition-colors ${
          isDay ? 'border-[#dcebe8] text-slate-900' : 'border-[#163640] text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
            {onBackToHub && (
              <button
                type="button"
                onClick={onBackToHub}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                  isDay
                    ? 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-[#006747]'
                    : 'bg-[#0e1c26] text-emerald-300 border-[#1a3342] hover:border-emerald-500'
                }`}
                title="Back to Hub"
                aria-label="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 min-w-0">
                <h1
                  className={`text-base sm:text-xl font-black tracking-tight leading-tight truncate ${
                    isDay ? 'text-[#006747]' : 'text-white'
                  }`}
                >
                  {t('mainTitle')}
                </h1>
                <span
                  className={`text-xs font-semibold font-arabic hidden md:inline shrink-0 ${
                    isDay ? 'text-emerald-700/80' : 'text-emerald-300/80'
                  }`}
                >
                  السِّيرَةُ النَّبَوِيَّةُ
                </span>
              </div>
              <p className={`text-[11px] leading-tight mt-0.5 tabular-nums truncate ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>
                {isBn
                  ? `৬৩ বছর (১–৬৩ অধ্যায়) • পঠিত ${completedAges.length}/৬৩`
                  : `Ages 1–63 • Read ${completedAges.length}/63`}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-1 sm:gap-1.5 shrink-0">
            {viewMode !== 'map' && (
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setIsSearchOpen((prev) => {
                    if (prev && searchQuery) setSearchQuery('');
                    return !prev;
                  });
                }}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                  isSearchOpen || searchQuery
                    ? isDay
                      ? 'bg-[#006A4E] border-[#006A4E] text-white'
                      : 'bg-emerald-600 border-emerald-500 text-white'
                    : isDay
                    ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-[#006A4E]'
                    : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:border-emerald-500'
                }`}
                title={isBn ? 'খুঁজুন' : 'Search'}
                aria-label={isBn ? 'খুঁজুন' : 'Search'}
              >
                {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
              </button>
            )}
            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={lang}
              themeMode={themeMode}
              onShare={() => openSeeratOverviewShare('share')}
              onDownload={() => openSeeratOverviewShare('download')}
            />
          </div>
        </div>
      </div>

      {/* Unified Single-Line Mode Switcher & Quick Actions */}
      <div className="flex items-center justify-between gap-2 overflow-x-auto scrollbar-none pb-0.5">
        {/* View Mode Tabs */}
        <div
          className={`p-1 rounded-2xl border flex items-center gap-1 shrink-0 text-xs font-bold ${
            isDay ? 'bg-slate-100 border-slate-300' : 'bg-[#061b17] border-emerald-800/60'
          }`}
        >
          <button
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setViewMode('toc');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap shrink-0 ${
              viewMode === 'toc'
                ? 'bg-emerald-600 text-white shadow-xs'
                : isDay
                ? 'text-slate-700 hover:text-slate-900'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>{t('viewModeToc')}</span>
          </button>

          <button
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setViewMode('timeline');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap shrink-0 ${
              viewMode === 'timeline'
                ? 'bg-emerald-600 text-white shadow-xs'
                : isDay
                ? 'text-slate-700 hover:text-slate-900'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>{t('viewModeTimeline')}</span>
          </button>

          <button
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setViewMode('map');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap shrink-0 ${
              viewMode === 'map'
                ? 'bg-emerald-600 text-white shadow-xs'
                : isDay
                ? 'text-slate-700 hover:text-slate-900'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{t('viewModeMap')}</span>
          </button>

          <button
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setViewMode('cards');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap shrink-0 ${
              viewMode === 'cards'
                ? 'bg-emerald-600 text-white shadow-xs'
                : isDay
                ? 'text-slate-700 hover:text-slate-900'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>{t('viewModeCards')}</span>
          </button>
        </div>

        {/* Quick Actions + Bookmarks Filter on the Same Line */}
        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          {lastReadAge && (
            <button
              type="button"
              onClick={() => handleSelectAge(lastReadAge)}
              className={`px-3 py-1.5 rounded-2xl text-xs font-bold border flex items-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                isDay
                  ? 'bg-emerald-50 text-[#006A4E] border-emerald-200 hover:bg-emerald-100'
                  : 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60 hover:bg-emerald-900/60'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>{isBn ? `সর্বশেষ: বয়স ${lastReadAge}` : `Resume: Age ${lastReadAge}`}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setShowBibliographyModal(true);
            }}
            className={`px-3 py-1.5 rounded-2xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap shrink-0 ${
              isDay
                ? 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400 hover:text-[#006A4E]'
                : 'bg-[#061b17] text-slate-200 border-emerald-800/60 hover:border-emerald-500'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#006A4E] dark:text-emerald-400 shrink-0" />
            <span>{isBn ? 'সীরাত গ্রন্থমালা' : 'Bibliography'}</span>
          </button>

          <button
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setFilterOnlyBookmarked((prev) => !prev);
            }}
            className={`px-3 py-1.5 rounded-2xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
              filterOnlyBookmarked
                ? 'bg-amber-500 text-white border-amber-400 shadow-sm'
                : isDay
                ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                : 'bg-[#061b17] border-emerald-800 text-emerald-200 hover:bg-[#0a2923]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 shrink-0 ${filterOnlyBookmarked ? 'fill-white' : ''}`} />
            <span>{t('bookmark')}</span>
            <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-black/20">
              {bookmarkedAges.length}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar (Opened via top Search icon) */}
      {viewMode !== 'map' && (isSearchOpen || searchQuery.trim().length > 0) && (
        <div className="relative w-full animate-in fade-in duration-150">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            autoFocus={isSearchOpen}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className={`w-full min-h-[44px] pl-10 pr-10 py-2 rounded-2xl text-xs sm:text-sm font-medium border transition-colors outline-none ${
              isDay
                ? 'bg-white border-slate-200 text-slate-900 focus:border-[#006A4E] shadow-2xs'
                : 'bg-[#061b17] border-emerald-800/60 text-emerald-100 placeholder:text-emerald-500/60 focus:border-emerald-500 shadow-2xs'
            }`}
          />
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setIsSearchOpen(false);
            }}
            aria-label="Close search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* VIEW MODE 1: HISTORIC MAP VIEW */}
      {viewMode === 'map' && (
        <SeeratHistoricMapView
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          selectedLocationId={selectedMapLocationId}
          onSelectAgeChapter={handleSelectAge}
        />
      )}

      {/* VIEW MODE 2: CHRONOLOGICAL TIMELINE VIEW */}
      {viewMode === 'timeline' && (
        <SeeratTimelineView
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          items={filteredAges}
          bookmarkedAges={bookmarkedAges}
          completedAges={completedAges}
          onSelectAge={handleSelectAge}
          onOpenLocationMap={handleOpenLocationOnMap}
        />
      )}

      {/* VIEW MODE 3: BOOK TABLE OF CONTENTS (TOC) */}
      {viewMode === 'toc' && (
        <div
          className={`rounded-3xl p-5 sm:p-6 border transition-all space-y-4 shadow-sm ${
            isDay ? 'bg-amber-50/40 border-amber-200/80 text-slate-900' : 'bg-[#061b17] border-emerald-800/40 text-white'
          }`}
        >
          <div className="flex items-center justify-between pb-2 border-b border-amber-200/60 dark:border-emerald-800/40">
            <div className="flex items-center gap-2">
              <span className="text-xl">📖</span>
              <div>
                <h2 className="text-base sm:text-lg font-black text-amber-900 dark:text-amber-300">
                  {t('tocTitle')}
                </h2>
                <p className="text-xs text-slate-500 dark:text-emerald-300/70 font-medium">
                  {t('tocHint')}
                </p>
              </div>
            </div>
          </div>

          {/* 6 Era Columns of Book Table of Contents */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {SEERAT_PHASES.map((phase) => {
              const phaseAges = agesByPhase[phase.key] || [];
              const phaseTitle = isAr ? phase.titleAr : isBn ? phase.titleBn : phase.titleEn;

              return (
                <div
                  key={phase.key}
                  className={`rounded-2xl p-3.5 border flex flex-col justify-start transition-all ${
                    isDay
                      ? 'bg-white border-amber-200/90 shadow-xs'
                      : 'bg-[#08221d] border-emerald-700/50 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-emerald-800/40 mb-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-base">{phase.icon}</span>
                      <h3 className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-300 truncate">
                        {phaseTitle}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 shrink-0">
                      {isBn ? `${phaseAges.length}টি বছর` : `${phaseAges.length} Years`}
                    </span>
                  </div>

                  <div className="space-y-1 max-h-60 overflow-y-auto scrollbar-thin pr-1">
                    {phaseAges.map((item) => {
                      const itemTitle = isAr && item.titleAr ? item.titleAr : isBn ? item.titleBn : item.titleEn;
                      const isItemCompleted = completedAges.includes(item.age);
                      const isItemBookmarked = bookmarkedAges.includes(item.age);

                      return (
                        <div
                          key={item.age}
                          role="button"
                          tabIndex={0}
                          onClick={() => handleSelectAge(item.age)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleSelectAge(item.age);
                            }
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs transition flex items-center justify-between gap-1.5 cursor-pointer ${
                            isDay
                              ? 'hover:bg-amber-50 text-slate-800'
                              : 'hover:bg-[#0c2e27] text-emerald-100'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono font-extrabold text-amber-600 dark:text-amber-400 text-xs shrink-0">
                              {item.age}.
                            </span>
                            <span className="truncate font-semibold">{itemTitle}</span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {isItemBookmarked && (
                              <Bookmark className="w-3 h-3 text-amber-500 fill-amber-500" />
                            )}
                            {isItemCompleted && (
                              <span className="text-emerald-500 font-bold text-xs">✓</span>
                            )}
                            <span className="text-[10px] font-mono opacity-60 text-slate-400">
                              {item.yearCE}
                            </span>
                            <ShareDownloadButtons
                              variant="compact"
                              selectedLanguage={lang}
                              themeMode={themeMode}
                              onShare={() => openShareModal(buildSeeratChapterShareContent(item), 'share')}
                              onDownload={() => openShareModal(buildSeeratChapterShareContent(item), 'download')}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW MODE 4: CARD GRID */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredAges.map((item) => {
            const itemTitle = isAr && item.titleAr ? item.titleAr : isBn ? item.titleBn : item.titleEn;
            const phaseMeta = SEERAT_PHASES.find((p) => p.key === item.phaseKey);
            const location = isBn ? item.locationBn : item.locationEn;
            const isItemCompleted = completedAges.includes(item.age);
            const isItemBookmarked = bookmarkedAges.includes(item.age);
            const locGeo = getLocationForAge(item.age);

            return (
              <div
                key={item.age}
                className={`rounded-2xl p-4 border transition-all flex flex-col justify-between group ${
                  isDay
                    ? 'bg-white hover:bg-slate-50/90 border-slate-200/90 shadow-sm hover:border-emerald-500/50'
                    : 'bg-[#061b17] hover:bg-[#092621] border-emerald-800/40 hover:border-emerald-500/50 text-white shadow-sm'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-xs">
                        {item.age}
                      </span>
                      <span className="font-bold text-[11px] text-emerald-700 dark:text-emerald-300">
                        {t('ageLabel')} {item.age} {isBn ? 'বছর' : 'Years'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-emerald-400/80">
                        {item.yearCE} CE
                      </span>
                      {isItemBookmarked && (
                        <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      )}
                      {isItemCompleted && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      )}
                    </div>
                  </div>

                  <h3
                    onClick={() => handleSelectAge(item.age)}
                    className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug cursor-pointer"
                  >
                    {itemTitle}
                  </h3>

                  <button
                    onClick={() => handleOpenLocationOnMap(locGeo.id)}
                    className="text-xs text-slate-500 dark:text-emerald-300/70 flex items-center gap-1 truncate hover:text-emerald-600 cursor-pointer text-left"
                  >
                    <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{location}</span>
                  </button>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 dark:border-emerald-800/40 flex items-center justify-between gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <span className="text-[11px] opacity-75 font-medium truncate max-w-[115px]">
                    {phaseMeta ? (isAr ? phaseMeta.titleAr : isBn ? phaseMeta.titleBn : phaseMeta.titleEn) : ''}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <ShareDownloadButtons
                      variant="compact"
                      selectedLanguage={lang}
                      themeMode={themeMode}
                      onShare={() => openShareModal(buildSeeratChapterShareContent(item), 'share')}
                      onDownload={() => openShareModal(buildSeeratChapterShareContent(item), 'download')}
                    />
                    <button
                      onClick={() => handleSelectAge(item.age)}
                      className="flex items-center gap-0.5 group-hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      <span>{isBn ? 'অধ্যায় পড়ুন' : 'Read Chapter'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {viewMode !== 'map' && filteredAges.length === 0 && (
        <div className="text-center py-12 space-y-2">
          <span className="text-3xl">🔍</span>
          <p className="text-sm font-bold text-slate-500 dark:text-emerald-300">
            {isBn ? 'কোনো অধ্যায় পাওয়া যায়নি।' : 'No chapters matched your search query.'}
          </p>
        </div>
      )}

      {/* 40 Hours After Passing of the Prophet (PBUH) — 7 Parts, 32 Authentic Events */}
      <ProphetPassing40HoursSection
        themeMode={themeMode}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        onOpenShareModal={openShareModal}
      />

      {/* Global Historic Map Modal */}
      {showFullMapModal && (
        <div className="fixed inset-0 z-50 w-full h-[100dvh] bg-black overflow-hidden animate-in fade-in">
          <div className="w-full h-full relative">
            <SeeratHistoricMapView
              themeMode={themeMode}
              selectedLanguage={selectedLanguage}
              soundEnabled={soundEnabled}
              selectedLocationId={selectedMapLocationId}
              isModal={true}
              onClose={() => setShowFullMapModal(false)}
              onSelectAgeChapter={(age) => {
                setShowFullMapModal(false);
                handleSelectAge(age);
              }}
            />
          </div>
        </div>
      )}

      {/* Classical Seerah Bibliography Modal */}
      {showBibliographyModal && (
        <div className={`fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in ${
          isDay ? 'bg-white text-slate-900' : 'bg-[#08221d] text-white'
        }`}>
          <div className={`px-4 sm:px-6 py-3.5 border-b flex items-center justify-between gap-3 shrink-0 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#0a2a23] border-emerald-800/60'
          }`}>
            <div className="flex items-center gap-2.5 min-w-0">
              <BookOpen className="w-5 h-5 text-[#006A4E] dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-black truncate">
                  {isBn ? 'প্রামাণ্য সীরাত গ্রন্থমালা' : 'Primary Seerah Bibliography & Sources'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-emerald-300/80 truncate">
                  {isBn ? 'সিরাতুন নবী (সা.) বিশ্বকোষের তথ্যসূত্রে ব্যবহৃত মূল সিরাত গ্রন্থ তালিকা' : 'Primary classical reference texts used in the Seerat-un-Nabi encyclopedia.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowBibliographyModal(false)}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition ${
                isDay ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50' : 'bg-[#0c2930] border-[#194a55] text-emerald-300 hover:bg-[#123840]'
              }`}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0c2e27] border-emerald-700/60'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#006A4E] dark:text-emerald-300">
                    {isBn ? '১. আর-রাহীকুল মাখতূম' : '1. Ar-Raheeq Al-Makhtum (The Sealed Nectar)'}
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-emerald-300/80 shrink-0">
                    {isBn ? 'বিশ্ববিখ্যাত' : 'World Renowned'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-emerald-200/80">
                  <strong>{isBn ? 'লেখক:' : 'Author:'}</strong> {isBn ? 'আল্লামা সফিউর রহমান মুবারকপুরী (র.)' : 'Allamah Safiur Rahman Mubarakpuri (RA)'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-100/90 leading-relaxed">
                  {isBn
                    ? 'রবেতায়ে আলমে ইসলামী আয়োজিত বিশ্ব সীরাত প্রতিযোগিতা প্রথম স্থান অধিকারী মহাকাব্যিক গ্রন্থ। রসুলুল্লাহ (সা.)-এর শুভ জন্ম থেকে ওফাত পর্যন্ত প্রতিটি ঐতিহাসিক যুদ্ধ, সন্ধি ও দাওয়াতের প্রামাণ্য বিশ্লেষণ।'
                    : 'First prize winner in the World Seerah Competition organized by Muslim World League. A comprehensive chronological analysis from the blessed birth to the departure of Prophet Muhammad (PBUH).'}
                </p>
              </div>

              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0c2e27] border-emerald-700/60'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#006A4E] dark:text-emerald-300">
                    {isBn ? '২. সীরাতে ইবনে হিশাম' : '2. Seerat Ibn Hisham'}
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-emerald-300/80 shrink-0">
                    {isBn ? 'প্রাচীনতম সীরাত' : 'Earliest Source'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-emerald-200/80">
                  <strong>{isBn ? 'লেখক:' : 'Author:'}</strong> {isBn ? 'আল-হাফিজ ইবনে হিশাম (র.) (মূল: ইবনে ইসহাক)' : 'Al-Hafiz Ibn Hisham (RA) (Original: Ibn Ishaq)'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-100/90 leading-relaxed">
                  {isBn
                    ? 'ইসলামি ইতিহাসের প্রথম ও সর্বাধিক প্রামাণ্য সীরাত সংকলন। সাহাবি ও তাবেঈদের প্রামাণ্য বিবরণী, মক্কার কুরাইশদের ঘটনাপঞ্জি ও প্রথম সারির যুদ্ধসমূহের নির্ভরযোগ্য বিবরণ।'
                    : 'The earliest surviving, highly authentic classical biographical collection detailing early Islamic history, Quraysh lineage, and early expeditions.'}
                </p>
              </div>

              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0c2e27] border-emerald-700/60'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#006A4E] dark:text-emerald-300">
                    {isBn ? '৩. জাদুল মাআদ' : '3. Zad al-Ma\'ad'}
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-emerald-300/80 shrink-0">
                    {isBn ? 'ফিকহুস সীরাহ' : 'Fiqh & Ethics'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-emerald-200/80">
                  <strong>{isBn ? 'লেখক:' : 'Author:'}</strong> {isBn ? 'ইমাম ইবনুল কাইয়্যিম আল-জাওযিয়্যাহ (র.)' : 'Ibn Qayyim al-Jawziyya (RA)'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-100/90 leading-relaxed">
                  {isBn
                    ? 'রসুলুল্লাহ (সা.)-এর ব্যক্তিগত জীবন, ইবাদত, যুদ্ধনীতি, বিচারব্যবস্থা ও দৈনন্দিন জীবনাচরণের বিস্তৃত ফিকহি ব্যাখ্যা ও আত্মিক শিক্ষা সংবলিত মাস্টারপিস গ্রন্থ।'
                    : 'Masterwork on the practical sunnah, jurisprudence, spiritual guidance, medicine, and governance extracted from the life of the Prophet (PBUH).'}
                </p>
              </div>

              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0c2e27] border-emerald-700/60'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#006A4E] dark:text-emerald-300">
                    {isBn ? '৪. আল-বিদায়া ওয়ান নিহায়া' : '4. Al-Bidayah wan-Nihayah'}
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-emerald-300/80 shrink-0">
                    {isBn ? 'ঐতিহাসিক বিশ্বকোষ' : 'Historical Chronicle'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-emerald-200/80">
                  <strong>{isBn ? 'লেখক:' : 'Author:'}</strong> {isBn ? 'আল-হাফিজ ইবনে কাছীর (র.)' : 'Al-Hafiz Ibn Kathir (RA)'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-100/90 leading-relaxed">
                  {isBn
                    ? 'সৃষ্টির শুরু থেকে বিশ্ব ইতিহাসের প্রামাণ্য গ্রন্থাবলি। খণ্ড ৩ থেকে ৫ পর্যন্ত নবুওয়াত, মক্কী ও মাদানী যুগের পুঙ্খানুপুঙ্খ বিবরণ ধারণ করে।'
                    : 'Classic multi-volume historical encyclopedia. Volumes 3 to 5 contain meticulous accounts of Prophethood, Meccan, and Medinan eras.'}
                </p>
              </div>

              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 col-span-1 md:col-span-2 ${isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0c2e27] border-emerald-700/60'}`}>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#006A4E] dark:text-emerald-300">
                    {isBn ? '৫. আস-সহীহাইনি (সহীহ আল-বুখারী ও সহীহ মুসলিম)' : '5. Al-Sahihayn (Sahih al-Bukhari & Sahih Muslim)'}
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-emerald-300/80 shrink-0">
                    {isBn ? 'বিশুদ্ধতম হাদিস' : 'Authentic Hadith'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-emerald-200/80">
                  <strong>{isBn ? 'সংকলক:' : 'Compilers:'}</strong> {isBn ? 'ইমাম মুহাম্মদ ইবনে ইসমাইল আল-বুখারী (র.) ও ইমাম মুসলিম ইবনুল হাজ্জাজ (র.)' : 'Imam Muhammad al-Bukhari (RA) & Imam Muslim ibn al-Hajjaj (RA)'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-100/90 leading-relaxed">
                  {isBn
                    ? "কুরআনুল কারিমের পর পৃথিবীর সবচেয়ে বিশুদ্ধ কিতাবসমূহ। 'কিতাবুল মাগাজী' (যুদ্ধসমূহ), 'কিতাবুম মানাকিব' (মর্যাদাপূর্ণ গুণাবলী) ও 'কিতাবুল হজ্জ' থেকে প্রতিটি ঐতিহাসিক ঘটনার শতভাগ বিশুদ্ধ সনদ যাচাইকৃত।"
                    : "The most authentic sources of prophetic traditions after the Holy Qur'an. Verified narrations from Kitab al-Maghazi, Kitab al-Manaqib, and Kitab al-Hajj."}
                </p>
              </div>
            </div>
          </div>

          <div className={`px-4 sm:px-6 py-3.5 border-t flex items-center justify-between text-xs shrink-0 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#0a2a23] border-emerald-800/60'
          }`}>
            <span className="text-slate-500 dark:text-emerald-300/80 font-medium">
              {isBn ? 'পরম শ্রদ্ধাভরে সংকলিত — Zikr+ Apps' : 'Compiled with reverence — Zikr+ Apps'}
            </span>
            <button
              type="button"
              onClick={() => setShowBibliographyModal(false)}
              className="px-5 py-2 rounded-xl bg-[#006A4E] hover:bg-[#005740] text-white font-bold cursor-pointer"
            >
              {isBn ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>
        </div>
      )}

      <ContentShareModal
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        content={shareModalContent}
        selectedLanguage={lang}
        soundEnabled={soundEnabled}
        initialFocus={shareModalFocus}
      />
    </div>
  );
};

export default SeeratUnNabiView;
