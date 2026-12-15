import React, { useState, useMemo, useEffect } from 'react';
import {
  Compass,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Layers,
  Briefcase,
  Target,
  Check,
  Copy,
  Sparkles,
  BookOpen,
  ArrowUpRight,
  Scale,
  Lightbulb,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';
import {
  CORE_SKILL_INTRO,
  CORE_MINDSET_COMPARISON,
  ECOSYSTEM_METRICS,
  CORE_SKILL_PILLARS,
  MODERN_PROFESSION_MATRIX,
  PERSONAL_ACTION_PLAN,
  COMMON_MISCONCEPTIONS,
  CoreSkillPillar,
} from '../data/sahabaCoreSkillData';

interface SahabaCoreSkillShowcaseProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onSelectSahaba: (sahabaId: string) => void;
  isExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

type ShowcaseTab = 'pillars' | 'ecosystem' | 'action';
type PillarGroupFilter = 'all' | CoreSkillPillar['categoryGroup'];

const STORAGE_KEY_PLAN = 'islamic_companion_core_skill_plan_v1';

function toBnDigits(input: string | number): string {
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(input).replace(/\d/g, (d) => bn[Number(d)]);
}

interface StoredPlanState {
  completedSteps: number[];
  notes: Record<number, string>;
  selectedProfessionId: string;
}

const DEFAULT_PLAN_STATE: StoredPlanState = {
  completedSteps: [],
  notes: {},
  selectedProfessionId: 'prof-it',
};

export const SahabaCoreSkillShowcase: React.FC<SahabaCoreSkillShowcaseProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onSelectSahaba,
  isExpanded: isExpandedProp,
  onExpandedChange,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn' || selectedLanguage === 'ar';

  const formatNum = (val: string | number) => (isBn ? toBnDigits(val) : String(val));

  const [internalExpanded, setInternalExpanded] = useState<boolean>(false);
  const isControlled = typeof isExpandedProp === 'boolean';
  const isExpanded = isControlled ? isExpandedProp : internalExpanded;

  const setExpandedState = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(isExpanded) : next;
    if (isControlled) {
      onExpandedChange?.(resolved);
    } else {
      setInternalExpanded(resolved);
    }
  };

  const [activeTab, setActiveTab] = useState<ShowcaseTab>('pillars');
  const [groupFilter, setGroupFilter] = useState<PillarGroupFilter>('all');
  const [selectedPillarId, setSelectedPillarId] = useState<string>(CORE_SKILL_PILLARS[0].id);

  const [planState, setPlanState] = useState<StoredPlanState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PLAN);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
          notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
          selectedProfessionId: parsed.selectedProfessionId || 'prof-it',
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PLAN_STATE;
  });

  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PLAN, JSON.stringify(planState));
    } catch {
      // ignore quota errors
    }
  }, [planState]);

  const filteredPillars = useMemo(() => {
    if (groupFilter === 'all') return CORE_SKILL_PILLARS;
    return CORE_SKILL_PILLARS.filter((p) => p.categoryGroup === groupFilter);
  }, [groupFilter]);

  const activePillar = useMemo(() => {
    const found = filteredPillars.find((p) => p.id === selectedPillarId);
    return found || filteredPillars[0] || CORE_SKILL_PILLARS[0];
  }, [filteredPillars, selectedPillarId]);

  const activePillarIdx = useMemo(
    () => CORE_SKILL_PILLARS.findIndex((p) => p.id === activePillar.id),
    [activePillar]
  );

  const activeProfession = useMemo(() => {
    return (
      MODERN_PROFESSION_MATRIX.find((p) => p.id === planState.selectedProfessionId) ||
      MODERN_PROFESSION_MATRIX[0]
    );
  }, [planState.selectedProfessionId]);

  const handleToggleExpand = () => {
    if (soundEnabled) soundHaptics.playTap();
    setExpandedState((prev) => !prev);
  };

  const handleSelectTab = (tab: ShowcaseTab) => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveTab(tab);
    if (!isExpanded) setExpandedState(true);
  };

  const handleOpenPillarByNumber = (pillarNum: number) => {
    if (soundEnabled) soundHaptics.playTap();
    const target = CORE_SKILL_PILLARS.find((p) => p.number === pillarNum);
    if (target) {
      setGroupFilter('all');
      setSelectedPillarId(target.id);
      setActiveTab('pillars');
      setExpandedState(true);
    }
  };

  const handleOpenPillarById = (pillarId: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setGroupFilter('all');
    setSelectedPillarId(pillarId);
    setActiveTab('pillars');
    setExpandedState(true);
  };

  const handleStepToggle = (stepNo: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setPlanState((prev) => {
      const exists = prev.completedSteps.includes(stepNo);
      return {
        ...prev,
        completedSteps: exists
          ? prev.completedSteps.filter((n) => n !== stepNo)
          : [...prev.completedSteps, stepNo],
      };
    });
  };

  const handleNoteChange = (stepNo: number, val: string) => {
    setPlanState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [stepNo]: val,
      },
    }));
  };

  const handleCopyActionPlan = async () => {
    if (soundEnabled) soundHaptics.playTap();
    const profName = isBn ? activeProfession.professionBn : activeProfession.professionEn;
    const lines = [
      isBn ? 'আমার সীরাহভিত্তিক কোর স্কিল ও ৭ দিনের অ্যাকশন প্ল্যান' : 'My Seerah Core Skill & 7-Day Action Plan',
      `${isBn ? 'নির্বাচিত ক্ষেত্র' : 'Selected Field'}: ${profName}`,
      '',
      ...PERSONAL_ACTION_PLAN.map((step) => {
        const done = planState.completedSteps.includes(step.stepNo) ? '[✓]' : '[ ]';
        const note = planState.notes[step.stepNo]?.trim();
        return `${done} ${isBn ? step.titleBn : step.titleEn}${note ? `\n   → ${note}` : ''}`;
      }),
      '',
      `“${isBn ? CORE_SKILL_INTRO.closingQuoteBn : CORE_SKILL_INTRO.closingQuoteEn}”`,
    ];
    await copyToClipboard(lines.join('\n'));
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2200);
  };

  const groupLabels: { key: PillarGroupFilter; bn: string; en: string }[] = [
    { key: 'all', bn: 'সকল ১২টি', en: 'All 12' },
    { key: 'governance', bn: 'অর্থনীতি ও রাষ্ট্র', en: 'Economy & State' },
    { key: 'knowledge', bn: 'জ্ঞান, মিডিয়া ও কূটনীতি', en: 'Knowledge & Media' },
    { key: 'defense', bn: 'প্রতিরক্ষা ও ইন্টেল', en: 'Strategy & Intel' },
    { key: 'operations', bn: 'প্রকৌশল ও সেবা', en: 'Engineering & Care' },
  ];

  const surfaceShell = isDay
    ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A]'
    : 'bg-[#082026] border-teal-900/60 text-slate-100';

  const subSurface = isDay
    ? 'bg-[#F4EFE4] border-[#E5E0D5]'
    : 'bg-[#05161a] border-teal-900/50';

  const cardSurface = isDay
    ? 'bg-white border-[#E5E0D5] hover:border-[#006747]/45'
    : 'bg-[#0a262d] border-teal-900/60 hover:border-emerald-500/45';

  const accentText = isDay ? 'text-[#006747]' : 'text-emerald-400';
  const warmAccentText = isDay ? 'text-[#9A3412]' : 'text-amber-300';
  const mutedText = isDay ? 'text-[#5C5952]' : 'text-slate-400';

  return (
    <div className="contents">
      {/* COMPACT SIDE-BY-SIDE EXHIBITION CARD (ROW 1 LEFT — MOBILE & DESKTOP) */}
      <article
        aria-label={isBn ? CORE_SKILL_INTRO.headlineBn : CORE_SKILL_INTRO.headlineEn}
        className={`col-start-1 row-start-1 h-full rounded-xl sm:rounded-2xl border overflow-hidden transition-colors shadow-sm flex flex-col justify-between min-w-0 ${
          isExpanded
            ? isDay
              ? 'border-[#006747]/55 bg-[#FBF9F5] text-[#1A1A1A]'
              : 'border-emerald-500/55 bg-[#082026] text-slate-100'
            : surfaceShell
        }`}
      >
        <div
          className={`p-2.5 sm:p-4 md:p-5 flex-1 flex flex-col justify-between gap-2 sm:gap-3.5 ${
            isDay ? 'bg-[#F7F4EE]' : 'bg-[#06181c]'
          }`}
        >
          <div className="space-y-1.5 sm:space-y-2 min-w-0">
            {/* Clean single-line editorial kicker */}
            <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.02em]">
              <span className={`inline-flex items-center gap-1 sm:gap-1.5 min-w-0 ${accentText}`}>
                <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate sm:hidden">
                  {isBn ? 'দক্ষতা ফ্রেমওয়ার্ক' : 'Core Skills'}
                </span>
                <span className="hidden sm:inline truncate">
                  {isBn ? 'সীরাহভিত্তিক দক্ষতা ফ্রেমওয়ার্ক' : 'Seerah Skill Framework'}
                </span>
              </span>
              <span className={`${warmAccentText} tabular-nums shrink-0 whitespace-nowrap hidden md:inline`}>
                {isBn
                  ? `${formatNum(12)} স্কিল · ${formatNum(28)} সাহাবি · ${formatNum(6)} ক্ষেত্র`
                  : '12 Skills · 28 Sahabah · 6 Paths'}
              </span>
            </div>

            <h2
              className={`text-xs sm:text-base md:text-lg font-black tracking-tight leading-snug line-clamp-2 sm:line-clamp-none ${
                isDay ? 'text-[#141413]' : 'text-white'
              }`}
            >
              {isBn ? CORE_SKILL_INTRO.headlineBn : CORE_SKILL_INTRO.headlineEn}
            </h2>

            <p className={`text-[10.5px] sm:text-xs md:text-[13px] leading-relaxed line-clamp-2 ${mutedText}`}>
              {isBn ? CORE_SKILL_INTRO.thesisBn : CORE_SKILL_INTRO.thesisEn}
            </p>
          </div>

          {/* Mobile compact metrics strip */}
          <div className={`sm:hidden text-[10px] font-bold tabular-nums truncate pt-0.5 ${warmAccentText}`}>
            {isBn
              ? `${formatNum(12)} স্কিল · ${formatNum(28)} সাহাবি · ${formatNum(6)} ক্ষেত্র`
              : '12 Skills · 28 Sahabah · 6 Paths'}
          </div>

          {/* Balanced single-row interactive quick tabs (Tablet/Desktop) */}
          <div className="hidden sm:flex flex-wrap items-center gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => handleSelectTab('pillars')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                activeTab === 'pillars' && isExpanded
                  ? isDay
                    ? 'bg-[#006747] text-white border-[#006747]'
                    : 'bg-emerald-600 text-white border-emerald-500'
                  : isDay
                  ? 'bg-white/90 text-[#3F3D37] border-[#E5E0D5] hover:border-[#006747]/50'
                  : 'bg-[#082026] text-slate-300 border-teal-900/60 hover:border-emerald-500/50'
              }`}
            >
              <Layers className="w-3 h-3 shrink-0" />
              <span>{isBn ? '১২ কোর স্কিল' : '12 Skills'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('ecosystem')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                activeTab === 'ecosystem' && isExpanded
                  ? isDay
                    ? 'bg-[#006747] text-white border-[#006747]'
                    : 'bg-emerald-600 text-white border-emerald-500'
                  : isDay
                  ? 'bg-white/90 text-[#3F3D37] border-[#E5E0D5] hover:border-[#006747]/50'
                  : 'bg-[#082026] text-slate-300 border-teal-900/60 hover:border-emerald-500/50'
              }`}
            >
              <Scale className="w-3 h-3 shrink-0" />
              <span>{isBn ? 'দৃষ্টিভঙ্গি ও ভুল ধারণা' : 'Mindset & Myths'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectTab('action')}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                activeTab === 'action' && isExpanded
                  ? isDay
                    ? 'bg-[#006747] text-white border-[#006747]'
                    : 'bg-emerald-600 text-white border-emerald-500'
                  : isDay
                  ? 'bg-white/90 text-[#3F3D37] border-[#E5E0D5] hover:border-[#006747]/50'
                  : 'bg-[#082026] text-slate-300 border-teal-900/60 hover:border-emerald-500/50'
              }`}
            >
              <Target className="w-3 h-3 shrink-0" />
              <span>
                {isBn ? 'পেশা ও প্ল্যান' : 'Action Plan'}
                {planState.completedSteps.length > 0 && (
                  <span className="ml-1 tabular-nums opacity-85">
                    ({formatNum(planState.completedSteps.length)}/{formatNum(3)})
                  </span>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Unified Bottom Action Bar */}
        <div
          className={`px-2.5 sm:px-4 md:px-5 py-2 sm:py-2.5 border-t flex items-center justify-between gap-2 ${
            isDay ? 'bg-[#FBF9F5] border-[#E5E0D5]' : 'bg-[#082026] border-teal-900/60'
          }`}
        >
          <span className={`hidden lg:inline text-[11px] font-semibold truncate ${mutedText}`}>
            {isBn ? 'সীরাহ পড়ি · গবেষণালব্ধ স্কিল আর্কাইভ' : 'Seerah Skill Archive'}
          </span>

          <button
            type="button"
            onClick={handleToggleExpand}
            className={`w-full lg:w-auto justify-center px-2 sm:px-3 py-1.5 rounded-lg border text-[10.5px] sm:text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
              isExpanded
                ? isDay
                  ? 'bg-[#006747] text-white border-[#006747] hover:bg-[#00553a]'
                  : 'bg-emerald-700 text-white border-emerald-500 hover:bg-emerald-600'
                : isDay
                ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747] hover:text-[#006747]'
                : 'bg-[#0b272f] border-teal-800 text-emerald-200 hover:border-emerald-400'
            }`}
          >
            <span className="sm:hidden">
              {isExpanded
                ? isBn
                  ? 'সংক্ষিপ্ত করুন'
                  : 'Collapse'
                : isBn
                ? 'ফ্রেমওয়ার্ক দেখুন'
                : 'Explore'}
            </span>
            <span className="hidden sm:inline">
              {isExpanded
                ? isBn
                  ? 'সংক্ষিপ্ত করুন'
                  : 'Collapse'
                : isBn
                ? 'সম্পূর্ণ ফ্রেমওয়ার্ক দেখুন'
                : 'Explore Framework'}
            </span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 shrink-0" />}
          </button>
        </div>
      </article>

      {/* EXPANDED EXHIBITION CONTENT (FULL-WIDTH ROW BELOW BOTH CARDS) */}
      {isExpanded && (
        <section
          aria-label={isBn ? CORE_SKILL_INTRO.headlineBn : CORE_SKILL_INTRO.headlineEn}
          className={`col-span-2 rounded-2xl border overflow-hidden transition-colors shadow-sm ${surfaceShell}`}
        >
          <div
            className={`px-3.5 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${
              isDay ? 'bg-[#F7F4EE] border-[#E5E0D5]' : 'bg-[#06181c] border-teal-900/60'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Compass className={`w-4 h-4 shrink-0 ${accentText}`} />
              <span className="text-xs sm:text-sm font-black truncate">
                {isBn ? CORE_SKILL_INTRO.headlineBn : CORE_SKILL_INTRO.headlineEn}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Mobile/App tab switcher inside expanded bar */}
              <div className="flex sm:hidden items-center gap-1">
                {(['pillars', 'ecosystem', 'action'] as ShowcaseTab[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleSelectTab(t)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold border whitespace-nowrap cursor-pointer ${
                      activeTab === t
                        ? isDay
                          ? 'bg-[#006747] text-white border-[#006747]'
                          : 'bg-emerald-600 text-white border-emerald-500'
                        : isDay
                        ? 'bg-white text-[#3F3D37] border-[#D6CFC2]'
                        : 'bg-[#0b272f] text-slate-300 border-teal-800'
                    }`}
                  >
                    {t === 'pillars'
                      ? isBn
                        ? '১২ স্কিল'
                        : 'Skills'
                      : t === 'ecosystem'
                      ? isBn
                        ? 'দৃষ্টিভঙ্গি'
                        : 'Myths'
                      : isBn
                      ? 'প্ল্যান'
                      : 'Plan'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleToggleExpand}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                  isDay
                    ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                    : 'bg-[#0b272f] border-teal-800 text-emerald-200 hover:border-emerald-400'
                }`}
              >
                <span>{isBn ? 'বন্ধ করুন' : 'Close'}</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
          {/* =================================================================
              TAB 1: 12 CORE SKILL PILLARS & 28 CLICKABLE SAHABAH
             ================================================================= */}
          {activeTab === 'pillars' && (
            <div className="space-y-5">
              {/* Domain Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {groupLabels.map((grp) => {
                    const active = groupFilter === grp.key;
                    return (
                      <button
                        key={grp.key}
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setGroupFilter(grp.key);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap shrink-0 cursor-pointer transition ${
                          active
                            ? isDay
                              ? 'bg-[#9A3412] text-white border-[#9A3412]'
                              : 'bg-amber-500 text-slate-950 border-amber-400'
                            : isDay
                            ? 'bg-white text-[#5C5952] border-[#E5E0D5] hover:border-[#9A3412]/50'
                            : 'bg-[#05161a] text-slate-300 border-teal-900/60 hover:border-amber-400/50'
                        }`}
                      >
                        {isBn ? grp.bn : grp.en}
                      </button>
                    );
                  })}
                </div>

                <span className={`text-[11px] font-bold tabular-nums ${mutedText}`}>
                  {isBn
                    ? `প্রদর্শিত: ${formatNum(filteredPillars.length)}টি ক্ষেত্র`
                    : `Showing ${filteredPillars.length} domains`}
                </span>
              </div>

              {/* 12 Pillar Grid Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {filteredPillars.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setSelectedPillarId(pillar.id);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-1 ${
                        isActive
                          ? isDay
                            ? 'bg-[#006747] text-white border-[#006747] shadow-sm'
                            : 'bg-emerald-700 text-white border-emerald-400 shadow-sm'
                          : isDay
                          ? 'bg-white text-[#1A1A1A] border-[#E5E0D5] hover:border-[#006747]/50'
                          : 'bg-[#05161a] text-slate-200 border-teal-900/60 hover:border-emerald-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px] font-black tabular-nums">
                        <span className={isActive ? 'text-amber-200' : warmAccentText}>
                          {formatNum(pillar.number < 10 ? `0${pillar.number}` : pillar.number)}
                        </span>
                        <span className={`opacity-75 font-semibold`}>
                          {formatNum(pillar.companions.length)}
                          {isBn ? ' জন' : ''}
                        </span>
                      </div>
                      <span className="text-xs font-bold leading-snug line-clamp-2">
                        {isBn ? pillar.shortTitleBn : pillar.shortTitleEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Detailed Exhibition Plate */}
              <div className={`rounded-2xl border overflow-hidden ${subSurface}`}>
                {/* Pillar Header */}
                <div
                  className={`p-4 sm:p-5 border-b flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                    isDay ? 'bg-white border-[#E5E0D5]' : 'bg-[#0a262d] border-teal-900/60'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider">
                      <span className={`${warmAccentText} tabular-nums`}>
                        {isBn
                          ? `কোর স্কিল #${formatNum(activePillar.number < 10 ? `0${activePillar.number}` : activePillar.number)}`
                          : `Core Skill #${activePillar.number < 10 ? `0${activePillar.number}` : activePillar.number}`}
                      </span>
                      <span className={mutedText}>·</span>
                      <span className={accentText}>
                        {isBn
                          ? `${formatNum(activePillar.companions.length)} জন আদর্শ সাহাবি`
                          : `${activePillar.companions.length} Exemplary Companions`}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-xl font-black tracking-tight">
                      {isBn ? activePillar.titleBn : activePillar.titleEn}
                    </h3>
                    <p className={`text-xs sm:text-sm ${mutedText}`}>
                      {isBn ? activePillar.subtitleBn : activePillar.subtitleEn}
                    </p>
                  </div>

                  {/* Quick Prev / Next Pillar Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (activePillarIdx - 1 + CORE_SKILL_PILLARS.length) % CORE_SKILL_PILLARS.length;
                        if (soundEnabled) soundHaptics.playTap();
                        setGroupFilter('all');
                        setSelectedPillarId(CORE_SKILL_PILLARS[prevIdx].id);
                      }}
                      className={`p-2 rounded-lg border cursor-pointer transition ${
                        isDay
                          ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A] hover:border-[#006747]'
                          : 'bg-[#05161a] border-teal-900 text-slate-200 hover:border-emerald-400'
                      }`}
                      aria-label={isBn ? 'পূর্ববর্তী স্কিল' : 'Previous Skill'}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className={`px-2 text-xs font-bold tabular-nums ${mutedText}`}>
                      {formatNum(activePillar.number)}/{formatNum(12)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (activePillarIdx + 1) % CORE_SKILL_PILLARS.length;
                        if (soundEnabled) soundHaptics.playTap();
                        setGroupFilter('all');
                        setSelectedPillarId(CORE_SKILL_PILLARS[nextIdx].id);
                      }}
                      className={`p-2 rounded-lg border cursor-pointer transition ${
                        isDay
                          ? 'bg-[#FBF9F5] border-[#E5E0D5] text-[#1A1A1A] hover:border-[#006747]'
                          : 'bg-[#05161a] border-teal-900 text-slate-200 hover:border-emerald-400'
                      }`}
                      aria-label={isBn ? 'পরবর্তী স্কিল' : 'Next Skill'}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Companion Profiles Grid */}
                <div className="p-4 sm:p-5 space-y-4">
                  <div
                    className={`grid grid-cols-1 ${
                      activePillar.companions.length >= 3 ? 'md:grid-cols-2' : 'md:grid-cols-2'
                    } gap-3.5`}
                  >
                    {activePillar.companions.map((comp, idx) => (
                      <article
                        key={comp.sahabaId}
                        className={`p-4 rounded-xl border transition flex flex-col justify-between gap-3 ${cardSurface}`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-0.5">
                              <div className={`text-[10px] font-bold uppercase tracking-[0.1em] ${warmAccentText}`}>
                                {formatNum(idx + 1)}. {isBn ? comp.roleTitleBn : comp.roleTitleEn}
                              </div>
                              <h4 className={`text-sm sm:text-base font-black leading-snug ${accentText}`}>
                                {isBn ? comp.nameBn : comp.nameEn}
                              </h4>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                if (soundEnabled) soundHaptics.playTap();
                                onSelectSahaba(comp.sahabaId);
                              }}
                              className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                                isDay
                                  ? 'bg-[#FBF9F5] border-[#D6CFC2] text-[#006747] hover:bg-[#006747] hover:text-white hover:border-[#006747]'
                                  : 'bg-[#05161a] border-emerald-800/70 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                              }`}
                            >
                              <BookOpen className="w-3 h-3 shrink-0" />
                              <span>{isBn ? 'পূর্ণ জীবনী' : 'Read Bio'}</span>
                              <ArrowUpRight className="w-3 h-3 shrink-0" />
                            </button>
                          </div>

                          <p className={`text-xs sm:text-[13px] leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
                            {isBn ? comp.descriptionBn : comp.descriptionEn}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Process / Strategic Flow + Modern Equivalent */}
                  <div
                    className={`pt-4 border-t grid grid-cols-1 lg:grid-cols-3 gap-4 items-start ${
                      isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="lg:col-span-2 space-y-2">
                      <div className={`text-[10px] font-bold uppercase tracking-[0.12em] ${mutedText}`}>
                        {isBn ? activePillar.workflowLabelBn : activePillar.workflowLabelEn}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                        {(isBn ? activePillar.workflowStepsBn : activePillar.workflowStepsEn).map(
                          (stepText, sIdx) => (
                            <div
                              key={sIdx}
                              className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-2 ${
                                isDay
                                  ? 'bg-white border-[#E5E0D5] text-[#1A1A1A]'
                                  : 'bg-[#082026] border-teal-900/60 text-slate-200'
                              }`}
                            >
                              <span className={`text-[10px] font-black tabular-nums shrink-0 ${warmAccentText}`}>
                                {formatNum(sIdx + 1)}.
                              </span>
                              <span className="leading-snug">{stepText}</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div
                      className={`p-3 rounded-xl border ${
                        isDay
                          ? 'bg-white border-[#E5E0D5]'
                          : 'bg-[#082026] border-teal-900/60'
                      }`}
                    >
                      <div className={`text-[10px] font-bold uppercase tracking-[0.12em] mb-1 ${accentText}`}>
                        {isBn ? 'সমকালীন কর্মক্ষেত্রের সমান্তরাল' : 'Modern Field Equivalent'}
                      </div>
                      <p className={`text-xs font-semibold leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
                        {isBn ? activePillar.modernTaglineBn : activePillar.modernTaglineEn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =================================================================
              TAB 2: MINDSET SHIFT, 5-AXIS ECOSYSTEM & 2 MISCONCEPTIONS
             ================================================================= */}
          {activeTab === 'ecosystem' && (
            <div className="space-y-6">
              {/* Part A: Mindset Shift + Core Question */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-black tracking-tight">
                    {isBn ? CORE_MINDSET_COMPARISON.titleBn : CORE_MINDSET_COMPARISON.titleEn}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className={`p-4 rounded-xl border space-y-2.5 ${cardSurface}`}>
                    <div className={`text-[11px] font-black uppercase tracking-[0.1em] ${warmAccentText}`}>
                      {isBn ? CORE_MINDSET_COMPARISON.narrowTitleBn : CORE_MINDSET_COMPARISON.narrowTitleEn}
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                      {(isBn
                        ? CORE_MINDSET_COMPARISON.narrowPointsBn
                        : CORE_MINDSET_COMPARISON.narrowPointsEn
                      ).map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`font-black tabular-nums shrink-0 ${warmAccentText}`}>
                            {formatNum(i + 1)}.
                          </span>
                          <span className={isDay ? 'text-[#2D2B27]' : 'text-slate-200'}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`p-4 rounded-xl border space-y-2.5 ${cardSurface}`}>
                    <div className={`text-[11px] font-black uppercase tracking-[0.1em] ${accentText}`}>
                      {isBn ? CORE_MINDSET_COMPARISON.sahabaTitleBn : CORE_MINDSET_COMPARISON.sahabaTitleEn}
                    </div>
                    <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                      {(isBn
                        ? CORE_MINDSET_COMPARISON.sahabaPointsBn
                        : CORE_MINDSET_COMPARISON.sahabaPointsEn
                      ).map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`font-black tabular-nums shrink-0 ${accentText}`}>
                            {formatNum(i + 1)}.
                          </span>
                          <span className={isDay ? 'text-[#2D2B27]' : 'text-slate-200'}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Core Question Editorial Plate */}
                <div
                  className={`p-4 rounded-xl border text-center space-y-1 ${
                    isDay ? 'bg-[#F4EFE4] border-[#D6CFC2]' : 'bg-[#05161a] border-teal-800/70'
                  }`}
                >
                  <div className={`text-[10px] font-black uppercase tracking-[0.14em] ${warmAccentText}`}>
                    {isBn
                      ? CORE_MINDSET_COMPARISON.coreQuestionLabelBn
                      : CORE_MINDSET_COMPARISON.coreQuestionLabelEn}
                  </div>
                  <p className="text-sm sm:text-base font-black leading-relaxed max-w-3xl mx-auto">
                    {isBn ? CORE_MINDSET_COMPARISON.coreQuestionBn : CORE_MINDSET_COMPARISON.coreQuestionEn}
                  </p>
                </div>
              </div>

              {/* Part B: 5-Axis Ecosystem Analysis Chart */}
              <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${subSurface}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-black">
                      {isBn
                        ? 'সাহাবিদের বহুমুখী দক্ষতার ইকোসিস্টেম (সভ্যতা নির্মাণের ৫ স্তম্ভ)'
                        : 'Multifaceted Ecosystem of Companion Competencies'}
                    </h3>
                    <p className={`text-xs ${mutedText}`}>
                      {isBn
                        ? 'যেকোনো স্তম্ভে চাপ দিলে সরাসরি সংশ্লিষ্ট সাহাবিদের বিস্তারিত স্কিল পিলারে চলে যাবে'
                        : 'Click any ecosystem axis to jump straight into its corresponding Skill Pillar'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {ECOSYSTEM_METRICS.map((metric) => (
                    <button
                      key={metric.id}
                      type="button"
                      onClick={() => handleOpenPillarByNumber(metric.pillarNumber)}
                      className={`w-full text-left p-3 rounded-xl border transition cursor-pointer group ${cardSurface}`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <div className="min-w-0">
                          <span className={`text-xs sm:text-sm font-black group-hover:underline ${accentText}`}>
                            {isBn ? metric.titleBn : metric.titleEn}
                          </span>
                          <span className={`block sm:inline sm:ml-2 text-[11px] ${mutedText}`}>
                            — {isBn ? metric.focusBn : metric.focusEn}
                          </span>
                        </div>
                        <span className={`text-xs sm:text-sm font-black tabular-nums shrink-0 ${warmAccentText}`}>
                          {formatNum(metric.percentage)}%
                        </span>
                      </div>

                      <div
                        className={`w-full h-2.5 rounded-sm overflow-hidden ${
                          isDay ? 'bg-[#E8E2D5]' : 'bg-[#041216]'
                        }`}
                      >
                        <div
                          className={`h-full transition-all duration-500 ${
                            isDay ? 'bg-[#006747]' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${metric.percentage}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Part C: 2 Common Misconceptions Refuted */}
              <div className="space-y-3">
                <h3 className="text-sm sm:text-base font-black">
                  {isBn ? 'প্রচলিত ২ প্রধান ভুল ধারণার অবসান' : '2 Common Misconceptions Refuted by Seerah'}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {COMMON_MISCONCEPTIONS.map((myth) => (
                    <article key={myth.no} className={`p-4 rounded-xl border space-y-3 ${cardSurface}`}>
                      <div className="space-y-1">
                        <div className={`text-[10px] font-black uppercase tracking-[0.1em] ${warmAccentText}`}>
                          {isBn ? myth.mythTitleBn : myth.mythTitleEn}
                        </div>
                        <p className="text-xs sm:text-sm font-bold italic opacity-90">
                          {isBn ? myth.mythQuoteBn : myth.mythQuoteEn}
                        </p>
                      </div>

                      <div
                        className={`pt-3 border-t space-y-2 ${
                          isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                        }`}
                      >
                        <div className={`text-[10px] font-black uppercase tracking-[0.1em] ${accentText}`}>
                          {isBn ? myth.realityTitleBn : myth.realityTitleEn}
                        </div>
                        <p className={`text-xs leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
                          {isBn ? myth.realityTextBn : myth.realityTextEn}
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {myth.highlightSahabaIds.map((ref) => (
                            <button
                              key={ref.sahabaId}
                              type="button"
                              onClick={() => {
                                if (soundEnabled) soundHaptics.playTap();
                                onSelectSahaba(ref.sahabaId);
                              }}
                              className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                                isDay
                                  ? 'bg-[#FBF9F5] border-[#D6CFC2] text-[#006747] hover:bg-[#006747] hover:text-white'
                                  : 'bg-[#05161a] border-teal-800 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                              }`}
                            >
                              <span>{isBn ? ref.nameBn : ref.nameEn}</span>
                              <ArrowUpRight className="w-3 h-3 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =================================================================
              TAB 3: MODERN PROFESSIONS MATRIX + 3-STEP PERSONAL ACTION PLAN
             ================================================================= */}
          {activeTab === 'action' && (
            <div className="space-y-6">
              {/* Part A: Modern Profession Matcher */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-sm sm:text-base font-black">
                    {isBn
                      ? 'আধুনিক পেশা ও দ্বীনি সেবার ফ্রেমওয়ার্ক (আপনার ক্ষেত্র নির্বাচন করুন)'
                      : 'Modern Profession & Faith Contribution Matrix'}
                  </h3>
                  <p className={`text-xs ${mutedText}`}>
                    {isBn
                      ? 'আপনার বর্তমান পেশা বা অধ্যয়নের ক্ষেত্র বেছে নিয়ে সংশ্লিষ্ট সাহাবি মডেল ও তাৎক্ষণিক প্রয়োগ দেখুন'
                      : 'Choose your profession to uncover your prophetic-era archetypes and modern impact roadmap'}
                  </p>
                </div>

                {/* Profession Selector Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {MODERN_PROFESSION_MATRIX.map((prof) => {
                    const active = prof.id === activeProfession.id;
                    return (
                      <button
                        key={prof.id}
                        type="button"
                        onClick={() => {
                          if (soundEnabled) soundHaptics.playTap();
                          setPlanState((prev) => ({ ...prev, selectedProfessionId: prof.id }));
                        }}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? isDay
                              ? 'bg-[#006747] text-white border-[#006747]'
                              : 'bg-emerald-700 text-white border-emerald-400'
                            : cardSurface
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Briefcase
                            className={`w-4 h-4 shrink-0 ${
                              active ? 'text-amber-200' : accentText
                            }`}
                          />
                          <span className="text-xs font-bold leading-snug">
                            {isBn ? prof.professionBn : prof.professionEn}
                          </span>
                        </div>
                        <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : mutedText}`} />
                      </button>
                    );
                  })}
                </div>

                {/* Active Profession Blueprint Card */}
                <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${subSurface}`}>
                  <div className="space-y-1.5">
                    <div className={`text-[10px] font-black uppercase tracking-[0.12em] ${warmAccentText}`}>
                      {isBn ? 'আধুনিক প্রয়োগ ও দ্বীনি অবদান' : 'Modern Application & Deen Impact'}
                    </div>
                    <h4 className={`text-base sm:text-lg font-black ${accentText}`}>
                      {isBn ? activeProfession.professionBn : activeProfession.professionEn}
                    </h4>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
                      {isBn ? activeProfession.modernApplicationBn : activeProfession.modernApplicationEn}
                    </p>
                  </div>

                  <div
                    className={`pt-3 border-t grid grid-cols-1 md:grid-cols-2 gap-4 ${
                      isDay ? 'border-[#E5E0D5]' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className={`text-[10px] font-bold uppercase tracking-[0.12em] ${mutedText}`}>
                        {isBn ? 'আপনার অনুপ্রেরণাদায়ী সাহাবি মডেল' : 'Companion Role Models (Click for Bio)'}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProfession.archetypeSahabaIds.map((arch) => (
                          <button
                            key={arch.sahabaId}
                            type="button"
                            onClick={() => {
                              if (soundEnabled) soundHaptics.playTap();
                              onSelectSahaba(arch.sahabaId);
                            }}
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                              isDay
                                ? 'bg-white border-[#D6CFC2] text-[#006747] hover:bg-[#006747] hover:text-white'
                                : 'bg-[#082026] border-teal-800 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                            }`}
                          >
                            <span>{isBn ? arch.nameBn : arch.nameEn}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className={`text-[10px] font-bold uppercase tracking-[0.12em] ${mutedText}`}>
                        {isBn ? 'সংশ্লিষ্ট সীরাহ স্কিল পিলার' : 'Linked Core Skill Pillars'}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeProfession.matchingPillarIds.map((pid) => {
                          const pillar = CORE_SKILL_PILLARS.find((p) => p.id === pid);
                          if (!pillar) return null;
                          return (
                            <button
                              key={pid}
                              type="button"
                              onClick={() => handleOpenPillarById(pid)}
                              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition ${
                                isDay
                                  ? 'bg-white border-[#E5E0D5] text-[#9A3412] hover:border-[#9A3412]'
                                  : 'bg-[#082026] border-teal-900 text-amber-300 hover:border-amber-400'
                              }`}
                            >
                              <span className="tabular-nums">#{formatNum(pillar.number)}</span>
                              <span>{isBn ? pillar.shortTitleBn : pillar.shortTitleEn}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                      isDay ? 'bg-white border-[#E5E0D5]' : 'bg-[#082026] border-teal-900/60'
                    }`}
                  >
                    <Lightbulb className={`w-4 h-4 shrink-0 mt-0.5 ${warmAccentText}`} />
                    <p className="text-xs font-semibold leading-relaxed">
                      <span className={`font-black ${warmAccentText}`}>
                        {isBn ? 'প্রথম পদক্ষেপ: ' : 'First Action: '}
                      </span>
                      {isBn ? activeProfession.actionTipBn : activeProfession.actionTipEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Part B: 3-Step Personal Action Plan (Saved Locally) */}
              <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${subSurface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-black">
                      {isBn ? 'আজ থেকেই শুরু করার ৩ ধাপের অ্যাকশন প্ল্যান' : '3-Step Personal Action Plan (Start Today)'}
                    </h3>
                    <p className={`text-xs ${mutedText}`}>
                      {isBn
                        ? 'আপনার নিজস্ব পরিকল্পনা এখানে লিখে রাখুন — আপনার ডিভাইসে স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকবে'
                        : 'Check off steps and draft your concrete 7-day launch plan — saved automatically on your device'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyActionPlan}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                      copiedNotice
                        ? 'bg-[#006747] text-white border-[#006747]'
                        : isDay
                        ? 'bg-white border-[#D6CFC2] text-[#1A1A1A] hover:border-[#006747]'
                        : 'bg-[#082026] border-teal-800 text-emerald-200 hover:border-emerald-400'
                    }`}
                  >
                    {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copiedNotice
                        ? isBn
                          ? 'প্ল্যান কপি হয়েছে'
                          : 'Copied'
                        : isBn
                        ? 'প্ল্যান কপি করুন'
                        : 'Copy My Plan'}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {PERSONAL_ACTION_PLAN.map((step) => {
                    const isDone = planState.completedSteps.includes(step.stepNo);
                    return (
                      <div key={step.stepNo} className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${cardSurface}`}>
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className={`text-[10px] font-black uppercase tracking-[0.12em] ${warmAccentText}`}>
                                {step.codeName}
                              </div>
                              <h4 className={`text-sm font-black ${accentText}`}>
                                {isBn ? step.titleBn : step.titleEn}
                              </h4>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleStepToggle(step.stepNo)}
                              aria-label={isBn ? step.titleBn : step.titleEn}
                              className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition ${
                                isDone
                                  ? 'bg-[#006747] border-[#006747] text-white'
                                  : isDay
                                  ? 'bg-[#FBF9F5] border-[#D6CFC2] text-transparent hover:border-[#006747]'
                                  : 'bg-[#05161a] border-teal-800 text-transparent hover:border-emerald-400'
                              }`}
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          </div>

                          <p className={`text-xs leading-relaxed ${isDay ? 'text-[#2D2B27]' : 'text-slate-200'}`}>
                            {isBn ? step.descriptionBn : step.descriptionEn}
                          </p>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          </div>
        </section>
      )}
    </div>
  );
};
