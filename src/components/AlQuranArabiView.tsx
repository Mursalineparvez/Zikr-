import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  Gamepad2,
  GitBranch,
  Layers,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { playArabicVoice, soundHaptics, VoiceGender } from '../utils/audioHaptics';
import { stepBackOr, useBackLayer } from '../utils/backNavigation';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import {
  AL_QURAN_114_SURAHS,
  ARABI_SHIKKHA_GLOSSARY,
  ArabiGlossaryWord,
} from '../data/alQuranArabiSurahsAndVocab';
import {
  ARABI_14_PRONOUNS_LAB,
  ARABI_40_CLASSES_DATA,
  ARABI_BABS_DATA,
  ARABI_BOOK_META,
  ARABI_CLASS_CATEGORIES,
  ARABI_JINS_DATA,
  ARABI_MUSHTAQ_DATA,
  ArabiClassCategory,
  ArabiClassLesson,
  conjugate14Seegah,
  convertArabicNumber,
  FRACTION_NUMBERS_DATA,
  ORDINAL_NUMBERS_1_TO_10,
  VERB_BAHAS_OPTIONS,
  VERB_CONJUGATOR_ROOTS,
  VerbBahasId,
} from '../data/alQuranArabiGrammarData';

interface AlQuranArabiViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled: boolean;
  voiceGender: VoiceGender;
}

type ArabiSubTab = 'classes40' | 'numbers' | 'verblab' | 'babs' | 'glossary' | 'surahs114';
type LabMode = 'verbs' | 'pronouns';
type NumberViewMode = 'converter' | 'ordinal' | 'fraction';
type PronounMixerKey = 'detachedAr' | 'liAr' | 'biAr' | 'qalamAr' | 'kitabAr';

const COMPLETED_CLASSES_STORAGE_KEY = 'noor_arabi_shikkha_completed_classes';

const GLOSSARY_LETTERS = Array.from(new Set(ARABI_SHIKKHA_GLOSSARY.map((w) => w.letterGroup)));

