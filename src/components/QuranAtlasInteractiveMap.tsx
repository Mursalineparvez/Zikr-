import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Compass,
  ExternalLink,
  Globe,
  MapPin,
  Navigation,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  AtlasCoordinate,
  AtlasDiagramType,
  AtlasEntry,
  AtlasRegionFocus,
} from '../data/atlasTypes';
import {
  getAtlasUI,
  getLocalizedLocationName,
  getLocalizedRouteLabel,
} from '../utils/atlasTranslations';

interface QuranAtlasInteractiveMapProps {
  entry: AtlasEntry;
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  compact?: boolean;
}

const REGION_VIEWBOX: Record<AtlasRegionFocus, { x: number; y: number; w: number; h: number }> = {
  all: { x: 40, y: 20, w: 920, h: 560 },
  middle_east: { x: 180, y: 65, w: 660, h: 460 },
  mesopotamia: { x: 450, y: 70, w: 380, h: 270 },
  levant: { x: 290, y: 85, w: 260, h: 210 },
  egypt_sinai: { x: 150, y: 165, w: 300, h: 230 },
  hijaz: { x: 350, y: 220, w: 310, h: 260 },
  makkah: { x: 470, y: 340, w: 120, h: 90 },
  madinah: { x: 460, y: 285, w: 120, h: 95 },
  yemen: { x: 460, y: 375, w: 360, h: 190 },
  eurasia: { x: 140, y: 10, w: 840, h: 420 },
};

function getViewBoxForEntry(entry: AtlasEntry): { x: number; y: number; w: number; h: number } {
  if (entry.locations.length > 1) {
    let minX = 1000;
    let maxX = 0;
    let minY = 600;
    let maxY = 0;
    for (const loc of entry.locations) {
      if (loc.svgX < minX) minX = loc.svgX;
      if (loc.svgX > maxX) maxX = loc.svgX;
      if (loc.svgY < minY) minY = loc.svgY;
      if (loc.svgY > maxY) maxY = loc.svgY;
    }
    const padX = Math.max(95, (maxX - minX) * 0.35);
    const padY = Math.max(65, (maxY - minY) * 0.35);
    const w = Math.min(960, Math.max(240, maxX - minX + padX * 2));
    const h = Math.min(580, Math.max(155, maxY - minY + padY * 2));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    return {
      x: Math.max(0, Math.min(1000 - w, cx - w / 2)),
      y: Math.max(0, Math.min(600 - h, cy - h / 2)),
      w,
      h,
    };
  }
  return REGION_VIEWBOX[entry.regionFocus] || REGION_VIEWBOX.middle_east;
}

const PIN_COLOR_MAP: Record<AtlasCoordinate['kind'], string> = {
  holy_city: '#059669',
  prophet_site: '#0284c7',
  battle: '#dc2626',
  ancient_nation: '#d97706',
  idol: '#9333ea',
  landmark: '#0f766e',
  port: '#2563eb',
  fortress: '#b45309',
};

function interpolatePolyline(
  points: Array<[number, number]>,
  progress: number
): [number, number] | null {
  if (!points || points.length === 0) return null;
  if (points.length === 1) return points[0];

  const clamped = Math.max(0, Math.min(1, progress));
  const segLengths: number[] = [];
  let totalLength = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1][0] - points[i][0];
    const dy = points[i + 1][1] - points[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    totalLength += len;
  }

  if (totalLength === 0) return points[0];

  const targetDist = clamped * totalLength;
  let accum = 0;
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (accum + segLen >= targetDist || i === segLengths.length - 1) {
      const ratio = segLen > 0 ? (targetDist - accum) / segLen : 0;
      return [
        points[i][0] + (points[i + 1][0] - points[i][0]) * ratio,
        points[i][1] + (points[i + 1][1] - points[i][1]) * ratio,
      ];
    }
    accum += segLen;
  }
  return points[points.length - 1];
}

