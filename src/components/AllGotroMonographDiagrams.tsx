/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import type { ThemeMode } from '../types';
import { CHAPTER3_OVERVIEW, MAKKAH_RESPONSIBILITIES, TRIBE_STATISTICS } from '../data/araberGotroData';
import type { AllGotroDiagramId } from '../data/allGotroMonographTypes';

interface DiagramProps {
  diagramId: AllGotroDiagramId;
  themeMode: ThemeMode;
  onNavigateChapter?: (chapterId: string) => void;
}

export const AllGotroMonographDiagram: React.FC<DiagramProps> = ({
  diagramId,
  themeMode,
  onNavigateChapter,
}) => {
  const isDay = themeMode === 'day';
  const surfaceClass = isDay
    ? 'bg-white border-stone-200 text-stone-900'
    : 'bg-[#06181c] border-[#153c44] text-stone-100';
  const cardSubtleClass = isDay
    ? 'bg-[#FBF9F5] border-stone-200 text-stone-800'
    : 'bg-[#082228] border-[#184852] text-stone-200';

  if (diagramId === 'makkah_10_table') {
    return (
      <div className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${surfaceClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-200/80 dark:border-white/10">
          <h4 className="text-sm sm:text-base font-extrabold text-amber-700 dark:text-amber-400">
            মক্কার ১০টি কুরাইশ শাখার প্রশাসনিক দায়িত্ব বণ্টন (পৃ. ৪)
          </h4>
          <span className="text-[11px] font-semibold opacity-70 tabular-nums">১০টি শাখা · ১.১–১.৮</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {MAKKAH_RESPONSIBILITIES.map((item, idx) => {
            const targetChapter =
              item.sectionCode === '১.১'
                ? 'sec-1-1'
                : item.sectionCode === '১.২'
                ? 'sec-1-2'
                : item.sectionCode === '১.৩'
                ? 'sec-1-3'
                : item.sectionCode === '১.৪'
                ? 'sec-1-4'
                : item.sectionCode === '১.৫'
                ? 'sec-1-5'
                : item.sectionCode === '১.৬'
                ? 'sec-1-6'
                : item.sectionCode === '১.৭'
                ? 'sec-1-7'
                : 'sec-1-8';

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onNavigateChapter?.(targetChapter)}
                className={`text-left rounded-xl border p-3 transition cursor-pointer hover:border-emerald-500 ${cardSubtleClass}`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-amber-700 dark:text-amber-400">
                  <span>{item.clanBn}</span>
                  <span className="tabular-nums opacity-75">অনুচ্ছেদ {item.sectionCode}</span>
                </div>
                <p className="text-xs font-bold mt-1 leading-snug">{item.responsibilityBn}</p>
                {item.responsibilityAr && (
                  <p dir="rtl" lang="ar" className="font-arabic text-xs text-emerald-700 dark:text-emerald-300 mt-1">
                    {item.responsibilityAr}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (diagramId === 'banu_hashim_tree') {
    return (
      <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${surfaceClass}`}>
        <div className="text-center space-y-1">
          <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
            পৃ. ৫ · বনু হাশিমের সংক্ষিপ্ত বংশধারা চিত্র
          </div>
          <h4 className="text-sm sm:text-base font-extrabold">
            হাশিম ইবনে আবদে মানাফ থেকে আহলে বাইত
          </h4>
        </div>

        <div className="flex flex-col items-center space-y-2.5">
          <div className="px-5 py-2 rounded-xl border border-amber-500/50 bg-amber-50 dark:bg-amber-950/30 font-extrabold text-xs sm:text-sm text-center">
            হাশিম ইবনে আবদে মানাফ (আদি পিতা)
          </div>
          <div className="w-px h-4 bg-amber-500/50" />
          <div className="px-5 py-2 rounded-xl border border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/30 font-extrabold text-xs sm:text-sm text-center">
            আবদুল মুত্তালিব (শায়বাতুল হামদ)
          </div>
          <div className="w-px h-4 bg-emerald-500/40" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 w-full">
            {[
              {
                name: 'আব্দুল্লাহ',
                sub: 'রাসূলুল্লাহ (সা.)-এর পিতা',
                desc: 'মুহাম্মদ (সা.) → ফাতেমা (রা.) + আলী (রা.) → হাসান ও হুসাইন (রা.)',
                highlight: true,
              },
              {
                name: 'আবু তালিব',
                sub: 'আজীবন অভিভাবক',
                desc: 'আলী (রা.), জাফর (রা.), আকিল (রা.), উম্মে হানি (রা.)',
                highlight: false,
              },
              {
                name: 'হামযা (রা.)',
                sub: 'আসাদুল্লাহ ও সাইয়্যিদুশ শুহাদা',
                desc: 'বদর ও ওহুদের মহান বীর শহীদ',
                highlight: false,
              },
              {
                name: 'আব্বাস (রা.)',
                sub: 'সিকায়া দায়িত্বপ্রাপ্ত',
                desc: 'আব্দুল্লাহ ইবনে আব্বাস (রা.), ফজল (রা.)',
                highlight: false,
              },
              {
                name: 'আবু লাহাব',
                sub: 'আবদুল উজ্জা (বিরোধী)',
                desc: 'ইসলামের প্রকাশ্য শত্রু (সূরা লাহাব)',
                highlight: false,
              },
            ].map((branch, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-3 space-y-1 text-xs ${
                  branch.highlight
                    ? isDay
                      ? 'bg-emerald-50/90 border-emerald-400 text-emerald-950'
                      : 'bg-emerald-950/50 border-emerald-500 text-emerald-100'
                    : cardSubtleClass
                }`}
              >
                <div className="font-extrabold">{branch.name}</div>
                <div className="text-[11px] font-semibold opacity-75">{branch.sub}</div>
                <div className="text-[11px] leading-relaxed pt-1 border-t border-black/10 dark:border-white/10">
                  {branch.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'azd_ansar_tree') {
    return (
      <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${surfaceClass}`}>
        <div className="text-center space-y-1">
          <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
            পৃ. ৩১ · মদিনার আনসার গোত্রের বংশলতিকা
          </div>
          <h4 className="text-sm sm:text-base font-extrabold">
            আজদ গোত্র (ইয়েমেন) → খাযরাজ ও আওস
          </h4>
        </div>

        <div className="flex flex-col items-center space-y-3">
          <div className="px-5 py-2.5 rounded-xl border border-amber-500/50 bg-amber-50 dark:bg-amber-950/30 font-extrabold text-xs sm:text-sm text-center">
            আজদ গোত্র (দক্ষিণ ইয়েমেন — মারিব বাঁধ পরবর্তী হিজরত)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {/* Khazraj */}
            <div className={`rounded-xl border p-4 space-y-2.5 ${cardSubtleClass}`}>
              <div className="flex items-center justify-between">
                <h5 className="font-extrabold text-sm text-emerald-700 dark:text-emerald-300">
                  খাযরাজ গোত্র (الخزرج)
                </h5>
                <button
                  type="button"
                  onClick={() => onNavigateChapter?.('sec-2-1')}
                  className="text-[11px] font-bold underline cursor-pointer text-emerald-700 dark:text-emerald-400"
                >
                  ২.১ পড়ুন
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { name: 'বনু সালিমা', note: 'মসজিদে কিবলাতাইন ও বারা (রা.)' },
                  { name: 'বনু নাজ্জার', note: 'নবীজির মাতামহ ও আবু আইয়ুব (রা.)' },
                  { name: 'বনু সা’ইদা', note: 'সাকিফা ও সা’দ ইবনে উবাদা (রা.)' },
                  { name: 'বনু আউফ', note: 'ইবনে উবাই (মুনাফিক সর্দার)' },
                ].map((sc) => (
                  <div
                    key={sc.name}
                    className={`p-2 rounded-lg border ${
                      isDay ? 'bg-white border-stone-200' : 'bg-[#051518] border-[#153e46]'
                    }`}
                  >
                    <div className="font-bold">{sc.name}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{sc.note}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aus */}
            <div className={`rounded-xl border p-4 space-y-2.5 ${cardSubtleClass}`}>
              <div className="flex items-center justify-between">
                <h5 className="font-extrabold text-sm text-teal-700 dark:text-teal-300">
                  আওস গোত্র (الأوس)
                </h5>
                <button
                  type="button"
                  onClick={() => onNavigateChapter?.('sec-2-2')}
                  className="text-[11px] font-bold underline cursor-pointer text-teal-700 dark:text-teal-400"
                >
                  ২.২ পড়ুন
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 text-xs">
                {[
                  { name: 'বনু আবদুল আশহাল', note: 'সা’দ ইবনে মুআয (রা.) — একদিনে পুরো গোত্রের ইসলাম গ্রহণ' },
                  { name: 'বনু হারিসা', note: 'মুহাম্মদ ইবনে মাসলামা (রা.) — মদিনা প্রতিরক্ষা' },
                  { name: 'বনু যাফর ও মুয়াবিয়া', note: 'কাতাদা ইবনে নু’মান (রা.) — ওহুদের মুজিজা' },
                ].map((sc) => (
                  <div
                    key={sc.name}
                    className={`p-2 rounded-lg border ${
                      isDay ? 'bg-white border-stone-200' : 'bg-[#051518] border-[#153e46]'
                    }`}
                  >
                    <div className="font-bold">{sc.name}</div>
                    <div className="text-[11px] opacity-75 mt-0.5">{sc.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'madinah_jewish_forts') {
    const items = [
      {
        tribe: '১. বনু কায়নুকা',
        economy: 'মদিনার বাজার, স্বর্ণকার ও অস্ত্র নির্মাণ',
        incident: 'বদর পর মুসলিম নারীর হিজাব অবমাননা',
        outcome: '১৫ দিন অবরোধের পর সিরিয়ায় নির্বাসিত',
      },
      {
        tribe: '২. বনু নাদির',
        economy: 'ধনাঢ্য কৃষি ও খেজুর বাগান',
        incident: 'দেয়ালের ওপর থেকে পাথর ফেলে রাসূল (সা.)-কে হত্যার ষড়যন্ত্র',
        outcome: 'মদিনা ত্যাগ করে খায়বারে গমন ও খন্দক চক্রান্ত',
      },
      {
        tribe: '৩. বনু কুরাইজা',
        economy: 'মদিনার দক্ষিণ-পূর্বের সুরক্ষিত দুর্গ (উতমা)',
        incident: 'খন্দকের যুদ্ধে ১০,০০০ শত্রুর সাথে পেছন থেকে আক্রমণের ষড়যন্ত্র',
        outcome: 'সা’দ (রা.)-এর ফয়সালায় বিশ্বাসঘাতক যোদ্ধাদের মৃত্যুদণ্ড',
      },
    ];
    return (
      <div className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${surfaceClass}`}>
        <h4 className="text-sm sm:text-base font-extrabold text-slate-700 dark:text-slate-300">
          মদিনার ৩টি ইহুদি গোত্র : মদিনা সনদ ভঙ্গ ও পর্যায়ক্রমিক পরিণতি (পৃ. ৩৯–৪৩)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {items.map((it) => (
            <div key={it.tribe} className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${cardSubtleClass}`}>
              <div className="font-extrabold text-sm">{it.tribe}</div>
              <div>
                <span className="font-bold opacity-70">পেশা/অবস্থান: </span>
                <span>{it.economy}</span>
              </div>
              <div>
                <span className="font-bold opacity-70">চুক্তিভঙ্গ: </span>
                <span>{it.incident}</span>
              </div>
              <div className="pt-1 border-t border-black/10 dark:border-white/10 font-semibold text-amber-700 dark:text-amber-300">
                পরিণতি: {it.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramId === 'ch3_regional_overview') {
    return (
      <div className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${surfaceClass}`}>
        <h4 className="text-sm sm:text-base font-extrabold text-amber-700 dark:text-amber-400">
          পৃ. ৪৪ · এক নজরে অধ্যায় ৩-এর ১১টি গোত্র
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-stone-300 dark:border-white/15">
                <th className="py-2 pr-3 font-extrabold">গোত্রের নাম</th>
                <th className="py-2 pr-3 font-extrabold">অনুচ্ছেদ</th>
                <th className="py-2 pr-3 font-extrabold">অবস্থান</th>
                <th className="py-2 font-extrabold">ঐতিহাসিক প্রেক্ষাপট</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-white/10">
              {CHAPTER3_OVERVIEW.map((row, idx) => {
                const secMap: Record<string, string> = {
                  '৩.১': 'sec-3-1',
                  '৩.২': 'sec-3-2',
                  '৩.৩': 'sec-3-3',
                  '৩.৪': 'sec-3-4',
                  '৩.৫': 'sec-3-5',
                  '৩.৬': 'sec-3-6',
                };
                return (
                  <tr
                    key={idx}
                    onClick={() => onNavigateChapter?.(secMap[row.sectionCode] || 'sec-3-1')}
                    className="cursor-pointer hover:bg-emerald-50/60 dark:hover:bg-white/5 transition"
                  >
                    <td className="py-2 pr-3 font-bold text-emerald-800 dark:text-emerald-300 whitespace-nowrap">
                      {row.clanBn}
                    </td>
                    <td className="py-2 pr-3 tabular-nums font-semibold text-amber-700 dark:text-amber-400">
                      {row.sectionCode}
                    </td>
                    <td className="py-2 pr-3">{row.locationBn}</td>
                    <td className="py-2 opacity-90">{row.noteBn}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // appendix_stats_bars (page 64)
  const maxVal = Math.max(...TRIBE_STATISTICS.map((s) => s.count));
  return (
    <div className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${surfaceClass}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-200/80 dark:border-white/10">
        <h4 className="text-sm sm:text-base font-extrabold text-amber-700 dark:text-amber-400">
          পৃ. ৬৪ · তালিকাগুলোতে উল্লিখিত মোট ব্যক্তিত্বের সংখ্যা (১৩টি গোত্র)
        </h4>
        <span className="text-xs opacity-70 tabular-nums">কার্ড ১–১৩</span>
      </div>

      <div className="space-y-2.5">
        {TRIBE_STATISTICS.map((stat, idx) => {
          const pct = Math.round((stat.count / maxVal) * 100);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigateChapter?.('appendix-cards-1-13')}
              className="w-full text-left space-y-1 cursor-pointer group"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition">
                  {stat.nameBn}
                </span>
                <span className="tabular-nums text-amber-700 dark:text-amber-400">
                  {stat.count.toLocaleString('bn-BD')} জন
                </span>
              </div>
              <div className={`h-2.5 rounded-full overflow-hidden ${isDay ? 'bg-stone-100' : 'bg-[#041013]'}`}>
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
