import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Flame,
  Gamepad2,
  GitBranch,
  Layers,
  Languages,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { playArabicVoice, soundHaptics, VoiceGender } from '../utils/audioHaptics';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { Word320Entry } from '../data/orthoQuranDataTypes';
import { TOP_320_QURAN_WORDS } from '../data/orthoQuran320WordsData';
import { ARABIC_49_ROOTS_DATA } from '../data/orthoQuranRootsData';
import {
  ALLAH_27_NAMES_ROOTS,
  BN_AR_VOCAB_FAMILIES,
  GRAMMAR_SECTION_DATA,
  MULTI_LETTER_DECODER_EXAMPLES,
  ONE_LETTER_GRAMMAR_KEYS,
  ORTHO_BOOK_META,
  PREPOSITION_GROUPS,
  PROPER_NOUNS_AND_COSMOS,
} from '../data/orthoQuranVocabData';
import {
  ORTHO_COURSE_OVERVIEW,
  ORTHO_GRAMMAR_QUIZ_BANK,
  VERB_FORMS_GUIDE,
} from '../data/orthoQuranEnrichmentData';
import {
  NAMAZ_WORD_BY_WORD_UNITS,
  ORTHO_6_SURAHS,
  RABBANA_AYAH_DATA,
} from '../data/orthoQuranSurahNamazData';

interface OrthoQuranViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled: boolean;
  voiceGender: VoiceGender;
}

type OrthoSubTab = 'words320' | 'roots49' | 'bnar' | 'grammar' | 'surahs' | 'namaz';
type WordTierFilter = 'top19' | '1_100' | '101_200' | '201_320' | 'all';
type WordStatusFilter = 'all' | 'remaining' | 'mastered';
type WordStudyMode = 'grid' | 'flashcard' | 'quiz';
type PosFilter = 'all' | 'n' | 'v' | 'p' | 'pn';
type BnArSubSection = 'families' | 'names27' | 'cosmos';
type RootVolFilter = 'all' | 'vol1' | 'vol2';

const MASTERED_320_STORAGE_KEY = 'noor_ortho_quran_mastered_320';
const MASTERED_49_ROOTS_STORAGE_KEY = 'noor_ortho_quran_mastered_49_roots';
const COMPLETED_UNITS_STORAGE_KEY = 'noor_ortho_quran_completed_units';

const POS_LABEL_BN: Record<Word320Entry['pos'], string> = {
  n: 'বিশেষ্য',
  v: 'ক্রিয়া',
  p: 'অব্যয়',
  pn: 'সর্বনাম',
  adj: 'বিশেষণ',
};

interface SpatialPrepNode {
  id: string;
  ar: string;
  bn: string;
  count: string;
  x: number;
  y: number;
  descBn: string;
}

const SPATIAL_RADAR_NODES: SpatialPrepNode[] = [
  { id: 'fawqa', ar: 'فَوْقَ', bn: 'শূন্যে উপরে', count: '৪১', x: 160, y: 28, descBn: 'স্পর্শ ছাড়াই মাথার ওপরে বা ঊর্ধ্বে' },
  { id: 'ala', ar: 'عَلٰى', bn: 'স্পর্শে উপরে', count: '১৪৪৫', x: 160, y: 74, descBn: 'কোনো কিছুর পৃষ্ঠের ওপর স্পর্শ করে থাকা' },
  { id: 'fi', ar: 'فِيْ', bn: 'ভেতরে / মধ্যে', count: '১৭০১', x: 160, y: 132, descBn: 'কোনো স্থান বা সীমানার অভ্যন্তরে' },
  { id: 'tahta', ar: 'تَحْتَ', bn: 'নিচে / তলদেশে', count: '৫১', x: 160, y: 228, descBn: 'কোনো কিছুর নিচে বা তলদেশে' },
  { id: 'min', ar: 'مِنْ', bn: 'হতে / থেকে', count: '৩২২৬', x: 46, y: 132, descBn: 'উৎস বা কোনো স্থান থেকে বের হয়ে যাওয়া' },
  { id: 'ila', ar: 'إِلٰى', bn: 'দিকে / পর্যন্ত', count: '৭৪২', x: 274, y: 132, descBn: 'গন্তব্যের দিকে অগ্রসর বা অভিমুখী হওয়া' },
  { id: 'amama', ar: 'أَمَامَ', bn: 'সামনে / সম্মুখে', count: '৩১', x: 246, y: 66, descBn: 'দৃষ্টিসীমার ঠিক সম্মুখভাগে' },
  { id: 'khalfa', ar: 'خَلْفَ', bn: 'পিছনে / পশ্চাতে', count: '১৭', x: 74, y: 196, descBn: 'পিছন দিকে বা অনুপস্থিতিতে' },
  { id: 'hawla', ar: 'حَوْلَ', bn: 'চারদিকে ঘিরে', count: '৮', x: 246, y: 196, descBn: 'কেন্দ্রের চারপাশ ঘিরে থাকা' },
];

