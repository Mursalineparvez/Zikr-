import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, Clock, Copy, MapPin } from 'lucide-react';
import { ZikrLanguage, ThemeMode } from '../types';
import { ProphetLast10DaysEvent } from '../data/prophetLast10DaysEventsData';
import { LAST_10_DAYS_EVENTS, Last10Event } from '../data/prophetLast10DaysData';

const LAST_10_DETAIL_MAP = new Map<number, Last10Event>(
  LAST_10_DAYS_EVENTS.map((item) => [item.no, item])
);

export function getLast10DetailedEvent(eventNo: number): Last10Event | undefined {
  return LAST_10_DETAIL_MAP.get(eventNo);
}

interface Last10EventChronicleItemProps {
  ev: ProphetLast10DaysEvent;
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  activeSahabaId?: string;
  highlightSahabaId?: string;
  onSelectSahaba: (sahabaId: string) => void;
  onCopyEvent: (ev: ProphetLast10DaysEvent, detail?: Last10Event) => void;
  onPlayTap?: () => void;
}

export const Last10EventChronicleItem: React.FC<Last10EventChronicleItemProps> = ({
  ev,
  themeMode,
  selectedLanguage,
  activeSahabaId,
  highlightSahabaId,
  onSelectSahaba,
  onCopyEvent,
  onPlayTap,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const detail = LAST_10_DETAIL_MAP.get(ev.eventNo);
  const [showRefsAndReflection, setShowRefsAndReflection] = useState(false);

  // Reset collapsible reflection & references state when switching Sahaba context
  useEffect(() => {
    setShowRefsAndReflection(false);
  }, [activeSahabaId, ev.eventNo]);

  const evPoints = isBn ? ev.pointsBn : ev.pointsEn;
  const evSource = isBn ? ev.sourceBn : ev.sourceEn;
  const narrative = detail
    ? isBn
      ? detail.detailedNarrativeBn
      : detail.detailedNarrativeEn
    : '';
  const extendedContext = detail
    ? isBn
      ? detail.extendedContextBn
      : detail.extendedContextEn
    : '';
  const reflection = detail ? (isBn ? detail.reflectionBn : detail.reflectionEn) : '';
  const timeContext = detail ? (isBn ? detail.timeContextBn : detail.timeContextEn) : '';
  const locationText = detail ? (isBn ? detail.locationBn : detail.locationEn) : '';
  const keyFigures = detail ? (isBn ? detail.keyFiguresBn : detail.keyFiguresEn) : '';
  const references = detail?.references ?? [];

  // Filter out the currently viewed Sahabi inside Section 2B, or show all linked Sahaba in full directory view
  const relatedSahaba = activeSahabaId
    ? ev.sahabaLabelsBn.filter((lbl) => lbl.id !== activeSahabaId)
    : ev.sahabaLabelsBn;

  const toBnDigits = (val: number | string) => {
    const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(val).replace(/\d/g, (d) => bn[Number(d)]);
  };

  return (
    <article
      className={`py-4 sm:py-5 px-3.5 sm:px-5 space-y-3 transition-colors ${
        isDay ? 'hover:bg-emerald-50/25' : 'hover:bg-emerald-950/20'
      }`}
    >
      {/* Top Meta Line: Numbering + Phase + Time Context + Copy */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          <span
            className={`font-mono text-[11px] font-black tabular-nums px-2 py-0.5 rounded-md ${
              isDay
                ? 'bg-emerald-900 text-amber-200'
                : 'bg-emerald-500/20 text-amber-300 border border-emerald-500/30'
            }`}
          >
            {isBn ? ev.codeBn : `${String(ev.eventNo).padStart(2, '0')} / 35`}
          </span>

          <span
            className={`text-[11px] sm:text-xs font-extrabold ${
              isDay ? 'text-emerald-800' : 'text-emerald-300'
            }`}
          >
            {isBn ? ev.phaseTagBn : ev.phaseTagEn}
          </span>

          {timeContext && (
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                isDay ? 'text-stone-500' : 'text-emerald-200/65'
              }`}
            >
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
              <Clock className="w-3 h-3 shrink-0 opacity-75" />
              <span>{timeContext}</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onCopyEvent(ev, detail)}
          className={`p-1.5 rounded-lg border transition cursor-pointer active:scale-95 shrink-0 ${
            isDay
              ? 'bg-white hover:bg-emerald-50 border-stone-200 text-stone-600 hover:text-emerald-800'
              : 'bg-[#07191d] hover:bg-emerald-950 border-emerald-800/60 text-emerald-300'
          }`}
          title={isBn ? 'বিস্তারিত ঘটনা ও সূত্র কপি করুন' : 'Copy detailed narration & citation'}
          aria-label={isBn ? 'ঘটনা কপি করুন' : 'Copy event'}
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Editorial Heading */}
      <h4
        className={`text-[15px] sm:text-lg font-black tracking-tight leading-snug ${
          isDay ? 'text-[#033d2c]' : 'text-white'
        }`}
      >
        {isBn ? ev.titleBn : ev.titleEn}
      </h4>

      {/* Primary Key Takeaways (Scannable Lead Points) */}
      {evPoints.length > 0 && (
        <ul
          className={`pl-3 border-l-2 space-y-1.5 ${
            isDay ? 'border-emerald-500/70' : 'border-emerald-400/50'
          }`}
        >
          {evPoints.map((pt, pIdx) => (
            <li
              key={pIdx}
              className={`text-xs sm:text-[13.5px] font-semibold leading-relaxed ${
                isDay ? 'text-emerald-950' : 'text-emerald-100'
              }`}
            >
              {pt}
            </li>
          ))}
        </ul>
      )}

      {/* Arabic Prophetic / Quranic Quote (if available) */}
      {detail?.arabicQuote && (
        <blockquote
          dir="rtl"
          className={`py-2 px-3.5 border-r-2 text-right font-arabic text-base sm:text-xl leading-loose ${
            isDay
              ? 'border-amber-500 bg-amber-50/45 text-amber-950'
              : 'border-amber-400 bg-amber-500/10 text-amber-200'
          }`}
        >
          {detail.arabicQuote}
        </blockquote>
      )}

      {/* Full Detailed Historical Narrative & Extended Context */}
      {(narrative || extendedContext) && (
        <div
          className={`space-y-2.5 text-[13px] sm:text-[14.5px] leading-[1.75] ${
            isDay ? 'text-stone-700' : 'text-slate-200/95'
          }`}
        >
          {narrative && <p>{narrative}</p>}
          {extendedContext && <p className="opacity-95">{extendedContext}</p>}
        </div>
      )}

      {/* Interactive Co-mentioned Sahaba Quick Links */}
      {relatedSahaba.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span
            className={`text-[11px] font-bold ${
              isDay ? 'text-stone-500' : 'text-emerald-300/70'
            }`}
          >
            {isBn ? 'সংশ্লিষ্ট সাহাবি:' : 'Companions involved:'}
          </span>
          {relatedSahaba.map((lbl) => {
            const isHighlighted = highlightSahabaId && lbl.id === highlightSahabaId;
            return (
              <button
                key={lbl.id}
                type="button"
                onClick={() => onSelectSahaba(lbl.id)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold border transition cursor-pointer ${
                  isHighlighted
                    ? isDay
                      ? 'bg-[#006747] text-white border-emerald-700'
                      : 'bg-emerald-700 text-white border-emerald-500'
                    : isDay
                    ? 'bg-emerald-50/75 hover:bg-emerald-100 border-emerald-200 text-emerald-800'
                    : 'bg-emerald-950/60 hover:bg-emerald-900/75 border-emerald-800/50 text-emerald-300'
                }`}
              >
                {isBn ? lbl.nameBn : lbl.nameEn}
              </button>
            );
          })}
        </div>
      )}

      {/* Inline Primary Source + Expandable Full Reflection & Hadith References Toggle */}
      <div className="pt-1 space-y-2.5">
        <button
          type="button"
          aria-expanded={showRefsAndReflection}
          onClick={() => {
            onPlayTap?.();
            setShowRefsAndReflection((prev) => !prev);
          }}
          className={`w-full px-3 py-2 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-2 text-left ${
            showRefsAndReflection
              ? isDay
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                : 'bg-[#06221b] border-emerald-700/70 text-emerald-50'
              : isDay
              ? 'bg-stone-50/80 border-stone-200/80 hover:bg-stone-100/80 text-stone-700'
              : 'bg-[#07191d] border-emerald-900/60 hover:bg-[#092328] text-emerald-200/90'
          }`}
        >
          <span className="flex items-center gap-2 min-w-0">
            <BookOpen
              className={`w-3.5 h-3.5 shrink-0 ${isDay ? 'text-amber-600' : 'text-amber-300'}`}
            />
            <span className="text-[11.5px] sm:text-xs font-bold truncate">
              {showRefsAndReflection
                ? isBn
                  ? 'ঐতিহাসিক শিক্ষা, স্থান ও রেফারেন্স লুকান'
                  : 'Hide Lesson, Location & References'
                : isBn
                ? `সূত্র: ${evSource} · বিস্তারিত শিক্ষা ও রেফারেন্স দেখুন`
                : `Source: ${evSource} · View Lesson & Full References`}
            </span>
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            {references.length > 0 && (
              <span
                className={`text-[10.5px] font-semibold tabular-nums ${
                  isDay ? 'text-stone-500' : 'text-emerald-300/75'
                }`}
              >
                {isBn ? `${toBnDigits(references.length)}টি সূত্র` : `${references.length} Ref`}
              </span>
            )}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                showRefsAndReflection ? 'rotate-180' : ''
              } ${isDay ? 'text-stone-600' : 'text-emerald-300'}`}
            />
          </span>
        </button>

        {showRefsAndReflection && (
          <div className="space-y-2.5">
            {(locationText || keyFigures) && (
              <div
                className={`rounded-xl border divide-y text-xs ${
                  isDay
                    ? 'bg-white border-stone-200/90 divide-stone-100'
                    : 'bg-[#07201a] border-emerald-800/70 divide-emerald-900/60'
                }`}
              >
                {locationText && (
                  <div className="px-3 py-2 flex items-start gap-2">
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        isDay ? 'text-emerald-700' : 'text-emerald-400'
                      }`}
                    />
                    <div>
                      <span
                        className={`text-[10.5px] font-bold block ${
                          isDay ? 'text-stone-500' : 'text-emerald-300/75'
                        }`}
                      >
                        {isBn ? 'ঐতিহাসিক স্থান' : 'Historical Location'}
                      </span>
                      <span
                        className={`font-semibold ${
                          isDay ? 'text-stone-900' : 'text-emerald-50'
                        }`}
                      >
                        {locationText}
                      </span>
                    </div>
                  </div>
                )}
                {keyFigures && (
                  <div className="px-3 py-2">
                    <span
                      className={`text-[10.5px] font-bold block ${
                        isDay ? 'text-stone-500' : 'text-emerald-300/75'
                      }`}
                    >
                      {isBn ? 'সংশ্লিষ্ট ব্যক্তিবর্গ' : 'Key Figures'}
                    </span>
                    <span
                      className={`font-semibold ${
                        isDay ? 'text-stone-900' : 'text-emerald-50'
                      }`}
                    >
                      {keyFigures}
                    </span>
                  </div>
                )}
              </div>
            )}

            {reflection && (
              <div
                className={`rounded-xl border p-3 space-y-1 ${
                  isDay
                    ? 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950'
                    : 'bg-[#06221b] border-emerald-700/60 text-emerald-100'
                }`}
              >
                <h5
                  className={`text-[11px] font-extrabold tracking-wide ${
                    isDay ? 'text-emerald-800' : 'text-amber-300'
                  }`}
                >
                  {isBn ? 'ঐতিহাসিক শিক্ষা ও আত্মিক অনুভূতি' : 'Historical Lesson & Reflection'}
                </h5>
                <p className="text-xs sm:text-[13.5px] leading-relaxed">{reflection}</p>
              </div>
            )}

            {references.length > 0 && (
              <div
                className={`rounded-xl border overflow-hidden ${
                  isDay
                    ? 'bg-white border-stone-200/90'
                    : 'bg-[#07201a] border-emerald-800/70'
                }`}
              >
                <div
                  className={`px-3 py-2 border-b flex items-center justify-between gap-2 ${
                    isDay
                      ? 'bg-stone-50 border-stone-200/80'
                      : 'bg-[#041713] border-emerald-800/70'
                  }`}
                >
                  <span
                    className={`text-[11px] font-extrabold ${
                      isDay ? 'text-stone-800' : 'text-emerald-100'
                    }`}
                  >
                    {isBn
                      ? 'প্রামাণ্য হাদিস ও সীরাত সূত্রাবলি (রেফারেন্স)'
                      : 'Verified Hadith & Classical Seerah References'}
                  </span>
                  <span
                    className={`text-[10.5px] font-semibold tabular-nums ${
                      isDay ? 'text-stone-500' : 'text-emerald-300/75'
                    }`}
                  >
                    {isBn ? `${toBnDigits(references.length)}টি সূত্র` : `${references.length} Ref`}
                  </span>
                </div>
                <div className="divide-y divide-stone-100 dark:divide-emerald-900/60">
                  {references.map((ref, rIdx) => (
                    <div key={rIdx} className="px-3 py-2 space-y-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                        <p
                          className={`text-xs font-extrabold ${
                            isDay ? 'text-stone-900' : 'text-white'
                          }`}
                        >
                          {isBn ? ref.bookBn : ref.bookEn}
                        </p>
                        <span
                          className={`text-[10.5px] font-bold ${
                            ref.isWeakNote
                              ? isDay
                                ? 'text-amber-700'
                                : 'text-amber-300'
                              : isDay
                              ? 'text-emerald-800'
                              : 'text-emerald-300'
                          }`}
                        >
                          {isBn ? ref.gradeBn : ref.gradeEn}
                        </span>
                      </div>
                      <p
                        className={`text-[11px] leading-snug ${
                          isDay ? 'text-stone-600' : 'text-emerald-200/80'
                        }`}
                      >
                        {isBn ? ref.chapterBn : ref.chapterEn}
                        <span aria-hidden="true" className="mx-1 opacity-50">
                          ·
                        </span>
                        <strong className={isDay ? 'text-stone-800' : 'text-amber-200'}>
                          {isBn ? ref.citationBn : ref.citationEn}
                        </strong>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
