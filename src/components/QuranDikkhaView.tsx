import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Hand,
  HelpCircle,
  Layers,
  PenTool,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  getPreferredVoiceGender,
  playArabicVoice,
  setPreferredVoiceGender,
  soundHaptics,
  stopAllVoicePlayback,
  VoiceGender,
} from '../utils/audioHaptics';
import { replaceAppRouteUrl, stepBackOr, useBackLayer } from '../utils/backNavigation';
import { buildQuranPath, getCurrentAppRoute } from '../utils/appRouter';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { OrthoQuranView } from './OrthoQuranView';
import { AlQuranArabiView } from './AlQuranArabiView';
import { TajweedArabicText } from './TajweedArabicText';
import {
  ALL_DIKKHA_LESSONS,
  BOOK_METADATA,
  CORE_128_WORDS_40_PERCENT,
  CORE_SIFAT_4_TPI,
  DIKKHA_PARTS_META,
  DikkhaLesson,
  DikkhaPartId,
  HAND_FINGER_MAKHRAJ,
  HARAKAT_POEM_LINES,
  LETTER_STROKE_FORMULAS,
  MAKHRAJ_AND_SIFAT_CHART,
  MAKHRAJ_TEST_WORDS,
  PDF_COURSE_OVERVIEW,
  QURAN_STOP_SIGNS,
  SURAH_PRACTICE_UNITS,
  SurahWordAnalysis,
  WRITING_STROKES_12,
} from '../data/quranDikkhaData';

interface QuranDikkhaViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled: boolean;
  voiceGender?: VoiceGender;
  onUpdateVoiceGender?: (gender: VoiceGender) => void;
}

type DikkhaCourseTrack = 'tajweed' | 'ortho' | 'arabi';
type DikkhaModeTab = 'lessons' | 'tpi' | 'strokes' | 'surahs' | 'core';

const STORAGE_COMPLETED_KEY = 'noor_quran_dikkha_completed_lessons';
const STORAGE_TRACK_KEY = 'noor_quran_dikkha_active_track';

const RULE_CATEGORY_STYLE: Record<
  SurahWordAnalysis['ruleCategory'],
  { labelBn: string; borderDay: string; borderNight: string; dotColor: string; textDay: string; textNight: string }
> = {
  heavy: {
    labelBn: 'মোটা (তাফখীম)',
    borderDay: 'border-amber-300 bg-amber-50/70 hover:bg-amber-100/80',
    borderNight: 'border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/40',
    dotColor: 'bg-amber-500',
    textDay: 'text-amber-900',
    textNight: 'text-amber-200',
  },
  madd: {
    labelBn: 'মাদ্দ (টান)',
    borderDay: 'border-[#4F81BD]/40 bg-blue-50/75 hover:bg-blue-100/70',
    borderNight: 'border-[#60A5FA]/40 bg-blue-950/35 hover:bg-blue-900/40',
    dotColor: 'bg-[#4F81BD]',
    textDay: 'text-[#1D4E89]',
    textNight: 'text-[#60A5FA]',
  },
  ghunnah: {
    labelBn: 'গুন্নাহ (নাক)',
    borderDay: 'border-[#EA6A0A]/40 bg-orange-50/80 hover:bg-orange-100/80',
    borderNight: 'border-[#FFA14A]/40 bg-orange-950/35 hover:bg-orange-900/40',
    dotColor: 'bg-[#EA6A0A]',
    textDay: 'text-[#C2410C]',
    textNight: 'text-[#FFA14A]',
  },
  ikhfa: {
    labelBn: 'ইখফা (গোপন)',
    borderDay: 'border-[#9C27B0]/35 bg-purple-50/75 hover:bg-purple-100/75',
    borderNight: 'border-[#CE8CFF]/40 bg-purple-950/35 hover:bg-purple-900/40',
    dotColor: 'bg-[#9C27B0]',
    textDay: 'text-[#7E22CE]',
    textNight: 'text-[#CE8CFF]',
  },
  idgham: {
    labelBn: 'ইদগাম (মিলন)',
    borderDay: 'border-[#0D9A82]/40 bg-teal-50/75 hover:bg-teal-100/75',
    borderNight: 'border-[#2EE6CF]/40 bg-teal-950/35 hover:bg-teal-900/40',
    dotColor: 'bg-[#0D9A82]',
    textDay: 'text-[#0F766E]',
    textNight: 'text-[#2EE6CF]',
  },
  qalqalah: {
    labelBn: 'কলকলা (ধাক্কা)',
    borderDay: 'border-[#DC2626]/35 bg-red-50/75 hover:bg-red-100/75',
    borderNight: 'border-[#FF6B6B]/40 bg-red-950/35 hover:bg-red-900/40',
    dotColor: 'bg-[#DC2626]',
    textDay: 'text-[#B91C1C]',
    textNight: 'text-[#FF6B6B]',
  },
  izhar: {
    labelBn: 'ইযহার (স্পষ্ট)',
    borderDay: 'border-stone-300 bg-stone-50/90 hover:bg-stone-100',
    borderNight: 'border-stone-500/40 bg-stone-900/50 hover:bg-stone-800/50',
    dotColor: 'bg-stone-500',
    textDay: 'text-stone-800',
    textNight: 'text-stone-200',
  },
  waqf: {
    labelBn: 'ওয়াকফ (৩SS)',
    borderDay: 'border-amber-400/50 bg-amber-50/80 hover:bg-amber-100/80',
    borderNight: 'border-amber-500/40 bg-amber-950/35 hover:bg-amber-900/40',
    dotColor: 'bg-amber-500',
    textDay: 'text-amber-900',
    textNight: 'text-amber-300',
  },
  normal: {
    labelBn: 'স্বাভাবিক',
    borderDay: 'border-slate-200 bg-slate-50/80 hover:bg-slate-100',
    borderNight: 'border-teal-900/50 bg-[#0b1f26] hover:bg-[#112c36]',
    dotColor: 'bg-slate-400',
    textDay: 'text-slate-800',
    textNight: 'text-slate-200',
  },
};

