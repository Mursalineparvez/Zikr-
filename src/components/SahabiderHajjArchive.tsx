import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Volume2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  ScrollText,
  Scale,
  Users,
  Clock,
  Bookmark,
  X,
  ArrowUp,
  UserCheck,
  Type,
  FileText,
  List,
} from 'lucide-react';
import type { ThemeMode, ZikrLanguage } from '../types';
import { soundHaptics, playArabicVoice, VoiceGender } from '../utils/audioHaptics';
import type { ShareableContent } from '../utils/shareDownload';
import { ShareDownloadButtons } from './ContentShareModal';
import { copyToClipboard } from '../utils/clipboard';
import {
  SAHABIDER_HAJJ_METADATA,
  SAHABIDER_HAJJ_FOREWORD,
  SAHABIDER_HAJJ_CHAPTERS,
  SAHABIDER_HAJJ_EVENTS,
  SAHABIDER_HAJJ_TIMELINE,
  SAHABIDER_HAJJ_BIBLIOGRAPHY_INTRO_QURAN_BN,
  SAHABIDER_HAJJ_BIBLIOGRAPHY,
  SAHABIDER_HAJJ_SAHABI_INDEX,
  SAHABIDER_HAJJ_MASAIL_INDEX,
  getSahabiHajjEventById,
  getEventsForChapter,
  searchSahabiderHajjEvents,
  formatSahabiEventPlainText,
  type SahabiHajjEvent,
  type SahabiBookContentBlock,
} from '../data/sahabiderHajjBook';

interface SahabiderHajjArchiveProps {
  soundEnabled: boolean;
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  voiceGender: VoiceGender;
  onOpenShareModal: (content: ShareableContent, focus: 'share' | 'download') => void;
}

type ArchiveSubTab = 'chapters' | 'reader' | 'foreword' | 'appendices' | 'search';
type AppendixSubTab = 'timeline' | 'bibliography' | 'sahabi' | 'masail' | 'author';
type ChapterViewMode = 'index' | 'continuous';
type FontScale = 'sm' | 'md' | 'lg';

const READ_STORAGE_KEY = 'zikrmate_sahabider_hajj_read_v1';
const LAST_EVENT_STORAGE_KEY = 'zikrmate_sahabider_hajj_last_event_v1';

