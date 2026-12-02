import React, { useState, useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { copyToClipboard } from '../utils/clipboard';
import {
  ISLAMIC_HISTORY_EVENTS,
  ISLAMIC_HISTORY_ERAS,
  ISLAMIC_HISTORY_ROUTES,
  CATEGORY_INFO,
  HistoryEvent,
  HistoryEra,
} from '../data/islamicHistoryData';
import { ThemeMode, ZikrLanguage } from '../types';
import { soundHaptics, playArabicVoice } from '../utils/audioHaptics';
import { getEventReligiousDetails, getRichEventChronicle } from '../utils/historyEventDetails';
import { AnimatedHistoryBanner } from './AnimatedHistoryBanner';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  Volume2,
  Square,
  BookOpen,
  FileText,
  Star,
  ShieldCheck,
  Award,
  Copy,
  Check,
  Quote,
  Bookmark,
  Scroll,
  Lightbulb,
  ChevronUp,
  ChevronDown,
  X,
  Layers,
  Compass,
  Users,
  History,
} from 'lucide-react';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import { HighlightMarkerButton } from './HighlightMarkerButton';

interface HistoryTimelineViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
}

// Convert English numbers to Bengali digits
function toBengaliDigits(num: number | string): string {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num
    .toString()
    .split('')
    .map((char) => (char >= '0' && char <= '9' ? bnDigits[parseInt(char, 10)] : char))
    .join('');
}

function formatDigits(num: number | string, lang: ZikrLanguage): string {
  return lang === 'bn' ? toBengaliDigits(num) : String(num);
}

function formatYearSuffix(year: number | string, lang: ZikrLanguage): string {
  return lang === 'bn' ? `${toBengaliDigits(year)} খ্রি.` : `${year} CE`;
}

// Type-safe language selector helper
function getLangText(field: { en: string; bn: string } | undefined, lang: ZikrLanguage): string {
  if (!field) return '';
  return lang === 'bn' ? field.bn : field.en;
}

// Format honorific suffixes like {SAW}, {RA}, etc. dynamically based on active language
function formatHonorifics(text: string | undefined, lang: ZikrLanguage): string {
  if (!text) return '';
  const isBn = lang === 'bn';
  const replacements: Record<string, string> = isBn ? {
    '\\{SAW\\}': 'সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম',
    '\\{RA\\}': 'রাদিয়াল্লাহু আনহু',
    '\\{RAHA\\}': 'রাদিয়াল্লাহু আনহা',
    '\\{RAHUM\\}': 'রাদিয়াল্লাহু আনহুম',
    '\\{AHS\\}': 'আলাইহিস সালাম',
    '\\{RH\\}': 'রহমতুল্লাহি আলাইহি',
    '\\{RHM\\}': 'রহমতুল্লাহি আলাইহিম',
    '\\{AS\\}': 'আলাইহিস সালাম',
  } : {
    '\\{SAW\\}': '(Sallallahu Alaihi Wa Sallam)',
    '\\{RA\\}': '(Radi Allahu Anhu)',
    '\\{RAHA\\}': '(Radi Allahu Anha)',
    '\\{RAHUM\\}': '(Radi Allahu Anhum)',
    '\\{AHS\\}': '(Alayhis Salam)',
    '\\{RH\\}': '(Rahmatullahi Alayhi)',
    '\\{RHM\\}': '(Rahmatullahi Alayhim)',
    '\\{AS\\}': '(Alayhis Salam)',
  };

  let formatted = text;
  Object.entries(replacements).forEach(([key, val]) => {
    formatted = formatted.replace(new RegExp(key, 'g'), val);
  });
  return formatted;
}

// Helper: Calculate Hijri year representation dynamically
function getEraYearText(evt: HistoryEvent, lang: ZikrLanguage): string {
  const isBn = lang === 'bn';
  if (evt.ah !== undefined) {
    return isBn ? `${toBengaliDigits(evt.ah)} হি.` : `${evt.ah} AH`;
  }
  if (evt.y < 622) {
    const diff = 622 - evt.y;
    return isBn 
      ? `হিজরতের ${toBengaliDigits(diff)} বছর আগে` 
      : `${diff} years before Hijrah`;
  } else {
    const diff = evt.y - 622 + 1;
    return isBn ? `${toBengaliDigits(diff)} হি.` : `${diff} AH`;
  }
}

// Helper to render honorific expressions in golden/amber text (as shown in Pic 2)
function renderHonorificText(text: string | undefined, isDay: boolean): React.ReactNode {
  if (!text) return '';
  const regex = /(সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম|আলাইহিস সালাম|আলাইহাস সালাম|রাদিয়াল্লাহু আনহু|রাদিয়াল্লাহু আনহা|রাদিয়াল্লাহু আনহুম|রহমতুল্লাহি আলাইহি|রহমতুল্লাহি আলাইহিম|\(Sallallahu Alaihi Wa Sallam\)|\(Alayhis Salam\)|\(Radi Allahu Anhu\)|\(Radi Allahu Anha\)|\(Rahmatullahi Alayhi\))/g;
  const parts = text.split(regex);
  return parts.map((part, index) => {
    if (regex.test(part)) {
      return (
        <span
          key={index}
          className={`font-bold ${isDay ? 'text-amber-800' : 'text-amber-400'}`}
        >
          {part}
        </span>
      );
    }
    return part;
  });
}

interface EraTheme {
  color: string;
  bgActive: string;
  borderActive: string;
  glow: string;
  dotColor: string;
}

const ERA_THEMES: Record<string, EraTheme> = {
  makkah: {
    color: '#f59e0b',
    bgActive: 'bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500',
    borderActive: 'border-amber-400',
    glow: 'rgba(245, 158, 11, 0.45)',
    dotColor: '#f59e0b',
  },
  madinah: {
    color: '#10b981',
    bgActive: 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-400',
    borderActive: 'border-emerald-400',
    glow: 'rgba(16, 185, 129, 0.45)',
    dotColor: '#10b981',
  },
  rashidun: {
    color: '#06b6d4',
    bgActive: 'bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500',
    borderActive: 'border-cyan-400',
    glow: 'rgba(6, 182, 212, 0.45)',
    dotColor: '#06b6d4',
  },
  umayyad: {
    color: '#6366f1',
    bgActive: 'bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500',
    borderActive: 'border-indigo-400',
    glow: 'rgba(99, 102, 241, 0.45)',
    dotColor: '#6366f1',
  },
  abbasid: {
    color: '#8b5cf6',
    bgActive: 'bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500',
    borderActive: 'border-purple-400',
    glow: 'rgba(139, 92, 246, 0.45)',
    dotColor: '#8b5cf6',
  },
  sultanates: {
    color: '#f97316',
    bgActive: 'bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-500',
    borderActive: 'border-orange-400',
    glow: 'rgba(249, 115, 22, 0.45)',
    dotColor: '#f97316',
  },
  empires: {
    color: '#f43f5e',
    bgActive: 'bg-gradient-to-r from-rose-600 via-red-500 to-pink-500',
    borderActive: 'border-rose-400',
    glow: 'rgba(244, 63, 94, 0.45)',
    dotColor: '#f43f5e',
  },
  modern: {
    color: '#14b8a6',
    bgActive: 'bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500',
    borderActive: 'border-teal-400',
    glow: 'rgba(20, 184, 166, 0.45)',
    dotColor: '#14b8a6',
  },
};