export const OrthoQuranView: React.FC<OrthoQuranViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled,
  voiceGender,
}) => {
  const isDay = themeMode === 'day';

  const [subTab, setSubTab] = useState<OrthoSubTab>('words320');
  const [globalQuery, setGlobalQuery] = useState('');
  const [activeAudioText, setActiveAudioText] = useState<string | null>(null);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(5);
  const [showCourseGuide, setShowCourseGuide] = useState<boolean>(false);

  // Tab 1: 320 Words + Flashcard + Interactive Quiz Studio
  const [tierFilter, setTierFilter] = useState<WordTierFilter>('top19');
  const [wordStatusFilter, setWordStatusFilter] = useState<WordStatusFilter>('all');
  const [posFilter, setPosFilter] = useState<PosFilter>('all');
  const [expandedWordRank, setExpandedWordRank] = useState<number | null>(1);
  const [wordStudyMode, setWordStudyMode] = useState<WordStudyMode>('grid');
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [flashcardRevealed, setFlashcardRevealed] = useState(false);
  const [flashcardSeed, setFlashcardSeed] = useState(0);

  // Quiz Challenge state
  const [quizQuestionIdx, setQuizQuestionIdx] = useState(0);
  const [quizPickedOption, setQuizPickedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0, streak: 0 });

  const [masteredRanks, setMasteredRanks] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(MASTERED_320_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {}
    return [];
  });

  // Tab 2: 49 Roots Explorer, Mastery, Volume Filter & Root Challenge Quiz
  const [selectedRootId, setSelectedRootId] = useState<string>(ARABIC_49_ROOTS_DATA[0].id);
  const [highlightedDerivedIdx, setHighlightedDerivedIdx] = useState<number>(0);
  const [rootVolFilter, setRootVolFilter] = useState<RootVolFilter>('all');
  const [rootModeTab, setRootModeTab] = useState<'explore' | 'quiz'>('explore');
  const [rootQuizIdx, setRootQuizIdx] = useState(0);
  const [rootQuizPicked, setRootQuizPicked] = useState<number | null>(null);
  const [rootQuizScore, setRootQuizScore] = useState({ correct: 0, total: 0, streak: 0 });
  const [masteredRootIds, setMasteredRootIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(MASTERED_49_ROOTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {}
    return [];
  });

  // Tab 3: Bangla-Arabic Cognates & 27 Names
  const [bnArSection, setBnArSection] = useState<BnArSubSection>('families');
  const [bnArVolFilter, setBnArVolFilter] = useState<'all' | 1 | 2>('all');

  // Tab 4: 1-Letter Keys, Decoder, Spatial Preposition Radar & Grammar + Grammar Quick Quiz
  const [decoderIdx, setDecoderIdx] = useState<number>(0);
  const [activeDecoderPartIdx, setActiveDecoderPartIdx] = useState<number | null>(0);
  const [selectedPrepGroupId, setSelectedPrepGroupId] = useState<string>(PREPOSITION_GROUPS[0].id);
  const [activeRadarNodeId, setActiveRadarNodeId] = useState<string>('fi');
  const [activeWordOrderIdx, setActiveWordOrderIdx] = useState<number>(0);
  const [grammarQuizIdx, setGrammarQuizIdx] = useState<number>(0);
  const [grammarQuizPicked, setGrammarQuizPicked] = useState<number | null>(null);
  const [grammarQuizScore, setGrammarQuizScore] = useState({ correct: 0, total: 0 });

  // Tab 5 & 6: Rabbana Stage Illuminator, 6 Word-by-Word Surahs & Namaz Posture Stepper
  const [rabbanaStageIdx, setRabbanaStageIdx] = useState<number>(4);
  const [activeRabbanaTokenIdx, setActiveRabbanaTokenIdx] = useState<number | null>(null);
  const [selectedSurahId, setSelectedSurahId] = useState<string>(ORTHO_6_SURAHS[0].id);
  const [quizHideAllMeanings, setQuizHideAllMeanings] = useState<boolean>(false);
  const [revealedTokens, setRevealedTokens] = useState<Record<string, boolean>>({});
  const [selectedNamazId, setSelectedNamazId] = useState<string>(NAMAZ_WORD_BY_WORD_UNITS[0].id);
  const [completedUnitIds, setCompletedUnitIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(COMPLETED_UNITS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {}
    return [];
  });

  // Share / Download Modal
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');

  const speakArabic = (text: string) => {
    if (!text) return;
    if (soundEnabled) soundHaptics.playTap();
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

  const toggleMasteredRank = (rank: number, forceTrue = false) => {
    if (soundEnabled && !forceTrue) soundHaptics.playTap();
    setMasteredRanks((prev) => {
      if (forceTrue && prev.includes(rank)) return prev;
      const next = prev.includes(rank) ? prev.filter((r) => r !== rank) : [...prev, rank];
      try {
        localStorage.setItem(MASTERED_320_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleMasteredRoot = (rootId: string, forceTrue = false) => {
    if (soundEnabled && !forceTrue) soundHaptics.playTap();
    setMasteredRootIds((prev) => {
      if (forceTrue && prev.includes(rootId)) return prev;
      const next = prev.includes(rootId) ? prev.filter((r) => r !== rootId) : [...prev, rootId];
      try {
        localStorage.setItem(MASTERED_49_ROOTS_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleCompletedUnit = (unitId: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setCompletedUnitIds((prev) => {
      const next = prev.includes(unitId) ? prev.filter((u) => u !== unitId) : [...prev, unitId];
      try {
        localStorage.setItem(COMPLETED_UNITS_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Next unmastered word for quick Resume CTA
  const nextUnmasteredWord = useMemo(
    () => TOP_320_QURAN_WORDS.find((w) => !masteredRanks.includes(w.rank)) || TOP_320_QURAN_WORDS[0],
    [masteredRanks]
  );

  // Per-tier telemetry for 320 words
  const tierTelemetry = useMemo(() => {
    const calc = (minRank: number, maxRank: number) => {
      const slice = TOP_320_QURAN_WORDS.filter((w) => w.rank >= minRank && w.rank <= maxRank);
      const done = slice.filter((w) => masteredRanks.includes(w.rank)).length;
      return { done, total: slice.length, pct: slice.length ? Math.round((done / slice.length) * 100) : 0 };
    };
    return {
      top19: calc(1, 19),
      tier100: calc(1, 100),
      tier200: calc(101, 200),
      tier320: calc(201, 320),
    };
  }, [masteredRanks]);

  // Filtered 320 Words
  const filtered320Words = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return TOP_320_QURAN_WORDS.filter((w) => {
      if (!q) {
        if (tierFilter === 'top19' && w.rank > 19) return false;
        if (tierFilter === '1_100' && w.rank > 100) return false;
        if (tierFilter === '101_200' && (w.rank < 101 || w.rank > 200)) return false;
        if (tierFilter === '201_320' && w.rank < 201) return false;
      }
      if (posFilter !== 'all' && w.pos !== posFilter) return false;
      const isMastered = masteredRanks.includes(w.rank);
      if (wordStatusFilter === 'remaining' && isMastered) return false;
      if (wordStatusFilter === 'mastered' && !isMastered) return false;
      if (!q) return true;
      return (
        w.ar.includes(q) ||
        w.meaningBn.toLowerCase().includes(q) ||
        w.exampleAr.includes(q) ||
        w.exampleTransBn.toLowerCase().includes(q) ||
        String(w.rank) === q
      );
    });
  }, [tierFilter, posFilter, wordStatusFilter, masteredRanks, globalQuery]);

  // Flashcard / Quiz deck
  const flashcardDeck = useMemo(() => {
    const arr = [...filtered320Words];
    if (flashcardSeed === 0) return arr;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 37 + flashcardSeed * 13) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [filtered320Words, flashcardSeed]);

  const currentFlashcard =
    flashcardDeck.length > 0 ? flashcardDeck[flashcardIdx % flashcardDeck.length] : null;

  // Quiz Question Generator (deterministic per question index + deck)
  const currentQuizData = useMemo(() => {
    const source = flashcardDeck.length >= 4 ? flashcardDeck : TOP_320_QURAN_WORDS;
    const target = source[quizQuestionIdx % source.length];
    const distractors: Word320Entry[] = [];
    const pool = TOP_320_QURAN_WORDS;
    let offset = (target.rank * 7 + quizQuestionIdx * 11) % pool.length;
    while (distractors.length < 3) {
      const cand = pool[offset % pool.length];
      if (cand.rank !== target.rank && !distractors.some((d) => d.meaningBn === cand.meaningBn) && cand.meaningBn !== target.meaningBn) {
        distractors.push(cand);
      }
      offset += 13;
    }
    const rawOptions = [
      { meaningBn: target.meaningBn, isCorrect: true },
      ...distractors.map((d) => ({ meaningBn: d.meaningBn, isCorrect: false })),
    ];
    const shift = (target.rank + quizQuestionIdx) % 4;
    const options = [...rawOptions.slice(shift), ...rawOptions.slice(0, shift)];
    return { target, options };
  }, [flashcardDeck, quizQuestionIdx]);

  // Filtered 49 Roots
  const filteredRoots = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return ARABIC_49_ROOTS_DATA.filter((r) => {
      if (!q) {
        if (rootVolFilter === 'vol1' && r.num > 15) return false;
        if (rootVolFilter === 'vol2' && r.num <= 15) return false;
        return true;
      }
      return (
        r.rootLetters.includes(q) ||
        r.rootNamesBn.toLowerCase().includes(q) ||
        r.coreMeaningBn.toLowerCase().includes(q) ||
        r.derived.some(
          (d) =>
            d.ar.includes(q) ||
            d.meaningBn.toLowerCase().includes(q) ||
            d.exampleTransBn.toLowerCase().includes(q)
        )
      );
    });
  }, [globalQuery, rootVolFilter]);

  // Root Quiz Generator from the 49 roots
  const currentRootQuiz = useMemo(() => {
    const pool = filteredRoots.length >= 4 ? filteredRoots : ARABIC_49_ROOTS_DATA;
    const target = pool[rootQuizIdx % pool.length];
    const distractors: typeof ARABIC_49_ROOTS_DATA = [];
    let off = (target.num * 5 + rootQuizIdx * 9) % ARABIC_49_ROOTS_DATA.length;
    while (distractors.length < 3) {
      const cand = ARABIC_49_ROOTS_DATA[off % ARABIC_49_ROOTS_DATA.length];
      if (
        cand.id !== target.id &&
        cand.coreMeaningBn !== target.coreMeaningBn &&
        !distractors.some((d) => d.coreMeaningBn === cand.coreMeaningBn)
      ) {
        distractors.push(cand);
      }
      off += 7;
    }
    const rawOpts = [
      { label: target.coreMeaningBn, isCorrect: true, derivedSample: target.derived[0]?.ar || '' },
      ...distractors.map((d) => ({ label: d.coreMeaningBn, isCorrect: false, derivedSample: d.derived[0]?.ar || '' })),
    ];
    const shift = (target.num + rootQuizIdx) % 4;
    const options = [...rawOpts.slice(shift), ...rawOpts.slice(0, shift)];
    return { target, options };
  }, [filteredRoots, rootQuizIdx]);

  const selectedRoot = useMemo(
    () =>
      filteredRoots.find((r) => r.id === selectedRootId) ||
      ARABIC_49_ROOTS_DATA.find((r) => r.id === selectedRootId) ||
      filteredRoots[0] ||
      ARABIC_49_ROOTS_DATA[0],
    [filteredRoots, selectedRootId]
  );

  const selectedRootGlobalIdx = useMemo(
    () => ARABIC_49_ROOTS_DATA.findIndex((r) => r.id === selectedRoot?.id),
    [selectedRoot]
  );

  // Filtered Bn-Ar Families
  const filteredBnArFamilies = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    return BN_AR_VOCAB_FAMILIES.filter((f) => {
      if (bnArVolFilter !== 'all' && f.volume !== bnArVolFilter) return false;
      if (!q) return true;
      return (
        f.banglaWord.toLowerCase().includes(q) ||
        (f.hintBn && f.hintBn.toLowerCase().includes(q)) ||
        f.forms.some((fm) => fm.ar.includes(q) || fm.meaningBn.toLowerCase().includes(q))
      );
    });
  }, [bnArVolFilter, globalQuery]);

  const selectedSurah = useMemo(
    () => ORTHO_6_SURAHS.find((s) => s.id === selectedSurahId) || ORTHO_6_SURAHS[0],
    [selectedSurahId]
  );

  const selectedNamazIdx = useMemo(
    () => Math.max(0, NAMAZ_WORD_BY_WORD_UNITS.findIndex((u) => u.id === selectedNamazId)),
    [selectedNamazId]
  );
  const selectedNamazUnit = NAMAZ_WORD_BY_WORD_UNITS[selectedNamazIdx] || NAMAZ_WORD_BY_WORD_UNITS[0];

  const currentRabbanaStage = RABBANA_AYAH_DATA.stages[rabbanaStageIdx] || RABBANA_AYAH_DATA.stages[4];
  const activeRadarNode =
    SPATIAL_RADAR_NODES.find((n) => n.id === activeRadarNodeId) || SPATIAL_RADAR_NODES[2];

  const handleMilestoneClick = (idx: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveMilestoneIdx(idx);
    if (idx === 0) {
      setSubTab('words320');
      setTierFilter('top19');
    } else if (idx === 1) {
      setSubTab('grammar');
    } else if (idx === 2) {
      setSubTab('bnar');
    } else if (idx === 3) {
      setSubTab('words320');
      setTierFilter('101_200');
    } else if (idx === 4) {
      setSubTab('words320');
      setTierFilter('201_320');
    } else {
      setSubTab('roots49');
    }
  };

  const buildShareContent = (): ShareableContent => {
    if (subTab === 'roots49' && selectedRoot) {
      const derivedLines = selectedRoot.derived
        .map(
          (d) =>
            `• ${d.ar} (${d.meaningBn}) — ${d.count} বার\n  উদাহরণ: ${d.exampleAr}\n  অনুবাদ: ${d.exampleTransBn} [${d.ref}]`
        )
        .join('\n\n');
      return {
        id: `ortho-root-${selectedRoot.id}`,
        badge: `শব্দমূল #${selectedRoot.num} · ${selectedRoot.totalCount} বার`,
        title: `${selectedRoot.rootLetters} (${selectedRoot.rootNamesBn})`,
        subtitle: `মূল অর্থ: ${selectedRoot.coreMeaningBn}`,
        body: derivedLines,
        fileNamePrefix: `Quran-Root-${selectedRoot.num}`,
      };
    }

    if (subTab === 'surahs' || subTab === 'namaz') {
      const unit = subTab === 'surahs' ? selectedSurah : selectedNamazUnit;
      const lines = unit.segments
        .map(
          (seg) =>
            `${seg.arabicFull}\nঅর্থ: ${seg.translationBn}\nশব্দার্থ: ${seg.tokens
              .map((t) => `${t.ar} (${t.bn})`)
              .join(' · ')}`
        )
        .join('\n\n');
      return {
        id: `ortho-unit-${unit.id}`,
        badge: unit.refBn,
        title: unit.titleBn,
        subtitle: unit.introBn,
        body: lines,
        fileNamePrefix: `Ortho-Quran-${unit.id}`,
      };
    }

    const topLines = TOP_320_QURAN_WORDS.slice(0, 50)
      .map((w) => `${w.rank}. ${w.ar} — ${w.meaningBn} (${w.count}× | ${w.cumPercent})`)
      .join('\n');
    return {
      id: 'ortho-quran-course',
      badge: ORTHO_BOOK_META.authorBn,
      title: ORTHO_BOOK_META.titleBn,
      subtitle: '৩২০ শীর্ষ শব্দ (৭৫%), বাংলা-আরবি শব্দ ও ৪৯ শব্দমূল (৮০% কুরআন অনুবাদ)',
      body: `মাইলফলক:\n${ORTHO_BOOK_META.milestones
        .map((m) => `• ${m.label}: ${m.pct}% (${m.covered.toLocaleString('bn-BD')} শব্দ)`)
        .join('\n')}`,
      fullDocumentText: `${ORTHO_BOOK_META.titleBn}\n${ORTHO_BOOK_META.authorBn}\n\nশীর্ষ ৫০ শব্দ:\n${topLines}`,
      fileNamePrefix: 'Ortho-Bujhe-Quran-Pori',
    };
  };

  const masteredPct = Math.round((masteredRanks.length / TOP_320_QURAN_WORDS.length) * 100);
  const activeMilestone = ORTHO_BOOK_META.milestones[activeMilestoneIdx];
  const gaugeRadius = 32;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeDashOffset = gaugeCircumference * (1 - activeMilestone.pct / 100);

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* =================================================================== */}
      {/* ILLUMINATED COURSE DASHBOARD: SVG COVERAGE GAUGE + 6-NODE TIMELINE  */}
      {/* =================================================================== */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
          isDay
            ? 'bg-gradient-to-br from-[#fafdfb] via-white to-[#fdf9ef] border-emerald-200/80'
            : 'bg-gradient-to-br from-[#061c22] via-[#051419] to-[#0b232a] border-teal-800/70'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* SVG Live Coverage Radial Arc + Book Headline */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 80 80" className="w-20 h-20 -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r={gaugeRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className={isDay ? 'text-slate-200' : 'text-teal-950'}
                />
                <circle
                  cx="40"
                  cy="40"
                  r={gaugeRadius}
                  fill="none"
                  stroke="url(#orthoArcGrad)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  strokeDashoffset={gaugeDashOffset}
                  style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
                <defs>
                  <linearGradient id="orthoArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-sm font-extrabold tabular-nums text-emerald-700 dark:text-amber-300 leading-none">
                  {activeMilestone.pct}%
                </span>
                <span className="text-[9px] font-bold text-slate-500 dark:text-teal-300 mt-0.5">
                  কুরআন
                </span>
              </div>
            </div>

            <div className="min-w-0 space-y-1">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-amber-100 leading-snug">
                {ORTHO_BOOK_META.titleBn}
              </h3>
              <p className="text-[11.5px] font-medium text-slate-600 dark:text-teal-300">
                {ORTHO_BOOK_META.authorBn} · মোট ৭৭,৪২৯ শব্দ
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                <span>
                  {activeMilestone.covered.toLocaleString('bn-BD')} শব্দ ({activeMilestone.pct}%) কভারেজ
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-amber-700 dark:text-amber-300">
                  আয়ত্ত {masteredRanks.length}/৩২০ ({masteredPct}%)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setSubTab('words320');
                setWordStatusFilter('remaining');
                setWordStudyMode('flashcard');
                setFlashcardIdx(0);
                setFlashcardRevealed(false);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-[#006A4E] hover:bg-emerald-700 text-white text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1"
            >
              <span>অনুশীলন: #{nextUnmasteredWord.rank}</span>
              <ChevronRight className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShowCourseGuide((p) => !p);
              }}
              className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                showCourseGuide
                  ? 'bg-amber-700 text-white border-amber-700'
                  : isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-500'
                  : 'bg-[#081b22] border-teal-800 text-amber-200 hover:border-amber-500'
              }`}
            >
              {showCourseGuide ? 'নির্দেশিকা বন্ধ' : 'বই ও কোর্স নির্দেশিকা'}
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('share');
                setShareModalContent(buildShareContent());
              }}
              onDownload={() => {
                if (soundEnabled) soundHaptics.playTap();
                setShareModalFocus('download');
                setShareModalContent(buildShareContent());
              }}
            />
          </div>
        </div>

        {/* Expandable Book Methodology, Royal-We Rule & 12 Scholarly References (PDF pp. 2-15 & p. 65) */}
        {showCourseGuide && (
          <div className="pt-3 border-t border-emerald-200/70 dark:border-teal-800/70 space-y-3.5 animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  {ORTHO_COURSE_OVERVIEW.titleBn}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {ORTHO_COURSE_OVERVIEW.authorBn} · {ORTHO_COURSE_OVERVIEW.editionBn}
                </p>
              </div>
              <span className="text-[10.5px] font-bold text-amber-800 dark:text-amber-300 shrink-0">
                {ORTHO_COURSE_OVERVIEW.publisherBn}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {ORTHO_COURSE_OVERVIEW.stats.map((st) => (
                <div
                  key={st.labelBn}
                  className={`p-2.5 rounded-xl border space-y-0.5 ${
                    isDay ? 'bg-white/90 border-slate-200/80' : 'bg-[#07181f] border-teal-900/60'
                  }`}
                >
                  <div className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">{st.labelBn}</div>
                  <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    {st.valueBn}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{st.detailBn}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              <div
                className={`p-3 rounded-xl border space-y-1.5 ${
                  isDay ? 'bg-white/90 border-slate-200' : 'bg-[#07181f] border-teal-900/60'
                }`}
              >
                <h4 className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  গবেষণালব্ধ ৪-ধাপ শিক্ষা পদ্ধতি (প্রাককথা থেকে)
                </h4>
                <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                  {ORTHO_COURSE_OVERVIEW.methodologyPointsBn.map((pt, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div
                  className={`p-3 rounded-xl border space-y-1 ${
                    isDay ? 'bg-amber-50/70 border-amber-200/80' : 'bg-[#081c23] border-amber-700/40'
                  }`}
                >
                  <h4 className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                    কুরআন অনুবাদে ‘আমরা / আমি’ (সম্মানসূচক বহুবচন) নীতি
                  </h4>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">
                    {ORTHO_COURSE_OVERVIEW.royalWeRuleBn}
                  </p>
                </div>

                <div
                  className={`p-3 rounded-xl border space-y-1.5 ${
                    isDay ? 'bg-white/90 border-slate-200' : 'bg-[#07181f] border-teal-900/60'
                  }`}
                >
                  <h4 className="text-xs font-extrabold text-slate-800 dark:text-white">
                    তথ্যসূত্র ও প্রামাণ্য তাফসীর (গ্রন্থপঞ্জি)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px] text-slate-600 dark:text-slate-300">
                    {ORTHO_COURSE_OVERVIEW.referencesBn.map((ref) => (
                      <div key={ref.titleBn} className="leading-snug">
                        <span className="font-bold text-emerald-700 dark:text-emerald-300">{ref.titleBn}:</span>{' '}
                        {ref.detailBn}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Connected 6-Node Interactive Milestone Timeline */}
        <div className="relative pt-1">
          <div className="flex items-stretch gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {ORTHO_BOOK_META.milestones.map((ms, idx) => {
              const active = activeMilestoneIdx === idx;
              const passed = idx <= activeMilestoneIdx;
              return (
                <button
                  key={ms.label}
                  type="button"
                  onClick={() => handleMilestoneClick(idx)}
                  className={`flex-1 min-w-[116px] px-3 py-2 rounded-xl border text-left transition-all duration-200 cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#006A4E] text-white border-[#006A4E] shadow-xs -translate-y-0.5'
                      : passed
                      ? isDay
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 hover:border-emerald-400'
                        : 'bg-[#08242b] border-emerald-800/70 text-emerald-100 hover:border-emerald-500'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                      : 'bg-[#07181f] border-teal-900/60 text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-extrabold tabular-nums">
                    <span>ধাপ {idx + 1}</span>
                    <span className={active ? 'text-amber-200' : 'text-emerald-700 dark:text-amber-300'}>
                      {ms.pct}%
                    </span>
                  </div>
                  <div
                    className={`text-[10.5px] font-medium truncate mt-0.5 ${
                      active ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {ms.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Instant Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <input
            type="text"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            placeholder="আরবি শব্দ, বাংলা অর্থ, ৪৯ শব্দমূল (যেমন: রব, ইলম, ক্ষমা, দুনিয়া) খুঁজুন..."
            className={`w-full pl-10 pr-9 py-2.5 rounded-xl border text-xs sm:text-sm font-medium focus:outline-none transition ${
              isDay
                ? 'bg-white border-slate-200 text-slate-900 focus:border-emerald-600'
                : 'bg-[#07181f] border-teal-800 text-white focus:border-emerald-500'
            }`}
          />
          {globalQuery && (
            <button
              type="button"
              onClick={() => setGlobalQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              aria-label="অনুসন্ধান মুছুন"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 6 Creative Interactive Module Sub-Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(
          [
            { id: 'words320', icon: Sparkles, label: `৩২০ শব্দ (${masteredRanks.length}/৩২০)` },
            { id: 'roots49', icon: GitBranch, label: `৪৯ শব্দমূল (${masteredRootIds.length}/৪৯)` },
            { id: 'bnar', icon: Languages, label: `বাংলা-আরবি ও নাম (${BN_AR_VOCAB_FAMILIES.length})` },
            { id: 'grammar', icon: Compass, label: '১-বর্ণ, ফর্ম ও ব্যাকরণ' },
            { id: 'surahs', icon: BookOpen, label: 'সূরা অনুবাদ ল্যাব' },
            { id: 'namaz', icon: Volume2, label: 'নামাযে আমরা কী বলি' },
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
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition cursor-pointer border ${
                active
                  ? 'bg-[#006A4E] text-white border-[#006A4E] shadow-xs'
                  : isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  : 'bg-[#081b22] border-teal-900/60 text-slate-300 hover:bg-[#0d2a35]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* TAB 1: TOP 320 WORDS + FLASHCARD STUDIO + LIVE QUIZ CHALLENGE       */}
      {/* =================================================================== */}
      {subTab === 'words320' && (
        <div className="space-y-3.5">
          {/* Per-Tier Progress Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: 'top19', title: 'শীর্ষ ১৯ (৩৩.৫%)', stat: tierTelemetry.top19 },
                { id: '1_100', title: '১–১০০ (৫৭.৮%)', stat: tierTelemetry.tier100 },
                { id: '101_200', title: '১০১–২০০ (৬৮%)', stat: tierTelemetry.tier200 },
                { id: '201_320', title: '২০১–৩২০ (৭৫%)', stat: tierTelemetry.tier320 },
              ] as const
            ).map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setTierFilter(card.id);
                  setFlashcardIdx(0);
                }}
                className={`p-2.5 rounded-xl border text-left transition cursor-pointer space-y-1.5 ${
                  tierFilter === card.id
                    ? isDay
                      ? 'bg-emerald-50/90 border-emerald-500'
                      : 'bg-emerald-950/40 border-emerald-500'
                    : isDay
                    ? 'bg-white border-slate-200 hover:border-emerald-300'
                    : 'bg-[#081b22] border-teal-900/60 hover:border-teal-700'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                  <span className="truncate text-slate-800 dark:text-slate-100">{card.title}</span>
                  <span className="tabular-nums text-emerald-700 dark:text-emerald-300 shrink-0">
                    {card.stat.done}/{card.stat.total}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-teal-950 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(card.stat.pct, 3)}%` }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Controls Row: Tier Selector + Status Filter + POS Filter + 3-Way Study Mode Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {(
                [
                  { id: 'top19', label: 'শীর্ষ ১৯' },
                  { id: '1_100', label: '১–১০০' },
                  { id: '101_200', label: '১০১–২০০' },
                  { id: '201_320', label: '২০১–৩২০' },
                  { id: 'all', label: 'সকল ৩২০' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setTierFilter(t.id);
                    setFlashcardIdx(0);
                    setFlashcardRevealed(false);
                    setQuizQuestionIdx(0);
                    setQuizPickedOption(null);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                    tierFilter === t.id
                      ? 'bg-amber-700 text-white border-amber-700'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                      : 'bg-[#081b22] border-teal-900/50 text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  {t.label}
                </button>
              ))}

              <span className="h-4 w-px bg-slate-200 dark:bg-teal-900 mx-0.5 shrink-0" />

              {(
                [
                  { id: 'all', label: 'সব অবস্থা' },
                  { id: 'remaining', label: 'বাকি আছে' },
                  { id: 'mastered', label: 'আয়ত্ত হয়েছে' },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setWordStatusFilter(st.id);
                    setFlashcardIdx(0);
                    setFlashcardRevealed(false);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                    wordStatusFilter === st.id
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400'
                      : 'bg-[#06151b] border-teal-900/50 text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap shrink-0">
              <select
                value={posFilter}
                onChange={(e) => {
                  setPosFilter(e.target.value as PosFilter);
                  setFlashcardIdx(0);
                  setQuizQuestionIdx(0);
                  setQuizPickedOption(null);
                }}
                aria-label="পদ অনুসারে ফিল্টার"
                className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer focus:outline-none ${
                  isDay
                    ? 'bg-white border-slate-200 text-slate-700'
                    : 'bg-[#081b22] border-teal-800 text-slate-200'
                }`}
              >
                <option value="all">সকল পদ</option>
                <option value="n">বিশেষ্য (n)</option>
                <option value="v">ক্রিয়া (v)</option>
                <option value="p">অব্যয় (p)</option>
                <option value="pn">সর্বনাম (pn)</option>
              </select>

              <div
                className={`inline-flex items-center p-0.5 rounded-xl border ${
                  isDay ? 'bg-slate-100 border-slate-200' : 'bg-[#051318] border-teal-900'
                }`}
              >
                {(
                  [
                    { id: 'grid', icon: Layers, label: 'তালিকা' },
                    { id: 'flashcard', icon: Sparkles, label: 'ফ্ল্যাশকার্ড' },
                    { id: 'quiz', icon: Gamepad2, label: 'কুইজ' },
                  ] as const
                ).map((m) => {
                  const MIcon = m.icon;
                  const active = wordStudyMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setWordStudyMode(m.id);
                        setFlashcardRevealed(false);
                        setQuizPickedOption(null);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer transition ${
                        active
                          ? 'bg-[#006A4E] text-white shadow-xs'
                          : isDay
                          ? 'text-slate-600 hover:text-slate-900'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <MIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* MODE A: Interactive Quiz Challenge */}
          {wordStudyMode === 'quiz' && (
            <div
              className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                isDay
                  ? 'bg-gradient-to-br from-white via-[#fafdfb] to-amber-50/40 border-emerald-200'
                  : 'bg-gradient-to-br from-[#071c23] via-[#06171e] to-[#0c2329] border-teal-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3 font-bold tabular-nums">
                  <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                    <Award className="w-4 h-4 shrink-0" /> স্কোর: {quizScore.correct}/{quizScore.total}
                  </span>
                  <span className="text-amber-700 dark:text-amber-300 flex items-center gap-1">
                    <Flame className="w-4 h-4 shrink-0" /> ধারাবাহিকতা: {quizScore.streak}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  ক্রম #{currentQuizData.target.rank} · {POS_LABEL_BN[currentQuizData.target.pos]} ·{' '}
                  {currentQuizData.target.count}×
                </span>
              </div>

              {/* Prompt Card */}
              <div
                className={`rounded-2xl border p-5 text-center space-y-2 ${
                  isDay ? 'bg-white border-slate-200' : 'bg-[#06151b] border-teal-900/70'
                }`}
              >
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  নিচের আরবি শব্দটির সঠিক বাংলা অর্থ নির্বাচন করুন
                </div>
                <button
                  type="button"
                  onClick={() => speakArabic(currentQuizData.target.ar)}
                  className="font-arabic text-5xl sm:text-6xl font-bold text-slate-900 dark:text-amber-200 py-2 hover:text-emerald-600 cursor-pointer inline-flex items-center gap-3"
                >
                  <span>{currentQuizData.target.ar}</span>
                </button>
                <div>
                  <button
                    type="button"
                    onClick={() => speakArabic(currentQuizData.target.ar)}
                    className="px-3 py-1 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> উচ্চারণ শুনুন
                  </button>
                </div>
              </div>

              {/* 4 Meaning Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQuizData.options.map((opt, idx) => {
                  const answered = quizPickedOption !== null;
                  const picked = quizPickedOption === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setQuizPickedOption(idx);
                        if (opt.isCorrect) {
                          if (soundEnabled) soundHaptics.playTap();
                          toggleMasteredRank(currentQuizData.target.rank, true);
                          setQuizScore((s) => ({
                            correct: s.correct + 1,
                            total: s.total + 1,
                            streak: s.streak + 1,
                          }));
                        } else {
                          if (soundEnabled) soundHaptics.playTap();
                          setQuizScore((s) => ({
                            ...s,
                            total: s.total + 1,
                            streak: 0,
                          }));
                        }
                      }}
                      className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition cursor-pointer disabled:cursor-default ${
                        answered
                          ? opt.isCorrect
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : picked
                            ? 'bg-rose-600 text-white border-rose-500'
                            : isDay
                            ? 'bg-slate-50 border-slate-200 text-slate-400'
                            : 'bg-[#081b22] border-teal-950 text-slate-500'
                          : isDay
                          ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/40'
                          : 'bg-[#081b22] border-teal-800 text-slate-100 hover:border-emerald-500 hover:bg-[#0d2a34]'
                      }`}
                    >
                      <span>{opt.meaningBn}</span>
                      {answered && opt.isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {answered && picked && !opt.isCorrect && <X className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Ayah Proof & Next Question */}
              {quizPickedOption !== null && (
                <div
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-150 ${
                    isDay
                      ? 'bg-emerald-50/70 border-emerald-200 text-slate-800'
                      : 'bg-[#06181f] border-emerald-700/50 text-slate-200'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="font-arabic text-lg font-bold text-slate-900 dark:text-amber-200 dir-rtl">
                      {currentQuizData.target.exampleAr}
                    </div>
                    <div className="text-xs">
                      {currentQuizData.target.exampleTransBn} ({currentQuizData.target.ref})
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setQuizPickedOption(null);
                      setQuizQuestionIdx((q) => q + 1);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
                  >
                    <span>পরবর্তী প্রশ্ন</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* MODE B: Interactive Flashcard Practice */}
          {wordStudyMode === 'flashcard' && currentFlashcard && (
            <div
              className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                isDay
                  ? 'bg-gradient-to-br from-white to-emerald-50/60 border-emerald-200'
                  : 'bg-gradient-to-br from-[#071c23] to-[#0a242c] border-teal-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  কার্ড {(flashcardIdx % flashcardDeck.length) + 1} / {flashcardDeck.length} · ক্রম #
                  {currentFlashcard.rank} · {POS_LABEL_BN[currentFlashcard.pos]}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setFlashcardSeed((s) => s + 1);
                      setFlashcardIdx(0);
                      setFlashcardRevealed(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                      isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-800 text-slate-200'
                    }`}
                  >
                    <Shuffle className="w-3 h-3" /> এলোমেলো
                  </button>
                  <button
                    type="button"
                    onClick={() => speakArabic(currentFlashcard.ar)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> শুনুন
                  </button>
                </div>
              </div>

              <div
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setFlashcardRevealed((p) => !p);
                }}
                className={`rounded-2xl border p-6 text-center cursor-pointer transition-all duration-200 space-y-3 ${
                  isDay
                    ? 'bg-white border-slate-200 hover:border-emerald-400'
                    : 'bg-[#06151b] border-teal-900/70 hover:border-emerald-500'
                }`}
              >
                <div className="font-arabic text-5xl sm:text-6xl font-bold text-slate-900 dark:text-amber-200 py-2">
                  {currentFlashcard.ar}
                </div>
                <div className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                  কুরআনে এসেছে {currentFlashcard.count} বার · সমষ্টিগত কভারেজ {currentFlashcard.cumPercent}
                </div>

                {flashcardRevealed ? (
                  <div className="pt-3 border-t border-slate-200/70 dark:border-teal-900/60 space-y-2 animate-in fade-in duration-150">
                    <div className="text-lg sm:text-xl font-extrabold text-emerald-800 dark:text-emerald-300">
                      {currentFlashcard.meaningBn}
                    </div>
                    <div className="font-arabic text-xl text-slate-800 dark:text-white dir-rtl pt-1">
                      {currentFlashcard.exampleAr}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {currentFlashcard.exampleTransBn} ({currentFlashcard.ref})
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 dark:text-slate-500 pt-2">
                    বাংলা অর্থ ও কুরআনের উদাহরণ দেখতে কার্ডে ট্যাপ করুন
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setFlashcardIdx((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length);
                    setFlashcardRevealed(false);
                  }}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                    isDay
                      ? 'bg-white border-slate-200 text-slate-700'
                      : 'bg-[#081b22] border-teal-800 text-slate-200'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" /> পূর্ববর্তী
                </button>

                <button
                  type="button"
                  onClick={() => toggleMasteredRank(currentFlashcard.rank)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                    masteredRanks.includes(currentFlashcard.rank)
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : isDay
                      ? 'bg-white border-emerald-300 text-emerald-800'
                      : 'bg-[#091f26] border-emerald-700/60 text-emerald-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {masteredRanks.includes(currentFlashcard.rank) ? 'আয়ত্ত হয়েছে ✓' : 'আয়ত্ত হিসেবে চিহ্নিত করুন'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setFlashcardIdx((i) => (i + 1) % flashcardDeck.length);
                    setFlashcardRevealed(false);
                  }}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  পরবর্তী <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* MODE C: Clean Interactive List Grid */}
          {wordStudyMode === 'grid' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filtered320Words.map((w) => {
                const isExpanded = expandedWordRank === w.rank;
                const isMastered = masteredRanks.includes(w.rank);
                const isSpeaking = activeAudioText === w.ar || activeAudioText === w.exampleAr;
                return (
                  <div
                    key={w.rank}
                    className={`rounded-xl border p-3.5 transition space-y-2.5 ${
                      isSpeaking
                        ? isDay
                          ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                          : 'bg-emerald-950/40 border-emerald-500 shadow-sm'
                        : isMastered
                        ? isDay
                          ? 'bg-emerald-50/70 border-emerald-300'
                          : 'bg-emerald-950/25 border-emerald-600/50'
                        : isDay
                        ? 'bg-white border-slate-200 hover:border-emerald-300'
                        : 'bg-[#081b22] border-teal-900/50 hover:border-teal-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-[10.5px] font-bold tabular-nums text-slate-500 dark:text-slate-400">
                          <span>#{w.rank}</span>
                          <span aria-hidden="true">·</span>
                          <span>{POS_LABEL_BN[w.pos]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-300">
                            {w.count} বার ({w.cumPercent})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setExpandedWordRank(isExpanded ? null : w.rank);
                          }}
                          className="text-left mt-1 font-extrabold text-sm text-slate-900 dark:text-white hover:underline cursor-pointer block"
                        >
                          {w.meaningBn}
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakArabic(w.ar)}
                          className={`px-3 py-1 rounded-xl border font-arabic text-xl font-bold cursor-pointer transition ${
                            activeAudioText === w.ar
                              ? 'bg-emerald-600 text-white border-emerald-500 anim-word-glow'
                              : isDay
                              ? 'bg-amber-50/80 border-amber-200 text-slate-900 hover:border-emerald-400'
                              : 'bg-[#06151b] border-teal-800 text-amber-200 hover:border-emerald-500'
                          }`}
                          title="উচ্চারণ শুনুন"
                        >
                          {w.ar}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleMasteredRank(w.rank)}
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer transition ${
                            isMastered
                              ? 'bg-emerald-600 border-emerald-500 text-white'
                              : isDay
                              ? 'bg-slate-50 border-slate-200 text-slate-400 hover:text-emerald-600'
                              : 'bg-[#06151b] border-teal-900 text-slate-500 hover:text-emerald-400'
                          }`}
                          aria-label="আয়ত্ত চিহ্নিত করুন"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div
                      onClick={() => setExpandedWordRank(isExpanded ? null : w.rank)}
                      className={`pt-2 border-t text-xs cursor-pointer space-y-1 ${
                        isDay ? 'border-slate-100' : 'border-teal-950'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-bold text-amber-700 dark:text-amber-300 shrink-0 tabular-nums">
                          {w.ref}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakArabic(w.exampleAr);
                          }}
                          className="font-arabic text-base font-bold text-slate-900 dark:text-emerald-100 dir-rtl text-right hover:text-emerald-600 cursor-pointer"
                        >
                          {w.exampleAr}
                        </button>
                      </div>
                      {isExpanded && (
                        <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug">
                          {w.exampleTransBn}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {filtered320Words.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-500 dark:text-slate-400">
              “{globalQuery}” এর সাথে মিলিয়ে কোনো শব্দ পাওয়া যায়নি।
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: ALL 49 ROOTS + VOLUME FILTER + INTERACTIVE ROOT QUIZ        */}
      {/* =================================================================== */}
      {subTab === 'roots49' && (
        <div className="space-y-4">
          {/* Root Controls: Mode Toggle + Volume Filter + Root Mastery Progress */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              <div
                className={`inline-flex items-center p-0.5 rounded-xl border ${
                  isDay ? 'bg-slate-100 border-slate-200' : 'bg-[#051318] border-teal-900'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setRootModeTab('explore');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition ${
                    rootModeTab === 'explore'
                      ? 'bg-[#006A4E] text-white shadow-xs'
                      : isDay
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" /> মূল এক্সপ্লোরার
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setRootModeTab('quiz');
                    setRootQuizPicked(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition ${
                    rootModeTab === 'quiz'
                      ? 'bg-amber-700 text-white shadow-xs'
                      : isDay
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5" /> ৪৯ মূল কুইজ
                </button>
              </div>

              {(
                [
                  { id: 'all', label: 'সকল ৪৯ মূল' },
                  { id: 'vol1', label: '১ম খণ্ড (১–১৫)' },
                  { id: 'vol2', label: '২য় খণ্ড (১৬–৪৯)' },
                ] as const
              ).map((vf) => (
                <button
                  key={vf.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setRootVolFilter(vf.id);
                    setRootQuizIdx(0);
                    setRootQuizPicked(null);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition ${
                    rootVolFilter === vf.id
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                      : 'bg-[#081b22] border-teal-900/50 text-slate-300 hover:border-emerald-500'
                  }`}
                >
                  {vf.label}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums shrink-0">
              আয়ত্তকৃত মূল: {masteredRootIds.length} / ৪৯ ({Math.round((masteredRootIds.length / 49) * 100)}%)
            </div>
          </div>

          {/* ROOT QUIZ MODE */}
          {rootModeTab === 'quiz' && (
            <div
              className={`rounded-2xl border p-5 space-y-4 ${
                isDay
                  ? 'bg-gradient-to-br from-white via-[#fafdfb] to-amber-50/40 border-emerald-200'
                  : 'bg-gradient-to-br from-[#071c23] via-[#06171e] to-[#0c2329] border-teal-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3 font-bold tabular-nums">
                  <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                    <Award className="w-4 h-4 shrink-0" /> স্কোর: {rootQuizScore.correct}/{rootQuizScore.total}
                  </span>
                  <span className="text-amber-700 dark:text-amber-300 flex items-center gap-1">
                    <Flame className="w-4 h-4 shrink-0" /> ধারা: {rootQuizScore.streak}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                  মূল #{currentRootQuiz.target.num} · কুরআনে {currentRootQuiz.target.totalCount.toLocaleString('bn-BD')} বার
                </span>
              </div>

              <div
                className={`rounded-2xl border p-5 text-center space-y-2 ${
                  isDay ? 'bg-white border-slate-200' : 'bg-[#06151b] border-teal-900/70'
                }`}
              >
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  এই আরবি ত্রিবর্ণমূলটির মূল ভাবার্থ কোনটি?
                </div>
                <button
                  type="button"
                  onClick={() => speakArabic(currentRootQuiz.target.rootLetters.replace(/\s+/g, ''))}
                  className="font-arabic text-4xl sm:text-5xl font-bold text-slate-900 dark:text-amber-200 py-2 cursor-pointer inline-flex items-center gap-3 dir-rtl hover:text-emerald-600"
                >
                  {currentRootQuiz.target.rootLetters}
                </button>
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  অক্ষর: {currentRootQuiz.target.rootNamesBn} · উদাহরণ:{' '}
                  <span className="font-arabic text-base mx-1">{currentRootQuiz.target.derived[0]?.ar}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentRootQuiz.options.map((opt, idx) => {
                  const answered = rootQuizPicked !== null;
                  const picked = rootQuizPicked === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setRootQuizPicked(idx);
                        if (opt.isCorrect) {
                          if (soundEnabled) soundHaptics.playTap();
                          toggleMasteredRoot(currentRootQuiz.target.id, true);
                          setRootQuizScore((s) => ({
                            correct: s.correct + 1,
                            total: s.total + 1,
                            streak: s.streak + 1,
                          }));
                        } else {
                          if (soundEnabled) soundHaptics.playTap();
                          setRootQuizScore((s) => ({
                            ...s,
                            total: s.total + 1,
                            streak: 0,
                          }));
                        }
                      }}
                      className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition cursor-pointer disabled:cursor-default ${
                        answered
                          ? opt.isCorrect
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : picked
                            ? 'bg-rose-600 text-white border-rose-500'
                            : isDay
                            ? 'bg-slate-50 border-slate-200 text-slate-400'
                            : 'bg-[#081b22] border-teal-950 text-slate-500'
                          : isDay
                          ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/40'
                          : 'bg-[#081b22] border-teal-800 text-slate-100 hover:border-emerald-500 hover:bg-[#0d2a34]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {answered && opt.isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {answered && picked && !opt.isCorrect && <X className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {rootQuizPicked !== null && (
                <div
                  className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-150 ${
                    isDay
                      ? 'bg-emerald-50/70 border-emerald-200 text-slate-800'
                      : 'bg-[#06181f] border-emerald-700/50 text-slate-200'
                  }`}
                >
                  <div className="space-y-1 text-xs">
                    {currentRootQuiz.target.introBn && <p className="font-semibold">{currentRootQuiz.target.introBn}</p>}
                    <div className="font-arabic text-base font-bold text-slate-900 dark:text-amber-200 dir-rtl">
                      {currentRootQuiz.target.derived[0]?.exampleAr}
                    </div>
                    <div>
                      {currentRootQuiz.target.derived[0]?.exampleTransBn} [{currentRootQuiz.target.derived[0]?.ref}]
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setRootQuizPicked(null);
                      setRootQuizIdx((q) => q + 1);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
                  >
                    <span>পরবর্তী মূল</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ROOT EXPLORER MODE */}
          {rootModeTab === 'explore' && selectedRoot && (
            <div
              className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
                isDay
                  ? 'bg-gradient-to-br from-[#fafdfb] via-white to-amber-50/40 border-emerald-200'
                  : 'bg-gradient-to-br from-[#071c23] via-[#06171d] to-[#0b232a] border-teal-800'
              }`}
            >
              {/* Root Explorer Header + Quick Prev/Next Root Navigation + Mastery Button */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70 dark:border-teal-900/60">
                <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  শব্দমূল #{selectedRoot.num} / ৪৯ ({selectedRoot.num <= 15 ? '১ম খণ্ড' : '২য় খণ্ড'}) · কুরআনে{' '}
                  {selectedRoot.totalCount.toLocaleString('bn-BD')} বার
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => toggleMasteredRoot(selectedRoot.id)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer transition ${
                      masteredRootIds.includes(selectedRoot.id)
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : isDay
                        ? 'bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-50'
                        : 'bg-[#081b22] border-emerald-700/60 text-emerald-300 hover:bg-emerald-950/40'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{masteredRootIds.includes(selectedRoot.id) ? 'আয়ত্ত হয়েছে ✓' : 'আয়ত্ত চিহ্নিত'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={selectedRootGlobalIdx <= 0}
                    onClick={() => {
                      if (selectedRootGlobalIdx > 0) {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedRootId(ARABIC_49_ROOTS_DATA[selectedRootGlobalIdx - 1].id);
                        setHighlightedDerivedIdx(0);
                      }
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-40 ${
                      isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-800 text-slate-200'
                    }`}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> পূর্ববর্তী
                  </button>
                  <button
                    type="button"
                    disabled={selectedRootGlobalIdx >= ARABIC_49_ROOTS_DATA.length - 1}
                    onClick={() => {
                      if (selectedRootGlobalIdx < ARABIC_49_ROOTS_DATA.length - 1) {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedRootId(ARABIC_49_ROOTS_DATA[selectedRootGlobalIdx + 1].id);
                        setHighlightedDerivedIdx(0);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#006A4E] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  >
                    পরবর্তী <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Root-to-Branches Visual Tree */}
              <div className="flex flex-col items-center space-y-2 py-1">
                <button
                  type="button"
                  onClick={() => speakArabic(selectedRoot.rootLetters.replace(/\s+/g, ''))}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-br from-[#006A4E] to-[#047857] text-white text-center shadow-sm cursor-pointer transition hover:scale-105"
                >
                  <div className="font-arabic text-3xl sm:text-4xl font-bold dir-rtl leading-none">
                    {selectedRoot.rootLetters}
                  </div>
                  <div className="text-[11px] font-bold text-amber-200 mt-1">
                    {selectedRoot.coreMeaningBn} · {selectedRoot.rootNamesBn}
                  </div>
                </button>

                {/* Branch Connector Stems */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 28"
                  className={`w-64 h-6 ${isDay ? 'text-emerald-300' : 'text-teal-700'}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M150 0 V14" />
                  <path d="M30 14 H270" />
                  <path d="M30 14 V28 M90 14 V28 M150 14 V28 M210 14 V28 M270 14 V28" />
                </svg>

                {/* Branch Leaf Chips */}
                <div className="flex flex-wrap items-center justify-center gap-2 dir-rtl">
                  {selectedRoot.derived.map((item, idx) => {
                    const isActive = highlightedDerivedIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setHighlightedDerivedIdx(idx);
                          speakArabic(item.ar);
                        }}
                        className={`px-3 py-1.5 rounded-xl border text-center cursor-pointer transition ${
                          isActive
                            ? 'bg-amber-700 text-white border-amber-600 shadow-xs'
                            : isDay
                            ? 'bg-white border-slate-200 text-slate-900 hover:border-emerald-400'
                            : 'bg-[#081b22] border-teal-800 text-amber-100 hover:border-emerald-500'
                        }`}
                      >
                        <div className="font-arabic text-lg font-bold">{item.ar}</div>
                        <div
                          className={`text-[10px] font-sans font-bold ${
                            isActive ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {item.meaningBn.split(',')[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedRoot.introBn && (
                <p className="text-xs text-center text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
                  {selectedRoot.introBn}
                </p>
              )}

              {/* Derived Verse Proof Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {selectedRoot.derived.map((item, dIdx) => {
                  const isHighlighted = highlightedDerivedIdx === dIdx;
                  return (
                    <div
                      key={dIdx}
                      onClick={() => setHighlightedDerivedIdx(dIdx)}
                      className={`rounded-xl border p-3.5 space-y-2 transition cursor-pointer ${
                        isHighlighted
                          ? isDay
                            ? 'bg-amber-50/70 border-amber-400 shadow-xs'
                            : 'bg-emerald-950/35 border-emerald-500 shadow-xs'
                          : isDay
                          ? 'bg-white border-slate-200 hover:border-emerald-300'
                          : 'bg-[#081b22] border-teal-900/60 hover:border-teal-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                            {item.meaningBn}
                          </div>
                          <div className="text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums mt-0.5">
                            {item.posNote ? `${item.posNote} · ` : ''}কুরআনে: {item.count} বার · [{item.ref}]
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakArabic(item.ar);
                          }}
                          className={`px-2.5 py-1 rounded-xl border font-arabic text-lg font-bold cursor-pointer shrink-0 ${
                            activeAudioText === item.ar
                              ? 'bg-emerald-600 text-white border-emerald-500 anim-word-glow'
                              : 'border-amber-300/60 bg-amber-50/70 dark:bg-[#0b232b] dark:border-teal-700 text-slate-900 dark:text-amber-200'
                          }`}
                        >
                          {item.ar}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakArabic(item.exampleAr);
                        }}
                        className={`w-full p-2.5 rounded-lg border text-right space-y-1 cursor-pointer transition ${
                          isDay
                            ? 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                            : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                        }`}
                      >
                        <div className="font-arabic text-base sm:text-lg font-bold text-slate-900 dark:text-emerald-100 dir-rtl leading-relaxed">
                          {item.exampleAr}
                        </div>
                        <p className="text-[11.5px] text-left text-slate-600 dark:text-slate-300 leading-snug">
                          {item.exampleTransBn}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* All 49 Roots Selector Grid */}
          {rootModeTab === 'explore' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                <span>প্রদর্শিত শব্দমূল (১ম ও ২য় খণ্ড · ৮০% কুরআন)</span>
                <span className="tabular-nums">{filteredRoots.length}টি মূল</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {filteredRoots.map((root) => {
                  const isSelected = selectedRoot?.id === root.id;
                  const isMastered = masteredRootIds.includes(root.id);
                  return (
                    <button
                      key={root.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedRootId(root.id);
                        setHighlightedDerivedIdx(0);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-1 ${
                        isSelected
                          ? 'bg-[#006A4E] text-white border-[#006A4E] shadow-xs'
                          : isMastered
                          ? isDay
                            ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 hover:border-emerald-500'
                            : 'bg-emerald-950/30 border-emerald-700/60 text-emerald-100 hover:border-emerald-500'
                          : isDay
                          ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-400'
                          : 'bg-[#081b22] border-teal-900/60 text-slate-200 hover:border-emerald-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 w-full">
                        <span
                          className={`text-[10.5px] font-bold tabular-nums flex items-center gap-1 ${
                            isSelected ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          #{root.num} · {root.totalCount}× {isMastered ? '✓' : ''}
                        </span>
                        <span className="font-arabic text-base font-bold dir-rtl">{root.rootLetters}</span>
                      </div>
                      <div className="text-[11.5px] font-bold leading-snug line-clamp-2">{root.coreMeaningBn}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: BANGLA-ARABIC COGNATES, ALLAH 27 NAMES & COSMOS              */}
      {/* =================================================================== */}
      {subTab === 'bnar' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {(
                [
                  { id: 'families', label: `বাংলা-আরবি পরিবার (${BN_AR_VOCAB_FAMILIES.length})` },
                  { id: 'names27', label: 'আল্লাহর ২৭ গুণবাচক নাম' },
                  { id: 'cosmos', label: 'নবী-রাসূল ও মহাবিশ্ব' },
                ] as const
              ).map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setBnArSection(sec.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                    bnArSection === sec.id
                      ? 'bg-amber-700 text-white border-amber-700'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700'
                      : 'bg-[#081b22] border-teal-900/60 text-slate-300'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            {bnArSection === 'families' && (
              <div className="flex items-center gap-1 shrink-0">
                {(
                  [
                    { id: 'all', label: 'সকল' },
                    { id: 1, label: 'খণ্ড ১' },
                    { id: 2, label: 'খণ্ড ২' },
                  ] as const
                ).map((vf) => (
                  <button
                    key={String(vf.id)}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setBnArVolFilter(vf.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      bnArVolFilter === vf.id
                        ? 'bg-[#006A4E] text-white border-[#006A4E]'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-900/60 text-slate-300'
                    }`}
                  >
                    {vf.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {bnArSection === 'families' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredBnArFamilies.map((fam) => (
                <div
                  key={fam.id}
                  className={`rounded-2xl border p-3.5 space-y-2.5 ${
                    isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 pb-1.5 border-b border-slate-100 dark:border-teal-950">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-amber-100">
                        {fam.banglaWord}
                      </h4>
                      {fam.hintBn && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{fam.hintBn}</p>
                      )}
                    </div>
                    <span className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300 shrink-0">
                      খণ্ড {fam.volume === 1 ? '১' : '২'} · {fam.totalCount}×
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {fam.forms.map((fm, fIdx) => (
                      <button
                        key={fIdx}
                        type="button"
                        onClick={() => speakArabic(fm.ar)}
                        className={`w-full px-2.5 py-2 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer transition ${
                          activeAudioText === fm.ar
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : isDay
                            ? 'bg-slate-50/80 border-slate-200/80 hover:border-emerald-400'
                            : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="text-xs font-bold leading-snug">{fm.meaningBn}</div>
                          <div
                            className={`text-[10px] tabular-nums ${
                              activeAudioText === fm.ar ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {fm.pos ? `${fm.pos.toUpperCase()} · ` : ''}{fm.count} বার · [{fm.ref}]
                          </div>
                          {fm.noteBn && (
                            <div
                              className={`text-[10px] leading-snug font-semibold ${
                                activeAudioText === fm.ar ? 'text-amber-100' : 'text-amber-800 dark:text-amber-300'
                              }`}
                            >
                              নোট: {fm.noteBn}
                            </div>
                          )}
                        </div>
                        <span
                          className={`font-arabic text-lg font-bold shrink-0 ${
                            activeAudioText === fm.ar ? 'text-amber-200' : 'text-emerald-800 dark:text-amber-200'
                          }`}
                        >
                          {fm.ar}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {bnArSection === 'names27' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {ALLAH_27_NAMES_ROOTS.map((nm) => (
                <button
                  key={nm.rank}
                  type="button"
                  onClick={() => speakArabic(nm.nameAr)}
                  className={`p-3.5 rounded-2xl border text-left space-y-1.5 cursor-pointer transition ${
                    activeAudioText === nm.nameAr
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-white border-slate-200 hover:border-emerald-400'
                      : 'bg-[#081b22] border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        activeAudioText === nm.nameAr ? 'text-emerald-100' : 'text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      #{nm.rank} · {nm.count}× · মূল {nm.root}
                    </span>
                    <span
                      className={`font-arabic text-2xl font-bold dir-rtl ${
                        activeAudioText === nm.nameAr ? 'text-amber-200' : 'text-amber-800 dark:text-amber-200'
                      }`}
                    >
                      {nm.nameAr}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold">{nm.nameBn}</div>
                  <div
                    className={`text-[11px] ${
                      activeAudioText === nm.nameAr ? 'text-emerald-100' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    সম্পর্কিত: {nm.relatedBn}
                  </div>
                </button>
              ))}
            </div>
          )}

          {bnArSection === 'cosmos' && (
            <div className="space-y-4">
              {PROPER_NOUNS_AND_COSMOS.map((grp) => (
                <div
                  key={grp.groupBn}
                  className={`rounded-2xl border p-4 space-y-3 ${
                    isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
                  }`}
                >
                  <h4 className="text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                    {grp.groupBn}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {grp.items.map((it, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => speakArabic(it.ar)}
                        className={`p-2.5 rounded-xl border text-center space-y-1 cursor-pointer transition ${
                          activeAudioText === it.ar
                            ? 'bg-[#006A4E] text-white border-[#006A4E]'
                            : isDay
                            ? 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                            : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                        }`}
                      >
                        <div className="font-arabic text-lg font-bold dir-rtl">{it.ar}</div>
                        <div className="text-[11px] font-bold opacity-85">{it.bn}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 4: DECODER, SVG SPATIAL PREPOSITION RADAR & EASY GRAMMAR        */}
      {/* =================================================================== */}
      {subTab === 'grammar' && (
        <div className="space-y-5">
          {/* 4A: Interactive Multi-Letter Word Decoder */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
              isDay
                ? 'bg-gradient-to-br from-emerald-50/70 to-white border-emerald-200'
                : 'bg-gradient-to-br from-[#071d23] to-[#08181f] border-teal-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  শব্দ-বিশ্লেষক (বহু-বর্ণের আরবি শব্দ ভেঙে পড়ুন)
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  যেকোনো অংশে ট্যাপ করে উপসর্গ, মূল শব্দ ও সর্বনাম আলাদা করে দেখুন ও শুনুন
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {MULTI_LETTER_DECODER_EXAMPLES.map((ex, i) => (
                  <button
                    key={ex.wordAr}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setDecoderIdx(i);
                      setActiveDecoderPartIdx(0);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                      decoderIdx === i
                        ? 'bg-[#006A4E] text-white border-[#006A4E]'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-800 text-slate-200'
                    }`}
                  >
                    উদাহরণ {i + 1}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const ex = MULTI_LETTER_DECODER_EXAMPLES[decoderIdx];
              const activePart =
                activeDecoderPartIdx !== null ? ex.parts[activeDecoderPartIdx] || ex.parts[0] : null;
              return (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => speakArabic(ex.wordAr)}
                    className={`w-full p-3.5 rounded-xl border text-center space-y-1 cursor-pointer ${
                      isDay ? 'bg-white border-slate-200' : 'bg-[#06151b] border-teal-900'
                    }`}
                  >
                    <div className="font-arabic text-2xl sm:text-3xl font-bold text-slate-900 dark:text-amber-200 dir-rtl">
                      {ex.wordAr}
                    </div>
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {ex.translationBn}
                    </div>
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-2 dir-rtl">
                    {ex.parts.map((part, pIdx) => {
                      const active = activeDecoderPartIdx === pIdx;
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => {
                            setActiveDecoderPartIdx(pIdx);
                            speakArabic(part.ar);
                          }}
                          className={`px-3.5 py-2 rounded-xl border text-center cursor-pointer transition ${
                            active
                              ? 'bg-amber-700 text-white border-amber-600 scale-105 shadow-xs'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-900 hover:border-emerald-400'
                              : 'bg-[#081b22] border-teal-800 text-amber-100 hover:border-emerald-500'
                          }`}
                        >
                          <div className="font-arabic text-xl font-bold">{part.ar}</div>
                          <div
                            className={`text-[10px] font-sans font-bold ${
                              active ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {part.roleBn}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {activePart && (
                    <div
                      className={`p-3 rounded-xl border text-center text-xs ${
                        isDay
                          ? 'bg-amber-50 border-amber-200 text-amber-950'
                          : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
                      }`}
                    >
                      <span className="font-arabic text-lg font-bold mx-1.5">{activePart.ar}</span>
                      <span className="font-bold">({activePart.roleBn}) → </span>
                      <span className="font-extrabold">{activePart.meaningBn}</span>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* 4B: Interactive SVG Spatial Preposition Compass + All Prepositions */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  স্থান-বাচক অব্যয়ের ভিজ্যুয়াল কম্পাস ও তালিকা
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  ডায়াগ্রামের যেকোনো আরবি অব্যয়ে ট্যাপ করে অবস্থান ও অর্থ দেখুন
                </p>
              </div>
            </div>

            {/* 2-Zone Sandbox: SVG Spatial Canvas + Details Deck */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-4 items-center">
              <div
                className={`rounded-2xl border p-3 flex flex-col items-center justify-center ${
                  isDay ? 'bg-[#f6fbf8] border-emerald-200/80' : 'bg-[#05151b] border-teal-900'
                }`}
              >
                <svg viewBox="0 0 320 256" className="w-full max-w-[360px] h-auto select-none">
                  {/* Orbiting Ring for حول */}
                  <ellipse
                    cx="160"
                    cy="132"
                    rx="114"
                    ry="86"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="4 4"
                    className={isDay ? 'text-emerald-300/70' : 'text-teal-800/80'}
                    strokeWidth="1.5"
                  />
                  {/* Directional Axis Lines */}
                  <line
                    x1="46"
                    y1="132"
                    x2="274"
                    y2="132"
                    stroke="currentColor"
                    className={isDay ? 'text-slate-300' : 'text-teal-900'}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="160"
                    y1="28"
                    x2="160"
                    y2="228"
                    stroke="currentColor"
                    className={isDay ? 'text-slate-300' : 'text-teal-900'}
                    strokeWidth="1.5"
                  />
                  {/* Central Target Sphere (Representing Object) */}
                  <circle
                    cx="160"
                    cy="132"
                    r="38"
                    fill={isDay ? '#e7f5ef' : '#0b2d34'}
                    stroke={isDay ? '#059669' : '#10b981'}
                    strokeWidth="2"
                  />

                  {SPATIAL_RADAR_NODES.map((node) => {
                    const isActive = activeRadarNodeId === node.id;
                    return (
                      <g
                        key={node.id}
                        onClick={() => {
                          setActiveRadarNodeId(node.id);
                          speakArabic(node.ar);
                        }}
                        className="cursor-pointer"
                      >
                        <rect
                          x={node.x - 27}
                          y={node.y - 16}
                          width="54"
                          height="32"
                          rx="10"
                          fill={
                            isActive
                              ? '#b45309'
                              : isDay
                              ? '#ffffff'
                              : '#081b22'
                          }
                          stroke={
                            isActive
                              ? '#f59e0b'
                              : isDay
                              ? '#94a3b8'
                              : '#1e5059'
                          }
                          strokeWidth={isActive ? '2' : '1.2'}
                        />
                        <text
                          x={node.x}
                          y={node.y + 4}
                          textAnchor="middle"
                          fontSize="14"
                          fontWeight="700"
                          className="font-arabic"
                          fill={isActive ? '#ffffff' : isDay ? '#0f172a' : '#fde68a'}
                        >
                          {node.ar}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="space-y-3">
                <div
                  className={`rounded-2xl border p-4 space-y-2 ${
                    isDay
                      ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                      : 'bg-[#06181f] border-amber-600/40 text-amber-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                      কুরআনে: {activeRadarNode.count} বার
                    </span>
                    <button
                      type="button"
                      onClick={() => speakArabic(activeRadarNode.ar)}
                      className="px-3 py-1 rounded-xl bg-amber-700 text-white font-arabic text-2xl font-bold cursor-pointer"
                    >
                      {activeRadarNode.ar}
                    </button>
                  </div>
                  <div className="text-base font-extrabold">{activeRadarNode.bn}</div>
                  <p className="text-xs opacity-90 leading-relaxed">{activeRadarNode.descBn}</p>
                </div>

                {/* All 4 Preposition Group Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  {PREPOSITION_GROUPS.map((pg) => (
                    <button
                      key={pg.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedPrepGroupId(pg.id);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                        selectedPrepGroupId === pg.id
                          ? 'bg-[#006A4E] text-white border-[#006A4E]'
                          : isDay
                          ? 'bg-slate-50 border-slate-200 text-slate-700'
                          : 'bg-[#06151b] border-teal-800 text-slate-300'
                      }`}
                    >
                      {pg.titleBn.split(' ')[1]}
                    </button>
                  ))}
                </div>

                {(() => {
                  const pg =
                    PREPOSITION_GROUPS.find((g) => g.id === selectedPrepGroupId) || PREPOSITION_GROUPS[0];
                  return (
                    <div className="grid grid-cols-2 gap-1.5">
                      {pg.items.map((it, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => speakArabic(it.ar)}
                          className={`p-2 rounded-xl border text-left space-y-0.5 cursor-pointer transition ${
                            isDay
                              ? 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                              : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-arabic text-base font-bold text-amber-800 dark:text-amber-200 dir-rtl">
                              {it.ar}
                            </span>
                            {it.count && (
                              <span className="text-[10px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                                {it.count}×
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 leading-tight">
                            {it.meaningBn}
                          </div>
                        </button>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* 4C: 12 One-Letter Grammar Keys */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              ১-বর্ণের ১২টি চাবিকাঠি (শব্দ চেনার সবচেয়ে দ্রুত উপায়)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {ONE_LETTER_GRAMMAR_KEYS.map((keyItem) => (
                <div
                  key={keyItem.letter}
                  className={`rounded-xl border p-3 space-y-2 ${
                    isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      {keyItem.nameBn}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakArabic(keyItem.letter)}
                      className="px-2.5 py-0.5 rounded-lg bg-amber-600/15 border border-amber-500/30 font-arabic text-lg font-bold text-amber-800 dark:text-amber-200 cursor-pointer"
                    >
                      {keyItem.letter}
                    </button>
                  </div>
                  <ul className="space-y-1 text-[11.5px] text-slate-700 dark:text-slate-300">
                    {keyItem.rolesBn.map((r, rIdx) => (
                      <li key={rIdx} className="leading-snug">
                        • {r}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 4D: Easy Grammar Studio & Color-Coded 6-Way Word Order */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
              }`}
            >
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                বিশেষ্যের বচন ও ইরাব / কারক চিহ্ন
              </h4>
              <div className="space-y-2">
                {GRAMMAR_SECTION_DATA.nounPlurals.map((np, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl border space-y-1 ${
                      isDay ? 'bg-slate-50 border-slate-200' : 'bg-[#06151b] border-teal-950'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        {np.typeBn}
                      </span>
                      <span className="font-arabic text-base font-bold text-slate-900 dark:text-amber-200 dir-rtl">
                        {np.ar}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-slate-600 dark:text-slate-300">{np.descBn}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-200/70 dark:border-teal-900/50 space-y-2">
                {GRAMMAR_SECTION_DATA.irabCases.map((ic, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl border space-y-1 ${
                      isDay ? 'bg-amber-50/50 border-amber-200/80' : 'bg-[#07181f] border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                        {ic.markBn}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakArabic(ic.exampleAr)}
                        className="font-arabic text-base font-bold text-slate-900 dark:text-white dir-rtl cursor-pointer"
                      >
                        {ic.exampleAr}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {ic.roleBn} — {ic.meaningBn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3.5">
              <div
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
                }`}
              >
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  সর্বনাম তালিকা (স্বাধীন বনাম যুক্ত রূপ)
                </h4>
                {GRAMMAR_SECTION_DATA.pronounGrid.map((pr, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 ${
                      isDay ? 'bg-slate-50 border-slate-200' : 'bg-[#06151b] border-teal-950'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-white">{pr.personBn}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{pr.meaningBn}</div>
                    </div>
                    <div className="text-right font-arabic text-base font-bold text-emerald-700 dark:text-amber-200 dir-rtl">
                      {pr.freeAr} <span className="text-slate-400">|</span> {pr.attachedAr}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
                }`}
              >
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  ক্রিয়ার কাল, কর্মবাচ্য ও ১০ম ফর্ম
                </h4>
                {GRAMMAR_SECTION_DATA.verbTenseQuickKeys.map((vt, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl border space-y-1 ${
                      isDay ? 'bg-slate-50 border-slate-200' : 'bg-[#06151b] border-teal-950'
                    }`}
                  >
                    <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      {vt.titleBn}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakArabic(vt.ar)}
                      className="font-arabic text-base font-bold text-slate-900 dark:text-amber-200 dir-rtl block cursor-pointer"
                    >
                      {vt.ar}
                    </button>
                    <p className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug">{vt.descBn}</p>
                  </div>
                ))}
              </div>

              {/* Color-Coded 6-Way Word Order Explorer */}
              <div
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  isDay
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-amber-950/20 border-amber-600/30'
                }`}
              >
                <h4 className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-200">
                  ইরাব ম্যাজিক: ৬ ক্রমেই অর্থ এক!
                </h4>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
                  <span className="text-emerald-700 dark:text-emerald-300">عَمْرٌو (পেশ) = কর্তা</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-700 dark:text-amber-300">زَيْدًا (যবর) = কর্ম (যাকে)</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-700 dark:text-sky-300">ضَرَبَ = ক্রিয়া</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 dir-rtl">
                  {GRAMMAR_SECTION_DATA.flexibleWordOrder.forms.map((fm, idx) => {
                    const words = fm.split(' ');
                    const selected = activeWordOrderIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveWordOrderIdx(idx);
                          speakArabic(fm);
                        }}
                        className={`p-2 rounded-xl border font-arabic text-base font-bold cursor-pointer transition flex items-center justify-center gap-1.5 ${
                          selected
                            ? 'bg-slate-900 dark:bg-[#04151a] border-emerald-500 shadow-xs'
                            : isDay
                            ? 'bg-white border-amber-200'
                            : 'bg-[#081b22] border-teal-800'
                        }`}
                      >
                        {words.map((w, wi) => (
                          <span
                            key={wi}
                            className={
                              w.includes('عَمْر')
                                ? 'text-emerald-500'
                                : w.includes('زَيْد')
                                ? 'text-amber-500'
                                : selected
                                ? 'text-sky-300'
                                : 'text-sky-700 dark:text-sky-300'
                            }
                          >
                            {w}
                          </span>
                        ))}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11.5px] font-semibold text-emerald-800 dark:text-emerald-300">
                  ✓ {GRAMMAR_SECTION_DATA.flexibleWordOrder.noteBn}
                </p>
              </div>
            </div>
          </div>

          {/* 4E: Dr. Masood 8-Form Verb Matrix (ফর্ম ১ থেকে ১০ম ফর্ম) */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  আরবি ক্রিয়ার ৮টি প্রধান ফর্ম বা বাব (ড. মাসউদের ৪৯ মূল থেকে উদাহরণ)
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  ত্রিবর্ণমূলের পূর্বে বা মাঝে বাড়তি বর্ণ যুক্ত হয়ে কীভাবে নতুন অর্থ তৈরি হয় তা দেখে ও শুনে নিন
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {VERB_FORMS_GUIDE.map((vf) => (
                <button
                  key={vf.formNumBn}
                  type="button"
                  onClick={() => speakArabic(vf.derivedVerbAr)}
                  className={`p-3 rounded-xl border text-left space-y-1.5 cursor-pointer transition ${
                    activeAudioText === vf.derivedVerbAr
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-slate-50/90 border-slate-200 hover:border-emerald-400'
                      : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold">
                    <span className={activeAudioText === vf.derivedVerbAr ? 'text-amber-200' : 'text-emerald-700 dark:text-emerald-300'}>
                      {vf.formNumBn}
                    </span>
                    <span className="font-arabic text-sm dir-rtl">{vf.patternAr}</span>
                  </div>
                  <p className="text-[11px] leading-snug opacity-90">{vf.meaningShiftBn}</p>
                  <div
                    className={`pt-1.5 border-t text-xs flex items-center justify-between gap-1 ${
                      activeAudioText === vf.derivedVerbAr ? 'border-emerald-500/40' : 'border-slate-200/70 dark:border-teal-900/50'
                    }`}
                  >
                    <span className="font-bold truncate">{vf.derivedMeaningBn}</span>
                    <span className="font-arabic text-base font-bold dir-rtl shrink-0">{vf.derivedVerbAr}</span>
                  </div>
                  <div className="text-[10px] opacity-75 tabular-nums">
                    মূল: {vf.rootAr} ({vf.baseVerbAr}) · [{vf.quranRef}]
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 4F: Interactive Grammar Quick-Check Quiz */}
          {(() => {
            const gq = ORTHO_GRAMMAR_QUIZ_BANK[grammarQuizIdx % ORTHO_GRAMMAR_QUIZ_BANK.length];
            const answered = grammarQuizPicked !== null;
            return (
              <div
                className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
                  isDay
                    ? 'bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/50 border-emerald-200'
                    : 'bg-gradient-to-br from-[#071c23] to-[#0a232b] border-teal-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      ব্যাকরণ ও রূপান্তর যাচাই কুইজ ({grammarQuizIdx + 1} / {ORTHO_GRAMMAR_QUIZ_BANK.length})
                    </h4>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-bold">{gq.topicBn}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-extrabold tabular-nums">
                    <span className="text-amber-700 dark:text-amber-300">
                      স্কোর: {grammarQuizScore.correct}/{grammarQuizScore.total}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setGrammarQuizIdx(0);
                        setGrammarQuizPicked(null);
                        setGrammarQuizScore({ correct: 0, total: 0 });
                      }}
                      className={`p-1.5 rounded-lg border cursor-pointer ${
                        isDay ? 'bg-white border-slate-200 text-slate-600' : 'bg-[#081b22] border-teal-800 text-slate-300'
                      }`}
                      title="পুনরায় শুরু"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {gq.promptBn}
                  </p>
                  {gq.promptAr && (
                    <button
                      type="button"
                      onClick={() => speakArabic(gq.promptAr!)}
                      className="font-arabic text-xl font-bold text-emerald-800 dark:text-amber-200 dir-rtl cursor-pointer hover:underline"
                    >
                      {gq.promptAr}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {gq.optionsBn.map((opt, idx) => {
                    const isCorrect = idx === gq.correctIdx;
                    const picked = grammarQuizPicked === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setGrammarQuizPicked(idx);
                          if (soundEnabled) soundHaptics.playTap();
                          setGrammarQuizScore((s) => ({
                            correct: s.correct + (isCorrect ? 1 : 0),
                            total: s.total + 1,
                          }));
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer disabled:cursor-default ${
                          answered
                            ? isCorrect
                              ? 'bg-emerald-600 text-white border-emerald-500'
                              : picked
                              ? 'bg-rose-600 text-white border-rose-500'
                              : isDay
                              ? 'bg-slate-50 border-slate-200 text-slate-400'
                              : 'bg-[#081b22] border-teal-950 text-slate-500'
                            : isDay
                            ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-500'
                            : 'bg-[#081b22] border-teal-800 text-slate-100 hover:border-emerald-500'
                        }`}
                      >
                        <span>{opt}</span>
                        {answered && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        {answered && picked && !isCorrect && <X className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs ${
                      isDay
                        ? 'bg-white border-emerald-200 text-slate-700'
                        : 'bg-[#06151b] border-emerald-700/50 text-slate-200'
                    }`}
                  >
                    <p className="font-semibold leading-snug">{gq.explanationBn}</p>
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setGrammarQuizPicked(null);
                        setGrammarQuizIdx((i) => (i + 1) % ORTHO_GRAMMAR_QUIZ_BANK.length);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#006A4E] text-white font-bold whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer"
                    >
                      পরবর্তী <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: RABBANA STAGE ILLUMINATOR + 6 WORD-BY-WORD SURAHS            */}
      {/* =================================================================== */}
      {subTab === 'surahs' && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
              isDay
                ? 'bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/50 border-emerald-200'
                : 'bg-gradient-to-br from-[#071f26] via-[#06181f] to-[#0a232b] border-teal-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  ধাপে ধাপে আয়াত অনুবাদ ইলুমিনেটর ({RABBANA_AYAH_DATA.ref})
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  স্লাইডার টেনে দেখুন অধ্যায় ৩ থেকে অধ্যায় ৮ এগোলে কত শব্দ পরিচিত হয়
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakArabic(RABBANA_AYAH_DATA.arabicFull)}
                className="px-3 py-1.5 rounded-xl bg-[#006A4E] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> পুরো আয়াত শুনুন
              </button>
            </div>

            {/* Labeled Range Slider Control */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-extrabold tabular-nums">
                <span className="text-emerald-700 dark:text-emerald-300">
                  অগ্রগতি স্তর: ধাপ {currentRabbanaStage.stageNum} / ৫
                </span>
                <span className="text-amber-700 dark:text-amber-300">
                  কভারেজ: {currentRabbanaStage.pct}% ({currentRabbanaStage.coveredWords.toLocaleString('bn-BD')} শব্দ)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={rabbanaStageIdx}
                onChange={(e) => {
                  if (soundEnabled) soundHaptics.playTap();
                  setRabbanaStageIdx(Number(e.target.value));
                }}
                aria-label="অগ্রগতি স্তর স্লাইডার"
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {RABBANA_AYAH_DATA.stages.map((st, idx) => (
                  <button
                    key={st.stageNum}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setRabbanaStageIdx(idx);
                    }}
                    className={`px-3 py-1 rounded-lg border text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                      rabbanaStageIdx === idx
                        ? 'bg-amber-700 text-white border-amber-600'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-900 text-slate-300'
                    }`}
                  >
                    ধাপ {st.stageNum}: {st.pct}%
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 dir-rtl py-2">
              {RABBANA_AYAH_DATA.tokens.map((tok, idx) => {
                const isKnown = currentRabbanaStage.knownTokenIndices.includes(idx);
                const isSelected = activeRabbanaTokenIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActiveRabbanaTokenIdx(isSelected ? null : idx);
                      speakArabic(tok.ar);
                    }}
                    className={`px-2.5 py-1.5 rounded-xl border text-center cursor-pointer transition ${
                      isSelected
                        ? 'bg-amber-700 text-white border-amber-500 scale-105'
                        : isKnown
                        ? isDay
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-950'
                          : 'bg-emerald-900/50 border-emerald-500/70 text-emerald-100'
                        : isDay
                        ? 'bg-slate-100 border-slate-200 text-slate-400'
                        : 'bg-[#08151a] border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className="font-arabic text-xl font-bold">{tok.ar}</div>
                    {isKnown && <div className="text-[10px] font-sans font-bold">{tok.bn}</div>}
                  </button>
                );
              })}
            </div>

            {activeRabbanaTokenIdx !== null && (
              <div
                className={`p-2.5 rounded-xl border text-xs text-center ${
                  isDay ? 'bg-white border-emerald-200 text-slate-800' : 'bg-[#06151b] border-teal-800 text-slate-200'
                }`}
              >
                <span className="font-arabic text-lg font-bold mx-1.5">
                  {RABBANA_AYAH_DATA.tokens[activeRabbanaTokenIdx].ar}
                </span>
                = <span className="font-extrabold">{RABBANA_AYAH_DATA.tokens[activeRabbanaTokenIdx].bn}</span>{' '}
                <span className="text-slate-500 dark:text-slate-400">
                  ({RABBANA_AYAH_DATA.tokens[activeRabbanaTokenIdx].sourceCh})
                </span>
              </div>
            )}

            <div className="text-xs space-y-1 pt-1">
              <div className="font-bold text-emerald-700 dark:text-emerald-300">
                {currentRabbanaStage.chapterLabel} — {currentRabbanaStage.noteBn}
              </div>
              <div className="text-slate-600 dark:text-slate-300">
                পূর্ণ অনুবাদ: {RABBANA_AYAH_DATA.translationFullBn}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {ORTHO_6_SURAHS.map((su) => {
                const done = completedUnitIds.includes(su.id);
                return (
                  <button
                    key={su.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setSelectedSurahId(su.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer transition flex items-center gap-1 ${
                      selectedSurahId === su.id
                        ? 'bg-[#006A4E] text-white border-[#006A4E]'
                        : done
                        ? isDay
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-emerald-950/30 border-emerald-700/60 text-emerald-200'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-900/60 text-slate-300'
                    }`}
                  >
                    <span>{su.titleBn}</span>
                    {done && <Check className="w-3 h-3 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleCompletedUnit(selectedSurah.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1 cursor-pointer ${
                  completedUnitIds.includes(selectedSurah.id)
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : isDay
                    ? 'bg-white border-emerald-300 text-emerald-800'
                    : 'bg-[#081b22] border-emerald-700/60 text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{completedUnitIds.includes(selectedSurah.id) ? 'সম্পন্ন ✓' : 'সম্পন্ন চিহ্নিত'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setQuizHideAllMeanings((p) => !p);
                  setRevealedTokens({});
                }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1 cursor-pointer shrink-0 ${
                  quizHideAllMeanings
                    ? 'bg-amber-700 text-white border-amber-600'
                    : isDay
                    ? 'bg-white border-slate-200 text-slate-700'
                    : 'bg-[#081b22] border-teal-800 text-slate-200'
                }`}
              >
                {quizHideAllMeanings ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{quizHideAllMeanings ? 'সব অর্থ দেখান' : 'নিজেকে যাচাই মোড'}</span>
              </button>
            </div>
          </div>

          <WordByWordUnitCard
            unit={selectedSurah}
            isDay={isDay}
            activeAudioText={activeAudioText}
            quizHideAllMeanings={quizHideAllMeanings}
            revealedTokens={revealedTokens}
            onToggleReveal={(k) => setRevealedTokens((p) => ({ ...p, [k]: !p[k] }))}
            onSpeak={speakArabic}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 6: NAMAZ WORD BY WORD WITH CHRONOLOGICAL POSTURE STEPPER        */}
      {/* =================================================================== */}
      {subTab === 'namaz' && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
              isDay
                ? 'bg-emerald-50/60 border-emerald-200'
                : 'bg-[#071c23] border-teal-800/70'
            }`}
          >
            <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-200 tabular-nums">
              নামাযের ধারাবাহিক ধাপ {selectedNamazIdx + 1} / {NAMAZ_WORD_BY_WORD_UNITS.length}:{' '}
              {selectedNamazUnit.titleBn}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={selectedNamazIdx <= 0}
                onClick={() => {
                  if (selectedNamazIdx > 0) {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedNamazId(NAMAZ_WORD_BY_WORD_UNITS[selectedNamazIdx - 1].id);
                  }
                }}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-40 ${
                  isDay
                    ? 'bg-white border-slate-200 text-slate-700'
                    : 'bg-[#081b22] border-teal-800 text-slate-200'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" /> পূর্বের ধাপ
              </button>
              <button
                type="button"
                disabled={selectedNamazIdx >= NAMAZ_WORD_BY_WORD_UNITS.length - 1}
                onClick={() => {
                  if (selectedNamazIdx < NAMAZ_WORD_BY_WORD_UNITS.length - 1) {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedNamazId(NAMAZ_WORD_BY_WORD_UNITS[selectedNamazIdx + 1].id);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-[#006A4E] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                পরের ধাপ <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {NAMAZ_WORD_BY_WORD_UNITS.map((nu, idx) => {
                const done = completedUnitIds.includes(nu.id);
                return (
                  <button
                    key={nu.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setSelectedNamazId(nu.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer transition flex items-center gap-1 ${
                      selectedNamazId === nu.id
                        ? 'bg-[#006A4E] text-white border-[#006A4E]'
                        : done
                        ? isDay
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-emerald-950/30 border-emerald-700/60 text-emerald-200'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-700'
                        : 'bg-[#081b22] border-teal-900/60 text-slate-300'
                    }`}
                  >
                    <span>
                      {idx + 1}. {nu.titleBn}
                    </span>
                    {done && <Check className="w-3 h-3 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleCompletedUnit(selectedNamazUnit.id)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1 cursor-pointer ${
                  completedUnitIds.includes(selectedNamazUnit.id)
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : isDay
                    ? 'bg-white border-emerald-300 text-emerald-800'
                    : 'bg-[#081b22] border-emerald-700/60 text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{completedUnitIds.includes(selectedNamazUnit.id) ? 'সম্পন্ন ✓' : 'সম্পন্ন চিহ্নিত'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setQuizHideAllMeanings((p) => !p);
                  setRevealedTokens({});
                }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border flex items-center gap-1 cursor-pointer shrink-0 ${
                  quizHideAllMeanings
                    ? 'bg-amber-700 text-white border-amber-600'
                    : isDay
                    ? 'bg-white border-slate-200 text-slate-700'
                    : 'bg-[#081b22] border-teal-800 text-slate-200'
                }`}
              >
                {quizHideAllMeanings ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{quizHideAllMeanings ? 'সব অর্থ দেখান' : 'নিজেকে যাচাই মোড'}</span>
              </button>
            </div>
          </div>

          <WordByWordUnitCard
            unit={selectedNamazUnit}
            isDay={isDay}
            activeAudioText={activeAudioText}
            quizHideAllMeanings={quizHideAllMeanings}
            revealedTokens={revealedTokens}
            onToggleReveal={(k) => setRevealedTokens((p) => ({ ...p, [k]: !p[k] }))}
            onSpeak={speakArabic}
          />
        </div>
      )}

      {/* Share / PDF / HD Image Modal */}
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

interface WordByWordUnitCardProps {
  unit: typeof ORTHO_6_SURAHS[number];
  isDay: boolean;
  activeAudioText: string | null;
  quizHideAllMeanings: boolean;
  revealedTokens: Record<string, boolean>;
  onToggleReveal: (key: string) => void;
  onSpeak: (text: string) => void;
}

const WordByWordUnitCard: React.FC<WordByWordUnitCardProps> = ({
  unit,
  isDay,
  activeAudioText,
  quizHideAllMeanings,
  revealedTokens,
  onToggleReveal,
  onSpeak,
}) => {
  const fullUnitArabic = unit.segments.map((s) => s.arabicFull).join(' ');
  return (
    <div className="space-y-3.5">
      <div
        className={`rounded-2xl border p-4 space-y-2.5 ${
          isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{unit.titleBn}</h4>
            <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">{unit.refBn}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {unit.titleAr && (
              <span className="font-arabic text-xl font-bold text-amber-800 dark:text-amber-200 dir-rtl">
                {unit.titleAr}
              </span>
            )}
            <button
              type="button"
              onClick={() => onSpeak(fullUnitArabic)}
              className="px-2.5 py-1.5 rounded-xl bg-[#006A4E] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> সব শুনুন
            </button>
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{unit.introBn}</p>

        {unit.vocabBefore && unit.vocabBefore.length > 0 && (
          <div className="pt-2 border-t border-slate-200/70 dark:border-teal-900/50 space-y-1.5">
            <div className="text-[11px] font-extrabold text-amber-800 dark:text-amber-300">
              অনুবাদের পূর্বে গুরুত্বপূর্ণ নতুন শব্দ:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {unit.vocabBefore.map((vb, vIdx) => (
                <button
                  key={vIdx}
                  type="button"
                  onClick={() => onSpeak(vb.ar)}
                  className={`p-2 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer transition ${
                    activeAudioText === vb.ar
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : isDay
                      ? 'bg-amber-50/70 border-amber-200/80 hover:border-emerald-400'
                      : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                  }`}
                >
                  <span className="text-[11.5px] font-semibold">{vb.meaningBn}</span>
                  <span className="font-arabic text-base font-bold dir-rtl shrink-0">{vb.ar}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {unit.segments.map((seg, segIdx) => (
        <div
          key={segIdx}
          className={`rounded-2xl border p-4 space-y-3 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300 shrink-0">
              #{segIdx + 1}
            </span>
            <button
              type="button"
              onClick={() => onSpeak(seg.arabicFull)}
              className={`font-arabic text-xl sm:text-2xl font-bold dir-rtl text-right leading-loose cursor-pointer flex-1 transition ${
                activeAudioText === seg.arabicFull
                  ? 'text-emerald-600 dark:text-emerald-300'
                  : 'text-slate-900 dark:text-amber-100 hover:text-emerald-600'
              }`}
            >
              {seg.arabicFull}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 dir-rtl">
            {seg.tokens.map((tok, tokIdx) => {
              const tokKey = `${unit.id}-${segIdx}-${tokIdx}`;
              const showMeaning = !quizHideAllMeanings || revealedTokens[tokKey];
              const speaking = activeAudioText === tok.ar;
              return (
                <button
                  key={tokIdx}
                  type="button"
                  onClick={() => {
                    onSpeak(tok.ar);
                    if (quizHideAllMeanings) onToggleReveal(tokKey);
                  }}
                  className={`px-3 py-2 rounded-xl border text-center cursor-pointer transition ${
                    speaking
                      ? 'bg-[#006A4E] text-white border-emerald-400 anim-word-glow'
                      : isDay
                      ? 'bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50'
                      : 'bg-[#06151b] border-teal-900/70 hover:border-emerald-500 hover:bg-emerald-950/30'
                  }`}
                >
                  <div
                    className={`font-arabic text-lg font-bold ${
                      speaking ? 'text-amber-200' : 'text-slate-900 dark:text-amber-200'
                    }`}
                  >
                    {tok.ar}
                  </div>
                  <div
                    className={`text-[11px] font-sans font-semibold mt-0.5 ${
                      speaking
                        ? 'text-emerald-100'
                        : showMeaning
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-400 dark:text-slate-600'
                    }`}
                  >
                    {showMeaning ? tok.bn : 'অর্থ দেখতে ট্যাপ করুন'}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-200/70 dark:border-teal-900/50 space-y-1">
            {!quizHideAllMeanings && (
              <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                অনুবাদ: {seg.translationBn}
              </p>
            )}
            {seg.grammarCluesBn.length > 0 && (
              <div className="text-[11px] text-amber-800 dark:text-amber-300 space-y-0.5">
                {seg.grammarCluesBn.map((c, cIdx) => (
                  <div key={cIdx}>💡 {c}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
