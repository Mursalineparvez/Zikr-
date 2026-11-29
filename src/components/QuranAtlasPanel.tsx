import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  Compass,
  Copy,
  Search,
  Table,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  ATLAS_OF_QURAN_ENTRIES,
  findAtlasEntriesForTopic,
  searchAtlasEntries,
} from '../data/atlasOfQuranData';
import { AtlasCategory, AtlasEntry } from '../data/atlasTypes';
import {
  getAtlasEntryLocalized,
  getAtlasUI,
  getLocalizedTableContent,
} from '../utils/atlasTranslations';
import { getBareSurahName } from '../utils/surahNamesMultiLang';
import { QuranAtlasInteractiveMap } from './QuranAtlasInteractiveMap';
import { soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';
import { stepBackOr, useBackLayer } from '../utils/backNavigation';
import { TopicAyah } from '../data/quranTopicsData';

interface QuranAtlasPanelProps {
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  soundEnabled: boolean;
  activeTopicNameBn?: string;
  activeTopicNameEn?: string;
  activeTopicAyahs?: TopicAyah[];
  onJumpToSurah?: (surahNum: number, ayahNum: number) => void;
  onClose?: () => void;
  isModal?: boolean;
}

const BOOK_PART_ORDER: AtlasCategory[] = [
  'ancient_geography',
  'prophets',
  'nations_landmarks',
  'madinah_expeditions',
  'riddah',
  'appendix',
  'references',
];

export const QuranAtlasPanel: React.FC<QuranAtlasPanelProps> = ({
  themeMode,
  selectedLanguage,
  soundEnabled,
  activeTopicNameBn = '',
  activeTopicNameEn = '',
  activeTopicAyahs = [],
  onJumpToSurah,
  onClose,
  isModal = false,
}) => {
  const isDay = themeMode === 'day';
  const ui = getAtlasUI(selectedLanguage);
  const isBn = selectedLanguage === 'bn';
  const panelTopRef = useRef<HTMLDivElement>(null);

  const [viewMode, setViewMode] = useState<'book' | 'frequency'>('book');
  const [selectedCategory, setSelectedCategory] = useState<AtlasCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [activeTableFilter, setActiveTableFilter] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);

  // Register hardware/browser back layer so clicking device Back returns to the Atlas Index
  useBackLayer(
    selectedEntryId !== null && !isModal,
    () => setSelectedEntryId(null),
    'atlas-entry'
  );

  const orderedAllEntries = useMemo(
    () => [...ATLAS_OF_QURAN_ENTRIES].sort((a, b) => a.order - b.order),
    []
  );

  const matchedEntries = useMemo(() => {
    if (activeTopicNameBn || activeTopicAyahs.length > 0) {
      return [...findAtlasEntriesForTopic(activeTopicNameBn, activeTopicNameEn, activeTopicAyahs)].sort(
        (a, b) => a.order - b.order
      );
    }
    return orderedAllEntries;
  }, [activeTopicNameBn, activeTopicNameEn, activeTopicAyahs, orderedAllEntries]);

  const displayedEntries = useMemo(() => {
    const base = searchQuery.trim()
      ? searchAtlasEntries(searchQuery, selectedCategory)
      : selectedCategory === 'all'
      ? matchedEntries
      : orderedAllEntries.filter((e) => e.category === selectedCategory);
    return [...base].sort((a, b) => a.order - b.order);
  }, [searchQuery, selectedCategory, matchedEntries, orderedAllEntries]);

  const groupedEntries = useMemo(() => {
    const groups: Array<{ category: AtlasCategory; items: AtlasEntry[] }> = [];
    for (const cat of BOOK_PART_ORDER) {
      const items = displayedEntries.filter((e) => e.category === cat);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    }
    return groups;
  }, [displayedEntries]);

  const activeEntry: AtlasEntry | null = useMemo(() => {
    if (!selectedEntryId) return null;
    return orderedAllEntries.find((e) => e.id === selectedEntryId) || null;
  }, [selectedEntryId, orderedAllEntries]);

  const activeLoc = activeEntry ? getAtlasEntryLocalized(activeEntry, selectedLanguage) : null;

  const navigationList = displayedEntries.length > 0 ? displayedEntries : orderedAllEntries;
  const activeIdx = activeEntry ? navigationList.findIndex((e) => e.id === activeEntry.id) : -1;
  const prevEntry = activeIdx > 0 ? navigationList[activeIdx - 1] : null;
  const nextEntry =
    activeIdx >= 0 && activeIdx < navigationList.length - 1
      ? navigationList[activeIdx + 1]
      : null;

  const frequencyEntries = useMemo(() => {
    return orderedAllEntries
      .filter((e) => typeof e.mentionCount === 'number' && e.mentionCount > 0)
      .sort((a, b) => (b.mentionCount || 0) - (a.mentionCount || 0));
  }, [orderedAllEntries]);

  const maxMentionCount = frequencyEntries[0]?.mentionCount || 1;

  const scrollToPanelTop = () => {
    if (panelTopRef.current) {
      panelTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openEntry = (id: string) => {
    setSelectedEntryId(id);
    setActiveTableFilter('');
    setViewMode('book');
    if (soundEnabled) soundHaptics.playTap();
    scrollToPanelTop();
  };

  const handleBackToIndex = () => {
    if (soundEnabled) soundHaptics.playTap();
    setActiveTableFilter('');
    if (isModal) {
      setSelectedEntryId(null);
    } else {
      stepBackOr(() => setSelectedEntryId(null));
    }
    scrollToPanelTop();
  };

  const categoriesList: Array<{ id: AtlasCategory | 'all'; label: string }> = [
    { id: 'all', label: ui.categories.all },
    { id: 'ancient_geography', label: ui.categories.ancient_geography },
    { id: 'prophets', label: ui.categories.prophets },
    { id: 'nations_landmarks', label: ui.categories.nations_landmarks },
    { id: 'madinah_expeditions', label: ui.categories.madinah_expeditions },
    { id: 'riddah', label: ui.categories.riddah },
    { id: 'appendix', label: ui.categories.appendix },
    { id: 'references', label: ui.categories.references },
  ];

  const surfaceBg = isDay
    ? 'bg-[#FBF9F5] border-stone-200 text-stone-900'
    : 'bg-[#06161c] border-teal-900/50 text-slate-100';
  const headerStripBg = isDay
    ? 'bg-[#F7F4EE] border-stone-200'
    : 'bg-[#09202a] border-teal-900/50';
  const hairlineDivider = isDay ? 'border-stone-200' : 'border-teal-900/50';

  return (
    <div
      ref={panelTopRef}
      className={`rounded-2xl border overflow-hidden transition-colors duration-200 ${surfaceBg} ${
        isModal ? 'max-w-6xl w-full max-h-[90vh] flex flex-col my-auto' : 'w-full'
      }`}
    >
      {/* Editorial Masthead Bar */}
      <div className={`px-4 sm:px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${headerStripBg}`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#006747] text-white flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h3 className="text-base sm:text-lg font-extrabold font-serif text-balance text-[#006747] dark:text-emerald-300">
                {ui.atlasTitle}
              </h3>
              <span className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                · {ui.authorCredit}
              </span>
            </div>
            <p className="text-xs text-stone-600 dark:text-slate-300 truncate">
              {activeTopicNameBn ? `${ui.sidePanelSubtitle}: ${activeTopicNameBn}` : ui.atlasSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Index / Frequency Toggle */}
          <div
            className={`inline-flex rounded-lg border p-0.5 ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#06161c] border-teal-900/60'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setViewMode('book');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                viewMode === 'book'
                  ? 'bg-[#006747] text-white'
                  : isDay
                  ? 'text-stone-700 hover:bg-stone-100'
                  : 'text-slate-300 hover:bg-[#0d2a35]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{ui.allSubPages}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('frequency');
                setSelectedEntryId(null);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                viewMode === 'frequency'
                  ? 'bg-[#006747] text-white'
                  : isDay
                  ? 'text-stone-700 hover:bg-stone-100'
                  : 'text-slate-300 hover:bg-[#0d2a35]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{ui.chronologyView}</span>
            </button>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onClose();
              }}
              aria-label="Close Atlas"
              className={`p-2 rounded-lg border transition cursor-pointer shrink-0 ${
                isDay
                  ? 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                  : 'bg-[#0d2a35] border-teal-800 text-slate-200 hover:bg-[#133847]'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* VIEW 1: VERSE FREQUENCY INDEX */}
      {viewMode === 'frequency' ? (
        <div className={`p-4 sm:p-6 space-y-4 ${isModal ? 'overflow-y-auto max-h-[75vh]' : ''}`}>
          <div className={`flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b ${hairlineDivider}`}>
            <h4 className="text-base sm:text-lg font-extrabold font-serif text-balance">
              {ui.statsMentionsTitle}
            </h4>
            <span className="text-xs font-mono tabular-nums text-stone-500 dark:text-slate-400">
              {frequencyEntries.length} {ui.showingRows}
            </span>
          </div>

          <div className="divide-y divide-stone-200/80 dark:divide-teal-900/40 border border-stone-200 dark:border-teal-900/50 rounded-xl overflow-hidden bg-white dark:bg-[#071921]">
            {frequencyEntries.map((item, idx) => {
              const loc = getAtlasEntryLocalized(item, selectedLanguage);
              const count = item.mentionCount || 0;
              const pct = Math.max(4, Math.round((count / maxMentionCount) * 100));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openEntry(item.id)}
                  className={`w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 transition cursor-pointer ${
                    isDay ? 'hover:bg-[#F7F4EE]' : 'hover:bg-[#0c2633]'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5 sm:w-2/5 min-w-0">
                    <span className="text-xs font-mono tabular-nums text-stone-400 dark:text-slate-500 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold font-serif truncate">
                        {loc.title}
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                        {item.pdfPages} · {loc.era}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1 h-2.5 rounded-sm bg-stone-100 dark:bg-[#0b2530] overflow-hidden">
                      <div
                        className="h-full bg-[#006747] dark:bg-emerald-500 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-24 text-right text-xs font-mono font-bold tabular-nums text-[#006747] dark:text-emerald-300 shrink-0">
                      {count} {ui.mentions}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : !activeEntry || !activeLoc ? (
        /* VIEW 2: BEAUTIFUL BOOK TABLE OF CONTENTS (INDEX SCREEN) */
        <div className={isModal ? 'overflow-y-auto max-h-[78vh]' : ''}>
          {/* Search & Book Part Filter Strip */}
          <div className={`px-4 sm:px-6 py-3.5 border-b space-y-3 ${headerStripBg}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  className={`w-full pl-10 pr-9 py-2 rounded-xl border text-xs sm:text-sm font-medium transition focus:outline-none ${
                    isDay
                      ? 'bg-white border-stone-300 text-stone-900 focus:border-[#006747]'
                      : 'bg-[#05141b] border-teal-800 text-white focus:border-emerald-500'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <span className="text-xs font-mono tabular-nums text-stone-500 dark:text-slate-400 shrink-0">
                {displayedEntries.length} {ui.showingRows}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
              {categoriesList.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer border ${
                      active
                        ? 'bg-[#006747] text-white border-[#006747]'
                        : isDay
                        ? 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                        : 'bg-[#0a232e] border-teal-900/60 text-slate-300 hover:bg-[#0e2f3d]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Book Table of Contents Grid */}
          <div className="p-4 sm:p-6 space-y-6">
            {displayedEntries.length === 0 ? (
              <div className="p-10 text-center space-y-2 border rounded-xl border-stone-200 dark:border-teal-900/50 bg-white dark:bg-[#071921]">
                <p className="text-sm font-medium text-stone-600 dark:text-slate-300">
                  {ui.noMatchesFound}
                </p>
              </div>
            ) : (
              groupedEntries.map((grp, gIdx) => (
                <section key={grp.category} className="space-y-3">
                  {/* Book Part Editorial Heading */}
                  <div className={`flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b ${hairlineDivider}`}>
                    <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#006747] dark:text-emerald-300">
                      {String(gIdx + 1).padStart(2, '0')}. {ui.bookPartLabels[grp.category]}
                    </h4>
                    <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                      {grp.items.length} {ui.showingRows}
                    </span>
                  </div>

                  {/* Clean Responsive Index Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {grp.items.map((entry) => {
                      const loc = getAtlasEntryLocalized(entry, selectedLanguage);
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => openEntry(entry.id)}
                          className={`group text-left p-4 rounded-xl border transition cursor-pointer flex flex-col justify-between gap-2.5 ${
                            isDay
                              ? 'bg-white border-stone-200 hover:border-[#006747] hover:bg-[#F7F4EE]/60'
                              : 'bg-[#071921] border-teal-900/50 hover:border-emerald-500/70 hover:bg-[#0b232e]'
                          }`}
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-baseline justify-between gap-2 text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                              <span className="font-bold text-[#006747] dark:text-emerald-300">
                                {entry.order === 0 ? '00' : String(entry.order).padStart(2, '0')} · {entry.pdfPages}
                              </span>
                              {entry.mentionCount && (
                                <span>
                                  {entry.mentionCount} {ui.mentions}
                                </span>
                              )}
                            </div>

                            <h5 className="text-sm sm:text-base font-bold font-serif leading-snug text-stone-900 dark:text-slate-100 group-hover:text-[#006747] dark:group-hover:text-emerald-300 transition-colors">
                              {loc.title}
                            </h5>

                            <p className="text-xs text-stone-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                              {loc.summary}
                            </p>
                          </div>

                          <div className={`pt-2 border-t ${hairlineDivider} flex items-center justify-between text-[11px] font-semibold text-stone-500 dark:text-slate-400`}>
                            <span className="truncate">{loc.era}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#006747] dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </div>
        </div>
      ) : (
        /* VIEW 3: DEDICATED EVENT / CHAPTER READING STAGE WITH BACK BUTTON */
        <div className={`bg-white dark:bg-[#071921] ${isModal ? 'overflow-y-auto max-h-[78vh]' : ''}`}>
          {/* Top Back-to-Index Navigation Ribbon */}
          <div className={`px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${headerStripBg}`}>
            <button
              type="button"
              onClick={handleBackToIndex}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                isDay
                  ? 'bg-white border-stone-300 text-stone-800 hover:bg-stone-100'
                  : 'bg-[#0c2633] border-teal-800 text-emerald-300 hover:bg-[#113546]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{ui.backToIndex}</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                {ui.bookPartLabels[activeEntry.category]}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={!prevEntry}
                  onClick={() => prevEntry && openEntry(prevEntry.id)}
                  title={ui.prevSubPage}
                  className={`p-1.5 rounded-lg border text-xs transition ${
                    prevEntry
                      ? isDay
                        ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer'
                        : 'bg-[#0c2633] border-teal-800 text-slate-200 hover:bg-[#113546] cursor-pointer'
                      : 'opacity-40 cursor-not-allowed border-stone-200 dark:border-teal-900/40'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={!nextEntry}
                  onClick={() => nextEntry && openEntry(nextEntry.id)}
                  title={ui.nextSubPage}
                  className={`p-1.5 rounded-lg border text-xs transition ${
                    nextEntry
                      ? isDay
                        ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer'
                        : 'bg-[#0c2633] border-teal-800 text-slate-200 hover:bg-[#113546] cursor-pointer'
                      : 'opacity-40 cursor-not-allowed border-stone-200 dark:border-teal-900/40'
                  }`}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto">
            {/* Chapter Masthead & Unboxed Metadata Strip */}
            <header className={`space-y-2 pb-4 border-b ${hairlineDivider}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs font-mono tabular-nums text-stone-500 dark:text-slate-400">
                <span>
                  {activeLoc.era} · {activeEntry.pdfPages}
                  {activeLoc.mentionLabel ? ` · ${activeLoc.mentionLabel}` : ''}
                </span>
                {activeEntry.titleAr && (
                  <span className="font-arabic text-sm text-[#006747] dark:text-emerald-300">
                    {activeEntry.titleAr}
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-balance leading-tight">
                {activeLoc.title}
              </h2>

              {activeLoc.subtitle && (
                <p className="text-xs sm:text-sm text-stone-600 dark:text-teal-300/90 font-medium">
                  {activeLoc.subtitle}
                </p>
              )}

              <p className="text-xs sm:text-sm leading-relaxed text-stone-700 dark:text-slate-200 pt-1">
                {activeLoc.summary}
              </p>
            </header>

            {/* Cartographic Plate & Schematics */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#006747] dark:text-emerald-400" />
                  <span>{ui.locationsTitle}</span>
                </h4>
                <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                  {activeEntry.locations.length} {isBn ? 'চিহ্নিত স্থান' : 'mapped sites'}
                </span>
              </div>
              <QuranAtlasInteractiveMap
                entry={activeEntry}
                themeMode={themeMode}
                selectedLanguage={selectedLanguage}
              />
            </section>

            {/* Historical & Geographical Insights */}
            {activeLoc.historicalNotes && activeLoc.historicalNotes.length > 0 && (
              <section className={`p-4 rounded-xl border space-y-3 ${isDay ? 'bg-[#FBF9F5] border-stone-200' : 'bg-[#081e28] border-teal-900/50'}`}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#006747] dark:text-emerald-300">
                  {ui.historicalNotesTitle}
                </h4>
                <ol className="divide-y divide-stone-200/70 dark:divide-teal-900/35 text-xs sm:text-sm leading-relaxed">
                  {activeLoc.historicalNotes.map((note, nIdx) => (
                    <li key={nIdx} className="py-2 first:pt-0 last:pb-0 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-stone-400 dark:text-slate-500 shrink-0">
                        {String(nIdx + 1).padStart(2, '0')}
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Archaeology & Primary Sources */}
            {activeLoc.archaeologicalNotes && activeLoc.archaeologicalNotes.length > 0 && (
              <section className={`p-4 rounded-xl border space-y-3 ${isDay ? 'bg-[#F7F4EE] border-stone-200' : 'bg-[#09202a] border-teal-900/50'}`}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-teal-300">
                  {ui.archaeologyTitle}
                </h4>
                <ol className="divide-y divide-stone-200/70 dark:divide-teal-900/35 text-xs sm:text-sm leading-relaxed">
                  {activeLoc.archaeologicalNotes.map((arch, aIdx) => (
                    <li key={aIdx} className="py-2 first:pt-0 last:pb-0 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-stone-400 dark:text-slate-500 shrink-0">
                        {String(aIdx + 1).padStart(2, '0')}
                      </span>
                      <span>{arch}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Qur'anic Verse Occurrence Table */}
            {activeEntry.verseOccurrences && activeEntry.verseOccurrences.length > 0 && (
              <section className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#006747] dark:text-emerald-400" />
                  <span>{ui.verseOccurrencesTitle}</span>
                </h4>

                <div className={`rounded-xl border overflow-hidden ${isDay ? 'border-stone-200 bg-white' : 'border-teal-900/50 bg-[#071921]'}`}>
                  <div className={`grid grid-cols-12 px-4 py-2.5 border-b text-[11px] font-bold ${headerStripBg}`}>
                    <span className="col-span-4 sm:col-span-3">{ui.surahColumn}</span>
                    <span className="col-span-5 sm:col-span-6">{ui.ayahsColumn}</span>
                    <span className="col-span-3 sm:col-span-3 text-right">{ui.actionColumn}</span>
                  </div>
                  <div className="divide-y divide-stone-200/70 dark:divide-teal-900/30 text-xs">
                    {activeEntry.verseOccurrences.map((occ, oIdx) => {
                      const localizedSurah = getBareSurahName(occ.surah, selectedLanguage);
                      const fallbackSurah = isBn ? occ.surahNameBn : occ.surahNameEn;
                      const sName = localizedSurah || fallbackSurah;
                      return (
                        <div key={oIdx} className="grid grid-cols-12 px-4 py-2.5 items-center gap-2">
                          <span className="col-span-4 sm:col-span-3 font-bold truncate tabular-nums">
                            {occ.surah}. {sName}
                          </span>
                          <span className="col-span-5 sm:col-span-6 font-mono font-semibold tabular-nums text-[#006747] dark:text-emerald-300">
                            {occ.ayahs}
                            {occ.noteBn || occ.noteEn
                              ? ` (${isBn ? occ.noteBn || occ.noteEn : occ.noteEn || occ.noteBn})`
                              : ''}
                          </span>
                          <div className="col-span-3 sm:col-span-3 text-right">
                            {onJumpToSurah && (
                              <button
                                type="button"
                                onClick={() => {
                                  const firstAyahNum = Number(occ.ayahs.split(/[,–-]/)[0].trim()) || 1;
                                  onJumpToSurah(occ.surah, firstAyahNum);
                                  if (soundEnabled) soundHaptics.playTap();
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#006747] text-white font-bold text-[11px] hover:bg-[#00553a] transition cursor-pointer inline-flex items-center gap-1 ml-auto whitespace-nowrap shrink-0"
                              >
                                <span>{ui.readInQuran}</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Complete Historical Tables */}
            {activeEntry.tables &&
              activeEntry.tables.map((tbl) => {
                const localizedTbl = getLocalizedTableContent(tbl, selectedLanguage);
                return (
                  <section key={tbl.id} className="space-y-2.5 pt-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-slate-300 flex items-center gap-1.5">
                        <Table className="w-3.5 h-3.5 text-[#006747] dark:text-emerald-400" />
                        <span>{localizedTbl.title}</span>
                      </h4>
                      <div className="relative w-44 sm:w-56">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
                        <input
                          type="text"
                          value={activeTableFilter}
                          onChange={(e) => setActiveTableFilter(e.target.value)}
                          placeholder={ui.tableFilterPlaceholder}
                          className={`w-full pl-8 pr-7 py-1.5 rounded-lg border text-xs font-medium transition focus:outline-none ${
                            isDay
                              ? 'bg-white border-stone-300 text-stone-900 focus:border-[#006747]'
                              : 'bg-[#05141b] border-teal-800 text-white focus:border-emerald-500'
                          }`}
                        />
                        {activeTableFilter && (
                          <button
                            type="button"
                            onClick={() => setActiveTableFilter('')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className={`rounded-xl border overflow-x-auto ${isDay ? 'border-stone-200 bg-white' : 'border-teal-900/50 bg-[#071921]'}`}>
                      <table className="w-full text-left text-xs whitespace-nowrap sm:whitespace-normal">
                        <thead className={`border-b text-[11px] font-bold ${headerStripBg}`}>
                          <tr>
                            {localizedTbl.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3.5 py-2.5">
                                {h}
                              </th>
                            ))}
                            <th className="px-3.5 py-2.5 text-right">{ui.actionColumn}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200/70 dark:divide-teal-900/30">
                          {tbl.rows
                            .filter((row) => {
                              if (!activeTableFilter.trim()) return true;
                              const q = activeTableFilter.toLowerCase();
                              return (
                                row.cellsEn.some((c) => c.toLowerCase().includes(q)) ||
                                row.cellsBn.some((c) => c.toLowerCase().includes(q))
                              );
                            })
                            .map((row, rIdx) => {
                              const cells = localizedTbl.getCells(row);
                              return (
                                <tr
                                  key={rIdx}
                                  className={`transition ${
                                    isDay ? 'hover:bg-[#F7F4EE]' : 'hover:bg-[#0c2633]'
                                  }`}
                                >
                                  {cells.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3.5 py-2.5 ${
                                        cIdx === 0 ? 'font-mono font-bold tabular-nums opacity-80 w-12' : ''
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                  <td className="px-3.5 py-2.5 text-right">
                                    {row.surahJump && onJumpToSurah && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (row.surahJump) {
                                            onJumpToSurah(row.surahJump.surah, row.surahJump.ayah);
                                            if (soundEnabled) soundHaptics.playTap();
                                          }
                                        }}
                                        className="px-2.5 py-1 rounded-lg bg-[#006747] text-white font-bold text-[11px] hover:bg-[#00553a] transition cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                                      >
                                        <span>{ui.readInQuran}</span>
                                        <ArrowRight className="w-3 h-3" />
                                      </button>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                );
              })}

            {/* Sub-Page Footer Navigation: Back to Index, Prev/Next, and Copy Citation */}
            <footer className={`pt-4 border-t ${hairlineDivider} flex flex-wrap items-center justify-between gap-3`}>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleBackToIndex}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                    isDay
                      ? 'bg-[#F7F4EE] border-stone-300 text-stone-800 hover:bg-stone-200/70'
                      : 'bg-[#0d2a35] border-teal-800 text-emerald-300 hover:bg-[#133847]'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{ui.backToIndex}</span>
                </button>

                <button
                  type="button"
                  disabled={!prevEntry}
                  onClick={() => prevEntry && openEntry(prevEntry.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                    prevEntry
                      ? isDay
                        ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer'
                        : 'bg-[#0d2a35] border-teal-800 text-slate-200 hover:bg-[#133847] cursor-pointer'
                      : 'opacity-40 cursor-not-allowed border-stone-200 dark:border-teal-900/40'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{ui.prevSubPage}</span>
                </button>
                <button
                  type="button"
                  disabled={!nextEntry}
                  onClick={() => nextEntry && openEntry(nextEntry.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                    nextEntry
                      ? isDay
                        ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100 cursor-pointer'
                        : 'bg-[#0d2a35] border-teal-800 text-slate-200 hover:bg-[#133847] cursor-pointer'
                      : 'opacity-40 cursor-not-allowed border-stone-200 dark:border-teal-900/40'
                  }`}
                >
                  <span>{ui.nextSubPage}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                  {activeEntry.pdfPages}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    const text = `[Atlas of the Qur'an: ${activeLoc.title}]\nEra: ${activeLoc.era} (${activeEntry.pdfPages})\n\n${activeLoc.summary}\n\nHistorical Insights:\n${activeLoc.historicalNotes.join('\n')}`;
                    copyToClipboard(text);
                    setCopiedToast(true);
                    setTimeout(() => setCopiedToast(false), 2500);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer ${
                    copiedToast
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : isDay
                      ? 'bg-[#F7F4EE] hover:bg-stone-200/70 text-stone-800 border-stone-300'
                      : 'bg-[#0d2a35] hover:bg-[#133847] text-slate-200 border-teal-800'
                  }`}
                >
                  {copiedToast ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedToast ? ui.copied : ui.copyNote}</span>
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
};
