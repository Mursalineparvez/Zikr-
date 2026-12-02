/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  Compass,
  Award,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Star,
  BookOpen,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { Prophet25Item } from '../data/prophets25Data';
import { soundHaptics } from '../utils/audioHaptics';

interface EpochDefinition {
  id: string;
  orderBn: string;
  orderEn: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  summaryBn: string;
  summaryEn: string;
  prophetIds: string[];
}

const PROPHETIC_EPOCHS: EpochDefinition[] = [
  {
    id: 'epoch_early',
    orderBn: '১ম যুগ',
    orderEn: 'Epoch I',
    titleBn: 'আদি মানবতা ও প্রাচীন জাতিসমূহ',
    titleEn: 'Dawn of Humanity & Ancient Nations',
    subtitleBn: 'আদম (আ.) থেকে ছালেহ (আ.)',
    subtitleEn: 'Adam (AS) to Salih (AS)',
    summaryBn:
      'মানবসৃষ্টির সূচনা, মহাপ্লাবন-পরবর্তী পৃথিবীর পুনর্গঠন এবং আদ ও সামূদ জাতির নিকট তাওহীদের দাওয়াত।',
    summaryEn:
      'Origin of humankind, the Great Flood under Nuh (AS), and prophetic missions to ancient ‘Ad and Thamud.',
    prophetIds: ['adam', 'nuh', 'idris', 'hud', 'salih'],
  },
  {
    id: 'epoch_ibrahim',
    orderBn: '২য় যুগ',
    orderEn: 'Epoch II',
    titleBn: 'আবুল আম্বিয়া ইবরাহীমী যুগ',
    titleEn: 'Abrahamic Foundation Era',
    subtitleBn: 'ইবরাহীম (আ.) থেকে শো‘আয়েব (আ.)',
    subtitleEn: 'Ibrahim (AS) to Shu‘ayb (AS)',
    summaryBn:
      'কাবা শরীফের পুনর্নির্মাণ, ইসমাঈলী ও ইসহাক্বী দুই নবুওয়াত ধারার সূচনা এবং মিশর ও মাদইয়ানে দাওয়াত।',
    summaryEn:
      'Rebuilding the Ka‘bah, genesis of the Ishmaelite & Israelite prophetic branches, and missions in Egypt & Madyan.',
    prophetIds: ['ibrahim', 'lut', 'ismail', 'ishaq', 'yaqub', 'yusuf', 'ayyub', 'shuayb'],
  },
  {
    id: 'epoch_bani_israil',
    orderBn: '৩য় যুগ',
    orderEn: 'Epoch III',
    titleBn: 'মূসা (আ.) ও বনী ইসরাঈল রাজত্বকাল',
    titleEn: 'Mosaic Liberation & Prophetic Kingdoms',
    subtitleBn: 'মূসা (আ.) থেকে যুল-কিফল (আ.)',
    subtitleEn: 'Musa (AS) to Dhul-Kifl (AS)',
    summaryBn:
      'ফেরাউনের কবল থেকে মুক্তি, তাওরাত ও যবূর নাযিল, দাঊদ ও সুলায়মান (আ.)-এর ন্যায়বিচারপূর্ণ শাসন এবং আসিরী-শাম যুগ।',
    summaryEn:
      'Exodus from Pharaoh, revelation of Tawrat & Zabur, the kingdoms of Dawud & Sulayman (AS), and prophets of Sham & Nineveh.',
    prophetIds: ['musa', 'harun', 'yunus', 'dawud', 'sulayman', 'ilyas', 'al_yasa', 'dhul_kifl'],
  },
  {
    id: 'epoch_later',
    orderBn: '৪র্থ যুগ',
    orderEn: 'Epoch IV',
    titleBn: 'পরবর্তী বনী ইসরাঈল ও ঈসা (আ.)',
    titleEn: 'Late Israelite Renewal & ‘Isa (AS)',
    subtitleBn: 'যাকারিয়া (আ.) থেকে ঈসা (আ.)',
    subtitleEn: 'Zakariyya (AS) to ‘Isa (AS)',
    summaryBn:
      'বাইতুল মুকাদ্দাসে ইবাদত ও শুদ্ধতার জাগরণ, ইনজীল কিতাব অবতরণ এবং শেষনবী আহমাদ (ﷺ)-এর সুসংবাদ।',
    summaryEn:
      'Spiritual renewal in Jerusalem, revelation of the Injeel, and ‘Isa (AS) foretelling the final Messenger Ahmad (SAW).',
    prophetIds: ['zakariyya', 'yahya', 'isa'],
  },
  {
    id: 'epoch_final',
    orderBn: '৫ম যুগ',
    orderEn: 'Epoch V',
    titleBn: 'খাতামুন নাবিয়্যীন ও পূর্ণাঙ্গ দ্বীন',
    titleEn: 'Seal of the Prophets & Universal Message',
    subtitleBn: 'হযরত মুহাম্মাদ মুস্তফা (ﷺ)',
    subtitleEn: 'Muhammad al-Mustafa (SAW)',
    summaryBn:
      'মক্কা ও মদীনায় সর্বশেষ ও অপরিবর্তিত গ্রন্থ আল-কুরআন নাযিল এবং কিয়ামত পর্যন্ত সমগ্র মানবজাতির জন্য চূড়ান্ত হেদায়াত।',
    summaryEn:
      'Final preserved revelation of the Noble Quran in Makkah & Madinah as mercy and guidance to all worlds until Judgment Day.',
    prophetIds: ['muhammad'],
  },
];