export const QuranDikkhaView: React.FC<QuranDikkhaViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled,
  voiceGender: propVoiceGender,
  onUpdateVoiceGender,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const initialRoute = useMemo(() => getCurrentAppRoute(), []);

  const [courseTrack, setCourseTrack] = useState<DikkhaCourseTrack>(() => {
    if (initialRoute.module === 'quran' && initialRoute.dikkhaTrack) {
      return initialRoute.dikkhaTrack;
    }
    try {
      const saved = localStorage.getItem(STORAGE_TRACK_KEY);
      if (saved === 'tajweed' || saved === 'ortho' || saved === 'arabi') return saved;
    } catch {}
    return 'tajweed';
  });
  const selectCourseTrack = (track: DikkhaCourseTrack) => {
    if (soundEnabled) soundHaptics.playTap();
    setCourseTrack(track);
    try {
      localStorage.setItem(STORAGE_TRACK_KEY, track);
    } catch {}
  };
  const [modeTab, setModeTab] = useState<DikkhaModeTab>(() =>
    initialRoute.module === 'quran' && initialRoute.dikkhaMode ? initialRoute.dikkhaMode : 'lessons'
  );
  const [partFilter, setPartFilter] = useState<'all' | DikkhaPartId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showCourseGuide, setShowCourseGuide] = useState(false);
  const VOICE_PREVIEW_ARABIC = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
  const [localVoiceGender, setLocalVoiceGender] = useState<VoiceGender>(() =>
    propVoiceGender || getPreferredVoiceGender()
  );
  const voiceGender: VoiceGender = propVoiceGender || localVoiceGender;
  const [previewingGender, setPreviewingGender] = useState<VoiceGender | null>(null);
  const [activeAudioText, setActiveAudioText] = useState<string | null>(null);

  const selectVoiceGender = (nextGender: VoiceGender) => {
    if (previewingGender === nextGender) {
      stopAllVoicePlayback();
      setPreviewingGender(null);
      setActiveAudioText((prev) => (prev === VOICE_PREVIEW_ARABIC ? null : prev));
      return;
    }

    setLocalVoiceGender(nextGender);
    setPreferredVoiceGender(nextGender);
    onUpdateVoiceGender?.(nextGender);
    setPreviewingGender(nextGender);
    setActiveAudioText(VOICE_PREVIEW_ARABIC);
    playArabicVoice(
      VOICE_PREVIEW_ARABIC,
      nextGender,
      () => {
        setPreviewingGender((prev) => (prev === nextGender ? null : prev));
        setActiveAudioText((prev) => (prev === VOICE_PREVIEW_ARABIC ? null : prev));
      },
      { mode: 'tajweed' }
    );
  };

  useEffect(() => {
    return () => {
      stopAllVoicePlayback();
    };
  }, []);

  // Selected Lesson Detail View
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(() =>
    initialRoute.module === 'quran' && initialRoute.dikkhaLessonId ? initialRoute.dikkhaLessonId : null
  );
  const [showConnectedForms, setShowConnectedForms] = useState(true);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // Interactive Finger Makhraj state
  const [selectedFingerId, setSelectedFingerId] = useState<string>(HAND_FINGER_MAKHRAJ[0].id);

  // Practical Surah Tajweed state
  const [selectedSurahUnitId, setSelectedSurahUnitId] = useState<string>(SURAH_PRACTICE_UNITS[0].id);
  const [selectedSurahWordKey, setSelectedSurahWordKey] = useState<string | null>(null);
  const [surahRuleFilter, setSurahRuleFilter] = useState<'all' | SurahWordAnalysis['ruleCategory']>('all');

  // 128 Core words & Flashcard Practice state
  const [selectedCoreGroupId, setSelectedCoreGroupId] = useState<string>(CORE_128_WORDS_40_PERCENT[0].id);
  const [coreSearchQuery, setCoreSearchQuery] = useState('');
  const [flashcardIndex, setFlashcardIndex] = useState<number>(0);
  const [showFlashcardMeaning, setShowFlashcardMeaning] = useState<boolean>(false);

  // Completed lessons persistence
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {}
    return [];
  });

  // Share & Download modal state
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');

  useBackLayer(
    selectedLessonId !== null,
    () => setSelectedLessonId(null),
    'quran-dikkha-lesson',
    selectedLessonId
      ? buildQuranPath({ tab: 'dikkha', dikkhaTrack: 'tajweed', dikkhaLessonId: selectedLessonId })
      : undefined
  );

  useEffect(() => {
    if (selectedLessonId !== null || typeof window === 'undefined') return;
    const expected = buildQuranPath({ tab: 'dikkha', dikkhaTrack: courseTrack, dikkhaMode: modeTab });
    if (window.location.pathname + window.location.search !== expected) {
      replaceAppRouteUrl(expected);
    }
  }, [courseTrack, modeTab, selectedLessonId]);

  const toggleLessonComplete = (lessonId: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setCompletedLessons((prev) => {
      const next = prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      try {
        localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const speakArabic = (text: string) => {
    if (!text) return;
    if (soundEnabled) soundHaptics.playTap();
    setPreviewingGender(null);
    setActiveAudioText(text);
    playArabicVoice(
      text,
      voiceGender,
      () => {
        setActiveAudioText((prev) => (prev === text ? null : prev));
      },
      { mode: 'tajweed' }
    );
  };

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_DIKKHA_LESSONS.filter((lesson) => {
      if (partFilter !== 'all' && lesson.part !== partFilter) return false;
      if (!q) return true;
      return (
        lesson.titleBn.toLowerCase().includes(q) ||
        lesson.titleEn.toLowerCase().includes(q) ||
        lesson.subtitleBn.toLowerCase().includes(q) ||
        lesson.summaryBn.toLowerCase().includes(q) ||
        (lesson.letters?.some((l) => l.char.includes(q) || l.nameBn.toLowerCase().includes(q)) ?? false) ||
        (lesson.wordDrills?.some((w) => w.ar.includes(q) || (w.bn && w.bn.toLowerCase().includes(q))) ?? false)
      );
    });
  }, [partFilter, searchQuery]);

  const progressMetrics = useMemo(() => {
    const doneCount = completedLessons.length;
    const totalCount = ALL_DIKKHA_LESSONS.length;
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    const highestWords = ALL_DIKKHA_LESSONS.reduce((max, l) => {
      if (completedLessons.includes(l.id) && l.cumulativeWords && l.cumulativeWords > max) {
        return l.cumulativeWords;
      }
      return max;
    }, 0);
    const nextUnfinished =
      ALL_DIKKHA_LESSONS.find((l) => !completedLessons.includes(l.id)) || ALL_DIKKHA_LESSONS[0];
    return { doneCount, totalCount, pct, highestWords, nextUnfinished };
  }, [completedLessons]);

  const selectedLesson = useMemo(
    () => ALL_DIKKHA_LESSONS.find((l) => l.id === selectedLessonId) || null,
    [selectedLessonId]
  );

  const selectedFingerGroup = useMemo(
    () => HAND_FINGER_MAKHRAJ.find((g) => g.id === selectedFingerId) || HAND_FINGER_MAKHRAJ[0],
    [selectedFingerId]
  );

  const selectedSurahUnit = useMemo(
    () => SURAH_PRACTICE_UNITS.find((u) => u.id === selectedSurahUnitId) || SURAH_PRACTICE_UNITS[0],
    [selectedSurahUnitId]
  );

  const selectedCoreGroup = useMemo(
    () => CORE_128_WORDS_40_PERCENT.find((g) => g.id === selectedCoreGroupId) || CORE_128_WORDS_40_PERCENT[0],
    [selectedCoreGroupId]
  );

  const allCoreWordsFlat = useMemo(
    () => CORE_128_WORDS_40_PERCENT.flatMap((g) => g.words),
    []
  );

  const buildBookShareContent = (): ShareableContent => {
    const lines = ALL_DIKKHA_LESSONS.map(
      (l) => `${l.lessonNum}. ${l.titleBn} (${l.pdfPageRef})\n   ${l.subtitleBn}`
    ).join('\n\n');
    return {
      id: 'quran-dikkha-course',
      badge: isBn ? 'কুরআন শিক্ষা কোর্স' : 'Quran Learning Studio',
      title: BOOK_METADATA.titleBn,
      subtitle: `${BOOK_METADATA.authorBn} · ৫০ পাঠ + মাখরাজ + ১৬ সূরা তাজউঈদ`,
      body: BOOK_METADATA.salientFeaturesBn.join('\n'),
      fullDocumentText: `${BOOK_METADATA.titleBn}\n${BOOK_METADATA.authorBn}\n${BOOK_METADATA.translatorBn}\n\nমূল বৈশিষ্ট্য:\n${BOOK_METADATA.salientFeaturesBn.join('\n')}\n\nসম্পূর্ণ ৫০ পাঠের সূচিপত্র:\n\n${lines}`,
      fileNamePrefix: 'Quran-Shikkha-Complete-Course',
    };
  };

  const buildLessonShareContent = (lesson: DikkhaLesson): ShareableContent => {
    const letterLines = (lesson.letters || [])
      .map(
        (lt) =>
          `• ${lt.char} (${lt.nameBn}) — মাখরাজ: ${lt.makhrajBn}\n  কৌশল: ${lt.visualStoryBn}\n  যুক্ত রূপ: শুরু ${lt.connectedForms.initial} · মাঝ ${lt.connectedForms.medial} · শেষ ${lt.connectedForms.final}`
      )
      .join('\n');
    const drillLines = (lesson.wordDrills || [])
      .map((w) => `• ${w.ar}${w.bn ? ` — ${w.bn}` : ''}${w.ruleTag ? ` [${w.ruleTag}]` : ''}`)
      .join('\n');
    const ruleLines = (lesson.tajweedRules || [])
      .map(
        (r) =>
          `▸ ${r.titleBn}: ${r.descriptionBn}\n` +
          r.examples.map((ex) => `   - ${ex.ar}${ex.bn ? ` (${ex.bn})` : ''}`).join('\n')
      )
      .join('\n\n');

    return {
      id: `quran-dikkha-${lesson.id}`,
      badge: isBn ? `পাঠ ${lesson.lessonNum} · ${lesson.pdfPageRef}` : `Lesson ${lesson.lessonNum}`,
      title: lesson.titleBn,
      subtitle: lesson.subtitleBn,
      body: lesson.summaryBn,
      highlights: lesson.keyTakeawaysBn,
      fullDocumentText: [
        lesson.titleBn,
        lesson.subtitleBn,
        lesson.summaryBn,
        letterLines ? `\nঅক্ষর পরিচিতি ও মাখরাজ:\n${letterLines}` : '',
        ruleLines ? `\nতাজউঈদ নিয়মাবলী:\n${ruleLines}` : '',
        drillLines ? `\nঅনুশীলন শব্দাবলী:\n${drillLines}` : '',
        lesson.keyTakeawaysBn?.length ? `\nমূল পয়েন্ট:\n${lesson.keyTakeawaysBn.join('\n')}` : '',
      ]
        .filter(Boolean)
        .join('\n\n'),
      fileNamePrefix: `Quran-Shikkha-Lesson-${lesson.lessonNum}`,
    };
  };

  const buildSurahPracticeShareContent = (): ShareableContent => {
    const bodyLines = selectedSurahUnit.ayahs
      .map(
        (ay) =>
          `আয়াত ${ay.ayahNum}: ${ay.arabicFull}\n` +
          ay.words.map((w) => `  • ${w.wordAr} → [${w.tajweedRuleBn}] ${w.makhrajNoteBn}`).join('\n')
      )
      .join('\n\n');
    return {
      id: `quran-dikkha-surah-${selectedSurahUnit.id}`,
      badge: selectedSurahUnit.surahRef,
      title: `${selectedSurahUnit.surahNameBn} (${selectedSurahUnit.surahNameAr})`,
      subtitle: selectedSurahUnit.focusRuleBn,
      body: bodyLines,
      fileNamePrefix: `Tajweed-Practice-${selectedSurahUnit.id}`,
    };
  };

  // ============================================================================
  // LESSON DETAIL STUDIO VIEW
  // ============================================================================
  if (selectedLesson) {
    const currentIdx = ALL_DIKKHA_LESSONS.findIndex((l) => l.id === selectedLesson.id);
    const prevLesson = currentIdx > 0 ? ALL_DIKKHA_LESSONS[currentIdx - 1] : null;
    const nextLesson = currentIdx < ALL_DIKKHA_LESSONS.length - 1 ? ALL_DIKKHA_LESSONS[currentIdx + 1] : null;
    const isCompleted = completedLessons.includes(selectedLesson.id);

    return (
      <div className="space-y-4 w-full pb-8 animate-in fade-in duration-200">
        {/* Top Navigation Bar */}
        <div
          className={`flex items-center justify-between gap-2 pb-2.5 border-b ${
            isDay ? 'border-slate-200' : 'border-teal-900/50'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                stepBackOr(() => setSelectedLessonId(null));
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer py-1 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>{isBn ? 'সকল পাঠ' : 'All Lessons'}</span>
            </button>

            <select
              aria-label="পাঠ পরিবর্তন করুন"
              value={selectedLesson.id}
              onChange={(e) => {
                if (soundEnabled) soundHaptics.playTap();
                setSelectedLessonId(e.target.value);
              }}
              className={`max-w-[165px] sm:max-w-[240px] px-2 py-1 rounded-lg border text-[11px] font-bold truncate cursor-pointer focus:outline-none ${
                isDay
                  ? 'bg-white border-slate-200 text-slate-700'
                  : 'bg-[#081b22] border-teal-800 text-slate-200'
              }`}
            >
              {ALL_DIKKHA_LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  পাঠ {l.lessonNum.toString().padStart(2, '0')}: {l.titleBn.replace(/^পাঠ\s*\d+:\s*/, '').slice(0, 28)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleLessonComplete(selectedLesson.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 border transition cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : isDay
                  ? 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                  : 'bg-[#081b22] text-slate-200 border-teal-800 hover:border-emerald-500'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isCompleted ? (isBn ? 'সম্পন্ন ✓' : 'Done ✓') : (isBn ? 'সম্পন্ন করুন' : 'Mark Done')}</span>
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('share');
                setShareModalContent(buildLessonShareContent(selectedLesson));
              }}
              onDownload={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('download');
                setShareModalContent(buildLessonShareContent(selectedLesson));
              }}
            />
          </div>
        </div>

        {/* Lesson Header Card */}
        <div
          className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
            isDay
              ? 'bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/40 border-emerald-200/80'
              : 'bg-gradient-to-br from-[#071f24] via-[#06181e] to-[#0a2329] border-teal-800/70'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className={isDay ? 'text-emerald-800' : 'text-emerald-300'}>
              {selectedLesson.part === 'part1'
                ? 'প্রথম অংশ · বর্ণমালা'
                : selectedLesson.part === 'part2'
                ? 'দ্বিতীয় অংশ · হারাকাত ও মাদ্দ'
                : 'তৃতীয় অংশ · তাজউঈদ ও বিধিবিধান'}{' '}
              · {selectedLesson.pdfPageRef}
            </span>
            {selectedLesson.cumulativeWords && (
              <span className={`tabular-nums ${isDay ? 'text-amber-800' : 'text-amber-300'}`}>
                কুরআনে ~{selectedLesson.cumulativeWords.toLocaleString('bn-BD')} শব্দ ({selectedLesson.quranSharePercent}%+)
              </span>
            )}
          </div>

          <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {selectedLesson.titleBn}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-300">
            {selectedLesson.subtitleBn}
          </p>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
            {selectedLesson.summaryBn}
          </p>

          {selectedLesson.tpiCueBn && (
            <div
              className={`mt-2 p-3 rounded-xl border text-xs flex items-start gap-2 ${
                isDay
                  ? 'bg-amber-50/90 border-amber-200 text-amber-950'
                  : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
              }`}
            >
              <Hand className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
              <div>
                <span className="font-bold">TPI অনুশীলন কৌশল: </span>
                <span>{selectedLesson.tpiCueBn}</span>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Letter Breakdown Cards (Part 1 Lessons 1–11) */}
        {selectedLesson.letters && selectedLesson.letters.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                অক্ষরের ছবি, গল্প ও যুক্ত রূপ (শুনতে ক্লিক করুন)
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setShowConnectedForms((p) => !p);
                }}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition ${
                  showConnectedForms
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : isDay
                    ? 'bg-white text-slate-700 border-slate-200'
                    : 'bg-[#081b22] text-slate-300 border-teal-800'
                }`}
              >
                {showConnectedForms ? 'যুক্ত রূপ চালু ✓' : 'যুক্ত রূপ দেখুন'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedLesson.letters.map((lt) => {
                const isSpeaking = activeAudioText === lt.nameAr || activeAudioText === lt.char;
                return (
                  <div
                    key={lt.char}
                    className={`rounded-2xl border p-4 space-y-3 transition ${
                      isSpeaking
                        ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                        : isDay
                        ? 'bg-white border-slate-200'
                        : 'bg-[#071920] border-teal-900/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => speakArabic(lt.nameAr || lt.char)}
                        className={`w-16 h-16 rounded-2xl border flex flex-col items-center justify-center shrink-0 cursor-pointer transition active:scale-95 ${
                          lt.heavyLetter
                            ? isDay
                              ? 'bg-amber-50 border-amber-300 text-amber-900'
                              : 'bg-amber-950/50 border-amber-500/40 text-amber-200'
                            : isDay
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                        }`}
                        title="উচ্চারণ শুনুন"
                      >
                        <span className="font-arabic text-3xl font-bold leading-none">{lt.char}</span>
                        <span className="text-[9px] font-bold mt-1 flex items-center gap-0.5 opacity-80">
                          <Volume2 className="w-2.5 h-2.5" /> শুনুন
                        </span>
                      </button>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                            {lt.nameBn} ({lt.pronunciationBn})
                          </h4>
                        </div>
                        <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          মাখরাজ: {lt.makhrajBn}
                        </p>
                        {(lt.heavyLetter || lt.noLeftConnect) && (
                          <p className="text-[10.5px] font-bold text-amber-700 dark:text-amber-300">
                            {lt.heavyLetter ? '• মোটা (ইস্তিলা) অক্ষর' : ''}
                            {lt.heavyLetter && lt.noLeftConnect ? '  ' : ''}
                            {lt.noLeftConnect ? '• বামে যুক্ত হয় না' : ''}
                          </p>
                        )}
                      </div>
                    </div>

                    <p
                      className={`text-xs leading-relaxed p-2.5 rounded-xl ${
                        isDay ? 'bg-slate-50 text-slate-700' : 'bg-[#0b232c] text-slate-300'
                      }`}
                    >
                      <span className="font-bold">মনে রাখার গল্প: </span>
                      {lt.visualStoryBn}
                    </p>

                    {showConnectedForms && (
                      <div className="grid grid-cols-4 gap-1.5 text-center pt-1">
                        {[
                          { label: 'পূর্ণ রূপ', glyph: lt.connectedForms.isolated },
                          { label: 'শুরুতে', glyph: lt.connectedForms.initial },
                          { label: 'মাঝখানে', glyph: lt.connectedForms.medial },
                          { label: 'শেষে', glyph: lt.connectedForms.final },
                        ].map((form) => (
                          <div
                            key={form.label}
                            className={`py-2 px-1 rounded-xl border ${
                              isDay ? 'bg-slate-50/70 border-slate-200/80' : 'bg-[#091e26] border-teal-900/50'
                            }`}
                          >
                            <div className="font-arabic text-xl font-bold text-slate-900 dark:text-emerald-100">
                              {form.glyph}
                            </div>
                            <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                              {form.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Comparison Table if Present (Lessons 12, 36, 37, 39, 40 etc.) */}
        {selectedLesson.comparisonRows && selectedLesson.comparisonRows.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-2.5 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              তুলনামূলক সারসংক্ষেপ ও বিন্যাস সারণি
            </h3>
            <div className="space-y-2">
              {selectedLesson.comparisonRows.map((row, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 rounded-xl border text-xs ${
                    isDay ? 'bg-slate-50 border-slate-200/70' : 'bg-[#0b222a] border-teal-900/40'
                  }`}
                >
                  <div className="font-bold text-emerald-800 dark:text-emerald-300">{row.colA}</div>
                  <div className="font-semibold text-slate-700 dark:text-slate-300">{row.colB}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tajweed Rule Cards */}
        {selectedLesson.tajweedRules && selectedLesson.tajweedRules.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              তাজউঈদের সুনির্দিষ্ট নিয়মাবলী ও উদাহরণ
            </h3>
            {selectedLesson.tajweedRules.map((rule, rIdx) => (
              <div
                key={rIdx}
                className={`rounded-2xl border p-4 space-y-3 ${
                  isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
                }`}
              >
                <div>
                  <h4 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    {rule.titleBn}
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                    {rule.descriptionBn}
                  </p>
                  {rule.triggerLetters && rule.triggerLetters.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-2">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">সংশ্লিষ্ট অক্ষর:</span>
                      {rule.triggerLetters.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => speakArabic(ch)}
                          className={`px-2.5 py-0.5 rounded-lg font-arabic text-base font-bold border cursor-pointer ${
                            isDay
                              ? 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                              : 'bg-amber-950/40 border-amber-500/40 text-amber-200 hover:bg-amber-900/50'
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {rule.examples.map((ex, eIdx) => (
                    <button
                      key={eIdx}
                      type="button"
                      onClick={() => speakArabic(ex.ar)}
                      className={`p-2.5 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer transition active:scale-[0.99] ${
                        activeAudioText === ex.ar
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : isDay
                          ? 'bg-slate-50/80 border-slate-200/80 hover:border-emerald-400'
                          : 'bg-[#0b2129] border-teal-900/50 hover:border-emerald-500/60'
                      }`}
                    >
                      <div className="min-w-0">
                        {ex.bn && <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{ex.bn}</p>}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-arabic text-lg font-bold text-slate-900 dark:text-emerald-100 dir-rtl">
                          {ex.ar}
                        </span>
                        <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Word Drill Interactive Audio Board */}
        {selectedLesson.wordDrills && selectedLesson.wordDrills.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  শব্দ অনুশীলন বোর্ড (ক্লিক করে উচ্চারণ শুনুন)
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  ডান থেকে বামে প্রতিটি কুরআনিক শব্দ আঙুল বা মাউস দিয়ে ট্যাপ করে চর্চা করুন
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakArabic(selectedLesson.wordDrills!.map((w) => w.ar).join(' ، '))}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> সব শুনুন
              </button>
            </div>
            {selectedLesson.drillNoteBn && (
              <div
                className={`p-2.5 rounded-xl border text-xs font-medium ${
                  isDay
                    ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                    : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
                }`}
              >
                <span className="font-bold">সতর্কতা ও নোট: </span>
                {selectedLesson.drillNoteBn}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 dir-rtl">
              {selectedLesson.wordDrills.map((word, idx) => {
                const isPlaying = activeAudioText === word.ar;
                return (
                  <button
                    key={`${word.ar}-${idx}`}
                    type="button"
                    onClick={() => speakArabic(word.ar)}
                    className={`p-3 rounded-xl border text-center transition cursor-pointer active:scale-95 flex flex-col items-center justify-center gap-1 dir-ltr ${
                      isPlaying
                        ? 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500'
                        : isDay
                        ? 'bg-slate-50/70 border-slate-200/90 hover:border-emerald-400 hover:bg-emerald-50/40'
                        : 'bg-[#0a1f27] border-teal-900/50 hover:border-emerald-500/60 hover:bg-[#0e2a35]'
                    }`}
                  >
                    <span className="font-arabic text-xl sm:text-2xl font-bold text-slate-900 dark:text-emerald-100 leading-snug dir-rtl">
                      {word.ar}
                    </span>
                    {word.bn && (
                      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 leading-tight">
                        {word.bn}
                      </span>
                    )}
                    {word.ruleTag && (
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300">
                        • {word.ruleTag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Key Takeaways */}
        {selectedLesson.keyTakeawaysBn && selectedLesson.keyTakeawaysBn.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              isDay ? 'bg-emerald-50/50 border-emerald-200/80' : 'bg-[#061c22] border-teal-900/60'
            }`}
          >
            <h3 className="text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
              গুরুত্বপূর্ণ স্মরণীয় পয়েন্ট
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedLesson.keyTakeawaysBn.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Quick Check Quiz if Present */}
        {selectedLesson.quiz && selectedLesson.quiz.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-500" /> পাঠ যাচাই কুইজ
            </h3>
            {selectedLesson.quiz.map((q, qIdx) => {
              const key = `${selectedLesson.id}-${qIdx}`;
              const chosen = quizAnswers[key];
              return (
                <div key={key} className="space-y-2.5">
                  <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">{q.questionBn}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = chosen === oIdx;
                      const isRight = oIdx === q.correctIndex;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setQuizAnswers((prev) => ({ ...prev, [key]: oIdx }));
                          }}
                          className={`p-2.5 rounded-xl border text-left text-xs font-bold cursor-pointer transition ${
                            chosen !== undefined
                              ? isRight
                                ? 'bg-emerald-600 text-white border-emerald-500'
                                : isPicked
                                ? 'bg-rose-600 text-white border-rose-500'
                                : isDay
                                ? 'bg-slate-50 border-slate-200 text-slate-500'
                                : 'bg-[#0b1f26] border-teal-900/40 text-slate-400'
                              : isDay
                              ? 'bg-slate-50 border-slate-200 hover:border-emerald-400 text-slate-800'
                              : 'bg-[#0b1f26] border-teal-900/50 hover:border-emerald-500 text-slate-200'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chosen !== undefined && (
                    <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
                      ব্যাখ্যা: {q.explanationBn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Prev / Next Lesson Controls */}
        <div className="flex items-center justify-between gap-2 pt-2">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => {
              if (!prevLesson) return;
              if (soundEnabled) soundHaptics.playTap();
              setSelectedLessonId(prevLesson.id);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              isDay
                ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-400'
                : 'bg-[#081b22] border-teal-900/60 text-slate-200 hover:border-emerald-500'
            }`}
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>{prevLesson ? `পাঠ ${prevLesson.lessonNum}` : 'শুরু'}</span>
          </button>

          <span className="text-xs font-bold tabular-nums text-slate-500 dark:text-slate-400">
            পাঠ {selectedLesson.lessonNum} / {ALL_DIKKHA_LESSONS.length}
          </span>

          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => {
              if (!nextLesson) return;
              if (soundEnabled) soundHaptics.playTap();
              if (!isCompleted) toggleLessonComplete(selectedLesson.id);
              setSelectedLessonId(nextLesson.id);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              nextLesson
                ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-500 text-white'
                : 'bg-slate-200 dark:bg-slate-800 border-transparent text-slate-400'
            }`}
          >
            <span>{nextLesson ? `পরবর্তী: পাঠ ${nextLesson.lessonNum}` : 'সমাপ্ত'}</span>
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
  // MAIN QURAN DIKKHA HUB
  // ============================================================================
  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Top Islamic Manuscript Studio Banner & Dual-Track Switcher */}
      <div
        className={`relative overflow-hidden rounded-2xl border p-3.5 sm:p-4 space-y-3.5 transition-colors ${
          isDay
            ? 'bg-gradient-to-br from-[#f6fbf8] via-white to-[#fdf9ef] border-[#cfe4da]'
            : 'bg-gradient-to-br from-[#061b21] via-[#05141a] to-[#0a2127] border-[#163a44]'
        }`}
      >
        {/* Subtle Decorative Islamic Geometric Corner SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className={`pointer-events-none absolute -right-5 -top-5 w-28 h-28 ${
            isDay ? 'text-emerald-700/[0.06]' : 'text-amber-300/[0.06]'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <polygon points="60,8 75,45 112,60 75,75 60,112 45,75 8,60 45,45" />
          <rect x="24" y="24" width="72" height="72" transform="rotate(45 60 60)" />
          <circle cx="60" cy="60" r="24" />
        </svg>

        <div className="relative grid grid-cols-[auto_1fr_auto] items-center gap-2">
          <div
            className={`inline-flex items-center p-0.5 rounded-xl border shrink-0 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-800/80'
            }`}
            role="group"
            aria-label={isBn ? 'এআই কণ্ঠ নির্বাচন ও অডিও শুনুন' : 'Select AI voice and listen'}
          >
            <button
              type="button"
              onClick={() => selectVoiceGender('male')}
              aria-pressed={voiceGender === 'male'}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                voiceGender === 'male'
                  ? 'bg-[#006747] text-white shadow-sm'
                  : isDay
                  ? 'text-slate-600 hover:text-[#006747]'
                  : 'text-slate-300 hover:text-emerald-300'
              }`}
              title={isBn ? 'পুরুষ কণ্ঠে AI অডিও শুনুন' : 'Play Male AI Qari Voice'}
            >
              {voiceGender === 'male' && (
                <Volume2
                  className={`w-3 h-3 shrink-0 ${previewingGender === 'male' ? 'animate-pulse' : 'opacity-90'}`}
                />
              )}
              <span>{isBn ? 'পুরুষ' : 'Male'}</span>
            </button>
            <button
              type="button"
              onClick={() => selectVoiceGender('female')}
              aria-pressed={voiceGender === 'female'}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[9px] text-[11px] font-bold whitespace-nowrap cursor-pointer transition ${
                voiceGender === 'female'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : isDay
                  ? 'text-slate-600 hover:text-teal-700'
                  : 'text-slate-300 hover:text-teal-300'
              }`}
              title={isBn ? 'নারী কণ্ঠে AI অডিও শুনুন' : 'Play Female AI Voice'}
            >
              {voiceGender === 'female' && (
                <Volume2
                  className={`w-3 h-3 shrink-0 ${previewingGender === 'female' ? 'animate-pulse' : 'opacity-90'}`}
                />
              )}
              <span>{isBn ? 'নারী' : 'Female'}</span>
            </button>
          </div>

          <div className="text-center min-w-0 px-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#5c260d] dark:text-amber-200 font-serif tracking-tight truncate flex items-center justify-center gap-1.5">
              <GraduationCap className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 hidden sm:inline" />
              <span>{isBn ? 'কুরআন শিক্ষা স্টুডিও' : 'Quran Shikkha Studio'}</span>
            </h2>
            <p className="text-[11px] text-slate-600 dark:text-teal-300 truncate mt-0.5">
              {courseTrack === 'tajweed'
                ? 'সহজ পদ্ধতিতে কুরআন পড়ুন · ৫০টি পাঠ, TPI মাখরাজ ও ১৬ সূরা তাজউঈদ'
                : courseTrack === 'ortho'
                ? 'অর্থ বুঝে কুরআন পড়ি (১ ও ২) · ৩২০ শব্দ, ৪৯ শব্দমূল (৮০%) ও সূরা-নামায অনুবাদ'
                : 'আল-কুরআনের আলোকে আরবী শিক্ষা · ৪০ ক্লাস, ১৮২০ শব্দ, ১১৪ সূরা ও ১৪ ছীগাহ ব্যাকরণ'}
            </p>
          </div>

          <div className="flex items-center justify-end gap-1.5 shrink-0">
            {courseTrack === 'tajweed' ? (
              <>
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('share');
                    setShareModalContent(buildBookShareContent());
                  }}
                  onDownload={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('download');
                    setShareModalContent(buildBookShareContent());
                  }}
                />

                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setIsSearchOpen((p) => {
                      if (p && searchQuery) setSearchQuery('');
                      return !p;
                    });
                  }}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition cursor-pointer active:scale-95 ${
                    isSearchOpen || searchQuery
                      ? 'bg-[#006A4E] border-[#006A4E] text-white'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                      : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:border-emerald-500'
                  }`}
                  aria-label="পাঠ খুঁজুন"
                >
                  {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
                </button>
              </>
            ) : (
              <div className="w-9 h-9" />
            )}
          </div>
        </div>

        {/* Elevated 3-Track Interactive Course Selector */}
        <div
          className={`relative grid grid-cols-1 sm:grid-cols-3 gap-2 p-1 rounded-2xl border ${
            isDay ? 'bg-slate-100/80 border-slate-200/80' : 'bg-[#041217]/90 border-teal-950'
          }`}
        >
          <button
            type="button"
            onClick={() => selectCourseTrack('tajweed')}
            className={`px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
              courseTrack === 'tajweed'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : isDay
                ? 'text-slate-700 hover:bg-white/80'
                : 'text-slate-300 hover:bg-[#081d24]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold truncate">📖 তাজউঈদ ও পাঠ</div>
              <div
                className={`text-[10.5px] truncate mt-0.5 ${
                  courseTrack === 'tajweed' ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                ড. আযীয · ৫০ পাঠ ও ১৬ সূরা
              </div>
            </div>
            <span
              className={`text-[11px] font-extrabold tabular-nums shrink-0 ${
                courseTrack === 'tajweed' ? 'text-amber-200' : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {progressMetrics.pct}%
            </span>
          </button>

          <button
            type="button"
            onClick={() => selectCourseTrack('ortho')}
            className={`px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
              courseTrack === 'ortho'
                ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white shadow-sm'
                : isDay
                ? 'text-slate-700 hover:bg-white/80'
                : 'text-slate-300 hover:bg-[#081d24]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold truncate">💡 অর্থ বুঝে কুরআন</div>
              <div
                className={`text-[10.5px] truncate mt-0.5 ${
                  courseTrack === 'ortho' ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                ড. মাসউদ · ৩২০ শব্দ ও ৪৯ মূল
              </div>
            </div>
            <span
              className={`text-[11px] font-extrabold tabular-nums shrink-0 ${
                courseTrack === 'ortho' ? 'text-emerald-200' : 'text-amber-700 dark:text-amber-300'
              }`}
            >
              ৮০%
            </span>
          </button>

          <button
            type="button"
            onClick={() => selectCourseTrack('arabi')}
            className={`px-3 py-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
              courseTrack === 'arabi'
                ? 'bg-gradient-to-r from-indigo-700 to-indigo-600 text-white shadow-sm'
                : isDay
                ? 'text-slate-700 hover:bg-white/80'
                : 'text-slate-300 hover:bg-[#081d24]'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold truncate">📚 আরবী ও ব্যাকরণ</div>
              <div
                className={`text-[10.5px] truncate mt-0.5 ${
                  courseTrack === 'arabi' ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                মাও. আবু তাহের · ১৮২০ শব্দ ও ১১৪ সূরা
              </div>
            </div>
            <span
              className={`text-[11px] font-extrabold tabular-nums shrink-0 ${
                courseTrack === 'arabi' ? 'text-amber-200' : 'text-indigo-700 dark:text-indigo-300'
              }`}
            >
              ৪০ ক্লাস
            </span>
          </button>
        </div>

        {/* Mastery Progress Bar + Course Guide + Resume Strip (Tajweed Track) */}
        {courseTrack === 'tajweed' && (
          <>
        <div
          className={`rounded-2xl border px-3.5 py-2.5 space-y-2.5 ${
            isDay
              ? 'bg-gradient-to-r from-emerald-50/80 via-white to-amber-50/70 border-emerald-200/80'
              : 'bg-gradient-to-r from-[#071d22] to-[#0a232b] border-teal-900/60'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span className="font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                অগ্রগতি: {progressMetrics.doneCount}/{progressMetrics.totalCount} পাঠ ({progressMetrics.pct}%)
              </span>
              <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 tabular-nums">
                • শব্দ কাভারেজ: {progressMetrics.highestWords.toLocaleString('bn-BD')} / ৪০,৫০০+
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="w-24 sm:w-32 h-2 rounded-full bg-slate-200/80 dark:bg-teal-950 overflow-hidden shrink-0">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(progressMetrics.pct, 4)}%` }}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setSelectedLessonId(progressMetrics.nextUnfinished.id);
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                className="px-2.5 py-1 rounded-lg bg-[#006A4E] hover:bg-emerald-700 text-white text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1"
              >
                <span>পরবর্তী: পাঠ {progressMetrics.nextUnfinished.lessonNum}</span>
                <ChevronRight className="w-3 h-3" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setShowCourseGuide((p) => !p);
                }}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                  showCourseGuide
                    ? 'bg-amber-700 text-white border-amber-700'
                    : isDay
                    ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500'
                    : 'bg-[#081b22] border-teal-800 text-amber-200 hover:border-amber-500'
                }`}
              >
                {showCourseGuide ? 'নির্দেশিকা বন্ধ' : 'বই ও কোর্স নির্দেশিকা'}
              </button>
            </div>
          </div>

          {showCourseGuide && (
            <div className="pt-2.5 border-t border-emerald-200/60 dark:border-teal-800/70 space-y-3.5 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                    {PDF_COURSE_OVERVIEW.titleBn} · {PDF_COURSE_OVERVIEW.editionBn}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {PDF_COURSE_OVERVIEW.authorBn}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {PDF_COURSE_OVERVIEW.bangladeshEditionBn}
                  </p>
                </div>
                <span className="text-[10.5px] font-semibold text-amber-800 dark:text-amber-300 shrink-0">
                  {PDF_COURSE_OVERVIEW.academyLinkLabel}
                </span>
              </div>

              {/* 3 Roadmap Milestones */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {PDF_COURSE_OVERVIEW.roadmapMilestones.map((ms) => (
                  <div
                    key={ms.labelBn}
                    className={`p-2.5 rounded-xl border space-y-0.5 ${
                      isDay ? 'bg-white/90 border-slate-200/80' : 'bg-[#07181f] border-teal-900/60'
                    }`}
                  >
                    <div className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">{ms.labelBn}</div>
                    <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                      {ms.metricBn}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{ms.detailBn}</p>
                  </div>
                ))}
              </div>

              {/* 3 Sahih Hadith Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {PDF_COURSE_OVERVIEW.hadiths.map((h) => (
                  <div
                    key={h.sourceBn}
                    className={`p-2.5 rounded-xl border space-y-1 ${
                      isDay ? 'bg-amber-50/50 border-amber-200/70' : 'bg-[#081c23] border-teal-900/50'
                    }`}
                  >
                    <div className="text-[10.5px] font-extrabold text-amber-800 dark:text-amber-300">
                      {h.sourceBn}
                    </div>
                    {h.arabic && (
                      <button
                        type="button"
                        onClick={() => speakArabic(h.arabic!)}
                        className="block w-full text-right font-arabic text-base font-bold text-slate-900 dark:text-emerald-100 dir-rtl cursor-pointer hover:underline"
                      >
                        {h.arabic}
                      </button>
                    )}
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">{h.textBn}</p>
                  </div>
                ))}
              </div>

              {/* Salient Features + History */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                {PDF_COURSE_OVERVIEW.salientFeaturesCategories.map((cat) => (
                  <div
                    key={cat.categoryBn}
                    className={`p-3 rounded-xl border space-y-1.5 ${
                      isDay ? 'bg-white/90 border-slate-200' : 'bg-[#07181f] border-teal-900/60'
                    }`}
                  >
                    <h4 className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">{cat.categoryBn}</h4>
                    <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                      {cat.pointsBn.map((pt, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Historical Timeline + Poem 10 Features */}
              <div
                className={`p-3 rounded-xl border flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 text-[11px] ${
                  isDay ? 'bg-slate-50 border-slate-200' : 'bg-[#081b22] border-teal-900/50'
                }`}
              >
                <div className="space-y-1">
                  <span className="font-extrabold text-slate-800 dark:text-white">একাডেমির ঐতিহাসিক পরিক্রমা: </span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {PDF_COURSE_OVERVIEW.historicalTimeline.map((t) => `${t.year}: ${t.eventBn}`).join('  |  ')}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Expandable Search Input */}
        {(isSearchOpen || searchQuery.trim().length > 0) && (
          <div className="relative animate-in fade-in duration-150">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
            <input
              type="text"
              autoFocus={isSearchOpen}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (modeTab !== 'lessons') setModeTab('lessons');
              }}
              placeholder="যেকোনো পাঠ, অক্ষর, মাদ্দ, কলকলা বা আরবী শব্দ খুঁজুন..."
              className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-xs sm:text-sm font-medium focus:outline-none ${
                isDay
                  ? 'bg-white border-slate-300 text-slate-900 focus:border-emerald-600'
                  : 'bg-[#07181f] border-teal-800 text-white focus:border-emerald-500'
              }`}
            />
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setIsSearchOpen(false);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
          </>
        )}
      </div>

      {courseTrack === 'ortho' ? (
        <OrthoQuranView
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          voiceGender={voiceGender}
        />
      ) : courseTrack === 'arabi' ? (
        <AlQuranArabiView
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          voiceGender={voiceGender}
        />
      ) : (
        <>
      {/* 5 Creative Studio Mode Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(
          [
            { id: 'lessons', icon: BookOpen, label: 'সকল পাঠ (৫০)' },
            { id: 'tpi', icon: Hand, label: 'আঙুলে মাখরাজ (TPI)' },
            { id: 'strokes', icon: PenTool, label: '১২ রেখা ও ছন্দ' },
            { id: 'surahs', icon: Sparkles, label: 'ব্যবহারিক সূরা তাজউঈদ' },
            { id: 'core', icon: Layers, label: '১২৮ শব্দ ও বিরতি চিহ্ন' },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = modeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setModeTab(tab.id);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer border ${
                active
                  ? 'bg-amber-700 text-white border-amber-700 shadow-xs'
                  : isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  : 'bg-[#081b22] border-teal-900/60 text-slate-300 hover:bg-[#0d2a35]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: ALL 50 LESSONS (Subject Grid Style like বিষয়ভিত্তিক আয়াত)     */}
      {/* ===================================================================== */}
      {modeTab === 'lessons' && (
        <div className="space-y-4">
          {/* Part Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {DIKKHA_PARTS_META.map((p) => {
              const active = partFilter === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setPartFilter(p.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer border ${
                    active
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : isDay
                      ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-[#091c23] border-teal-900/50 text-slate-300 hover:bg-[#0e2a35]'
                  }`}
                >
                  {p.labelBn}
                </button>
              );
            })}
          </div>

          {filteredLessons.length === 0 ? (
            <div
              className={`p-8 rounded-2xl border text-center space-y-2 ${
                isDay ? 'bg-white border-slate-200' : 'bg-[#0b1f26] border-teal-900/50'
              }`}
            >
              <p className="font-bold text-sm">কোনো পাঠ খুঁজে পাওয়া যায়নি</p>
              <p className="text-xs opacity-75">অনুসন্ধান শব্দ পরিবর্তন করে আবার চেষ্টা করুন।</p>
            </div>
          ) : (
            <div className="space-y-5">
              {(partFilter === 'all' && !searchQuery.trim()
                ? (['part1', 'part2', 'part3'] as DikkhaPartId[])
                : [partFilter === 'all' ? 'all' : partFilter]
              ).map((groupKey) => {
                const groupLessons =
                  groupKey === 'all'
                    ? filteredLessons
                    : filteredLessons.filter((l) => l.part === groupKey);
                if (groupLessons.length === 0) return null;
                const partMeta = DIKKHA_PARTS_META.find((m) => m.id === groupKey);
                const partDone = groupLessons.filter((l) => completedLessons.includes(l.id)).length;
                return (
                  <div key={groupKey} className="space-y-2.5">
                    {partMeta && groupKey !== 'all' && (
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b ${
                          isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                        }`}
                      >
                        <div>
                          <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                            {partMeta.labelBn}
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">{partMeta.descBn}</p>
                        </div>
                        <span className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                          সম্পন্ন: {partDone}/{groupLessons.length}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {groupLessons.map((lesson) => {
                        const isDone = completedLessons.includes(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => {
                              if (soundEnabled) soundHaptics.playTap();
                              setSelectedLessonId(lesson.id);
                              window.scrollTo({ top: 0, behavior: 'instant' });
                            }}
                            className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 active:scale-[0.99] ${
                              isDone
                                ? isDay
                                  ? 'bg-emerald-50/50 border-emerald-300 hover:border-emerald-500'
                                  : 'bg-emerald-950/30 border-emerald-700/60 hover:border-emerald-500'
                                : isDay
                                ? 'bg-white border-slate-200/90 hover:border-amber-600/60 hover:bg-amber-50/20'
                                : 'bg-[#081b22] border-teal-900/60 hover:border-amber-500/60 hover:bg-[#0c2630]'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                                <span
                                  className={
                                    lesson.part === 'part1'
                                      ? 'text-emerald-700 dark:text-emerald-300'
                                      : lesson.part === 'part2'
                                      ? 'text-amber-700 dark:text-amber-300'
                                      : 'text-sky-700 dark:text-sky-300'
                                  }
                                >
                                  পাঠ {lesson.lessonNum.toString().padStart(2, '0')} · {lesson.pdfPageRef}
                                </span>
                                {isDone ? (
                                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
                                    <Check className="w-3.5 h-3.5" /> সম্পন্ন
                                  </span>
                                ) : lesson.quiz && lesson.quiz.length > 0 ? (
                                  <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                                    কুইজসহ
                                  </span>
                                ) : null}
                              </div>
                              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-amber-100 leading-snug line-clamp-2">
                                {lesson.titleBn.replace(/^পাঠ\s*\d+:\s*/, '')}
                              </h3>
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                {lesson.subtitleBn}
                              </p>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-teal-900/40 text-[10.5px]">
                              <div className="flex items-center gap-1.5 font-arabic text-base font-bold text-slate-800 dark:text-emerald-200 truncate">
                                {lesson.letters
                                  ? lesson.letters.map((l) => l.char).join('  ')
                                  : lesson.wordDrills?.slice(0, 3).map((w) => w.ar).join(' · ') || 'تَجْوِيْد'}
                              </div>
                              {lesson.cumulativeWords ? (
                                <span className="font-bold text-amber-800 dark:text-amber-300 tabular-nums shrink-0">
                                  {lesson.quranSharePercent}% কুরআন
                                </span>
                              ) : (
                                <span className="font-bold text-emerald-700 dark:text-emerald-400 shrink-0 flex items-center">
                                  শিখুন <ChevronRight className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: INTERACTIVE TPI 5-FINGER MAKHRAJ & SIFAT STUDIO                */}
      {/* ===================================================================== */}
      {modeTab === 'tpi' && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div className="text-center space-y-1">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                ডান হাতের ৫ আঙুলে আরবী বর্ণমালার মাখরাজ (TPI ছন্দ)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                প্রতিটি গ্রুপ ট্যাপ করুন এবং প্রতিটি অক্ষরের সশব্দে উচ্চারণ শুনে হাতের আঙুলের সাথে মিলিয়ে চর্চা করুন
              </p>
            </div>

            {/* Interactive SVG Hand Diagram + 5 Finger Group Selectors */}
            <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 items-center">
              <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50/80 dark:bg-[#0b2028] border border-slate-200/70 dark:border-teal-900/50">
                <svg viewBox="0 0 200 220" className="w-44 h-44 select-none" aria-label="Right hand TPI makhraj selector">
                  {/* Palm */}
                  <rect
                    x="46"
                    y="104"
                    width="96"
                    height="82"
                    rx="26"
                    fill={isDay ? '#fde68a' : '#134e4a'}
                    stroke={isDay ? '#d97706' : '#2dd4bf'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="94"
                    y="148"
                    textAnchor="middle"
                    className="text-[11px] font-bold"
                    fill={isDay ? '#78350f' : '#ccfbf1'}
                  >
                    TPI ডান হাত
                  </text>
                  <text
                    x="94"
                    y="165"
                    textAnchor="middle"
                    className="text-[9.5px] font-semibold"
                    fill={isDay ? '#92400e' : '#99f6e4'}
                  >
                    ২৯ অক্ষরের ৫ দল
                  </text>

                  {/* 5 Interactive Fingers */}
                  {[
                    { id: 'lips', num: '১', x: 148, y: 112, w: 36, h: 20, rx: 10, label: 'م ب و ف', transform: 'rotate(-24 148 112)' },
                    { id: 'tip-teeth', num: '২', x: 116, y: 38, w: 21, h: 68, rx: 10, label: 'ث ذ ظ', transform: '' },
                    { id: 'tip-gum', num: '৩', x: 90, y: 24, w: 22, h: 82, rx: 11, label: 'ت د ط ز س ص', transform: '' },
                    { id: 'tip-roof', num: '৪', x: 64, y: 36, w: 22, h: 70, rx: 11, label: 'ل ن ر ج ش ي', transform: '' },
                    { id: 'throat', num: '৫', x: 40, y: 54, w: 20, h: 56, rx: 10, label: 'ء ه ع ح غ خ', transform: '' },
                  ].map((f) => {
                    const isSel = selectedFingerId === f.id;
                    return (
                      <g
                        key={f.id}
                        transform={f.transform}
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setSelectedFingerId(f.id);
                        }}
                        className="cursor-pointer"
                      >
                        <rect
                          x={f.x}
                          y={f.y}
                          width={f.w}
                          height={f.h}
                          rx={f.rx}
                          fill={isSel ? '#059669' : isDay ? '#fef3c7' : '#0f2f38'}
                          stroke={isSel ? '#34d399' : isDay ? '#d97706' : '#14b8a6'}
                          strokeWidth={isSel ? '3' : '2'}
                        />
                        <text
                          x={f.x + f.w / 2}
                          y={f.y + (f.id === 'lips' ? 14 : 20)}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="bold"
                          fill={isSel ? '#ffffff' : isDay ? '#78350f' : '#ccfbf1'}
                        >
                          {f.num}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p className="text-[11px] font-bold text-slate-600 dark:text-teal-300 mt-1 text-center">
                  যেকোনো আঙুল (১–৫) ট্যাপ করুন
                </p>
              </div>

              <div className="space-y-2">
                {HAND_FINGER_MAKHRAJ.map((group) => {
                  const active = selectedFingerId === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedFingerId(group.id);
                      }}
                      className={`w-full p-3 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/40'
                          : isDay
                          ? 'bg-slate-50/70 border-slate-200 hover:border-emerald-400'
                          : 'bg-[#091d24] border-teal-900/50 hover:border-emerald-500/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                          {group.fingerNameBn}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                          {group.rhymeLineBn}
                        </div>
                      </div>
                      <span className="font-arabic text-base sm:text-lg font-bold text-emerald-700 dark:text-emerald-300 shrink-0 dir-rtl">
                        {group.letters.map((l) => l.char).join(' ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Finger Letters Deep Dive */}
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                isDay ? 'bg-emerald-50/40 border-emerald-200' : 'bg-[#091e26] border-teal-800/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    {selectedFingerGroup.fingerNameBn} — উচ্চারণের স্থান: {selectedFingerGroup.organBn}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    ছন্দ: {selectedFingerGroup.rhymeLineBn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakArabic(selectedFingerGroup.letters.map((l) => l.char).join(' ، '))}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" /> সব শুনুন
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {selectedFingerGroup.letters.map((lt) => (
                  <button
                    key={lt.char}
                    type="button"
                    onClick={() => speakArabic(lt.char)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer transition active:scale-[0.98] ${
                      activeAudioText === lt.char
                        ? 'border-emerald-500 bg-emerald-500/15'
                        : isDay
                        ? 'bg-white border-slate-200 hover:border-emerald-400'
                        : 'bg-[#07181f] border-teal-900/50 hover:border-emerald-500'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-arabic text-2xl font-bold shrink-0">
                      {lt.char}
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1">
                        <span>{lt.nameBn}</span>
                        <Volume2 className="w-3 h-3 text-emerald-500" />
                      </div>
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 leading-snug">
                        {lt.makhrajPointBn}
                      </p>
                      <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5">{lt.tipBn}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Core Sifat (TPI Action Traits — p. 11) + Makhraj Test Bench (p. 15) */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                TPI অ্যাকশনভিত্তিক ৪টি মূল সিফাত ও মাখরাজ পরীক্ষা (পৃষ্ঠা ১১ ও ১৫)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                পাতলা (ইস্তিফাল) বনাম মোটা/উঁচু (ইস্তিলা ↑) ধ্বনি এবং "أَ + সাকিন" পদ্ধতিতে যেকোনো অক্ষরের আসল মাখরাজ যাচাই করুন
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CORE_SIFAT_4_TPI.map((sf) => (
                <div
                  key={sf.id}
                  className={`p-3.5 rounded-xl border space-y-2 ${
                    isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#091e26] border-teal-900/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-xs sm:text-sm text-amber-800 dark:text-amber-300">
                        {sf.termBn}
                      </h4>
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                        {sf.meaningBn}
                      </p>
                    </div>
                    <span className="font-arabic text-xl font-bold text-emerald-700 dark:text-emerald-300 shrink-0 dir-rtl">
                      {sf.termAr}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">{sf.actionTipBn}</p>
                  <p className="text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                    TPI ভঙ্গি: {sf.tpiGestureBn}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {sf.examples.map((ex) => (
                      <button
                        key={ex.ar}
                        type="button"
                        onClick={() => speakArabic(ex.ar)}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 cursor-pointer ${
                          isDay
                            ? 'bg-white border-slate-200 hover:border-emerald-500 text-slate-800'
                            : 'bg-[#07181f] border-teal-800 hover:border-emerald-400 text-emerald-100'
                        }`}
                      >
                        <span className="font-arabic text-base dir-rtl">{ex.ar}</span>
                        <span className="opacity-80">({ex.bn})</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* أَ + সাকিন Makhraj Test Bench */}
            <div
              className={`p-3 rounded-xl border space-y-2 ${
                isDay ? 'bg-emerald-50/40 border-emerald-200/80' : 'bg-[#081c23] border-teal-800/60'
              }`}
            >
              <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                মাখরাজ পরীক্ষার সহজ সূত্র ("যেখানে ধ্বনি শেষ হয়"): অক্ষরের আগে أَ যোগ করে সাকিনে শুনুন
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 dir-rtl">
                {MAKHRAJ_TEST_WORDS.map((tw) => (
                  <button
                    key={tw.ar}
                    type="button"
                    onClick={() => speakArabic(tw.ar)}
                    className={`p-2 rounded-lg border text-center cursor-pointer transition active:scale-95 dir-ltr ${
                      activeAudioText === tw.ar
                        ? 'border-emerald-500 bg-emerald-500/15'
                        : isDay
                        ? 'bg-white border-slate-200 hover:border-emerald-400'
                        : 'bg-[#07181f] border-teal-900/50 hover:border-emerald-500'
                    }`}
                  >
                    <div className="font-arabic text-xl font-bold text-slate-900 dark:text-emerald-100">{tw.ar}</div>
                    <div className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">{tw.bn}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Complete 6 Anatomical Makhraj & Sifat Zones (pp. 143-144) */}
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              উচ্চারণের সচিত্র ৬টি মৌলিক মাখরাজ অঞ্চল (বইয়ের পৃষ্ঠা ১৪৩–১৪৪)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MAKHRAJ_AND_SIFAT_CHART.map((zone) => (
                <div
                  key={zone.id}
                  className={`p-3.5 rounded-xl border space-y-2 ${
                    isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#091e26] border-teal-900/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-xs sm:text-sm text-emerald-800 dark:text-emerald-300">
                        {zone.zoneBn}
                      </h4>
                      <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        স্থান: {zone.organBn}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{zone.detailsBn}</p>
                  <div className="flex flex-wrap gap-1.5 dir-rtl">
                    {zone.letters.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => speakArabic(ch)}
                        className={`px-2.5 py-1 rounded-lg border font-arabic text-base font-bold cursor-pointer transition ${
                          isDay
                            ? 'bg-white border-slate-200 text-slate-900 hover:border-emerald-500'
                            : 'bg-[#07181f] border-teal-800 text-emerald-200 hover:border-emerald-400'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: 12 WRITING STROKES & HARAKAT POEM                              */}
      {/* ===================================================================== */}
      {modeTab === 'strokes' && (
        <div className="space-y-4">
          {/* Harakat Poem Interactive Strip */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  হারাকাতের ছন্দ ও সুর (পৃষ্ঠা ৪২ — ট্যাপ করে শুনুন)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  সব হারাকাত, মাদ্দ, তানউইন ও সগিরা চিহ্নের সম্মিলিত অনুশীলন ছন্দ
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakArabic('أَ إِ أُ ، آ إِيْ أُوْ ، أَنْ إِنْ أُنْ')}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" /> ছন্দ শুনুন
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {HARAKAT_POEM_LINES.map((line, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => speakArabic(line.ar)}
                  className={`p-3.5 rounded-xl border text-left space-y-1.5 cursor-pointer transition active:scale-[0.98] ${
                    isDay
                      ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-500'
                      : 'bg-[#0a2129] border-teal-800/70 hover:border-emerald-400'
                  }`}
                >
                  <div className="font-arabic text-2xl font-bold text-emerald-800 dark:text-emerald-200 dir-rtl text-right flex items-center justify-between">
                    <Volume2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{line.ar}</span>
                  </div>
                  <div className="text-xs font-extrabold text-slate-900 dark:text-white">{line.bn}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">{line.descBn}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 12 Writing Strokes */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                আরবী অক্ষর লেখার ১২টি মৌলিক রেখা (পৃষ্ঠা ১৬)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                এই ১২টি সরল জ্যামিতিক রেখা দিয়েই সমগ্র ২৯টি আরবী অক্ষর এবং তাদের যুক্ত রূপ লেখা যায়
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {WRITING_STROKES_12.map((stroke) => (
                <div
                  key={stroke.id}
                  className={`p-3.5 rounded-xl border space-y-2 ${
                    isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0a2028] border-teal-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10.5px] font-bold text-amber-700 dark:text-amber-300">
                        রেখা {stroke.id} · {stroke.nameEn}
                      </span>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {stroke.nameBn}
                      </h4>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-amber-600/15 border border-amber-500/30 flex items-center justify-center font-arabic text-2xl font-bold text-amber-800 dark:text-amber-200 shrink-0">
                      {stroke.symbol}
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{stroke.descBn}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">গঠিত অক্ষর:</span>
                    {stroke.examples.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => speakArabic(ex)}
                        className={`px-2 py-0.5 rounded-lg border font-arabic text-base font-bold cursor-pointer ${
                          isDay
                            ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-400'
                            : 'bg-[#07181f] border-teal-800 text-emerald-200 hover:border-emerald-500'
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

          {/* 29 Letters Constructed from 12 Strokes Formula (p. 16) */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                ১২ রেখায় ২৯টি আরবী অক্ষর গঠনের সূত্র (পৃষ্ঠা ১৬)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                লেখার অভ্যাস গড়তে কোন কোন রেখা যুক্ত করে প্রতিটি অক্ষর তৈরি হয়
              </p>
            </div>
            <div className="space-y-2">
              {LETTER_STROKE_FORMULAS.map((row) => (
                <div
                  key={row.groupBn}
                  className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#0a2028] border-teal-900/50'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">{row.groupBn}</div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{row.formulaBn}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 dir-rtl shrink-0">
                    {row.letters.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => speakArabic(ch)}
                        className={`px-2 py-0.5 rounded-lg border font-arabic text-base font-bold cursor-pointer ${
                          isDay
                            ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
                            : 'bg-[#07181f] border-teal-800 text-emerald-200 hover:border-emerald-400'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: PRACTICAL 16 SURAHS & DUAS TAJWEED LAB                         */}
      {/* ===================================================================== */}
      {modeTab === 'surahs' && (
        <div className="space-y-4">
          {/* Surah Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {SURAH_PRACTICE_UNITS.map((unit) => {
              const active = unit.id === selectedSurahUnit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedSurahUnitId(unit.id);
                    setSelectedSurahWordKey(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer border ${
                    active
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-[#081b22] border-teal-900/60 text-slate-300 hover:bg-[#0e2a35]'
                  }`}
                >
                  {unit.order}. {unit.surahNameBn}
                </button>
              );
            })}
          </div>

          {/* Interactive Rule Filter Legend Strip */}
          <div
            className={`p-3 rounded-2xl border flex flex-wrap items-center gap-1.5 text-[11px] font-bold ${
              isDay ? 'bg-white border-slate-200 text-slate-700' : 'bg-[#071920] border-teal-900/60 text-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setSurahRuleFilter('all');
              }}
              className={`px-2.5 py-1 rounded-lg border transition cursor-pointer whitespace-nowrap shrink-0 ${
                surahRuleFilter === 'all'
                  ? 'bg-[#006747] text-white border-[#006747]'
                  : isDay
                  ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  : 'bg-[#091d25] border-teal-900/50 text-slate-300'
              }`}
            >
              সব নিয়ম
            </button>
            {(['heavy', 'madd', 'ghunnah', 'ikhfa', 'idgham', 'qalqalah', 'izhar', 'waqf'] as const).map((cat) => {
              const st = RULE_CATEGORY_STYLE[cat];
              const active = surahRuleFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setSurahRuleFilter(active ? 'all' : cat);
                  }}
                  className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-700 text-white border-amber-700'
                      : isDay
                      ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-[#091d25] border-teal-900/50 text-slate-300'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full shrink-0 ${active ? 'bg-white' : st.dotColor}`} />
                  <span>{st.labelBn}</span>
                </button>
              );
            })}
          </div>

          {/* PDF Lab Pronunciation & 3SS Tip Strip */}
          <div
            className={`px-3.5 py-2.5 rounded-xl border text-xs leading-relaxed ${
              isDay
                ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
            }`}
          >
            {PDF_COURSE_OVERVIEW.practicalLabTipBn}
          </div>

          {/* Selected Surah Unit Canvas */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-teal-900/50">
              <div>
                <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  {selectedSurahUnit.surahRef}
                  {selectedSurahUnit.wordsCountBadge ? ` · ${selectedSurahUnit.wordsCountBadge}` : ''}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{selectedSurahUnit.surahNameBn}</span>
                  <span className="font-arabic text-xl text-emerald-700 dark:text-emerald-300">
                    {selectedSurahUnit.surahNameAr}
                  </span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  মূল মনোযোগ: {selectedSurahUnit.focusRuleBn}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('share');
                    setShareModalContent(buildSurahPracticeShareContent());
                  }}
                  onDownload={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setShareModalFocus('download');
                    setShareModalContent(buildSurahPracticeShareContent());
                  }}
                />
              </div>
            </div>

            <div className="space-y-4">
              {selectedSurahUnit.ayahs.map((ayah) => {
                const visibleWords =
                  surahRuleFilter === 'all'
                    ? ayah.words
                    : ayah.words.filter((w) => w.ruleCategory === surahRuleFilter);
                return (
                  <div
                    key={ayah.ayahNum}
                    className={`rounded-2xl border p-3.5 sm:p-4 space-y-3 ${
                      isDay ? 'bg-slate-50/70 border-slate-200/80' : 'bg-[#091d25] border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        আয়াত {ayah.ayahNum}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakArabic(ayah.arabicFull)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" /> আয়াত শুনুন
                      </button>
                    </div>

                    <p className="font-arabic text-right text-xl sm:text-2xl font-bold leading-loose text-slate-900 dark:text-emerald-100 dir-rtl">
                      {ayah.arabicFull}
                    </p>

                    {/* Word-by-word 2-Row Diagnostic Cards (PDF pp. 124–141 format) */}
                    {visibleWords.length === 0 ? (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                        এই আয়াতে নির্বাচিত ফিল্টারের নির্দিষ্ট শব্দ নেই — "সব নিয়ম" চাপুন।
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {visibleWords.map((w, idx) => {
                          const key = `${selectedSurahUnit.id}-${ayah.ayahNum}-${idx}`;
                          const st = RULE_CATEGORY_STYLE[w.ruleCategory];
                          const isSel = selectedSurahWordKey === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => {
                                setSelectedSurahWordKey(isSel ? null : key);
                                speakArabic(w.wordAr);
                              }}
                              className={`p-3 rounded-xl border text-left transition cursor-pointer space-y-2 ${
                                isDay ? st.borderDay : st.borderNight
                              } ${isSel ? 'ring-2 ring-emerald-500/60' : ''}`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                  <span className={`w-2 h-2 rounded-full shrink-0 ${st.dotColor}`} />
                                  <span className={`text-xs font-extrabold ${isDay ? st.textDay : st.textNight}`}>
                                    {w.tajweedRuleBn}
                                  </span>
                                  {w.threeSSNote && (
                                    <span className="text-[10px] font-bold text-orange-700 dark:text-orange-300 tabular-nums">
                                      · ৩SS ({w.threeSSNote})
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <span dir="rtl" className="font-arabic text-xl font-bold text-slate-900 dark:text-white">
                                    <TajweedArabicText
                                      text={w.wordAr}
                                      isDay={isDay}
                                      selectedLanguage={selectedLanguage}
                                    />
                                  </span>
                                  <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                </div>
                              </div>

                              {/* Row 1 (Makhraj watchouts) */}
                              <div className="pt-1.5 border-t border-slate-200/60 dark:border-teal-900/40 flex items-baseline justify-between gap-2 text-[11px]">
                                <span className="text-slate-700 dark:text-slate-300 leading-snug">
                                  <span className="font-bold opacity-75">মাখরাজ সতর্কতা: </span>
                                  {w.makhrajNoteBn}
                                </span>
                                {w.makhrajLetters && (
                                  <span className="font-arabic text-base font-bold text-amber-800 dark:text-amber-300 shrink-0 dir-rtl">
                                    {w.makhrajLetters}
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: 128 CORE WORDS (40% QURAN) & STOP SIGNS                        */}
      {/* ===================================================================== */}
      {modeTab === 'core' && (
        <div className="space-y-4">
          {/* Interactive Flashcard Mini Studio for the 128 Words */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay
                ? 'bg-gradient-to-br from-amber-50/70 via-white to-emerald-50/60 border-amber-200'
                : 'bg-gradient-to-br from-[#081d23] to-[#0a232b] border-teal-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  ১২৮টি অতি-গুরুত্বপূর্ণ শব্দ ফ্ল্যাশকার্ড (কুরআনের ৪০% = ৩১,০০০ বার!)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  অর্থ পরীক্ষা করুন — যেকোনো শব্দ ট্যাপ করলেই উচ্চারণ শুনবেন
                </p>
              </div>
              <span className="text-xs font-bold tabular-nums text-amber-800 dark:text-amber-300">
                কার্ড {flashcardIndex + 1} / {allCoreWordsFlat.length}
              </span>
            </div>

            {allCoreWordsFlat[flashcardIndex] && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white/90 dark:bg-[#07181f] border border-slate-200/80 dark:border-teal-900/60">
                <button
                  type="button"
                  onClick={() => speakArabic(allCoreWordsFlat[flashcardIndex].ar)}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <span className="font-arabic text-3xl sm:text-4xl font-bold text-emerald-700 dark:text-emerald-200 dir-rtl">
                    {allCoreWordsFlat[flashcardIndex].ar}
                  </span>
                  <Volume2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowFlashcardMeaning((p) => !p)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition ${
                      showFlashcardMeaning
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : isDay
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-amber-950/40 border-amber-600/40 text-amber-200'
                    }`}
                  >
                    {showFlashcardMeaning
                      ? `অর্থ: ${allCoreWordsFlat[flashcardIndex].bn}`
                      : 'অর্থ দেখতে ট্যাপ করুন'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowFlashcardMeaning(false);
                      setFlashcardIndex((i) => (i - 1 + allCoreWordsFlat.length) % allCoreWordsFlat.length);
                    }}
                    className="p-2 rounded-xl border border-slate-200 dark:border-teal-800 cursor-pointer hover:border-emerald-500"
                    aria-label="আগের কার্ড"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowFlashcardMeaning(false);
                      setFlashcardIndex((i) => (i + 1) % allCoreWordsFlat.length);
                    }}
                    className="p-2 rounded-xl border border-slate-200 dark:border-teal-800 cursor-pointer hover:border-emerald-500"
                    aria-label="পরের কার্ড"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowFlashcardMeaning(false);
                      setFlashcardIndex(Math.floor(Math.random() * allCoreWordsFlat.length));
                    }}
                    className="p-2 rounded-xl border border-slate-200 dark:border-teal-800 cursor-pointer hover:border-emerald-500"
                    title="যেকোনো একটি কার্ড"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3 Core Groups Tabs + Search + Grid */}
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {CORE_128_WORDS_40_PERCENT.map((g) => {
                  const active = g.id === selectedCoreGroup.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedCoreGroupId(g.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition ${
                        active
                          ? 'bg-[#006747] text-white border-[#006747]'
                          : isDay
                          ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          : 'bg-[#091e26] border-teal-900/50 text-slate-300'
                      }`}
                    >
                      {g.titleBn}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-56 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={coreSearchQuery}
                  onChange={(e) => setCoreSearchQuery(e.target.value)}
                  placeholder="১২৮ শব্দের মধ্যে খুঁজুন..."
                  className={`w-full pl-8 pr-7 py-1.5 rounded-xl border text-xs focus:outline-none ${
                    isDay
                      ? 'bg-slate-50 border-slate-200 text-slate-900 focus:border-emerald-500'
                      : 'bg-[#091e26] border-teal-800 text-white focus:border-emerald-500'
                  }`}
                />
                {coreSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setCoreSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
              {coreSearchQuery.trim()
                ? `সকল ১২৮ শব্দের মধ্যে অনুসন্ধান ফলাফল`
                : `কুরআনে ব্যবহার: ${selectedCoreGroup.totalOccurrencesBn}`}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 dir-rtl">
              {(coreSearchQuery.trim()
                ? allCoreWordsFlat.filter(
                    (w) =>
                      w.ar.includes(coreSearchQuery.trim()) ||
                      w.bn.toLowerCase().includes(coreSearchQuery.trim().toLowerCase())
                  )
                : selectedCoreGroup.words
              ).map((w, idx) => (
                <button
                  key={`${w.ar}-${idx}`}
                  type="button"
                  onClick={() => speakArabic(w.ar)}
                  className={`p-2.5 rounded-xl border text-center cursor-pointer transition active:scale-95 dir-ltr ${
                    activeAudioText === w.ar
                      ? 'border-emerald-500 bg-emerald-500/15'
                      : isDay
                      ? 'bg-slate-50/80 border-slate-200 hover:border-emerald-400'
                      : 'bg-[#091e26] border-teal-900/50 hover:border-emerald-500/60'
                  }`}
                >
                  <div className="font-arabic text-xl font-bold text-slate-900 dark:text-emerald-100 dir-rtl">
                    {w.ar}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {w.bn}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Complete Quran Stop Signs (ওয়াকফ বিরতি চিহ্ন — pp. 122–123) */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#071920] border-teal-900/60'
            }`}
          >
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                কুরআনের বিরতি চিহ্নসমূহ (ওয়াকফ চিহ্ন — পৃষ্ঠা ১২২–১২৩)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                তিলাওয়াতের সময় কোথায় থামতে হবে, কোথায় থামা নিষেধ ও কোথায় সাকতাহ হবে তার পূর্ণাঙ্গ গাইড
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {QURAN_STOP_SIGNS.map((sign) => (
                <div
                  key={sign.id}
                  className={`p-3.5 rounded-xl border space-y-2 ${
                    isDay ? 'bg-slate-50/70 border-slate-200' : 'bg-[#091e26] border-teal-900/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {sign.nameBn}
                      </h4>
                      <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        নির্দেশ: {sign.meaningBn} · {sign.nameAr}
                      </span>
                    </div>
                    <div className="min-w-[46px] h-11 px-2 rounded-xl bg-amber-600/15 border border-amber-500/30 flex items-center justify-center font-arabic text-xl font-bold text-amber-800 dark:text-amber-200 shrink-0">
                      {sign.symbol}
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{sign.actionBn}</p>
                  {sign.exampleAr && (
                    <button
                      type="button"
                      onClick={() => speakArabic(sign.exampleAr!)}
                      className={`w-full p-2 rounded-lg border text-right flex items-center justify-between gap-2 cursor-pointer ${
                        isDay ? 'bg-white border-slate-200' : 'bg-[#07181f] border-teal-800/70'
                      }`}
                    >
                      <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                        {sign.exampleRef}
                      </span>
                      <span className="font-arabic text-base font-bold text-slate-900 dark:text-emerald-100 dir-rtl">
                        {sign.exampleAr}
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
        </>
      )}

      {/* Share / PDF / HD Image Download Modal */}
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
