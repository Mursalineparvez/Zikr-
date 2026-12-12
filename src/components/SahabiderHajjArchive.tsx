import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
  Compass,
} from 'lucide-react';
import type { ThemeMode, ZikrLanguage } from '../types';
import { soundHaptics, playArabicVoice, VoiceGender } from '../utils/audioHaptics';
import type { ShareableContent } from '../utils/shareDownload';
import { ShareDownloadButtons } from './ContentShareModal';
import { copyToClipboard } from '../utils/clipboard';
import { SahabiderHajjScene3D } from './SahabiderHajjScene3D';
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
  const prefersReducedMotion = useReducedMotion();

  const [subTab, setSubTab] = useState<ArchiveSubTab>('chapters');
  const [appendixTab, setAppendixTab] = useState<AppendixSubTab>('timeline');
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
      readerTopRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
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

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchSahabiderHajjEvents(searchQuery).slice(0, 40);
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
      ? 'text-[19px] sm:text-[20px] leading-[1.95]'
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
        reference: `সূত্র: ${ev.sourceRefBn} · পৃষ্ঠা ${ev.pageNumber}`,
        fullDocumentText: plain,
        fileNamePrefix: `Sahabider-Hajj-Event-${ev.id}`,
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
          className={`my-5 rounded-2xl border p-5 sm:p-6 space-y-3.5 ${
            isDay
              ? 'bg-[#f8f6f0] border-[#dcd3be] text-slate-900'
              : 'bg-[#071f25] border-[#1b4a54] text-amber-50'
          }`}
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/5 dark:border-white/10">
            <span className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
              {blk.sourceRefBn || (isBn ? 'আরবি পাঠ / দলীল' : 'Arabic Text')}
            </span>
            <div className="flex items-center gap-1.5">
              <button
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
                onClick={() => handleCopy(blk.arabic, `${keyPrefix}_ar`)}
                className={`p-2 rounded-lg border cursor-pointer transition active:scale-95 ${
                  isDay
                    ? 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
                    : 'bg-[#0c2d35] text-emerald-200 border-[#1c4b56] hover:bg-[#123c46]'
                }`}
                title={isBn ? 'আরবি কপি করুন' : 'Copy Arabic'}
              >
                {copiedId === `${keyPrefix}_ar` ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <p
            dir="rtl"
            className={`font-arabic text-2xl sm:text-[27px] leading-[2.15] text-right font-bold ${
              isDay ? 'text-[#064e3b]' : 'text-amber-100'
            }`}
          >
            {blk.arabic}
          </p>

          {blk.translationBn && (
            <p className={`text-sm sm:text-base font-medium leading-relaxed ${isDay ? 'text-slate-800' : 'text-emerald-100'}`}>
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
              ? 'bg-[#f4f7f5] border-[#cde0d8] text-slate-700'
              : 'bg-[#081d22] border-[#163f47] text-emerald-200/90'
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
        className={`${bodyTextClass} ${isDay ? 'text-slate-800' : 'text-slate-100/95'}`}
      >
        {blk.textBn}
      </p>
    );
  };

  return (
    <div ref={readerTopRef} className="space-y-6">
      {/* Archival Book Header & 3D Sanctuary Diorama */}
      <section
        className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${
          isDay ? 'bg-white border-stone-200' : 'bg-[#082026] border-[#16414b]'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <p className={`text-xs font-semibold tabular-nums ${isDay ? 'text-emerald-700' : 'text-amber-300'}`}>
              {SAHABIDER_HAJJ_METADATA.publisherBn} · ৯টি অধ্যায় · ১১৫টি ঘটনা · ২৭৫ পৃষ্ঠা · পঠিত {toBnDigits(totalReadCount)}/{toBnDigits(115)} ({toBnDigits(overallProgressPct)}%)
            </p>
            <h2
              className={`text-xl sm:text-3xl font-black tracking-tight text-balance ${
                isDay ? 'text-[#00593d]' : 'text-white'
              }`}
            >
              {SAHABIDER_HAJJ_METADATA.bookTitleBn} : {SAHABIDER_HAJJ_METADATA.subtitleBn}
            </h2>
            <p className={`text-xs sm:text-sm ${isDay ? 'text-slate-600' : 'text-emerald-200/80'}`}>
              লেখক: {SAHABIDER_HAJJ_METADATA.authorBn} · প্রকাশকাল: {SAHABIDER_HAJJ_METADATA.publishedDateBn}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => handleShareWholeBook('share')}
              onDownload={() => handleShareWholeBook('download')}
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
              { id: 'chapters', labelBn: '৩ডি বই ও অধ্যায়', labelEn: '3D Chapters', icon: Compass },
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
                onClick={() => {
                  setSubTab(tab.id);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition ${
                  active
                    ? isDay
                      ? 'bg-[#006747] text-white'
                      : 'bg-amber-400 text-slate-950'
                    : isDay
                    ? 'text-slate-700 hover:bg-white'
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
      {/* VIEW 1: 3D SANCTUARY SCENE + FANNED 3D BOOK DECK + CHAPTER EXPLORER */}
      {/* =================================================================== */}
      {subTab === 'chapters' && (
        <div className="space-y-6">
          {/* Interactive Three.js 3D Sacred Sanctuary Diorama */}
          <SahabiderHajjScene3D
            chapters={SAHABIDER_HAJJ_CHAPTERS}
            selectedChapter={selectedChapter}
            onSelectChapter={(num) => {
              setSelectedChapter(num);
              if (soundEnabled) soundHaptics.playTap();
            }}
            isDay={isDay}
            isBn={isBn}
          />

          {/* Creative 3D Fanned Volume Deck (Horizontal 3D Depth Showcase) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 px-1">
              <h3 className={`text-sm sm:text-base font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                {isBn ? '৯টি অধ্যায়ের ৩ডি ভলিউম ডেক' : 'Interactive 3D Chapter Deck'}
              </h3>
              <span className={`text-xs font-medium tabular-nums ${isDay ? 'text-slate-500' : 'text-emerald-300/80'}`}>
                {activeChapter.labelBn} নির্বাচিত · পৃষ্ঠা {toBnDigits(activeChapter.pageNumber)}
              </span>
            </div>

            <div
              className="flex items-stretch gap-3 overflow-x-auto py-4 px-2 no-scrollbar"
              style={{ perspective: '1200px' }}
            >
              {SAHABIDER_HAJJ_CHAPTERS.map((ch) => {
                const isSelected = ch.number === selectedChapter;
                const readInChap = ch.eventIds.filter((id) => readIds[id]).length;
                const pct = ch.eventIds.length ? Math.round((readInChap / ch.eventIds.length) * 100) : 0;
                return (
                  <motion.button
                    key={ch.number}
                    type="button"
                    onClick={() => {
                      setSelectedChapter(ch.number);
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { y: -6, rotateY: isSelected ? 0 : 4, scale: 1.02 }
                    }
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`w-[220px] sm:w-[238px] shrink-0 text-left rounded-2xl border p-4 flex flex-col justify-between gap-4 cursor-pointer transition-colors ${
                      isSelected
                        ? isDay
                          ? 'bg-white border-[#006747] ring-2 ring-[#006747]/20 shadow-lg'
                          : 'bg-[#0b2a31] border-amber-400 ring-2 ring-amber-400/20 shadow-lg'
                        : isDay
                        ? 'bg-white/95 border-stone-200 hover:border-stone-300 shadow-sm'
                        : 'bg-[#071c21] border-[#153e47] hover:border-[#245e6b]'
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: prefersReducedMotion
                        ? undefined
                        : isSelected
                        ? 'rotateY(0deg) translateZ(10px)'
                        : `rotateY(${ch.number < selectedChapter ? 7 : -7}deg)`,
                    }}
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className={`text-xs font-bold ${isDay ? 'text-slate-500' : 'text-emerald-300/80'}`}>
                          {ch.labelBn}
                        </span>
                        <span className={`text-lg font-black tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                          {toBnDigits(pct)}%
                        </span>
                      </div>
                      <h4 className={`text-sm font-black leading-snug line-clamp-3 ${isDay ? 'text-slate-900' : 'text-white'}`}>
                        {ch.titleBn}
                      </h4>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-black/5 dark:border-white/10">
                      <div className="grid grid-cols-3 gap-1 text-center">
                        <div className={`rounded-lg py-1.5 ${isDay ? 'bg-stone-100' : 'bg-[#051519]'}`}>
                          <p className={`text-[10px] ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>মোট</p>
                          <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-slate-900' : 'text-white'}`}>
                            {toBnDigits(ch.eventIds.length)}
                          </p>
                        </div>
                        <div className={`rounded-lg py-1.5 ${isDay ? 'bg-stone-100' : 'bg-[#051519]'}`}>
                          <p className={`text-[10px] ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>পঠিত</p>
                          <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-[#006747]' : 'text-emerald-300'}`}>
                            {toBnDigits(readInChap)}
                          </p>
                        </div>
                        <div className={`rounded-lg py-1.5 ${isDay ? 'bg-stone-100' : 'bg-[#051519]'}`}>
                          <p className={`text-[10px] ${isDay ? 'text-slate-500' : 'text-slate-400'}`}>পৃষ্ঠা</p>
                          <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-slate-900' : 'text-white'}`}>
                            {toBnDigits(ch.pageNumber)}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-between ${
                          isSelected
                            ? isDay
                              ? 'bg-[#006747] text-white'
                              : 'bg-amber-400 text-slate-950'
                            : isDay
                            ? 'bg-stone-100 text-slate-700'
                            : 'bg-[#0f343d] text-emerald-100'
                        }`}
                      >
                        <span>{isSelected ? 'নির্বাচিত অধ্যায়' : 'অধ্যায় দেখুন'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Selected Chapter Events List */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
              isDay ? 'bg-white border-stone-200' : 'bg-[#082026] border-[#16414b]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/5 dark:border-white/10">
              <div className="space-y-1">
                <p className={`text-xs font-semibold ${isDay ? 'text-emerald-700' : 'text-amber-300'}`}>
                  {activeChapter.labelBn} · {toBnDigits(activeChapterEvents.length)}টি ঘটনা · পৃষ্ঠা {toBnDigits(activeChapter.pageNumber)}
                </p>
                <h3 className={`text-lg sm:text-xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                  {activeChapter.titleBn}
                </h3>
              </div>

              <button
                onClick={() => setShowAllNumberGrid((p) => !p)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition ${
                  isDay
                    ? 'bg-stone-100 text-slate-800 border-stone-300 hover:bg-stone-200'
                    : 'bg-[#0b2a31] text-amber-200 border-[#1c4b56] hover:bg-[#103842]'
                }`}
              >
                {showAllNumberGrid ? 'সকল ১১৫টি নম্বর লুকান' : 'দ্রুত ঘটনা নির্বাচন (#১–#১১৫)'}
              </button>
            </div>

            {showAllNumberGrid && (
              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  isDay ? 'bg-stone-50 border-stone-200' : 'bg-[#06181d] border-[#133a43]'
                }`}
              >
                <p className={`text-xs font-bold ${isDay ? 'text-slate-600' : 'text-emerald-300'}`}>
                  যেকোনো ঘটনায় ক্লিক করে সরাসরি পড়ুন (#০১ – #১১৫):
                </p>
                <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1.5">
                  {SAHABIDER_HAJJ_EVENTS.map((ev) => {
                    const isCur = ev.id === selectedEventId;
                    const isRead = !!readIds[ev.id];
                    return (
                      <button
                        key={ev.id}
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
                            ? 'bg-white text-slate-700 border-stone-200 hover:bg-stone-100'
                            : 'bg-[#0a262d] text-slate-200 border-[#174651] hover:bg-[#113943]'
                        }`}
                      >
                        {ev.numberBn}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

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
                    className={`w-full text-left rounded-xl border p-4 space-y-2.5 cursor-pointer transition hover:shadow-sm ${
                      isRead
                        ? isDay
                          ? 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-300'
                          : 'bg-[#0a272d] border-emerald-600/40 hover:border-emerald-500'
                        : isDay
                        ? 'bg-white border-stone-200 hover:border-[#006747]/50'
                        : 'bg-[#061b20] border-[#143d46] hover:border-amber-400/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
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

                    <h4 className={`text-sm sm:text-base font-black leading-snug ${isDay ? 'text-slate-900' : 'text-white'}`}>
                      {ev.titleBn}
                    </h4>

                    {firstPara && (
                      <p className={`text-xs sm:text-sm line-clamp-2 leading-relaxed ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                        {firstPara.textBn}
                      </p>
                    )}

                    <div className="pt-1 flex items-center justify-between text-xs font-bold">
                      <span className={`truncate max-w-[72%] ${isDay ? 'text-slate-500' : 'text-emerald-300/75'}`}>
                        সূত্র: {ev.sourceRefBn}
                      </span>
                      <span className={`flex items-center gap-1 shrink-0 ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                        পড়ুন <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* VIEW 2: WORD-FOR-WORD EVENT READER (#১–#১১৫)                        */}
      {/* =================================================================== */}
      {subTab === 'reader' && (
        <article
          className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${
            isDay ? 'bg-[#fdfcf9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
          }`}
        >
          {/* Reader Top Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/5 dark:border-white/10">
            <button
              onClick={() => setSubTab('chapters')}
              className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                isDay
                  ? 'bg-white text-slate-800 border-stone-300 hover:bg-stone-100'
                  : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56] hover:bg-[#113741]'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>অধ্যায় তালিকা</span>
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
                    onClick={() => setFontScale(sz)}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer transition ${
                      fontScale === sz
                        ? isDay
                          ? 'bg-white text-[#006747] shadow-xs'
                          : 'bg-amber-400 text-slate-950'
                        : isDay
                        ? 'text-slate-600'
                        : 'text-slate-300'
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
                onClick={() => toggleReadStatus(activeEvent.id)}
                className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                  readIds[activeEvent.id]
                    ? isDay
                      ? 'bg-[#006747] text-white border-[#00553a]'
                      : 'bg-emerald-600 text-white border-emerald-500'
                    : isDay
                    ? 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
                    : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{readIds[activeEvent.id] ? 'পঠিত' : 'পঠিত চিহ্ন দিন'}</span>
              </button>

              {/* Copy Event */}
              <button
                onClick={() => handleCopy(formatSahabiEventPlainText(activeEvent), `ev_${activeEvent.id}`)}
                className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                  isDay
                    ? 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
                    : 'bg-[#0b2a31] text-emerald-200 border-[#1c4b56]'
                }`}
              >
                {copiedId === `ev_${activeEvent.id}` ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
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
            <header className="space-y-2 pb-4 border-b border-black/5 dark:border-white/10">
              <p className={`text-xs font-bold tabular-nums ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                {activeEventChapter.labelBn} : {activeEventChapter.titleBn} · ঘটনা {activeEvent.numberBn} / ১১৫ · বই পৃষ্ঠা {toBnDigits(activeEvent.pageNumber)}
              </p>
              <h3 className={`text-2xl sm:text-3xl font-black leading-tight text-balance ${isDay ? 'text-slate-900' : 'text-white'}`}>
                {activeEvent.titleBn}
              </h3>
            </header>

            {/* Word-for-Word Sequential Content Blocks */}
            <div className="space-y-4">
              {activeEvent.blocks.map((blk, bIdx) =>
                renderContentBlock(blk, `ev_${activeEvent.id}_blk_${bIdx}`)
              )}
            </div>

            {/* Masala Callout Box (No left accent bars — subtle hairline frame) */}
            {activeEvent.masalah && (
              <div
                className={`mt-6 rounded-2xl border p-5 sm:p-6 space-y-2 ${
                  isDay
                    ? 'bg-[#f3f8f5] border-[#b7d6c6] text-slate-900'
                    : 'bg-[#09272b] border-emerald-500/40 text-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/5 dark:border-white/10">
                  <span className={`text-xs sm:text-sm font-black ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                    মাসআলা (ঘটনা থেকে প্রাপ্ত শিক্ষা)
                  </span>
                  <span className={`text-xs font-bold tabular-nums ${isDay ? 'text-slate-600' : 'text-emerald-300'}`}>
                    নং {activeEvent.masalah.numberBn}
                  </span>
                </div>
                <p className={`text-sm sm:text-base font-semibold leading-relaxed ${isDay ? 'text-slate-900' : 'text-emerald-50'}`}>
                  {activeEvent.masalah.textBn}
                </p>
              </div>
            )}

            {/* Source Citation Block */}
            {activeEvent.sourceRefBn && (
              <div
                className={`mt-4 rounded-xl border p-4 text-xs sm:text-sm space-y-1 ${
                  isDay
                    ? 'bg-stone-50 border-stone-200 text-slate-700'
                    : 'bg-[#06181d] border-[#133a43] text-slate-300'
                }`}
              >
                <p className={`font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>সূত্র</p>
                <p className="leading-relaxed">{activeEvent.sourceRefBn}</p>
              </div>
            )}

            {/* Bottom Prev/Next Navigation */}
            <div className="pt-6 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                disabled={activeEvent.id <= 1}
                onClick={() => openEventReader(activeEvent.id - 1)}
                className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition ${
                  isDay
                    ? 'bg-white text-slate-800 border-stone-300 hover:bg-stone-100'
                    : 'bg-[#0b2a31] text-white border-[#1c4b56] hover:bg-[#113842]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>পূর্ববর্তী ঘটনা</span>
              </button>

              <span className={`text-xs font-bold tabular-nums ${isDay ? 'text-slate-500' : 'text-emerald-300'}`}>
                ঘটনা {activeEvent.numberBn} / ১১৫
              </span>

              <button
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
      )}

      {/* =================================================================== */}
      {/* VIEW 3: COMPLETE FOREWORD (ভূমিকা) & PUBLICATION INFO (PAGE 3 & 9-13)*/}
      {/* =================================================================== */}
      {subTab === 'foreword' && (
        <div
          className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${
            isDay ? 'bg-[#fdfcf9] border-stone-200' : 'bg-[#082026] border-[#16414b]'
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            <header className="space-y-2 pb-4 border-b border-black/5 dark:border-white/10">
              <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                গ্রন্থের সূচনা · পৃষ্ঠা ৯–১৩
              </p>
              <h3 className={`text-2xl sm:text-3xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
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
                isDay ? 'bg-stone-50 border-stone-200 text-slate-800' : 'bg-[#06181d] border-[#133a43] text-slate-200'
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
                isDay ? 'bg-white border-stone-200 text-slate-800' : 'bg-[#06181d] border-[#133a43] text-slate-200'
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
            isDay ? 'bg-white border-stone-200' : 'bg-[#082026] border-[#16414b]'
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
                      ? 'text-slate-700 hover:bg-white'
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
                <h3 className={`text-xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                  সাহাবীদের হজ-উমরাহর কালপঞ্জি
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAHABIDER_HAJJ_TIMELINE.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${
                      isDay ? 'bg-stone-50 border-stone-200 text-slate-800' : 'bg-[#06181d] border-[#133a43] text-slate-100'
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
                <h3 className={`text-xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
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
                  <h4 className={`text-sm sm:text-base font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                    {sec.headingBn}
                  </h4>
                  <ul className="space-y-2">
                    {sec.entriesBn.map((entry, eIdx) => (
                      <li
                        key={eIdx}
                        className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
                          isDay ? 'bg-white border-stone-200 text-slate-800' : 'bg-[#06181d] border-[#133a43] text-slate-200'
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
                  পরিশিষ্ট গ · পৃষ্ঠা ২৬৯–২৭১ · {toBnDigits(SAHABIDER_HAJJ_SAHABI_INDEX.length)} জন সাহাবী
                </p>
                <h3 className={`text-xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                  সাহাবী-সূচি (যেকোনো ঘটনা নম্বরে ক্লিক করে সরাসরি পড়ুন)
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {SAHABIDER_HAJJ_SAHABI_INDEX.map((s, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      isDay ? 'bg-stone-50 border-stone-200 text-slate-900' : 'bg-[#06181d] border-[#133a43] text-white'
                    }`}
                  >
                    <p className="text-sm sm:text-base font-black">{s.nameBn}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {s.eventIds.map((evId) => (
                        <button
                          key={evId}
                          onClick={() => openEventReader(evId)}
                          className={`px-2.5 py-1 rounded-lg border text-xs font-bold tabular-nums cursor-pointer transition ${
                            isDay
                              ? 'bg-white text-[#006747] border-stone-300 hover:bg-[#006747] hover:text-white'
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
                <h3 className={`text-xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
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
                        ? 'bg-stone-50 border-stone-200 hover:border-[#006747] text-slate-800'
                        : 'bg-[#06181d] border-[#133a43] hover:border-amber-400 text-slate-100'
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
                <h3 className={`text-2xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                  {SAHABIDER_HAJJ_METADATA.authorBio.nameBn}
                </h3>
              </div>
              <div
                className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                  isDay ? 'bg-stone-50 border-stone-200 text-slate-800' : 'bg-[#06181d] border-[#133a43] text-slate-100'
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
            isDay ? 'bg-white border-stone-200' : 'bg-[#082026] border-[#16414b]'
          }`}
        >
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="সাহাবীর নাম, ঘটনা, মাসআলা, স্থান বা হাদিস গ্রন্থের নাম লিখুন (যেমন: উমর, আয়েশা, তানঈম, বুখারী)..."
              className={`w-full pl-10 pr-10 py-3 rounded-xl border text-sm outline-none transition ${
                isDay
                  ? 'bg-stone-50 border-stone-300 text-slate-900 focus:border-[#006747]'
                  : 'bg-[#06181d] border-[#1c4b56] text-white focus:border-amber-400'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {!searchQuery.trim() ? (
            <div className="space-y-4">
              <p className={`text-xs font-bold ${isDay ? 'text-slate-500' : 'text-emerald-300'}`}>
                জনপ্রিয় অনুসন্ধান বা সাহাবী নির্বাচন করুন:
              </p>
              <div className="flex flex-wrap gap-2">
                {['আবু বকর', 'উমর', 'উসমান', 'আলী', 'আয়েশা', 'বিদায় হজ', 'তানঈম', 'তাওয়াফ', 'আরাফা', 'ইহরাম'].map(
                  (kw) => (
                    <button
                      key={kw}
                      onClick={() => setSearchQuery(kw)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                        isDay
                          ? 'bg-stone-100 text-slate-800 border-stone-200 hover:bg-stone-200'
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
                    সাহাবী-সূচিতে প্রাপ্ত ({toBnDigits(matchingSahabis.length)} জন)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchingSahabis.slice(0, 12).map((s, idx) => (
                      <div
                        key={idx}
                        className={`px-3 py-2 rounded-xl border text-xs flex items-center gap-2 ${
                          isDay ? 'bg-stone-50 border-stone-200' : 'bg-[#06181d] border-[#133a43]'
                        }`}
                      >
                        <span className="font-bold">{s.nameBn}</span>
                        {s.eventIds.slice(0, 3).map((evId) => (
                          <button
                            key={evId}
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
                  <p className="text-sm text-slate-500 py-6 text-center">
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
                            ? 'bg-stone-50 border-stone-200 hover:border-[#006747]'
                            : 'bg-[#06181d] border-[#133a43] hover:border-amber-400'
                        }`}
                      >
                        <p className={`text-xs font-bold ${isDay ? 'text-[#006747]' : 'text-amber-300'}`}>
                          ঘটনা {ev.numberBn} · অধ্যায় {toBnDigits(ev.chapterNumber)} · পৃষ্ঠা {toBnDigits(ev.pageNumber)}
                        </p>
                        <h4 className={`text-sm sm:text-base font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
                          {ev.titleBn}
                        </h4>
                        <p className={`text-xs ${isDay ? 'text-slate-500' : 'text-slate-300'}`}>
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

      {/* Quick scroll-to-top button in long reader views */}
      {subTab !== 'chapters' && (
        <div className="flex justify-end">
          <button
            onClick={() =>
              readerTopRef.current?.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start',
              })
            }
            className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
              isDay
                ? 'bg-white text-slate-700 border-stone-300 hover:bg-stone-100'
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
