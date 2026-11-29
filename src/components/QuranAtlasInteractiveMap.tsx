import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Compass,
  ExternalLink,
  Globe,
  MapPin,
  Navigation,
  RotateCcw,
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
import { getAtlasUI } from '../utils/atlasTranslations';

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

const SchematicOverlay: React.FC<{
  diagramType: AtlasDiagramType;
  isDay: boolean;
  lang: ZikrLanguage;
}> = ({ diagramType, isDay, lang }) => {
  const isBn = lang === 'bn';
  const cardBg = isDay ? 'bg-[#FBF7EE]/95 border-amber-300/70 text-stone-800' : 'bg-[#081d26]/95 border-teal-800/70 text-slate-100';

  if (diagramType === 'khandaq_trench') {
    return (
      <div className={`mt-2.5 rounded-xl border p-3 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-bold">
          <span>{isBn ? 'খন্দক (পরিখা) কৌশলগত নকশা ও প্রকৌশল মাপ (পৃ. ২৮২)' : 'Trench Schematic & Engineering Specs (Atlas p. 282)'}</span>
          <span className="font-mono text-emerald-700 dark:text-emerald-300">5,544 m × 4.62 m × 3.34 m</span>
        </div>
        <svg viewBox="0 0 600 165" className="w-full h-36 rounded-lg border border-stone-300/60 dark:border-teal-900/60 bg-amber-50/40 dark:bg-[#05141a]">
          <rect x="20" y="38" width="115" height="96" rx="10" fill={isDay ? '#e7e5e4' : '#1e293b'} stroke={isDay ? '#78716c' : '#475569'} />
          <text x="77" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#44403c' : '#cbd5e1'}>Harrat Al-Wabarah</text>
          <text x="77" y="98" textAnchor="middle" fontSize="9" fill={isDay ? '#78716c' : '#94a3b8'}>(West Lava Field)</text>

          <rect x="465" y="38" width="115" height="96" rx="10" fill={isDay ? '#e7e5e4' : '#1e293b'} stroke={isDay ? '#78716c' : '#475569'} />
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
          <rect x="210" y="88" width="180" height="32" rx="8" fill={isDay ? '#dcfce7' : '#064e3b'} stroke="#059669" />
          <text x="300" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#065f46' : '#a7f3d0'}>
            {isBn ? 'সিলা পাহাড় ও ৩,০০০ মুসলিম প্রতিরক্ষা' : 'Mount Sila‘ & 3,000 Muslims (Madinah)'}
          </text>
        </svg>
      </div>
    );
  }

  if (diagramType === 'badr_tactical') {
    return (
      <div className={`mt-2.5 rounded-xl border p-3 ${cardBg}`}>
        <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-bold">
          <span>{isBn ? 'বদরের রণক্ষেত্রের কৌশলগত ব্যূহ (পৃ. ২৪৩)' : 'Battle of Badr Tactical Schematic (Atlas p. 243)'}</span>
          <span className="font-mono text-emerald-700 dark:text-emerald-300">313 vs 950–1,000</span>
        </div>
        <svg viewBox="0 0 600 155" className="w-full h-34 rounded-lg border border-stone-300/60 dark:border-teal-900/60 bg-amber-50/40 dark:bg-[#05141a]">
          <rect x="24" y="26" width="160" height="102" rx="10" fill={isDay ? '#ecfdf5' : '#064e3b'} stroke="#059669" />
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

          <rect x="416" y="26" width="160" height="102" rx="10" fill={isDay ? '#fef2f2' : '#450a0a'} stroke="#dc2626" />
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
      <div className={`mt-2.5 rounded-xl border p-3 ${cardBg}`}>
        <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-bold">
          <span>{isBn ? 'উহুদের রণক্ষেত্র: জাবালে রুমাত ও খালিদের পার্শ্ব আক্রমণ (পৃ. ২৫৩)' : 'Battle of Uhud Schematic: Archers’ Mount & Cavalry Turn (p. 253)'}</span>
          <span className="font-mono text-amber-600 dark:text-amber-300">700 vs 3,000</span>
        </div>
        <svg viewBox="0 0 600 155" className="w-full h-34 rounded-lg border border-stone-300/60 dark:border-teal-900/60 bg-amber-50/40 dark:bg-[#05141a]">
          <path d="M35 35 Q120 12 220 35 L235 60 L25 60 Z" fill={isDay ? '#d6d3d1' : '#334155'} />
          <text x="130" y="47" textAnchor="middle" fontSize="10" fontWeight="800" fill={isDay ? '#1c1917' : '#f8fafc'}>
            {isBn ? 'জাবালে উহুদ (পশ্চাদ্ভাগ সুরক্ষিত)' : 'Mount Uhud (Rear Shield)'}
          </text>

          <rect x="75" y="70" width="130" height="36" rx="8" fill={isDay ? '#dcfce7' : '#064e3b'} stroke="#059669" />
          <text x="140" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill={isDay ? '#065f46' : '#a7f3d0'}>
            {isBn ? '৭০০ মুসলিম সেনা' : '700 Muslim Army'}
          </text>

          <polygon points="315,125 365,65 415,125" fill={isDay ? '#fde68a' : '#78350f'} stroke="#d97706" />
          <text x="365" y="109" textAnchor="middle" fontSize="9" fontWeight="800" fill={isDay ? '#78350f' : '#fef3c7'}>
            {isBn ? '৫০ তীরন্দাজ' : 'Jabal Ar-Rumat'}
          </text>

          <rect x="435" y="65" width="140" height="44" rx="8" fill={isDay ? '#fee2e2' : '#450a0a'} stroke="#dc2626" />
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
      { title: isBn ? '১. আন-নাতাত (An-Natat)' : '1. An-Natat Sector', forts: ['Na‘im', 'As-Sa‘b ibn Mu‘adh', 'Qillah / Az-Zubair'], color: 'border-amber-400/60 bg-amber-500/10' },
      { title: isBn ? '২. আশ-শিক (Ash-Shiq)' : '2. Ash-Shiq Sector', forts: ['Ubai Fort', 'Al-Bary / Nizar Fort'], color: 'border-sky-400/60 bg-sky-500/10' },
      { title: isBn ? '৩. আল-কাতীবাহ (Al-Katibah)' : '3. Al-Katibah Sector', forts: ['Al-Qamus (Marhab — Ali RA)', 'Al-Watih', 'As-Sulalim'], color: 'border-emerald-400/60 bg-emerald-500/10' },
    ];
    return (
      <div className={`mt-2.5 rounded-xl border p-3 ${cardBg}`}>
        <div className="text-[11px] font-bold mb-2">
          {isBn ? 'খাইবারের ৩টি অঞ্চল ও ৮টি দুর্গের বিন্যাস (পৃ. ৩০৪-৩০৬)' : 'Khaibar 8 Fortresses Across 3 Defensive Zones (Atlas pp. 304–306)'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {zones.map((z) => (
            <div key={z.title} className={`rounded-lg border p-2.5 ${z.color}`}>
              <div className="text-[11px] font-extrabold mb-1.5">{z.title}</div>
              <ul className="space-y-1 text-[11px]">
                {z.forts.map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramType === 'solstice_east_west') {
    return (
      <div className={`mt-2.5 rounded-xl border p-3 ${cardBg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-bold">
          <span>{isBn ? 'সূর্যের ২৩.৫° উত্তর-দক্ষিণ অয়নান্ত ও উদয়-অস্ত ডায়াগ্রাম (পৃ. ৩৭৯)' : 'East & West Solar Solstice Diagram (±23.5° Tropics, p. 379)'}</span>
          <span className="font-mono text-amber-600 dark:text-amber-300">55:17 · 70:40 · 73:9</span>
        </div>
        <svg viewBox="0 0 600 165" className="w-full h-36 rounded-lg border border-stone-300/60 dark:border-teal-900/60 bg-amber-50/40 dark:bg-[#05141a]">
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

  const leafletContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const leafletLayersRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    setSelectedLocId(entry.locations[0]?.id || '');
    setZoomScale(1);
  }, [entry.id]);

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

    // Draw routes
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

    // Draw markers
    const boundsPoints: Array<[number, number]> = [];
    for (const loc of entry.locations) {
      boundsPoints.push([loc.lat, loc.lng]);
      const pinColor = PIN_COLOR_MAP[loc.kind] || '#059669';
      const label = selectedLanguage === 'bn' ? loc.nameBn : loc.nameEn;
      const icon = L.divIcon({
        className: 'atlas-custom-div-icon',
        html: `<div style="display:flex;align-items:center;gap:4px;transform:translate(-50%,-50%)">
          <div style="width:14px;height:14px;border-radius:9999px;background:${pinColor};border:2px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:8px;font-weight:800;">${loc.numberBadge || ''}</div>
          <span style="background:rgba(15,23,42,0.82);color:#fff;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:700;white-space:nowrap;">${label}</span>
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

  const seaColor = isDay ? '#dbeafe' : '#051f2b';
  const landColor = isDay ? '#f4ede0' : '#0d2631';
  const landStroke = isDay ? '#cbbca1' : '#1b4757';
  const gridStroke = isDay ? 'rgba(148,163,184,0.22)' : 'rgba(56,189,248,0.08)';
  const riverStroke = isDay ? '#38bdf8' : '#0ea5e9';
  const labelMuted = isDay ? '#78716c' : '#5e8896';

  return (
    <div
      className={`rounded-2xl border overflow-hidden ${
        isDay ? 'bg-[#FBF9F5] border-stone-200' : 'bg-[#071921] border-[#163a47]'
      }`}
    >
      {/* Map Mode & Controls Bar */}
      <div
        className={`px-3 py-2 border-b flex flex-wrap items-center justify-between gap-2 ${
          isDay ? 'bg-[#F3EEE4] border-stone-200' : 'bg-[#09202a] border-[#163a47]'
        }`}
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMapMode('svg')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer ${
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
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer ${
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
            {entry.routes?.map((route) => {
              const ptsStr = route.svgPoints.map(([sx, sy]) => `${sx},${sy}`).join(' ');
              return (
                <g key={route.id}>
                  <polyline
                    points={ptsStr}
                    fill="none"
                    stroke={route.color}
                    strokeWidth="2.6"
                    strokeDasharray={route.dashed ? '6 5' : undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.9"
                  />
                </g>
              );
            })}

            {/* Clickable Location Pins */}
            {entry.locations.map((loc) => {
              const isSelected = activeLocation?.id === loc.id;
              const fill = PIN_COLOR_MAP[loc.kind] || '#059669';
              const shortName =
                selectedLanguage === 'bn'
                  ? loc.nameBn.split('(')[0].trim()
                  : selectedLanguage === 'ar' && loc.nameAr
                  ? loc.nameAr
                  : loc.nameEn.split('(')[0].trim();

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
        className={`p-3 border-t space-y-2 ${
          isDay ? 'bg-white border-stone-200 text-stone-800' : 'bg-[#091f28] border-[#163a47] text-slate-100'
        }`}
      >
        {activeLocation && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold leading-snug">
                  {selectedLanguage === 'bn'
                    ? activeLocation.nameBn
                    : selectedLanguage === 'ar' && activeLocation.nameAr
                    ? activeLocation.nameAr
                    : activeLocation.nameEn}
                  {activeLocation.nameAr && selectedLanguage !== 'ar' && (
                    <span className="ml-2 font-arabic text-xs opacity-75">{activeLocation.nameAr}</span>
                  )}
                </div>
                <div className="text-[11px] font-mono opacity-65">
                  {activeLocation.lat.toFixed(2)}° N, {activeLocation.lng.toFixed(2)}° E
                  {activeLocation.noteBn || activeLocation.noteEn
                    ? ` · ${selectedLanguage === 'bn' ? activeLocation.noteBn || activeLocation.noteEn : activeLocation.noteEn || activeLocation.noteBn}`
                    : ''}
                </div>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${activeLocation.lat},${activeLocation.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition shrink-0 ${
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
              const label =
                selectedLanguage === 'bn'
                  ? loc.nameBn.split('(')[0].trim()
                  : selectedLanguage === 'ar' && loc.nameAr
                  ? loc.nameAr
                  : loc.nameEn.split('(')[0].trim();
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLocId(loc.id)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap cursor-pointer transition ${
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

        {/* Route Legend */}
        {entry.routes && entry.routes.length > 0 && (
          <div className="pt-1.5 border-t border-stone-200/70 dark:border-[#163a47] flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
            {entry.routes.map((r) => (
              <div key={r.id} className="flex items-center gap-1.5">
                <Navigation className="w-3 h-3 shrink-0" style={{ color: r.color }} />
                <span className="opacity-85 font-medium">
                  {selectedLanguage === 'bn' ? r.labelBn : r.labelEn}
                </span>
              </div>
            ))}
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
