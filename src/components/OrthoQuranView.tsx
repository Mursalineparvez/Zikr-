import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  GitBranch,
  Layers,
  Languages,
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
type PosFilter = 'all' | 'n' | 'v' | 'p' | 'pn';
type BnArSubSection = 'families' | 'names27' | 'cosmos';

const MASTERED_320_STORAGE_KEY = 'noor_ortho_quran_mastered_320';

const POS_LABEL_BN: Record<Word320Entry['pos'], string> = {
  n: 'বিশেষ্য',
  v: 'ক্রিয়া',
  p: 'অব্যয়',
  pn: 'সর্বনাম',
  adj: 'বিশেষণ',
};

export const OrthoQuranView: React.FC<OrthoQuranViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled,
  voiceGender,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [subTab, setSubTab] = useState<OrthoSubTab>('words320');
  const [globalQuery, setGlobalQuery] = useState('');
  const [activeAudioText, setActiveAudioText] = useState<string | null>(null);
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(5);

  // Tab 1: 320 Words + Flashcard Studio
  const [tierFilter, setTierFilter] = useState<WordTierFilter>('top19');
  const [posFilter, setPosFilter] = useState<PosFilter>('all');
  const [expandedWordRank, setExpandedWordRank] = useState<number | null>(1);
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [flashcardRevealed, setFlashcardRevealed] = useState(false);
  const [flashcardSeed, setFlashcardSeed] = useState(0);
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

  // Tab 2: 49 Roots Explorer
  const [selectedRootId, setSelectedRootId] = useState<string>(ARABIC_49_ROOTS_DATA[0].id);

  // Tab 3: Bangla-Arabic Cognates & 27 Names
  const [bnArSection, setBnArSection] = useState<BnArSubSection>('families');
  const [bnArVolFilter, setBnArVolFilter] = useState<'all' | 1 | 2>('all');

  // Tab 4: 1-Letter Keys, Decoder, Prepositions & Grammar
  const [decoderIdx, setDecoderIdx] = useState<number>(0);
  const [activeDecoderPartIdx, setActiveDecoderPartIdx] = useState<number | null>(0);
  const [selectedPrepGroupId, setSelectedPrepGroupId] = useState<string>(PREPOSITION_GROUPS[0].id);
  const [activeWordOrderIdx, setActiveWordOrderIdx] = useState<number>(0);

  // Tab 5: Rabbana Stage Tracker & 6 Word-by-Word Surahs
  const [rabbanaStageIdx, setRabbanaStageIdx] = useState<number>(4);
  const [activeRabbanaTokenIdx, setActiveRabbanaTokenIdx] = useState<number | null>(null);
  const [selectedSurahId, setSelectedSurahId] = useState<string>(ORTHO_6_SURAHS[0].id);
  const [quizHideAllMeanings, setQuizHideAllMeanings] = useState<boolean>(false);
  const [revealedTokens, setRevealedTokens] = useState<Record<string, boolean>>({});

  // Tab 6: Namaz Word-by-Word
  const [selectedNamazId, setSelectedNamazId] = useState<string>(NAMAZ_WORD_BY_WORD_UNITS[0].id);

  // Share / Download Modal
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');

  const speakArabic = (text: string) => {
    if (!text) return;
    if (soundEnabled) soundHaptics.playTap();
    setActiveAudioText(text);
    playArabicVoice(text, voiceGender, () => {
      setActiveAudioText((prev) => (prev === text ? null : prev));
    });
  };

  const toggleMasteredRank = (rank: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setMasteredRanks((prev) => {
      const next = prev.includes(rank) ? prev.filter((r) => r !== rank) : [...prev, rank];
      try {
        localStorage.setItem(MASTERED_320_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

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
      if (!q) return true;
      return (
        w.ar.includes(q) ||
        w.meaningBn.toLowerCase().includes(q) ||
        w.exampleAr.includes(q) ||
        w.exampleTransBn.toLowerCase().includes(q) ||
        String(w.rank) === q
      );
    });
  }, [tierFilter, posFilter, globalQuery]);

  // Flashcard deck (supports shuffle via seed)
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

  // Filtered 49 Roots
  const filteredRoots = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return ARABIC_49_ROOTS_DATA;
    return ARABIC_49_ROOTS_DATA.filter(
      (r) =>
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
  }, [globalQuery]);

  const selectedRoot = useMemo(
    () =>
      filteredRoots.find((r) => r.id === selectedRootId) ||
      ARABIC_49_ROOTS_DATA.find((r) => r.id === selectedRootId) ||
      filteredRoots[0] ||
      ARABIC_49_ROOTS_DATA[0],
    [filteredRoots, selectedRootId]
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

  const selectedNamazUnit = useMemo(
    () => NAMAZ_WORD_BY_WORD_UNITS.find((u) => u.id === selectedNamazId) || NAMAZ_WORD_BY_WORD_UNITS[0],
    [selectedNamazId]
  );

  const currentRabbanaStage = RABBANA_AYAH_DATA.stages[rabbanaStageIdx] || RABBANA_AYAH_DATA.stages[4];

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

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Interactive Course Roadmap & Search Header */}
      <div
        className={`rounded-2xl border p-3.5 sm:p-4 space-y-3 ${
          isDay
            ? 'bg-gradient-to-br from-emerald-50/90 via-white to-amber-50/60 border-emerald-200/80'
            : 'bg-gradient-to-br from-[#071f26] via-[#06181f] to-[#0b262e] border-teal-800/70'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-amber-100 truncate">
              {ORTHO_BOOK_META.titleBn}
            </h3>
            <p className="text-[11px] font-medium text-slate-600 dark:text-teal-300 truncate">
              {ORTHO_BOOK_META.authorBn} · ৪,৮৪৫ মূলে ৭৭,৪২৯ শব্দ
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
              আয়ত্ত: {masteredRanks.length}/৩২০ ({masteredPct}%)
            </span>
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

        {/* Clickable 6-Stage Coverage Milestones (34% -> 80%) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {ORTHO_BOOK_META.milestones.map((ms, idx) => {
            const active = activeMilestoneIdx === idx;
            return (
              <button
                key={ms.label}
                type="button"
                onClick={() => handleMilestoneClick(idx)}
                className={`px-2.5 py-1.5 rounded-xl border text-left transition cursor-pointer shrink-0 whitespace-nowrap ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-600 shadow-xs'
                    : isDay
                    ? 'bg-white/90 border-slate-200 text-slate-700 hover:border-emerald-400'
                    : 'bg-[#081b22] border-teal-900/60 text-slate-300 hover:border-emerald-500'
                }`}
              >
                <div className="text-[11px] font-extrabold tabular-nums">
                  {ms.pct}% · {ms.words} শব্দ
                </div>
                <div className={`text-[10px] ${active ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}`}>
                  {ms.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Coverage Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            ধাপ {activeMilestoneIdx + 1}: কুরআনের {activeMilestone.covered.toLocaleString('bn-BD')} / ৭৭,৪২৯ শব্দ (
            {activeMilestone.pct}%) বুঝে পড়া সম্ভব
          </span>
          <div className="w-full sm:w-52 h-2 rounded-full bg-slate-200 dark:bg-teal-950 overflow-hidden shrink-0">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${activeMilestone.pct}%` }}
            />
          </div>
        </div>

        {/* Unified Smart Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <input
            type="text"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            placeholder="আরবি শব্দ, বাংলা অর্থ, ৪৯ শব্দমূল (যেমন: রব, ইলম, ক্ষমা) খুঁজুন..."
            className={`w-full pl-9 pr-8 py-2 rounded-xl border text-xs sm:text-sm font-medium focus:outline-none ${
              isDay
                ? 'bg-white border-slate-200 text-slate-900 focus:border-emerald-600'
                : 'bg-[#07181f] border-teal-800 text-white focus:border-emerald-500'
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

      {/* 6 Creative Interactive Module Sub-Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {(
          [
            { id: 'words320', icon: Sparkles, label: '৩২০ শব্দ (৭৫%)' },
            { id: 'roots49', icon: GitBranch, label: '৪৯ শব্দমূল (৮০%)' },
            { id: 'bnar', icon: Languages, label: 'বাংলা-আরবি ও নাম' },
            { id: 'grammar', icon: Layers, label: '১-বর্ণ ও সহজ ব্যাকরণ' },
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

      {/* =================================================================== */}
      {/* TAB 1: TOP 320 WORDS (75.07%) + FLASHCARD STUDIO                    */}
      {/* =================================================================== */}
      {subTab === 'words320' && (
        <div className="space-y-3.5">
          {/* Controls Row: Tier Selector + POS Filter + Flashcard Mode */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {(
                [
                  { id: 'top19', label: 'শীর্ষ ১৯ (৩৩.৫%)' },
                  { id: '1_100', label: '১–১০০ (৫৭.৮%)' },
                  { id: '101_200', label: '১০১–২০০ (৬৮%)' },
                  { id: '201_320', label: '২০১–৩২০ (৭৫%)' },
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
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <select
                value={posFilter}
                onChange={(e) => {
                  setPosFilter(e.target.value as PosFilter);
                  setFlashcardIdx(0);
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

              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setFlashcardMode((p) => !p);
                  setFlashcardRevealed(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 ${
                  flashcardMode
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : isDay
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-emerald-950/50 border-emerald-600/50 text-emerald-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{flashcardMode ? 'তালিকা দেখুন' : 'ফ্ল্যাশকার্ড প্র্যাকটিস'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Flashcard Practice View */}
          {flashcardMode && currentFlashcard ? (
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
                    className={`px-2 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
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
                className={`rounded-2xl border p-6 text-center cursor-pointer transition space-y-3 ${
                  isDay
                    ? 'bg-white border-slate-200 hover:border-emerald-400'
                    : 'bg-[#06151b] border-teal-900/70 hover:border-emerald-500'
                }`}
              >
                <div className="font-arabic text-4xl sm:text-5xl font-bold text-slate-900 dark:text-amber-200 py-2">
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
          ) : (
            /* 320 Words Interactive Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filtered320Words.map((w) => {
                const isExpanded = expandedWordRank === w.rank;
                const isMastered = masteredRanks.includes(w.rank);
                return (
                  <div
                    key={w.rank}
                    className={`rounded-xl border p-3 transition space-y-2 ${
                      isMastered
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
                          <span>·</span>
                          <span>{POS_LABEL_BN[w.pos]}</span>
                          <span>·</span>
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
                          className={`px-2.5 py-1 rounded-xl border font-arabic text-xl font-bold cursor-pointer transition ${
                            activeAudioText === w.ar
                              ? 'bg-emerald-600 text-white border-emerald-500'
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
                          className={`w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer transition ${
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

                    {/* Expandable or Preview Quranic Example */}
                    <div
                      onClick={() => setExpandedWordRank(isExpanded ? null : w.rank)}
                      className={`p-2 rounded-lg border text-xs cursor-pointer ${
                        isDay
                          ? 'bg-slate-50/90 border-slate-200/80'
                          : 'bg-[#06151b]/90 border-teal-950'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-bold text-amber-700 dark:text-amber-300 shrink-0">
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
                        <p className="text-[11.5px] text-slate-600 dark:text-slate-300 mt-1.5 pt-1.5 border-t border-slate-200/60 dark:border-teal-900/50">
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
      {/* TAB 2: ALL 49 ARABIC 3-LETTER ROOTS (80% QURAN COVERAGE)            */}
      {/* =================================================================== */}
      {subTab === 'roots49' && (
        <div className="space-y-4">
          {/* Selected Root Detail Explorer */}
          {selectedRoot && (
            <div
              className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 ${
                isDay
                  ? 'bg-gradient-to-br from-amber-50/70 via-white to-emerald-50/60 border-emerald-200'
                  : 'bg-gradient-to-br from-[#071c23] via-[#06171d] to-[#0b232a] border-teal-800'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                    শব্দমূল #{selectedRoot.num} / ৪৯ · কুরআনে মোট {selectedRoot.totalCount.toLocaleString('bn-BD')} বার
                  </div>
                  <h4 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    {selectedRoot.coreMeaningBn}
                  </h4>
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    বর্ণনাম: {selectedRoot.rootNamesBn}
                  </p>
                </div>

                <div className="px-4 py-2 rounded-2xl bg-emerald-700 text-white font-arabic text-2xl sm:text-3xl font-bold dir-rtl shrink-0 shadow-xs">
                  {selectedRoot.rootLetters}
                </div>
              </div>

              {selectedRoot.introBn && (
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedRoot.introBn}
                </p>
              )}

              {/* Derived Forms Tree Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {selectedRoot.derived.map((item, dIdx) => (
                  <div
                    key={dIdx}
                    className={`rounded-xl border p-3 space-y-2 ${
                      isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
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
                        onClick={() => speakArabic(item.ar)}
                        className="px-2.5 py-1 rounded-xl border border-amber-300/60 bg-amber-50/70 dark:bg-[#0b232b] dark:border-teal-700 font-arabic text-lg font-bold text-slate-900 dark:text-amber-200 cursor-pointer shrink-0"
                      >
                        {item.ar}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => speakArabic(item.exampleAr)}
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
                ))}
              </div>
            </div>
          )}

          {/* All 49 Roots Selector Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>সকল ৪৯টি শব্দমূল (১ম ও ২য় খণ্ড · ৮০% কুরআন)</span>
              <span className="tabular-nums">{filteredRoots.length}টি মূল</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {filteredRoots.map((root) => {
                const isSelected = selectedRoot?.id === root.id;
                return (
                  <button
                    key={root.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setSelectedRootId(root.id);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-1 ${
                      isSelected
                        ? 'bg-emerald-700 text-white border-emerald-600 shadow-xs'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-800 hover:border-emerald-400'
                        : 'bg-[#081b22] border-teal-900/60 text-slate-200 hover:border-emerald-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 w-full">
                      <span
                        className={`text-[10.5px] font-bold tabular-nums ${
                          isSelected ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        #{root.num} · {root.totalCount}×
                      </span>
                      <span className="font-arabic text-base font-bold dir-rtl">{root.rootLetters}</span>
                    </div>
                    <div className="text-[11.5px] font-bold leading-snug line-clamp-2">{root.coreMeaningBn}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: BANGLA-ARABIC COGNATES, ALLAH 27 NAMES & PROPER NOUNS        */}
      {/* =================================================================== */}
      {subTab === 'bnar' && (
        <div className="space-y-4">
          {/* Sub-section Switcher */}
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
                        ? 'bg-emerald-600 text-white border-emerald-500'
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

          {/* 3A: Bangla-Arabic Cognate Families */}
          {bnArSection === 'families' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredBnArFamilies.map((fam) => (
                <div
                  key={fam.id}
                  className={`rounded-2xl border p-3.5 space-y-2.5 ${
                    isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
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
                        className={`w-full p-2 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer transition ${
                          isDay
                            ? 'bg-slate-50/80 border-slate-200/80 hover:border-emerald-400'
                            : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                            {fm.meaningBn}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {fm.count} বার · [{fm.ref}]
                          </div>
                        </div>
                        <span className="font-arabic text-lg font-bold text-emerald-800 dark:text-amber-200 shrink-0">
                          {fm.ar}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3B: Allah's 27 Attributes + Roots */}
          {bnArSection === 'names27' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {ALLAH_27_NAMES_ROOTS.map((nm) => (
                <button
                  key={nm.rank}
                  type="button"
                  onClick={() => speakArabic(nm.nameAr)}
                  className={`p-3.5 rounded-2xl border text-left space-y-1.5 cursor-pointer transition ${
                    isDay
                      ? 'bg-white border-slate-200 hover:border-emerald-400'
                      : 'bg-[#081b22] border-teal-900/60 hover:border-emerald-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                      #{nm.rank} · {nm.count}× · মূল {nm.root}
                    </span>
                    <span className="font-arabic text-xl font-bold text-amber-800 dark:text-amber-200 dir-rtl">
                      {nm.nameAr}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                    {nm.nameBn}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">সম্পর্কিত: {nm.relatedBn}</div>
                </button>
              ))}
            </div>
          )}

          {/* 3C: Proper Nouns & Cosmos */}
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
                          isDay
                            ? 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                            : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                        }`}
                      >
                        <div className="font-arabic text-lg font-bold text-slate-900 dark:text-amber-200 dir-rtl">
                          {it.ar}
                        </div>
                        <div className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{it.bn}</div>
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
      {/* TAB 4: 1-LETTER KEYS, MULTI-LETTER DECODER, PREPOSITIONS & GRAMMAR  */}
      {/* =================================================================== */}
      {subTab === 'grammar' && (
        <div className="space-y-5">
          {/* 4A: Interactive Multi-Letter Word Decoder */}
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDay
                ? 'bg-gradient-to-br from-emerald-50/80 to-white border-emerald-200'
                : 'bg-gradient-to-br from-[#071d23] to-[#08181f] border-teal-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  শব্দ-বিশ্লেষক (বহু-বর্ণের আরবি শব্দ ভেঙে পড়ুন)
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  যেকোনো অংশে ট্যাপ করে উপসর্গ, মূল শব্দ ও সর্বনাম আলাদা করে দেখুন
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
                        ? 'bg-emerald-600 text-white border-emerald-500'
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
                              ? 'bg-amber-700 text-white border-amber-600 scale-105'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-900 hover:border-emerald-400'
                              : 'bg-[#081b22] border-teal-800 text-amber-100 hover:border-emerald-500'
                          }`}
                        >
                          <div className="font-arabic text-xl font-bold">{part.ar}</div>
                          <div
                            className={`text-[10px] font-sans ${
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

          {/* 4B: 12 One-Letter Grammar Keys */}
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

          {/* 4C: Visual Prepositions Map */}
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                অব্যয়ের ভিজ্যুয়াল মানচিত্র (অধ্যায় ৬.৪)
              </h4>
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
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
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : isDay
                        ? 'bg-slate-50 border-slate-200 text-slate-700'
                        : 'bg-[#06151b] border-teal-800 text-slate-300'
                    }`}
                  >
                    {pg.titleBn.split(' ')[1]}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const pg = PREPOSITION_GROUPS.find((g) => g.id === selectedPrepGroupId) || PREPOSITION_GROUPS[0];
              return (
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-600 dark:text-slate-300">{pg.subtitleBn}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {pg.items.map((it, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => speakArabic(it.ar)}
                        className={`p-2.5 rounded-xl border text-left space-y-1 cursor-pointer transition ${
                          isDay
                            ? 'bg-slate-50 border-slate-200 hover:border-emerald-400'
                            : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-arabic text-lg font-bold text-amber-800 dark:text-amber-200 dir-rtl">
                            {it.ar}
                          </span>
                          {it.count && (
                            <span className="text-[10px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
                              {it.count}×
                            </span>
                          )}
                        </div>
                        <div className="text-[11.5px] font-bold text-slate-700 dark:text-slate-200">
                          {it.meaningBn}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* 4D: Easy Grammar Studio (Plurals, Pronouns, Verbs, Irab, 6-Way Word Order) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {/* Noun Plurals & Irab */}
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

            {/* Pronouns Matrix, Verbs & 6-Way Word Order */}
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
                  ক্রিয়ার কাল, কর্মবাচ্য ও ১০ম ফর্ম (সৃজনশীল রূপান্তর)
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

              {/* Interactive 6-Way Flexible Word Order */}
              <div
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  isDay
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-amber-950/20 border-amber-600/30'
                }`}
              >
                <h4 className="text-xs sm:text-sm font-extrabold text-amber-900 dark:text-amber-200">
                  বাক্যে শব্দের ক্রম বদলালেও অর্থ ঠিক থাকে যেভাবে (৬ উপায়):
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {GRAMMAR_SECTION_DATA.flexibleWordOrder.sentenceBn}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 dir-rtl">
                  {GRAMMAR_SECTION_DATA.flexibleWordOrder.forms.map((fm, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveWordOrderIdx(idx);
                        speakArabic(fm);
                      }}
                      className={`p-2 rounded-lg border font-arabic text-base font-bold cursor-pointer transition ${
                        activeWordOrderIdx === idx
                          ? 'bg-emerald-700 text-white border-emerald-600'
                          : isDay
                          ? 'bg-white border-amber-200 text-slate-900'
                          : 'bg-[#081b22] border-teal-800 text-amber-100'
                      }`}
                    >
                      {fm}
                    </button>
                  ))}
                </div>
                <p className="text-[11.5px] font-semibold text-emerald-800 dark:text-emerald-300">
                  ✓ {GRAMMAR_SECTION_DATA.flexibleWordOrder.noteBn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: RABBANA STEP-BY-STEP TRACKER + 6 WORD-BY-WORD SURAHS         */}
      {/* =================================================================== */}
      {subTab === 'surahs' && (
        <div className="space-y-4">
          {/* Rabbana Atina (2:201) 5-Stage Progress Tracker */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
              isDay
                ? 'bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/50 border-emerald-200'
                : 'bg-gradient-to-br from-[#071f26] via-[#06181f] to-[#0a232b] border-teal-800'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  ধাপে ধাপে আয়াত অনুবাদ ট্র্যাকার ({RABBANA_AYAH_DATA.ref})
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  অধ্যায় ৩ থেকে অধ্যায় ৮ এগোনোর সাথে সাথে কতগুলো শব্দ পরিচিত হচ্ছে দেখুন
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakArabic(RABBANA_AYAH_DATA.arabicFull)}
                className="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> পুরো আয়াত শুনুন
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {RABBANA_AYAH_DATA.stages.map((st, idx) => (
                <button
                  key={st.stageNum}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setRabbanaStageIdx(idx);
                  }}
                  className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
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

          {/* 6 Surah Switcher + Hide/Show Quiz Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {ORTHO_6_SURAHS.map((su) => (
                <button
                  key={su.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedSurahId(su.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer transition ${
                    selectedSurahId === su.id
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700'
                      : 'bg-[#081b22] border-teal-900/60 text-slate-300'
                  }`}
                >
                  {su.titleBn}
                </button>
              ))}
            </div>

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

          {/* Selected Surah Unit */}
          <WordByWordUnitCard
            unit={selectedSurah}
            isDay={isDay}
            quizHideAllMeanings={quizHideAllMeanings}
            revealedTokens={revealedTokens}
            onToggleReveal={(k) => setRevealedTokens((p) => ({ ...p, [k]: !p[k] }))}
            onSpeak={speakArabic}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 6: APPENDIX B - WHAT WE SAY IN NAMAZ (WORD BY WORD)             */}
      {/* =================================================================== */}
      {subTab === 'namaz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {NAMAZ_WORD_BY_WORD_UNITS.map((nu) => (
                <button
                  key={nu.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setSelectedNamazId(nu.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border cursor-pointer transition ${
                    selectedNamazId === nu.id
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700'
                      : 'bg-[#081b22] border-teal-900/60 text-slate-300'
                  }`}
                >
                  {nu.titleBn}
                </button>
              ))}
            </div>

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

          <WordByWordUnitCard
            unit={selectedNamazUnit}
            isDay={isDay}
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
  quizHideAllMeanings: boolean;
  revealedTokens: Record<string, boolean>;
  onToggleReveal: (key: string) => void;
  onSpeak: (text: string) => void;
}

const WordByWordUnitCard: React.FC<WordByWordUnitCardProps> = ({
  unit,
  isDay,
  quizHideAllMeanings,
  revealedTokens,
  onToggleReveal,
  onSpeak,
}) => {
  return (
    <div className="space-y-3.5">
      <div
        className={`rounded-2xl border p-4 space-y-2 ${
          isDay ? 'bg-white border-slate-200' : 'bg-[#081b22] border-teal-900/60'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{unit.titleBn}</h4>
            <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">{unit.refBn}</p>
          </div>
          {unit.titleAr && (
            <span className="font-arabic text-xl font-bold text-amber-800 dark:text-amber-200 dir-rtl">
              {unit.titleAr}
            </span>
          )}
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
                  className={`p-2 rounded-xl border flex items-center justify-between gap-2 text-left cursor-pointer ${
                    isDay
                      ? 'bg-amber-50/70 border-amber-200/80 hover:border-emerald-400'
                      : 'bg-[#06151b] border-teal-950 hover:border-emerald-500'
                  }`}
                >
                  <span className="text-[11.5px] font-semibold text-slate-700 dark:text-slate-200">
                    {vb.meaningBn}
                  </span>
                  <span className="font-arabic text-base font-bold text-slate-900 dark:text-amber-200 dir-rtl shrink-0">
                    {vb.ar}
                  </span>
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
          {/* Full Ayah Header */}
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] font-bold tabular-nums text-emerald-700 dark:text-emerald-300 shrink-0">
              #{segIdx + 1}
            </span>
            <button
              type="button"
              onClick={() => onSpeak(seg.arabicFull)}
              className="font-arabic text-xl sm:text-2xl font-bold text-slate-900 dark:text-amber-100 dir-rtl text-right leading-loose hover:text-emerald-600 cursor-pointer flex-1"
            >
              {seg.arabicFull}
            </button>
          </div>

          {/* Interactive Word-by-Word Token Grid */}
          <div className="flex flex-wrap gap-2 dir-rtl">
            {seg.tokens.map((tok, tokIdx) => {
              const tokKey = `${unit.id}-${segIdx}-${tokIdx}`;
              const showMeaning = !quizHideAllMeanings || revealedTokens[tokKey];
              return (
                <button
                  key={tokIdx}
                  type="button"
                  onClick={() => {
                    onSpeak(tok.ar);
                    if (quizHideAllMeanings) onToggleReveal(tokKey);
                  }}
                  className={`px-3 py-2 rounded-xl border text-center cursor-pointer transition ${
                    isDay
                      ? 'bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50'
                      : 'bg-[#06151b] border-teal-900/70 hover:border-emerald-500 hover:bg-emerald-950/30'
                  }`}
                >
                  <div className="font-arabic text-lg font-bold text-slate-900 dark:text-amber-200">
                    {tok.ar}
                  </div>
                  <div
                    className={`text-[11px] font-sans font-semibold mt-0.5 ${
                      showMeaning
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

          {/* Full Translation & Grammar Clues */}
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