const SchematicOverlay: React.FC<{
  diagramType: AtlasDiagramType;
  isDay: boolean;
  lang: ZikrLanguage;
}> = ({ diagramType, isDay, lang }) => {
  const isBn = lang === 'bn';
  const ui = getAtlasUI(lang);
  const containerStyle = isDay
    ? 'bg-[#FBF9F5] border-stone-200 text-stone-800'
    : 'bg-[#081d26] border-teal-900/60 text-slate-100';
  const svgCanvasBg = isDay ? '#F7F4EE' : '#05141a';
  const svgBorder = isDay ? 'border-stone-200' : 'border-teal-900/50';

  if (diagramType === 'tigris_euphrates') {
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn
              ? 'দজলা ও ফোরাত অববাহিকা: সুমের, আক্কাদ, ব্যাবিলন ও নিনেভা (পৃ. ১৬–২০)'
              : 'Tigris & Euphrates Basin: Sumer, Akkad, Babylon & Nineveh (pp. 16–20)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-teal-300/80">
            {ui.diagramSubtitle} · 3500–539 BC
          </span>
        </div>
        <svg viewBox="0 0 600 165" className={`w-full h-36 rounded-lg border ${svgBorder}`} style={{ backgroundColor: svgCanvasBg }}>
          <path d="M90 25 Q220 45 310 78 Q420 112 520 128" fill="none" stroke="#0284c7" strokeWidth="3.2" />
          <path d="M165 18 Q265 42 355 72 Q445 102 520 128" fill="none" stroke="#0d9488" strokeWidth="3.2" />
          <path d="M520 128 L575 142" fill="none" stroke="#0284c7" strokeWidth="4.5" />
          <ellipse cx="578" cy="144" rx="22" ry="14" fill={isDay ? '#dbeafe' : '#0c4a6e'} stroke="#0284c7" />
          {[
            { x: 185, y: 24, name: isBn ? 'নিনেভা' : 'Nineveh', sub: 'Assyria' },
            { x: 255, y: 54, name: isBn ? 'ব্যাবিলন' : 'Babylon', sub: '2:102' },
            { x: 350, y: 88, name: isBn ? 'আক্কাদ / সুমের' : 'Akkad / Sumer', sub: '3500 BC' },
            { x: 455, y: 118, name: isBn ? 'উর (কালদিয়া)' : 'Ur (Chaldea)', sub: 'Ibrahim AS' },
          ].map((pt) => (
            <g key={pt.name}>
              <circle cx={pt.x} cy={pt.y} r="4.5" fill="#d97706" stroke="#ffffff" strokeWidth="1.5" />
              <text x={pt.x} y={pt.y - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isDay ? '#1c1917' : '#f8fafc'}>
                {pt.name}
              </text>
              <text x={pt.x} y={pt.y + 14} textAnchor="middle" fontSize="8" fill={isDay ? '#78716c' : '#94a3b8'}>
                {pt.sub}
              </text>
            </g>
          ))}
          <text x="530" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0284c7">
            {isBn ? 'শাত্তুল আরব / উপসাগর' : 'Shatt al-Arab'}
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'hijrah_dual') {
    const stations = isBn
      ? ['মক্কা', 'গারে সাওর', 'উসফান', 'কুদাইদ', 'আল-খাররার', 'জুহফাহ', 'আল-আবওয়া', 'কুবা ও মদীনা']
      : ['Makkah', 'Cave of Thawr', '‘Usfan', 'Qudaid', 'Al-Kharrar', 'Al-Juhfah', 'Al-Abwa’', 'Quba’ & Madinah'];
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'হিজরতের উপকূলীয় গোপন পথ ও মক্কী কাফেলার পথ (পৃ. ২২৬–২৩২)' : 'Dual Hijrah Trajectory: Coastal Secret Route vs Caravan Road (pp. 226–232)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
            ~380–450 km · 1–12 Rabi‘ al-Awwal 1 H
          </span>
        </div>
        <svg viewBox="0 0 600 130" className={`w-full h-32 rounded-lg border ${svgBorder}`} style={{ backgroundColor: svgCanvasBg }}>
          <path d="M35 88 Q290 112 565 55" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M35 88 Q180 34 335 42 Q455 48 565 55" fill="none" stroke="#059669" strokeWidth="3" />
          {stations.map((st, idx) => {
            const x = 35 + idx * (530 / (stations.length - 1));
            const y = idx === 0 ? 88 : idx === stations.length - 1 ? 55 : 44 + Math.sin(idx * 0.9) * 14;
            return (
              <g key={st}>
                <circle cx={x} cy={y} r="4" fill="#059669" stroke="#fff" strokeWidth="1.2" />
                <text x={x} y={idx % 2 === 0 ? y - 10 : y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fill={isDay ? '#1c1917' : '#e2e8f0'}>
                  {st}
                </text>
              </g>
            );
          })}
          <text x="300" y="114" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#b45309">
            {isBn ? 'কুরাইশ অনুসন্ধান / সাধারণ বাণিজ্য সড়ক (আবু সুফিয়ানের পথ)' : 'Standard Makkan Caravan Route (Pursuit Track)'}
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'khandaq_trench') {
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'খন্দক (পরিখা) কৌশলগত নকশা ও প্রকৌশল মাপ (পৃ. ২৮২)' : 'Trench Schematic & Engineering Specs (Atlas p. 282)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
            5,544 m × 4.62 m × 3.34 m
          </span>
        </div>
        <svg viewBox="0 0 600 165" className={`w-full h-36 rounded-lg border ${svgBorder}`} style={{ backgroundColor: svgCanvasBg }}>
          <rect x="20" y="38" width="115" height="96" rx="6" fill={isDay ? '#e7e5e4' : '#1e293b'} stroke={isDay ? '#78716c' : '#475569'} />
          <text x="77" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#44403c' : '#cbd5e1'}>Harrat Al-Wabarah</text>
          <text x="77" y="98" textAnchor="middle" fontSize="9" fill={isDay ? '#78716c' : '#94a3b8'}>(West Lava Field)</text>

          <rect x="465" y="38" width="115" height="96" rx="6" fill={isDay ? '#e7e5e4' : '#1e293b'} stroke={isDay ? '#78716c' : '#475569'} />
          <text x="522" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#44403c' : '#cbd5e1'}>Harrat Waqim</text>
          <text x="522" y="98" textAnchor="middle" fontSize="9" fill={isDay ? '#78716c' : '#94a3b8'}>(East Lava Field)</text>

          <path d="M135 55 Q300 30 465 55" fill="none" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
          <path d="M135 55 Q300 30 465 55" fill="none" stroke="#bae6fd" strokeWidth="3" strokeDasharray="6 4" />
          <text x="300" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">
            {isBn ? 'উত্তরে ১০,০০০ জোট বাহিনী (আহযাব)' : '10,000 Confederates Camp (North)'}
          </text>
          <text x="300" y="72" textAnchor="middle" fontSize="10" fontWeight="800" fill={isDay ? '#0369a1' : '#38bdf8'}>
            {isBn ? 'খন্দক: দৈর্ঘ্য ৫,৫৪৪ মি. · প্রস্থ ৪.৬২ মি. · গভীরতা ৩.৩৪ মি.' : 'TRENCH: 5,544 m Length · 4.62 m Width · 3.34 m Depth'}
          </text>
          <rect x="210" y="88" width="180" height="32" rx="6" fill={isDay ? '#dcfce7' : '#064e3b'} stroke="#059669" />
          <text x="300" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#065f46' : '#a7f3d0'}>
            {isBn ? 'সিলা পাহাড় ও ৩,০০০ মুসলিম প্রতিরক্ষা' : 'Mount Sila‘ & 3,000 Muslims (Madinah)'}
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'badr_tactical') {
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'বদরের রণক্ষেত্রের কৌশলগত ব্যূহ (পৃ. ২৪৩)' : 'Battle of Badr Tactical Schematic (Atlas p. 243)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
            313 vs 950–1,000 · 17 Ramadan 2 H
          </span>
        </div>
        <svg viewBox="0 0 600 155" className={`w-full h-34 rounded-lg border ${svgBorder}`} style={{ backgroundColor: svgCanvasBg }}>
          <rect x="24" y="26" width="160" height="102" rx="6" fill={isDay ? '#ecfdf5' : '#064e3b'} stroke="#059669" />
          <text x="104" y="55" textAnchor="middle" fontSize="10" fontWeight="800" fill={isDay ? '#065f46' : '#a7f3d0'}>
            {isBn ? 'নিকট প্রান্ত (৩১৩ মুসলিম)' : "Al-'Udwah Ad-Dunya (313)"}
          </text>
          <text x="104" y="75" textAnchor="middle" fontSize="9" fill={isDay ? '#047857' : '#6ee7b7'}>
            {isBn ? 'মসজিদুল আরীশ ও কূপ নিয়ন্ত্রণ' : 'Masjid Al-‘Arish & Wells'}
          </text>
          <text x="104" y="96" textAnchor="middle" fontSize="9" fill={isDay ? '#047857' : '#6ee7b7'}>
            {isBn ? 'হামজা · আলী · উবাইদাহ (রা.)' : "Hamzah · 'Ali · 'Ubaidah"}
          </text>

          <line x1="215" y1="77" x2="385" y2="77" stroke="#d97706" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="300" cy="77" r="24" fill={isDay ? '#fef3c7' : '#78350f'} stroke="#d97706" />
          <text x="300" y="74" textAnchor="middle" fontSize="9" fontWeight="800" fill={isDay ? '#92400e' : '#fde68a'}>
            {isBn ? 'দ্বন্দ্বযুদ্ধ' : 'Duels'}
          </text>
          <text x="300" y="88" textAnchor="middle" fontSize="8" fill={isDay ? '#92400e' : '#fcd34d'}>3 vs 3</text>

          <rect x="416" y="26" width="160" height="102" rx="6" fill={isDay ? '#fef2f2' : '#450a0a'} stroke="#dc2626" />
          <text x="496" y="55" textAnchor="middle" fontSize="10" fontWeight="800" fill={isDay ? '#991b1b' : '#fecaca'}>
            {isBn ? 'দূর প্রান্ত (৯৫০+ কুরাইশ)' : "Al-'Udwah Al-Quswa (950+)"}
          </text>
          <text x="496" y="75" textAnchor="middle" fontSize="9" fill={isDay ? '#b91c1c' : '#fca5a5'}>
            {isBn ? 'আল-ওয়ালিদ · শাইবাহ · উতবাহ' : "Al-Walid · Shaibah · 'Utbah"}
          </text>
          <text x="496" y="96" textAnchor="middle" fontSize="9" fill={isDay ? '#b91c1c' : '#fca5a5'}>
            {isBn ? '৭০ নিহত, ৭০ বন্দি' : '70 Slain · 70 Captured'}
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'uhud_tactical') {
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'উহুদের রণক্ষেত্র: জাবালে রুমাত ও খালিদের পার্শ্ব আক্রমণ (পৃ. ২৫৩)' : 'Battle of Uhud Schematic: Archers’ Mount & Cavalry Turn (p. 253)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-amber-700 dark:text-amber-300">
            700 vs 3,000 · Shawwal 3 H
          </span>
        </div>
        <svg viewBox="0 0 600 155" className={`w-full h-34 rounded-lg border ${svgBorder}`} style={{ backgroundColor: svgCanvasBg }}>
          <path d="M35 35 Q120 12 220 35 L235 60 L25 60 Z" fill={isDay ? '#d6d3d1' : '#334155'} />
          <text x="130" y="47" textAnchor="middle" fontSize="10" fontWeight="800" fill={isDay ? '#1c1917' : '#f8fafc'}>
            {isBn ? 'জাবালে উহুদ (পশ্চাদ্ভাগ সুরক্ষিত)' : 'Mount Uhud (Rear Shield)'}
          </text>

          <rect x="75" y="70" width="130" height="36" rx="6" fill={isDay ? '#dcfce7' : '#064e3b'} stroke="#059669" />
          <text x="140" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#065f46' : '#a7f3d0'}>
            {isBn ? '৭০০ মুসলিম সেনা' : '700 Muslim Army'}
          </text>

          <polygon points="315,125 365,65 415,125" fill={isDay ? '#fde68a' : '#78350f'} stroke="#d97706" />
          <text x="365" y="109" textAnchor="middle" fontSize="9" fontWeight="800" fill={isDay ? '#78350f' : '#fef3c7'}>
            {isBn ? '৫০ তীরন্দাজ' : 'Jabal Ar-Rumat'}
          </text>

          <rect x="435" y="65" width="140" height="44" rx="6" fill={isDay ? '#fee2e2' : '#450a0a'} stroke="#dc2626" />
          <text x="505" y="88" textAnchor="middle" fontSize="10" fontWeight="800" fill={isDay ? '#991b1b' : '#fecaca'}>
            {isBn ? '৩,০০০ মুশরিক' : '3,000 Makkans'}
          </text>

          <path d="M490 112 Q420 146 310 132 Q210 125 180 105" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="300" y="146" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#dc2626">
            {isBn ? 'খালিদ বিন ওয়ালিদের পেছন দিক থেকে অশ্বারোহী মোড়' : "Khalid's Flank Sweep Behind Archers' Hill"}
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'khaibar_forts') {
    const zones = [
      { title: isBn ? '১. আন-নাতাত (An-Natat)' : '1. An-Natat Sector', forts: ['01. Na‘im Fortress', '02. As-Sa‘b ibn Mu‘adh', '03. Qillah / Az-Zubair'] },
      { title: isBn ? '২. আশ-শিক (Ash-Shiq)' : '2. Ash-Shiq Sector', forts: ['04. Ubai Fort', '05. Al-Bary / Nizar Fort'] },
      { title: isBn ? '৩. আল-কাতীবাহ (Al-Katibah)' : '3. Al-Katibah Sector', forts: ['06. Al-Qamus (Marhab — Ali RA)', '07. Al-Watih', '08. As-Sulalim'] },
    ];
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'খাইবারের ৩টি অঞ্চল ও ৮টি দুর্গের বিন্যাস (পৃ. ৩০৪–৩০৬)' : 'Khaibar 8 Fortresses Across 3 Defensive Zones (Atlas pp. 304–306)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums opacity-70">Muharram 7 H</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-teal-900/50 border border-stone-200 dark:border-teal-900/50 rounded-lg">
          {zones.map((z) => (
            <div key={z.title} className="p-3">
              <div className="text-xs font-bold mb-1.5 text-emerald-800 dark:text-emerald-300">{z.title}</div>
              <ol className="space-y-1 text-xs tabular-nums">
                {z.forts.map((f) => (
                  <li key={f} className="opacity-90">{f}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'makkah_conquest') {
    const columns = isBn
      ? [
          { num: '০১', dir: 'উত্তর দিক (কাদা গিরিপথ)', cmd: 'যুবাইর ইবনুল আওয়াম (রা.)' },
          { num: '০২', dir: 'উত্তর-পশ্চিম (আযাখির)', cmd: 'রাসূলুল্লাহ ﷺ ও আবু উবাইদাহ (রা.)' },
          { num: '০৩', dir: 'নিম্ন মক্কা (কুদাই)', cmd: 'খালিদ বিন ওয়ালিদ (রা.)' },
          { num: '০৪', dir: 'পশ্চিম দিক', cmd: 'সা‘দ বিন উবাদাহ / কায়েস (রা.)' },
        ]
      : [
          { num: '01', dir: 'North Entry (Kada’ Pass)', cmd: 'Az-Zubair ibn Al-‘Awwam' },
          { num: '02', dir: 'Northwest (Adhakhir)', cmd: 'The Prophet ﷺ & Abu ‘Ubaidah' },
          { num: '03', dir: 'Lower Makkah (Kudai)', cmd: 'Khalid ibn Al-Walid' },
          { num: '04', dir: 'Western Wing', cmd: 'Sa‘d ibn ‘Ubadah / Qais' },
        ];
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'মক্কা বিজয়ের ৪টি সেনা দলের প্রবেশপথ — মাররুয যাহরান থেকে কাবা (পৃ. ৩১৭–৩২২)' : 'Four Converging Columns Entering Makkah — Marr Az-Zahran to Ka‘bah (pp. 317–322)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
            10,000 Companions · 20 Ramadan 8 H
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-teal-900/50 border border-stone-200 dark:border-teal-900/50 rounded-lg">
          {columns.map((col) => (
            <div key={col.num} className="p-2.5 text-xs flex items-start gap-2.5 border-b last:border-b-0 sm:border-b-0 border-stone-200 dark:border-teal-900/50">
              <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-300">{col.num}</span>
              <div>
                <div className="font-bold">{col.dir}</div>
                <div className="opacity-75 text-[11px]">{col.cmd}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'makkah_landmarks') {
    const landmarks = isBn
      ? [
          '১. কাবা শরীফ ও মসজিদুল হারাম (কেন্দ্র)',
          '২. সাফা ও মারওয়া (সায়ী)',
          '৩. মিনা (৬ কিমি পূর্ব)',
          '৪. মুযদালিফাহ (৯ কিমি)',
          '৫. আরাফাত ও জাবালে রহমত (২০ কিমি)',
          '৬. জাবালে নূর / গারে হিরা (উত্তর-পূর্ব)',
          '৭. জাবালে সাওর (দক্ষিণ)',
          '৮. তানঈম (উত্তর-পশ্চিম) ও জিরানাহ (উত্তর-পূর্ব)',
        ]
      : [
          '01. Sacred Ka‘bah & Al-Haram Center',
          '02. As-Safa & Al-Marwah Gallery',
          '03. Mina Valley (6 km East)',
          '04. Al-Muzdalifah (9 km)',
          '05. Plain of ‘Arafat & Jabal Ar-Rahmah (20 km)',
          '06. Jabal An-Nur / Cave of Hira (NE)',
          '07. Jabal Thawr (South)',
          '08. At-Tan‘im (NW) & Al-Ji‘ranah (NE)',
        ];
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'মক্কা মুকাররমার ঐতিহাসিক ভূপ্রকৃতি — মানচিত্র ১ ও ২ (পৃ. ২০৩–২১০)' : 'Makkah Sacred Basin Topography — Maps 1 & 2 (Atlas pp. 203–210)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums opacity-70">Umm Al-Qura</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs tabular-nums">
          {landmarks.map((lm) => (
            <div key={lm} className="py-1 border-b border-stone-200/70 dark:border-teal-900/40">
              {lm}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'idols_14') {
    const regions = [
      {
        zone: isBn ? 'কাবা ও মক্কা অঞ্চল' : 'Ka‘bah & Makkah Vicinity',
        items: ['01. Hubal (Ka‘bah)', '02. Isaf (Safa)', '03. Na’ilah (Marwah)', '04. Manaf'],
      },
      {
        zone: isBn ? 'হিজাজ ও তায়েফ অঞ্চল' : 'Hijaz & At-Ta’if Triangle',
        items: ['05. Al-Lat (Ta’if)', '06. Al-‘Uzza (Nakhlah)', '07. Manat (Qudaid)', '08. Suwa‘ (Yanbu‘/Ruhat)', '09. Sa‘d (Jeddah Coast)'],
      },
      {
        zone: isBn ? 'উত্তর, নজদ ও ইয়েমেন' : 'North Arabia, Najd & Yemen',
        items: ['10. Wadd (Dumat Al-Jandal)', '11. Fals (Tayyi / Ha’il)', '12. Ruda (Tamim / Najd)', '13. Dhul-Khalasah (Tabalah)', '14. Yaghuth · Ya‘uq · Nasr (Yemen)'],
      },
    ];
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'জাহিলি যুগের ১৪টি প্রধান মূর্তি ও উপাস্য কেন্দ্র (পৃ. ১৮৭–২০২)' : 'Geographic Matrix of 14 Pre-Islamic Idols Across Arabia (pp. 187–202)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums opacity-70">71:23 · 53:19–20</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-teal-900/50 border border-stone-200 dark:border-teal-900/50 rounded-lg">
          {regions.map((reg) => (
            <div key={reg.zone} className="p-2.5">
              <div className="text-xs font-bold mb-1.5 text-amber-800 dark:text-amber-300">{reg.zone}</div>
              <div className="space-y-1 text-[11px] tabular-nums">
                {reg.items.map((it) => (
                  <div key={it}>{it}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'hajj_4_routes') {
    const routes = [
      { id: '01', name: isBn ? 'শামী ও মদিনা পথ (উত্তর)' : 'Ash-Shami Route (North)', desc: 'Damascus → Ma‘an → Tabuk → Al-‘Ula → Madinah → Dhul-Hulaifah → Makkah' },
      { id: '02', name: isBn ? 'ইরাকী পথ / দারবে জুবাইদাহ (উত্তর-পূর্ব)' : 'Iraqi Route / Darb Zubaidah (NE)', desc: 'Kufah → Fayd → Madinah / Dhat ‘Irq → Makkah' },
      { id: '03', name: isBn ? 'মিসরীয় স্থল ও সমুদ্র পথ (পশ্চিম)' : 'Egyptian Land & Red Sea Route (W)', desc: 'Cairo → Aqabah → Yanbu‘ / Jar / Jeddah → Makkah' },
      { id: '04', name: isBn ? 'ইয়েমেনী উচ্চভূমি ও তিহামা পথ (দক্ষিণ)' : 'Yemeni Highland & Tihamah Route (S)', desc: 'Sana‘a → Sa‘dah → Najran / Coast → Yalamlam → Makkah' },
    ];
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'মক্কায় মিলিত ৪টি ঐতিহাসিক হজ মহাসড়ক (পৃ. ৩৩৬–৩৪৮)' : 'Four Historic Hajj Corridors Converging on Makkah (pp. 336–348)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums opacity-70">9:3 · 22:27</span>
        </div>
        <div className="divide-y divide-stone-200 dark:divide-teal-900/50 border border-stone-200 dark:border-teal-900/50 rounded-lg">
          {routes.map((rt) => (
            <div key={rt.id} className="p-2.5 text-xs flex items-start gap-2.5">
              <span className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-300">{rt.id}</span>
              <div>
                <div className="font-bold">{rt.name}</div>
                <div className="opacity-80 text-[11px] font-mono">{rt.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'riddah_11') {
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'যুল-কিসসা থেকে প্রেরিত ১১টি রিদ্দা যুদ্ধের সেনাবাহিনী (১১–১২ হি., পৃ. ৩৪৯–৩৫৩)' : 'Eleven Riddah Armies Dispatched From Dhul-Qissah (11–12 H, pp. 349–353)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums opacity-70">11 Banners · Abu Bakr RA</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1 text-[11px] tabular-nums">
          {[
            '01. Khalid ibn Al-Walid → Buzakhah & Yamamah',
            '02. ‘Ikrimah ibn Abi Jahl → Yamamah & Oman',
            '03. Shurahbil ibn Hasanah → Yamamah & Quda‘ah',
            '04. Al-Muhajir ibn Abi Umayyah → Yemen (Al-Aswad)',
            '05. ‘Amr ibn Al-‘As → Quda‘ah (Wadi Al-Qura)',
            '06. Khalid ibn Sa‘id → Syrian Borders',
            '07. ‘Alqamah ibn Mujazziz → Hawazin & Kinanah',
            '08. Suwaid ibn Muqarrin → Tihamah of Yemen',
            '09. Al-‘Ala ibn Al-Hadrami → Al-Bahrain (Al-Khatt)',
            '10. Hudhaifah ibn Mihsan → Daba (Oman)',
            '11. ‘Arfajah ibn Harthamah → Al-Mahrah',
          ].map((item) => (
            <div key={item} className="py-1 border-b border-stone-200/70 dark:border-teal-900/40">
              {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'solstice_east_west') {
    return (
      <div className={`mt-3 rounded-xl border p-3.5 ${containerStyle}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
          <span className="text-xs font-bold font-serif">
            {isBn ? 'সূর্যের ২৩.৫° উত্তর-দক্ষিণ অয়নান্ত ও উদয়-অস্ত ডায়াগ্রাম (পৃ. ৩৭৯)' : 'East & West Solar Solstice Diagram (±23.5° Tropics, p. 379)'}
          </span>
          <span className="text-[11px] font-mono tabular-nums text-amber-700 dark:text-amber-300">55:17 · 70:40 · 73:9</span>
        </div>
        <svg viewBox="0 0 600 165" className={`w-full h-36 rounded-lg border ${svgBorder}`} style={{ backgroundColor: svgCanvasBg }}>
          <line x1="60" y1="82" x2="540" y2="82" stroke={isDay ? '#64748b' : '#475569'} strokeDasharray="4 4" />
          <line x1="300" y1="15" x2="300" y2="150" stroke={isDay ? '#64748b' : '#475569'} strokeDasharray="4 4" />
          <circle cx="300" cy="82" r="46" fill={isDay ? '#dbeafe' : '#0c4a6e'} stroke="#0284c7" strokeWidth="2" />
          <line x1="254" y1="62" x2="346" y2="62" stroke="#f59e0b" strokeWidth="2" />
          <line x1="254" y1="102" x2="346" y2="102" stroke="#0d9488" strokeWidth="2" />
          <circle cx="485" cy="40" r="14" fill="#f59e0b" />
          <circle cx="485" cy="124" r="14" fill="#ea580c" />
          <circle cx="115" cy="40" r="11" fill="#fcd34d" opacity="0.85" />
          <circle cx="115" cy="124" r="11" fill="#fb923c" opacity="0.85" />
          <text x="485" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#d97706">
            {isBn ? 'উত্তর অয়নান্ত (+২৩.৫° কর্কট)' : 'Summer East (+23.5° N)'}
          </text>
          <text x="485" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ea580c">
            {isBn ? 'দক্ষিণ অয়নান্ত (-২৩.৫° মকর)' : 'Winter East (-23.5° S)'}
          </text>
          <text x="115" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284c7">
            {isBn ? 'পশ্চিম অস্ত বিন্দু' : 'Two Wests (55:17)'}
          </text>
          <text x="300" y="86" textAnchor="middle" fontSize="9" fontWeight="800" fill={isDay ? '#0f172a' : '#f8fafc'}>
            0° Equator
          </text>
        </svg>
      </div>
    );
  }

  return null;
};

export const QuranAtlasInteractiveMap: React.FC<QuranAtlasInteractiveMapProps> = ({
  entry,
  themeMode,
  selectedLanguage,
  compact = false,
}) => {
  const isDay = themeMode === 'day';
  const ui = getAtlasUI(selectedLanguage);
  const [mapMode, setMapMode] = useState<'svg' | 'leaflet'>('svg');
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [selectedLocId, setSelectedLocId] = useState<string>(entry.locations[0]?.id || '');

  // Route playback state
  const [activeRouteIdx, setActiveRouteIdx] = useState<number>(0);
  const [isPlayingRoute, setIsPlayingRoute] = useState<boolean>(false);
  const [routeProgress, setRouteProgress] = useState<number>(0);

  const leafletContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const leafletLayersRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    setSelectedLocId(entry.locations[0]?.id || '');
    setZoomScale(1);
    setActiveRouteIdx(0);
    setIsPlayingRoute(false);
    setRouteProgress(0);
  }, [entry.id]);

  const activeRoute = entry.routes?.[activeRouteIdx];

  // Animate route playback when active (respects prefers-reduced-motion)
  useEffect(() => {
    if (!isPlayingRoute || !activeRoute || activeRoute.svgPoints.length < 2) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const steps = Math.max(1, activeRoute.svgPoints.length - 1);
      const timer = window.setInterval(() => {
        setRouteProgress((prev) => {
          const next = prev + 1 / steps;
          if (next >= 1) {
            setIsPlayingRoute(false);
            return 1;
          }
          return next;
        });
      }, 900);
      return () => window.clearInterval(timer);
    }

    const timer = window.setInterval(() => {
      setRouteProgress((prev) => {
        const next = prev + 0.02;
        if (next >= 1) {
          setIsPlayingRoute(false);
          return 1;
        }
        return next;
      });
    }, 60);

    return () => window.clearInterval(timer);
  }, [isPlayingRoute, activeRoute]);

  const animatedMarkerPos = useMemo(() => {
    if (!activeRoute || (routeProgress === 0 && !isPlayingRoute)) return null;
    return interpolatePolyline(activeRoute.svgPoints, routeProgress);
  }, [activeRoute, routeProgress, isPlayingRoute]);

  const activeLocation: AtlasCoordinate | undefined =
    entry.locations.find((l) => l.id === selectedLocId) || entry.locations[0];

  const baseBox = useMemo(() => getViewBoxForEntry(entry), [entry]);

  const viewBoxString = useMemo(() => {
    const w = baseBox.w / zoomScale;
    const h = baseBox.h / zoomScale;
    const cx = baseBox.x + baseBox.w / 2;
    const cy = baseBox.y + baseBox.h / 2;
    const x = Math.max(0, Math.min(1000 - w, cx - w / 2));
    const y = Math.max(0, Math.min(600 - h, cy - h / 2));
    return `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
  }, [baseBox, zoomScale]);

  // Mount & update Leaflet map when switched to 'leaflet' mode
  useEffect(() => {
    if (mapMode !== 'leaflet' || !leafletContainerRef.current) return;

    if (!leafletMapRef.current) {
      const first = entry.locations[0] || { lat: 24.47, lng: 39.61 };
      const map = L.map(leafletContainerRef.current, {
        center: [first.lat, first.lng],
        zoom: 5,
        zoomControl: true,
        attributionControl: false,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
      }).addTo(map);

      const group = L.layerGroup().addTo(map);
      leafletMapRef.current = map;
      leafletLayersRef.current = group;
    }

    const map = leafletMapRef.current;
    const group = leafletLayersRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (entry.routes) {
      for (const route of entry.routes) {
        L.polyline(route.geoPoints, {
          color: route.color,
          weight: 3,
          dashArray: route.dashed ? '6 6' : undefined,
          opacity: 0.9,
        }).addTo(group);
      }
    }

    const boundsPoints: Array<[number, number]> = [];
    for (const loc of entry.locations) {
      boundsPoints.push([loc.lat, loc.lng]);
      const pinColor = PIN_COLOR_MAP[loc.kind] || '#059669';
      const label = getLocalizedLocationName(loc, selectedLanguage, true);
      const icon = L.divIcon({
        className: 'atlas-custom-div-icon',
        html: `<div style="display:flex;align-items:center;gap:4px;transform:translate(-50%,-50%)">
          <div style="width:14px;height:14px;border-radius:9999px;background:${pinColor};border:2px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:8px;font-weight:800;">${loc.numberBadge || ''}</div>
          <span style="background:rgba(15,23,42,0.85);color:#fff;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:700;white-space:nowrap;">${label}</span>
        </div>`,
        iconSize: [0, 0],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(group);
      marker.on('click', () => setSelectedLocId(loc.id));
    }

    if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 7);
    } else if (boundsPoints.length > 1) {
      map.fitBounds(L.latLngBounds(boundsPoints), { padding: [36, 36], maxZoom: 9 });
    }
  }, [mapMode, entry, selectedLanguage]);

  // Cleanup Leaflet map on unmount or switch back to SVG
  useEffect(() => {
    if (mapMode === 'svg' && leafletMapRef.current) {
      leafletMapRef.current.remove();
      leafletMapRef.current = null;
      leafletLayersRef.current = null;
    }
    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        leafletLayersRef.current = null;
      }
    };
  }, [mapMode]);

  const seaColor = isDay ? '#e3eef7' : '#051f2b';
  const landColor = isDay ? '#f4ede0' : '#0d2631';
  const landStroke = isDay ? '#cbbca1' : '#1b4757';
  const gridStroke = isDay ? 'rgba(148,163,184,0.22)' : 'rgba(56,189,248,0.08)';
  const riverStroke = isDay ? '#38bdf8' : '#0ea5e9';
  const labelMuted = isDay ? '#78716c' : '#5e8896';

  const handleStepRoute = () => {
    if (!activeRoute || activeRoute.svgPoints.length < 2) return;
    setMapMode('svg');
    setIsPlayingRoute(false);
    const stepSize = 1 / Math.max(1, activeRoute.svgPoints.length - 1);
    setRouteProgress((prev) => (prev + stepSize >= 0.99 ? 1 : prev + stepSize));
  };

  return (
    <div
      className={`rounded-xl border overflow-hidden ${
        isDay ? 'bg-[#FBF9F5] border-stone-200' : 'bg-[#071921] border-[#163a47]'
      }`}
    >
      {/* Map Mode & Controls Bar */}
      <div
        className={`px-3 py-2 border-b flex flex-wrap items-center justify-between gap-2 ${
          isDay ? 'bg-[#F3EEE4] border-stone-200' : 'bg-[#09202a] border-[#163a47]'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMapMode('svg')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
              mapMode === 'svg'
                ? 'bg-[#006747] text-white'
                : isDay
                ? 'text-stone-700 hover:bg-stone-200/70'
                : 'text-slate-300 hover:bg-[#11313f]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{ui.svgMapMode}</span>
          </button>
          <button
            type="button"
            onClick={() => setMapMode('leaflet')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 ${
              mapMode === 'leaflet'
                ? 'bg-[#006747] text-white'
                : isDay
                ? 'text-stone-700 hover:bg-stone-200/70'
                : 'text-slate-300 hover:bg-[#11313f]'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{ui.geoMapMode}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {mapMode === 'svg' && entry.routes && entry.routes.length > 0 && (
            <div className="flex items-center gap-1 pr-2 mr-1 border-r border-stone-300 dark:border-teal-800">
              <button
                type="button"
                onClick={() => {
                  if (routeProgress >= 1) setRouteProgress(0);
                  setIsPlayingRoute((p) => !p);
                }}
                className="px-2.5 py-1 rounded-lg bg-[#006747] text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 hover:bg-[#00553a] transition"
              >
                {isPlayingRoute ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isPlayingRoute ? ui.pauseRoute : ui.playRoute}</span>
              </button>
              <button
                type="button"
                onClick={handleStepRoute}
                title={ui.stepRoute}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    : 'bg-[#0c2632] border-[#1d4a5a] text-slate-200 hover:bg-[#133848]'
                }`}
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlayingRoute(false);
                  setRouteProgress(0);
                }}
                title={ui.resetRoute}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    : 'bg-[#0c2632] border-[#1d4a5a] text-slate-200 hover:bg-[#133848]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {mapMode === 'svg' && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.min(3.5, z * 1.35))}
                title={ui.zoomIn}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    : 'bg-[#0c2632] border-[#1d4a5a] text-slate-200 hover:bg-[#133848]'
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.max(0.75, z / 1.35))}
                title={ui.zoomOut}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    : 'bg-[#0c2632] border-[#1d4a5a] text-slate-200 hover:bg-[#133848]'
                }`}
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(1)}
                title={ui.resetView}
                className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                  isDay
                    ? 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                    : 'bg-[#0c2632] border-[#1d4a5a] text-slate-200 hover:bg-[#133848]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Map Stage */}
      {mapMode === 'svg' ? (
        <div className="relative w-full">
          <svg
            viewBox={viewBoxString}
            className={`w-full ${compact ? 'h-56 sm:h-64' : 'h-64 sm:h-80 md:h-96'} select-none`}
            style={{ backgroundColor: seaColor }}
          >
            {/* Latitude / Longitude Cartographic Grid */}
            {[100, 200, 300, 400, 500, 600, 700, 800, 900].map((gx) => (
              <line key={`gx-${gx}`} x1={gx} y1="0" x2={gx} y2="600" stroke={gridStroke} strokeWidth="0.8" />
            ))}
            {[100, 200, 300, 400, 500].map((gy) => (
              <line key={`gy-${gy}`} x1="0" y1={gy} x2="1000" y2={gy} stroke={gridStroke} strokeWidth="0.8" />
            ))}

            {/* North Africa / Egypt / Sudan */}
            <path
              d="M 0,145 L 180,170 L 295,215 L 330,228 L 350,248 L 390,340 L 445,425 L 478,495 L 555,540 L 580,600 L 0,600 Z"
              fill={landColor}
              stroke={landStroke}
              strokeWidth="1.4"
            />
            {/* Sinai Triangle */}
            <path
              d="M 332,226 L 372,222 L 392,250 L 358,284 Z"
              fill={landColor}
              stroke={landStroke}
              strokeWidth="1.3"
            />
            {/* Eurasia / Anatolia / Levant / Mesopotamia / Arabian Peninsula / Persia */}
            <path
              d="M 110,0 L 990,0 L 995,435 L 910,360 L 820,305 L 775,275 L 735,245 L 758,265 L 800,320 L 895,380 L 905,430 L 815,475 L 690,518 L 620,538 L 568,510 L 535,455 L 485,375 L 415,295 L 395,250 L 372,222 L 385,175 L 370,120 L 210,115 L 185,78 L 285,60 L 310,38 L 110,38 Z"
              fill={landColor}
              stroke={landStroke}
              strokeWidth="1.4"
            />
            {/* Mediterranean & Black Sea & Caspian Sea subtle water pockets */}
            <ellipse cx="425" cy="48" rx="135" ry="34" fill={seaColor} stroke={landStroke} strokeWidth="1.2" />
            <ellipse cx="795" cy="68" rx="46" ry="72" fill={seaColor} stroke={landStroke} strokeWidth="1.2" />

            {/* Historic Rivers: Nile, Euphrates, Tigris, Jordan */}
            <path
              d="M 293,560 Q 302,420 296,300 L 293,240 L 280,218 M 293,240 L 312,218"
              fill="none"
              stroke={riverStroke}
              strokeWidth="2.2"
              opacity="0.7"
            />
            <path
              d="M 480,105 Q 525,150 585,180 Q 645,205 692,232 L 738,248"
              fill="none"
              stroke={riverStroke}
              strokeWidth="2"
              opacity="0.7"
            />
            <path
              d="M 555,100 Q 605,135 645,178 Q 685,208 725,244"
              fill="none"
              stroke={riverStroke}
              strokeWidth="2"
              opacity="0.7"
            />
            <line x1="406" y1="196" x2="405" y2="225" stroke={riverStroke} strokeWidth="1.8" opacity="0.75" />

            {/* Regional Geographical Reference Labels */}
            <text x="235" y="175" fontSize="9.5" fontWeight="600" fill={labelMuted} letterSpacing="2">MEDITERRANEAN SEA</text>
            <text x="415" y="378" fontSize="9.5" fontWeight="600" fill={labelMuted} transform="rotate(55 415 378)" letterSpacing="2">RED SEA</text>
            <text x="795" y="315" fontSize="8.5" fontWeight="600" fill={labelMuted} letterSpacing="1.5">ARABIAN GULF</text>
            <text x="615" y="388" fontSize="10" fontWeight="700" fill={labelMuted} letterSpacing="3" opacity="0.65">ARABIAN PENINSULA</text>

            {/* Migration / Campaign Routes */}
            {entry.routes?.map((route, idx) => {
              const ptsStr = route.svgPoints.map(([sx, sy]) => `${sx},${sy}`).join(' ');
              const isFocus = idx === activeRouteIdx;
              return (
                <g key={route.id}>
                  <polyline
                    points={ptsStr}
                    fill="none"
                    stroke={route.color}
                    strokeWidth={isFocus ? 3.2 : 2}
                    strokeDasharray={route.dashed ? '6 5' : undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={isFocus ? 0.95 : 0.45}
                  />
                </g>
              );
            })}

            {/* Animated Route Waypoint Traveler */}
            {animatedMarkerPos && activeRoute && (
              <g>
                <circle
                  cx={animatedMarkerPos[0]}
                  cy={animatedMarkerPos[1]}
                  r={11 / Math.sqrt(zoomScale)}
                  fill={activeRoute.color}
                  opacity="0.25"
                />
                <circle
                  cx={animatedMarkerPos[0]}
                  cy={animatedMarkerPos[1]}
                  r={5.5 / Math.sqrt(zoomScale)}
                  fill={activeRoute.color}
                  stroke="#ffffff"
                  strokeWidth={2 / Math.sqrt(zoomScale)}
                />
              </g>
            )}

            {/* Clickable Location Pins */}
            {entry.locations.map((loc) => {
              const isSelected = activeLocation?.id === loc.id;
              const fill = PIN_COLOR_MAP[loc.kind] || '#059669';
              const shortName = getLocalizedLocationName(loc, selectedLanguage, true);

              return (
                <g
                  key={loc.id}
                  onClick={() => setSelectedLocId(loc.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={loc.svgX}
                      cy={loc.svgY}
                      r={13 / Math.sqrt(zoomScale)}
                      fill={fill}
                      opacity="0.22"
                    />
                  )}
                  <circle
                    cx={loc.svgX}
                    cy={loc.svgY}
                    r={(isSelected ? 7.5 : 5.5) / Math.sqrt(zoomScale)}
                    fill={fill}
                    stroke="#ffffff"
                    strokeWidth={1.8 / Math.sqrt(zoomScale)}
                  />
                  {loc.numberBadge && (
                    <text
                      x={loc.svgX}
                      y={loc.svgY + 2.5 / Math.sqrt(zoomScale)}
                      textAnchor="middle"
                      fontSize={7.5 / Math.sqrt(zoomScale)}
                      fontWeight="900"
                      fill="#ffffff"
                    >
                      {loc.numberBadge}
                    </text>
                  )}
                  <text
                    x={loc.svgX}
                    y={loc.svgY - 9 / Math.sqrt(zoomScale)}
                    textAnchor="middle"
                    fontSize={9.5 / Math.sqrt(zoomScale)}
                    fontWeight={isSelected ? '800' : '700'}
                    fill={isDay ? '#1c1917' : '#f8fafc'}
                    stroke={isDay ? '#FBF7EE' : '#05161e'}
                    strokeWidth={2.5 / Math.sqrt(zoomScale)}
                    paintOrder="stroke"
                  >
                    {shortName}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div
          ref={leafletContainerRef}
          className={`w-full ${compact ? 'h-56 sm:h-64' : 'h-64 sm:h-80 md:h-96'} z-0`}
        />
      )}

      {/* Selected Pin Info Strip + Routes Legend */}
      <div
        className={`p-3.5 border-t space-y-2.5 ${
          isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#091f28] border-[#163a47] text-slate-100'
        }`}
      >
        {activeLocation && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold leading-snug">
                  {getLocalizedLocationName(activeLocation, selectedLanguage, false)}
                  {activeLocation.nameAr && selectedLanguage !== 'ar' && (
                    <span className="ml-2 font-arabic text-xs opacity-75">{activeLocation.nameAr}</span>
                  )}
                </div>
                <div className="text-[11px] font-mono tabular-nums text-stone-500 dark:text-slate-400">
                  {activeLocation.lat.toFixed(2)}° N, {activeLocation.lng.toFixed(2)}° E
                  {activeLocation.noteBn || activeLocation.noteEn
                    ? ` · ${
                        selectedLanguage === 'bn'
                          ? activeLocation.noteBn || activeLocation.noteEn
                          : activeLocation.noteEn || activeLocation.noteBn
                      }`
                    : ''}
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${activeLocation.lat},${activeLocation.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition shrink-0 whitespace-nowrap ${
                isDay
                  ? 'bg-stone-50 border-stone-300 text-stone-700 hover:bg-stone-100'
                  : 'bg-[#0d2a35] border-[#1d4b5c] text-emerald-300 hover:bg-[#133847]'
              }`}
            >
              <span>{ui.openGoogleMaps}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        {/* Quick Location Switcher Buttons */}
        {entry.locations.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            {entry.locations.map((loc) => {
              const active = activeLocation?.id === loc.id;
              const label = getLocalizedLocationName(loc, selectedLanguage, true);
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLocId(loc.id)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition ${
                    active
                      ? 'bg-[#006747] text-white border-[#006747]'
                      : isDay
                      ? 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                      : 'bg-[#0c2530] border-[#193f4e] text-slate-300 hover:bg-[#113240]'
                  }`}
                >
                  {loc.numberBadge ? `${loc.numberBadge}. ` : ''}{label}
                </button>
              );
            })}
          </div>
        )}

        {/* Interactive Route Legend & Selection */}
        {entry.routes && entry.routes.length > 0 && (
          <div className="pt-2 border-t border-stone-200/70 dark:border-[#163a47] flex flex-wrap items-center gap-2 text-[11px]">
            {entry.routes.map((r, rIdx) => {
              const isSelected = rIdx === activeRouteIdx;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setActiveRouteIdx(rIdx);
                    setRouteProgress(0);
                    setIsPlayingRoute(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md transition cursor-pointer whitespace-nowrap shrink-0 border ${
                    isSelected
                      ? isDay
                        ? 'bg-stone-100 border-stone-300 font-bold'
                        : 'bg-[#10303d] border-teal-700 font-bold'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <Navigation className="w-3 h-3 shrink-0" style={{ color: r.color }} />
                  <span>{getLocalizedRouteLabel(r, selectedLanguage)}</span>
                </button>
              );
            })}
            {activeRoute && routeProgress > 0 && (
              <span className="ml-auto font-mono tabular-nums text-[11px] opacity-75">
                {Math.round(routeProgress * 100)}%
              </span>
            )}
          </div>
        )}

        {/* Special Tactical / Engineering / Solstice Overlay Diagram */}
        {entry.diagramType && (
          <SchematicOverlay
            diagramType={entry.diagramType}
            isDay={isDay}
            lang={selectedLanguage}
          />
        )}
      </div>
    </div>
  );
};
