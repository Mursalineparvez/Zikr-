import React, { useState, useMemo, useRef } from 'react';
import { copyToClipboard } from '../utils/clipboard';
import {
  GENEALOGY_BRANCHES,
  INTERMARRIAGE_HIGHLIGHTS,
  GenealogyPerson,
  PersonRole,
} from '../data/genealogyData';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  Sparkles,
  Search,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Copy,
  Check,
  Info,
  Award,
  Flame,
  Layers,
  Heart,
  X,
  Share2,
} from 'lucide-react';
import { soundHaptics } from '../utils/audioHaptics';
import { useBackLayer } from '../utils/backNavigation';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';

interface GenealogyChartViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  onSelectSahabaBio?: (sahabaId: string) => void;
}

export const GenealogyChartView: React.FC<GenealogyChartViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  onSelectSahabaBio,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [activeViewMode, setActiveViewMode] = useState<'chart' | 'tree' | 'marriages'>('chart');
  const [chartScale, setChartScale] = useState<number>(1);
  const [selectedPersonModal, setSelectedPersonModal] = useState<GenealogyPerson | null>(null);
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');
  const chartCanvasRef = useRef<HTMLDivElement | null>(null);
  useBackLayer(Boolean(selectedPersonModal), () => setSelectedPersonModal(null), 'genealogy-person');
  useBackLayer(Boolean(shareModalContent), () => setShareModalContent(null), 'genealogy-share-modal');
  const [copiedNote, setCopiedNote] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [expandedNodeIds, setExpandedNodeIds] = useState<Record<string, boolean>>({
    prophet_muhammad: true,
    fatima_al_zahra: true,
    abu_bakr_as_siddiq: true,
    umar_bin_khattab: true,
    uthman_bin_affan: true,
    ali_bin_abi_talib: true,
    imams_root: true,
  });

  const toggleNodeExpand = (id: string) => {
    setExpandedNodeIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    if (soundEnabled) soundHaptics.playTap();
  };

  // Zoom handlers for flowchart diagram
  const handleZoomIn = () => {
    setChartScale((prev) => Math.min(1.4, prev + 0.1));
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleZoomOut = () => {
    setChartScale((prev) => Math.max(0.7, prev - 0.1));
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleResetZoom = () => {
    setChartScale(1);
    if (soundEnabled) soundHaptics.playTap();
  };

  const handleCopyGenealogySummary = () => {
    const summaryText = isBn
      ? `🌳 প্রামাণিক শাজারা শরীফ — আহলে বাইত ও সাহাবিগণের বংশলতিকা চার্ট\n\nরঙের নির্দেশিকা:\n🔴 লাল ওভাল: আহলে বাইত (Ahl al-Bayt)\n🟢 সবুজ ওভাল: সাহাবায়ে কেরাম (Sahabi RA)\n🔵 নীল ওভাল: তাবেয়ী ও পরবর্তী সন্তানগণ (Tabi'i)\n\nউৎস: সহিহ হাদিস, সীরাতে ইবনে হিশাম ও হায়াতুস সাহাবাহ সংকলন।`
      : `🌳 Authentic Lineage & Genealogy Chart of Ahl al-Bayt & Sahaba\n\nColor Legend:\n🔴 Red Oval: Ahl al-Bayt\n🟢 Green Oval: Sahaba (RA)\n🔵 Blue Oval: Tabi'in & Descendants\n\nSource: Sahih Hadith, Sirah Ibn Hisham & Hayatus Sahaba.`;

    void copyToClipboard(summaryText);
    setCopiedNote(true);
    if (soundEnabled) soundHaptics.playTargetChime();
    setTimeout(() => setCopiedNote(false), 2000);
  };

  const openGenealogyShare = (focus: 'share' | 'download') => {
    if (soundEnabled) soundHaptics.playTap();
    const branchSections = GENEALOGY_BRANCHES.map((branch, idx) => {
      const lines: string[] = [
        `${idx + 1}. ${isBn ? branch.titleBn : branch.titleEn}`,
        `   ${isBn ? branch.descriptionBn : branch.descriptionEn}`,
      ];
      const walk = (p: GenealogyPerson, depth = 0) => {
        const indent = '   '.repeat(depth + 1);
        const roleTag = p.role === 'ahl_al_bayt' ? (isBn ? 'আহলে বাইত' : 'Ahl al-Bayt') : p.role === 'sahabi' ? (isBn ? 'সাহাবি' : 'Sahabi') : (isBn ? 'তাবেয়ী' : 'Tabi\'i');
        lines.push(`${indent}• ${isBn ? p.nameBn : p.nameEn} (${p.nameAr}) [${roleTag}]`);
        if (p.spouseBn || p.spouseEn) {
          lines.push(`${indent}  ${isBn ? 'বিবাহ' : 'Spouse'}: ${isBn ? p.spouseBn : p.spouseEn}`);
        }
        if (p.relationNoteBn || p.relationNoteEn) {
          lines.push(`${indent}  ${isBn ? p.relationNoteBn : p.relationNoteEn}`);
        }
        if (p.detailsBn || p.detailsEn) {
          lines.push(`${indent}  ${isBn ? p.detailsBn : p.detailsEn}`);
        }
        if (p.children) p.children.forEach((c) => walk(c, depth + 1));
      };
      walk(branch.headPerson, 0);
      return lines.join('\n');
    });

    const marriageLines = INTERMARRIAGE_HIGHLIGHTS.map(
      (m, i) => `${i + 1}. ${isBn ? m.titleBn : m.titleEn}\n   ${isBn ? m.descBn : m.descEn}`
    );

    setShareModalFocus(focus);
    setShareModalContent({
      id: 'ahl-al-bayt-sahaba-genealogy-chart',
      badge: isBn ? 'প্রামাণিক শাজারা শরীফ' : 'Sacred Genealogy Chart',
      title: isBn
        ? 'আহলে বাইত ও চার খলিফায়ে রাশেদীনের পবিত্র বংশলতিকা ও বন্ধন'
        : 'Sacred Lineage & Bonds of Ahl al-Bayt & Rashidun Caliphs',
      subtitle: 'أنساب أهل البيت والخلفاء الراشدين رضوان الله عليهم',
      arabic: 'قُل لَّا أَسْأَلُكُمْ عَلَيْهِ أَجْرًا إِلَّا الْمَوَدَّةَ فِي الْقُرْبَىٰ',
      body: isBn
        ? 'পবিত্র সিরাত ও রিজাল গ্রন্থাবলি অনুযায়ী নাবী করীম (ﷺ), হযরত আবু বকর, হযরত উমর, হযরত উসমান এবং হযরত আলী (রা.)-এর পবিত্র পরিবারগুলোর বংশলতিকা ও ঐতিহাসিক ৪টি আন্তঃবিবাহ বন্ধন।'
        : 'Authenticated genealogical chart showing the bonds, lineage, and 4 major intermarriages between Prophet Muhammad ﷺ, Abu Bakr, Umar, Uthman, and Ali (RA).',
      fullDocumentText: [
        ...branchSections,
        '',
        `❖ ${isBn ? 'সাহাবি ও আহলে বাইতের ঐতিহাসিক ৪টি বিবাহ বন্ধন' : '4 Major Intermarriages'}`,
        ...marriageLines,
      ].join('\n\n'),
      reference: isBn
        ? 'সহীহ আল-বুখারী · সহীহ মুসলিম · সীরাতে ইবনে হিশাম · হায়াতুস সাহাবাহ · আল-বিদায়া ওয়ান নিহায়া'
        : 'Sahih Bukhari · Sahih Muslim · Sirah Ibn Hisham · Hayatus Sahaba',
      fileNamePrefix: 'ZikrPlus-AhlAlBayt-Sahaba-Genealogy',
    });
  };

  const openPersonShare = (person: GenealogyPerson, focus: 'share' | 'download') => {
    if (soundEnabled) soundHaptics.playTap();
    const roleLabel =
      person.role === 'ahl_al_bayt'
        ? isBn ? 'আহলে বাইত' : 'Ahl al-Bayt'
        : person.role === 'sahabi'
        ? isBn ? 'সাহাবি (রা.)' : 'Sahabi (RA)'
        : isBn ? 'তাবেয়ী (রহ.)' : "Tabi'i (RH)";

    const parts = [
      `${isBn ? 'মর্যাদা' : 'Rank'}: ${roleLabel}`,
      ...(person.relationNoteBn || person.relationNoteEn ? [`${isBn ? 'পরিচয়' : 'Relation'}: ${isBn ? person.relationNoteBn : person.relationNoteEn}`] : []),
      ...(person.spouseBn || person.spouseEn ? [`${isBn ? 'বিবাহ' : 'Married'}: ${isBn ? person.spouseBn : person.spouseEn}`] : []),
      ...(person.detailsBn || person.detailsEn ? ['', isBn ? person.detailsBn : person.detailsEn] : []),
    ];

    setShareModalFocus(focus);
    setShareModalContent({
      id: `genealogy-person-${person.id}`,
      badge: roleLabel,
      title: isBn ? person.nameBn : person.nameEn,
      subtitle: person.nameAr,
      arabic: person.nameAr,
      body: (isBn ? person.detailsBn : person.detailsEn) || (isBn ? person.relationNoteBn : person.relationNoteEn) || '',
      fullDocumentText: parts.join('\n'),
      reference: isBn ? 'সহীহ হাদিস, সীরাতে ইবনে হিশাম ও হায়াতুস সাহাবাহ' : 'Sahih Hadith, Sirah Ibn Hisham & Hayatus Sahaba',
      fileNamePrefix: `ZikrPlus-Lineage-${person.id}`,
    });
  };

  // Helper function for pill style matching the chart legend
  const getPillStyle = (role: PersonRole) => {
    switch (role) {
      case 'ahl_al_bayt':
        return {
          bg: 'bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white border-red-400 shadow-red-900/50',
          indicator: 'bg-red-500',
          label: isBn ? 'আহলে বাইত' : 'Ahl al-Bayt',
          badgeBg: isDay ? 'bg-red-100 text-red-900 border-red-300' : 'bg-red-500/20 text-red-200 border-red-500/35',
        };
      case 'sahabi':
        return {
          bg: 'bg-gradient-to-r from-emerald-600 via-green-600 to-teal-700 text-white border-emerald-400 shadow-emerald-900/50',
          indicator: 'bg-emerald-500',
          label: isBn ? 'সাহাবি (রা.)' : 'Sahabi (RA)',
          badgeBg: isDay ? 'bg-emerald-100 text-emerald-950 border-emerald-300' : 'bg-emerald-500/20 text-emerald-200 border-emerald-500/35',
        };
      case 'tabii':
      default:
        return {
          bg: 'bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 text-white border-cyan-400 shadow-cyan-900/50',
          indicator: 'bg-cyan-500',
          label: isBn ? 'তাবেয়ী (রহ.)' : 'Tabi\'i (RH)',
          badgeBg: isDay ? 'bg-cyan-100 text-cyan-900 border-cyan-300' : 'bg-cyan-500/20 text-cyan-200 border-cyan-500/35',
        };
    }
  };

  // Individual Oval Node component as depicted in the diagram
  const RenderChartPillNode: React.FC<{
    person: GenealogyPerson;
    subNoteBn?: string;
    subNoteEn?: string;
    onClick?: () => void;
  }> = ({ person, subNoteBn, subNoteEn, onClick }) => {
    const pill = getPillStyle(person.role);
    const displayName = isBn ? person.nameBn : person.nameEn;
    const spouseName = isBn ? person.spouseBn : person.spouseEn;
    const relationNote = isBn ? person.relationNoteBn : person.relationNoteEn;

    return (
      <div className="flex flex-col items-center justify-center text-center group cursor-pointer my-1 px-1">
        <button
          type="button"
          onClick={() => {
            if (onClick) onClick();
            else setSelectedPersonModal(person);
            if (soundEnabled) soundHaptics.playTap();
          }}
          className={`px-3.5 sm:px-4 py-1.5 rounded-full border-2 text-xs sm:text-sm font-black transition-all duration-300 transform group-hover:scale-105 shadow-lg flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-95 ${pill.bg}`}
          title={`${displayName} (${person.nameAr})`}
        >
          <span className="font-arabic font-extrabold dir-rtl tracking-wide">{person.nameAr}</span>
          <span className="text-[10px] font-semibold opacity-90 hidden sm:inline">({displayName})</span>
        </button>

        {person.isMartyrKarbala && (
          <span className="mt-0.5 px-2 py-0.2 rounded-full text-[9px] font-black bg-red-800 text-red-100 border border-red-400 flex items-center gap-0.5 animate-pulse shadow-sm">
            🗡️ {isBn ? 'কারবালায় শহীদ' : 'Martyred at Karbala'}
          </span>
        )}

        {(subNoteBn || spouseName || relationNote) && (
          <span className="text-[9.5px] font-bold text-amber-600 dark:text-amber-300 max-w-[140px] leading-tight mt-0.5 truncate">
            {spouseName ? `💍 ${spouseName}` : relationNote}
          </span>
        )}
      </div>
    );
  };

  // Filtered branches for search
  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GENEALOGY_BRANCHES;

    return GENEALOGY_BRANCHES.filter((branch) => {
      let matches = false;
      const traverse = (p: GenealogyPerson) => {
        if (
          p.nameBn.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.nameAr.includes(q) ||
          (p.relationNoteBn && p.relationNoteBn.toLowerCase().includes(q)) ||
          (p.relationNoteEn && p.relationNoteEn.toLowerCase().includes(q))
        ) {
          matches = true;
        }
        if (p.children) p.children.forEach(traverse);
      };
      traverse(branch.headPerson);
      return matches;
    });
  }, [searchQuery]);

  return (
    <div className={`w-full space-y-5 animate-in fade-in duration-300 ${isBn ? 'font-bengali' : 'font-sans'}`}>
      
      {/* 1. Simple Flat Genealogy Header */}
      <div
        className={`pb-4 border-b transition-colors ${
          isDay ? 'border-[#dcebe8] text-slate-900' : 'border-[#163640] text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <div
            className={`inline-flex items-center gap-1.5 text-xs font-black min-w-0 flex-1 ${
              isDay ? 'text-amber-700' : 'text-amber-300'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="truncate">
              {isBn
                ? 'প্রামাণিক সচিত্র শাজারা শরীফ • আহলে বাইত ও সাহাবিগণের বংশলতিকা'
                : 'Authentic Lineage & Genealogy • Ahl al-Bayt & Sahaba'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => openGenealogyShare('share')}
              onDownload={() => openGenealogyShare('download')}
            />
            <button
              type="button"
              onClick={handleCopyGenealogySummary}
              className={`px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer active:scale-95 whitespace-nowrap shrink-0 ${
                copiedNote
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : isDay
                  ? 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                  : 'bg-[#0a2328] hover:bg-[#11333a] text-teal-200 border-[#16444e]'
              }`}
            >
              {copiedNote ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" /> : <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              <span className="hidden sm:inline">{copiedNote ? (isBn ? 'কপি হয়েছে' : 'Copied') : (isBn ? 'সংক্ষেপ কপি' : 'Copy Summary')}</span>
              <span className="sm:hidden">{copiedNote ? (isBn ? 'কপি ✓' : 'Copied') : (isBn ? 'কপি' : 'Copy')}</span>
            </button>
          </div>
        </div>

        <h2 className={`text-lg sm:text-2xl font-black leading-snug mb-1 ${isDay ? 'text-[#006A4E]' : 'text-amber-400'}`}>
          {isBn
            ? 'আহলে বাইত ও চার খলিফায়ে রাশেদীনের পবিত্র বংশলতিকা ও বন্ধন'
            : 'Sacred Lineage & Bonds of Ahl al-Bayt & Rashidun Caliphs'}
        </h2>
        <p className={`text-xs sm:text-sm leading-relaxed font-medium max-w-4xl ${
          isDay ? 'text-slate-600' : 'text-slate-200'
        }`}>
          {isBn
            ? 'পবিত্র সিরাত গ্রন্থাবলি অনুযায়ী নাবী করীম (ﷺ), হযরত আবু বকর, হযরত উমর, হযরত উসমান এবং হযরত আলী (রা.)-এর পরিবারগুলোর মধ্যে ছিল সর্বোচ্চ ভালোবাসা ও অসংখ্য আন্তঃবিবাহের প্রামাণিক সম্পর্ক।'
            : 'Based on authentic Sirah literature, demonstrating the deep mutual love, affection, and intermarriages between the Prophet ﷺ, Abu Bakr, Umar, Uthman, and Ali (RA).'}
        </p>

        {/* View Switcher & Zoom Toolbar */}
        <div className={`pt-3.5 border-t mt-3.5 flex items-center justify-between gap-2 ${isDay ? 'border-slate-200/80' : 'border-white/10'}`}>
          {/* View Toggles */}
          <div className={`flex items-center gap-1 p-1 rounded-2xl border overflow-x-auto scrollbar-none min-w-0 flex-1 ${
            isDay ? 'bg-slate-100 border-slate-200' : 'bg-[#081c20] border-[#163640]'
          }`}>
            <button
              type="button"
              onClick={() => {
                setActiveViewMode('chart');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                activeViewMode === 'chart'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : isDay ? 'text-slate-600 hover:text-slate-900' : 'text-amber-200/80 hover:text-white'
              }`}
            >
              <span>📊</span>
              <span>{isBn ? 'চিত্ররূপ চার্ট ডায়াগ্রাম' : 'Visual Diagram Chart'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveViewMode('tree');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                activeViewMode === 'tree'
                  ? 'bg-[#006747] text-white shadow-xs'
                  : isDay ? 'text-slate-600 hover:text-slate-900' : 'text-teal-200/80 hover:text-white'
              }`}
            >
              <span>🌳</span>
              <span>{isBn ? 'পরিবার ফ্যামিলি ট্রি' : 'Family Tree List'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveViewMode('marriages');
                if (soundEnabled) soundHaptics.playTap();
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                activeViewMode === 'marriages'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : isDay ? 'text-slate-600 hover:text-slate-900' : 'text-rose-200/80 hover:text-white'
              }`}
            >
              <span>💍</span>
              <span>{isBn ? 'পবিত্র ৪টি বিবাহ বন্ধন' : '4 Major Intermarriages'}</span>
            </button>
          </div>

          {/* Compact Search Icon for Tree View */}
          {activeViewMode === 'tree' && (
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setIsSearchOpen((prev) => {
                  if (prev && searchQuery) setSearchQuery('');
                  return !prev;
                });
              }}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                isSearchOpen || searchQuery
                  ? isDay
                    ? 'bg-[#006A4E] border-[#006A4E] text-white'
                    : 'bg-emerald-600 border-emerald-500 text-white'
                  : isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-[#006A4E]'
                  : 'bg-[#081c20] border-[#163640] text-emerald-300 hover:border-emerald-500'
              }`}
              title={isBn ? 'বংশলতিকায় খুঁজুন' : 'Search in genealogy'}
              aria-label={isBn ? 'বংশলতিকায় খুঁজুন' : 'Search in genealogy'}
            >
              {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>
          )}

          {/* Zoom Controls for Chart View */}
          {activeViewMode === 'chart' && (
            <div
              className={`flex items-center gap-1 p-1 rounded-2xl border ${
                isDay ? 'bg-slate-100 border-slate-200' : 'bg-[#081c20] border-amber-500/30'
              }`}
            >
              <button
                type="button"
                onClick={handleZoomIn}
                className={`p-1.5 rounded-xl transition cursor-pointer ${
                  isDay ? 'hover:bg-white text-amber-700' : 'hover:bg-white/15 text-amber-300'
                }`}
                title={isBn ? 'জুম ইন (+)' : 'Zoom In (+)'}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                className={`p-1.5 rounded-xl transition cursor-pointer ${
                  isDay ? 'hover:bg-white text-amber-700' : 'hover:bg-white/15 text-amber-300'
                }`}
                title={isBn ? 'জুম আউট (-)' : 'Zoom Out (-)'}
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                className={`p-1.5 rounded-xl transition cursor-pointer ${
                  isDay ? 'hover:bg-white text-amber-700' : 'hover:bg-white/15 text-amber-300'
                }`}
                title={isBn ? 'জুম রিসেট' : 'Reset Zoom'}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <span
                className={`text-[10px] font-mono font-bold px-2 ${
                  isDay ? 'text-amber-800' : 'text-amber-300'
                }`}
              >
                {Math.round(chartScale * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. MAIN FLOWCHART DIAGRAM VIEW (EXACTLY MATCHING THE PICTURE STRUCTURE & DYNAMIC LANGUAGE) */}
      {activeViewMode === 'chart' && (
        <div className="space-y-6">
          
          {/* Scrollable Flowchart Canvas Container */}
          <div className={`w-full overflow-x-auto scrollbar-thin p-4 sm:p-6 rounded-3xl border shadow-2xl transition-all duration-300 relative ${
            isDay ? 'bg-amber-50/50 border-amber-300/80' : 'bg-[#041216] border-amber-500/30'
          }`}>
            
            <div
              ref={chartCanvasRef}
              className="min-w-[800px] sm:min-w-[980px] space-y-8 transition-transform duration-200 origin-top-left"
              style={{ transform: `scale(${chartScale})` }}
            >
              
              {/* ========================================================================= */}
              {/* SECTION 1: PROPHET MUHAMMAD (ﷺ) CHILDREN (أولاد الرسول العربي مُحَمَّد) */}
              {/* ========================================================================= */}
              <div className="space-y-4 text-center">
                {/* Red Master Header Banner */}
                <div className="w-full py-2.5 px-6 rounded-2xl bg-gradient-to-r from-red-800 via-rose-700 to-red-800 text-white border-2 border-red-400 shadow-xl flex items-center justify-center gap-2">
                  <span className="text-xl">🕋</span>
                  <h3 className="text-lg sm:text-xl font-black font-arabic tracking-wide">
                    أولاد الرسول العربي مُحَمَّد ﷺ
                  </h3>
                  <span className="text-xs font-bold opacity-95">
                    ({isBn ? 'আওলাদে রাসুলুল্লাহ মুহাম্মদ ﷺ' : 'Children of Prophet Muhammad ﷺ'})
                  </span>
                </div>

                {/* Connecting SVG Stem Line */}
                <div className="flex justify-center -my-2">
                  <div className="w-0.5 h-6 bg-red-500" />
                </div>

                {/* Horizontal Branching Bar */}
                <div className="w-[92%] mx-auto h-0.5 bg-red-500 relative">
                  <div className="absolute left-0 top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[16%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[33%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[50%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[66%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[83%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute right-0 top-0 w-0.5 h-4 bg-red-500" />
                </div>

                {/* 7 Children Oval Pills Row */}
                <div className="grid grid-cols-7 gap-1 pt-3">
                  {/* 1. Al-Qasim */}
                  <RenderChartPillNode
                    person={{
                      id: 'al_qasim',
                      nameBn: 'আল-কাসিম (রা.)',
                      nameEn: 'Al-Qasim (RA)',
                      nameAr: 'القاسم',
                      role: 'sahabi',
                      relationNoteBn: 'প্রথম সন্তান',
                      relationNoteEn: 'Firstborn son',
                    }}
                  />

                  {/* 2. Zainab */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode
                      person={{
                        id: 'zainab_bint_muhammad',
                        nameBn: 'জায়নাব (রা.)',
                        nameEn: 'Zainab (RA)',
                        nameAr: 'زينب',
                        role: 'ahl_al_bayt',
                        spouseBn: 'أبو العاص بن الربيع الأموي',
                        spouseEn: 'Abul-As bin Al-Rabi',
                      }}
                    />
                    <div className="w-0.5 h-3 bg-red-500/60" />
                    <div className="text-[9px] font-bold text-slate-500 dark:text-slate-400">
                      زوجها: أبو العاص بن الربيع
                    </div>
                    {/* Children of Zainab */}
                    <div className="flex gap-1 mt-1">
                      <RenderChartPillNode
                        person={{
                          id: 'ali_bin_abul_as',
                          nameBn: 'আলী',
                          nameEn: 'Ali',
                          nameAr: 'علي',
                          role: 'sahabi',
                        }}
                      />
                      <RenderChartPillNode
                        person={{
                          id: 'umamah_bint_abul_as',
                          nameBn: 'উমামাহ',
                          nameEn: 'Umamah',
                          nameAr: 'أمامة',
                          role: 'sahabi',
                          spouseBn: 'علي بن أبي طالب (بعد وفاة فاطمة)',
                          spouseEn: 'Ali bin Abi Talib (RA)',
                        }}
                      />
                    </div>
                  </div>

                  {/* 3. Abdullah */}
                  <RenderChartPillNode
                    person={{
                      id: 'abdullah_bin_muhammad',
                      nameBn: 'عبد الله',
                      nameEn: 'Abdullah',
                      nameAr: 'عبد الله',
                      role: 'sahabi',
                      relationNoteBn: 'আত-তৈয়্যিব ও আত-তহির',
                      relationNoteEn: 'At-Tayyib & At-Tahir',
                    }}
                  />

                  {/* 4. Ruqayyah */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode
                      person={{
                        id: 'ruqayyah_bint_muhammad',
                        nameBn: 'রুকাইয়াহ (রা.)',
                        nameEn: 'Ruqayyah (RA)',
                        nameAr: 'رُقَيَّة',
                        role: 'ahl_al_bayt',
                        spouseBn: 'عثمان بن عفان',
                        spouseEn: 'Uthman bin Affan (RA)',
                      }}
                    />
                    <div className="text-[9px] font-bold text-amber-600 dark:text-amber-400 mt-1">
                      تزوّجها: عثمان بن عفان
                    </div>
                  </div>

                  {/* 5. Umay Kulthum */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode
                      person={{
                        id: 'umay_kulthum_bint_muhammad',
                        nameBn: 'উম্মে কুলসুম (রা.)',
                        nameEn: 'Umay Kulthum (RA)',
                        nameAr: 'أم كلثوم',
                        role: 'ahl_al_bayt',
                        spouseBn: 'عثمان بن عفان (بعد وفاة رقية)',
                        spouseEn: 'Uthman bin Affan (RA)',
                      }}
                    />
                    <div className="text-[9px] font-bold text-amber-600 dark:text-amber-400 mt-1">
                      تزوّجها: عثمان بن عفان
                    </div>
                  </div>

                  {/* 6. Fatima */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode
                      person={{
                        id: 'fatima_al_zahra',
                        nameBn: 'ফাতিমাতুজ জাহরা (রা.)',
                        nameEn: 'Fatima Al-Zahra (RA)',
                        nameAr: 'فاطمة',
                        role: 'ahl_al_bayt',
                        spouseBn: 'علي بن أبي طالب',
                        spouseEn: 'Ali bin Abi Talib (RA)',
                      }}
                    />
                    <div className="w-0.5 h-3 bg-red-500/60" />
                    <div className="text-[9px] font-bold text-amber-600 dark:text-amber-400">
                      تزوّجها: علي بن أبي طالب
                    </div>
                    {/* Fatima's Children */}
                    <div className="flex flex-wrap justify-center gap-1 mt-1 max-w-[200px]">
                      <RenderChartPillNode person={{ id: 'al_hasan', nameBn: 'হাসান', nameEn: 'Al-Hasan', nameAr: 'الحسن', role: 'ahl_al_bayt' }} />
                      <RenderChartPillNode person={{ id: 'al_hussein', nameBn: 'হুসাইন', nameEn: 'Al-Hussein', nameAr: 'الحسين', role: 'ahl_al_bayt' }} />
                      <RenderChartPillNode person={{ id: 'muhsin', nameBn: 'মহসিন', nameEn: 'Muhsin', nameAr: 'محسن', role: 'ahl_al_bayt' }} />
                      <RenderChartPillNode person={{ id: 'zainab_f', nameBn: 'জায়নাব', nameEn: 'Zainab', nameAr: 'زينب', role: 'ahl_al_bayt' }} />
                      <RenderChartPillNode person={{ id: 'umay_k_f', nameBn: 'উম্মে কুলসুম', nameEn: 'Umay Kulthum', nameAr: 'أم كلثوم', role: 'ahl_al_bayt', spouseBn: 'عمر بن الخطاب', spouseEn: 'Umar bin Al-Khattab' }} />
                    </div>
                  </div>

                  {/* 7. Ibrahim */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode
                      person={{
                        id: 'ibrahim_bin_muhammad',
                        nameBn: 'ইব্রাহিম (রা.)',
                        nameEn: 'Ibrahim (RA)',
                        nameAr: 'إبراهيم',
                        role: 'sahabi',
                      }}
                    />
                    <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 mt-1">
                      أمّه: مارية القبطية
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full h-px bg-amber-500/30 my-6" />

              {/* ========================================================================= */}
              {/* SECTION 2: ABU BAKR AL-SIDDIQ (من أولاد أبو بكر الصدّيق) */}
              {/* ========================================================================= */}
              <div className="space-y-4 text-center">
                {/* Green Master Header Banner */}
                <div className="w-full py-2.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-800 via-green-700 to-emerald-800 text-white border-2 border-emerald-400 shadow-xl flex items-center justify-center gap-2">
                  <span className="text-xl">💚</span>
                  <h3 className="text-lg sm:text-xl font-black font-arabic tracking-wide">
                    من أولاد أبو بكر الصدّيق رضي الله عنه
                  </h3>
                  <span className="text-xs font-bold opacity-95">
                    ({isBn ? 'আওলাদে আবু বকর সিদ্দিক রা.' : 'Offspring of Abu Bakr Al-Siddiq RA'})
                  </span>
                </div>

                {/* Connecting Line */}
                <div className="flex justify-center -my-2">
                  <div className="w-0.5 h-6 bg-emerald-500" />
                </div>

                <div className="w-[80%] mx-auto h-0.5 bg-emerald-500 relative">
                  <div className="absolute left-0 top-0 w-0.5 h-4 bg-emerald-500" />
                  <div className="absolute left-[25%] top-0 w-0.5 h-4 bg-emerald-500" />
                  <div className="absolute left-[50%] top-0 w-0.5 h-4 bg-emerald-500" />
                  <div className="absolute left-[75%] top-0 w-0.5 h-4 bg-emerald-500" />
                  <div className="absolute right-0 top-0 w-0.5 h-4 bg-emerald-500" />
                </div>

                {/* 5 Children Row */}
                <div className="grid grid-cols-5 gap-2 pt-3">
                  {/* Umay Kulthum */}
                  <RenderChartPillNode person={{ id: 'uk_ab', nameBn: 'উম্মে কুলসুম', nameEn: 'Umay Kulthum', nameAr: 'أم كلثوم', role: 'sahabi' }} />

                  {/* Asma */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode person={{ id: 'asma_ab', nameBn: 'আসমা (ধাতুন নিতাকাইন)', nameEn: 'Asma (RA)', nameAr: 'أسماء', role: 'sahabi', spouseBn: 'الزبير بن العوام', spouseEn: 'Al-Zubayr bin Al-Awwam' }} />
                    <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400">تزوّجها: الزبير بن العوام</span>
                    <div className="flex gap-1 mt-1">
                      <RenderChartPillNode person={{ id: 'abdullah_z', nameBn: 'عبد الله', nameEn: 'Abdullah', nameAr: 'عبد الله', role: 'sahabi' }} />
                      <RenderChartPillNode person={{ id: 'musab_z', nameBn: 'مصعب', nameEn: 'Mus\'ab', nameAr: 'مصعب', role: 'tabii' }} />
                      <RenderChartPillNode person={{ id: 'hind_z', nameBn: 'هند', nameEn: 'Hind', nameAr: 'هند', role: 'tabii' }} />
                    </div>
                  </div>

                  {/* Aisha */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode person={{ id: 'aisha_ab', nameBn: 'আম্মাজান আয়েশা (রা.)', nameEn: 'Aisha Al-Siddiqah (RA)', nameAr: 'عائشة', role: 'sahabi', spouseBn: 'الرسول مُحَمَّد ﷺ', spouseEn: 'Prophet Muhammad ﷺ' }} />
                    <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400">تزوّجها: الرسول مُحَمَّد ﷺ</span>
                  </div>

                  {/* Abdur Rahman */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode person={{ id: 'ar_ab', nameBn: 'আবদুর রহমান (রা.)', nameEn: 'Abdur Rahman (RA)', nameAr: 'عبد الرحمن', role: 'sahabi' }} />
                    <div className="flex gap-1 mt-1">
                      <RenderChartPillNode person={{ id: 'hafsa_ar', nameBn: 'حفصة', nameEn: 'Hafsa', nameAr: 'حفصة', role: 'tabii' }} />
                      <RenderChartPillNode person={{ id: 'muhammad_ar', nameBn: 'محمد', nameEn: 'Muhammad', nameAr: 'محمد', role: 'tabii' }} />
                    </div>
                  </div>

                  {/* Muhammad bin Abi Bakr */}
                  <div className="flex flex-col items-center">
                    <RenderChartPillNode person={{ id: 'm_ab', nameBn: 'মুহাম্মদ বিন আবু বকর', nameEn: 'Muhammad bin Abi Bakr', nameAr: 'مُحَمَّد', role: 'sahabi' }} />
                    <div className="flex gap-1 mt-1">
                      <RenderChartPillNode person={{ id: 'qasim_m', nameBn: 'القاسم (ফকিহ)', nameEn: 'Al-Qasim (Jurist)', nameAr: 'القاسم', role: 'tabii' }} />
                      <RenderChartPillNode person={{ id: 'asma_m', nameBn: 'أسماء', nameEn: 'Asma', nameAr: 'أسماء', role: 'tabii' }} />
                    </div>
                    <span className="text-[8.5px] font-bold text-amber-500 mt-1">
                      فاطمة (أم فروة) زوجها محمد الباقر وأنجبت جعفر الصادق
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full h-px bg-amber-500/30 my-6" />

              {/* ========================================================================= */}
              {/* SECTION 3: UTHMAN BIN AFFAN & UMAR BIN KHATTAB (SIDE-BY-SIDE 2 COLUMNS) */}
              {/* ========================================================================= */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* LEFT: Uthman bin Affan */}
                <div className="space-y-3 text-center border-r border-amber-500/30 pr-3">
                  <div className="w-full py-2 px-4 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 text-white border border-emerald-400 shadow-md">
                    <h4 className="text-sm sm:text-base font-black font-arabic">من أولاد عُثمان بن عفّان رضي الله عنه</h4>
                  </div>

                  <div className="flex justify-around pt-2">
                    <RenderChartPillNode person={{ id: 'amr_u', nameBn: 'عمرو', nameEn: 'Amr', nameAr: 'عمرو', role: 'tabii', spouseBn: 'فاطمة بنت الحسين', spouseEn: 'Fatima bint Al-Hussein' }} />
                    <RenderChartPillNode person={{ id: 'aban_u', nameBn: 'أبان (ফকিহ)', nameEn: 'Aban (Jurist)', nameAr: 'أبان', role: 'tabii', spouseBn: 'أم كلثوم بنت جعفر الطيار', spouseEn: 'Umay Kulthum bint Ja\'far' }} />
                    <RenderChartPillNode person={{ id: 'umar_u', nameBn: 'عمر', nameEn: 'Umar', nameAr: 'عمر', role: 'tabii', spouseBn: 'سكينة بنت الحسين', spouseEn: 'Sukaynah bint Al-Hussein' }} />
                  </div>
                </div>

                {/* RIGHT: Umar bin Al-Khattab */}
                <div className="space-y-3 text-center pl-1">
                  <div className="w-full py-2 px-4 rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-800 text-white border border-emerald-400 shadow-md">
                    <h4 className="text-sm sm:text-base font-black font-arabic">من أولاد عُمر بن الخطاب رضي الله عنه</h4>
                  </div>

                  <div className="flex justify-around pt-2">
                    <RenderChartPillNode person={{ id: 'hafsa_um', nameBn: 'আম্মাজান হাফসা (রা.)', nameEn: 'Hafsa (RA)', nameAr: 'حفصة', role: 'sahabi', spouseBn: 'الرسول مُحَمَّد ﷺ', spouseEn: 'Prophet Muhammad ﷺ' }} />
                    <RenderChartPillNode person={{ id: 'asim_um', nameBn: 'عاصم (দাদা উমর ইবনে আবদুল আজিজ)', nameEn: 'Asim (Grandfather of Umar bin Abdul Aziz)', nameAr: 'عاصم', role: 'sahabi' }} />
                    <RenderChartPillNode person={{ id: 'ruq_um', nameBn: 'رقية', nameEn: 'Ruqayyah', nameAr: 'رقية', role: 'tabii' }} />
                    <RenderChartPillNode person={{ id: 'zayd_um', nameBn: 'زيد (মাতা: উম্মে কুলসুম বিনতে আলী)', nameEn: 'Zayd (Mother: Umay Kulthum bint Ali)', nameAr: 'زيد', role: 'tabii' }} />
                  </div>
                </div>
              </div>

              <div className="w-full h-px bg-amber-500/30 my-6" />

              {/* ========================================================================= */}
              {/* SECTION 4: ALI BIN ABI TALIB (من أولاد علي بن أبي طالب) */}
              {/* ========================================================================= */}
              <div className="space-y-4 text-center">
                {/* Red Master Header Banner */}
                <div className="w-full py-2.5 px-6 rounded-2xl bg-gradient-to-r from-red-800 via-rose-700 to-red-800 text-white border-2 border-red-400 shadow-xl flex items-center justify-center gap-2">
                  <span className="text-xl">⚔️</span>
                  <h3 className="text-lg sm:text-xl font-black font-arabic tracking-wide">
                    من أولاد علي بن أبي طالب رضي الله عنه
                  </h3>
                  <span className="text-xs font-bold opacity-95">
                    ({isBn ? 'আওলাদে আলী বিন আবী তালিব রা.' : 'Offspring of Ali bin Abi Talib RA'})
                  </span>
                </div>

                {/* Connecting Line */}
                <div className="flex justify-center -my-2">
                  <div className="w-0.5 h-6 bg-red-500" />
                </div>

                <div className="w-[95%] mx-auto h-0.5 bg-red-500 relative">
                  <div className="absolute left-0 top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[10%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[20%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[30%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[40%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[50%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[60%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[70%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[80%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute left-[90%] top-0 w-0.5 h-4 bg-red-500" />
                  <div className="absolute right-0 top-0 w-0.5 h-4 bg-red-500" />
                </div>

                {/* 11 Children Row */}
                <div className="grid grid-cols-11 gap-0.5 pt-3">
                  <RenderChartPillNode person={{ id: 'abbas_a', nameBn: 'العباس (শহীদ)', nameEn: 'Al-Abbas (Martyr)', nameAr: 'العباس', role: 'ahl_al_bayt', isMartyrKarbala: true }} />
                  <RenderChartPillNode person={{ id: 'umar_ak', nameBn: 'عمر الأكبر (শহীদ)', nameEn: 'Umar Al-Akbar (Martyr)', nameAr: 'عمر الأكبر', role: 'ahl_al_bayt', isMartyrKarbala: true }} />
                  <RenderChartPillNode person={{ id: 'ab_a', nameBn: 'أبو بكر (শহীদ)', nameEn: 'Abu Bakr (Martyr)', nameAr: 'أبو بكر', role: 'ahl_al_bayt', isMartyrKarbala: true }} />
                  <RenderChartPillNode person={{ id: 'umar_as', nameBn: 'عمر الأصغر', nameEn: 'Umar Al-Asghar', nameAr: 'عمر الأصغر', role: 'ahl_al_bayt' }} />
                  <RenderChartPillNode person={{ id: 'uthman_ak', nameBn: 'عثمان الأكبر (শহীদ)', nameEn: 'Uthman Al-Akbar (Martyr)', nameAr: 'عثمان الأكبر', role: 'ahl_al_bayt', isMartyrKarbala: true }} />
                  <RenderChartPillNode person={{ id: 'ramlah_a', nameBn: 'رملة', nameEn: 'Ramlah', nameAr: 'رملة', role: 'ahl_al_bayt' }} />
                  <RenderChartPillNode person={{ id: 'uk_a', nameBn: 'أم كلثوم', nameEn: 'Umay Kulthum', nameAr: 'أم كلثوم', role: 'ahl_al_bayt', spouseBn: 'عمر بن الخطاب', spouseEn: 'Umar bin Al-Khattab' }} />
                  <RenderChartPillNode person={{ id: 'uh_a', nameBn: 'أم الحسن', nameEn: 'Um Al-Hasan', nameAr: 'أم الحسن', role: 'ahl_al_bayt' }} />
                  <RenderChartPillNode person={{ id: 'hasan_a', nameBn: 'الحسن (ইমাম)', nameEn: 'Al-Hasan (Imam)', nameAr: 'الحسن', role: 'ahl_al_bayt' }} />
                  <RenderChartPillNode person={{ id: 'hussein_a', nameBn: 'الحسين (ইমাম)', nameEn: 'Al-Hussein (Imam)', nameAr: 'الحسين', role: 'ahl_al_bayt' }} />
                  <RenderChartPillNode person={{ id: 'm_hanaf', nameBn: 'محمد بن الحنفية', nameEn: 'Muhammad bin Al-Hanafiyyah', nameAr: 'محمد بن الحنفية', role: 'tabii' }} />
                </div>

                {/* Karbala Bracket Note */}
                <div className="mt-2 py-1 px-4 rounded-xl bg-red-900/40 border border-red-500/50 inline-block text-xs font-black text-red-200 animate-pulse">
                  🗡️ «قُتِلا مع الحسين في معركة كربلاء» — {isBn ? 'কারবালার ময়দানে শহীদ' : 'Martyred alongside Hussein at Karbala'}
                </div>
              </div>

              <div className="w-full h-px bg-amber-500/30 my-6" />

              {/* ========================================================================= */}
              {/* SECTION 5: AL-HUSSEIN & AL-HASAN DESCENDANTS (SIDE-BY-SIDE 2 COLUMNS) */}
              {/* ========================================================================= */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* LEFT: Offspring of Al-Hussein bin Ali */}
                <div className="space-y-3 text-center border-r border-amber-500/30 pr-3">
                  <div className="w-full py-2 px-4 rounded-2xl bg-gradient-to-r from-red-800 to-rose-800 text-white border border-red-400 shadow-md">
                    <h4 className="text-sm sm:text-base font-black font-arabic">من أولاد الحسين بن علي عليه السلام</h4>
                  </div>

                  <div className="flex justify-around pt-2">
                    <RenderChartPillNode person={{ id: 'zain_abidin', nameBn: 'علي زين العابدين', nameEn: 'Ali Zain Al-Abidin', nameAr: 'علي زين العابدين', role: 'ahl_al_bayt' }} />
                    <RenderChartPillNode person={{ id: 'ab_hussein', nameBn: 'أبو بكر', nameEn: 'Abu Bakr', nameAr: 'أبو بكر', role: 'ahl_al_bayt' }} />
                    <RenderChartPillNode person={{ id: 'umar_hussein', nameBn: 'عمر', nameEn: 'Umar', nameAr: 'عمر', role: 'ahl_al_bayt' }} />
                    <RenderChartPillNode person={{ id: 'fatima_h', nameBn: 'فاطمة', nameEn: 'Fatima', nameAr: 'فاطمة', role: 'ahl_al_bayt' }} />
                    <RenderChartPillNode person={{ id: 'sukaynah_h', nameBn: 'سكينة', nameEn: 'Sukaynah', nameAr: 'سكينة', role: 'ahl_al_bayt' }} />
                  </div>
                </div>

                {/* RIGHT: Offspring of Al-Hasan bin Ali */}
                <div className="space-y-3 text-center pl-1">
                  <div className="w-full py-2 px-4 rounded-2xl bg-gradient-to-r from-red-800 to-rose-800 text-white border border-red-400 shadow-md">
                    <h4 className="text-sm sm:text-base font-black font-arabic">من أولاد الحسن بن علي عليه السلام</h4>
                  </div>

                  <div className="flex justify-around pt-2">
                    <RenderChartPillNode person={{ id: 'hasan_muthanna', nameBn: 'الحسن المثنى', nameEn: 'Al-Hasan Al-Muthanna', nameAr: 'الحسن المثنى', role: 'tabii' }} />
                    <RenderChartPillNode person={{ id: 'ab_hasan', nameBn: 'أبو بكر (شহীদ)', nameEn: 'Abu Bakr (Martyr)', nameAr: 'أبو بكر', role: 'tabii', isMartyrKarbala: true }} />
                    <RenderChartPillNode person={{ id: 'umar_hasan', nameBn: 'عمر (শহীদ)', nameEn: 'Umar (Martyr)', nameAr: 'عمر', role: 'tabii', isMartyrKarbala: true }} />
                    <RenderChartPillNode person={{ id: 'um_hasan', nameBn: 'أم الحسن', nameEn: 'Um Al-Hasan', nameAr: 'أم الحسن', role: 'tabii' }} />
                  </div>
                </div>
              </div>

              {/* ========================================================================= */}
              {/* LEGEND BOX (فهرس الألوان - EXACTLY AS IN PICTURE & MULTI-LINGUAL) */}
              {/* ========================================================================= */}
              <div className="pt-6 flex justify-center">
                <div className={`p-4 rounded-2xl border-2 shadow-2xl flex flex-col items-center space-y-2 min-w-[300px] ${
                  isDay ? 'bg-white border-amber-400 text-slate-900' : 'bg-[#091b22] border-amber-500/50 text-white'
                }`}>
                  <h5 className="text-sm font-black font-arabic text-amber-600 dark:text-amber-400 border-b pb-1 px-4">
                    فهرس الألوان ({isBn ? 'রঙের নির্দেশিকা' : 'Color Index'})
                  </h5>

                  <div className="flex flex-col gap-2 w-full pt-1 text-xs font-bold">
                    <div className="flex items-center justify-between gap-3 px-3 py-1 rounded-xl bg-red-950/40 border border-red-500/40">
                      <span className="font-arabic text-rose-300 font-extrabold text-sm">أهل البيت</span>
                      <div className="w-8 h-4 rounded-md bg-gradient-to-r from-red-600 to-rose-600 border border-red-300" />
                      <span className="text-rose-200">{isBn ? 'আহলে বাইত' : 'Ahl al-Bayt'}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-3 py-1 rounded-xl bg-emerald-950/40 border border-emerald-500/40">
                      <span className="font-arabic text-emerald-300 font-extrabold text-sm">صحابي</span>
                      <div className="w-8 h-4 rounded-md bg-gradient-to-r from-emerald-600 to-green-600 border border-emerald-300" />
                      <span className="text-emerald-200">{isBn ? 'সাহাবি (রা.)' : 'Sahabi (RA)'}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-3 py-1 rounded-xl bg-sky-950/40 border border-sky-500/40">
                      <span className="font-arabic text-sky-300 font-extrabold text-sm">تابعي</span>
                      <div className="w-8 h-4 rounded-md bg-gradient-to-r from-cyan-600 to-blue-600 border border-cyan-300" />
                      <span className="text-sky-200">{isBn ? 'তাবেয়ী (রহ.)' : 'Tabi\'i (RH)'}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 3. INTERMARRIAGES HIGHLIGHTS VIEW */}
      {activeViewMode === 'marriages' && (
        <div className={`p-5 sm:p-6 rounded-3xl border shadow-xl ${
          isDay ? 'bg-amber-50/70 border-amber-200' : 'bg-[#0a1820] border-amber-500/25'
        }`}>
          <h3 className={`text-base sm:text-lg font-black flex items-center gap-2 mb-4 ${
            isDay ? 'text-amber-900' : 'text-amber-400'
          }`}>
            <span>💍</span>
            <span>{isBn ? 'সাহাবি ও আহলে বাইতের ঐতিহাসিক ৪টি মহতী বিবাহ বন্ধন:' : '4 Major Historical Intermarriages of Sahaba & Ahl al-Bayt:'}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INTERMARRIAGE_HIGHLIGHTS.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border space-y-2 shadow-sm transition ${
                  isDay ? 'bg-white border-amber-200/90' : 'bg-[#081e26] border-teal-800/50'
                }`}
              >
                <h4 className={`text-sm sm:text-base font-black flex items-center gap-2 ${
                  isDay ? 'text-emerald-950' : 'text-emerald-300'
                }`}>
                  <span className="text-lg">{item.icon}</span>
                  <span>{isBn ? item.titleBn : item.titleEn}</span>
                </h4>
                <p className={`text-xs sm:text-sm leading-relaxed font-medium ${
                  isDay ? 'text-slate-800' : 'text-slate-200'
                }`}>
                  {isBn ? item.descBn : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. FAMILY TREE LIST VIEW WITH DYNAMIC LANGUAGE SEARCH */}
      {activeViewMode === 'tree' && (
        <div className="space-y-5">
          {/* Expandable Search Bar */}
          {(isSearchOpen || searchQuery.trim().length > 0) && (
            <div className="relative w-full animate-in fade-in duration-150">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                autoFocus={isSearchOpen}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isBn ? "বংশলতিকায় খুঁজুন (যেমন: ফাতিমা, হাসান, হুসাইন, আয়েশা, উমর, আলী)..." : "Search in genealogy (e.g. Fatima, Hasan, Hussein, Aisha, Umar, Ali)..."}
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors outline-none ${
                  isDay
                    ? 'bg-white border-slate-200 text-slate-900 focus:border-emerald-500'
                    : 'bg-[#041216] border-teal-800/60 text-white placeholder-slate-400 focus:border-teal-400'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setIsSearchOpen(false);
                }}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close search'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="space-y-6">
            {filteredBranches.map((branch) => {
              const branchTitle = isBn ? branch.titleBn : branch.titleEn;
              const branchDesc = isBn ? branch.descriptionBn : branch.descriptionEn;

              return (
                <div
                  key={branch.id}
                  className={`p-4 sm:p-6 rounded-3xl border shadow-xl relative overflow-hidden ${
                    isDay
                      ? 'bg-white border-slate-200 text-slate-900 shadow-slate-200/60'
                      : 'bg-[#06191f] border-[#133d48] text-white shadow-black/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-black/10 dark:border-white/10">
                    <span className="text-2xl sm:text-3xl shrink-0 p-2 rounded-2xl bg-amber-500/15 border border-amber-500/30">
                      {branch.icon}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-amber-700 dark:text-amber-400 tracking-tight">
                        {branchTitle}
                      </h3>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {branchDesc}
                      </p>
                    </div>
                  </div>

                  {/* Head Person Render */}
                  <div className="p-4 rounded-2xl border bg-amber-500/10 border-amber-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-black text-amber-800 dark:text-amber-300">
                        {isBn ? branch.headPerson.nameBn : branch.headPerson.nameEn} ({branch.headPerson.nameAr})
                      </h4>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                        {isBn ? branch.headPerson.relationNoteBn : branch.headPerson.relationNoteEn}
                      </span>
                    </div>

                    {/* Sub Children List */}
                    {branch.headPerson.children && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-2">
                        {branch.headPerson.children.map((child) => {
                          const childName = isBn ? child.nameBn : child.nameEn;
                          const roleLabel = child.role === 'ahl_al_bayt' ? (isBn ? 'আহলে বাইত' : 'Ahl al-Bayt') : child.role === 'sahabi' ? (isBn ? 'সাহাবি' : 'Sahabi') : (isBn ? 'তাবেয়ী' : 'Tabi\'i');
                          return (
                            <div
                              key={child.id}
                              onClick={() => setSelectedPersonModal(child)}
                              className="p-2.5 rounded-xl border bg-black/20 hover:bg-black/30 cursor-pointer transition flex items-center justify-between gap-2"
                            >
                              <div>
                                <div className="text-xs font-bold text-white">{childName}</div>
                                <div className="text-[10px] font-arabic text-amber-300">{child.nameAr}</div>
                              </div>
                              <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-600 text-white font-bold shrink-0">
                                {roleLabel}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. PERSON DETAILS POPUP MODAL (100% DYNAMIC LANGUAGE) */}
      {selectedPersonModal && (
        <div
          className={`fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-200 ${
            isDay ? 'bg-white text-slate-900' : 'bg-[#091f26] text-white'
          }`}
        >
          <div className={`px-4 sm:px-6 py-3.5 border-b flex items-center justify-between gap-3 shrink-0 ${
            isDay ? 'bg-white border-slate-200' : 'bg-[#0b262e] border-[#17424d]'
          }`}>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-black text-[#006A4E] dark:text-emerald-400 truncate">
                {isBn ? selectedPersonModal.nameBn : selectedPersonModal.nameEn}
              </h3>
              <span className="text-sm font-arabic font-bold text-slate-500 dark:text-emerald-300/80 dir-rtl block truncate">
                {selectedPersonModal.nameAr}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => openPersonShare(selectedPersonModal, 'share')}
                onDownload={() => openPersonShare(selectedPersonModal, 'download')}
              />
              <button
                type="button"
                onClick={() => setSelectedPersonModal(null)}
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition ${
                  isDay ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50' : 'bg-[#0c2930] border-[#194a55] text-emerald-300 hover:bg-[#123840]'
                }`}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs sm:text-sm font-medium">
            {(selectedPersonModal.relationNoteBn || selectedPersonModal.relationNoteEn) && (
              <div className={`p-3.5 rounded-2xl border font-bold ${
                isDay ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-[#0d2b33] border-[#1a4c59] text-emerald-200'
              }`}>
                {isBn ? selectedPersonModal.relationNoteBn : selectedPersonModal.relationNoteEn}
              </div>
            )}

            {(selectedPersonModal.spouseBn || selectedPersonModal.spouseEn) && (
              <div className={`p-3.5 rounded-2xl border font-bold ${
                isDay ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-[#0d2b33] border-[#1a4c59] text-emerald-200'
              }`}>
                {isBn ? 'বিবাহ:' : 'Married:'} {isBn ? selectedPersonModal.spouseBn : selectedPersonModal.spouseEn}
              </div>
            )}

            {(selectedPersonModal.detailsBn || selectedPersonModal.detailsEn) && (
              <p className="leading-relaxed text-sm sm:text-base">
                {isBn ? selectedPersonModal.detailsBn : selectedPersonModal.detailsEn}
              </p>
            )}
          </div>

          {selectedPersonModal.sahabaId && onSelectSahabaBio && (
            <div className={`px-4 sm:px-6 py-3.5 border-t shrink-0 ${
              isDay ? 'bg-white border-slate-200' : 'bg-[#0b262e] border-[#17424d]'
            }`}>
              <button
                type="button"
                onClick={() => {
                  if (onSelectSahabaBio && selectedPersonModal.sahabaId) {
                    onSelectSahabaBio(selectedPersonModal.sahabaId);
                    setSelectedPersonModal(null);
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-[#006A4E] hover:bg-[#005740] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isBn ? 'হায়াতুস সাহাবাতে পূর্ণাঙ্গ জীবনী পড়ুন' : 'Read Full Biography in Hayatus Sahaba'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      <ContentShareModal
        content={shareModalContent}
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareModalFocus}
        treeTargetRef={
          activeViewMode === 'chart' && shareModalContent?.id === 'ahl-al-bayt-sahaba-genealogy-chart'
            ? chartCanvasRef
            : undefined
        }
        treeMeta={{
          titleAr: 'أنساب أهل البيت والخلفاء الراشدين',
          isDay,
          diagramLabelBn: 'আহলে বাইত ও সাহাবিগণের সচিত্র শাজারা শরীফ',
          diagramLabelEn: 'Sacred Lineage Chart of Ahl al-Bayt & Sahaba',
        }}
      />
    </div>
  );
};
