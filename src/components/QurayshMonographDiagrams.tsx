/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import type { QurayshClanColorId, QurayshDiagramId } from '../data/qurayshMonographTypes';
import { QURAYSH_COLOR_LEGEND_MAP } from '../data/qurayshMonographData';
import type { ThemeMode, ZikrLanguage } from '../types';

interface DiagramProps {
  diagramId: QurayshDiagramId;
  caption?: string;
  themeMode: ThemeMode;
  selectedLanguage?: ZikrLanguage;
}

export const QurayshMonographDiagram: React.FC<DiagramProps> = ({
  diagramId,
  caption,
  themeMode,
  selectedLanguage = 'bn',
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const clanBoxStyle = (clanId: QurayshClanColorId): React.CSSProperties => {
    const item = QURAYSH_COLOR_LEGEND_MAP[clanId];
    return {
      backgroundColor: isDay ? item.dayBgHex : item.nightBgHex,
      borderColor: isDay ? item.dayBorderHex : item.nightBorderHex,
    };
  };

  const clanAccentTextStyle = (clanId: QurayshClanColorId): React.CSSProperties => {
    const item = QURAYSH_COLOR_LEGEND_MAP[clanId];
    return { color: item.accentHex };
  };

  const containerClass = `rounded-xl border p-4 sm:p-5 my-5 ${
    isDay
      ? 'bg-[#FBF9F5] border-stone-200 text-stone-900'
      : 'bg-[#06181c] border-[#153e46] text-stone-100'
  }`;

  const renderDiagramBody = () => {
    switch (diagramId) {
      case 'genealogy_24': {
        const nodes: Array<{ step: string; name: string; highlight?: boolean; note?: string }> = [
          { step: '১', name: 'আদনান', note: 'উত্তর আরবের পূর্বপুরুষ' },
          { step: '২', name: 'মাআদ' },
          { step: '৩', name: 'নিযার' },
          { step: '৪', name: 'মুদার' },
          { step: '৫', name: 'ইলিয়াস' },
          { step: '৬', name: 'মুদরিকা' },
          { step: '৭', name: 'খুযাইমা' },
          { step: '৮', name: 'কিনানা' },
          { step: '৯', name: 'নাদর', note: 'কুরাইশ-পূর্ব মূল ধারা' },
          { step: '১০', name: 'মালিক' },
          { step: '১১', name: 'ফিহর (কুরাইশ)', highlight: true, note: 'কুরাইশ পরিচয় শুরু' },
          { step: '১২', name: 'গালিব' },
          { step: '১৩', name: 'লুআই' },
          { step: '১৪', name: 'কা’ব' },
          { step: '১৫', name: 'মুররা' },
          { step: '১৬', name: 'কিলাব' },
          { step: '১৭', name: 'কুসাই (মাজাম্মি’)', highlight: true, note: 'মক্কার স্থপতি' },
          { step: '১৮', name: 'আবদে মানাফ' },
          { step: '১৯', name: 'হাশিম' },
          { step: '২০', name: 'আব্দুল মুত্তালিব' },
          { step: '২১', name: 'আব্দুল্লাহ' },
          { step: '২২', name: 'হযরত মুহাম্মাদ ﷺ', highlight: true, note: 'নবী ও রাসূল' },
        ];
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-200/80 dark:border-white/10">
              <h5 className="text-xs sm:text-sm font-bold tracking-tight">
                {isBn ? 'বংশধারা সিঁড়ি : আদনান ও মাআদ থেকে কুসাই ও নবীজি ﷺ' : 'Genealogical Ladder: Adnan & Ma’ad to Qusai & the Prophet ﷺ'}
              </h5>
              <span className="text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                {isBn ? '২২ ধাপের ধারাবাহিক বংশতালিকা' : '22-generation direct chain'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {nodes.map((node) => (
                <div
                  key={node.step}
                  className={`rounded-lg border px-2.5 py-2 transition ${
                    node.highlight
                      ? isDay
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : 'bg-emerald-950/60 border-emerald-500/70 text-emerald-100'
                      : isDay
                      ? 'bg-white border-stone-200 text-stone-800'
                      : 'bg-[#092227] border-[#19464f] text-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] tabular-nums opacity-70">
                    <span>ধাপ {node.step}</span>
                    <span>↓</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-snug mt-0.5">{node.name}</div>
                  {node.note && (
                    <div className="text-[10px] opacity-75 mt-0.5 leading-tight">{node.note}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'fig_1_1': {
        const bitahBranches: Array<{ clanId: QurayshClanColorId; label: string; line: string }> = [
          { clanId: 'abduddar', label: 'কুসাই (মক্কাকেন্দ্র)', line: 'আব্দুদ্দার · আবদে মানাফ · আসাদ' },
          { clanId: 'zuhrah', label: 'বনু যুহরা', line: 'কিলাবের আরেক ছেলে (আমিনা রা.)' },
          { clanId: 'taym', label: 'বনু তাইম ইবনে মুররা', line: 'আবু বকর (রা.) · তালহা (রা.)' },
          { clanId: 'makhzum', label: 'বনু মাখযূম ইবনে ইয়াকাযা', line: 'আবু জাহল · খালিদ (রা.)' },
          { clanId: 'adi', label: 'বনু আদী ইবনে কা’ব', line: 'উমর (রা.) · যাইদ ইবনে আমর' },
          { clanId: 'jumah', label: 'বনু জুমাহ ইবনে আমর', line: 'হুসাইস → আমর → জুমাহ' },
          { clanId: 'sahm', label: 'বনু সাহম ইবনে আমর', line: 'আস ইবনে ওয়াইল · আমর ইবনুল আস' },
        ];
        const zawahirBranches = [
          { label: 'আমির ইবনে লুআই', note: 'কা’বের ভাই — হুদাইবিয়ার সুহাইল ইবনে আমর' },
          { label: 'আল-হারিস ইবনে ফিহর', note: 'কিছু অংশ বিতাহতে (আবু উবাইদা), কিছু যাওয়াহিরে' },
          { label: 'মুহারিব ইবনে ফিহর', note: 'প্রান্তীয়/যাওয়াহির শাখা' },
          { label: 'সামা · আওফ · খুযাইমা · সা’দ', note: 'লুআইয়ের মক্কার বাইরের অন্যান্য শাখা' },
        ];

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-stone-200/80 dark:border-white/10">
              <span className="text-xs font-bold">চিত্র ১.১ : ফিহর ইবনে মালিক → বিতাহ (ভেতরের মক্কা) বনাম যাওয়াহির (বাইরের প্রান্ত)</span>
            </div>

            {/* Root chain */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold">
              {['ফিহর (কুরাইশ)', '→ গালিব', '→ লুআই', '→ কা’ব', '→ মুররা', '→ কিলাব', '→ কুসাই'].map((n) => (
                <span
                  key={n}
                  className={`px-2.5 py-1 rounded-md border ${
                    isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#0a252a] border-[#1d4b54] text-stone-200'
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Bitah */}
              <div className="lg:col-span-8 space-y-2">
                <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  মক্কার ভেতরের প্রধান শাখা (কুরাইশুল বিতাহ — রঙিন বাক্স)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {bitahBranches.map((b) => (
                    <div
                      key={b.clanId}
                      style={clanBoxStyle(b.clanId)}
                      className="rounded-lg border px-3 py-2 space-y-0.5"
                    >
                      <div style={clanAccentTextStyle(b.clanId)} className="text-xs font-bold">
                        {b.label}
                      </div>
                      <div className="text-[11px] opacity-80">{b.line}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zawahir */}
              <div className="lg:col-span-4 space-y-2">
                <div className="text-[11px] font-bold text-stone-600 dark:text-stone-400">
                  মক্কার বাইরের দিকের শাখা (যাওয়াহির — ধূসর বাক্স)
                </div>
                <div className="space-y-2">
                  {zawahirBranches.map((z) => (
                    <div
                      key={z.label}
                      className={`rounded-lg border px-3 py-2 space-y-0.5 ${
                        isDay
                          ? 'bg-stone-100 border-stone-300 text-stone-800'
                          : 'bg-slate-800/70 border-slate-700 text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-bold">{z.label}</div>
                      <div className="text-[11px] opacity-75">{z.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'fig_2_1': {
        const fourSons: Array<{
          clanId: QurayshClanColorId;
          sonName: string;
          desc: string;
          branches: Array<{ clanId: QurayshClanColorId; name: string; figures: string }>;
        }> = [
          {
            clanId: 'hashim',
            sonName: 'আবদে মানাফ (আল-কামার)',
            desc: 'মূল বাণিজ্য ও সিকায়া-রিফাদার উত্তরাধিকারী',
            branches: [
              { clanId: 'hashim', name: 'হাশিম', figures: 'আব্দুল মুত্তালিব → আব্দুল্লাহ → নবীজি মুহাম্মাদ ﷺ' },
              { clanId: 'abde_shams', name: 'আবদে শামস', figures: 'উমাইয়া → হারব → আবু সুফিয়ান (রা.) · উসমান (রা.)' },
              { clanId: 'muttalib', name: 'মুত্তালিব', figures: 'হাশিমের সহোদর ও মিত্র (শি’বে অবরুদ্ধ)' },
              { clanId: 'nawfal', name: 'নাওফাল', figures: 'জুবাইর ইবনে মুতইম (রা.) · মুতইম ইবনে আদী' },
            ],
          },
          {
            clanId: 'abduddar',
            sonName: 'আব্দুদ্দার (জ্যেষ্ঠ পুত্র)',
            desc: 'দারুন নাদওয়া, হিজাবা (চাবি) ও লিওয়ার মালিক',
            branches: [
              { clanId: 'abduddar', name: 'বনু আব্দুদ্দার', figures: 'উসমান ইবনে তালহা (রা.) · মুসআব ইবনে উমাইর (রা.)' },
            ],
          },
          {
            clanId: 'asad',
            sonName: 'আব্দুল উযযা',
            desc: 'তাঁর পুত্র আসাদ থেকে বনু আসাদ',
            branches: [
              { clanId: 'asad', name: 'বনু আসাদ', figures: 'খুওয়াইলিদ → খাদিজা (রা.) · যুবাইর ইবনুল আওয়াম (রা.)' },
            ],
          },
          {
            clanId: 'harith',
            sonName: 'আব্দ (আব্দে কুসাই)',
            desc: 'ছোট বংশ, রাজনৈতিক ভূমিকা সীমিত',
            branches: [],
          },
        ];

        return (
          <div className="space-y-4">
            <div className="text-center">
              <span
                className={`inline-block px-4 py-1.5 rounded-lg border text-xs sm:text-sm font-bold ${
                  isDay ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-amber-950/50 border-amber-600/60 text-amber-200'
                }`}
              >
                কুসাই ইবনে কিলাব + হুব্বা বিনতে হুলাইল (খুযাআ)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {fourSons.map((son) => (
                <div
                  key={son.sonName}
                  style={clanBoxStyle(son.clanId)}
                  className="rounded-xl border p-3.5 space-y-2.5"
                >
                  <div>
                    <div style={clanAccentTextStyle(son.clanId)} className="text-xs sm:text-sm font-bold">
                      {son.sonName}
                    </div>
                    <div className="text-[11px] opacity-80">{son.desc}</div>
                  </div>
                  {son.branches.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-black/10 dark:border-white/10">
                      {son.branches.map((br) => (
                        <div
                          key={br.name}
                          style={clanBoxStyle(br.clanId)}
                          className="rounded-lg border px-2.5 py-1.5"
                        >
                          <div style={clanAccentTextStyle(br.clanId)} className="text-xs font-bold">
                            {br.name}
                          </div>
                          <div className="text-[11px] opacity-85">{br.figures}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'fig_3_1': {
        const pairs: Array<{
          leftClan: QurayshClanColorId;
          leftLabel: string;
          leftSub: string;
          rightClan: QurayshClanColorId;
          rightLabel: string;
          rightSub: string;
        }> = [
          {
            leftClan: 'hashim',
            leftLabel: 'বনু আবদে মানাফ',
            leftSub: 'হাশিম, মুত্তালিব, আবদে শামস, নাওফাল',
            rightClan: 'abduddar',
            rightLabel: 'বনু আব্দুদ্দার',
            rightSub: 'চাবি ও দারুন নাদওয়ার রক্ষক',
          },
          {
            leftClan: 'asad',
            leftLabel: 'বনু আসাদ',
            leftSub: 'খুওয়াইলিদ, খাদিজা (রা.) পরিবার',
            rightClan: 'makhzum',
            rightLabel: 'বনু মাখযূম',
            rightSub: 'আবু জাহল ও খালিদ (রা.)-এর গোত্র',
          },
          {
            leftClan: 'zuhrah',
            leftLabel: 'বনু যুহরা',
            leftSub: 'আমিনা (রা.), সা’দ (রা.), আব্দুর রহমান (রা.)',
            rightClan: 'sahm',
            rightLabel: 'বনু সাহম',
            rightSub: 'আস ইবনে ওয়াইল ও আমর ইবনুল আস',
          },
          {
            leftClan: 'taym',
            leftLabel: 'বনু তাইম',
            leftSub: 'আবু বকর (রা.) · ইবনে জুদআন',
            rightClan: 'adi',
            rightLabel: 'বনু আদী',
            rightSub: 'উমর ইবনুল খাত্তাব (রা.) · লা’কাতুদ দাম',
          },
          {
            leftClan: 'harith',
            leftLabel: 'বনুল হারিস ইবনে ফিহর',
            leftSub: 'আবু উবাইদা ইবনুল জাররাহ (রা.)',
            rightClan: 'jumah',
            rightLabel: 'বনু জুমাহ',
            rightSub: 'উমাইয়া ইবনে খালাফ ও সাফওয়ান',
          },
        ];

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-11 gap-2 items-center text-[11px] font-bold pb-1 border-b border-stone-200/80 dark:border-white/10">
              <div className="col-span-5 text-emerald-700 dark:text-emerald-400">
                শিবির ১ : আল-মুতাইয়্যাবীন (সুগন্ধিতে হাত)
              </div>
              <div className="col-span-1 text-center opacity-60">↔</div>
              <div className="col-span-5 text-rose-700 dark:text-rose-400 text-right">
                শিবির ২ : আল-আহলাফ (রক্তের বাটি)
              </div>
            </div>
            <div className="space-y-2">
              {pairs.map((p, i) => (
                <div key={i} className="grid grid-cols-11 gap-2 items-center">
                  <div style={clanBoxStyle(p.leftClan)} className="col-span-5 rounded-lg border px-2.5 py-2">
                    <div style={clanAccentTextStyle(p.leftClan)} className="text-xs font-bold">
                      {p.leftLabel}
                    </div>
                    <div className="text-[10px] opacity-80 leading-tight">{p.leftSub}</div>
                  </div>
                  <div className="col-span-1 flex items-center justify-center text-xs font-bold opacity-65">
                    ⇄
                  </div>
                  <div style={clanBoxStyle(p.rightClan)} className="col-span-5 rounded-lg border px-2.5 py-2 text-right">
                    <div style={clanAccentTextStyle(p.rightClan)} className="text-xs font-bold">
                      {p.rightLabel}
                    </div>
                    <div className="text-[10px] opacity-80 leading-tight">{p.rightSub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'fig_4_1': {
        const routes: Array<{
          clanId: QurayshClanColorId;
          dir: string;
          brother: string;
          partner: string;
          grave: string;
        }> = [
          {
            clanId: 'hashim',
            dir: 'উত্তর (গ্রীষ্মের সফর)',
            brother: 'হাশিম ইবনে আবদে মানাফ',
            partner: 'শামের রোমান কাইসার ও গাসসানীয়',
            grave: 'কবর : গাযা, ফিলিস্তিন',
          },
          {
            clanId: 'nawfal',
            dir: 'উত্তর-পূর্ব',
            brother: 'নাওফাল ইবনে আবদে মানাফ',
            partner: 'ইরাক / পারস্য ও হীরার রাজাগণ',
            grave: 'কবর : সালমান (ইরাকের পথে)',
          },
          {
            clanId: 'abde_shams',
            dir: 'পশ্চিম (লোহিত সাগর পার)',
            brother: 'আবদে শামস ইবনে আবদে মানাফ',
            partner: 'হাবশার নাজাশী (আবিসিনিয়া)',
            grave: 'কবর : মক্কা, হাজূনের পূর্বদিকে',
          },
          {
            clanId: 'muttalib',
            dir: 'দক্ষিণ (শীতের সফর)',
            brother: 'মুত্তালিব ইবনে আবদে মানাফ',
            partner: 'ইয়েমেনের হিমইয়ারী রাজাগণ',
            grave: 'কবর : রাদমান (ইয়েমেন)',
          },
        ];

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {routes.map((r) => (
                <div
                  key={r.brother}
                  style={clanBoxStyle(r.clanId)}
                  className="rounded-xl border p-3 space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold opacity-80">
                    <span>{r.dir}</span>
                    <span>মক্কা ➔</span>
                  </div>
                  <div style={clanAccentTextStyle(r.clanId)} className="text-xs sm:text-sm font-bold">
                    {r.brother}
                  </div>
                  <div className="text-xs">{r.partner}</div>
                  <div className="text-[11px] font-medium opacity-75 pt-1 border-t border-black/10 dark:border-white/10">
                    {r.grave}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'alliance_split_5_3': {
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div
              style={clanBoxStyle('hashim')}
              className="rounded-xl border p-3.5 space-y-2"
            >
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                ঐক্যবদ্ধ জোট : হাশিম ও মুত্তালিব + খুযাআ
              </div>
              <ul className="text-xs space-y-1 opacity-90">
                <li>• আব্দুল মুত্তালিব ইবনে হাশিম</li>
                <li>• বনু মুত্তালিবের সাতজন প্রতিনিধি</li>
                <li>• আরকাম ইবনে নাদলা ইবনে হাশিম</li>
                <li>• আমর ইবনে রাবীআ ও খুযাআর নেতৃত্ব</li>
              </ul>
              <div className="text-[11px] opacity-75 pt-1 border-t border-black/10 dark:border-white/10">
                শিবির: শি’বে অবরুদ্ধ হওয়ার দিন থেকে মক্কা বিজয় পর্যন্ত একসাথে।
              </div>
            </div>

            <div
              style={clanBoxStyle('abde_shams')}
              className="rounded-xl border p-3.5 space-y-2"
            >
              <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                অনুপস্থিত ও পৃথক শিবির : আবদে শামস ও নাওফাল
              </div>
              <ul className="text-xs space-y-1 opacity-90">
                <li>• বনু আবদে শামসের কোনো প্রতিনিধি উপস্থিত ছিলেন না</li>
                <li>• বনু নাওফালের কোনো প্রতিনিধি উপস্থিত ছিলেন না</li>
                <li>• পরবর্তীতে বনু বকর-এর মিত্র ও বয়কটকারী শিবিরে</li>
              </ul>
              <div className="text-[11px] opacity-75 pt-1 border-t border-black/10 dark:border-white/10">
                ফলাফল: আবদে মানাফের ভেতর স্পষ্ট ২ + ২ বিভাজন।
              </div>
            </div>
          </div>
        );
      }

      case 'fig_6_1': {
        const zones = [
          {
            pos: 'উত্তর-পশ্চিম কোণ (হারামের দিকে মুখ)',
            title: 'দারুন নাদওয়া ও কা’বা প্রাঙ্গণ',
            clanId: 'abduddar' as QurayshClanColorId,
            desc: 'কুসাইয়ের বাড়ি, সংসদ ও বনু আব্দুদ্দার',
          },
          {
            pos: 'পূর্ব / সাফা-মারওয়া সংলগ্ন',
            title: 'শি’বে আবি তালিব (বনু হাশিম ও মুত্তালিব)',
            clanId: 'hashim' as QurayshClanColorId,
            desc: 'আবু কুবাইসের পাদদেশ, শি’বে ইবনে ইউসুফ ও মওলিদ',
          },
          {
            pos: 'উত্তর / হাজূন ও মা’লার দিক',
            title: 'বনু আবদে শামস ও বনু আসাদ',
            clanId: 'abde_shams' as QurayshClanColorId,
            desc: 'আসফেল/আল-উসফান ও দারুল খাইজুরানের পার্শ্ববর্তী এলাকা',
          },
          {
            pos: 'দক্ষিণ ও দক্ষিণ-পশ্চিম (আজিয়াদ ও মাসফালা)',
            title: 'বনু মাখযূম, জুমাহ ও সাহম',
            clanId: 'makhzum' as QurayshClanColorId,
            desc: 'আহলাফ জোটের বড় অংশের প্রতিবেশী মহল্লা',
          },
          {
            pos: 'পশ্চিম ও উত্তর-পশ্চিম (কুয়াইকিআন)',
            title: 'বনু তাইম, আদী ও যুহরা',
            clanId: 'taym' as QurayshClanColorId,
            desc: 'কা’বা ও আজিয়াদ-কুয়াইকিআন প্রান্তে অবস্থিত ঘরবাড়ি',
          },
          {
            pos: 'মক্কার প্রান্তীয় পাহাড় ও উপত্যকা',
            title: 'যাওয়াহির ও খালিফগণ (আমির, হারিস, খুযাআ মিত্র)',
            clanId: 'amir' as QurayshClanColorId,
            desc: 'কুরাইশের মূল উপত্যকার বাইরের কৌশলগত অবস্থান',
          },
        ];

        return (
          <div className="space-y-3">
            <div className="text-center py-2 px-3 rounded-lg border border-amber-500/40 bg-amber-500/10 text-xs font-bold">
              কেন্দ্রবিন্দু : বাইতুল্লাহ (কা’বা শরীফ) · যমযম · সাফা ও মারওয়া (আযরাকীর রিবা’ নকশা)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {zones.map((z) => (
                <div key={z.title} style={clanBoxStyle(z.clanId)} className="rounded-lg border p-3 space-y-1">
                  <div className="text-[10px] font-semibold opacity-75">{z.pos}</div>
                  <div style={clanAccentTextStyle(z.clanId)} className="text-xs font-bold">
                    {z.title}
                  </div>
                  <div className="text-[11px] opacity-85 leading-snug">{z.desc}</div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'fig_7_1': {
        const leaders: Array<{ clanId: QurayshClanColorId; branch: string; leader: string }> = [
          { clanId: 'hashim', branch: 'হাশিম', leader: 'আবু তালিব ইবনে আব্দুল মুত্তালিব' },
          { clanId: 'abde_shams', branch: 'আবদে শামস', leader: 'উতবা ইবনে রাবীআ ও আবু সুফিয়ান' },
          { clanId: 'makhzum', branch: 'মাখযূম', leader: 'হিশাম ইবনুল মুগীরা (আবু জাহলের পিতা)' },
          { clanId: 'sahm', branch: 'সাহম', leader: 'আস ইবনে ওয়াইল' },
          { clanId: 'jumah', branch: 'জুমাহ', leader: 'উমাইয়া ইবনে খালাফ' },
          { clanId: 'abduddar', branch: 'আব্দুদ্দার', leader: 'উসমান ইবনে তালহা / আবু তালহা' },
          { clanId: 'asad', branch: 'আসাদ', leader: 'হাকিম ইবনে হিজাম / নাওফাল ইবনে খুওয়াইলিদ' },
          { clanId: 'taym', branch: 'তাইম', leader: 'আব্দুল্লাহ ইবনে জুদআন / আবু বকর (রা.)' },
          { clanId: 'zuhrah', branch: 'যুহরা', leader: 'আব্দ ইয়াগুস ও আখনাস ইবনে শারীক (মিত্র)' },
          { clanId: 'adi', branch: 'আদী', leader: 'খাত্তাব ইবনে নুফাইল ও উমর (রা.)' },
          { clanId: 'nawfal', branch: 'নাওফাল', leader: 'মুতইম ইবনে আদী' },
          { clanId: 'amir', branch: 'আমির ইবনে লুআই', leader: 'সুহাইল ইবনে আমর' },
        ];

        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
              {['১. আবদে মানাফ', '→ ২. হাশিম', '→ ৩. আব্দুল মুত্তালিব', '→ ৪. হারব ইবনে উমাইয়া'].map((step) => (
                <span
                  key={step}
                  className={`px-3 py-1 rounded-md border ${
                    isDay ? 'bg-white border-stone-200' : 'bg-[#0b262b] border-[#1c4b54]'
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
            <div className="text-center text-[11px] font-semibold opacity-80">
              হারবের মৃত্যুর পর একক নেতৃত্ব ভেঙে প্রতিটা শাখার নিজস্ব নেতৃত্ব (তৎকালীন মক্কার ‘মন্ত্রিসভা’) ↓
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {leaders.map((l) => (
                <div key={l.branch} style={clanBoxStyle(l.clanId)} className="rounded-lg border px-3 py-2">
                  <div style={clanAccentTextStyle(l.clanId)} className="text-[11px] font-bold">
                    {l.branch}
                  </div>
                  <div className="text-xs font-semibold">{l.leader}</div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'siqaya_chain': {
        const steps = [
          { no: '১', name: 'কুসাই ইবনে কিলাব', note: 'সিকায়া ও রিফাদা প্রতিষ্ঠা করেন' },
          { no: '২', name: 'আব্দুদ্দার → আবদে মানাফের ঘর', note: 'চুক্তি অনুযায়ী আবদে মানাফের বংশে আসে' },
          { no: '৩', name: 'হাশিম ইবনে আবদে মানাফ', note: 'সারীদ খাবার ও নিয়মিত আতিথেয়তা' },
          { no: '৪', name: 'মুত্তালিব → আব্দুল মুত্তালিব', note: 'যমযম কূপ পুনরুদ্ধার করে সিকায়া সংযুক্ত করেন' },
          { no: '৫', name: 'আবু তালিব', note: 'অভাবের কারণে ভাই আব্বাসের কাছ থেকে ঋণ নেন; শোধ করতে না পারায় পদ হস্তান্তর' },
          { no: '৬', name: 'আব্বাস (রা.) ও তাঁর বংশধর', note: 'মক্কা বিজয়ে নবী ﷺ বহাল রাখেন → আব্দুল্লাহ ইবনে আব্বাস → খলিফা আল-মানসুর পর্যন্ত' },
        ];
        return (
          <div className="space-y-2.5">
            <div className="text-xs font-bold pb-1 border-b border-stone-200/80 dark:border-white/10">
              সিকায়া ও রিফাদার হাতবদল : ৬টি ঐতিহাসিক ধাপ
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {steps.map((s) => (
                <div
                  key={s.no}
                  style={clanBoxStyle('hashim')}
                  className="rounded-lg border p-2.5 space-y-1"
                >
                  <div className="text-[10px] font-bold opacity-75">ধাপ {s.no}</div>
                  <div style={clanAccentTextStyle('hashim')} className="text-xs font-bold">
                    {s.name}
                  </div>
                  <div className="text-[11px] opacity-85">{s.note}</div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'hizaba_chain': {
        const steps = [
          '১. কুসাই ইবনে কিলাব',
          '২. আব্দুদ্দার ইবনে কুসাই',
          '৩. উসমান ইবনে আব্দুদ্দার',
          '৪. আব্দুল উযযা → আবু তালহা আব্দুল্লাহ',
          '৫. তালহা ইবনে আবি তালহা (উহুদের পতাকাবাহী)',
          '৬. উসমান ইবনে তালহা (রা.) — মক্কা বিজয়ে রাসূল ﷺ চাবি ফিরিয়ে দেন',
          '৭. চাচাতো ভাই শাইবা ইবনে উসমান ও বনু শাইবা (কিয়ামত পর্যন্ত বহাল)',
        ];
        return (
          <div className="space-y-2.5">
            <div className="text-xs font-bold pb-1 border-b border-stone-200/80 dark:border-white/10">
              হিজাবা (কা’বা শরীফের চাবি) বংশধারা : অবিচ্ছিন্ন ৭ ধাপ
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {steps.map((st, idx) => (
                <div
                  key={idx}
                  style={clanBoxStyle('abduddar')}
                  className="rounded-lg border px-3 py-2 text-xs font-semibold"
                >
                  {st}
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'boycott_box': {
        return (
          <div className="space-y-3">
            <div className="text-xs font-bold">
              শি’বে আবি তালিবের সামাজিক ও অর্থনৈতিক অবরোধ (৭ম–১০ম নবুওয়াতী বর্ষ : ৩ বছর)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div style={clanBoxStyle('hashim')} className="rounded-xl border p-3.5 space-y-2">
                <div style={clanAccentTextStyle('hashim')} className="text-xs font-bold">
                  অবরুদ্ধ (শি’বের ভেতরে)
                </div>
                <p className="text-xs leading-relaxed">
                  • <strong>বনু হাশিম</strong> (মুসলিম ও অমুসলিম আত্মীয়গণ, একমাত্র ব্যতিক্রম আবু লাহাব)
                </p>
                <p className="text-xs leading-relaxed">
                  • <strong>বনু মুত্তালিব</strong> (মুসলিম ও অমুসলিম সবাই; একসাথে অবরোধ বরণ)
                </p>
              </div>
              <div style={clanBoxStyle('makhzum')} className="rounded-xl border p-3.5 space-y-2">
                <div style={clanAccentTextStyle('makhzum')} className="text-xs font-bold">
                  বয়কটকারী (শি’বের বাইরে)
                </div>
                <p className="text-xs leading-relaxed">
                  • <strong>বনু আবদে শামস</strong>, <strong>বনু নাওফাল</strong>, <strong>বনু মাখযূম</strong>, <strong>বনু আব্দুদ্দার</strong> (চুক্তিপত্রের লেখক) এবং অন্যান্য কুরাইশ শাখা।
                </p>
                <p className="text-[11px] opacity-85 pt-1 border-t border-black/10 dark:border-white/10">
                  গোপনে খাদ্য পাঠানো ও পরে চুক্তি ভঙ্গের উদ্যোগে: হাকিম ইবনে হিজাম (আসাদ), হিশাম ইবনে আমর (আমির), যুহাইর (মাখযূম), মুতইম (নাওফাল), আবুল বাখতারী ও যামআ (আসাদ)।
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'fig_9_1': {
        const bars: Array<{ name: string; count: number; clanId: QurayshClanColorId; note?: string }> = [
          { name: 'মাখযূম', count: 18, clanId: 'makhzum', note: 'আবু জাহল ও শীর্ষ নেতৃবৃন্দসহ' },
          { name: 'আবদে শামস / উমাইয়া', count: 12, clanId: 'abde_shams', note: 'উতবা, শাইবা, ওয়ালীদ, হানযালা' },
          { name: 'আব্দুদ্দার', count: 4, clanId: 'abduddar' },
          { name: 'আসাদ', count: 3, clanId: 'asad', note: 'যামআ, নাওফাল, আবুল বাখতারী' },
          { name: 'জুমাহ', count: 3, clanId: 'jumah', note: 'উমাইয়া ইবনে খালাফ প্রমুখ' },
          { name: 'তাইম', count: 3, clanId: 'taym' },
          { name: 'সাহম', count: 2, clanId: 'sahm' },
          { name: 'আমির ইবনে লুআই', count: 2, clanId: 'amir' },
          { name: 'নাওফাল', count: 2, clanId: 'nawfal', note: 'তুআইমা, হারিস ইবনে আমির' },
          { name: 'হাশিম', count: 0, clanId: 'hashim', note: '০ নিহত (৩ বন্দি: আব্বাস, আকীল, নাওফাল)' },
          { name: 'মুত্তালিব', count: 0, clanId: 'muttalib' },
          { name: 'যুহরা', count: 0, clanId: 'zuhrah', note: 'যুদ্ধের আগে ফিরে যায়' },
          { name: 'আদী', count: 0, clanId: 'adi', note: 'যুদ্ধে বের হয়নি' },
        ];
        const maxCount = 18;
        return (
          <div className="space-y-2.5">
            <div className="text-xs font-bold pb-1 border-b border-stone-200/80 dark:border-white/10">
              বদরের যুদ্ধে কুরাইশের শাখাভিত্তিক নিহত (বালাযুরীর তালিকা অনুযায়ী)
            </div>
            <div className="space-y-1.5">
              {bars.map((b) => {
                const legend = QURAYSH_COLOR_LEGEND_MAP[b.clanId];
                const pct = b.count === 0 ? 0 : Math.max(6, Math.round((b.count / maxCount) * 100));
                return (
                  <div key={b.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <div className="col-span-5 sm:col-span-4 font-semibold truncate">{b.name}</div>
                    <div className="col-span-5 sm:col-span-6">
                      <div className="h-4 rounded-sm bg-black/5 dark:bg-white/5 overflow-hidden flex items-center">
                        {pct > 0 && (
                          <div
                            className="h-full rounded-sm transition-all"
                            style={{ width: `${pct}%`, backgroundColor: legend.accentHex }}
                          />
                        )}
                      </div>
                      {b.note && <div className="text-[10px] opacity-75 truncate">{b.note}</div>}
                    </div>
                    <div className="col-span-2 text-right font-bold tabular-nums">
                      {b.count === 0 ? '০' : b.count.toLocaleString('bn-BD')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <figure className={containerClass}>
      {renderDiagramBody()}
      {caption && (
        <figcaption
          className={`mt-3 pt-2.5 border-t text-xs leading-relaxed ${
            isDay ? 'border-stone-200 text-stone-600' : 'border-white/10 text-stone-400'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