interface ProphetQuizQuestion {
  id: string;
  questionBn: string;
  questionEn: string;
  optionsBn: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationBn: string;
  explanationEn: string;
  reference: string;
  relatedProphetId: string;
}

const PROPHET_QUIZ_QUESTIONS: ProphetQuizQuestion[] = [
  {
    id: 'q1',
    questionBn: 'পবিত্র কুরআনে সবচেয়ে বেশি (১৩৬ বার) কোন নবীর নাম উল্লেখ রয়েছে?',
    questionEn: 'Which prophet is mentioned the most times by name (136 times) in the Noble Quran?',
    optionsBn: [
      'হযরত ইবরাহীম (আ.)',
      'হযরত মূসা (আ.)',
      'হযরত নূহ (আ.)',
      'হযরত মুহাম্মাদ (ﷺ)',
    ],
    optionsEn: [
      'Prophet Ibrahim (AS)',
      'Prophet Musa (AS)',
      'Prophet Nuh (AS)',
      'Prophet Muhammad (SAW)',
    ],
    correctIndex: 1,
    explanationBn:
      'কুরআনুল কারীমে হযরত মূসা (আ.)-এর নাম সর্বাধিক ১৩৬ বার এবং হযরত ইবরাহীম (আ.)-এর নাম ৬৯ বার উল্লেখিত হয়েছে।',
    explanationEn:
      'Prophet Musa (AS) is mentioned 136 times by name in the Quran—more than any other prophet—followed by Ibrahim (AS) with 69 mentions.',
    reference: 'সূরা বাকারা, আ‘রাফ, ত্ব-হা, কাসাস',
    relatedProphetId: 'musa',
  },
  {
    id: 'q2',
    questionBn: 'কুরআনে উল্লেখিত “উলুল আযম” (দৃঢ়প্রতিজ্ঞ ৫ শ্রেষ্ঠ রাসূল) কারা?',
    questionEn: 'Who are the 5 Ulul ‘Azm (Messengers of Firm Resolve) emphasized in Surah Al-Ahzab (33:7)?',
    optionsBn: [
      'আদম, নূহ, ইউসুফ, দাঊদ, মুহাম্মাদ',
      'নূহ, ইবরাহীম, মূসা, ঈসা, মুহাম্মাদ',
      'ইদরীস, হূদ, ইয়াকূব, সুলায়মান, ঈসা',
      'নূহ, ইসমাঈল, ইসহাক্ব, হারূন, মুহাম্মাদ',
    ],
    optionsEn: [
      'Adam, Nuh, Yusuf, Dawud, Muhammad',
      'Nuh, Ibrahim, Musa, ‘Isa, Muhammad',
      'Idris, Hud, Yaqub, Sulayman, ‘Isa',
      'Nuh, Ismail, Ishaq, Harun, Muhammad',
    ],
    correctIndex: 1,
    explanationBn:
      'সূরা আহযাব (৩৩:৭) ও সূরা শূরা (৪২:১৩)-এর আলোকে উলুল আযম রাসূল ৫ জন: নূহ, ইবরাহীম, মূসা, ঈসা এবং মুহাম্মাদ (ﷺ)।',
    explanationEn:
      'Based on Quran 33:7 & 42:13, the five Ulul ‘Azm messengers are Nuh, Ibrahim, Musa, ‘Isa, and Muhammad (peace be upon them all).',
    reference: 'সূরা আহযাব ৩৩:৭ · সূরা শূরা ৪২:১৩',
    relatedProphetId: 'nuh',
  },
  {
    id: 'q3',
    questionBn: 'পবিত্র কুরআনের “যবূর” কিতাবটি কোন নবী ও বাদশাহর প্রতি অবতীর্ণ হয়েছিল?',
    questionEn: 'To which prophet-king was the scripture Zabur revealed?',
    optionsBn: [
      'হযরত সুলায়মান (আ.)',
      'হযরত দাঊদ (আ.)',
      'হযরত ইউনুস (আ.)',
      'হযরত ইলিয়াস (আ.)',
    ],
    optionsEn: [
      'Prophet Sulayman (AS)',
      'Prophet Dawud (AS)',
      'Prophet Yunus (AS)',
      'Prophet Ilyas (AS)',
    ],
    correctIndex: 1,
    explanationBn:
      'আল্লাহ তাআলা হযরত দাঊদ (আ.)-কে যবূর কিতাব দান করেছিলেন এবং তাঁর মধুর তিলাওয়াতের সাথে পর্বতমালা ও পাখিরা তাসবীহ পাঠ করত।',
    explanationEn:
      'Allah revealed the Zabur to Prophet Dawud (AS) (Quran 4:163), and the mountains and birds echoed His praises alongside him.',
    reference: 'সূরা নিসা ৪:১৬৩ · সূরা আম্বিয়া ২১:১০৫',
    relatedProphetId: 'dawud',
  },
  {
    id: 'q4',
    questionBn: 'মিরাজের ছহীহ হাদীসে কোন নবীকে জিবরীল (আ.) “নেককার ভাই” বলে পরিচয় করিয়ে দেন?',
    questionEn: 'In the authentic Hadith of Al-Miraj, which prophet at the 4th heaven was introduced as “righteous brother”?',
    optionsBn: [
      'হযরত আদম (আ.)',
      'হযরত ইবরাহীম (আ.)',
      'হযরত ইদরীস (আ.)',
      'হযরত মূসা (আ.)',
    ],
    optionsEn: [
      'Prophet Adam (AS)',
      'Prophet Ibrahim (AS)',
      'Prophet Idris (AS)',
      'Prophet Musa (AS)',
    ],
    correctIndex: 2,
    explanationBn:
      'ছহীহ বুখারী (হা/৩৮৮৭) অনুযায়ী ইদরীস (আ.)-কে “নেককার ভাই” বলায় প্রমাণিত হয় যে তিনি নূহ (আ.)-এর বংশোদ্ভূত পরবর্তী নবী ছিলেন।',
    explanationEn:
      'In Sahih al-Bukhari (3887), Idris (AS) is greeted as “righteous brother” rather than “father,” showing he came after Nuh (AS).',
    reference: 'ছহীহ বুখারী হা/৩৮৮৭ · মুসলিম হা/১৬৪',
    relatedProphetId: 'idris',
  },
  {
    id: 'q5',
    questionBn: '“লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নী কুনতু মিনায যালিমীন” — এটি কোন নবীর ঐতিহাসিক দোয়া?',
    questionEn: 'Which prophet supplicated with “La ilaha illa Anta subhanaka inni kuntu minaz-zalimin” in darkness?',
    optionsBn: [
      'হযরত আইয়ূব (আ.)',
      'হযরত ইউনুস (আ.)',
      'হযরত যাকারিয়া (আ.)',
      'হযরত লূত (আ.)',
    ],
    optionsEn: [
      'Prophet Ayyub (AS)',
      'Prophet Yunus (AS)',
      'Prophet Zakariyya (AS)',
      'Prophet Lut (AS)',
    ],
    correctIndex: 1,
    explanationBn:
      'মাছের পেটের ত্রিস্তর অন্ধকার থেকে হযরত ইউনুস বা যুন-নূন (আ.) এই তাওহীদী দোয়া পাঠ করলে আল্লাহ তাঁকে মুক্তি দেন (সূরা আম্বিয়া ২১:৮৭)।',
    explanationEn:
      'Prophet Yunus (Dhu al-Nun, AS) uttered this prayer of Tawhid and repentance from the belly of the whale (Quran 21:87).',
    reference: 'সূরা আল-আম্বিয়া ২১:৮৭-৮৮',
    relatedProphetId: 'yunus',
  },
  {
    id: 'q6',
    questionBn: 'কুরআনে কোন নবীর অপর নাম “ইসরাঈল” (আল্লাহর বান্দা) হিসেবে বর্ণিত হয়েছে?',
    questionEn: 'Which prophet bears the additional Quranic name “Israil” (Servant of Allah)?',
    optionsBn: [
      'হযরত ইসহাক্ব (আ.)',
      'হযরত ইয়াকূব (আ.)',
      'হযরত ইউসুফ (আ.)',
      'হযরত হারূন (আ.)',
    ],
    optionsEn: [
      'Prophet Ishaq (AS)',
      'Prophet Yaqub (AS)',
      'Prophet Yusuf (AS)',
      'Prophet Harun (AS)',
    ],
    correctIndex: 1,
    explanationBn:
      'হযরত ইয়াকূব (আ.)-এর অপর উপাধি ছিল “ইসরাঈল”, এবং তাঁর বারো পুত্রের বংশধরেরাই “বনী ইসরাঈল” নামে পরিচিত।',
    explanationEn:
      'Prophet Yaqub (AS) is also called Israil in the Quran (3:93, 19:58), and the Twelve Tribes of Bani Israil descend from his sons.',
    reference: 'সূরা আলে ইমরান ৩:৯৩ · সূরা মারইয়াম ১৯:৫৮',
    relatedProphetId: 'yaqub',
  },
];