export const AlQuranArabiView: React.FC<AlQuranArabiViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled,
  voiceGender,
}) => {
  const isDay = themeMode === 'day';

  const [subTab, setSubTab] = useState<ArabiSubTab>('classes40');
  const [activeAudioText, setActiveAudioText] = useState<string | null>(null);
  const [globalQuery, setGlobalQuery] = useState('');

  // Tab 1: 40 Classes & Easy Rules
  const [classCategoryFilter, setClassCategoryFilter] = useState<'all' | ArabiClassCategory>('all');
  const [selectedClassNum, setSelectedClassNum] = useState<number | null>(null);
  const [revealedExercises, setRevealedExercises] = useState<Record<string, boolean>>({});
  const [completedClasses, setCompletedClasses] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(COMPLETED_CLASSES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {}
    return [];
  });

  // Tab 2: Live Number Converter (1–1000)
  const [numberInput, setNumberInput] = useState<number>(21);
  const [numberGender, setNumberGender] = useState<'masc' | 'fem'>('masc');
  const [numberSubView, setNumberSubView] = useState<NumberViewMode>('converter');

  // Tab 3: Verb Conjugator (14 Seegah) & Pronoun Mixer Lab
  const [labMode, setLabMode] = useState<LabMode>('verbs');
  const [selectedRootId, setSelectedRootId] = useState<string>(VERB_CONJUGATOR_ROOTS[1].id);
  const [selectedBahas, setSelectedBahas] = useState<VerbBahasId>('maazi_maruf');
  const [pronounMixerKey, setPronounMixerKey] = useState<PronounMixerKey>('detachedAr');

  // Tab 4: Babs, Jins & Mushtaq
  const [babGroupFilter, setBabGroupFilter] = useState<'all' | 'mujarrad' | 'mazeed_hamza' | 'mazeed_no_hamza' | 'rubai'>('all');

  // Tab 5: Glossary Explorer & Flashcard
  const [selectedLetter, setSelectedLetter] = useState<string>('all');
  const [glossaryKindFilter, setGlossaryKindFilter] = useState<'all' | 'noun' | 'masdar'>('all');
  const [glossaryFlashcardMode, setGlossaryFlashcardMode] = useState<boolean>(false);
  const [glossaryCardIdx, setGlossaryCardIdx] = useState<number>(0);
  const [glossaryCardRevealed, setGlossaryCardRevealed] = useState<boolean>(false);

  // Tab 6: 114 Surahs Explorer & Quick Quiz
  const [surahQuizActive, setSurahQuizActive] = useState<boolean>(false);
  const [surahQuizIdx, setSurahQuizIdx] = useState<number>(0);
  const [surahQuizChoice, setSurahQuizChoice] = useState<number | null>(null);
  const [surahQuizScore, setSurahQuizScore] = useState({ correct: 0, total: 0 });

  // Share & Download modal
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');

  useBackLayer(selectedClassNum !== null, () => setSelectedClassNum(null), 'arabi-shikkha-class');

  const speakArabic = (text: string) => {
    if (!text) return;
    if (soundEnabled) soundHaptics.playTap();
    setActiveAudioText(text);
    playArabicVoice(text, voiceGender, () => {
      setActiveAudioText((prev) => (prev === text ? null : prev));
    });
  };

  const toggleClassComplete = (num: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setCompletedClasses((prev) => {
      const next = prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num];
      try {
        localStorage.setItem(COMPLETED_CLASSES_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const completionPct = Math.round((completedClasses.length / ARABI_40_CLASSES_DATA.length) * 100);

  // Filtered 40 Classes
  const filteredClasses = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return ARABI_40_CLASSES_DATA.filter((cls) => {
      if (classCategoryFilter !== 'all' && cls.category !== classCategoryFilter) return false;
      if (!q) return true;
      return (
        cls.titleBn.toLowerCase().includes(q) ||
        cls.titleAr.includes(q) ||
        cls.summaryBn.toLowerCase().includes(q) ||
        String(cls.classNum) === q ||
        cls.examples.some((ex) => ex.ar.includes(q) || ex.meaningBn.toLowerCase().includes(q))
      );
    });
  }, [classCategoryFilter, globalQuery]);

  const selectedClass = useMemo(
    () => ARABI_40_CLASSES_DATA.find((c) => c.classNum === selectedClassNum) || null,
    [selectedClassNum]
  );

  // Live Number Converter Output
  const convertedNumber = useMemo(
    () => convertArabicNumber(numberInput, numberGender),
    [numberInput, numberGender]
  );

  // Conjugated 14 Seegahs
  const selectedRoot = useMemo(
    () => VERB_CONJUGATOR_ROOTS.find((r) => r.id === selectedRootId) || VERB_CONJUGATOR_ROOTS[0],
    [selectedRootId]
  );
  const selectedBahasMeta = useMemo(
    () => VERB_BAHAS_OPTIONS.find((b) => b.id === selectedBahas) || VERB_BAHAS_OPTIONS[0],
    [selectedBahas]
  );
  const conjugated14Rows = useMemo(
    () => conjugate14Seegah(selectedRoot, selectedBahas),
    [selectedRoot, selectedBahas]
  );

  // Filtered Babs
  const filteredBabs = useMemo(
    () =>
      ARABI_BABS_DATA.filter((b) => (babGroupFilter === 'all' ? true : b.group === babGroupFilter)),
    [babGroupFilter]
  );

  // Filtered Glossary
  const filteredGlossary: ArabiGlossaryWord[] = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return ARABI_SHIKKHA_GLOSSARY.filter((w) => {
      if (selectedLetter !== 'all' && w.letterGroup !== selectedLetter) return false;
      if (glossaryKindFilter !== 'all' && w.kind !== glossaryKindFilter) return false;
      if (!q) return true;
      return (
        w.ar.includes(q) ||
        w.pronBn.toLowerCase().includes(q) ||
        w.meaningBn.toLowerCase().includes(q) ||
        w.ref.toLowerCase().includes(q)
      );
    });
  }, [selectedLetter, glossaryKindFilter, globalQuery]);

  // Filtered 114 Surahs
  const filteredSurahs = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return AL_QURAN_114_SURAHS;
    return AL_QURAN_114_SURAHS.filter(
      (s) =>
        String(s.num) === q ||
        s.ar.includes(q) ||
        s.pronBn.toLowerCase().includes(q) ||
        s.en.toLowerCase().includes(q) ||
        s.meaningBn.toLowerCase().includes(q)
    );
  }, [globalQuery]);

  // Deterministic Surah Meaning Quiz
  const currentSurahQuiz = useMemo(() => {
    const target = AL_QURAN_114_SURAHS[(surahQuizIdx * 17 + 3) % AL_QURAN_114_SURAHS.length];
    const distractors = [19, 43, 71].map(
      (offset) => AL_QURAN_114_SURAHS[(target.num + offset) % AL_QURAN_114_SURAHS.length]
    );
    const allOpts = [target, ...distractors];
    const rot = surahQuizIdx % 4;
    const rotated = [...allOpts.slice(rot), ...allOpts.slice(0, rot)];
    const correctIndex = rotated.findIndex((x) => x.num === target.num);
    return { target, options: rotated, correctIndex };
  }, [surahQuizIdx]);

  // Share builders
  const buildFullCourseShare = (): ShareableContent => {
    const classListText = ARABI_40_CLASSES_DATA.map(
      (c) => `ক্লাস ${c.classNum} (${c.pdfPageRef}): ${c.titleBn}\n  ${c.summaryBn}`
    ).join('\n\n');
    const surahListText = AL_QURAN_114_SURAHS.map(
      (s) => `${s.num}. ${s.ar} (${s.pronBn}) — ${s.meaningBn}`
    ).join('\n');
    return {
      id: 'al-quran-arabi-complete',
      badge: '৪০ ক্লাস · আরবী ভাষা ও ব্যাকরণ',
      title: ARABI_BOOK_META.titleBn,
      subtitle: `${ARABI_BOOK_META.authorBn} · ${ARABI_BOOK_META.totalPages} পৃষ্ঠা · ১৮২০ শব্দ ও ১১৪ সূরা`,
      body: ARABI_BOOK_META.summaryBn,
      highlights: ARABI_BOOK_META.highlightsBn,
      fullDocumentText: `${ARABI_BOOK_META.titleBn}\n${ARABI_BOOK_META.authorBn}\n\n৪০টি ক্লাস সূচি:\n\n${classListText}\n\n১১৪ সূরার নাম ও অর্থ:\n\n${surahListText}`,
      fileNamePrefix: 'Al-Quran-Arabi-Shikkha-40-Classes',
    };
  };

  const buildClassShare = (cls: ArabiClassLesson): ShareableContent => {
    const rulesText = cls.rulesBn.map((r, i) => `${i + 1}. ${r}`).join('\n');
    const exText = cls.examples.map((e) => `• ${e.ar} (${e.pronBn}) — ${e.meaningBn}`).join('\n');
    return {
      id: `arabi-class-${cls.classNum}`,
      badge: `ক্লাস ${cls.classNum} · ${cls.ruleNumberLabel} · ${cls.pdfPageRef}`,
      title: cls.titleBn,
      subtitle: cls.titleAr,
      body: cls.summaryBn,
      highlights: cls.rulesBn,
      fullDocumentText: `${cls.titleBn}\n${cls.titleAr}\n\n${cls.summaryBn}\n\nনিয়মাবলী:\n${rulesText}\n\nকুরআনিক উদাহরণ:\n${exText}`,
      fileNamePrefix: `Arabi-Shikkha-Class-${cls.classNum}`,
    };
  };

  // ============================================================================
  // CLASS DETAIL STUDIO VIEW
  // ============================================================================
  if (selectedClass) {
    const prevCls = selectedClass.classNum > 1 ? ARABI_40_CLASSES_DATA[selectedClass.classNum - 2] : null;
    const nextCls = selectedClass.classNum < 40 ? ARABI_40_CLASSES_DATA[selectedClass.classNum] : null;
    const isDone = completedClasses.includes(selectedClass.classNum);

    return (
      <div className="space-y-4 pb-6 animate-in fade-in duration-200">
        {/* Top Bar */}
        <div
          className={`flex items-center justify-between gap-2 pb-2.5 border-b ${
            isDay ? 'border-slate-200' : 'border-teal-900/50'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) soundHaptics.playTap();
              stepBackOr(() => setSelectedClassNum(null));
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer py-1 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>সকল ক্লাস (৪০)</span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleClassComplete(selectedClass.classNum)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 border transition cursor-pointer ${
                isDone
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                  : 'bg-[#081b22] text-slate-200 border-teal-800 hover:border-emerald-500'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isDone ? 'সম্পন্ন ✓' : 'সম্পন্ন করুন'}</span>
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('share');
                setShareModalContent(buildClassShare(selectedClass));
              }}
              onDownload={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('download');
                setShareModalContent(buildClassShare(selectedClass));
              }}
            />
          </div>
        </div>

        {/* Class Hero Card */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
            isDay
              ? 'bg-gradient-to-br from-indigo-50/70 via-white to-amber-50/40 border-indigo-200/80'
              : 'bg-gradient-to-br from-[#0b192c] via-[#061822] to-[#0b232a] border-indigo-800/60'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className={isDay ? 'text-indigo-800' : 'text-indigo-300'}>
              ক্লাস {selectedClass.classNum} · {selectedClass.ruleNumberLabel} · {selectedClass.pdfPageRef}
            </span>
            <span className={`tabular-nums ${isDay ? 'text-amber-800' : 'text-amber-300'}`}>
              আল-কুরআনের আলোকে আরবী শিক্ষা
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {selectedClass.titleBn}
          </h3>
          <p
            dir="rtl"
            className="text-base sm:text-lg font-arabic font-bold text-emerald-800 dark:text-emerald-300"
          >
            {selectedClass.titleAr}
          </p>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
            {selectedClass.summaryBn}
          </p>
        </div>

        {/* Core Rules */}
        <div
          className={`rounded-2xl border p-4 space-y-2.5 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
          }`}
        >
          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>ব্যাকরণের মূল সূত্রাবলী ({selectedClass.ruleNumberLabel})</span>
          </h4>
          <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedClass.rulesBn.map((rule, idx) => (
              <li
                key={idx}
                className={`p-2.5 rounded-xl border ${
                  isDay ? 'bg-slate-50/80 border-slate-200/80' : 'bg-[#0b1f26] border-teal-900/50'
                }`}
              >
                {rule}
              </li>
            ))}
          </ul>
        </div>

        {/* Reference Table if present */}
        {selectedClass.tableHeaders && selectedClass.tableRows && (
          <div
            className={`rounded-2xl border p-3.5 sm:p-4 overflow-x-auto ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className={`border-b ${isDay ? 'border-slate-200 text-slate-600' : 'border-teal-900/60 text-teal-300'}`}>
                  {selectedClass.tableHeaders.map((h, i) => (
                    <th key={i} className="py-2 px-2.5 font-extrabold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selectedClass.tableRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`border-b last:border-b-0 ${
                      isDay ? 'border-slate-100' : 'border-teal-950/60'
                    }`}
                  >
                    {row.map((cell, cIdx) => {
                      const hasArabic = /[\u0600-\u06FF]/.test(cell);
                      return (
                        <td key={cIdx} className="py-2 px-2.5 align-top">
                          {hasArabic ? (
                            <button
                              type="button"
                              onClick={() => speakArabic(cell)}
                              className="text-left font-arabic text-sm sm:text-base font-bold text-emerald-800 dark:text-emerald-300 hover:underline cursor-pointer"
                              title="শুনতে ট্যাপ করুন"
                            >
                              {cell}
                            </button>
                          ) : (
                            <span className="text-slate-700 dark:text-slate-200 font-medium">{cell}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Quranic Examples */}
        <div className="space-y-2.5">
          <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
            কুরআনিক উদাহরণ ও প্রয়োগ (শুনতে ট্যাপ করুন)
          </h4>
          <div className="grid grid-cols-1 gap-2.5">
            {selectedClass.examples.map((ex, i) => {
              const speaking = activeAudioText === ex.ar;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => speakArabic(ex.ar)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                    speaking
                      ? 'border-emerald-500 ring-1 ring-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : isDay
                      ? 'bg-white border-slate-200 hover:border-emerald-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p
                      dir="rtl"
                      className="text-lg sm:text-xl font-arabic font-bold text-slate-900 dark:text-white leading-loose flex-1 text-right"
                    >
                      {ex.ar}
                    </p>
                    <Volume2
                      className={`w-4 h-4 shrink-0 mt-1.5 ${
                        speaking ? 'text-emerald-500 animate-pulse' : 'text-slate-400'
                      }`}
                    />
                  </div>
                  <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 mt-1">
                    {ex.pronBn}
                  </div>
                  <div className="text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {ex.meaningBn}
                  </div>
                  {ex.ref && (
                    <div className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1">
                      সূত্র · {ex.ref}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Exercises (অনুশীলনী) */}
        {selectedClass.exercises.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-2.5 ${
              isDay ? 'bg-amber-50/60 border-amber-200/80' : 'bg-[#081b21] border-amber-500/30'
            }`}
          >
            <h4 className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>নিজে চেষ্টা করুন — অনুশীলনী (উত্তর দেখতে ট্যাপ করুন)</span>
            </h4>
            <div className="space-y-2">
              {selectedClass.exercises.map((item, idx) => {
                const exKey = `${selectedClass.classNum}-${idx}`;
                const shown = !!revealedExercises[exKey];
                return (
                  <div
                    key={exKey}
                    className={`rounded-xl border p-3 ${
                      isDay ? 'bg-white border-amber-200/70' : 'bg-[#061419] border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => speakArabic(item.promptAr)}
                        className="font-arabic text-base font-bold text-slate-900 dark:text-white text-left cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-300"
                      >
                        {item.promptAr}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setRevealedExercises((p) => ({ ...p, [exKey]: !p[exKey] }));
                        }}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1"
                      >
                        {shown ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        <span>{shown ? 'লুকান' : 'উত্তর দেখুন'}</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      ইঙ্গিত: {item.hintBn}
                    </p>
                    {shown && (
                      <div className="mt-2 pt-2 border-t border-slate-200 dark:border-teal-900/50 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        ✓ উত্তর: {item.answerBn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Prev / Next Class Footer */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={!prevCls}
            onClick={() => {
              if (!prevCls) return;
              if (soundEnabled) soundHaptics.playTap();
              setSelectedClassNum(prevCls.classNum);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 ${
              isDay
                ? 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400'
                : 'bg-[#081b22] border-teal-900/60 text-slate-200 hover:border-indigo-500'
            }`}
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>{prevCls ? `ক্লাস ${prevCls.classNum}` : 'শুরু'}</span>
          </button>

          <span className="text-xs font-bold tabular-nums text-slate-500 dark:text-slate-400">
            ক্লাস {selectedClass.classNum} / ৪০
          </span>

          <button
            type="button"
            disabled={!nextCls}
            onClick={() => {
              if (!nextCls) return;
              if (soundEnabled) soundHaptics.playTap();
              if (!isDone) toggleClassComplete(selectedClass.classNum);
              setSelectedClassNum(nextCls.classNum);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 ${
              nextCls
                ? 'bg-indigo-600 hover:bg-indigo-700 border-indigo-500 text-white'
                : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-400'
            }`}
          >
            <span>{nextCls ? `পরবর্তী: ক্লাস ${nextCls.classNum}` : 'সমাপ্ত'}</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        <ContentShareModal
          isOpen={shareModalContent !== null}
          content={shareModalContent}
          initialFocus={shareModalFocus}
          onClose={() => setShareModalContent(null)}
          selectedLanguage={selectedLanguage}
        />
      </div>
    );
  }

  // ============================================================================
  // MAIN ARABI SHIKKHA STUDIO
  // ============================================================================
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Illuminated Hero Banner */}
      <div
        className={`relative overflow-hidden rounded-2xl border p-3.5 sm:p-4 space-y-3 ${
          isDay
            ? 'bg-gradient-to-br from-indigo-50/90 via-white to-amber-50/70 border-indigo-200/80'
            : 'bg-gradient-to-br from-[#071525] via-[#051821] to-[#0a232b] border-indigo-900/70'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
              {ARABI_BOOK_META.authorBn} · {ARABI_BOOK_META.totalPages} পৃষ্ঠা · ৪০ সহজ নিয়ম
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
              {ARABI_BOOK_META.titleBn}
            </h3>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
              {ARABI_BOOK_META.summaryBn}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <div
              className={`px-3 py-1.5 rounded-xl border text-right tabular-nums ${
                isDay ? 'bg-white border-indigo-200' : 'bg-[#081b24] border-indigo-800/70'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">ক্লাস অগ্রগতি</div>
              <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                {completedClasses.length}/৪০ ({completionPct}%)
              </div>
            </div>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('share');
                setShareModalContent(buildFullCourseShare());
              }}
              onDownload={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('download');
                setShareModalContent(buildFullCourseShare());
              }}
            />
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <input
            type="text"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            placeholder="৪০টি ক্লাস, নিয়ম, শব্দকোষ বা ১১৪ সূরার নাম খুঁজুন..."
            className={`w-full pl-9 pr-8 py-2 rounded-xl border text-xs font-medium focus:outline-none ${
              isDay
                ? 'bg-white border-slate-300 text-slate-900 focus:border-indigo-500'
                : 'bg-[#041218] border-teal-900 text-white focus:border-indigo-400'
            }`}
          />
          {globalQuery && (
            <button
              type="button"
              onClick={() => setGlobalQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 6 Single-Line Interactive Studio Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(
          [
            { id: 'classes40', icon: BookOpen, label: '৪০ ক্লাস (সহজ নিয়ম)' },
            { id: 'numbers', icon: Calculator, label: 'সংখ্যা কনভার্টার' },
            { id: 'verblab', icon: Flame, label: 'ক্রিয়া ও সর্বনাম ল্যাব' },
            { id: 'babs', icon: GitBranch, label: 'বাব, জিনস ও মুশতাক' },
            { id: 'glossary', icon: Layers, label: 'শব্দকোষ (১৮২০)' },
            { id: 'surahs114', icon: Award, label: '১১৪ সূরার নাম ও অর্থ' },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setSubTab(tab.id);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer border ${
                active
                  ? 'bg-indigo-700 text-white border-indigo-600 shadow-xs'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200 hover:border-indigo-400'
                  : 'bg-[#081b22] text-slate-300 border-teal-900/60 hover:border-indigo-500'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ====================================================================== */}
      {/* TAB 1: ALL 40 CLASSES & EASY RULES (সহজ নিয়ম ১–৪০)                       */}
      {/* ====================================================================== */}
      {subTab === 'classes40' && (
        <div className="space-y-3">
          {/* Category Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {ARABI_CLASS_CATEGORIES.map((cat) => {
              const active = classCategoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setClassCategoryFilter(cat.id);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                    active
                      ? 'bg-emerald-700 text-white border-emerald-600'
                      : isDay
                      ? 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                      : 'bg-[#081b22] text-slate-300 border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  {cat.labelBn} · {cat.rangeBn}
                </button>
              );
            })}
          </div>

          {/* 40-Class Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredClasses.map((cls) => {
              const isDone = completedClasses.includes(cls.classNum);
              return (
                <button
                  key={cls.classNum}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedClassNum(cls.classNum);
                  }}
                  className={`text-left rounded-2xl border p-3.5 transition cursor-pointer flex flex-col justify-between gap-2 ${
                    isDone
                      ? isDay
                        ? 'bg-emerald-50/50 border-emerald-300 hover:border-emerald-500'
                        : 'bg-emerald-950/20 border-emerald-700/60 hover:border-emerald-500'
                      : isDay
                      ? 'bg-white border-slate-200 hover:border-indigo-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-indigo-500'
                  }`}
                >
                  <div className="space-y-1.5 w-full">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold tabular-nums">
                      <span className={isDay ? 'text-indigo-700' : 'text-indigo-300'}>
                        ক্লাস {cls.classNum} · {cls.ruleNumberLabel}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        {cls.pdfPageRef}
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                      </span>
                    </div>

                    <div className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                      {cls.titleBn}
                    </div>
                    <div
                      dir="rtl"
                      className="text-xs font-arabic font-bold text-emerald-800 dark:text-emerald-300 truncate text-right"
                    >
                      {cls.titleAr}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {cls.summaryBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 dark:border-teal-900/40 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                    <span>{cls.rulesBn.length} নিয়ম · {cls.examples.length} উদাহরণ</span>
                    <span className="inline-flex items-center gap-0.5">
                      পড়ুন <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ====================================================================== */}
      {/* TAB 2: LIVE ARABIC NUMBER CONVERTER (১–১০০০), ORDINAL & FRACTIONS      */}
      {/* ====================================================================== */}
      {subTab === 'numbers' && (
        <div className="space-y-3.5">
          {/* Sub-mode switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {(
              [
                { id: 'converter', label: 'লাইভ কনভার্টার (১–১০০০)' },
                { id: 'ordinal', label: 'ক্রমবাচক (১ম–১০ম)' },
                { id: 'fraction', label: 'ভগ্নাংশ (১/২–১/১০)' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setNumberSubView(m.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer transition ${
                  numberSubView === m.id
                    ? 'bg-amber-700 text-white border-amber-600'
                    : isDay
                    ? 'bg-white text-slate-700 border-slate-200'
                    : 'bg-[#081b22] text-slate-300 border-teal-900/60'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {numberSubView === 'converter' && (
            <div
              className={`rounded-2xl border p-4 space-y-4 ${
                isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    ইন্টারঅ্যাক্টিভ আরবী সংখ্যা ও মা‘দূদ কনভার্টার (ক্লাস ১৬ ও ১৭)
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    সংখ্যা ও গণনাকৃত বস্তুর লিঙ্গ নির্বাচন করে তাৎক্ষণিক আরবী রূপ ও ব্যাকরণ দেখুন
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {(['masc', 'fem'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setNumberGender(g);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                        numberGender === g
                          ? 'bg-emerald-700 text-white border-emerald-600'
                          : isDay
                          ? 'bg-slate-50 text-slate-700 border-slate-200'
                          : 'bg-[#0b1f26] text-slate-300 border-teal-900/50'
                      }`}
                    >
                      {g === 'masc' ? 'পুংলিঙ্গ (كِتَاب)' : 'স্ত্রীলিঙ্গ (سَاعَة)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider + Input + Quick Presets */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={1000}
                    value={numberInput}
                    onChange={(e) => setNumberInput(Number(e.target.value))}
                    className="flex-1 accent-indigo-600 cursor-pointer"
                  />
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    value={numberInput}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) setNumberInput(Math.max(1, Math.min(1000, val)));
                    }}
                    className={`w-20 px-2.5 py-1.5 rounded-xl border text-center text-sm font-extrabold tabular-nums ${
                      isDay
                        ? 'bg-slate-50 border-slate-300 text-slate-900'
                        : 'bg-[#041217] border-teal-800 text-white'
                    }`}
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {[1, 2, 3, 7, 10, 11, 12, 19, 20, 21, 45, 99, 100, 313, 700, 1000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setNumberInput(preset);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold tabular-nums whitespace-nowrap shrink-0 border cursor-pointer ${
                        numberInput === preset
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : isDay
                          ? 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-400'
                          : 'bg-[#0b1f26] text-slate-300 border-teal-900/50 hover:border-indigo-400'
                      }`}
                    >
                      {preset.toLocaleString('bn-BD')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Result Showcase */}
              <div
                className={`rounded-2xl border p-4 space-y-2 text-center ${
                  isDay
                    ? 'bg-gradient-to-br from-indigo-50/70 to-emerald-50/50 border-indigo-200'
                    : 'bg-gradient-to-br from-[#0a1d2a] to-[#061c22] border-indigo-800/60'
                }`}
              >
                <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                  সংখ্যা: {numberInput.toLocaleString('bn-BD')} ({numberGender === 'masc' ? 'পুংলিঙ্গ মা‘দূদ' : 'স্ত্রীলিঙ্গ মা‘দূদ'})
                </div>
                <button
                  type="button"
                  onClick={() => speakArabic(convertedNumber.ar)}
                  className="inline-flex items-center justify-center gap-2 text-2xl sm:text-3xl font-arabic font-bold text-slate-900 dark:text-white cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-300"
                >
                  <span>{convertedNumber.ar}</span>
                  <Volume2 className="w-5 h-5 text-emerald-500 shrink-0" />
                </button>
                <div className="text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-300">
                  উচ্চারণ: {convertedNumber.pronBn}
                </div>

                <div
                  className={`mt-2 p-2.5 rounded-xl border text-xs ${
                    isDay ? 'bg-white border-slate-200' : 'bg-[#05141a] border-teal-900/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => speakArabic(convertedNumber.samplePhraseAr)}
                    className="font-arabic text-base sm:text-lg font-bold text-emerald-800 dark:text-emerald-300 cursor-pointer hover:underline"
                  >
                    {convertedNumber.samplePhraseAr}
                  </button>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                    ব্যাকরণ নিয়ম: {convertedNumber.madoodRuleBn}
                  </div>
                </div>
              </div>
            </div>
          )}

          {numberSubView === 'ordinal' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ORDINAL_NUMBERS_1_TO_10.map((ord) => (
                <button
                  key={ord.num}
                  type="button"
                  onClick={() => speakArabic(`${ord.mascAr}، ${ord.femAr}`)}
                  className={`p-3.5 rounded-2xl border text-left flex items-center justify-between gap-2 cursor-pointer transition ${
                    isDay
                      ? 'bg-white border-slate-200 hover:border-indigo-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-indigo-500'
                  }`}
                >
                  <div>
                    <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                      {ord.meaningBn}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                      {ord.pronBn}
                    </div>
                  </div>
                  <div className="text-right font-arabic font-bold">
                    <div className="text-base text-slate-900 dark:text-white">{ord.mascAr}</div>
                    <div className="text-xs text-emerald-700 dark:text-emerald-300">{ord.femAr}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {numberSubView === 'fraction' && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {FRACTION_NUMBERS_DATA.map((fr) => (
                <button
                  key={fr.fraction}
                  type="button"
                  onClick={() => speakArabic(fr.ar)}
                  className={`p-3 rounded-2xl border text-center cursor-pointer transition ${
                    isDay
                      ? 'bg-white border-slate-200 hover:border-emerald-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300 tabular-nums">
                    {fr.fraction}
                  </div>
                  <div className="text-lg font-arabic font-bold text-slate-900 dark:text-white mt-1">
                    {fr.ar}
                  </div>
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {fr.pronBn}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {fr.meaningBn}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ====================================================================== */}
      {/* TAB 3: 14-SEEGAH VERB CONJUGATOR & 14-PRONOUN MIXER LAB                */}
      {/* ====================================================================== */}
      {subTab === 'verblab' && (
        <div className="space-y-3.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setLabMode('verbs');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border cursor-pointer transition ${
                labMode === 'verbs'
                  ? 'bg-emerald-700 text-white border-emerald-600'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200'
                  : 'bg-[#081b22] text-slate-300 border-teal-900/60'
              }`}
            >
              ⚡ ১৪ ছীগাহ ক্রিয়া রূপান্তর
            </button>
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setLabMode('pronouns');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border cursor-pointer transition ${
                labMode === 'pronouns'
                  ? 'bg-emerald-700 text-white border-emerald-600'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200'
                  : 'bg-[#081b22] text-slate-300 border-teal-900/60'
              }`}
            >
              🧩 ১৪ সর্বনাম ও ইযাফত মিক্সার
            </button>
          </div>

          {labMode === 'verbs' ? (
            <div className="space-y-3">
              {/* Root Selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {VERB_CONJUGATOR_ROOTS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setSelectedRootId(r.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                      selectedRootId === r.id
                        ? 'bg-indigo-700 text-white border-indigo-600'
                        : isDay
                        ? 'bg-white text-slate-700 border-slate-200'
                        : 'bg-[#081b22] text-slate-300 border-teal-900/60'
                    }`}
                  >
                    <span className="font-arabic text-sm mr-1.5">{r.lettersAr}</span>
                    <span>({r.meaningBaseBn})</span>
                  </button>
                ))}
              </div>

              {/* Bahas Selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {VERB_BAHAS_OPTIONS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setSelectedBahas(b.id);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                      selectedBahas === b.id
                        ? 'bg-amber-700 text-white border-amber-600'
                        : isDay
                        ? 'bg-white text-slate-700 border-slate-200'
                        : 'bg-[#081b22] text-slate-300 border-teal-900/60'
                    }`}
                  >
                    {b.labelBn}
                  </button>
                ))}
              </div>

              {/* Summary Strip */}
              <div
                className={`rounded-xl border px-3.5 py-2 text-xs flex flex-wrap items-center justify-between gap-2 ${
                  isDay ? 'bg-indigo-50/70 border-indigo-200 text-indigo-950' : 'bg-[#081b24] border-indigo-900/60 text-indigo-200'
                }`}
              >
                <span className="font-bold">
                  মূল অক্ষর: <span className="font-arabic text-sm">{selectedRoot.lettersAr}</span> · বাব: {selectedRoot.babBn}
                </span>
                <span className="text-[11px] font-semibold">
                  বাহছ সূত্র: {selectedBahasMeta.formulaBn}
                </span>
              </div>

              {/* 14 Seegah Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {conjugated14Rows.map((row) => {
                  const speaking = activeAudioText === row.ar;
                  return (
                    <button
                      key={row.idx}
                      type="button"
                      onClick={() => speakArabic(row.ar)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between gap-3 cursor-pointer transition ${
                        speaking
                          ? 'border-emerald-500 ring-1 ring-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : isDay
                          ? 'bg-white border-slate-200 hover:border-emerald-400'
                          : 'bg-[#071920] border-teal-900/60 hover:border-emerald-500'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                          {row.idx}. {row.seegah}
                        </div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5 truncate">
                          {row.meaningBn}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-base sm:text-lg font-arabic font-bold text-emerald-800 dark:text-emerald-300">
                          {row.ar}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* 14 Pronoun & Idafat Mixer */
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {(
                  [
                    { key: 'detachedAr', label: 'পৃথক (هُوَ – نَحْنُ)' },
                    { key: 'liAr', label: 'لِـ যুক্ত (জন্য: لَهُ)' },
                    { key: 'biAr', label: 'بِـ যুক্ত (দ্বারা: بِهِ)' },
                    { key: 'qalamAr', label: 'قَلَم যুক্ত (কলম)' },
                    { key: 'kitabAr', label: 'كِتَاب যুক্ত (বই)' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setPronounMixerKey(m.key);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                      pronounMixerKey === m.key
                        ? 'bg-amber-700 text-white border-amber-600'
                        : isDay
                        ? 'bg-white text-slate-700 border-slate-200'
                        : 'bg-[#081b22] text-slate-300 border-teal-900/60'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ARABI_14_PRONOUNS_LAB.map((p) => {
                  const displayAr = p[pronounMixerKey];
                  const speaking = activeAudioText === displayAr;
                  return (
                    <button
                      key={p.idx}
                      type="button"
                      onClick={() => speakArabic(displayAr)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer transition ${
                        speaking
                          ? 'border-emerald-500 ring-1 ring-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30'
                          : isDay
                          ? 'bg-white border-slate-200 hover:border-emerald-400'
                          : 'bg-[#071920] border-teal-900/60 hover:border-emerald-500'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                          {p.idx}. {p.seegahBn}
                        </div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                          {p.personBn} · যুক্ত চিহ্ন: <span className="font-arabic">{p.attachedSuffix}</span>
                        </div>
                      </div>
                      <span className="text-lg font-arabic font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                        {displayAr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================== */}
      {/* TAB 4: BABS, JINS & MUSHTAQ REFERENCE                                  */}
      {/* ====================================================================== */}
      {subTab === 'babs' && (
        <div className="space-y-4">
          {/* Group Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {(
              [
                { id: 'all', label: 'সকল বাব (১৫)' },
                { id: 'mujarrad', label: 'ছুলাছী মুজাররাদ (৬)' },
                { id: 'mazeed_hamza', label: 'হামযাহসহ মাযীদ (৩)' },
                { id: 'mazeed_no_hamza', label: 'হামযাহ বিহীন মাযীদ (৫)' },
                { id: 'rubai', label: 'রুবায়ী (৪ বর্ণ)' },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setBabGroupFilter(g.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                  babGroupFilter === g.id
                    ? 'bg-emerald-700 text-white border-emerald-600'
                    : isDay
                    ? 'bg-white text-slate-700 border-slate-200'
                    : 'bg-[#081b22] text-slate-300 border-teal-900/60'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredBabs.map((bab) => (
              <button
                key={bab.id}
                type="button"
                onClick={() => speakArabic(bab.exampleAr)}
                className={`p-3.5 rounded-2xl border text-left space-y-1.5 cursor-pointer transition ${
                  isDay
                    ? 'bg-white border-slate-200 hover:border-indigo-400'
                    : 'bg-[#071920] border-teal-900/60 hover:border-indigo-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                    {bab.babNameBn}
                  </span>
                  <span className="font-arabic text-xs font-bold text-amber-700 dark:text-amber-300">
                    {bab.masdarAr}
                  </span>
                </div>
                <div className="font-arabic text-base font-bold text-slate-900 dark:text-white">
                  {bab.patternAr}
                </div>
                <div className="font-arabic text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  {bab.exampleAr}
                </div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{bab.meaningBn}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{bab.specialtyBn}</div>
              </button>
            ))}
          </div>

          {/* 4 Jins Section */}
          <div className="space-y-2 pt-1">
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
              বর্ণের বিচারে আরবী শব্দের ৪ শ্রেণি (জিনস — ক্লাস ১৮)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ARABI_JINS_DATA.map((j) => (
                <div
                  key={j.nameBn}
                  className={`p-3.5 rounded-2xl border space-y-1.5 ${
                    isDay ? 'bg-amber-50/40 border-amber-200/80' : 'bg-[#081b21] border-amber-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amber-900 dark:text-amber-300">{j.nameBn}</span>
                    <span className="font-arabic text-base font-bold text-slate-900 dark:text-white">{j.nameAr}</span>
                  </div>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">{j.descBn}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {j.examples.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => speakArabic(ex)}
                        className={`px-2 py-0.5 rounded-lg border font-arabic text-sm font-bold cursor-pointer ${
                          isDay
                            ? 'bg-white border-amber-200 text-emerald-800'
                            : 'bg-[#051419] border-teal-900 text-emerald-300'
                        }`}
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Mushtaq Forms */}
          <div className="space-y-2 pt-1">
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
              ৫টি প্রধান ইসমে মুশতাক (ক্লাস ৩৫ ও ৩৬)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ARABI_MUSHTAQ_DATA.map((m) => (
                <button
                  key={m.titleBn}
                  type="button"
                  onClick={() => speakArabic(m.titleAr)}
                  className={`p-3.5 rounded-2xl border text-left space-y-1 cursor-pointer ${
                    isDay
                      ? 'bg-white border-slate-200 hover:border-emerald-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">{m.titleBn}</span>
                    <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">{m.countBn}</span>
                  </div>
                  <div className="font-arabic text-base font-bold text-slate-900 dark:text-white">{m.patternAr}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">{m.meaningBn}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================== */}
      {/* TAB 5: GLOSSARY VOCABULARY (১৮২০ শব্দ ভান্ডার)                        */}
      {/* ====================================================================== */}
      {subTab === 'glossary' && (
        <div className="space-y-3">
          {/* Alphabet Letter Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setSelectedLetter('all');
                setGlossaryCardIdx(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                selectedLetter === 'all'
                  ? 'bg-indigo-700 text-white border-indigo-600'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200'
                  : 'bg-[#081b22] text-slate-300 border-teal-900/60'
              }`}
            >
              সব হরফ ({ARABI_SHIKKHA_GLOSSARY.length})
            </button>
            {GLOSSARY_LETTERS.map((lt) => (
              <button
                key={lt}
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setSelectedLetter(lt);
                  setGlossaryCardIdx(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-sm font-arabic font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                  selectedLetter === lt
                    ? 'bg-indigo-700 text-white border-indigo-600'
                    : isDay
                    ? 'bg-white text-slate-800 border-slate-200'
                    : 'bg-[#081b22] text-slate-200 border-teal-900/60'
                }`}
              >
                {lt}
              </button>
            ))}
          </div>

          {/* Filter & Flashcard Switch */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'সকল' },
                  { id: 'noun', label: 'বিশেষ্য (ইসম)' },
                  { id: 'masdar', label: 'ক্রিয়ামূল (মাসদার)' },
                ] as const
              ).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setGlossaryKindFilter(k.id);
                    setGlossaryCardIdx(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                    glossaryKindFilter === k.id
                      ? 'bg-emerald-700 text-white border-emerald-600'
                      : isDay
                      ? 'bg-white text-slate-700 border-slate-200'
                      : 'bg-[#081b22] text-slate-300 border-teal-900/60'
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setGlossaryFlashcardMode((v) => !v);
                setGlossaryCardRevealed(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                glossaryFlashcardMode
                  ? 'bg-amber-700 text-white border-amber-600'
                  : isDay
                  ? 'bg-white text-amber-800 border-amber-300'
                  : 'bg-[#081b22] text-amber-300 border-amber-600/50'
              }`}
            >
              {glossaryFlashcardMode ? 'তালিকা ভিউ' : 'ফ্ল্যাশকার্ড অনুশীলন'}
            </button>
          </div>

          {glossaryFlashcardMode && filteredGlossary.length > 0 ? (
            (() => {
              const card = filteredGlossary[glossaryCardIdx % filteredGlossary.length];
              return (
                <div
                  className={`rounded-2xl border p-5 text-center space-y-3 ${
                    isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
                  }`}
                >
                  <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    শব্দ {(glossaryCardIdx % filteredGlossary.length) + 1} / {filteredGlossary.length} · হরফ {card.letterGroup} · ক্লাস {card.classNum}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakArabic(card.ar)}
                    className="inline-flex items-center justify-center gap-2 text-3xl sm:text-4xl font-arabic font-bold text-slate-900 dark:text-white cursor-pointer"
                  >
                    <span>{card.ar}</span>
                    <Volume2 className="w-5 h-5 text-emerald-500" />
                  </button>
                  <div className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {card.pronBn}
                  </div>

                  {glossaryCardRevealed ? (
                    <div className="pt-2 space-y-1">
                      <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                        {card.meaningBn}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {card.kind === 'masdar' ? 'মাসদার (ক্রিয়ামূল)' : 'বিশেষ্য'} · কুরআন সূত্র: {card.ref}
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setGlossaryCardRevealed(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                    >
                      অর্থ দেখুন
                    </button>
                  )}

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setGlossaryCardRevealed(false);
                        setGlossaryCardIdx((i) => (i - 1 + filteredGlossary.length) % filteredGlossary.length);
                      }}
                      className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                        isDay ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-[#0b1f26] border-teal-900 text-slate-200'
                      }`}
                    >
                      পূর্ববর্তী
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setGlossaryCardRevealed(false);
                        setGlossaryCardIdx((i) => (i + 1) % filteredGlossary.length);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      পরবর্তী শব্দ
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {filteredGlossary.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => speakArabic(w.ar)}
                  className={`p-3 rounded-xl border text-left flex items-start justify-between gap-2 cursor-pointer transition ${
                    activeAudioText === w.ar
                      ? 'border-emerald-500 ring-1 ring-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : isDay
                      ? 'bg-white border-slate-200 hover:border-emerald-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                      {w.kind === 'masdar' ? 'মাসদার' : 'বিশেষ্য'} · ক্লাস {w.classNum} · {w.ref}
                    </div>
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {w.meaningBn}
                    </div>
                    <div className="text-[11px] text-amber-800 dark:text-amber-300">{w.pronBn}</div>
                  </div>
                  <span className="text-lg font-arabic font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                    {w.ar}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ====================================================================== */}
      {/* TAB 6: COMPLETE 114 SURAHS NAMES & MEANINGS + QUIZ                     */}
      {/* ====================================================================== */}
      {subTab === 'surahs114' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
              মোট {filteredSurahs.length}টি সূরা (পৃ. ৭–১০) · শুনতে ট্যাপ করুন
            </div>
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setSurahQuizActive((v) => !v);
                setSurahQuizChoice(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer flex items-center gap-1.5 ${
                surahQuizActive
                  ? 'bg-amber-700 text-white border-amber-600'
                  : isDay
                  ? 'bg-white text-indigo-700 border-indigo-300'
                  : 'bg-[#081b22] text-indigo-300 border-indigo-700/60'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>{surahQuizActive ? 'তালিকায় ফিরুন' : 'সূরা অর্থ কুইজ খেলুন'}</span>
            </button>
          </div>

          {surahQuizActive ? (
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                <span className="text-indigo-700 dark:text-indigo-300">
                  সূরা নাম ও অর্থ কুইজ · প্রশ্ন #{surahQuizIdx + 1}
                </span>
                <span className="text-emerald-700 dark:text-emerald-300">
                  সঠিক: {surahQuizScore.correct}/{surahQuizScore.total}
                </span>
              </div>

              <div className="text-center py-2 space-y-1">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  কোন সূরার নামের অর্থ নিচেরটি?
                </div>
                <div className="text-base sm:text-lg font-extrabold text-amber-800 dark:text-amber-300">
                  “{currentSurahQuiz.target.meaningBn}”
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentSurahQuiz.options.map((opt, idx) => {
                  const picked = surahQuizChoice === idx;
                  const right = idx === currentSurahQuiz.correctIndex;
                  return (
                    <button
                      key={opt.num}
                      type="button"
                      disabled={surahQuizChoice !== null}
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSurahQuizChoice(idx);
                        setSurahQuizScore((s) => ({
                          correct: s.correct + (right ? 1 : 0),
                          total: s.total + 1,
                        }));
                        speakArabic(opt.ar);
                      }}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer transition ${
                        surahQuizChoice !== null
                          ? right
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : picked
                            ? 'bg-rose-600 text-white border-rose-500'
                            : isDay
                            ? 'bg-slate-50 border-slate-200 text-slate-400'
                            : 'bg-[#0b1f26] border-teal-900/40 text-slate-500'
                          : isDay
                          ? 'bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800'
                          : 'bg-[#0b1f26] border-teal-900/50 hover:border-indigo-500 text-slate-200'
                      }`}
                    >
                      <span className="text-xs font-extrabold tabular-nums">
                        {opt.num}. {opt.pronBn}
                      </span>
                      <span className="font-arabic text-base font-bold">{opt.ar}</span>
                    </button>
                  );
                })}
              </div>

              {surahQuizChoice !== null && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setSurahQuizIdx((i) => i + 1);
                      setSurahQuizChoice(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                  >
                    পরবর্তী প্রশ্ন →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {filteredSurahs.map((s) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => speakArabic(s.ar)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2.5 cursor-pointer transition ${
                    activeAudioText === s.ar
                      ? 'border-emerald-500 ring-1 ring-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : isDay
                      ? 'bg-white border-slate-200 hover:border-indigo-400'
                      : 'bg-[#071920] border-teal-900/60 hover:border-indigo-500'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                      সূরা {s.num} · {s.pronBn}
                    </div>
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white mt-0.5 truncate">
                      {s.meaningBn}
                    </div>
                    <div className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate">
                      {s.en} · {s.meaningEn}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="font-arabic text-base sm:text-lg font-bold text-emerald-800 dark:text-emerald-300">
                      {s.ar}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <ContentShareModal
        isOpen={shareModalContent !== null}
        content={shareModalContent}
        initialFocus={shareModalFocus}
        onClose={() => setShareModalContent(null)}
        selectedLanguage={selectedLanguage}
      />
    </div>
  );
};