export const HistoryTimelineView: React.FC<HistoryTimelineViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
}) => {
  const isDay = themeMode === 'day';
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<number>(1); // 0.5x, 1x, 2x
  const [mapViewMode, setMapViewMode] = useState<'compare' | 'then' | 'now'>('compare'); // Dual Split Comparison vs Single Modes
  const [showRoutes, setShowRoutes] = useState<boolean>(true);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'story' | 'reference'>('story');
  const [activeRefSection, setActiveRefSection] = useState<'all' | 'quran' | 'hadith' | 'books' | 'lessons'>('all');
  const [isPlayingAyatAudio, setIsPlayingAyatAudio] = useState<boolean>(false);
  const [copiedTextId, setCopiedTextId] = useState<string | null>(null);

  const handleCopyText = (text: string, id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    void copyToClipboard(text);
    setCopiedTextId(id);
    setTimeout(() => setCopiedTextId(null), 2000);
    if (soundEnabled) soundHaptics.playTap();
  };
  const [nowMapStyle, setNowMapStyle] = useState<'satellite' | 'street' | 'dark'>('satellite');
  const [showBanner, setShowBanner] = useState<boolean>(false);
  const [showEraPicker, setShowEraPicker] = useState<boolean>(false);
  const [mobileLayoutMode, setMobileLayoutMode] = useState<'both' | 'map' | 'story'>('both');
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('share');
  const openShareModal = (content: ShareableContent, focus: 'share' | 'download') => {
    setShareModalContent(content);
    setShareModalFocus(focus);
  };

  // Dedicated Content Scroll & Stepper State (Matches Pic 2)
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollUp, setCanScrollUp] = useState<boolean>(false);
  const [canScrollDown, setCanScrollDown] = useState<boolean>(true);
  const [scrollThumbTopPct, setScrollThumbTopPct] = useState<number>(0);
  const [scrollThumbHeightPct, setScrollThumbHeightPct] = useState<number>(30);

  const updateScrollState = () => {
    if (!contentScrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = contentScrollRef.current;
    const maxScroll = scrollHeight - clientHeight;
    const thumbH = Math.max(15, Math.min(80, (clientHeight / (scrollHeight || 1)) * 100));
    setScrollThumbHeightPct(thumbH);
    if (maxScroll > 0) {
      const topPct = (scrollTop / maxScroll) * (100 - thumbH);
      setScrollThumbTopPct(topPct);
      setCanScrollUp(scrollTop > 5);
      setCanScrollDown(scrollTop < maxScroll - 5);
    } else {
      setScrollThumbTopPct(0);
      setCanScrollUp(false);
      setCanScrollDown(false);
    }
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!contentScrollRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = (e.clientY - rect.top) / rect.height;
    const { scrollHeight, clientHeight } = contentScrollRef.current;
    contentScrollRef.current.scrollTo({
      top: clickRatio * (scrollHeight - clientHeight),
      behavior: 'smooth',
    });
  };

  const scrollUp = () => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollBy({ top: -160, behavior: 'smooth' });
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  const scrollDown = () => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollBy({ top: 160, behavior: 'smooth' });
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  // Leaflet Refs
  const thenMapContainerRef = useRef<HTMLDivElement | null>(null);
  const nowMapContainerRef = useRef<HTMLDivElement | null>(null);
  const thenMapRef = useRef<L.Map | null>(null);
  const nowMapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const polylinesRef = useRef<L.Polyline[]>([]);

  const activeEvent = ISLAMIC_HISTORY_EVENTS[currentIndex];

  // Dynamic active era lookup based on current event's year
  const activeEra = useMemo(() => {
    return (
      ISLAMIC_HISTORY_ERAS.find((era) => activeEvent.y >= era.from && activeEvent.y <= era.to) ||
      ISLAMIC_HISTORY_ERAS[0]
    );
  }, [activeEvent]);

  const filteredEvents = useMemo(() => {
    if (selectedCategoryFilter === 'all') return ISLAMIC_HISTORY_EVENTS;
    return ISLAMIC_HISTORY_EVENTS.filter((e) => e.cat === selectedCategoryFilter);
  }, [selectedCategoryFilter]);

  // Premium control helpers for navigation under active filter context
  const hasPrev = useMemo(() => {
    if (selectedCategoryFilter === 'all') return currentIndex > 0;
    const currentFilteredIdx = filteredEvents.findIndex(
      (e) => e.y === activeEvent.y && e.lat === activeEvent.lat && e.lon === activeEvent.lon
    );
    return currentFilteredIdx > 0;
  }, [selectedCategoryFilter, filteredEvents, activeEvent, currentIndex]);

  const hasNext = useMemo(() => {
    if (selectedCategoryFilter === 'all') return currentIndex < ISLAMIC_HISTORY_EVENTS.length - 1;
    const currentFilteredIdx = filteredEvents.findIndex(
      (e) => e.y === activeEvent.y && e.lat === activeEvent.lat && e.lon === activeEvent.lon
    );
    return currentFilteredIdx !== -1 && currentFilteredIdx < filteredEvents.length - 1;
  }, [selectedCategoryFilter, filteredEvents, activeEvent, currentIndex]);

  // 1. Initialize Leaflet Linked Maps (Both Then & Now Maps with identical digital styles!)
  useEffect(() => {
    if (thenMapRef.current) {
      thenMapRef.current.remove();
      thenMapRef.current = null;
    }
    if (nowMapRef.current) {
      nowMapRef.current.remove();
      nowMapRef.current = null;
    }

    // Modern digital map tile selection based on nowMapStyle state
    let selectedTileUrl = 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    let selectedAttribution = 'Tiles &copy; Esri &mdash; Source: Esri';

    if (nowMapStyle === 'street') {
      selectedTileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
      selectedAttribution = '&copy; OpenStreetMap &copy; CARTO';
    } else if (nowMapStyle === 'dark') {
      selectedTileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
      selectedAttribution = '&copy; OpenStreetMap &copy; CARTO';
    }

    const thenTileUrl = selectedTileUrl;
    const thenAttribution = selectedAttribution;
    const nowTileUrl = selectedTileUrl;
    const nowAttribution = selectedAttribution;

    // Overlay containing clean borders and country names, especially for satellite hybrid maps
    const borderOverlayUrl = 'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}';
    const isSatellite = nowMapStyle !== 'street' && nowMapStyle !== 'dark';

    // Initialize "Then" Map Container
    if (thenMapContainerRef.current && (mapViewMode === 'compare' || mapViewMode === 'then')) {
      const thenMap = L.map(thenMapContainerRef.current, {
        center: [activeEvent.lat, activeEvent.lon],
        zoom: 5,
        minZoom: 3,
        maxZoom: 10,
        zoomControl: false,
        attributionControl: false,
      });
      L.tileLayer(thenTileUrl, { attribution: thenAttribution }).addTo(thenMap);
      if (isSatellite) {
        L.tileLayer(borderOverlayUrl, { attribution: 'Reference &copy; Esri' }).addTo(thenMap);
      }
      thenMapRef.current = thenMap;
    }

    // Initialize "Now" Map Container
    if (nowMapContainerRef.current && (mapViewMode === 'compare' || mapViewMode === 'now')) {
      const nowMap = L.map(nowMapContainerRef.current, {
        center: [activeEvent.lat, activeEvent.lon],
        zoom: 5,
        minZoom: 3,
        maxZoom: 10,
        zoomControl: false,
        attributionControl: false,
      });
      L.tileLayer(nowTileUrl, { attribution: nowAttribution }).addTo(nowMap);
      if (isSatellite) {
        L.tileLayer(borderOverlayUrl, { attribution: 'Reference &copy; Esri' }).addTo(nowMap);
      }
      nowMapRef.current = nowMap;
    }

    // Bi-directional map center and zoom sync link
    const isSyncingRef = { current: false };

    if (thenMapRef.current && nowMapRef.current) {
      const tm = thenMapRef.current;
      const nm = nowMapRef.current;

      tm.on('move', () => {
        if (isSyncingRef.current) return;
        isSyncingRef.current = true;
        nm.setView(tm.getCenter(), tm.getZoom(), { animate: false });
        isSyncingRef.current = false;
      });

      nm.on('move', () => {
        if (isSyncingRef.current) return;
        isSyncingRef.current = true;
        tm.setView(nm.getCenter(), nm.getZoom(), { animate: false });
        isSyncingRef.current = false;
      });
    }

    // Trigger invalidateSize to prevent rendering issues in dynamic CSS grid sizing
    setTimeout(() => {
      thenMapRef.current?.invalidateSize();
      nowMapRef.current?.invalidateSize();
    }, 250);

    return () => {
      if (thenMapRef.current) {
        thenMapRef.current.remove();
        thenMapRef.current = null;
      }
      if (nowMapRef.current) {
        nowMapRef.current.remove();
        nowMapRef.current = null;
      }
    };
  }, [isDay, mapViewMode, nowMapStyle]);

  // 2. Add Pins & Custom HTML Markers on both Maps
  useEffect(() => {
    // Clean previous markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const addMarkersToMap = (map: L.Map, isThenMap: boolean) => {
      filteredEvents.forEach((evt) => {
        const isCurrent = evt.y === activeEvent.y && evt.lat === activeEvent.lat && evt.lon === activeEvent.lon;
        const color = isThenMap ? '#d97706' : '#10b981'; // Sepia Gold for Then, Bright Emerald for Now!

        const markerHtml = `
          <div class="relative flex items-center justify-center transition-transform duration-300 hover:scale-125">
            ${isCurrent ? `
              <span class="absolute inline-flex h-9 w-9 rounded-full opacity-60 animate-ping" style="background-color: ${color}"></span>
              <span class="absolute inline-flex h-12 w-12 rounded-full opacity-25 animate-pulse" style="background-color: ${color}"></span>
            ` : ''}
            <span class="relative inline-flex rounded-full border-2 border-white dark:border-[#0a242a] shadow-lg transition-all duration-300"
                  style="background-color: ${color}; width: ${isCurrent ? '18px' : '11px'}; height: ${isCurrent ? '18px' : '11px'}">
            </span>
          </div>
        `;

        const customIcon = L.divIcon({
          html: markerHtml,
          className: 'custom-leaflet-marker',
          iconSize: isCurrent ? [32, 32] : [20, 20],
          iconAnchor: isCurrent ? [16, 16] : [10, 10],
        });

        // "Then" map gets Historical names, "Now" map gets Present names!
        const label = isThenMap ? getLangText(evt.p, selectedLanguage) : getLangText(evt.n, selectedLanguage);
        const title = formatHonorifics(getLangText(evt.t, selectedLanguage), selectedLanguage);

        const marker = L.marker([evt.lat, evt.lon], { icon: customIcon })
          .addTo(map)
          .on('click', () => {
            const idx = ISLAMIC_HISTORY_EVENTS.findIndex((x) => x.y === evt.y && x.lat === evt.lat && x.lon === evt.lon);
            if (idx !== -1) {
              setCurrentIndex(idx);
              if (soundEnabled) soundHaptics.playTap();
            }
          });

        marker.bindTooltip(`
          <div class="text-center select-none pointer-events-none" style="
            font-family: inherit;
            color: ${isCurrent ? (isThenMap ? '#fbbf24' : '#34d399') : '#ffffff'};
            font-size: ${isCurrent ? '13px' : '11px'};
            line-height: 1.25;
            letter-spacing: 0.015em;
          ">
            <span class="block font-black tracking-wide" style="
              text-shadow: -1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000, 0 2px 4px rgba(0,0,0,0.95);
            ">
              ${isCurrent ? title : label}
            </span>
            ${isCurrent ? `
              <span class="block font-bold text-[10px] mt-0.5" style="
                color: ${isThenMap ? '#fcd34d' : '#6ee7b7'};
                text-shadow: -1.2px -1.2px 0 #000, 1.2px -1.2px 0 #000, -1.2px 1.2px 0 #000, 1.2px 1.2px 0 #000, 0 1px 3px rgba(0,0,0,0.9);
              ">
                ${label} • ${formatYearSuffix(evt.y, selectedLanguage)}
              </span>
            ` : ''}
          </div>
        `, {
          direction: 'top',
          offset: [0, -12],
          opacity: 1,
          permanent: isCurrent,
          className: 'leaflet-tooltip-custom-nobg',
        });

        markersRef.current.push(marker);
      });
    };

    if (thenMapRef.current) {
      addMarkersToMap(thenMapRef.current, true);
    }
    if (nowMapRef.current) {
      addMarkersToMap(nowMapRef.current, false);
    }
  }, [filteredEvents, activeEvent, selectedLanguage, mapViewMode, nowMapStyle]);

  // 3. Smooth Synced FlyTo Navigation on selection change
  useEffect(() => {
    const targetLatLng: L.LatLngExpression = [activeEvent.lat, activeEvent.lon];
    if (thenMapRef.current) {
      thenMapRef.current.flyTo(targetLatLng, 6, {
        animate: true,
        duration: 1.4,
        easeLinearity: 0.25,
      });
    }
    if (nowMapRef.current) {
      nowMapRef.current.flyTo(targetLatLng, 6, {
        animate: true,
        duration: 1.4,
        easeLinearity: 0.25,
      });
    }
  }, [currentIndex, activeEvent, mapViewMode]);

  // 4. Draw Travel Route / Path Line on both Maps
  useEffect(() => {
    polylinesRef.current.forEach((line) => line.remove());
    polylinesRef.current = [];

    if (showRoutes && activeEvent.route && ISLAMIC_HISTORY_ROUTES[activeEvent.route]) {
      const rawPoints = ISLAMIC_HISTORY_ROUTES[activeEvent.route];
      const latlngs = rawPoints.map((pt) => [pt[1], pt[0]]);

      const drawRouteOnMap = (map: L.Map, color: string) => {
        const polyline = L.polyline(latlngs as L.LatLngExpression[], {
          color: color,
          weight: 4,
          dashArray: '8, 8',
          opacity: 0.9,
          className: 'leaflet-animated-route',
        }).addTo(map);
        polylinesRef.current.push(polyline);
      };

      if (thenMapRef.current) {
        drawRouteOnMap(thenMapRef.current, '#d97706');
      }
      if (nowMapRef.current) {
        drawRouteOnMap(nowMapRef.current, '#10b981');
      }
    }
  }, [activeEvent, showRoutes, mapViewMode, nowMapStyle]);

  // 5. Automatic playback cycle
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = 5000 / playSpeed;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (selectedCategoryFilter === 'all') {
          if (prev >= ISLAMIC_HISTORY_EVENTS.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          if (soundEnabled) soundHaptics.playTap();
          return prev + 1;
        } else {
          const currentFilteredIdx = filteredEvents.findIndex(
            (e) => e.y === activeEvent.y && e.lat === activeEvent.lat && e.lon === activeEvent.lon
          );
          if (currentFilteredIdx !== -1 && currentFilteredIdx < filteredEvents.length - 1) {
            const nextEvent = filteredEvents[currentFilteredIdx + 1];
            const globalIdx = ISLAMIC_HISTORY_EVENTS.findIndex(
              (e) => e.y === nextEvent.y && e.lat === nextEvent.lat && e.lon === nextEvent.lon
            );
            if (globalIdx !== -1) {
              if (soundEnabled) soundHaptics.playTap();
              return globalIdx;
            }
          }
          setIsPlaying(false);
          return prev;
        }
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, playSpeed, soundEnabled, selectedCategoryFilter, filteredEvents, activeEvent]);

  const handlePrev = () => {
    if (selectedCategoryFilter === 'all') {
      if (currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        if (soundEnabled) soundHaptics.playTap();
      }
    } else {
      const currentFilteredIdx = filteredEvents.findIndex(
        (e) => e.y === activeEvent.y && e.lat === activeEvent.lat && e.lon === activeEvent.lon
      );
      if (currentFilteredIdx > 0) {
        const prevEvent = filteredEvents[currentFilteredIdx - 1];
        const globalIdx = ISLAMIC_HISTORY_EVENTS.findIndex(
          (e) => e.y === prevEvent.y && e.lat === prevEvent.lat && e.lon === prevEvent.lon
        );
        if (globalIdx !== -1) {
          setCurrentIndex(globalIdx);
          if (soundEnabled) soundHaptics.playTap();
        }
      }
    }
  };

  const handleNext = () => {
    if (selectedCategoryFilter === 'all') {
      if (currentIndex < ISLAMIC_HISTORY_EVENTS.length - 1) {
        setCurrentIndex(currentIndex + 1);
        if (soundEnabled) soundHaptics.playTap();
      }
    } else {
      const currentFilteredIdx = filteredEvents.findIndex(
        (e) => e.y === activeEvent.y && e.lat === activeEvent.lat && e.lon === activeEvent.lon
      );
      if (currentFilteredIdx !== -1 && currentFilteredIdx < filteredEvents.length - 1) {
        const nextEvent = filteredEvents[currentFilteredIdx + 1];
        const globalIdx = ISLAMIC_HISTORY_EVENTS.findIndex(
          (e) => e.y === nextEvent.y && e.lat === nextEvent.lat && e.lon === nextEvent.lon
        );
        if (globalIdx !== -1) {
          setCurrentIndex(globalIdx);
          if (soundEnabled) soundHaptics.playTap();
        }
      }
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (soundEnabled) soundHaptics.playTap();
  };

  const cycleSpeed = () => {
    if (playSpeed === 0.5) setPlaySpeed(1);
    else if (playSpeed === 1) setPlaySpeed(2);
    else if (playSpeed === 2) setPlaySpeed(3);
    else if (playSpeed === 3) setPlaySpeed(5);
    else setPlaySpeed(0.5);
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleJumpToEra = (era: HistoryEra) => {
    const targetIdx = ISLAMIC_HISTORY_EVENTS.findIndex((e) => e.y >= era.from && e.y <= era.to);
    if (targetIdx !== -1) {
      setCurrentIndex(targetIdx);
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  const resetMap = () => {
    if (activeEvent) {
      thenMapRef.current?.setView([activeEvent.lat, activeEvent.lon], 5);
      nowMapRef.current?.setView([activeEvent.lat, activeEvent.lon], 5);
      if (soundEnabled) soundHaptics.playTap();
    }
  };

  const getBannerGraphics = (scene: string, title: string) => {
    const isBn = selectedLanguage === 'bn';
    let style = "from-[#0a2329] via-[#0d2d35] to-[#06171a]";
    let borderStyle = "border-teal-500/30";
    let icon = "🗺️";
    let desc = isBn ? "ইসলামী রেনেসাঁ ও গৌরবময় ইতিহাস" : "Islamic Renaissance & Heritage";

    switch (scene) {
      case 'kaaba':
        style = "from-[#111317] via-[#1a1c24] to-[#0a0b0d]";
        borderStyle = "border-amber-500/20";
        icon = "🕋";
        desc = isBn ? "পবিত্র কাবা ও মক্কা মুকাররমা" : "Sacred Kaaba & Makkah";
        break;
      case 'journey':
        style = "from-[#141518] via-[#2a1d13] to-[#0e1012]";
        borderStyle = "border-amber-600/25";
        icon = "🐫";
        desc = isBn ? "মরুভূমির রুট ও বাণিজ্য কাফেলা" : "Desert Routes & Caravans";
        break;
      case 'sea':
        style = "from-[#041221] via-[#082036] to-[#020b14]";
        borderStyle = "border-blue-500/20";
        icon = "🌊";
        desc = isBn ? "লোহিত সাগর ও সমুদ্র অভিযান" : "Red Sea & Maritime Voyages";
        break;
      case 'mountain':
        style = "from-[#121314] via-[#1f1b18] to-[#0a0a0b]";
        borderStyle = "border-orange-500/15";
        icon = "⛰️";
        desc = isBn ? "নিভৃত পাহাড় ও হেরা গুহার ছায়া" : "Mountain Peaks & Cave of Hira";
        break;
      case 'mosque':
        style = "from-[#041a17] via-[#092b25] to-[#020f0d]";
        borderStyle = "border-emerald-500/30";
        icon = "🕌";
        desc = isBn ? "ঐতিহাসিক মসজিদ ও মিনার" : "Historic Mosques & Minarets";
        break;
      case 'palace':
        style = "from-[#150b1a] via-[#22102e] to-[#0b050d]";
        borderStyle = "border-fuchsia-500/20";
        icon = "🏰";
        desc = isBn ? "রাজকীয় প্রাসাদ ও ঐতিহাসিক সালতানাত" : "Historic Sultanates & Architecture";
        break;
      case 'library':
        style = "from-[#0b1419] via-[#11232b] to-[#060c10]";
        borderStyle = "border-cyan-500/25";
        icon = "📚";
        desc = isBn ? "বাইতুল হিকমাহ ও জ্ঞানের স্বর্ণযুগ" : "Bayt al-Hikmah & Golden Age";
        break;
      case 'river':
        style = "from-[#041b1d] via-[#092c30] to-[#020f11]";
        borderStyle = "border-teal-500/25";
        icon = "💧";
        desc = isBn ? "নদীর অববাহিকা ও বাংলার সবুজ প্রান্তর" : "River Basins & Delta Heritage";
        break;
      default:
        break;
    }

    return (
      <div className={`relative w-full h-24 rounded-2xl overflow-hidden flex items-center justify-between p-4 text-white shadow-lg border ${borderStyle} bg-gradient-to-br ${style} transition-all duration-500`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.12),transparent)] pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/5 to-transparent pointer-events-none transform skew-x-12 translate-x-8" />
        <div className="z-10 space-y-1 text-left max-w-[80%]">
          <span className="inline-flex items-center gap-1.5 text-amber-300 text-[10px] font-black uppercase tracking-widest">
            <span className="animate-pulse">{icon}</span>
            <span>{desc}</span>
          </span>
          <h4 className={`text-sm font-black tracking-tight text-amber-50 line-clamp-1 drop-shadow ${isBn ? 'font-bengali' : ''}`}>
            {title}
          </h4>
        </div>
        <div className="z-10 text-4xl shrink-0 opacity-40 hover:opacity-80 transition-opacity duration-300 filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]">{icon}</div>
      </div>
    );
  };

  const formattedTitle = formatHonorifics(getLangText(activeEvent.t, selectedLanguage), selectedLanguage);
  const formattedDesc = formatHonorifics(getLangText(activeEvent.d, selectedLanguage), selectedLanguage);
  const formattedLesson = formatHonorifics(getLangText(activeEvent.l, selectedLanguage), selectedLanguage);
  const formattedEraSum = formatHonorifics(getLangText(activeEra.sum, selectedLanguage), selectedLanguage);
  const formattedEraWho = formatHonorifics(getLangText(activeEra.who, selectedLanguage), selectedLanguage);

  const religiousDetails = useMemo(() => {
    return getEventReligiousDetails(activeEvent, selectedLanguage);
  }, [activeEvent, selectedLanguage]);

  const richChronicle = useMemo(() => {
    return getRichEventChronicle(activeEvent.y);
  }, [activeEvent.y]);

  const richBackground = richChronicle
    ? formatHonorifics(selectedLanguage === 'bn' ? richChronicle.backgroundBn : richChronicle.backgroundEn, selectedLanguage)
    : '';
  const richDetailedStory = richChronicle
    ? formatHonorifics(selectedLanguage === 'bn' ? richChronicle.detailedStoryBn : richChronicle.detailedStoryEn, selectedLanguage)
    : '';
  const richImpact = richChronicle
    ? formatHonorifics(selectedLanguage === 'bn' ? richChronicle.impactBn : richChronicle.impactEn, selectedLanguage)
    : '';
  const richSteps = richChronicle
    ? (selectedLanguage === 'bn' ? richChronicle.stepsBn : richChronicle.stepsEn).map((s) =>
        formatHonorifics(s, selectedLanguage)
      )
    : [];
  const richFigures = richChronicle
    ? (selectedLanguage === 'bn' ? richChronicle.figuresBn : richChronicle.figuresEn).map((f) =>
        formatHonorifics(f, selectedLanguage)
      )
    : [];
  const richExactSource = richChronicle
    ? formatHonorifics(selectedLanguage === 'bn' ? richChronicle.exactSourceBn : richChronicle.exactSourceEn, selectedLanguage)
    : '';

  const buildHistoryEventShareContent = (evt: HistoryEvent): ShareableContent => {
    const isBn = selectedLanguage === 'bn';
    const eTitle = formatHonorifics(getLangText(evt.t, selectedLanguage), selectedLanguage);
    const eDesc = formatHonorifics(getLangText(evt.d, selectedLanguage), selectedLanguage);
    const eLesson = formatHonorifics(getLangText(evt.l, selectedLanguage), selectedLanguage);
    const thenPlace = getLangText(evt.p, selectedLanguage);
    const nowPlace = getLangText(evt.n, selectedLanguage);
    const yearStr = formatYearSuffix(evt.y, selectedLanguage);
    const hijriStr = getEraYearText(evt, selectedLanguage);
    const catInfo = CATEGORY_INFO[evt.cat];
    const catLabel = isBn ? catInfo.labelBn : catInfo.labelEn;
    const rel = getEventReligiousDetails(evt, selectedLanguage);
    const rich = getRichEventChronicle(evt.y);

    const richBg = rich ? formatHonorifics(isBn ? rich.backgroundBn : rich.backgroundEn, selectedLanguage) : '';
    const richStory = rich ? formatHonorifics(isBn ? rich.detailedStoryBn : rich.detailedStoryEn, selectedLanguage) : '';
    const richImp = rich ? formatHonorifics(isBn ? rich.impactBn : rich.impactEn, selectedLanguage) : '';
    const richStepList = rich
      ? (isBn ? rich.stepsBn : rich.stepsEn).map((s) => formatHonorifics(s, selectedLanguage))
      : [];
    const richFigList = rich
      ? (isBn ? rich.figuresBn : rich.figuresEn).map((f) => formatHonorifics(f, selectedLanguage))
      : [];
    const richSrc = rich ? formatHonorifics(isBn ? rich.exactSourceBn : rich.exactSourceEn, selectedLanguage) : '';

    const docParts: string[] = [
      `${eTitle}`,
      `${yearStr} (${hijriStr}) • ${catLabel}`,
      `${isBn ? 'তখন' : 'Then'}: ${thenPlace} → ${isBn ? 'বর্তমানে' : 'Now'}: ${nowPlace}`,
    ];

    if (richBg) {
      docParts.push('', `${isBn ? 'ঐতিহাসিক প্রেক্ষাপট' : 'Historical Context'}:`, richBg);
    }

    docParts.push(
      '',
      `${isBn ? 'ঘটনার পূর্ণাঙ্গ ঐতিহাসিক বিবরণ' : 'Detailed Historical Narrative'}:`,
      richStory ? `${eDesc}\n\n${richStory}` : eDesc
    );

    if (richStepList.length > 0) {
      docParts.push(
        '',
        `${isBn ? 'ঘটনার ধারাবাহিক ধাপসমূহ' : 'Chronological Progression'}:`,
        ...richStepList.map((st, idx) => `${formatDigits(idx + 1, selectedLanguage)}. ${st}`)
      );
    }

    if (richImp || eLesson) {
      docParts.push(
        '',
        `${isBn ? 'সুদূরপ্রসারী প্রভাব ও শিক্ষা' : 'Lasting Impact & Core Lesson'}:`,
        [richImp, eLesson].filter(Boolean).join('\n')
      );
    }

    if (richFigList.length > 0) {
      docParts.push('', `${isBn ? 'সংশ্লিষ্ট ব্যক্তিত্বগণ' : 'Key Personalities'}: ${richFigList.join(' • ')}`);
    }

    if (richSrc) {
      docParts.push('', `${isBn ? 'প্রামাণ্য ঐতিহাসিক ও হাদিস সূত্র' : 'Primary Historical Citations'}: ${richSrc}`);
    }

    docParts.push(
      '',
      `${isBn ? 'প্রাসঙ্গিক কুরআনের আয়াত' : 'Relevant Quranic Ayah'} (${rel.quranAyat.surah}):`,
      rel.quranAyat.arabic,
      isBn ? rel.quranAyat.translationBn : rel.quranAyat.translationEn,
      '',
      `${isBn ? 'সহীহ হাদিস' : 'Authentic Hadith'} (${rel.hadith.source}):`,
      rel.hadith.arabicSnippet ? `«${rel.hadith.arabicSnippet}»` : '',
      formatHonorifics(isBn ? rel.hadith.textBn : rel.hadith.textEn, selectedLanguage),
      '',
      `${isBn ? 'মূল ঐতিহাসিক কিতাবসমূহ' : 'Classical Historical Sources'}:`,
      ...rel.classicalBooks.map(
        (b, i) =>
          `${i + 1}. ${isBn ? b.titleBn : b.titleEn || b.titleBn} — ${isBn ? b.authorBn : b.authorEn || b.authorBn} (${isBn ? b.era : b.eraEn || b.era})`
      ),
      '',
      `${isBn ? 'মূল শিক্ষণীয় বিষয়' : 'Key Lessons'}:`,
      ...rel.keyLessons.map((kl, i) => `${i + 1}. ${formatHonorifics(kl, selectedLanguage)}`),
      '',
      `${isBn ? 'হিকমত' : 'Wisdom'}: "${formatHonorifics(rel.spiritualTakeaway, selectedLanguage)}"`
    );

    return {
      id: `history-evt-${evt.y}-${evt.cat}`,
      badge: isBn ? `ইতিহাসের পাতা • ${yearStr}` : `Pages of History • ${yearStr}`,
      title: eTitle,
      subtitle: `${catLabel} • ${thenPlace} → ${nowPlace}`,
      arabic: rel.quranAyat.arabic,
      body: richStory ? `${eDesc}\n\n${richStory}` : eDesc,
      highlights: (richStepList.length > 0 ? richStepList : rel.keyLessons)
        .slice(0, 3)
        .map((kl) => formatHonorifics(kl, selectedLanguage)),
      meta: [
        { label: isBn ? 'সন' : 'Year', value: `${yearStr} (${hijriStr})` },
        { label: isBn ? 'তখন' : 'Then', value: thenPlace },
        { label: isBn ? 'বর্তমানে' : 'Now', value: nowPlace },
      ],
      reference:
        richSrc ||
        rel.classicalBooks
          .slice(0, 2)
          .map((b) => (isBn ? b.titleBn : b.titleEn || b.titleBn))
          .join(' • '),
      fullDocumentText: docParts.filter(Boolean).join('\n'),
      fileNamePrefix: `History-${evt.y}-${eTitle}`,
    };
  };

  const openTimelineOverviewShare = (focus: 'share' | 'download') => {
    const isBn = selectedLanguage === 'bn';
    const eraName = getLangText(activeEra.name, selectedLanguage);
    const list = filteredEvents.length > 0 ? filteredEvents : ISLAMIC_HISTORY_EVENTS;

    const fullDoc = list
      .map((evt, idx) => {
        const eTitle = formatHonorifics(getLangText(evt.t, selectedLanguage), selectedLanguage);
        const eDesc = formatHonorifics(getLangText(evt.d, selectedLanguage), selectedLanguage);
        const thenPlace = getLangText(evt.p, selectedLanguage);
        const nowPlace = getLangText(evt.n, selectedLanguage);
        const rich = getRichEventChronicle(evt.y);
        const bgLine = rich ? `\n${isBn ? 'প্রেক্ষাপট' : 'Context'}: ${formatHonorifics(isBn ? rich.backgroundBn : rich.backgroundEn, selectedLanguage)}` : '';
        const storyLine = rich ? `\n${formatHonorifics(isBn ? rich.detailedStoryBn : rich.detailedStoryEn, selectedLanguage)}` : '';
        const srcLine = rich ? `\n${isBn ? 'সূত্র' : 'Source'}: ${formatHonorifics(isBn ? rich.exactSourceBn : rich.exactSourceEn, selectedLanguage)}` : '';
        return `${idx + 1}. [${formatYearSuffix(evt.y, selectedLanguage)} | ${getEraYearText(evt, selectedLanguage)}] ${eTitle}\n${isBn ? 'স্থান' : 'Location'}: ${thenPlace} → ${nowPlace}${bgLine}\n${eDesc}${storyLine}${srcLine}`;
      })
      .join('\n\n----------------------------------------\n\n');

    openShareModal(
      {
        id: `history-timeline-${selectedCategoryFilter}`,
        badge: isBn ? 'ইতিহাসের পাতা • বিশ্ব মানচিত্র ও কালপঞ্জি' : 'Pages of Islamic History',
        title: isBn ? `ইসলামের গৌরবময় ইতিহাসের পাতা — ${eraName}` : `Islamic History Timeline — ${eraName}`,
        subtitle: formattedEraSum,
        body: isBn
          ? `৫৭০ খ্রি. থেকে আধুনিক যুগ পর্যন্ত ইসলামের ${toBengaliDigits(list.length)}টি ঐতিহাসিক ঘটনা, স্থান ও প্রামাণ্য কুরআন-হাদিসের দলিল।`
          : `Comprehensive chronological atlas of ${list.length} Islamic historical milestones from 570 CE to present.`,
        highlights: list.slice(0, 5).map(
          (evt) => `${formatYearSuffix(evt.y, selectedLanguage)}: ${formatHonorifics(getLangText(evt.t, selectedLanguage), selectedLanguage)}`
        ),
        meta: [
          { label: isBn ? 'বর্তমান যুগ' : 'Active Era', value: eraName },
          { label: isBn ? 'মোট ঘটনা' : 'Events', value: formatDigits(list.length, selectedLanguage) },
          { label: isBn ? 'সময়কাল' : 'Span', value: isBn ? '৫৭০ – ২০২৬ খ্রি.' : '570 – 2026 CE' },
        ],
        reference: isBn ? 'আল-বিদায়া ওয়ান নিহায়া, তারীখে তাবারী, আর-রাহীকুল মাখতূম' : 'Al-Bidayah wan-Nihayah, Tarikh al-Tabari, Ar-Raheeq Al-Makhtum',
        fullDocumentText: fullDoc,
        fileNamePrefix: 'Islamic-History-Timeline',
      },
      focus
    );
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAyatAudio(false);
  }, [currentIndex]);

  useEffect(() => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTop = 0;
    }
    const timer = setTimeout(() => {
      updateScrollState();
    }, 120);
    return () => clearTimeout(timer);
  }, [currentIndex, activeTab, activeRefSection, showBanner]);

  const renderTimelineDeck = (isFixedBottom: boolean = false) => {
    return (
      <div
        className={
          isFixedBottom
            ? `fixed bottom-[52px] md:bottom-0 left-0 right-0 z-50 backdrop-blur-3xl transition-all duration-300 border-t ${
                isDay
                  ? 'bg-white/95 border-emerald-200/90 shadow-[0_-12px_40px_rgba(0,103,71,0.12)]'
                  : 'bg-[#04151a]/95 border-teal-500/30 shadow-[0_-15px_45px_rgba(0,0,0,0.85)]'
              }`
            : `w-full rounded-[24px] overflow-hidden border backdrop-blur-2xl transition-all duration-300 relative shadow-xl ${
                isDay
                  ? 'bg-white/95 border-emerald-200/90 shadow-[0_10px_35px_rgba(0,103,71,0.08)]'
                  : 'bg-[#04151a]/95 border-teal-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              }`
        }
      >
        {/* Luminous Top Accent Hairline */}
        <div
          className={`absolute ${
            isFixedBottom ? '-top-[1.5px]' : 'top-0'
          } inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 via-amber-400 to-transparent opacity-80 shadow-[0_0_10px_rgba(16,185,129,0.6)] pointer-events-none`}
        />

        <div
          className={
            isFixedBottom
              ? 'max-w-[1440px] mx-auto px-2.5 sm:px-6 py-2 sm:py-2.5 space-y-1.5 sm:space-y-2'
              : 'px-3 sm:px-6 py-2.5 sm:py-3 space-y-2'
          }
        >
          {/* ROW 1: Playback Hub, Speed Capsule, Event Title Pill & Historical Span */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-3 min-w-0">
            {/* Play/Pause & Step Buttons & Speed Capsule */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Prev Button */}
              <button
                type="button"
                onClick={handlePrev}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer border ${
                  isDay
                    ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                    : 'bg-[#08262d] hover:bg-[#0c333c] border-teal-500/25 text-teal-200'
                }`}
                title={selectedLanguage === 'bn' ? 'পূর্ববর্তী ঘটনা' : 'Previous Event'}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Radiant Play/Pause Button with pulse ring */}
              <div className="relative">
                {isPlaying && (
                  <span className="absolute -inset-1 rounded-full bg-amber-400/40 animate-ping pointer-events-none" />
                )}
                <button
                  type="button"
                  onClick={togglePlay}
                  className={`relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all active:scale-90 text-white shadow-lg cursor-pointer ${
                    isPlaying
                      ? 'bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 shadow-[0_0_15px_rgba(245,158,11,0.5)] ring-2 ring-amber-400/40'
                      : 'bg-gradient-to-tr from-[#059669] via-[#10b981] to-[#34d399] hover:brightness-110 shadow-[0_0_15px_rgba(16,185,129,0.5)] ring-2 ring-emerald-400/30'
                  }`}
                  title={
                    isPlaying
                      ? selectedLanguage === 'bn' ? 'বিরতি দিন' : 'Pause Tour'
                      : selectedLanguage === 'bn' ? 'প্লে করুন' : 'Play Interactive Tour'
                  }
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current animate-pulse" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all active:scale-90 cursor-pointer border ${
                  isDay
                    ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                    : 'bg-[#08262d] hover:bg-[#0c333c] border-teal-500/25 text-teal-200'
                }`}
                title={selectedLanguage === 'bn' ? 'পরবর্তী ঘটনা' : 'Next Event'}
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Segmented Speed Capsule on Desktop */}
              <div className="hidden sm:flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 bg-slate-100/90 dark:bg-[#08262d] rounded-xl border border-slate-200/60 dark:border-teal-500/25 shadow-inner">
                {[0.5, 1, 2, 3, 5].map((speed) => {
                  const isActive = playSpeed === speed;
                  return (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => {
                        setPlaySpeed(speed);
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-1.5 sm:px-2.5 py-0.5 text-[10px] sm:text-xs font-black rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-[0_0_8px_rgba(16,185,129,0.5)] scale-105'
                          : isDay
                          ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                          : 'text-teal-300 hover:text-white hover:bg-teal-950/40'
                      }`}
                    >
                      {formatDigits(speed, selectedLanguage)}x
                    </button>
                  );
                })}
              </div>

              {/* Mobile Single Cycle Speed Button */}
              <button
                type="button"
                onClick={cycleSpeed}
                className={`sm:hidden px-2 py-1 text-[10px] font-black rounded-lg transition-all cursor-pointer border ${
                  isDay
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-[#08262d] border-teal-500/35 text-teal-300'
                }`}
                title={selectedLanguage === 'bn' ? 'প্লেব্যাক স্পিড পরিবর্তন করুন' : 'Change Playback Speed'}
              >
                ⚡ {formatDigits(playSpeed, selectedLanguage)}x
              </button>
            </div>

            {/* Current Event Pill (Creative glowing HUD capsule) */}
            <div className="flex-1 flex justify-center min-w-0">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#ecfdf5]/95 dark:bg-[#062426]/90 border border-[#a7f3d0] dark:border-teal-500/35 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10.5px] sm:text-xs font-bold text-emerald-950 dark:text-emerald-100 shadow-[0_2px_10px_rgba(0,103,71,0.08)] max-w-full backdrop-blur-md">
                <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5 shrink-0">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: CATEGORY_INFO[activeEvent.cat]?.color || '#f59e0b' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5"
                    style={{
                      backgroundColor: CATEGORY_INFO[activeEvent.cat]?.color || '#f59e0b',
                      boxShadow: `0 0 6px ${CATEGORY_INFO[activeEvent.cat]?.color || '#f59e0b'}`,
                    }}
                  />
                </span>
                <span className="px-1.5 py-0.2 text-[9px] sm:text-[10.5px] font-mono font-black rounded-md bg-amber-400/20 text-amber-800 dark:text-amber-300 border border-amber-400/30 shrink-0">
                  {formatYearSuffix(activeEvent.y, selectedLanguage)}
                </span>
                <span className="truncate max-w-[110px] sm:max-w-xs md:max-w-sm tracking-tight">
                  {formattedTitle}
                </span>
                {CATEGORY_INFO[activeEvent.cat] && (
                  <span
                    className="hidden md:inline-block px-1.5 py-0.5 text-[9px] font-black rounded-md border shrink-0 text-slate-700 dark:text-teal-200"
                    style={{
                      borderColor: `${CATEGORY_INFO[activeEvent.cat]?.color || '#10b981'}40`,
                      backgroundColor: `${CATEGORY_INFO[activeEvent.cat]?.color || '#10b981'}15`,
                    }}
                  >
                    {selectedLanguage === 'bn'
                      ? CATEGORY_INFO[activeEvent.cat].labelBn
                      : CATEGORY_INFO[activeEvent.cat].labelEn}
                  </span>
                )}
              </div>
            </div>

            {/* Overall Timeline Range Display */}
            <div className="hidden sm:flex shrink-0 items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-100/80 dark:bg-[#08262d] border border-slate-200/60 dark:border-teal-500/20 text-[10px] sm:text-xs text-slate-600 dark:text-teal-300 font-black font-mono">
              <Clock className="w-3 h-3 text-amber-500 shrink-0" />
              <span>{selectedLanguage === 'bn' ? '৫৭০ খ্রি. – ২০২৬ খ্রি.' : '570 CE – 2026 CE'}</span>
            </div>
          </div>

          {/* ROW 2: Chronological Segmented 8 Era Pills (Matching Image with Creative Glow) */}
          <div className="w-full flex items-center gap-1 sm:grid sm:grid-cols-8 sm:gap-1.5 overflow-x-auto scrollbar-none rounded-xl text-[9px] select-none py-0.5">
            {ISLAMIC_HISTORY_ERAS.map((era) => {
              const isCurrentEra = activeEra.id === era.id;
              const theme = ERA_THEMES[era.id] || {
                color: '#f59e0b',
                bgActive: 'bg-gradient-to-r from-amber-600 to-amber-500',
                borderActive: 'border-amber-400',
                glow: 'rgba(245, 158, 11, 0.45)',
              };
              return (
                <button
                  key={era.id}
                  onClick={() => {
                    handleJumpToEra(era);
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  type="button"
                  className={`shrink-0 sm:shrink relative flex flex-col items-center justify-center py-1 sm:py-1.5 px-2 sm:px-1 rounded-xl text-[9px] sm:text-[10px] font-black transition-all cursor-pointer text-center border min-w-[78px] sm:min-w-0 ${
                    isCurrentEra
                      ? `${theme.bgActive} ${theme.borderActive} text-white shadow-lg scale-[1.02] ring-1 ring-white/30`
                      : isDay
                      ? 'bg-slate-100/90 hover:bg-slate-200/90 text-slate-700 border-slate-200/70 hover:scale-[1.01]'
                      : 'bg-[#08262d]/80 hover:bg-[#0c333c] text-emerald-100/80 border-teal-500/20 hover:scale-[1.01]'
                  }`}
                  style={
                    isCurrentEra
                      ? { boxShadow: `0 0 12px ${theme.glow}` }
                      : undefined
                  }
                  title={`${getLangText(era.name, selectedLanguage)} (${selectedLanguage === 'bn' ? `${toBengaliDigits(era.from)} - ${toBengaliDigits(era.to)} খ্রি.` : `${era.from} - ${era.to} CE`})`}
                >
                  <span className="truncate w-full block leading-tight font-black">
                    {getLangText(era.name, selectedLanguage)}
                  </span>
                  <span className="text-[7.5px] sm:text-[8px] opacity-85 block font-mono font-normal mt-0.5 leading-none">
                    {formatDigits(era.from, selectedLanguage)} - {formatDigits(era.to, selectedLanguage)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ROW 3: Interactive Luminous Timeline Track with Floating Year Beacon & Milestone Beads */}
          <div className="relative py-2 sm:py-2.5 select-none">
            {/* Underlay Track Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-slate-200/80 dark:bg-teal-950/50 rounded-full -translate-y-1/2 pointer-events-none border border-slate-300/40 dark:border-teal-900/40" />

            {/* Glowing Progress Line */}
            <div
              className="absolute top-1/2 left-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 rounded-full -translate-y-1/2 pointer-events-none shadow-[0_0_8px_rgba(16,185,129,0.6)]"
              style={{ width: `${(currentIndex / (ISLAMIC_HISTORY_EVENTS.length - 1)) * 100}%` }}
            />

            {/* Floating Year Beacon attached to current thumb position */}
            <div
              className="absolute top-[-10px] sm:top-[-12px] -translate-x-1/2 pointer-events-none transition-all duration-150 z-20 flex flex-col items-center"
              style={{
                left: `${(currentIndex / (ISLAMIC_HISTORY_EVENTS.length - 1)) * 100}%`,
              }}
            >
              <div className="px-1.5 py-0.5 rounded-md bg-amber-500 text-slate-950 font-mono font-black text-[8px] sm:text-[9px] shadow-[0_0_8px_rgba(245,158,11,0.6)] border border-amber-300 flex items-center gap-0.5 whitespace-nowrap">
                <span>{formatYearSuffix(activeEvent.y, selectedLanguage)}</span>
              </div>
              <div className="w-1 h-1 bg-amber-400 rotate-45 -mt-0.5" />
            </div>

            {/* Connected Colorful Interactive Tasbih Event Beads */}
            <div className="absolute top-1/2 left-1 right-1 flex items-center justify-between -translate-y-1/2 pointer-events-none">
              {ISLAMIC_HISTORY_EVENTS.map((evt, idx) => {
                const isSelected = idx === currentIndex;
                const catColor = CATEGORY_INFO[evt.cat]?.color || '#10b981';
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-center relative"
                    style={{ width: '4px', height: '4px' }}
                  >
                    {/* Glowing vertical halo on active bead */}
                    {isSelected && (
                      <div className="absolute w-4 sm:w-5 h-6 sm:h-7 rounded-full bg-amber-400/35 ring-2 ring-amber-400 shadow-[0_0_12px_#f59e0b] pointer-events-none z-10 animate-pulse" />
                    )}
                    <div
                      className={`rounded-full transition-all cursor-pointer pointer-events-auto ${
                        isSelected ? 'w-2.5 h-2.5 z-20 scale-125' : 'w-1.5 h-1.5 opacity-80 hover:scale-150'
                      }`}
                      style={{
                        backgroundColor: catColor,
                        boxShadow: isSelected ? '0 0 6px rgba(0,0,0,0.5)' : undefined,
                      }}
                      onClick={() => {
                        setCurrentIndex(idx);
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      title={`${getLangText(evt.t, selectedLanguage)} (${evt.y} CE)`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Transparent Range Input Slider */}
            <input
              type="range"
              min={0}
              max={ISLAMIC_HISTORY_EVENTS.length - 1}
              value={currentIndex}
              onChange={(e) => {
                setCurrentIndex(parseInt(e.target.value, 10));
                if (soundEnabled) soundHaptics.playTap();
              }}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-7 opacity-0 cursor-pointer z-30"
            />
          </div>

          {/* Historical Tick Marks Row */}
          <div className="flex items-center justify-between text-[7.5px] sm:text-[8.5px] font-black text-slate-400/80 dark:text-teal-300/50 px-0.5 font-mono select-none">
            <span>{selectedLanguage === 'bn' ? '৫৭০ খ্রি.' : '570 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '৬২২ খ্রি.' : '622 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '৬৬১ খ্রি.' : '661 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '৭৫০ খ্রি.' : '750 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '১০০০ খ্রি.' : '1000 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '১২৫৮ খ্রি.' : '1258 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '১৫০০ খ্রি.' : '1500 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '১৮০০ খ্রি.' : '1800 CE'}</span>
            <span>{selectedLanguage === 'bn' ? '২০২৬ খ্রি.' : '2026 CE'}</span>
          </div>

          {/* ROW 4: Visited Count, Tour Status & Shimmering Progress Bar Indicator */}
          <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-100 dark:border-teal-900/40 text-[10px] sm:text-xs font-black select-none">
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-emerald-300/95">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
              <span>
                {selectedLanguage === 'bn'
                  ? `${toBengaliDigits(currentIndex + 1)}টি স্থান ঘুরে দেখা হয়েছে (সর্বমোট ${toBengaliDigits(ISLAMIC_HISTORY_EVENTS.length)}টি ঘটনা)`
                  : `${currentIndex + 1} of ${ISLAMIC_HISTORY_EVENTS.length} events explored`}
              </span>
            </div>

            {/* Tour Status Pill in Center */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-slate-200/60 dark:border-teal-500/25 bg-slate-50/80 dark:bg-[#07242a] text-[10px]">
              {isPlaying ? (
                <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>{selectedLanguage === 'bn' ? `স্বয়ংক্রিয় টাইমলাইন সফর চালু (${toBengaliDigits(playSpeed)}x গতি)` : `Auto-play active (${playSpeed}x speed)`}</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-teal-300/70">
                  <Layers className="w-3 h-3 text-teal-400" />
                  <span>{selectedLanguage === 'bn' ? 'ইন্টারেক্টিভ ইতিহাস পর্যালোচনা' : 'Interactive History Explorer'}</span>
                </span>
              )}
            </div>

            {/* Right: Percentage & Shimmering Progress Bar */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] sm:text-[10px] text-slate-500 dark:text-teal-300/80 font-black">
                {selectedLanguage === 'bn' ? toBengaliDigits((((currentIndex + 1) / ISLAMIC_HISTORY_EVENTS.length) * 100).toFixed(0)) : (((currentIndex + 1) / ISLAMIC_HISTORY_EVENTS.length) * 100).toFixed(0)}%
              </span>
              <div className="w-24 sm:w-44 bg-slate-100 dark:bg-[#08262d] h-2 sm:h-2.5 rounded-full overflow-hidden border border-slate-200/60 dark:border-teal-500/25 p-0.5 relative text-left">
                <div
                  className="bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 h-full rounded-full transition-all duration-300 shadow shadow-emerald-500/30 relative overflow-hidden"
                  style={{ width: `${((currentIndex + 1) / ISLAMIC_HISTORY_EVENTS.length) * 100}%` }}
                >
                  <div
                    className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] animate-[shimmer_2s_infinite] bg-[size:100px_100%]"
                    style={{ animationDuration: '2s' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const isNameDifferent = getLangText(activeEvent.p, selectedLanguage).trim().toLowerCase() !== getLangText(activeEvent.n, selectedLanguage).trim().toLowerCase();

  return (
    <div
      data-highlight-section="history_timeline"
      data-highlight-source={getLangText(activeEvent.t, selectedLanguage)}
      className={`space-y-4 sm:space-y-5 animate-in fade-in duration-500 pb-24 sm:pb-12 ${selectedLanguage === 'bn' ? 'font-bengali' : ''}`}
    >
      
      {/* 1. Simple Flat Epoch Header */}
      <div
        className={`pb-3.5 border-b space-y-2 transition-colors ${
          isDay ? 'border-[#dcebe8] text-slate-900' : 'border-[#163640] text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1 space-y-0.5 text-left">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border inline-flex items-center gap-1 shrink-0 ${
                  isDay
                    ? 'text-amber-800 bg-amber-50 border-amber-200'
                    : 'text-amber-300 bg-amber-500/15 border-amber-400/30'
                }`}
              >
                <Clock className="w-3 h-3 shrink-0" />
                <span>
                  {selectedLanguage === 'bn' ? 'অধ্যায়' : 'Ch.'}{' '}
                  {formatDigits(ISLAMIC_HISTORY_ERAS.indexOf(activeEra) + 1, selectedLanguage)} ·{' '}
                  {selectedLanguage === 'bn'
                    ? `${toBengaliDigits(activeEra.from)}-${toBengaliDigits(activeEra.to)}`
                    : `${activeEra.from}-${activeEra.to} CE`}
                </span>
              </span>
            </div>
            <h2 className="text-base sm:text-lg md:text-xl font-black tracking-tight truncate">
              {getLangText(activeEra.name, selectedLanguage)}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => openTimelineOverviewShare('share')}
              onDownload={() => openTimelineOverviewShare('download')}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2.5 pt-0.5">
          <p
            className={`text-[11px] sm:text-xs leading-snug font-medium line-clamp-2 min-w-0 flex-1 ${
              isDay ? 'text-slate-600' : 'text-teal-100/80'
            }`}
          >
            {formattedEraSum}
          </p>

          {/* Segmented Timeline Chapter Jump buttons */}
          <div
            className={`flex items-center gap-0.5 sm:gap-1 px-1 sm:px-1.5 py-0.5 sm:py-1 rounded-full border shrink-0 ${
              isDay ? 'bg-white border-[#dcebe8]' : 'bg-[#072027] border-[#16444e]'
            }`}
          >
            <span
              className={`text-[10px] font-bold tracking-wide px-1.5 hidden md:inline ${
                isDay ? 'text-[#006A4E]' : 'text-emerald-300/90'
              }`}
            >
              {selectedLanguage === 'bn' ? 'অধ্যায়:' : 'Ch:'}
            </span>
            {ISLAMIC_HISTORY_ERAS.map((era, index) => {
              const isSelected = activeEra.id === era.id;
              return (
                <button
                  key={era.id}
                  onClick={() => handleJumpToEra(era)}
                  className={`w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 rounded-full text-[10px] sm:text-[11px] font-bold transition-all active:scale-95 flex items-center justify-center cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#006747] text-white font-extrabold'
                      : isDay
                      ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      : 'text-teal-200/70 hover:text-white hover:bg-white/10'
                  }`}
                  title={getLangText(era.name, selectedLanguage)}
                >
                  <span>{formatDigits(index + 1, selectedLanguage)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. CATEGORY SEGMENTED FILTER BAR - GORGEOUS INTERACTIVE DECK */}
      <div className={`p-1.5 rounded-2xl border flex items-center gap-2 overflow-x-auto scrollbar-none shadow-md ${
        isDay ? 'bg-white border-slate-200' : 'bg-[#0a2328] border-[#16444e]'
      }`}>
        <button
          onClick={() => {
            setSelectedCategoryFilter('all');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`shrink-0 px-4 py-2 rounded-xl text-xs font-black transition-all border flex items-center gap-1.5 cursor-pointer ${
            selectedCategoryFilter === 'all'
              ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-600/20 scale-[1.02]'
              : isDay
              ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
              : 'bg-[#10343a] border-transparent hover:bg-[#15444c] text-emerald-100'
          }`}
        >
          <span>✨</span>
          <span>{selectedLanguage === 'bn' ? 'সব বিষয়' : 'All Events'}</span>
        </button>
        {Object.entries(CATEGORY_INFO).map(([key, info]) => {
          const isSelected = selectedCategoryFilter === key;
          return (
            <button
              key={key}
              onClick={() => {
                setSelectedCategoryFilter(key);
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? 'text-white border-transparent scale-[1.02]'
                  : isDay
                  ? 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                  : 'bg-[#10343a] border-transparent hover:bg-[#15444c] text-emerald-100'
              }`}
              style={{
                backgroundColor: isSelected ? info.color : undefined,
                boxShadow: isSelected ? `0 4px 12px ${info.color}35` : undefined,
              }}
            >
              <span>{info.icon}</span>
              <span>{selectedLanguage === 'bn' ? info.labelBn : info.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* 2.5 MOBILE VIEW MODE SELECTOR (Strictly on Mobile/Tablets to toggle focus) */}
      <div className="flex lg:hidden items-center justify-between p-1.5 rounded-2xl border shadow-sm select-none gap-1 bg-slate-100/90 dark:bg-[#07242a] border-slate-200/80 dark:border-teal-700/40 text-xs font-black">
        <button
          type="button"
          onClick={() => {
            setMobileLayoutMode('both');
            if (soundEnabled) soundHaptics.playTap();
            setTimeout(() => {
              thenMapRef.current?.invalidateSize();
              nowMapRef.current?.invalidateSize();
            }, 200);
          }}
          className={`flex-1 py-1.5 px-2 rounded-xl text-center transition cursor-pointer flex items-center justify-center gap-1 active:scale-95 ${
            mobileLayoutMode === 'both'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
              : isDay ? 'text-slate-700 hover:text-slate-900' : 'text-teal-200 hover:text-white'
          }`}
        >
          <span>📱</span>
          <span>{selectedLanguage === 'bn' ? 'উভয়ই (Both)' : 'Both'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMobileLayoutMode('map');
            if (soundEnabled) soundHaptics.playTap();
            setTimeout(() => {
              thenMapRef.current?.invalidateSize();
              nowMapRef.current?.invalidateSize();
            }, 200);
          }}
          className={`flex-1 py-1.5 px-2 rounded-xl text-center transition cursor-pointer flex items-center justify-center gap-1 active:scale-95 ${
            mobileLayoutMode === 'map'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
              : isDay ? 'text-slate-700 hover:text-slate-900' : 'text-teal-200 hover:text-white'
          }`}
        >
          <span>🗺️</span>
          <span>{selectedLanguage === 'bn' ? 'মানচিত্র (Map)' : 'Map'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMobileLayoutMode('story');
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`flex-1 py-1.5 px-2 rounded-xl text-center transition cursor-pointer flex items-center justify-center gap-1 active:scale-95 ${
            mobileLayoutMode === 'story'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
              : isDay ? 'text-slate-700 hover:text-slate-900' : 'text-teal-200 hover:text-white'
          }`}
        >
          <span>📖</span>
          <span>{selectedLanguage === 'bn' ? 'ইতিহাস ও দলিল' : 'Story'}</span>
        </button>
      </div>

      {/* 3. MIDDLE GRID: CRISP COMPARATIVE ATLAS & EVENT DETAIL CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* LEFT COLUMN: CRISP GEOGRAPHIC MAP SECTION - DUAL ATLAS */}
        {(mobileLayoutMode === 'both' || mobileLayoutMode === 'map') && (
          <div
            className={`lg:col-span-7 rounded-[26px] border shadow-2xl overflow-hidden relative flex flex-col justify-between ${
              mobileLayoutMode === 'map'
                ? 'h-[460px] sm:h-[540px] lg:h-[600px]'
                : 'h-[360px] sm:h-[460px] lg:h-[600px]'
            } transition-all duration-300 ${
              isDay ? 'bg-[#d8edd9] border-teal-200 shadow-teal-900/5' : 'bg-[#0f2427] border-[#184852] shadow-black/70'
            }`}
          >
          {/* Top Floating Glassmorphic Control Islands */}
          <div className="absolute top-4 left-4 right-4 z-[1010] flex flex-wrap gap-2 items-center justify-between pointer-events-none">
            
            {/* Split Screen Side-by-Side Control Layout */}
            <div className="flex items-center gap-1.5 pointer-events-auto bg-transparent">
              <button
                type="button"
                onClick={() => {
                  setMapViewMode('compare');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  mapViewMode === 'compare'
                    ? 'text-white border border-emerald-400/80 bg-emerald-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                <span>🗺️</span>
                <span>{selectedLanguage === 'bn' ? 'পাশাপাশি ম্যাপ (Compare)' : 'Dual Compare'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMapViewMode('then');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  mapViewMode === 'then'
                    ? 'text-white border border-amber-400/80 bg-amber-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                <span>{selectedLanguage === 'bn' ? 'তখন (Then)' : 'Then'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMapViewMode('now');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  mapViewMode === 'now'
                    ? 'text-white border border-emerald-400/80 bg-emerald-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span>{selectedLanguage === 'bn' ? 'এখন (Now)' : 'Now'}</span>
              </button>
            </div>

            {/* Map Navigation Helpers */}
            <div className="flex items-center gap-1 pointer-events-auto bg-transparent flex-wrap">
              <button
                type="button"
                onClick={() => setShowRoutes(!showRoutes)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  showRoutes
                    ? 'text-white border border-teal-400/80 bg-teal-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                {selectedLanguage === 'bn' ? 'রুট' : 'Routes'}
              </button>
              
              <div className="h-4 w-[1px] bg-white/20 mx-1 hidden sm:block" />

              {/* Unified Map Style Options */}
              <button
                type="button"
                onClick={() => {
                  setNowMapStyle('satellite');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  nowMapStyle === 'satellite'
                    ? 'text-white border border-emerald-400/80 bg-emerald-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                <span>🛰️</span>
                <span>{selectedLanguage === 'bn' ? 'স্যাটেলাইট' : 'Sat'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setNowMapStyle('street');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  nowMapStyle === 'street'
                    ? 'text-white border border-emerald-400/80 bg-emerald-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                <span>🗺️</span>
                <span>{selectedLanguage === 'bn' ? 'রাস্তা' : 'Street'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setNowMapStyle('dark');
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2 py-1 rounded-lg text-[10px] font-black tracking-wider transition cursor-pointer uppercase flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] ${
                  nowMapStyle === 'dark'
                    ? 'text-white border border-emerald-400/80 bg-emerald-600/70 shadow'
                    : 'text-slate-200 hover:text-white border border-transparent'
                }`}
              >
                <span>🌑</span>
                <span>{selectedLanguage === 'bn' ? 'ডার্ক' : 'Dark'}</span>
              </button>

              <div className="h-4 w-[1px] bg-teal-500/20 mx-1" />

              <button
                type="button"
                onClick={() => {
                  const map = thenMapRef.current || nowMapRef.current;
                  if (map) {
                    map.zoomIn();
                    if (soundEnabled) soundHaptics.playTap();
                  }
                }}
                className="p-1 hover:bg-slate-800 text-teal-200 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const map = thenMapRef.current || nowMapRef.current;
                  if (map) {
                    map.zoomOut();
                    if (soundEnabled) soundHaptics.playTap();
                  }
                }}
                className="p-1 hover:bg-slate-800 text-teal-200 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={resetMap}
                className="p-1 hover:bg-slate-800 text-teal-200 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Premium Comparative Map Canvas Grid with Side-by-Side Synced Displays */}
          <div className={`w-full flex-1 min-h-0 grid divide-x divide-teal-500/10 relative ${
            mapViewMode === 'compare' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
          }`}>
            {/* 3A. THEN MAP (HISTORICAL DIGITAL SATELLITE MAP) */}
            {(mapViewMode === 'compare' || mapViewMode === 'then') && (
              <div className="relative h-full w-full overflow-hidden bg-[#031419] border border-amber-500/20">
                <div 
                  ref={thenMapContainerRef}
                  className="w-full h-full transition-all duration-300"
                />

                {/* Sleek digital golden corners to highlight historical context */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-500/40 pointer-events-none z-[12]" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-500/40 pointer-events-none z-[12]" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-500/40 pointer-events-none z-[12]" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-500/40 pointer-events-none z-[12]" />

                {/* Modern Elegant Compass Rose overlayed lightly on the digital map */}
                <div className="absolute bottom-32 left-4 z-[1010] w-12 h-12 opacity-65 hover:opacity-100 transition-all duration-300 pointer-events-auto cursor-help group" title={selectedLanguage === 'bn' ? 'উত্তর দিক নির্দেশক' : 'Compass Rose'}>
                  <svg viewBox="0 0 100 100" className="w-full h-full text-amber-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] animate-[spin_100s_linear_infinite] group-hover:scale-105 transition-transform duration-300">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.75" />
                    <polygon points="50,10 54,46 50,50" fill="currentColor" />
                    <polygon points="50,10 46,46 50,50" fill="none" stroke="currentColor" strokeWidth="0.75" />
                    <polygon points="50,90 46,54 50,50" fill="currentColor" opacity="0.8" />
                    <polygon points="50,90 54,54 50,50" fill="none" stroke="currentColor" strokeWidth="0.75" />
                    <polygon points="90,50 54,46 50,50" fill="currentColor" opacity="0.9" />
                    <polygon points="90,50 54,54 50,50" fill="none" stroke="currentColor" strokeWidth="0.75" />
                    <polygon points="10,50 46,54 50,50" fill="currentColor" opacity="0.7" />
                    <polygon points="10,50 46,46 50,50" fill="none" stroke="currentColor" strokeWidth="0.75" />
                    <circle cx="50" cy="50" r="3" fill="#fbbf24" />
                  </svg>
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[8px] font-black text-amber-300 select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">N</span>
                </div>

                {/* Then Era Title Badge */}
                <div className="absolute top-16 left-4 z-[1010] pointer-events-none">
                  <span className="px-1 py-0.5 text-[10px] font-black text-amber-300 flex items-center gap-1.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                    <span>{selectedLanguage === 'bn' ? 'তৎকালীন ম্যাপ' : 'Then (Historical Map)'}</span>
                  </span>
                </div>

                {/* Top-Right Historical location tag */}
                <div className="absolute top-16 right-4 z-[1010] flex flex-col items-end pointer-events-none">
                  <div className="text-right drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                    <span className="text-[9px] text-amber-400 font-black uppercase tracking-wider block">
                      {selectedLanguage === 'bn' ? 'তৎকালীন ঐতিহাসিক নাম' : 'Historical Name'}
                    </span>
                    <span className="text-xs sm:text-sm font-black text-amber-100 block">
                      {getLangText(activeEvent.p, selectedLanguage)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 3B. NOW MAP (MODERN DIGITAL SATELLITE MAP) */}
            {(mapViewMode === 'compare' || mapViewMode === 'now') && (
              <div className="relative h-full w-full overflow-hidden bg-[#031419] border border-emerald-500/20">
                <div 
                  ref={nowMapContainerRef}
                  className="w-full h-full transition-all duration-300"
                />

                {/* Sleek digital emerald corners to highlight modern context */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-500/40 pointer-events-none z-[12]" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-500/40 pointer-events-none z-[12]" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-500/40 pointer-events-none z-[12]" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-500/40 pointer-events-none z-[12]" />

                {/* Modern Title Badge */}
                <div className="absolute top-16 left-4 z-[1010] pointer-events-none">
                  <span className="px-1 py-0.5 text-[10px] font-black text-emerald-300 flex items-center gap-1.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
                    <span>{selectedLanguage === 'bn' ? 'বর্তমান ম্যাপ' : 'Now (Present Map)'}</span>
                  </span>
                </div>

                {/* Top-Right Modern country name tag */}
                <div className="absolute top-16 right-4 z-[1010] flex flex-col items-end pointer-events-none">
                  <div className="text-right drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
                    <span className="text-[9px] text-emerald-400 font-black uppercase tracking-wider block">
                      {selectedLanguage === 'bn' ? 'বর্তমান আধুনিক ভূখণ্ড' : 'Modern Territory'}
                    </span>
                    <span className="text-xs sm:text-sm font-black text-emerald-100 block">
                      {getLangText(activeEvent.n, selectedLanguage)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* FLOATING INTERACTIVE CENTER ERA-NAME COMPARISON HUDBOX */}
            {mapViewMode === 'compare' && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[1010] flex items-center gap-2 max-w-[92%] sm:max-w-md pointer-events-none transition-all duration-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
                <div className="flex flex-col text-left min-w-0">
                  <span className="text-[8.5px] font-black text-amber-400 uppercase tracking-widest">{selectedLanguage === 'bn' ? 'তৎকালীন (Then)' : 'Then'}</span>
                  <span className="text-xs font-black text-amber-100 truncate">{getLangText(activeEvent.p, selectedLanguage)}</span>
                </div>
                <div className="flex items-center justify-center p-0.5 shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-300 drop-shadow" />
                </div>
                <div className="flex flex-col text-left min-w-0">
                  <span className="text-[8.5px] font-black text-emerald-400 uppercase tracking-widest">{selectedLanguage === 'bn' ? 'বর্তমান (Now)' : 'Now'}</span>
                  <span className="text-xs font-black text-emerald-100 truncate">{getLangText(activeEvent.n, selectedLanguage)}</span>
                </div>
                {isNameDifferent && (
                  <span className="ml-1 text-amber-300 text-[8.5px] font-black uppercase tracking-wider px-1 py-0.2 border border-amber-400/60 rounded shrink-0 drop-shadow">
                    {selectedLanguage === 'bn' ? 'ভিন্ন' : 'Diff'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Large Gold-plated Vintage Chronometer displays year at Bottom-Left with clean background */}
          <div className="absolute bottom-14 left-4 z-[1010] pointer-events-none space-y-0.5 flex flex-col items-start drop-shadow-[0_2px_5px_rgba(0,0,0,0.95)]">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-amber-400 tracking-tighter leading-none font-mono tabular-nums">
                {formatDigits(activeEvent.y, selectedLanguage)}
              </span>
              <span className="text-[10px] font-black text-amber-200">
                {selectedLanguage === 'bn' ? 'খ্রি.' : 'CE'}
              </span>
            </div>
            <div className="text-[9px] font-black text-teal-200 uppercase tracking-wide flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{getEraYearText(activeEvent, selectedLanguage)}</span>
            </div>
          </div>

          {/* PALESTINE DECLARATION - AS IN REFERENCE IMAGE */}
          <div className="shrink-0 p-3 bg-red-950/60 border-t border-red-500/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs z-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 to-transparent pointer-events-none" />
            <div className="flex items-center gap-2 text-red-200 font-black text-left">
              <span className="text-base shrink-0">🇵🇸</span>
              <span className="text-[11px] sm:text-xs">
                {selectedLanguage === 'bn' 
                  ? 'আমাদের মানচিত্রে ইসরাইলের কোনো জায়গা নেই। সম্পূর্ণ ভূখণ্ডটি ফিলিস্তিন।' 
                  : 'There is no place for Israel in our map. The entire territory is Palestine.'}
              </span>
            </div>
            <div className="text-[10px] bg-red-500/20 text-red-300 px-3 py-1 rounded-lg border border-red-500/30 font-black shrink-0 tracking-wider">
              #FreePalestine
            </div>
          </div>
        </div>
      )}

        {/* RIGHT COLUMN: EVENT DETAIL CARD INFO-PANEL */}
        {(mobileLayoutMode === 'both' || mobileLayoutMode === 'story') && (
          <div
            className={`lg:col-span-5 rounded-[26px] border shadow-2xl overflow-hidden flex flex-col ${
              mobileLayoutMode === 'story'
                ? 'min-h-[520px] sm:h-[580px] lg:h-[600px]'
                : 'h-[440px] sm:h-[520px] lg:h-[600px]'
            } relative transition-all duration-300 ${
              isDay ? 'bg-[#f4f8f5] border-slate-200/80 text-slate-900 shadow-slate-200/50' : 'bg-[#061e24] border-[#123e47] text-white shadow-black/85'
            }`}
          >
          {/* 1. FIXED TOP ANIMATED SCENE GRAPHIC BANNER (STAYS FIXED AT TOP AS REQUESTED) */}
          <div className="shrink-0 p-3 sm:p-3.5 pb-2 select-none border-b border-black/5 dark:border-teal-900/40 relative z-20 shadow-sm">
            <AnimatedHistoryBanner
              scene={activeEvent.sc}
              title={formattedTitle}
              category={activeEvent.cat}
              year={activeEvent.y}
              locationName={getLangText(activeEvent.p, selectedLanguage)}
              selectedLanguage={selectedLanguage}
            />
          </div>

          {/* 2. SCROLLABLE CONTENT AREA (ALL TEXT SCROLLS UNDERNEATH THE FIXED BANNER) */}
          <div className="flex-1 min-h-0 flex flex-row overflow-hidden">
            {/* Scrollable event content container */}
            <div
              ref={contentScrollRef}
              onScroll={updateScrollState}
              data-highlight-section="history_timeline"
              data-highlight-source={formattedTitle}
              className="flex-1 overflow-y-auto px-3.5 sm:px-4 py-1.5 space-y-2 scrollbar-none select-text"
            >
              {/* Category pill with dot + Event Share/Download */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                    isDay ? 'bg-emerald-100/90 text-emerald-950 border border-emerald-200' : 'bg-emerald-950/80 text-emerald-200 border border-emerald-800/60'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: CATEGORY_INFO[activeEvent.cat].color }} />
                  <span>{selectedLanguage === 'bn' ? CATEGORY_INFO[activeEvent.cat].labelBn : CATEGORY_INFO[activeEvent.cat].labelEn}</span>
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <HighlightMarkerButton
                    itemKey={`history:${activeEvent.y}:${activeEvent.cat}:${(activeEvent.t?.en || activeEvent.t?.bn || '').slice(0, 28)}`}
                    text={`${formattedTitle}\n${formatHonorifics(getLangText(activeEvent.d, selectedLanguage), selectedLanguage)}`}
                    source={`${formattedTitle} (${formatYearSuffix(activeEvent.y, selectedLanguage)})`}
                    section="history_timeline"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    soundEnabled={soundEnabled}
                    variant="pill"
                  />
                  <ShareDownloadButtons
                    variant="card"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() => openShareModal(buildHistoryEventShareContent(activeEvent), 'share')}
                    onDownload={() => openShareModal(buildHistoryEventShareContent(activeEvent), 'download')}
                  />
                </div>
              </div>

              {/* Clean Compact Location Pill: তখন -> বর্তমানে (as in Pic 2) */}
              <div className={`p-2.5 sm:p-3 rounded-xl border flex items-center justify-between text-xs transition-all ${
                isDay ? 'bg-[#e5ede6]/80 border-emerald-200/70 text-slate-800' : 'bg-[#0b282e]/80 border-teal-700/40 text-emerald-100'
              }`}>
                <div className="flex flex-col text-left min-w-0">
                  <span className={`text-[10px] font-medium ${isDay ? 'text-slate-500' : 'text-emerald-400/80'}`}>
                    {selectedLanguage === 'bn' ? 'তখন' : 'Then'}
                  </span>
                  <span className={`text-xs sm:text-sm font-bold truncate ${isDay ? 'text-slate-900' : 'text-white'}`}>
                    {getLangText(activeEvent.p, selectedLanguage)}
                  </span>
                </div>

                <ArrowRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mx-2" />

                <div className="flex flex-col text-right min-w-0">
                  <span className={`text-[10px] font-medium ${isDay ? 'text-slate-500' : 'text-emerald-400/80'}`}>
                    {selectedLanguage === 'bn' ? 'বর্তমানে' : 'Now'}
                  </span>
                  <span className={`text-xs sm:text-sm font-bold truncate ${isDay ? 'text-slate-900' : 'text-white'}`}>
                    {getLangText(activeEvent.n, selectedLanguage)}
                  </span>
                </div>
              </div>

              {/* Segmented 2-Tab Selector */}
              <div className={`p-1 rounded-xl flex relative shadow-sm border ${
                isDay ? 'bg-slate-100/90 border-slate-200' : 'bg-slate-950/80 border-teal-700/40'
              }`}>
                <div 
                  className="absolute top-1 bottom-1 transition-all duration-300 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 shadow-md"
                  style={{
                    width: 'calc(50% - 4px)',
                    left: activeTab === 'story' ? '4px' : 'calc(50%)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('story');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`flex-1 py-1.5 sm:py-2 z-10 text-xs font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'story'
                      ? 'text-white drop-shadow-sm'
                      : isDay ? 'text-slate-700 hover:text-slate-900' : 'text-emerald-300/80 hover:text-white'
                  }`}
                >
                  <span>📖</span>
                  <span>{selectedLanguage === 'bn' ? '১. ইতিহাস' : '1. History'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('reference');
                    if (soundEnabled) soundHaptics.playTap();
                  }}
                  className={`flex-1 py-1.5 sm:py-2 z-10 text-xs font-bold transition-all text-center cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'reference'
                      ? 'text-white drop-shadow-sm'
                      : isDay ? 'text-slate-700 hover:text-slate-900' : 'text-emerald-300/80 hover:text-white'
                  }`}
                >
                  <span>📚</span>
                  <span>{selectedLanguage === 'bn' ? '২. রেফারেন্স ও শিক্ষা' : '2. References & Lessons'}</span>
                </button>
              </div>

              {/* TAB 1: HISTORY & DETAILED STORY */}
              {activeTab === 'story' && (
                <div className="space-y-3 animate-in fade-in duration-200 text-left">
                  {/* 1. Historical Background Banner */}
                  {richBackground && (
                    <div
                      className={`p-3 sm:p-3.5 rounded-xl border-l-4 border shadow-sm relative overflow-hidden ${
                        isDay
                          ? 'bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-white border-amber-200 border-l-amber-500 text-slate-800'
                          : 'bg-gradient-to-br from-[#181308] via-[#131d21] to-[#05181c] border-amber-500/30 border-l-amber-400 text-amber-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="p-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
                            <Compass className="w-3.5 h-3.5" />
                          </span>
                          <span className={`text-[11px] font-bold tracking-wide uppercase ${
                            isDay ? 'text-amber-900' : 'text-amber-300'
                          }`}>
                            {selectedLanguage === 'bn' ? 'ঐতিহাসিক প্রেক্ষাপট' : 'Historical Background'}
                          </span>
                        </div>
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                          isDay ? 'bg-amber-100/80 text-amber-900 border-amber-300/70' : 'bg-amber-900/40 text-amber-200 border-amber-500/30'
                        }`}>
                          {getEraYearText(activeEvent, selectedLanguage)}
                        </span>
                      </div>
                      <p className={`text-xs sm:text-[13px] leading-relaxed select-text ${
                        isDay ? 'text-slate-800' : 'text-slate-200'
                      }`}>
                        {renderHonorificText(richBackground, isDay)}
                      </p>
                    </div>
                  )}

                  {/* 2. Full Historical Chronicle Card */}
                  <div
                    className={`p-3.5 sm:p-4 rounded-xl border shadow-sm select-text relative ${
                      isDay
                        ? 'bg-white border-emerald-200/80 text-slate-900'
                        : 'bg-gradient-to-b from-[#041b20] to-[#031418] border-teal-700/50 text-slate-100'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-bold uppercase tracking-wider mb-2.5 flex items-center justify-between gap-2 pb-2 border-b ${
                        isDay ? 'text-emerald-800 border-slate-100' : 'text-emerald-400 border-teal-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {selectedLanguage === 'bn'
                            ? 'ঘটনার পূর্ণাঙ্গ ঐতিহাসিক বিবরণ'
                            : 'Detailed Historical Chronicle'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          const fullStoryCopy = [
                            formattedTitle,
                            richBackground ? `\n${richBackground}` : '',
                            `\n${formattedDesc}`,
                            richDetailedStory ? `\n${richDetailedStory}` : '',
                            richExactSource ? `\n[${richExactSource}]` : '',
                          ]
                            .filter(Boolean)
                            .join('\n');
                          handleCopyText(fullStoryCopy, 'story_full', e);
                        }}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-medium border transition flex items-center gap-1 cursor-pointer shrink-0 ${
                          copiedTextId === 'story_full'
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : isDay
                            ? 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
                            : 'bg-white/5 hover:bg-white/10 text-emerald-200 border-teal-700/60'
                        }`}
                      >
                        {copiedTextId === 'story_full' ? (
                          <Check className="w-2.5 h-2.5 text-white" />
                        ) : (
                          <Copy className="w-2.5 h-2.5" />
                        )}
                        <span>
                          {copiedTextId === 'story_full'
                            ? selectedLanguage === 'bn'
                              ? 'কপি হয়েছে'
                              : 'Copied'
                            : selectedLanguage === 'bn'
                            ? 'বিবরণ কপি'
                            : 'Copy'}
                        </span>
                      </button>
                    </div>

                    <div className="text-xs sm:text-[13.5px] leading-[1.75] font-normal whitespace-pre-line">
                      {renderHonorificText(formattedDesc, isDay)}
                    </div>

                    {richDetailedStory && (
                      <>
                        <div className="my-2.5 flex items-center gap-2 opacity-60">
                          <div className={`h-px flex-1 ${isDay ? 'bg-emerald-200' : 'bg-teal-700/60'}`} />
                          <span className="text-[10px] text-amber-500">✦ ✦ ✦</span>
                          <div className={`h-px flex-1 ${isDay ? 'bg-emerald-200' : 'bg-teal-700/60'}`} />
                        </div>
                        <div className={`text-xs sm:text-[13.5px] leading-[1.75] font-normal whitespace-pre-line ${
                          isDay ? 'text-slate-800' : 'text-emerald-50/95'
                        }`}>
                          {renderHonorificText(richDetailedStory, isDay)}
                        </div>
                      </>
                    )}
                  </div>

                  {/* 3. Chronological Mini-Timeline Steps */}
                  {richSteps.length > 0 && (
                    <div
                      className={`p-3.5 rounded-xl border shadow-sm ${
                        isDay
                          ? 'bg-gradient-to-br from-slate-50 to-emerald-50/40 border-slate-200'
                          : 'bg-[#04171c] border-teal-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <span className="p-1 rounded-md bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                          <History className="w-3.5 h-3.5" />
                        </span>
                        <span className={`text-[11px] font-bold uppercase tracking-wide ${
                          isDay ? 'text-emerald-900' : 'text-emerald-300'
                        }`}>
                          {selectedLanguage === 'bn'
                            ? 'ঘটনার ধারাবাহিক ধাপসমূহ'
                            : 'Chronological Key Milestones'}
                        </span>
                      </div>

                      <div className="relative pl-1 space-y-2.5">
                        <div
                          className={`absolute left-[13px] top-3 bottom-3 w-0.5 rounded-full ${
                            isDay
                              ? 'bg-gradient-to-b from-emerald-400 via-teal-400 to-amber-400'
                              : 'bg-gradient-to-b from-emerald-500/70 via-teal-500/50 to-amber-500/60'
                          }`}
                        />
                        {richSteps.map((step, sIdx) => (
                          <div key={sIdx} className="relative flex items-start gap-2.5">
                            <span
                              className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 z-10 shadow-sm border ${
                                isDay
                                  ? 'bg-emerald-600 text-white border-emerald-300'
                                  : 'bg-emerald-500 text-slate-950 border-emerald-300'
                              }`}
                            >
                              {formatDigits(sIdx + 1, selectedLanguage)}
                            </span>
                            <p
                              className={`text-xs leading-relaxed select-text pt-0.5 flex-1 ${
                                isDay ? 'text-slate-800' : 'text-slate-200'
                              }`}
                            >
                              {renderHonorificText(step, isDay)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. Lasting Impact & Lesson Card */}
                  {(richImpact || formattedLesson) && (
                    <div
                      className={`p-3.5 rounded-xl border shadow-sm relative overflow-hidden ${
                        isDay
                          ? 'bg-gradient-to-r from-emerald-50 via-teal-50/70 to-emerald-50 border-emerald-300/80 text-emerald-950'
                          : 'bg-gradient-to-r from-[#06272e] via-[#083038] to-[#041d22] border-emerald-500/40 text-emerald-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wide ${
                            isDay ? 'text-emerald-900' : 'text-emerald-300'
                          }`}
                        >
                          {selectedLanguage === 'bn'
                            ? 'সুদূরপ্রসারী প্রভাব ও শিক্ষা'
                            : 'Lasting Impact & Timeless Lesson'}
                        </span>
                      </div>

                      {richImpact && (
                        <p className={`text-xs sm:text-[13px] font-semibold leading-relaxed select-text ${
                          isDay ? 'text-emerald-950' : 'text-white'
                        }`}>
                          {renderHonorificText(richImpact, isDay)}
                        </p>
                      )}

                      {formattedLesson && (
                        <p
                          className={`text-xs leading-relaxed select-text ${
                            richImpact
                              ? `mt-2 pt-2 border-t ${isDay ? 'border-emerald-200/80 text-emerald-900' : 'border-emerald-700/40 text-emerald-200'}`
                              : ''
                          }`}
                        >
                          <span className="font-bold text-amber-600 dark:text-amber-400 mr-1">
                            {selectedLanguage === 'bn' ? '✦ মূল বার্তা:' : '✦ Core Lesson:'}
                          </span>
                          {renderHonorificText(formattedLesson, isDay)}
                        </p>
                      )}
                    </div>
                  )}

                  {/* 5. Event Key Figures + Era Luminaries */}
                  {(richFigures.length > 0 || activeEra.who) && (
                    <div
                      className={`p-3 rounded-xl border shadow-sm ${
                        isDay ? 'bg-slate-50/90 border-slate-200' : 'bg-[#051c21] border-teal-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-2">
                        <Users className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wide ${
                            isDay ? 'text-slate-800' : 'text-emerald-300'
                          }`}
                        >
                          {selectedLanguage === 'bn'
                            ? 'সংশ্লিষ্ট সম্মানিত ব্যক্তিত্বগণ'
                            : 'Key Personalities & Luminaries'}
                        </span>
                      </div>

                      {richFigures.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {richFigures.map((fig, fIdx) => (
                            <span
                              key={fIdx}
                              className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border select-text inline-flex items-center gap-1 ${
                                isDay
                                  ? 'bg-white text-emerald-950 border-emerald-200 shadow-xs'
                                  : 'bg-[#082b33] text-emerald-100 border-teal-600/40'
                              }`}
                            >
                              <Star className="w-2.5 h-2.5 text-amber-500 fill-current shrink-0" />
                              <span>{renderHonorificText(fig, isDay)}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {activeEra.who && (
                        <p
                          className={`text-[11px] leading-relaxed select-text ${
                            isDay ? 'text-slate-600' : 'text-emerald-200/75'
                          }`}
                        >
                          <span className="font-bold">
                            {selectedLanguage === 'bn' ? 'যুগের মনীষীগণ: ' : 'Era Personalities: '}
                          </span>
                          {renderHonorificText(formattedEraWho, isDay)}
                        </p>
                      )}
                    </div>
                  )}

                  {/* 6. Inline Verified Primary Source Strip */}
                  {richExactSource && (
                    <div
                      className={`p-2.5 sm:p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 shadow-sm ${
                        isDay
                          ? 'bg-amber-50/70 border-amber-300/80 text-amber-950'
                          : 'bg-[#1a1507]/90 border-amber-500/35 text-amber-100'
                      }`}
                    >
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                            {selectedLanguage === 'bn'
                              ? 'প্রামাণ্য ঐতিহাসিক ও হাদিস সূত্র'
                              : 'Verified Historical & Hadith Citations'}
                          </div>
                          <p className="text-[11px] font-medium leading-snug select-text break-words">
                            {richExactSource}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleCopyText(richExactSource, 'inline_src', e)}
                        className={`px-2 py-1 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0 transition ${
                          copiedTextId === 'inline_src'
                            ? 'bg-amber-600 text-white border-amber-600'
                            : isDay
                            ? 'bg-white hover:bg-amber-100 text-amber-900 border-amber-300'
                            : 'bg-black/30 hover:bg-black/50 text-amber-200 border-amber-600/40'
                        }`}
                      >
                        {copiedTextId === 'inline_src' ? (
                          <Check className="w-2.5 h-2.5 text-white" />
                        ) : (
                          <Copy className="w-2.5 h-2.5" />
                        )}
                        <span>
                          {copiedTextId === 'inline_src'
                            ? selectedLanguage === 'bn'
                              ? 'কপি'
                              : 'Copied'
                            : selectedLanguage === 'bn'
                            ? 'সূত্র কপি'
                            : 'Copy'}
                        </span>
                      </button>
                    </div>
                  )}

                  {/* Switch to Tab 2 CTA */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('reference');
                      if (soundEnabled) soundHaptics.playTap();
                    }}
                    className="w-full py-2.5 px-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-98 shadow-md bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white border-emerald-500"
                  >
                    <span>📚</span>
                    <span>
                      {selectedLanguage === 'bn'
                        ? '২. রেফারেন্স ও শিক্ষা দেখুন (কুরআনের আয়াত, অডিও, হাদিস ও কিতাব) →'
                        : 'View 2. References & Lessons (Quran Audio, Hadith & Books) →'}
                    </span>
                  </button>
                </div>
              )}

              {/* TAB 2: REFERENCES & LESSONS */}
              {activeTab === 'reference' && (
                <div className="space-y-3 animate-in fade-in duration-200 text-left">
                  {/* Sub-Navigator Filter Pills */}
                  <div className={`p-1.5 rounded-xl border flex items-center gap-1.5 overflow-x-auto scrollbar-none shadow-sm shrink-0 ${
                    isDay ? 'bg-white border-emerald-200' : 'bg-[#041a1f] border-teal-700/50'
                  }`}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveRefSection('all');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        activeRefSection === 'all'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm scale-[1.02]'
                          : isDay ? 'text-slate-700 hover:bg-slate-100' : 'text-emerald-200/80 hover:bg-white/5'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>{selectedLanguage === 'bn' ? 'সবগুলো দলিল' : 'All Docs'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRefSection('quran');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        activeRefSection === 'quran'
                          ? 'bg-emerald-600 text-white shadow-sm scale-[1.02]'
                          : isDay ? 'text-slate-700 hover:bg-slate-100' : 'text-emerald-200/80 hover:bg-white/5'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedLanguage === 'bn' ? '📖 কুরআন' : 'Quran'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRefSection('hadith');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        activeRefSection === 'hadith'
                          ? 'bg-amber-600 text-white shadow-sm scale-[1.02]'
                          : isDay ? 'text-slate-700 hover:bg-slate-100' : 'text-amber-200/80 hover:bg-white/5'
                      }`}
                    >
                      <Scroll className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedLanguage === 'bn' ? '📜 হাদিস' : 'Hadith'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRefSection('books');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        activeRefSection === 'books'
                          ? 'bg-teal-600 text-white shadow-sm scale-[1.02]'
                          : isDay ? 'text-slate-700 hover:bg-slate-100' : 'text-teal-200/80 hover:bg-white/5'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedLanguage === 'bn' ? `📚 কিতাবসমূহ (${religiousDetails.classicalBooks.length})` : `Books (${religiousDetails.classicalBooks.length})`}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRefSection('lessons');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        activeRefSection === 'lessons'
                          ? 'bg-indigo-600 text-white shadow-sm scale-[1.02]'
                          : isDay ? 'text-slate-700 hover:bg-slate-100' : 'text-indigo-200/80 hover:bg-white/5'
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedLanguage === 'bn' ? `✨ শিক্ষা (${religiousDetails.keyLessons.length})` : `Wisdom (${religiousDetails.keyLessons.length})`}</span>
                    </button>
                  </div>

                  {/* Highlight Header Banner */}
                  <div className={`p-2.5 sm:p-3 rounded-xl border flex items-center justify-between gap-2 shadow-sm ${
                    isDay
                      ? 'bg-gradient-to-r from-emerald-100/90 via-teal-50 to-emerald-100/90 border-emerald-300 text-emerald-950'
                      : 'bg-gradient-to-r from-emerald-950/95 via-teal-950/85 to-[#041a1f] border-emerald-500/40 text-emerald-50'
                  }`}>
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="p-1 rounded-lg bg-emerald-600 text-white text-xs shrink-0">
                          <Sparkles className="w-3 h-3 text-amber-300" />
                        </span>
                        <h3 className="text-[11px] sm:text-xs font-bold tracking-tight truncate">
                          {selectedLanguage === 'bn' 
                            ? 'কুরআন, হাদিস, ঐতিহাসিক কিতাব ও জীবন দর্শন' 
                            : 'Quran, Hadith, Primary Books & Lessons'}
                        </h3>
                      </div>
                      <p className={`text-[10px] sm:text-[11px] font-normal leading-relaxed truncate ${isDay ? 'text-emerald-800' : 'text-emerald-300/80'}`}>
                        {selectedLanguage === 'bn'
                          ? 'প্রতিটি ঐতিহাসিক ঘটনার পেছনে থাকা নির্ভরযোগ্য ইসলামী রেফারেন্সের পূর্ণাঙ্গ সংগ্রহ'
                          : 'Authentic Islamic references, classical historiographical sources & timeless wisdom'}
                      </p>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-emerald-600 text-white font-bold shrink-0 shadow-sm whitespace-nowrap">
                      {selectedLanguage === 'bn'
                        ? `${toBengaliDigits(religiousDetails.classicalBooks.length + 2)} টি দলিল`
                        : `${religiousDetails.classicalBooks.length + 2} Sources`}
                    </span>
                  </div>

                  {/* SECTION 1: কুরআন */}
                  {(activeRefSection === 'all' || activeRefSection === 'quran') && (
                    <div
                      className={`p-3 sm:p-3.5 rounded-xl border-2 space-y-2.5 relative shadow-sm ${
                        isDay
                          ? 'bg-gradient-to-br from-emerald-50/95 via-teal-50/50 to-white border-emerald-300 text-slate-900'
                          : 'bg-gradient-to-br from-[#041d22] via-[#072a31] to-[#021418] border-emerald-500/40 text-white'
                      }`}
                    >
                      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-1.5 ${isDay ? 'border-emerald-200' : 'border-emerald-500/25'}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <div className="p-1 rounded-md bg-emerald-600 text-white shadow-sm shrink-0">
                            <BookOpen className="w-3 h-3" />
                          </div>
                          <span className={isDay ? 'text-emerald-950 font-bold' : 'text-emerald-200 font-bold'}>
                            {selectedLanguage === 'bn' ? '১. পবিত্র কুরআনের প্রাসঙ্গিক আয়াত' : '1. Relevant Quranic Ayah'}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (isPlayingAyatAudio) {
                                if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                                  window.speechSynthesis.cancel();
                                }
                                setIsPlayingAyatAudio(false);
                              } else {
                                setIsPlayingAyatAudio(true);
                                playArabicVoice(religiousDetails.quranAyat.arabic, 'male', () => {
                                  setIsPlayingAyatAudio(false);
                                });
                              }
                              if (soundEnabled) soundHaptics.playTap();
                            }}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 cursor-pointer transition active:scale-95 shadow-sm ${
                              isPlayingAyatAudio
                                ? 'bg-amber-600 text-white ring-1 ring-amber-400'
                                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                            }`}
                          >
                            {isPlayingAyatAudio ? (
                              <>
                                <Square className="w-2.5 h-2.5 fill-current" />
                                <span>{selectedLanguage === 'bn' ? 'থামুন' : 'Stop'}</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-2.5 h-2.5" />
                                <span>{selectedLanguage === 'bn' ? 'আয়াত শুনুন' : 'Listen'}</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleCopyText(`${religiousDetails.quranAyat.arabic}\n\n${selectedLanguage === 'bn' ? religiousDetails.quranAyat.translationBn : religiousDetails.quranAyat.translationEn}\n(${religiousDetails.quranAyat.surah})`, 'quran_ref', e)}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-medium border transition flex items-center gap-1 cursor-pointer ${
                              copiedTextId === 'quran_ref'
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : isDay
                                ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                                : 'bg-[#0b333a] hover:bg-[#10434c] text-emerald-200 border-teal-700'
                            }`}
                          >
                            {copiedTextId === 'quran_ref' ? <Check className="w-2.5 h-2.5 text-white" /> : <Copy className="w-2.5 h-2.5" />}
                            <span>{copiedTextId === 'quran_ref' ? (selectedLanguage === 'bn' ? 'কপি হয়েছে' : 'Copied') : (selectedLanguage === 'bn' ? 'কপি' : 'Copy')}</span>
                          </button>
                        </div>
                      </div>

                      <div className={`p-3 rounded-lg border relative ${
                        isDay ? 'bg-white border-emerald-200 shadow-sm' : 'bg-[#011215] border-teal-600/40 shadow-inner'
                      }`}>
                        <div className="text-center pb-1 select-none">
                          <span className={`text-[9px] font-arabic tracking-wider opacity-75 ${
                            isDay ? 'text-emerald-800' : 'text-emerald-400'
                          }`}>
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                          </span>
                        </div>
                        <p dir="rtl" className={`font-arabic text-base sm:text-lg font-bold leading-[2.0] text-right select-text ${
                          isDay ? 'text-emerald-950 font-bold' : 'text-emerald-200'
                        }`}>
                          {religiousDetails.quranAyat.arabic} ۝
                        </p>
                      </div>

                      <div className={`p-2.5 rounded-lg border-l-4 border ${
                        isDay 
                          ? 'bg-emerald-50 border-emerald-200 border-l-emerald-600 shadow-sm' 
                          : 'bg-[#06242a] border-teal-700/50 border-l-emerald-400 shadow-sm'
                      }`}>
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                            isDay ? 'text-emerald-900' : 'text-emerald-300'
                          }`}>
                            <span>📖</span>
                            <span>{selectedLanguage === 'bn' ? 'পবিত্র আয়াতের ভাবানুবাদ:' : 'Meaning:'}</span>
                          </span>
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                            isDay 
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-300' 
                              : 'bg-emerald-900/60 text-emerald-200 border-emerald-500/40'
                          }`}>
                            {religiousDetails.quranAyat.surah}
                          </span>
                        </div>
                        <p className={`text-xs sm:text-[13px] leading-relaxed font-medium select-text ${
                          isDay ? 'text-slate-950' : 'text-emerald-50'
                        }`}>
                          {selectedLanguage === 'bn' ? religiousDetails.quranAyat.translationBn : religiousDetails.quranAyat.translationEn}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SECTION 2: হাদিস */}
                  {(activeRefSection === 'all' || activeRefSection === 'hadith') && (
                    <div
                      className={`p-3 sm:p-3.5 rounded-xl border-2 space-y-2.5 relative shadow-sm ${
                        isDay
                          ? 'bg-gradient-to-br from-amber-50/95 via-orange-50/40 to-white border-amber-300 text-slate-900'
                          : 'bg-gradient-to-br from-[#1d1506] via-[#291e0a] to-[#140e04] border-amber-500/40 text-white'
                      }`}
                    >
                      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-1.5 ${isDay ? 'border-amber-200' : 'border-amber-500/25'}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <div className="p-1 rounded-md bg-amber-600 text-white shadow-sm shrink-0">
                            <Scroll className="w-3 h-3" />
                          </div>
                          <span className={isDay ? 'text-amber-950 font-bold' : 'text-amber-200 font-bold'}>
                            {selectedLanguage === 'bn' ? '২. সহীহ হাদিসের প্রামাণ্য দলিল' : '2. Authentic Sahih Hadith'}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white shadow-sm">
                            {selectedLanguage === 'bn' ? '✓ সহীহ' : '✓ Sahih'}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              const hadithText = formatHonorifics(
                                selectedLanguage === 'bn' ? religiousDetails.hadith.textBn : religiousDetails.hadith.textEn,
                                selectedLanguage
                              );
                              const sourceLabel = selectedLanguage === 'bn' ? 'সূত্র:' : 'Source:';
                              handleCopyText(`${religiousDetails.hadith.arabicSnippet ? `«${religiousDetails.hadith.arabicSnippet}»\n` : ''}${hadithText}\n${sourceLabel} ${religiousDetails.hadith.source}`, 'hadith_ref', e);
                            }}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-medium border transition flex items-center gap-1 cursor-pointer ${
                              copiedTextId === 'hadith_ref'
                                ? 'bg-amber-600 text-white border-amber-600'
                                : isDay
                                ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
                                : 'bg-[#2b210e] hover:bg-[#382b13] text-amber-200 border-amber-700'
                            }`}
                          >
                            {copiedTextId === 'hadith_ref' ? <Check className="w-2.5 h-2.5 text-white" /> : <Copy className="w-2.5 h-2.5" />}
                            <span>{copiedTextId === 'hadith_ref' ? (selectedLanguage === 'bn' ? 'কপি হয়েছে' : 'Copied') : (selectedLanguage === 'bn' ? 'কপি' : 'Copy')}</span>
                          </button>
                        </div>
                      </div>

                      {religiousDetails.hadith.arabicSnippet && (
                        <div className={`p-2.5 rounded-lg border relative ${
                          isDay ? 'bg-white border-amber-200 shadow-sm' : 'bg-black/45 border-amber-700/50 shadow-inner'
                        }`}>
                          <p dir="rtl" className={`font-arabic text-sm sm:text-base font-bold text-right leading-relaxed select-text ${
                            isDay ? 'text-amber-950 font-bold' : 'text-amber-200'
                          }`}>
                            «{religiousDetails.hadith.arabicSnippet}»
                          </p>
                        </div>
                      )}

                      <div className={`p-2.5 rounded-lg border-l-4 border ${
                        isDay 
                          ? 'bg-amber-50 border-amber-200 border-l-amber-600 shadow-sm' 
                          : 'bg-[#251e0e]/90 border-amber-800/40 border-l-amber-400 shadow-sm'
                      }`}>
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                          <span className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 ${
                            isDay ? 'text-amber-900' : 'text-amber-300'
                          }`}>
                            <span>📜</span>
                            <span>{selectedLanguage === 'bn' ? 'হাদিসের মর্মার্থ:' : 'Meaning:'}</span>
                          </span>
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                            isDay 
                              ? 'bg-amber-100 text-amber-950 border-amber-300' 
                              : 'bg-amber-900/60 text-amber-200 border-amber-500/40'
                          }`}>
                            {religiousDetails.hadith.source}
                          </span>
                        </div>
                        <p className={`text-xs sm:text-[13px] leading-relaxed font-medium select-text ${
                          isDay ? 'text-slate-950' : 'text-amber-50'
                        }`}>
                          {formatHonorifics(
                            selectedLanguage === 'bn' ? religiousDetails.hadith.textBn : religiousDetails.hadith.textEn,
                            selectedLanguage
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SECTION 3: কিতাবসমূহ */}
                  {(activeRefSection === 'all' || activeRefSection === 'books') && (
                    <div
                      className={`p-3 sm:p-3.5 rounded-xl border-2 space-y-2.5 shadow-sm ${
                        isDay 
                          ? 'bg-gradient-to-br from-teal-50/95 via-sky-50/40 to-white border-teal-300 text-slate-900' 
                          : 'bg-gradient-to-br from-[#061d22] via-[#092b33] to-[#041418] border-teal-500/40 text-white'
                      }`}
                    >
                      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-1.5 ${isDay ? 'border-teal-200' : 'border-teal-700/40'}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <div className="p-1 rounded-md bg-teal-600 text-white shadow-sm shrink-0">
                            <Bookmark className="w-3 h-3" />
                          </div>
                          <span className={isDay ? 'text-teal-950 font-bold' : 'text-teal-200 font-bold'}>
                            {selectedLanguage === 'bn' ? '৩. মূল ঐতিহাসিক কিতাবসমূহ' : '3. Classical Historical Sources'}
                          </span>
                        </div>

                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border shadow-sm shrink-0 ${
                          isDay ? 'bg-teal-100 text-teal-950 border-teal-300' : 'bg-teal-900/60 text-teal-200 border-teal-500/40'
                        }`}>
                          {selectedLanguage === 'bn'
                            ? `${toBengaliDigits(religiousDetails.classicalBooks.length)} টি কিতাব`
                            : `${religiousDetails.classicalBooks.length} Books`}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2 pt-0.5">
                        {religiousDetails.classicalBooks.map((book, bIdx) => (
                          <div
                            key={bIdx}
                            className={`p-2.5 rounded-lg border flex flex-col gap-1.5 shadow-sm ${
                              isDay ? 'bg-white border-slate-200' : 'bg-[#02181d] border-teal-700/50 text-slate-100'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <span className="w-4 h-4 rounded bg-teal-600/15 text-teal-700 dark:text-teal-300 font-bold text-[10px] flex items-center justify-center shrink-0 border border-teal-500/20 mt-0.5">
                                {formatDigits(bIdx + 1, selectedLanguage)}
                              </span>
                              <h4 className={`font-bold text-xs sm:text-[13px] select-text leading-snug flex-1 ${
                                isDay ? 'text-slate-950' : 'text-emerald-200'
                              }`}>
                                {selectedLanguage === 'bn' ? book.titleBn : (book.titleEn || book.titleBn)}
                              </h4>
                            </div>

                            <div className={`pt-1 border-t flex flex-wrap items-center justify-between gap-2 text-[10px] pl-6 ${
                              isDay ? 'border-slate-100 text-slate-700' : 'border-teal-800/40 text-emerald-300/90'
                            }`}>
                              <div className="flex items-center gap-1 min-w-0">
                                <span className="shrink-0 text-slate-500">{selectedLanguage === 'bn' ? '🖋️ লেখক:' : '🖋️ Author:'}</span>
                                <strong className={`font-semibold select-text ${isDay ? 'text-slate-950' : 'text-white'}`}>
                                  {selectedLanguage === 'bn' ? book.authorBn : (book.authorEn || book.authorBn)}
                                </strong>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                                <span className={`font-mono px-1.5 py-0.5 rounded border ${
                                  isDay ? 'bg-slate-100 text-slate-800 border-slate-300' : 'bg-teal-900/60 text-emerald-300 border-teal-700/50'
                                }`}>
                                  ⏳ {selectedLanguage === 'bn' ? book.era : (book.eraEn || book.era)}
                                </span>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    const bTitle = selectedLanguage === 'bn' ? book.titleBn : (book.titleEn || book.titleBn);
                                    const bAuthor = selectedLanguage === 'bn' ? book.authorBn : (book.authorEn || book.authorBn);
                                    const bEra = selectedLanguage === 'bn' ? book.era : (book.eraEn || book.era);
                                    const copyPayload = selectedLanguage === 'bn'
                                      ? `কিতাব: ${bTitle}\nলেখক: ${bAuthor}\nযুগ: ${bEra}`
                                      : `Book: ${bTitle}\nAuthor: ${bAuthor}\nEra: ${bEra}`;
                                    handleCopyText(copyPayload, `book_${bIdx}`, e);
                                  }}
                                  className={`p-1 rounded border transition cursor-pointer ${
                                    copiedTextId === `book_${bIdx}`
                                      ? 'bg-emerald-600 text-white border-emerald-600'
                                      : isDay ? 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200' : 'bg-white/5 hover:bg-white/10 text-teal-200 border-teal-800'
                                  }`}
                                >
                                  {copiedTextId === `book_${bIdx}` ? <Check className="w-2.5 h-2.5 text-white" /> : <Copy className="w-2.5 h-2.5" />}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SECTION 4: শিক্ষা ও হিকমত */}
                  {(activeRefSection === 'all' || activeRefSection === 'lessons') && (
                    <div
                      className={`p-3 sm:p-3.5 rounded-xl border-2 space-y-2.5 relative shadow-sm ${
                        isDay 
                          ? 'bg-gradient-to-br from-emerald-50/95 via-teal-50/50 to-white border-emerald-300 text-slate-900' 
                          : 'bg-gradient-to-br from-[#07242a] via-[#0b333c] to-[#051a1e] border-emerald-400/40 text-emerald-50'
                      }`}
                    >
                      <div className={`flex flex-wrap items-center justify-between gap-2 border-b pb-1.5 ${isDay ? 'border-emerald-200' : 'border-teal-700/40'}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <div className="p-1 rounded-md bg-amber-500 text-white shadow-sm shrink-0">
                            <Sparkles className="w-3 h-3" />
                          </div>
                          <span className={isDay ? 'text-emerald-950 font-bold' : 'text-emerald-200 font-bold'}>
                            {selectedLanguage === 'bn' ? '৪. মূল শিক্ষণীয় বিষয় ও হিকমত' : '4. Key Lessons & Wisdom'}
                          </span>
                        </div>

                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border shadow-sm shrink-0 ${
                          isDay ? 'bg-emerald-100 text-emerald-950 border-emerald-300' : 'bg-emerald-900/60 text-emerald-200 border-emerald-500/40'
                        }`}>
                          {selectedLanguage === 'bn'
                            ? `${toBengaliDigits(religiousDetails.keyLessons.length)} টি শিক্ষা`
                            : `${religiousDetails.keyLessons.length} Lessons`}
                        </span>
                      </div>

                      <div className="space-y-1.5 pt-0.5">
                        {religiousDetails.keyLessons.map((lesson, lIdx) => (
                          <div
                            key={lIdx}
                            className={`p-2.5 rounded-lg border flex items-start gap-2 shadow-sm ${
                              isDay ? 'bg-white border-slate-200' : 'bg-[#031d22] border-teal-700/40 text-emerald-100'
                            }`}
                          >
                            <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-[10px] flex items-center justify-center shrink-0 border border-amber-500/30 mt-0.5">
                              {formatDigits(lIdx + 1, selectedLanguage)}
                            </span>
                            <p className={`text-xs sm:text-[13px] font-medium leading-relaxed select-text flex-1 ${
                              isDay ? 'text-slate-950' : 'text-emerald-50'
                            }`}>
                              {formatHonorifics(lesson, selectedLanguage)}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Quote Card */}
                      <div className={`mt-2 p-3 rounded-lg border relative overflow-hidden shadow-sm ${
                        isDay 
                          ? 'border-amber-400/70 bg-gradient-to-r from-amber-50/90 via-yellow-50/50 to-amber-50/90 text-amber-950' 
                          : 'border-amber-400/50 bg-gradient-to-r from-[#1e1606] via-[#2a1e08] to-[#150f03] text-amber-100'
                      }`}>
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            <Quote className="w-3 h-3 fill-current shrink-0" />
                            <span>{selectedLanguage === 'bn' ? 'চিরন্তন জীবন দর্শন ও হিকমত:' : 'Timeless Wisdom & Reflection:'}</span>
                          </span>

                          <button
                            type="button"
                            onClick={(e) => handleCopyText(`“${formatHonorifics(religiousDetails.spiritualTakeaway, selectedLanguage)}”`, 'quote_ref', e)}
                            className={`p-1 rounded border transition cursor-pointer text-[10px] flex items-center gap-1 shrink-0 ${
                              copiedTextId === 'quote_ref'
                                ? 'bg-amber-600 text-white border-amber-600'
                                : isDay ? 'bg-white text-slate-800 border-amber-300' : 'bg-black/30 text-amber-200 border-amber-700/50'
                            }`}
                          >
                            {copiedTextId === 'quote_ref' ? <Check className="w-2.5 h-2.5 text-white" /> : <Copy className="w-2.5 h-2.5" />}
                            <span>{copiedTextId === 'quote_ref' ? (selectedLanguage === 'bn' ? 'কপি হয়েছে' : 'Copied') : (selectedLanguage === 'bn' ? 'কপি' : 'Copy')}</span>
                          </button>
                        </div>

                        <p className={`italic leading-relaxed select-text font-bold text-xs sm:text-[13px] ${
                          isDay ? 'text-slate-950' : 'text-amber-100'
                        }`}>
                          “{formatHonorifics(religiousDetails.spiritualTakeaway, selectedLanguage)}”
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Switch back to Tab 1 CTA */}
                  <div className="pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('story');
                        if (soundEnabled) soundHaptics.playTap();
                      }}
                      className={`w-full py-2.5 px-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition active:scale-98 shadow-sm ${
                        isDay
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                          : 'bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-200 border-emerald-700'
                      }`}
                    >
                      <span>←</span>
                      <span>{selectedLanguage === 'bn' ? '১. ইতিহাস ও মূল বিবরণে ফিরে যান' : 'Back to 1. History & Story'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* VERTICAL STEPPER SCROLLBAR (AS IN PIC 2) */}
            <div className={`hidden sm:flex w-4 sm:w-5 shrink-0 flex-col items-center justify-between py-1 border-l select-none ${
              isDay ? 'border-slate-200 bg-slate-100/70' : 'border-teal-900/60 bg-black/40'
            }`}>
              {/* Up Arrow Button */}
              <button
                type="button"
                onClick={scrollUp}
                className={`w-full py-1.5 flex items-center justify-center cursor-pointer transition active:scale-90 ${
                  canScrollUp
                    ? isDay ? 'text-slate-700 hover:bg-slate-200/70' : 'text-emerald-300 hover:bg-white/10'
                    : 'opacity-25 cursor-default text-slate-400'
                }`}
                title={selectedLanguage === 'bn' ? 'উপরে স্ক্রল করুন' : 'Scroll Up'}
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>

              {/* Visual Track & Draggable Thumb */}
              <div
                onClick={handleTrackClick}
                className={`w-2 flex-1 rounded-full my-1 cursor-pointer relative overflow-hidden ${
                  isDay ? 'bg-slate-300/80 hover:bg-slate-300' : 'bg-teal-950/80 hover:bg-teal-900'
                }`}
                title={selectedLanguage === 'bn' ? 'স্ক্রল বার' : 'Scroll bar'}
              >
                <div
                  className={`w-full rounded-full absolute left-0 right-0 transition-all duration-75 ${
                    isDay ? 'bg-slate-600 hover:bg-slate-700' : 'bg-emerald-500 hover:bg-emerald-400'
                  }`}
                  style={{
                    height: `${scrollThumbHeightPct}%`,
                    top: `${scrollThumbTopPct}%`,
                  }}
                />
              </div>

              {/* Down Arrow Button */}
              <button
                type="button"
                onClick={scrollDown}
                className={`w-full py-1.5 flex items-center justify-center cursor-pointer transition active:scale-90 ${
                  canScrollDown
                    ? isDay ? 'text-slate-700 hover:bg-slate-200/70' : 'text-emerald-300 hover:bg-white/10'
                    : 'opacity-25 cursor-default text-slate-400'
                }`}
                title={selectedLanguage === 'bn' ? 'নিচে স্ক্রল করুন' : 'Scroll Down'}
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* DOCKED BOTTOM EVENT NAVIGATION BAR */}
          <div className={`shrink-0 px-3.5 py-2 border-t flex items-center justify-between gap-2 ${
            isDay ? 'border-slate-100 bg-slate-50/80' : 'border-teal-900/40 bg-[#04171c]/90'
          }`}>
            <button
              type="button"
              onClick={handlePrev}
              disabled={!hasPrev}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                !hasPrev
                  ? 'opacity-35 cursor-not-allowed bg-slate-100 border-slate-200 text-slate-400'
                  : isDay
                  ? 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800 active:scale-95'
                  : 'bg-[#0d343c] hover:bg-[#12444e] border-[#154d58] text-emerald-200 active:scale-95'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{selectedLanguage === 'bn' ? 'পূর্ববর্তী' : 'Prev'}</span>
            </button>

            {/* Event Counter Badge */}
            <div className={`text-[11px] font-mono font-black px-2.5 py-1 rounded-lg border ${
              isDay 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800' 
                : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
            }`}>
              {formatDigits(currentIndex + 1, selectedLanguage)} / {formatDigits(ISLAMIC_HISTORY_EVENTS.length, selectedLanguage)}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={!hasNext}
              className={`py-2 px-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1 cursor-pointer shadow-md border ${
                !hasNext
                  ? 'opacity-35 cursor-not-allowed bg-slate-100 border-slate-200 text-slate-400'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white border-transparent active:scale-95 shadow-emerald-500/20'
              }`}
            >
              <span>{selectedLanguage === 'bn' ? 'পরবর্তী ঘটনা' : 'Next'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
      </div>

      {/* 4. IN-FLOW TIMELINE CONTROLLER DECK - ALWAYS ACCESSIBLE WITHOUT OBSCURING ANYTHING */}
      <div id="full-timeline-deck" className="w-full pt-2">
        {renderTimelineDeck(false)}
      </div>

      {/* 5. MOBILE FLOATING MINI-PLAYER HUD (Visible strictly on mobile screens, height only ~48px) */}
      <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40 transition-all duration-300">
        <div
          className={`px-3 py-2 rounded-2xl border shadow-2xl backdrop-blur-2xl flex items-center justify-between gap-2 ${
            isDay
              ? 'bg-white/95 border-emerald-300 shadow-[0_8px_30px_rgba(0,103,71,0.25)] text-slate-900'
              : 'bg-[#04151a]/95 border-teal-500/40 shadow-[0_8px_30px_rgba(0,0,0,0.9)] text-white'
          }`}
        >
          {/* Play/Pause & Step Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!hasPrev}
              className={`w-7 h-7 rounded-full flex items-center justify-center border cursor-pointer active:scale-90 ${
                !hasPrev
                  ? 'opacity-30 border-transparent text-slate-400'
                  : isDay ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-[#08262d] border-teal-500/25 text-teal-200'
              }`}
              title={selectedLanguage === 'bn' ? 'পূর্ববর্তী' : 'Prev'}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md active:scale-90 cursor-pointer ${
                isPlaying
                  ? 'bg-gradient-to-tr from-amber-600 to-yellow-500 ring-2 ring-amber-400/40'
                  : 'bg-gradient-to-tr from-emerald-600 to-teal-500 ring-2 ring-emerald-400/30'
              }`}
              title={
                isPlaying
                  ? selectedLanguage === 'bn' ? 'বিরতি দিন' : 'Pause'
                  : selectedLanguage === 'bn' ? 'প্লে করুন' : 'Play'
              }
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!hasNext}
              className={`w-7 h-7 rounded-full flex items-center justify-center border cursor-pointer active:scale-90 ${
                !hasNext
                  ? 'opacity-30 border-transparent text-slate-400'
                  : isDay ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-[#08262d] border-teal-500/25 text-teal-200'
              }`}
              title={selectedLanguage === 'bn' ? 'পরবর্তী' : 'Next'}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Current Event Info */}
          <div
            onClick={() => {
              document.getElementById('full-timeline-deck')?.scrollIntoView({ behavior: 'smooth' });
              if (soundEnabled) soundHaptics.playTap();
            }}
            className="flex-1 min-w-0 cursor-pointer text-left pl-1"
          >
            <div className="flex items-center gap-1 text-[9px] font-mono font-bold text-amber-600 dark:text-amber-400">
              <span>{formatYearSuffix(activeEvent.y, selectedLanguage)}</span>
              <span>•</span>
              <span className="truncate">{getLangText(activeEvent.p, selectedLanguage)}</span>
            </div>
            <div className="text-[11px] font-black truncate leading-tight text-slate-900 dark:text-white">
              {formattedTitle}
            </div>
          </div>

          {/* Jump to Full Timeline */}
          <button
            type="button"
            onClick={() => {
              document.getElementById('full-timeline-deck')?.scrollIntoView({ behavior: 'smooth' });
              if (soundEnabled) soundHaptics.playTap();
            }}
            className="px-2.5 py-1.5 rounded-xl text-[10px] font-black bg-gradient-to-r from-emerald-600 to-teal-600 text-white shrink-0 shadow flex items-center gap-1 active:scale-95 cursor-pointer"
          >
            <span>🎛️</span>
            <span>{selectedLanguage === 'bn' ? 'টাইমলাইন' : 'Deck'}</span>
          </button>
        </div>
      </div>

      <ContentShareModal
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        content={shareModalContent}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareModalFocus}
      />
    </div>
  );
};
