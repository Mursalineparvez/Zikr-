import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  ChevronRight,
  Compass,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Table,
  X,
  Copy,
  Check,
  ArrowRight,
  Download,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  ATLAS_OF_QURAN_ENTRIES,
  findAtlasEntriesForTopic,
  searchAtlasEntries,
} from '../data/atlasOfQuranData';
import { AtlasCategory, AtlasEntry } from '../data/atlasTypes';
import { getAtlasEntryLocalized, getAtlasUI } from '../utils/atlasTranslations';
import { QuranAtlasInteractiveMap } from './QuranAtlasInteractiveMap';
import { soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';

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

  const [selectedCategory, setSelectedCategory] = useState<AtlasCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [activeTableFilter, setActiveTableFilter] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);

  // Automatically find matching entries if active topic is provided, or search/browse all
  const matchedEntries = useMemo(() => {
    if (activeTopicNameBn || activeTopicAyahs.length > 0) {
      return findAtlasEntriesForTopic(activeTopicNameBn, activeTopicNameEn, activeTopicAyahs);
    }
    return ATLAS_OF_QURAN_ENTRIES;
  }, [activeTopicNameBn, activeTopicNameEn, activeTopicAyahs]);

  const displayedEntries = useMemo(() => {
    let result = searchQuery.trim()
      ? searchAtlasEntries(searchQuery, selectedCategory)
      : selectedCategory === 'all'
      ? matchedEntries
      : ATLAS_OF_QURAN_ENTRIES.filter((e) => e.category === selectedCategory);
    return result;
  }, [searchQuery, selectedCategory, matchedEntries]);

  const activeEntry: AtlasEntry = useMemo(() => {
    if (selectedEntryId) {
      const found = ATLAS_OF_QURAN_ENTRIES.find((e) => e.id === selectedEntryId);
      if (found) return found;
    }
    return matchedEntries[0] || ATLAS_OF_QURAN_ENTRIES[0];
  }, [selectedEntryId, matchedEntries]);

  const activeLoc = getAtlasEntryLocalized(activeEntry, selectedLanguage);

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

  return (
    <div
      className={`rounded-[26px] border shadow-xl overflow-hidden transition-all duration-300 ${
        isDay
          ? 'bg-gradient-to-br from-[#FBF9F5] via-white to-emerald-50/40 border-emerald-200 text-stone-900'
          : 'bg-gradient-to-br from-[#06161c] via-[#091f27] to-[#041116] border-emerald-800/40 text-slate-100 shadow-black/60'
      } ${isModal ? 'max-w-5xl w-full max-h-[90vh] flex flex-col my-auto' : 'w-full'}`}
    >
      {/* Panel Top Header Bar */}
      <div
        className={`px-4 sm:px-6 py-3.5 border-b flex items-center justify-between gap-3 ${
          isDay ? 'bg-emerald-50/70 border-emerald-200/80' : 'bg-[#0b242f] border-teal-900/50'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center font-black shadow-md shrink-0">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold font-serif truncate text-[#006747] dark:text-emerald-300">
              {ui.atlasTitle}
            </h3>
            <p className="text-[11px] opacity-75 truncate">
              {activeTopicNameBn ? `${ui.sidePanelSubtitle}: ${activeTopicNameBn}` : ui.atlasSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold font-mono">
            {ui.authorCredit}
          </span>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onClose();
              }}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isDay ? 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100' : 'bg-[#0d2a35] border-teal-800 text-slate-200 hover:bg-[#133847]'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className={`p-3.5 border-b space-y-3 ${isDay ? 'bg-stone-50/70 border-stone-200' : 'bg-[#081d26] border-teal-900/40'}`}>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className={`w-full pl-10 pr-9 py-2 rounded-2xl border text-xs sm:text-sm font-medium transition focus:outline-none shadow-2xs ${
              isDay
                ? 'bg-white border-stone-300 text-stone-900 focus:border-emerald-600'
                : 'bg-[#05141b] border-teal-800 text-white focus:border-emerald-500'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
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
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  active
                    ? 'bg-[#006747] text-white border-[#006747] shadow-xs'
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

      {/* Split Body Layout (Left: Entries Selector List / Right: Interactive Map & Details) */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x ${isDay ? 'divide-stone-200' : 'divide-teal-900/45'} overflow-y-auto max-h-[72vh]`}>
        {/* Left Column: Entries List (4 Cols) */}
        <div className="lg:col-span-5 p-3.5 space-y-2 overflow-y-auto max-h-[60vh] lg:max-h-[70vh]">
          <div className="flex items-center justify-between text-[11px] font-bold px-1 opacity-70">
            <span>{isBn ? 'সংশ্লিষ্ট এটলাস অধ্যায় ও স্থানসমূহ' : 'Matching Atlas Chapters'}</span>
            <span>{displayedEntries.length} {ui.showingRows}</span>
          </div>

          {displayedEntries.length === 0 ? (
            <div className="p-6 text-center space-y-2">
              <span className="text-2xl">🔍</span>
              <p className="text-xs opacity-75">{ui.noMatchesFound}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {displayedEntries.map((entry) => {
                const isSelected = activeEntry.id === entry.id;
                const loc = getAtlasEntryLocalized(entry, selectedLanguage);
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setSelectedEntryId(entry.id);
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer space-y-1.5 shadow-2xs ${
                      isSelected
                        ? isDay
                          ? 'bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600/30 shadow-xs'
                          : 'bg-[#0d313d] border-emerald-500 ring-1 ring-emerald-400/30 shadow-xs'
                        : isDay
                        ? 'bg-white border-stone-200 hover:bg-stone-50'
                        : 'bg-[#071921] border-[#143442] hover:bg-[#0c2633]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                        {entry.pdfPages}
                      </span>
                      {entry.mentionCount && (
                        <span className="text-[10px] font-bold opacity-70">
                          {entry.mentionCount} {ui.mentions}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold leading-snug font-serif">
                      {loc.title}
                    </h4>
                    <p className="text-[11px] opacity-75 line-clamp-2 leading-relaxed">
                      {loc.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Active Atlas Entry Detail, Interactive Map & Verse Tables (7 Cols) */}
        <div className="lg:col-span-7 p-4 sm:p-5 space-y-5 overflow-y-auto">
          {/* Header of Selected Entry */}
          <div className="space-y-2 pb-3 border-b border-stone-200/80 dark:border-teal-900/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                {activeLoc.era} ({activeEntry.pdfPages})
              </span>
              {activeLoc.mentionLabel && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {activeLoc.mentionLabel}
                </span>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-extrabold font-serif leading-tight">
              {activeLoc.title}
            </h2>
            {activeEntry.subtitleEn && (
              <p className="text-xs text-stone-600 dark:text-teal-300 font-medium">
                {activeEntry.subtitleEn}
              </p>
            )}
            <p className="text-xs sm:text-sm leading-relaxed opacity-90 pt-1">
              {activeLoc.summary}
            </p>
          </div>

          {/* Interactive Map Component (SVG + Leaflet + Schematic Overlay) */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider opacity-75 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{ui.locationsTitle}</span>
            </h4>
            <QuranAtlasInteractiveMap
              entry={activeEntry}
              themeMode={themeMode}
              selectedLanguage={selectedLanguage}
            />
          </div>

          {/* Historical & Geographical Insights */}
          {activeLoc.historicalNotes && activeLoc.historicalNotes.length > 0 && (
            <div className={`p-4 rounded-2xl border space-y-2.5 ${isDay ? 'bg-amber-50/60 border-amber-200/80' : 'bg-[#081e28] border-amber-500/25'}`}>
              <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                <span>📜</span>
                <span>{ui.historicalNotesTitle}</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm leading-relaxed pl-1">
                {activeLoc.historicalNotes.map((note, nIdx) => (
                  <li key={nIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Archaeological & Source Notes */}
          {activeLoc.archaeologicalNotes && activeLoc.archaeologicalNotes.length > 0 && (
            <div className={`p-4 rounded-2xl border space-y-2.5 ${isDay ? 'bg-sky-50/60 border-sky-200/80' : 'bg-[#07202c] border-sky-500/25'}`}>
              <h4 className="text-xs font-bold text-sky-900 dark:text-sky-200 flex items-center gap-1.5">
                <span>🏛️</span>
                <span>{ui.archaeologyTitle}</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm leading-relaxed pl-1">
                {activeLoc.archaeologicalNotes.map((arch, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0 mt-2" />
                    <span>{arch}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Qur'anic Verse Occurrence Table */}
          {activeEntry.verseOccurrences && activeEntry.verseOccurrences.length > 0 && (
            <div className="space-y-3 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider opacity-75 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{ui.verseOccurrencesTitle}</span>
              </h4>

              <div className={`rounded-2xl border overflow-hidden ${isDay ? 'border-stone-200 bg-white' : 'border-teal-900/60 bg-[#071921]'}`}>
                <div className={`grid grid-cols-12 px-4 py-2.5 border-b text-[11px] font-bold ${isDay ? 'bg-stone-100 border-stone-200' : 'bg-[#0a232e] border-teal-900/60'}`}>
                  <span className="col-span-4 sm:col-span-3">{ui.surahColumn}</span>
                  <span className="col-span-5 sm:col-span-6">{ui.ayahsColumn}</span>
                  <span className="col-span-3 sm:col-span-3 text-right">Action</span>
                </div>
                <div className="divide-y divide-stone-100 dark:divide-teal-900/30 text-xs">
                  {activeEntry.verseOccurrences.map((occ, oIdx) => {
                    const sName = isBn ? occ.surahNameBn : occ.surahNameEn;
                    return (
                      <div key={oIdx} className="grid grid-cols-12 px-4 py-2.5 items-center gap-2">
                        <span className="col-span-4 sm:col-span-3 font-bold truncate">
                          {occ.surah}. {sName}
                        </span>
                        <span className="col-span-5 sm:col-span-6 font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                          {occ.ayahs}
                          {occ.noteBn || occ.noteEn ? ` (${isBn ? occ.noteBn || occ.noteEn : occ.noteEn || occ.noteBn})` : ''}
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
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[10px] hover:bg-emerald-700 transition cursor-pointer inline-flex items-center gap-1 ml-auto"
                            >
                              <span>{ui.readInQuran}</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Complete Historical Tables (e.g. 56 Saraya, 27 Ghazawat, 14 Idols, 11 Riddah Armies, 34 Appendix) */}
          {activeEntry.tables && activeEntry.tables.map((tbl) => (
            <div key={tbl.id} className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wider opacity-75 flex items-center gap-1.5">
                  <Table className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{isBn ? tbl.titleBn : tbl.titleEn}</span>
                </h4>
                <div className="relative w-40 sm:w-52">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-stone-400" />
                  <input
                    type="text"
                    value={activeTableFilter}
                    onChange={(e) => setActiveTableFilter(e.target.value)}
                    placeholder={ui.tableFilterPlaceholder}
                    className={`w-full pl-8 pr-7 py-1 rounded-lg border text-[11px] font-medium transition focus:outline-none ${
                      isDay ? 'bg-white border-stone-300 text-stone-900' : 'bg-[#05141b] border-teal-800 text-white'
                    }`}
                  />
                  {activeTableFilter && (
                    <button type="button" onClick={() => setActiveTableFilter('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700">
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <div className={`rounded-2xl border overflow-x-auto ${isDay ? 'border-stone-200 bg-white' : 'border-teal-900/60 bg-[#071921]'}`}>
                <table className="w-full text-left text-xs whitespace-nowrap sm:whitespace-normal">
                  <thead className={`border-b text-[11px] font-bold ${isDay ? 'bg-stone-100 border-stone-200 text-stone-700' : 'bg-[#0a232e] border-teal-900/60 text-slate-200'}`}>
                    <tr>
                      {(isBn ? tbl.headersBn : tbl.headersEn).map((h, hIdx) => (
                        <th key={hIdx} className="px-3.5 py-2.5">{h}</th>
                      ))}
                      <th className="px-3.5 py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-teal-900/30">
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
                        const cells = isBn ? row.cellsBn : row.cellsEn;
                        return (
                          <tr key={rIdx} className={`transition ${isDay ? 'hover:bg-stone-50' : 'hover:bg-[#0c2633]'}`}>
                            {cells.map((cell, cIdx) => (
                              <td key={cIdx} className={`px-3.5 py-2.5 ${cIdx === 0 ? 'font-mono font-bold opacity-80 w-12' : ''}`}>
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
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[10px] hover:bg-emerald-700 transition cursor-pointer inline-flex items-center gap-1"
                                >
                                  <span>{ui.readInQuran}</span>
                                  <ArrowRight className="w-2.5 h-2.5" />
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Copy Full Entry Summary Button */}
          <div className="pt-3 border-t border-stone-200/80 dark:border-teal-900/50 flex items-center justify-between">
            <span className="text-[11px] opacity-70 font-mono">
              Atlas ID: {activeEntry.id} · {activeEntry.pdfPages}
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
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                copiedToast
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : isDay
                  ? 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200'
                  : 'bg-[#0d2a35] hover:bg-[#133847] text-slate-200 border-teal-800'
              }`}
            >
              {copiedToast ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedToast ? (isBn ? 'কপি হয়েছে' : 'Copied!') : (isBn ? 'এটলাস নোট কপি' : 'Copy Atlas Note')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
