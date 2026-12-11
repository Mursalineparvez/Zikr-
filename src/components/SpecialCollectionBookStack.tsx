import React from 'react';
import { BookOpen, Share2, ArrowRight } from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import { SEERAT_SPECIAL_COLLECTIONS, SeeratSpecialCollectionMeta } from '../data/prophet40HoursExtended';
import { soundHaptics } from '../utils/audioHaptics';
import { ShareableContent } from '../utils/shareDownload';

interface SpecialCollectionBookStackProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onOpenCollection: (collectionId: string) => void;
  onOpenShareModal?: (content: ShareableContent, focus: 'share' | 'download') => void;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBnNumber = (num: number, padZero = false): string => {
  const raw = padZero ? String(num).padStart(2, '0') : String(num);
  return raw.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
};

export const SpecialCollectionBookStack: React.FC<SpecialCollectionBookStackProps> = ({
  themeMode = 'day',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onOpenCollection,
  onOpenShareModal,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const buildShareContent = (col: SeeratSpecialCollectionMeta): ShareableContent => {
    return {
      id: col.id,
      badge: isBn ? 'বিশেষ ঐতিহাসিক সংকলন' : 'Special Historical Collection',
      title: isBn ? col.titleBn : col.titleEn,
      subtitle: isBn ? col.eraLabelBn : col.eraLabelEn,
      arabic: col.arabicTitle,
      body: isBn ? col.summaryBn : col.summaryEn,
      meta: [
        { label: isBn ? 'পর্ব সংখ্যা' : 'Parts', value: String(col.partsCount) },
        { label: isBn ? 'মোট ঘটনা' : 'Total Events', value: String(col.eventsCount) },
      ],
      fileNamePrefix: `Seerah-Collection-${col.id}`,
    };
  };

  return (
    <div className="w-full space-y-6">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl border ${
        isDay ? 'bg-white border-emerald-100 shadow-sm' : 'bg-[#08201a] border-emerald-800/60'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-1">
              {isBn ? 'প্রামাণ্য লাইব্রেরি · বিশেষ ঐতিহাসিক সংকলন' : 'Authentic Library · Special Historical Collections'}
            </div>
            <h2 className={`text-xl sm:text-2xl font-black ${isDay ? 'text-slate-900' : 'text-white'}`}>
              {isBn ? 'সীরাহ ও ইতিহাসের বিশেষ গ্রন্থমালা' : 'Special Seerah & History Volumes'}
            </h2>
            <p className={`text-xs sm:text-sm mt-1 max-w-2xl ${isDay ? 'text-slate-600' : 'text-emerald-200/85'}`}>
              {isBn
                ? 'নিচে প্রতিটি বইয়ের ওপর ক্লিক করে সরাসরি সম্পূর্ণ গ্রন্থমালা রিডার মোডে উন্মুক্ত করুন।'
                : 'Select any volume below to read complete authenticated books in immersive reader mode.'}
            </p>
          </div>

          <div dir="rtl" className="font-arabic text-lg sm:text-2xl text-emerald-700 dark:text-emerald-300">
            المختارات التاريخية من السيرة النبوية
          </div>
        </div>
      </div>

      {/* Realistic 3D Curved Fan-Stack Book Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-2 pb-6">
        {SEERAT_SPECIAL_COLLECTIONS.map((col: SeeratSpecialCollectionMeta, idx: number) => {
          const volNo = isBn ? toBnNumber(idx + 1, true) : `0${idx + 1}`;
          return (
            <div
              key={col.id}
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onOpenCollection(col.id);
              }}
              className={`group relative flex flex-col justify-between h-[380px] sm:h-[400px] p-6 rounded-2xl border cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                isDay
                  ? 'bg-gradient-to-b from-[#FAF7F0] via-white to-[#F3EDE2] border-emerald-200/90 shadow-[0_12px_30px_-10px_rgba(5,150,105,0.15)] hover:border-emerald-500'
                  : 'bg-gradient-to-b from-[#061a15] via-[#09241d] to-[#04120f] border-emerald-800/80 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.7)] hover:border-emerald-400'
              }`}
            >
              {/* Left spine shadow effect (Book look) */}
              <div
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-3.5 rounded-l-2xl border-r ${
                  isDay ? 'bg-emerald-900 border-emerald-950' : 'bg-emerald-950 border-black'
                }`}
              />

              {/* Top Cover Header */}
              <div className="pl-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                    isDay ? 'bg-emerald-100 text-emerald-800' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  }`}>
                    {isBn ? `খণ্ড ${volNo}` : `Vol ${volNo}`}
                  </span>

                  <span dir="rtl" className={`font-arabic text-xs ${isDay ? 'text-amber-800' : 'text-amber-300'}`}>
                    {col.arabicTitle}
                  </span>
                </div>

                <h3 className={`text-lg sm:text-xl font-black tracking-tight leading-snug line-clamp-2 ${
                  isDay ? 'text-slate-900 group-hover:text-emerald-700' : 'text-white group-hover:text-emerald-300'
                }`}>
                  {isBn ? col.titleBn : col.titleEn}
                </h3>

                <p className={`text-xs line-clamp-3 leading-relaxed ${isDay ? 'text-slate-600' : 'text-emerald-200/80'}`}>
                  {isBn ? col.summaryBn : col.summaryEn}
                </p>
              </div>

              {/* Center decorative motif */}
              <div className="pl-3 py-2 flex justify-center">
                <div className={`w-16 h-16 rounded-full border border-dashed flex items-center justify-center ${
                  isDay ? 'border-emerald-300 text-emerald-700 bg-emerald-50/50' : 'border-emerald-700 text-emerald-300 bg-emerald-950/40'
                }`}>
                  <BookOpen className="w-7 h-7" />
                </div>
              </div>

              {/* Bottom Cover Footer */}
              <div className="pl-3 pt-3 border-t border-current/10 flex items-center justify-between gap-2">
                <div className="text-[11px] font-bold tabular-nums opacity-80">
                  {isBn ? `${toBnNumber(col.eventsCount)} ঘটনা / অধ্যায়` : `${col.eventsCount} Events`}
                </div>

                <div className="flex items-center gap-1.5">
                  {onOpenShareModal && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (soundEnabled) soundHaptics.playTap();
                        onOpenShareModal(buildShareContent(col), 'share');
                      }}
                      className={`p-2 rounded-xl border transition ${
                        isDay ? 'bg-white border-slate-200 hover:border-emerald-400 text-slate-700' : 'bg-[#051612] border-emerald-800 hover:border-emerald-500 text-emerald-300'
                      }`}
                      title={isBn ? 'শেয়ার করুন' : 'Share'}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm">
                    <span>{isBn ? 'বই খুলুন' : 'Open Book'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