const toBnDigits = (num: number | string): string =>
  String(num).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const SahabiderHajjArchive: React.FC<SahabiderHajjArchiveProps> = ({
  soundEnabled,
  themeMode,
  selectedLanguage,
  voiceGender,
  onOpenShareModal,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [subTab, setSubTab] = useState<ArchiveSubTab>('chapters');
  const [appendixTab, setAppendixTab] = useState<AppendixSubTab>('timeline');
  const [chapterViewMode, setChapterViewMode] = useState<ChapterViewMode>('index');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [selectedEventId, setSelectedEventId] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(LAST_EVENT_STORAGE_KEY);
      const parsed = saved ? Number(saved) : 1;
      return parsed >= 1 && parsed <= 115 ? parsed : 1;
    } catch {
      return 1;
    }
  });
  const [readIds, setReadIds] = useState<Record<number, boolean>>(() => {
    try {
      const s = localStorage.getItem(READ_STORAGE_KEY);
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAllNumberGrid, setShowAllNumberGrid] = useState(false);

  const readerTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LAST_EVENT_STORAGE_KEY, String(selectedEventId));
    } catch {
      // ignore storage failure
    }
  }, [selectedEventId]);

  const toggleReadStatus = (id: number) => {
    setReadIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleCopy = async (text: string, tag: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedId(tag);
      if (soundEnabled) soundHaptics.playTap();
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleSpeak = (arabicText: string) => {
    if (soundEnabled) soundHaptics.playTap();
    playArabicVoice(arabicText, voiceGender);
  };

  const openEventReader = (eventId: number) => {
    const clamped = Math.max(1, Math.min(115, eventId));
    const ev = getSahabiHajjEventById(clamped);
    if (ev) {
      setSelectedChapter(ev.chapterNumber);
    }
    setSelectedEventId(clamped);
    setSubTab('reader');
    if (soundEnabled) soundHaptics.playTap();
    setTimeout(() => {
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const activeChapter = useMemo(
    () => SAHABIDER_HAJJ_CHAPTERS.find((c) => c.number === selectedChapter) || SAHABIDER_HAJJ_CHAPTERS[0],
    [selectedChapter]
  );

  const activeChapterEvents = useMemo(() => getEventsForChapter(selectedChapter), [selectedChapter]);

  const activeEvent: SahabiHajjEvent = useMemo(
    () => getSahabiHajjEventById(selectedEventId) || SAHABIDER_HAJJ_EVENTS[0],
    [selectedEventId]
  );

  const activeEventChapter = useMemo(
    () =>
      SAHABIDER_HAJJ_CHAPTERS.find((c) => c.number === activeEvent.chapterNumber) ||
      SAHABIDER_HAJJ_CHAPTERS[0],
    [activeEvent.chapterNumber]
  );

  const activeEventChapterEvents = useMemo(
    () => getEventsForChapter(activeEvent.chapterNumber),
    [activeEvent.chapterNumber]
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchSahabiderHajjEvents(searchQuery).slice(0, 45);
  }, [searchQuery]);

  const matchingSahabis = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SAHABIDER_HAJJ_SAHABI_INDEX;
    return SAHABIDER_HAJJ_SAHABI_INDEX.filter((s) => s.nameBn.toLowerCase().includes(q));
  }, [searchQuery]);

  const totalReadCount = useMemo(
    () => Object.values(readIds).filter(Boolean).length,
    [readIds]
  );
  const overallProgressPct = Math.round((totalReadCount / 115) * 100);

  const bodyTextClass =
    fontScale === 'sm'
      ? 'text-[15px] leading-[1.85]'
      : fontScale === 'lg'
      ? 'text-[18px] sm:text-[19.5px] leading-[1.95]'
      : 'text-[16px] sm:text-[17px] leading-[1.9]';

  const handleShareEvent = (ev: SahabiHajjEvent, focus: 'share' | 'download') => {
    const ch = SAHABIDER_HAJJ_CHAPTERS.find((c) => c.number === ev.chapterNumber);
    const firstQuote = ev.blocks.find((b) => b.type === 'arabicQuote') as
      | Extract<SahabiBookContentBlock, { type: 'arabicQuote' }>
      | undefined;
    const plain = formatSahabiEventPlainText(ev);
    onOpenShareModal(
      {
        badge: `${SAHABIDER_HAJJ_METADATA.bookTitleBn} · ${ch ? ch.labelBn : ''}`,
        title: `ঘটনা ${ev.numberBn}: ${ev.titleBn}`,
        subtitle: ch?.titleBn,
        arabic: firstQuote?.arabic,
        body: ev.blocks
          .filter((b): b is Extract<SahabiBookContentBlock, { type: 'paragraph' }> => b.type === 'paragraph')
          .map((b) => b.textBn)
          .join('\n\n'),
        highlights: ev.masalah ? [`মাসআলা (${ev.masalah.numberBn}): ${ev.masalah.textBn}`] : undefined,
        reference: `সূত্র: ${ev.sourceRefBn} · পৃষ্ঠা ${toBnDigits(ev.pageNumber)}`,
        fullDocumentText: plain,
        fileNamePrefix: `Sahabider-Hajj-Event-${ev.id}`,
      },
      focus
    );
  };

  const handleShareChapter = (chapterNum: number, focus: 'share' | 'download') => {
    const ch = SAHABIDER_HAJJ_CHAPTERS.find((c) => c.number === chapterNum);
    const events = getEventsForChapter(chapterNum);
    if (!ch) return;
    const fullText = [
      `${SAHABIDER_HAJJ_METADATA.bookTitleBn} — ${ch.labelBn}: ${ch.titleBn}`,
      `পৃষ্ঠা ${toBnDigits(ch.pageNumber)} থেকে · মোট ${toBnDigits(events.length)}টি ঘটনা`,
      '',
      ...events.map((ev) => formatSahabiEventPlainText(ev)),
    ].join('\n\n────────────────────────\n\n');

    onOpenShareModal(
      {
        badge: `${SAHABIDER_HAJJ_METADATA.bookTitleBn} · ${ch.labelBn}`,
        title: ch.titleBn,
        subtitle: `${toBnDigits(events.length)}টি প্রামাণ্য ঘটনা`,
        body: `${ch.labelBn}: ${ch.titleBn} — সম্পূর্ণ অধ্যায়ের বিস্তারিত পাঠ।`,
        reference: `পৃষ্ঠা ${toBnDigits(ch.pageNumber)} · ${SAHABIDER_HAJJ_METADATA.authorBn}`,
        fullDocumentText: fullText,
        fileNamePrefix: `Sahabider-Hajj-Chapter-${ch.number}`,
      },
      focus
    );
  };

  const handleShareWholeBook = (focus: 'share' | 'download') => {
    const fullText = [
      `${SAHABIDER_HAJJ_METADATA.bookTitleBn} — ${SAHABIDER_HAJJ_METADATA.subtitleBn}`,
      `লেখক: ${SAHABIDER_HAJJ_METADATA.authorBn} · প্রকাশক: ${SAHABIDER_HAJJ_METADATA.publisherBn}`,
      '',
      '=== ভূমিকা ===',
      ...SAHABIDER_HAJJ_FOREWORD.map((b) =>
        b.type === 'arabicQuote'
          ? `${b.arabic}\n${b.translationBn || ''} ${b.sourceRefBn || ''}`
          : b.textBn
      ),
      '',
      ...SAHABIDER_HAJJ_EVENTS.map((ev) => formatSahabiEventPlainText(ev)),
    ].join('\n\n────────────────────────\n\n');

    onOpenShareModal(
      {
        badge: `${SAHABIDER_HAJJ_METADATA.publisherBn} · ${SAHABIDER_HAJJ_METADATA.publishedDateBn}`,
        title: SAHABIDER_HAJJ_METADATA.bookTitleBn,
        subtitle: SAHABIDER_HAJJ_METADATA.subtitleBn,
        arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ',
        body: `সাহাবায়ে কেরামের হজ ও উমরাহর ১১৫টি প্রামাণ্য ঐতিহাসিক ঘটনা, ৪১টি মাসআলা এবং ৪টি পরিশিষ্ট সংবলিত পূর্ণাঙ্গ ই-বুক (${SAHABIDER_HAJJ_METADATA.authorBn})।`,
        reference: `${SAHABIDER_HAJJ_METADATA.website} · ${SAHABIDER_HAJJ_METADATA.contact}`,
        fullDocumentText: fullText,
        fileNamePrefix: 'Sahabider-Hajj-O-Umrah-Full-Book',
      },
      focus
    );
  };

  const renderContentBlock = (blk: SahabiBookContentBlock, keyPrefix: string) => {
    if (blk.type === 'arabicQuote') {
      return (
        <div
          key={keyPrefix}
          className={`my-5 rounded-xl border p-4 sm:p-6 space-y-3 ${
            isDay
              ? 'bg-[#F7F4EE] border-[#DED5C3] text-stone-900'
              : 'bg-[#06181c] border-[#1b4a54] text-amber-50'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-2 pb-2.5 border-b ${
              isDay ? 'border-stone-200/80' : 'border-white/10'
            }`}
          >
            <span className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
              {blk.sourceRefBn || (isBn ? 'আরবি পাঠ ও দলীল' : 'Arabic Text')}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSpeak(blk.arabic)}
                className={`p-2 rounded-lg border cursor-pointer transition active:scale-95 ${
                  isDay
                    ? 'bg-[#006747] text-white border-[#00553a] hover:bg-[#005338]'
                    : 'bg-amber-400 text-slate-950 border-amber-300 hover:bg-amber-300'
                }`}
                title={isBn ? 'অডিও শুনুন' : 'Listen'}
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleCopy(blk.arabic, `${keyPrefix}_ar`)}
                className={`p-2 rounded-lg border cursor-pointer transition active:scale-95 ${
                  isDay
                    ? 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                    : 'bg-[#0c2d35] text-emerald-200 border-[#1c4b56] hover:bg-[#123c46]'
                }`}
                title={isBn ? 'আরবি কপি করুন' : 'Copy Arabic'}
              >
                {copiedId === `${keyPrefix}_ar` ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <p
            dir="rtl"
            lang="ar"
            className={`font-arabic text-xl sm:text-[26px] leading-[2.1] text-right font-bold ${
              isDay ? 'text-[#064e3b]' : 'text-amber-100'
            }`}
          >
            {blk.arabic}
          </p>

          {blk.translationBn && (
            <p className={`text-sm sm:text-base font-medium leading-relaxed ${isDay ? 'text-stone-800' : 'text-emerald-100'}`}>
              {blk.translationBn}
            </p>
          )}
        </div>
      );
    }

    if (blk.type === 'note') {
      return (
        <div
          key={keyPrefix}
          className={`my-4 rounded-xl border p-4 sm:p-5 text-sm leading-relaxed ${
            isDay
              ? 'bg-[#F4F7F5] border-[#CDE0D8] text-stone-700'
              : 'bg-[#06181c] border-[#163f47] text-emerald-200/90'
          }`}
        >
          <p className={`text-xs font-bold mb-1.5 ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
            টীকা ও সনদ পর্যালোচনা
          </p>
          <p>{blk.textBn}</p>
        </div>
      );
    }

    return (
      <p
        key={keyPrefix}
        className={`${bodyTextClass} ${isDay ? 'text-stone-800' : 'text-stone-100/95'}`}
      >
        {blk.textBn}
      </p>
    );
  };

  const renderEventArticleBody = (ev: SahabiHajjEvent, keyPrefix: string) => (
    <div className="space-y-4">
      <div className="space-y-4">
        {ev.blocks.map((blk, bIdx) => renderContentBlock(blk, `${keyPrefix}_blk_${bIdx}`))}
      </div>

      {ev.masalah && (
        <div
          className={`mt-5 rounded-xl border p-4 sm:p-5 space-y-2 ${
            isDay
              ? 'bg-[#F2F8F4] border-[#BAD7C6] text-stone-900'
              : 'bg-[#06201a] border-emerald-500/40 text-white'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-2 pb-2 border-b ${
              isDay ? 'border-emerald-900/10' : 'border-white/10'
            }`}
          >
            <span className={`text-xs sm:text-sm font-black ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
              মাসআলা (ঘটনা থেকে প্রাপ্ত শিক্ষা)
            </span>
            <span className={`text-xs font-bold tabular-nums ${isDay ? 'text-stone-600' : 'text-emerald-300'}`}>
              নং {ev.masalah.numberBn}
            </span>
          </div>
          <p className={`text-sm sm:text-base font-semibold leading-relaxed ${isDay ? 'text-stone-900' : 'text-emerald-50'}`}>
            {ev.masalah.textBn}
          </p>
        </div>
      )}

      {ev.sourceRefBn && (
        <div
          className={`mt-4 rounded-xl border p-3.5 sm:p-4 text-xs sm:text-sm space-y-1 ${
            isDay
              ? 'bg-stone-50 border-stone-200 text-stone-700'
              : 'bg-[#05161a] border-[#133a43] text-stone-300'
          }`}
        >
          <p className={`font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>সূত্র</p>
          <p className="leading-relaxed">{ev.sourceRefBn}</p>
        </div>
      )}
    </div>
  );

  return (
    <div ref={readerTopRef} className="space-y-5">
      {/* =================================================================== */}
      {/* EDITORIAL BOOK MASTHEAD                                             */}
      {/* =================================================================== */}
      <section
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
          isDay ? 'bg-[#FBF9F5] border-stone-200 text-stone-900' : 'bg-[#071c20] border-[#153e46] text-stone-100'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
              <span>{SAHABIDER_HAJJ_METADATA.publisherBn}</span>
              <span aria-hidden="true">·</span>
              <span>৯টি অধ্যায়</span>
              <span aria-hidden="true">·</span>
              <span>১১৫টি ঘটনা</span>
              <span aria-hidden="true">·</span>
              <span>২৭৫ পৃষ্ঠা</span>
              <span aria-hidden="true">·</span>
              <span>
                পঠিত {toBnDigits(totalReadCount)}/{toBnDigits(115)} ({toBnDigits(overallProgressPct)}%)
              </span>
            </div>

            <h2
              className={`text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug text-balance ${
                isDay ? 'text-stone-950' : 'text-white'
              }`}
            >
              {SAHABIDER_HAJJ_METADATA.bookTitleBn} : {SAHABIDER_HAJJ_METADATA.subtitleBn}
            </h2>

            <p className={`text-xs sm:text-sm ${isDay ? 'text-stone-600' : 'text-emerald-200/80'}`}>
              লেখক: {SAHABIDER_HAJJ_METADATA.authorBn} · প্রকাশকাল: {SAHABIDER_HAJJ_METADATA.publishedDateBn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openEventReader(selectedEventId)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
                isDay
                  ? 'bg-[#006747] border-[#00553a] text-white hover:bg-[#005338]'
                  : 'bg-amber-400 border-amber-300 text-slate-950 hover:bg-amber-300'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {totalReadCount > 0
                  ? `পড়া চালিয়ে যান (#${activeEvent.numberBn})`
                  : 'পড়া শুরু করুন (#১)'}
              </span>
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => handleShareWholeBook('share')}
              onDownload={() => handleShareWholeBook('download')}
            />
          </div>
        </div>

        {/* Reading Progress Bar */}
        <div className="space-y-1">
          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDay ? 'bg-stone-200' : 'bg-[#051519]'}`}>
            <div
              className={`h-full transition-all duration-300 ${isDay ? 'bg-[#006747]' : 'bg-amber-400'}`}
              style={{ width: `${Math.max(overallProgressPct, totalReadCount > 0 ? 2 : 0)}%` }}
            />
          </div>
        </div>

        {/* Clean Segmented Mode Navigation */}
        <div
          className={`flex items-center gap-1.5 p-1.5 rounded-xl border overflow-x-auto no-scrollbar ${
            isDay ? 'bg-stone-100 border-stone-200' : 'bg-[#05161a] border-[#133b44]'
          }`}
        >
          {(
            [
              { id: 'chapters', labelBn: 'সূচিপত্র ও অধ্যায়', labelEn: 'Chapters', icon: List },
              { id: 'reader', labelBn: `পাঠকক্ষ (#${activeEvent.numberBn})`, labelEn: `Reader (#${activeEvent.id})`, icon: BookOpen },
              { id: 'foreword', labelBn: 'ভূমিকা ও গ্রন্থপরিচিতি', labelEn: 'Foreword', icon: ScrollText },
              { id: 'appendices', labelBn: 'পরিশিষ্ট (ক–ঘ) ও লেখক', labelEn: 'Appendices', icon: Scale },
              { id: 'search', labelBn: 'সম্পূর্ণ বই খুঁজুন', labelEn: 'Search', icon: Search },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSubTab(tab.id);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                  active
                    ? isDay
                      ? 'bg-[#006747] text-white'
                      : 'bg-amber-400 text-slate-950'
                    : isDay
                    ? 'text-stone-700 hover:bg-white'
                    : 'text-emerald-200 hover:bg-[#0c2d35]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{isBn ? tab.labelBn : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* VIEW 1: CLEAN CHAPTER DIRECTORY & CHAPTER READER / INDEX            */}
      {/* =================================================================== */}
      {subTab === 'chapters' && (
        <div className="space-y-5">
          {/* 9 Chapters Grid — Crisp Flat Editorial Cards */}
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
              isDay ? 'bg-[#FBF9F5] border-stone-200' : 'bg-[#071c20] border-[#153e46]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200/80 dark:border-white/10">
              <div className="space-y-0.5">
                <h3 className={`text-sm sm:text-base font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                  {isBn ? 'মূল সূচিপত্র : ৯টি অধ্যায়' : 'Table of Contents: 9 Chapters'}
                </h3>
                <p className={`text-xs ${isDay ? 'text-stone-500' : 'text-emerald-300/75'}`}>
                  যেকোনো অধ্যায় নির্বাচন করে বিস্তারিত পড়ুন
                </p>
              </div>
              <span className={`text-xs font-semibold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                নির্বাচিত: {activeChapter.labelBn} (পৃষ্ঠা {toBnDigits(activeChapter.pageNumber)})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SAHABIDER_HAJJ_CHAPTERS.map((ch) => {
                const isSelected = ch.number === selectedChapter;
                const readInChap = ch.eventIds.filter((id) => readIds[id]).length;
                const pct = ch.eventIds.length ? Math.round((readInChap / ch.eventIds.length) * 100) : 0;
                const firstId = ch.eventIds[0];
                const lastId = ch.eventIds[ch.eventIds.length - 1];
                return (
                  <button
                    key={ch.number}
                    type="button"
                    onClick={() => {
                      setSelectedChapter(ch.number);
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`w-full text-left rounded-xl border p-4 flex flex-col justify-between gap-3 cursor-pointer transition ${
                      isSelected
                        ? isDay
                          ? 'bg-white border-[#006747] ring-1 ring-[#006747]/30'
                          : 'bg-[#0b2a31] border-amber-400 ring-1 ring-amber-400/30'
                        : isDay
                        ? 'bg-white/80 border-stone-200 hover:border-stone-300 hover:bg-white'
                        : 'bg-[#05161a] border-[#143d45] hover:border-[#215c68]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold tabular-nums">
                        <span className={isSelected ? (isDay ? 'text-[#006747]' : 'text-amber-300') : (isDay ? 'text-stone-500' : 'text-emerald-300/80')}>
                          {ch.labelBn} · পৃ. {toBnDigits(ch.pageNumber)}
                        </span>
                        <span className={isDay ? 'text-stone-500' : 'text-stone-400'}>
                          ঘটনা {toBnDigits(firstId)}–{toBnDigits(lastId)}
                        </span>
                      </div>
                      <h4 className={`text-sm font-extrabold leading-snug ${isDay ? 'text-stone-900' : 'text-white'}`}>
                        {ch.titleBn}
                      </h4>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-black/5 dark:border-white/10">
                      <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums">
                        <span className={isDay ? 'text-stone-600' : 'text-stone-300'}>
                          {toBnDigits(ch.eventIds.length)}টি ঘটনা · পঠিত {toBnDigits(readInChap)}টি
                        </span>
                        <span className={isDay ? 'text-[#006747]' : 'text-amber-300'}>{toBnDigits(pct)}%</span>
                      </div>
                      <div className={`w-full h-1 rounded-full overflow-hidden ${isDay ? 'bg-stone-200' : 'bg-[#092329]'}`}>
                        <div
                          className={`h-full transition-all ${isDay ? 'bg-[#006747]' : 'bg-amber-400'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Chapter Content Container */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
              isDay ? 'bg-[#FDFCF9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
            }`}
          >
            {/* Chapter Header + Mode Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-stone-200/80 dark:border-white/10">
              <div className="space-y-1 min-w-0 flex-1">
                <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  {activeChapter.labelBn} · {toBnDigits(activeChapterEvents.length)}টি ঘটনা · পৃষ্ঠা {toBnDigits(activeChapter.pageNumber)} থেকে
                </p>
                <h3 className={`text-lg sm:text-2xl font-extrabold leading-snug ${isDay ? 'text-stone-950' : 'text-white'}`}>
                  {activeChapter.titleBn}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {/* Index vs Full Chapter Continuous Book Mode */}
                <div
                  className={`flex items-center rounded-lg border p-0.5 ${
                    isDay ? 'bg-stone-100 border-stone-200' : 'bg-[#05161a] border-[#143d46]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setChapterViewMode('index');
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                      chapterViewMode === 'index'
                        ? isDay
                          ? 'bg-white text-[#006747] shadow-xs'
                          : 'bg-amber-400 text-slate-950'
                        : isDay
                        ? 'text-stone-600'
                        : 'text-stone-300'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>ঘটনা তালিকা</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setChapterViewMode('continuous');
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                      chapterViewMode === 'continuous'
                        ? isDay
                          ? 'bg-white text-[#006747] shadow-xs'
                          : 'bg-amber-400 text-slate-950'
                        : isDay
                        ? 'text-stone-600'
                        : 'text-stone-300'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>সম্পূর্ণ অধ্যায় পড়ুন (বই মোড)</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllNumberGrid((p) => !p)}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                    isDay
                      ? 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                      : 'bg-[#0b2a31] text-amber-200 border-[#1c4b56] hover:bg-[#103842]'
                  }`}
                >
                  {showAllNumberGrid ? 'নম্বর গ্রিড লুকান' : 'সব ১১৫টি নম্বর (#১–#১১৫)'}
                </button>

                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => handleShareChapter(activeChapter.number, 'share')}
                  onDownload={() => handleShareChapter(activeChapter.number, 'download')}
                />
              </div>
            </div>

            {/* Collapsible Quick 1-115 Number Jump Grid */}
            {showAllNumberGrid && (
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  isDay ? 'bg-stone-50 border-stone-200' : 'bg-[#05161a] border-[#133a43]'
                }`}
              >
                <p className={`text-xs font-bold ${isDay ? 'text-stone-600' : 'text-emerald-300'}`}>
                  যেকোনো ঘটনায় ক্লিক করে সরাসরি পাঠকক্ষে পড়ুন (#১ – #১১৫):
                </p>
                <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1.5">
                  {SAHABIDER_HAJJ_EVENTS.map((ev) => {
                    const isCur = ev.id === selectedEventId;
                    const isRead = !!readIds[ev.id];
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => openEventReader(ev.id)}
                        className={`py-2 rounded-lg text-xs font-bold tabular-nums border cursor-pointer transition ${
                          isCur
                            ? isDay
                              ? 'bg-[#006747] text-white border-[#00553a]'
                              : 'bg-amber-400 text-slate-950 border-amber-300'
                            : isRead
                            ? isDay
                              ? 'bg-emerald-50 text-[#006747] border-emerald-200'
                              : 'bg-emerald-950/60 text-emerald-300 border-emerald-700/50'
                            : isDay
                            ? 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                            : 'bg-[#0a262d] text-stone-200 border-[#174651] hover:bg-[#113943]'
                        }`}
                      >
                        {ev.numberBn}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODE A: Clean 2-Column Event Cards List */}
            {chapterViewMode === 'index' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeChapterEvents.map((ev) => {
                  const isRead = !!readIds[ev.id];
                  const firstPara = ev.blocks.find((b) => b.type === 'paragraph') as
                    | Extract<SahabiBookContentBlock, { type: 'paragraph' }>
                    | undefined;
                  const hasQuote = ev.blocks.some((b) => b.type === 'arabicQuote');
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => openEventReader(ev.id)}
                      className={`w-full text-left rounded-xl border p-4 space-y-2.5 cursor-pointer transition ${
                        isRead
                          ? isDay
                            ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-400'
                            : 'bg-[#0a272d] border-emerald-600/40 hover:border-emerald-500'
                          : isDay
                          ? 'bg-white border-stone-200 hover:border-[#006747]'
                          : 'bg-[#061b20] border-[#143d46] hover:border-amber-400/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold tabular-nums">
                        <span className={isDay ? 'text-[#006747]' : 'text-amber-300'}>
                          ঘটনা {ev.numberBn} · পৃষ্ঠা {toBnDigits(ev.pageNumber)}
                          {ev.masalah ? ' · মাসআলা' : ''}
                          {hasQuote ? ' · আরবি দলীল' : ''}
                        </span>
                        {isRead && (
                          <span className={`flex items-center gap-1 text-[11px] font-bold ${isDay ? 'text-[#006747]' : 'text-emerald-300'}`}>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            পঠিত
                          </span>
                        )}
                      </div>

                      <h4 className={`text-sm sm:text-base font-extrabold leading-snug ${isDay ? 'text-stone-900' : 'text-white'}`}>
                        {ev.titleBn}
                      </h4>

                      {firstPara && (
                        <p className={`text-xs sm:text-sm line-clamp-2 leading-relaxed ${isDay ? 'text-stone-600' : 'text-stone-300'}`}>
                          {firstPara.textBn}
                        </p>
                      )}

                      <div className="pt-1 flex items-center justify-between text-xs font-bold">
                        <span className={`truncate max-w-[74%] ${isDay ? 'text-stone-500' : 'text-emerald-300/75'}`}>
                          সূত্র: {ev.sourceRefBn}
                        </span>
                        <span className={`flex items-center gap-1 shrink-0 ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                          বিস্তারিত পড়ুন <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* MODE B: Continuous Full-Chapter PDF Book Flow */}
            {chapterViewMode === 'continuous' && (
              <div className="max-w-3xl mx-auto space-y-10 pt-2">
                {activeChapterEvents.map((ev, idx) => {
                  const isRead = !!readIds[ev.id];
                  return (
                    <section
                      key={ev.id}
                      className={`pb-8 space-y-4 ${
                        idx < activeChapterEvents.length - 1
                          ? 'border-b border-stone-200/90 dark:border-white/10'
                          : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`text-xs font-bold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                          ঘটনা {ev.numberBn} / ১১৫ · পৃষ্ঠা {toBnDigits(ev.pageNumber)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleReadStatus(ev.id)}
                            className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                              isRead
                                ? isDay
                                  ? 'bg-[#006747] text-white border-[#00553a]'
                                  : 'bg-emerald-600 text-white border-emerald-500'
                                : isDay
                                ? 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                                : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56]'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isRead ? 'পঠিত' : 'পঠিত চিহ্ন'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEventReader(ev.id)}
                            className={`px-2.5 py-1 rounded-lg border text-xs font-bold cursor-pointer transition ${
                              isDay
                                ? 'bg-stone-100 text-stone-800 border-stone-300 hover:bg-stone-200'
                                : 'bg-[#0b2a31] text-amber-300 border-[#1c4b56]'
                            }`}
                          >
                            একক পাঠ
                          </button>
                        </div>
                      </div>

                      <h4 className={`text-xl sm:text-2xl font-extrabold leading-snug ${isDay ? 'text-stone-950' : 'text-white'}`}>
                        {ev.titleBn}
                      </h4>

                      {renderEventArticleBody(ev, `cont_${ev.id}`)}
                    </section>
                  );
                })}

                {/* Chapter Next/Prev Footer inside Book Mode */}
                <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 dark:border-white/10">
                  <button
                    type="button"
                    disabled={selectedChapter <= 1}
                    onClick={() => {
                      setSelectedChapter((p) => Math.max(1, p - 1));
                      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition ${
                      isDay
                        ? 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                        : 'bg-[#0b2a31] text-white border-[#1c4b56]'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>পূর্ববর্তী অধ্যায়</span>
                  </button>
                  <button
                    type="button"
                    disabled={selectedChapter >= 9}
                    onClick={() => {
                      setSelectedChapter((p) => Math.min(9, p + 1));
                      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition ${
                      isDay
                        ? 'bg-[#006747] text-white border-[#00553a] hover:bg-[#005338]'
                        : 'bg-amber-400 text-slate-950 border-amber-300'
                    }`}
                  >
                    <span>পরবর্তী অধ্যায়</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 2: TWO-COLUMN EDITORIAL BOOK READER (#১–#১১৫)                  */}
      {/* =================================================================== */}
      {subTab === 'reader' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Desktop Sticky Chapter & Event Index Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-4 space-y-3">
            <div
              className={`rounded-2xl border p-4 space-y-3 ${
                isDay ? 'bg-[#FBF9F5] border-stone-200 text-stone-900' : 'bg-[#071c20] border-[#153e46] text-stone-100'
              }`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-stone-200/80 dark:border-white/10">
                <span className={`text-xs font-extrabold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  {activeEventChapter.labelBn} · ঘটনা তালিকা
                </span>
                <span className="text-[11px] tabular-nums opacity-70">
                  ঘটনা {activeEvent.numberBn}/১১৫
                </span>
              </div>

              <p className="text-xs font-bold leading-snug opacity-85">
                {activeEventChapter.titleBn}
              </p>

              <div className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
                {activeEventChapterEvents.map((ev) => {
                  const isAct = ev.id === activeEvent.id;
                  const isRead = !!readIds[ev.id];
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => openEventReader(ev.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition cursor-pointer flex items-start justify-between gap-2 ${
                        isAct
                          ? isDay
                            ? 'bg-[#006747] text-white font-bold'
                            : 'bg-amber-400 text-slate-950 font-bold'
                          : isDay
                          ? 'hover:bg-stone-100 text-stone-800'
                          : 'hover:bg-white/5 text-stone-200'
                      }`}
                    >
                      <span className="leading-snug">
                        <span className="tabular-nums opacity-80 mr-1.5">#{ev.numberBn}</span>
                        {ev.titleBn}
                      </span>
                      {isRead && !isAct && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Quick Chapter Switcher in Sidebar */}
              <div className="pt-2.5 border-t border-stone-200/80 dark:border-white/10 space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                  অন্য অধ্যায়ে যান
                </p>
                <div className="grid grid-cols-3 gap-1">
                  {SAHABIDER_HAJJ_CHAPTERS.map((ch) => (
                    <button
                      key={ch.number}
                      type="button"
                      onClick={() => openEventReader(ch.eventIds[0])}
                      className={`py-1.5 rounded text-[11px] font-bold cursor-pointer transition ${
                        ch.number === activeEvent.chapterNumber
                          ? isDay
                            ? 'bg-emerald-100 text-[#006747]'
                            : 'bg-emerald-900/50 text-amber-300'
                          : isDay
                          ? 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                          : 'bg-[#051519] text-stone-300 hover:bg-[#0c2e35]'
                      }`}
                    >
                      অধ্যায় {ch.numberBn}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Reading Canvas */}
          <article
            className={`lg:col-span-8 rounded-2xl border p-5 sm:p-8 space-y-6 ${
              isDay ? 'bg-[#FDFCF9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
            }`}
          >
            {/* Reader Top Utility Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-stone-200/80 dark:border-white/10">
              <button
                type="button"
                onClick={() => setSubTab('chapters')}
                className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                  isDay
                    ? 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                    : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56] hover:bg-[#113741]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>অধ্যায় সূচি</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {/* Font size control */}
                <div
                  className={`flex items-center rounded-lg border p-0.5 ${
                    isDay ? 'bg-stone-100 border-stone-200' : 'bg-[#05161a] border-[#143d46]'
                  }`}
                >
                  {(['sm', 'md', 'lg'] as FontScale[]).map((sz, i) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFontScale(sz)}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer transition ${
                        fontScale === sz
                          ? isDay
                            ? 'bg-white text-[#006747] shadow-xs'
                            : 'bg-amber-400 text-slate-950'
                          : isDay
                          ? 'text-stone-600'
                          : 'text-stone-300'
                      }`}
                      title="লেখার আকার পরিবর্তন"
                    >
                      <Type className="w-3 h-3 inline mr-1" />
                      {i === 0 ? 'অ-' : i === 1 ? 'অ' : 'অ+'}
                    </button>
                  ))}
                </div>

                {/* Mark Read */}
                <button
                  type="button"
                  onClick={() => toggleReadStatus(activeEvent.id)}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                    readIds[activeEvent.id]
                      ? isDay
                        ? 'bg-[#006747] text-white border-[#00553a]'
                        : 'bg-emerald-600 text-white border-emerald-500'
                      : isDay
                      ? 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                      : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{readIds[activeEvent.id] ? 'পঠিত' : 'পঠিত চিহ্ন দিন'}</span>
                </button>

                {/* Copy Event */}
                <button
                  type="button"
                  onClick={() => handleCopy(formatSahabiEventPlainText(activeEvent), `ev_${activeEvent.id}`)}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                    isDay
                      ? 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                      : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56]'
                  }`}
                >
                  {copiedId === `ev_${activeEvent.id}` ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>কপি</span>
                </button>

                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => handleShareEvent(activeEvent, 'share')}
                  onDownload={() => handleShareEvent(activeEvent, 'download')}
                />
              </div>
            </div>

            {/* Editorial Title Header */}
            <div className="max-w-3xl mx-auto space-y-5">
              <header className="space-y-2 pb-4 border-b border-stone-200/80 dark:border-white/10">
                <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  {activeEventChapter.labelBn} : {activeEventChapter.titleBn} · ঘটনা {activeEvent.numberBn} / ১১৫ · বই পৃষ্ঠা {toBnDigits(activeEvent.pageNumber)}
                </p>
                <h3 className={`text-2xl sm:text-3xl font-extrabold leading-tight text-balance ${isDay ? 'text-stone-950' : 'text-white'}`}>
                  {activeEvent.titleBn}
                </h3>
              </header>

              {renderEventArticleBody(activeEvent, `ev_${activeEvent.id}`)}

              {/* Bottom Prev/Next Navigation */}
              <div className="pt-6 border-t border-stone-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeEvent.id <= 1}
                  onClick={() => openEventReader(activeEvent.id - 1)}
                  className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition ${
                    isDay
                      ? 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                      : 'bg-[#0b2a31] text-white border-[#1c4b56] hover:bg-[#113842]'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>পূর্ববর্তী ঘটনা</span>
                </button>

                <span className={`text-xs font-bold tabular-nums ${isDay ? 'text-stone-500' : 'text-emerald-300'}`}>
                  ঘটনা {activeEvent.numberBn} / ১১৫ · পৃ. {toBnDigits(activeEvent.pageNumber)}
                </span>

                <button
                  type="button"
                  disabled={activeEvent.id >= 115}
                  onClick={() => openEventReader(activeEvent.id + 1)}
                  className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition ${
                    isDay
                      ? 'bg-[#006747] text-white border-[#00553a] hover:bg-[#00543a]'
                      : 'bg-amber-400 text-slate-950 border-amber-300 hover:bg-amber-300'
                  }`}
                >
                  <span>পরবর্তী ঘটনা</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 3: COMPLETE FOREWORD (ভূমিকা) & PUBLICATION INFO (PP. 3, 9-13)*/}
      {/* =================================================================== */}
      {subTab === 'foreword' && (
        <div
          className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${
            isDay ? 'bg-[#FDFCF9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            <header className="space-y-2 pb-4 border-b border-stone-200/80 dark:border-white/10">
              <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                গ্রন্থের সূচনা · পৃষ্ঠা ৯–১৩
              </p>
              <h3 className={`text-2xl sm:text-3xl font-extrabold ${isDay ? 'text-stone-950' : 'text-white'}`}>
                ভূমিকা
              </h3>
            </header>

            <div className="space-y-4">
              {SAHABIDER_HAJJ_FOREWORD.map((blk, idx) =>
                renderContentBlock(blk, `foreword_${idx}`)
              )}
            </div>

            {/* Author Sign-off */}
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-1 ${
                isDay ? 'bg-stone-50 border-stone-200 text-stone-800' : 'bg-[#06181d] border-[#133a43] text-stone-200'
              }`}
            >
              <p className={`font-black text-base ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                {SAHABIDER_HAJJ_METADATA.forewordSignoff.nameBn}
              </p>
              <p className="text-xs sm:text-sm opacity-80">{SAHABIDER_HAJJ_METADATA.forewordSignoff.email}</p>
              <p className="text-xs opacity-70">{SAHABIDER_HAJJ_METADATA.forewordSignoff.dateBn}</p>
            </div>

            {/* Publication Colophon (Page 3) */}
            <div
              className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${
                isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#06181d] border-[#133a43] text-stone-200'
              }`}
            >
              <h4 className={`text-base font-black ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                প্রকাশনা তথ্য (পৃষ্ঠা ৩)
              </h4>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs opacity-60">বইয়ের নাম</dt>
                  <dd className="font-bold">{SAHABIDER_HAJJ_METADATA.bookTitleBn}</dd>
                </div>
                <div>
                  <dt className="text-xs opacity-60">উপশিরোনাম</dt>
                  <dd className="font-bold">{SAHABIDER_HAJJ_METADATA.subtitleBn}</dd>
                </div>
                <div>
                  <dt className="text-xs opacity-60">লেখক</dt>
                  <dd className="font-bold">{SAHABIDER_HAJJ_METADATA.authorBn}</dd>
                </div>
                <div>
                  <dt className="text-xs opacity-60">প্রকাশক ও প্রকাশকাল</dt>
                  <dd className="font-bold">
                    {SAHABIDER_HAJJ_METADATA.publisherBn} · {SAHABIDER_HAJJ_METADATA.publishedDateBn}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs opacity-60">ওয়েবসাইট</dt>
                  <dd className="font-semibold">{SAHABIDER_HAJJ_METADATA.website}</dd>
                </div>
                <div>
                  <dt className="text-xs opacity-60">যোগাযোগ</dt>
                  <dd className="font-semibold">{SAHABIDER_HAJJ_METADATA.contact}</dd>
                </div>
              </dl>
              <p className="text-xs pt-2 border-t border-black/5 dark:border-white/10 opacity-80">
                {SAHABIDER_HAJJ_METADATA.editionNoteBn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 4: APPENDICES (পরিশিষ্ট ক–ঘ) & AUTHOR BIO (PP. 266–275)       */}
      {/* =================================================================== */}
      {subTab === 'appendices' && (
        <div
          className={`rounded-2xl border p-5 sm:p-6 space-y-6 ${
            isDay ? 'bg-[#FDFCF9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
          }`}
        >
          {/* Appendix Sub-tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-stone-100 dark:bg-[#05161a] border border-stone-200 dark:border-[#133b44]">
            {(
              [
                { id: 'timeline', label: 'পরিশিষ্ট ক: কালপঞ্জি', icon: Clock },
                { id: 'bibliography', label: 'পরিশিষ্ট খ: গ্রন্থপঞ্জি', icon: Bookmark },
                { id: 'sahabi', label: 'পরিশিষ্ট গ: সাহাবী-সূচি', icon: Users },
                { id: 'masail', label: 'পরিশিষ্ট ঘ: মাসআলা-সূচি', icon: Scale },
                { id: 'author', label: 'লেখক পরিচিতি', icon: UserCheck },
              ] as const
            ).map((t) => {
              const Icon = t.icon;
              const active = appendixTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setAppendixTab(t.id);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${
                    active
                      ? isDay
                        ? 'bg-[#006747] text-white'
                        : 'bg-amber-400 text-slate-950'
                      : isDay
                      ? 'text-stone-700 hover:bg-white'
                      : 'text-emerald-200 hover:bg-[#0c2d35]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* পরিশিষ্ট ক: Timeline */}
          {appendixTab === 'timeline' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  পরিশিষ্ট ক · পৃষ্ঠা ২৬৬
                </p>
                <h3 className={`text-xl font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                  সাহাবীদের হজ-উমরাহর কালপঞ্জি
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAHABIDER_HAJJ_TIMELINE.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${
                      isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#06181d] border-[#133a43] text-stone-100'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className={`text-xs font-black tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                        {item.periodBn}
                      </p>
                      <p className="text-sm font-medium leading-relaxed">{item.descriptionBn}</p>
                    </div>
                    {item.descriptionBn.includes('ঘটনা ১') && (
                      <button
                        type="button"
                        onClick={() => openEventReader(1)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                          isDay ? 'bg-[#006747] text-white' : 'bg-amber-400 text-slate-950'
                        }`}
                      >
                        পড়ুন #১
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* পরিশিষ্ট খ: Bibliography */}
          {appendixTab === 'bibliography' && (
            <div className="space-y-5">
              <div className="space-y-1">
                <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  পরিশিষ্ট খ · পৃষ্ঠা ২৬৭–২৬৮
                </p>
                <h3 className={`text-xl font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                  তথ্যসূত্র ও গ্রন্থপঞ্জি
                </h3>
              </div>

              <div
                className={`rounded-xl border p-4 font-bold text-base ${
                  isDay ? 'bg-stone-50 border-stone-200 text-[#006747]' : 'bg-[#06181d] border-[#133a43] text-amber-300'
                }`}
              >
                {SAHABIDER_HAJJ_BIBLIOGRAPHY_INTRO_QURAN_BN}
              </div>

              {SAHABIDER_HAJJ_BIBLIOGRAPHY.map((sec, idx) => (
                <div key={idx} className="space-y-3">
                  <h4 className={`text-sm sm:text-base font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                    {sec.headingBn}
                  </h4>
                  <ul className="space-y-2">
                    {sec.entriesBn.map((entry, eIdx) => (
                      <li
                        key={eIdx}
                        className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                          isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#06181d] border-[#133a43] text-stone-200'
                        }`}
                      >
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* পরিশিষ্ট গ: Sahabi Index */}
          {appendixTab === 'sahabi' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  পরিশিষ্ট গ · পৃষ্ঠা ২৬৯–২৭১ · {toBnDigits(SAHABIDER_HAJJ_SAHABI_INDEX.length)}টি তালিকাভুক্ত নাম
                </p>
                <h3 className={`text-xl font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                  সাহাবী-সূচি (যেকোনো ঘটনা নম্বরে ক্লিক করে সরাসরি পড়ুন)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SAHABIDER_HAJJ_SAHABI_INDEX.map((s, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      isDay ? 'bg-white border-stone-200 text-stone-900' : 'bg-[#06181d] border-[#133a43] text-white'
                    }`}
                  >
                    <p className="text-sm sm:text-base font-extrabold">{s.nameBn}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {s.eventIds.map((evId) => (
                        <button
                          key={evId}
                          type="button"
                          onClick={() => openEventReader(evId)}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-bold tabular-nums cursor-pointer transition ${
                            isDay
                              ? 'bg-stone-50 text-[#006747] border-stone-300 hover:bg-[#006747] hover:text-white'
                              : 'bg-[#0b2a31] text-amber-300 border-[#1c4b56] hover:bg-amber-400 hover:text-slate-950'
                          }`}
                        >
                          ঘটনা {toBnDigits(evId)}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* পরিশিষ্ট ঘ: Masail Index */}
          {appendixTab === 'masail' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  পরিশিষ্ট ঘ · পৃষ্ঠা ২৭২–২৭৪ · {toBnDigits(SAHABIDER_HAJJ_MASAIL_INDEX.length)}টি মাসআলা
                </p>
                <h3 className={`text-xl font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                  ঘটনা থেকে প্রাপ্ত মাসআলা-সূচি
                </h3>
              </div>
              <div className="space-y-2.5">
                {SAHABIDER_HAJJ_MASAIL_INDEX.map((m) => (
                  <button
                    key={m.eventId}
                    type="button"
                    onClick={() => openEventReader(m.eventId)}
                    className={`w-full text-left rounded-xl border p-4 flex items-start justify-between gap-3 cursor-pointer transition ${
                      isDay
                        ? 'bg-white border-stone-200 hover:border-[#006747] text-stone-800'
                        : 'bg-[#06181d] border-[#133a43] hover:border-amber-400 text-stone-100'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className={`text-xs font-black tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                        ঘটনা {m.eventNumberBn}
                      </span>
                      <p className="text-sm font-medium leading-relaxed">{m.summaryBn}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 mt-1 ${isDay ? 'text-[#006747]' : 'text-amber-300'}`} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* লেখক পরিচিতি (Page 275) */}
          {appendixTab === 'author' && (
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="space-y-1">
                <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  পৃষ্ঠা ২৭৫ · গ্রন্থকার পরিচিতি
                </p>
                <h3 className={`text-2xl font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                  {SAHABIDER_HAJJ_METADATA.authorBio.nameBn}
                </h3>
              </div>
              <div
                className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                  isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#06181d] border-[#133a43] text-stone-100'
                }`}
              >
                <p className="text-base leading-[1.9]">{SAHABIDER_HAJJ_METADATA.authorBio.bioParagraphBn}</p>
                <div className="pt-3 border-t border-black/5 dark:border-white/10 text-xs sm:text-sm font-semibold space-y-1">
                  <p>প্রকাশক : {SAHABIDER_HAJJ_METADATA.authorBio.publisherBn}</p>
                  <p>
                    ওয়েবসাইট : {SAHABIDER_HAJJ_METADATA.authorBio.website} · WhatsApp :{' '}
                    {SAHABIDER_HAJJ_METADATA.authorBio.whatsapp}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 5: FULL-TEXT SEARCH ACROSS 115 EVENTS & SAHABA INDEX           */}
      {/* =================================================================== */}
      {subTab === 'search' && (
        <div
          className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
            isDay ? 'bg-[#FDFCF9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
          }`}
        >
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="সাহাবীর নাম, ঘটনা, মাসআলা, স্থান বা হাদিস গ্রন্থের নাম লিখুন (যেমন: উমর, আয়েশা, তানঈম, বুখারী)..."
              className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm outline-none transition ${
                isDay
                  ? 'bg-white border-stone-300 text-stone-900 focus:border-[#006747]'
                  : 'bg-[#06181d] border-[#1c4b56] text-white focus:border-amber-400'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-stone-400 hover:text-stone-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {!searchQuery.trim() ? (
            <div className="space-y-4">
              <p className={`text-xs font-bold ${isDay ? 'text-stone-500' : 'text-emerald-300'}`}>
                জনপ্রিয় অনুসন্ধান বা সাহাবী নির্বাচন করুন:
              </p>
              <div className="flex flex-wrap gap-2">
                {['আবু বকর', 'উমর', 'উসমান', 'আলী', 'আয়েশা', 'বিদায় হজ', 'তানঈম', 'তাওয়াফ', 'আরাফা', 'ইহরাম'].map(
                  (kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSearchQuery(kw)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                        isDay
                          ? 'bg-white text-stone-800 border-stone-200 hover:bg-stone-100'
                          : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56] hover:bg-[#123b45]'
                      }`}
                    >
                      {kw}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {matchingSahabis.length > 0 && (
                <div className="space-y-2">
                  <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                    সাহাবী-সূচিতে প্রাপ্ত ({toBnDigits(matchingSahabis.length)}টি তালিকা)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchingSahabis.slice(0, 12).map((s, idx) => (
                      <div
                        key={idx}
                        className={`px-3 py-2 rounded-xl border text-xs flex flex-wrap items-center gap-2 ${
                          isDay ? 'bg-white border-stone-200' : 'bg-[#06181d] border-[#133a43]'
                        }`}
                      >
                        <span className="font-bold">{s.nameBn}</span>
                        {s.eventIds.slice(0, 4).map((evId) => (
                          <button
                            key={evId}
                            type="button"
                            onClick={() => openEventReader(evId)}
                            className={`px-2 py-0.5 rounded font-bold tabular-nums cursor-pointer ${
                              isDay ? 'bg-[#006747] text-white' : 'bg-amber-400 text-slate-950'
                            }`}
                          >
                            #{toBnDigits(evId)}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                  ঘটনার ফলাফল ({toBnDigits(searchResults.length)}টি)
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-stone-500 py-6 text-center">
                    দুঃখিত, এই অনুসন্ধানে কোনো ঘটনা পাওয়া যায়নি। অন্য শব্দ লিখে চেষ্টা করুন।
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {searchResults.map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => openEventReader(ev.id)}
                        className={`w-full text-left rounded-xl border p-4 space-y-1.5 cursor-pointer transition ${
                          isDay
                            ? 'bg-white border-stone-200 hover:border-[#006747]'
                            : 'bg-[#06181d] border-[#133a43] hover:border-amber-400'
                        }`}
                      >
                        <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                          ঘটনা {ev.numberBn} · অধ্যায় {toBnDigits(ev.chapterNumber)} · পৃষ্ঠা {toBnDigits(ev.pageNumber)}
                        </p>
                        <h4 className={`text-sm sm:text-base font-extrabold ${isDay ? 'text-stone-900' : 'text-white'}`}>
                          {ev.titleBn}
                        </h4>
                        <p className={`text-xs ${isDay ? 'text-stone-500' : 'text-stone-300'}`}>
                          সূত্র: {ev.sourceRefBn}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Quick scroll-to-top button in long views */}
      {subTab !== 'chapters' && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() =>
              readerTopRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              })
            }
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
              isDay
                ? 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                : 'bg-[#082026] text-emerald-200 border-[#16414b] hover:bg-[#0d2e36]'
            }`}
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>উপরে যান</span>
          </button>
        </div>
      )}
    </div>
  );
};