interface ProphetsInteractiveExhibitionProps {
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  soundEnabled: boolean;
  prophets: Prophet25Item[];
  readIds: string[];
  onOpenProphetDetail: (id: string) => void;
}

const toBnDigits = (val: number | string): string =>
  String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const ProphetsInteractiveExhibition: React.FC<ProphetsInteractiveExhibitionProps> = ({
  themeMode,
  selectedLanguage,
  soundEnabled,
  prophets,
  readIds,
  onOpenProphetDetail,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [mode, setMode] = useState<'timeline' | 'quiz'>('timeline');
  const [activeEpochId, setActiveEpochId] = useState<string>(PROPHETIC_EPOCHS[0].id);

  // Quiz State
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);

  const activeEpoch = useMemo(
    () => PROPHETIC_EPOCHS.find((e) => e.id === activeEpochId) || PROPHETIC_EPOCHS[0],
    [activeEpochId]
  );

  const epochProphets = useMemo(() => {
    const byId = new Map(prophets.map((p) => [p.id, p]));
    return activeEpoch.prophetIds
      .map((id) => byId.get(id))
      .filter((p): p is Prophet25Item => Boolean(p));
  }, [activeEpoch, prophets]);

  const currentQuestion = PROPHET_QUIZ_QUESTIONS[quizIndex];
  const isQuizComplete = answeredCount >= PROPHET_QUIZ_QUESTIONS.length && selectedOption === null;

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    if (soundEnabled) soundHaptics.playTap();
    setSelectedOption(idx);
    setAnsweredCount((c) => c + 1);
    if (idx === currentQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuestion = () => {
    if (soundEnabled) soundHaptics.playTap();
    if (quizIndex < PROPHET_QUIZ_QUESTIONS.length - 1) {
      setQuizIndex((q) => q + 1);
      setSelectedOption(null);
    } else {
      setSelectedOption(null);
    }
  };

  const handleResetQuiz = () => {
    if (soundEnabled) soundHaptics.playTap();
    setQuizIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setAnsweredCount(0);
  };

  return (
    <section
      className={`rounded-2xl border overflow-hidden transition-colors ${
        isDay
          ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A]'
          : 'bg-[#082026] border-teal-900/60 text-white'
      }`}
    >
      {/* Exhibition Header & Architectural Underline Mode Switcher */}
      <div
        className={`px-4 sm:px-6 pt-4 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-3 ${
          isDay ? 'border-[#E5E0D5] bg-[#F7F4EE]' : 'border-teal-900/50 bg-[#06181d]'
        }`}
      >
        <div className="pb-2 sm:pb-3.5 space-y-0.5">
          <div
            className={`text-[11px] font-bold tracking-[0.06em] uppercase tabular-nums ${
              isDay ? 'text-[#9A3412]' : 'text-amber-300/90'
            }`}
          >
            {isBn ? 'ইন্টারেক্টিভ প্রদর্শনী · সময়রেখা ও যাচাই' : 'Interactive Curatorial Exhibit'}
          </div>
          <h2
            className={`text-base sm:text-lg font-black tracking-tight ${
              isDay ? 'text-[#006747]' : 'text-white'
            }`}
          >
            {isBn ? 'কালানুক্রমিক ৫ যুগ ও নবী জ্ঞান চ্যালেঞ্জ' : '5 Prophetic Epochs & Knowledge Challenge'}
          </h2>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setMode('timeline');
            }}
            className={`pb-3 text-xs sm:text-sm font-extrabold border-b-2 flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              mode === 'timeline'
                ? isDay
                  ? 'border-[#006747] text-[#006747]'
                  : 'border-emerald-400 text-emerald-300'
                : isDay
                ? 'border-transparent text-slate-500 hover:text-slate-800'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{isBn ? 'কালানুক্রমিক ৫ যুগ' : '5 Epochs Timeline'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              setMode('quiz');
            }}
            className={`pb-3 text-xs sm:text-sm font-extrabold border-b-2 flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              mode === 'quiz'
                ? isDay
                  ? 'border-[#9A3412] text-[#9A3412]'
                  : 'border-amber-400 text-amber-300'
                : isDay
                ? 'border-transparent text-slate-500 hover:text-slate-800'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{isBn ? 'নবী জ্ঞান চ্যালেঞ্জ' : 'Knowledge Quiz'}</span>
          </button>
        </div>
      </div>

      {/* MODE 1: CHRONOLOGICAL 5 EPOCHS TRACK */}
      {mode === 'timeline' ? (
        <div className="p-4 sm:p-6 space-y-5">
          {/* Epoch Selector Strip */}
          <div
            data-no-swipe="true"
            className="grid grid-cols-2 sm:grid-cols-5 gap-2"
          >
            {PROPHETIC_EPOCHS.map((ep) => {
              const active = ep.id === activeEpoch.id;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setActiveEpochId(ep.id);
                  }}
                  className={`p-2.5 sm:p-3 rounded-xl border text-left transition cursor-pointer active:scale-[0.98] ${
                    active
                      ? isDay
                        ? 'bg-[#006747] border-[#006747] text-white shadow-sm'
                        : 'bg-emerald-700/40 border-emerald-400 text-white'
                      : isDay
                      ? 'bg-white border-[#E5E0D5] text-slate-700 hover:border-[#006747]/50'
                      : 'bg-[#06181d] border-teal-900/60 text-slate-300 hover:border-emerald-500/40'
                  }`}
                >
                  <div
                    className={`text-[10px] font-bold uppercase tracking-wider tabular-nums ${
                      active
                        ? 'text-amber-200'
                        : isDay
                        ? 'text-[#9A3412]'
                        : 'text-amber-300/80'
                    }`}
                  >
                    {isBn ? ep.orderBn : ep.orderEn}
                  </div>
                  <div className="text-xs font-extrabold leading-snug mt-0.5 line-clamp-1">
                    {isBn ? ep.subtitleBn : ep.subtitleEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Epoch Narrative Header */}
          <div
            className={`pb-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
            }`}
          >
            <div className="space-y-1">
              <h3
                className={`text-sm sm:text-base font-black ${
                  isDay ? 'text-slate-900' : 'text-white'
                }`}
              >
                {isBn ? activeEpoch.titleBn : activeEpoch.titleEn}
              </h3>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isDay ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {isBn ? activeEpoch.summaryBn : activeEpoch.summaryEn}
              </p>
            </div>
            <div
              className={`text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
                isDay ? 'text-[#006747]' : 'text-emerald-300'
              }`}
            >
              {isBn
                ? `এই যুগে ${toBnDigits(epochProphets.length)} জন কুরআনী নবী`
                : `${epochProphets.length} Quranic Prophets`}
            </div>
          </div>

          {/* Interactive Timeline Node Track */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {epochProphets.map((p) => {
              const isRead = readIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onOpenProphetDetail(p.id)}
                  className={`group p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 active:scale-[0.99] ${
                    isDay
                      ? 'bg-white border-[#E5E0D5] hover:border-[#006747] hover:shadow-sm'
                      : 'bg-[#06181d] border-teal-900/60 hover:border-emerald-400/60 hover:bg-[#0a232a]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 tabular-nums ${
                          isRead
                            ? 'bg-[#006747] text-white'
                            : p.isUlulAzm
                            ? isDay
                              ? 'bg-amber-100 text-[#9A3412]'
                              : 'bg-amber-500/20 text-amber-300'
                            : isDay
                            ? 'bg-[#F0EFEA] text-[#006747]'
                            : 'bg-[#0d2830] text-emerald-300'
                        }`}
                      >
                        {isBn ? toBnDigits(String(p.rank).padStart(2, '0')) : String(p.rank).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-xs sm:text-sm font-black truncate transition-colors ${
                            isDay
                              ? 'text-slate-900 group-hover:text-[#006747]'
                              : 'text-white group-hover:text-emerald-300'
                          }`}
                        >
                          {isBn ? p.nameBn.replace(' (আ.)', '').replace(' (সা.)', ' ﷺ') : p.nameEn}
                        </div>
                        <div
                          className={`text-[11px] truncate ${
                            isDay ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {isBn ? p.nationRegionBn.split('(')[0].trim() : p.nationRegionEn.split('(')[0].trim()}
                        </div>
                      </div>
                    </div>
                    <span
                      dir="rtl"
                      className={`font-arabic text-sm font-bold shrink-0 ${
                        isDay ? 'text-[#006747]/85' : 'text-amber-200/90'
                      }`}
                    >
                      {p.nameAr.replace(' عليه السلام', '').replace(' صلى الله عليه وسلم', '')}
                    </span>
                  </div>

                  <div
                    className={`pt-2 border-t flex items-center justify-between text-[11px] font-bold tabular-nums w-full ${
                      isDay ? 'border-slate-100 text-slate-600' : 'border-teal-900/40 text-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-1 truncate">
                      {p.isUlulAzm && (
                        <Star
                          className={`w-3 h-3 shrink-0 ${
                            isDay ? 'text-[#9A3412]' : 'text-amber-300'
                          }`}
                        />
                      )}
                      <span>
                        {isBn
                          ? `কুরআনে ${toBnDigits(p.quranMentions)} বার`
                          : `${p.quranMentions}x in Quran`}
                      </span>
                    </span>
                    <span
                      className={`flex items-center gap-0.5 shrink-0 ${
                        isDay ? 'text-[#006747]' : 'text-emerald-300'
                      }`}
                    >
                      <span>{isBn ? 'পাঠ' : 'Read'}</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* MODE 2: INTERACTIVE PROPHETS KNOWLEDGE CHALLENGE */
        <div className="p-4 sm:p-6">
          {isQuizComplete ? (
            <div className="py-6 text-center space-y-4 max-w-xl mx-auto">
              <div
                className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center ${
                  isDay ? 'bg-[#006747]/10 text-[#006747]' : 'bg-emerald-500/15 text-emerald-300'
                }`}
              >
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div
                  className={`text-xs font-bold uppercase tracking-wider tabular-nums ${
                    isDay ? 'text-[#9A3412]' : 'text-amber-300'
                  }`}
                >
                  {isBn ? 'চ্যালেঞ্জ সম্পন্ন' : 'Challenge Complete'}
                </div>
                <h3
                  className={`text-xl font-black tabular-nums ${
                    isDay ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {isBn
                    ? `আপনার স্কোর: ${toBnDigits(correctCount)} / ${toBnDigits(PROPHET_QUIZ_QUESTIONS.length)}`
                    : `Your Score: ${correctCount} / ${PROPHET_QUIZ_QUESTIONS.length}`}
                </h3>
                <p className={`text-xs sm:text-sm ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                  {isBn
                    ? 'কুরআন ও ছহীহ হাদীসের আলোকে নবীগণের জীবনাদর্শ নিয়মিত অধ্যয়ন আমাদের ঈমানকে সুদৃঢ় করে।'
                    : 'Studying the lives of the Prophets grounded in Quran and Sahih Hadith strengthens faith and insight.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetQuiz}
                className={`min-h-[42px] px-5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer transition active:scale-95 ${
                  isDay
                    ? 'bg-[#006747] text-white hover:bg-[#005238]'
                    : 'bg-emerald-600 text-white hover:bg-emerald-500'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isBn ? 'পুনরায় শুরু করুন' : 'Play Again'}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-bold tabular-nums">
                  <span className={isDay ? 'text-[#9A3412]' : 'text-amber-300'}>
                    {isBn
                      ? `প্রশ্ন ${toBnDigits(quizIndex + 1)} / ${toBnDigits(PROPHET_QUIZ_QUESTIONS.length)}`
                      : `Question ${quizIndex + 1} of ${PROPHET_QUIZ_QUESTIONS.length}`}
                  </span>
                  <span className={isDay ? 'text-[#006747]' : 'text-emerald-300'}>
                    {isBn
                      ? `সঠিক উত্তর: ${toBnDigits(correctCount)}`
                      : `Score: ${correctCount}`}
                  </span>
                </div>

                <h3
                  className={`text-base sm:text-lg font-black leading-snug ${
                    isDay ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {isBn ? currentQuestion.questionBn : currentQuestion.questionEn}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(isBn ? currentQuestion.optionsBn : currentQuestion.optionsEn).map((opt, idx) => {
                    const hasAnswered = selectedOption !== null;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const isPicked = idx === selectedOption;

                    let cardCls = isDay
                      ? 'bg-white border-[#E5E0D5] text-slate-800 hover:border-[#006747]'
                      : 'bg-[#06181d] border-teal-900/60 text-slate-100 hover:border-emerald-400/60';

                    if (hasAnswered) {
                      if (isCorrect) {
                        cardCls = isDay
                          ? 'bg-emerald-50 border-[#006747] text-[#005a42]'
                          : 'bg-emerald-950/60 border-emerald-400 text-emerald-200';
                      } else if (isPicked) {
                        cardCls = isDay
                          ? 'bg-rose-50 border-rose-400 text-rose-800'
                          : 'bg-rose-950/50 border-rose-500/70 text-rose-200';
                      } else {
                        cardCls = isDay
                          ? 'bg-white/60 border-[#E5E0D5] text-slate-400 opacity-75'
                          : 'bg-[#06181d]/60 border-teal-900/30 text-slate-500 opacity-75';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`min-h-[48px] p-3.5 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2.5 transition ${
                          hasAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                        } ${cardCls}`}
                      >
                        <span className="leading-snug">{opt}</span>
                        {hasAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
                        )}
                        {hasAnswered && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Explanation & Profile Link Panel */}
              <div
                className={`lg:col-span-4 rounded-xl border p-4 space-y-3 ${
                  isDay
                    ? 'bg-white border-[#E5E0D5]'
                    : 'bg-[#06181d] border-teal-900/60'
                }`}
              >
                {selectedOption === null ? (
                  <div className="space-y-2 py-2">
                    <div
                      className={`text-xs font-extrabold ${
                        isDay ? 'text-[#006747]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn ? 'তাহক্বীক্ব নোট' : 'Verification Note'}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isDay ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {isBn
                        ? 'সঠিক উত্তরটি নির্বাচন করুন — সাথে সাথে কুরআন ও ছহীহ হাদীস ভিত্তিক প্রামাণিক ব্যাখ্যা প্রদর্শিত হবে।'
                        : 'Select an option to reveal the Quranic and Hadith reference along with a direct link to the full biography.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 animate-in fade-in duration-150">
                    <div
                      className={`text-xs font-black ${
                        selectedOption === currentQuestion.correctIndex
                          ? isDay
                            ? 'text-[#006747]'
                            : 'text-emerald-300'
                          : isDay
                          ? 'text-[#9A3412]'
                          : 'text-amber-300'
                      }`}
                    >
                      {selectedOption === currentQuestion.correctIndex
                        ? isBn
                          ? 'মাশাআল্লাহ! সঠিক উত্তর'
                          : 'MashaAllah! Correct'
                        : isBn
                        ? 'সঠিক তথ্য ও ব্যাখ্যা'
                        : 'Verified Explanation'}
                    </div>

                    <p
                      className={`text-xs leading-relaxed ${
                        isDay ? 'text-slate-700' : 'text-slate-200'
                      }`}
                    >
                      {isBn ? currentQuestion.explanationBn : currentQuestion.explanationEn}
                    </p>

                    <div
                      className={`text-[11px] font-bold pt-2 border-t ${
                        isDay
                          ? 'border-slate-100 text-slate-500'
                          : 'border-teal-900/50 text-emerald-300/75'
                      }`}
                    >
                      {currentQuestion.reference}
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenProphetDetail(currentQuestion.relatedProphetId)}
                        className={`flex-1 min-h-[38px] px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                          isDay
                            ? 'bg-[#F7F4EE] border-[#E5E0D5] text-[#006747] hover:border-[#006747]'
                            : 'bg-[#0b252c] border-teal-800 text-emerald-300 hover:border-emerald-400'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{isBn ? 'জীবনী পড়ুন' : 'Read Profile'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className={`min-h-[38px] px-3.5 rounded-lg text-xs font-extrabold flex items-center gap-1 cursor-pointer transition shrink-0 ${
                          isDay
                            ? 'bg-[#006747] text-white hover:bg-[#005238]'
                            : 'bg-emerald-600 text-white hover:bg-emerald-500'
                        }`}
                      >
                        <span>
                          {quizIndex < PROPHET_QUIZ_QUESTIONS.length - 1
                            ? isBn
                              ? 'পরবর্তী'
                              : 'Next'
                            : isBn
                            ? 'ফলাফল'
                            : 'Finish'}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
