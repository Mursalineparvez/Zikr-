/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState, useRef, useCallback } from 'react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  GitBranch,
  Globe2,
  Layers,
  ListChecks,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  ScrollText,
  Search,
  Star,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { soundHaptics } from '../utils/audioHaptics';
import { useBackLayer } from '../utils/backNavigation';
import {
  OTHER_QURANIC_FIGURES,
  PROPHET_TREE_EDGES,
  PROPHET_TREE_NODES,
  ProphetTreeEdge,
  ProphetTreeNode,
  SIDE_PANEL_PROPHETS,
  SidePanelProphet,
  SideProphetEvidenceTier,
  TREE_CANVAS_HEIGHT,
  TREE_CANVAS_WIDTH,
  TreeLineageGroup,
} from '../data/prophetsFamilyTreeData';
import { PROPHETS_25_DATABASE, Prophet25Item } from '../data/prophets25Data';
import {
  OTHER_PROPHETS_HISTORY_LIST,
  OtherProphetHistoryItem,
} from '../data/otherProphetsHistoryData';
import { TREE_ANCESTOR_NODE_DETAILS } from '../data/prophetTreeNodeDetailsData';
import { HumanityBranchesTreeSection } from './HumanityBranchesTreeSection';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';
import { ShareableContent } from '../utils/shareDownload';
import {
  HUMANITY_ERAS_LIST,
  HUMANITY_PERSON_TO_NATION_LIST,
} from '../data/humanityBranchesData';

interface ProphetsFamilyTreeViewProps {
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
  soundEnabled?: boolean;
  readIds: string[];
  onOpenProphetDetail: (prophetId: string) => void;
  onOpenOtherProphetDetail?: (otherId: string) => void;
  onBack: () => void;
  onSwitchToBiographies: () => void;
}

type TreeViewMode = 'tree' | 'humanity' | 'branches' | 'list';
type TreeFilterKey =
  | 'all'
  | 'ulul_azm'
  | 'early'
  | 'ishmaelite'
  | 'israelite'
  | 'scripture'
  | 'other_prophets';

type FigureCategoryFilter = 'all' | 'righteous' | 'family' | 'historical' | 'angel' | 'opponent';

const toBnDigits = (val: number | string): string =>
  String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

const formatNum = (val: number | string, isBn: boolean): string =>
  isBn ? toBnDigits(val) : String(val);

const padRank = (rank: number, isBn: boolean): string => {
  const padded = String(rank).padStart(2, '0');
  return isBn ? toBnDigits(padded) : padded;
};

function getLineageStyles(lineage: TreeLineageGroup, isDay: boolean, isProphet25: boolean) {
  if (!isProphet25) {
    return isDay
      ? {
          card: 'bg-[#f8fbfa]/95 border-slate-300/80 text-slate-800 hover:border-[#006A4E] shadow-[0_1px_4px_rgba(15,23,42,0.05)]',
          badge: 'bg-slate-200/90 text-slate-700',
          arabic: 'text-slate-600',
          stroke: '#94a3b8',
        }
      : {
          card: 'bg-[#091c22]/95 border-teal-800/60 text-slate-200 hover:border-emerald-400 shadow-[0_2px_8px_rgba(0,0,0,0.3)]',
          badge: 'bg-teal-900/70 text-teal-200',
          arabic: 'text-teal-300/80',
          stroke: '#2dd4bf',
        };
  }

  switch (lineage) {
    case 'early':
      return isDay
        ? {
            card: 'bg-gradient-to-b from-[#f3fbf7] to-[#e6f6ee] border-emerald-600/80 text-slate-900 hover:border-[#006A4E] shadow-[0_4px_14px_rgba(5,150,105,0.12)]',
            badge: 'bg-[#006A4E] text-white',
            arabic: 'text-[#006A4E]',
            stroke: '#059669',
          }
        : {
            card: 'bg-gradient-to-b from-[#0d332c] to-[#08241f] border-emerald-400/70 text-white hover:border-emerald-300 shadow-[0_6px_18px_rgba(0,0,0,0.45)]',
            badge: 'bg-emerald-500 text-slate-950',
            arabic: 'text-emerald-300',
            stroke: '#34d399',
          };
    case 'abrahamic':
      return isDay
        ? {
            card: 'bg-gradient-to-b from-[#fef7f4] to-[#fbece5] border-rose-500/80 text-slate-900 hover:border-rose-700 shadow-[0_4px_14px_rgba(190,18,60,0.10)]',
            badge: 'bg-rose-700 text-white',
            arabic: 'text-rose-800',
            stroke: '#be123c',
          }
        : {
            card: 'bg-gradient-to-b from-[#331920] to-[#231015] border-rose-400/70 text-white hover:border-rose-300 shadow-[0_6px_18px_rgba(0,0,0,0.45)]',
            badge: 'bg-rose-500 text-white',
            arabic: 'text-rose-300',
            stroke: '#fb7185',
          };
    case 'ishmaelite':
      return isDay
        ? {
            card: 'bg-gradient-to-b from-[#effaf4] to-[#ddf3e7] border-[#006A4E] text-slate-900 hover:border-emerald-800 shadow-[0_5px_16px_rgba(0,106,78,0.15)]',
            badge: 'bg-[#005a42] text-white',
            arabic: 'text-[#005a42]',
            stroke: '#006A4E',
          }
        : {
            card: 'bg-gradient-to-b from-[#0b382e] to-[#072620] border-emerald-400/80 text-white hover:border-emerald-300 shadow-[0_6px_20px_rgba(0,0,0,0.5)]',
            badge: 'bg-emerald-400 text-slate-950',
            arabic: 'text-emerald-300',
            stroke: '#10b981',
          };
    case 'israelite':
      return isDay
        ? {
            card: 'bg-gradient-to-b from-[#f3f8fe] to-[#e4effc] border-sky-600/75 text-slate-900 hover:border-sky-800 shadow-[0_4px_14px_rgba(3,105,161,0.11)]',
            badge: 'bg-sky-700 text-white',
            arabic: 'text-sky-800',
            stroke: '#0284c7',
          }
        : {
            card: 'bg-gradient-to-b from-[#0d2a3d] to-[#081d2b] border-sky-400/70 text-white hover:border-sky-300 shadow-[0_6px_18px_rgba(0,0,0,0.45)]',
            badge: 'bg-sky-500 text-slate-950',
            arabic: 'text-sky-300',
            stroke: '#38bdf8',
          };
    case 'other_prophets':
    default:
      return isDay
        ? {
            card: 'bg-gradient-to-b from-[#fffaf0] to-[#fdf0d5] border-amber-500/85 text-slate-900 hover:border-amber-700 shadow-[0_4px_14px_rgba(180,83,9,0.11)]',
            badge: 'bg-amber-700 text-white',
            arabic: 'text-amber-800',
            stroke: '#d97706',
          }
        : {
            card: 'bg-gradient-to-b from-[#2f250e] to-[#211a09] border-amber-400/70 text-white hover:border-amber-300 shadow-[0_6px_18px_rgba(0,0,0,0.45)]',
            badge: 'bg-amber-400 text-slate-950',
            arabic: 'text-amber-300',
            stroke: '#fbbf24',
          };
  }
}

function getLineageLabel(lineage: TreeLineageGroup, isBn: boolean, isAr: boolean): string {
  const map: Record<TreeLineageGroup, { bn: string; en: string; ar: string }> = {
    early: { bn: 'আদি ও প্লাবন-পরবর্তী যুগ', en: 'Early Prophets', ar: 'الأنبياء الأوائل' },
    abrahamic: { bn: 'আবুল আম্বিয়া ইবরাহীম (আ.) ধারা', en: 'Abrahamic Root', ar: 'الفرع الإبراهيمي' },
    ishmaelite: { bn: 'ইসমাঈলী ও কুরাইশ ধারা', en: 'Ishmaelite / Quraysh', ar: 'الفرع الإسماعيلي' },
    israelite: { bn: 'বনী ইসরাঈল ধারা', en: 'Banu Israil Lineage', ar: 'بنو إسرائيل' },
    other_prophets: { bn: 'সমান্তরাল ও অন্যান্য নবী', en: 'Other / Parallel Prophets', ar: 'أنبياء آخرون' },
    ancestor_family: { bn: 'পূর্বপুরুষ ও পরিবার', en: 'Ancestors & Family', ar: 'الآباء والأهل' },
  };
  return isBn ? map[lineage].bn : isAr ? map[lineage].ar : map[lineage].en;
}

function getSideTierLabel(tier: SideProphetEvidenceTier, isBn: boolean, isAr: boolean): string {
  const map: Record<SideProphetEvidenceTier, { bn: string; en: string; ar: string }> = {
    quran_hadith: { bn: 'কুরআন ও হাদীস', en: 'Quran & Hadith', ar: 'القرآن والحديث' },
    tafsir_history: { bn: 'তাফসীর ও ইতিহাস', en: 'Tafsir & History', ar: 'التفسير والتاريخ' },
    scholarly_debate: { bn: 'নবুয়তে মতভেদ', en: 'Debated Status', ar: 'مختلف في نبوته' },
    unspecified: { bn: '১,২৪,০০০ নবী', en: '124k Prophets', ar: '١٢٤ ألف نبي' },
  };
  return isBn ? map[tier].bn : isAr ? map[tier].ar : map[tier].en;
}

function getSideTierAccentClass(tier: SideProphetEvidenceTier, isDay: boolean): string {
  switch (tier) {
    case 'quran_hadith':
      return isDay ? 'text-[#006A4E]' : 'text-emerald-300';
    case 'tafsir_history':
      return isDay ? 'text-sky-700' : 'text-sky-300';
    case 'scholarly_debate':
      return isDay ? 'text-amber-700' : 'text-amber-300';
    case 'unspecified':
    default:
      return isDay ? 'text-rose-700' : 'text-rose-300';
  }
}

function buildConnectorPath(from: ProphetTreeNode, to: ProphetTreeNode): {
  d: string;
  labelX: number;
  labelY: number;
} {
  const dy = Math.abs(to.y - from.y);
  const dx = Math.abs(to.x - from.x);

  // Horizontal kinship/direct connector (same row)
  if (dy <= 18) {
    const startX = from.x < to.x ? from.x + (from.size === 'lg' ? 84 : 64) : from.x - (from.size === 'lg' ? 84 : 64);
    const endX = from.x < to.x ? to.x - (to.size === 'lg' ? 84 : 64) : to.x + (to.size === 'lg' ? 84 : 64);
    return {
      d: `M ${startX} ${from.y} L ${endX} ${to.y}`,
      labelX: (startX + endX) / 2,
      labelY: from.y - 10,
    };
  }

  const fromHalfH = from.size === 'lg' ? 36 : 25;
  const toHalfH = to.size === 'lg' ? 36 : 25;
  const startY = to.y > from.y ? from.y + fromHalfH : from.y - fromHalfH;
  const endY = to.y > from.y ? to.y - toHalfH : to.y + toHalfH;

  // Vertical straight line if aligned closely
  if (dx <= 6) {
    return {
      d: `M ${from.x} ${startY} L ${to.x} ${endY}`,
      labelX: from.x + 8,
      labelY: (startY + endY) / 2,
    };
  }

  // Orthogonal elbow with subtle rounded midpoint
  const midY = startY + (endY - startY) * 0.52;
  return {
    d: `M ${from.x} ${startY} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${endY}`,
    labelX: (from.x + to.x) / 2,
    labelY: midY - 6,
  };
}

export const ProphetsFamilyTreeView: React.FC<ProphetsFamilyTreeViewProps> = ({
  themeMode = 'night',
  selectedLanguage = 'bn',
  soundEnabled = true,
  readIds,
  onOpenProphetDetail,
  onOpenOtherProphetDetail,
  onBack,
  onSwitchToBiographies,
}) => {
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';
  const isAr = selectedLanguage === 'ar';

  const [viewMode, setViewMode] = useState<TreeViewMode>('tree');
  const [activeFilter, setActiveFilter] = useState<TreeFilterKey>('all');
  const [figureFilter, setFigureFilter] = useState<FigureCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [zoom, setZoom] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return 0.48;
      if (window.innerWidth < 1024) return 0.64;
      if (window.innerWidth < 1280) return 0.74;
    }
    return 0.84;
  });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [sideTierFilter, setSideTierFilter] = useState<'all' | SideProphetEvidenceTier>('all');
  const [selectedSideProphet, setSelectedSideProphet] = useState<SidePanelProphet | null>(null);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true);
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('share');
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const treeCanvasRef = useRef<HTMLDivElement | null>(null);

  useBackLayer(selectedNodeId !== null, () => setSelectedNodeId(null), 'prophets-tree-node-inspector');
  useBackLayer(selectedSideProphet !== null, () => setSelectedSideProphet(null), 'prophets-tree-side-inspector');
  useBackLayer(Boolean(shareModalContent), () => setShareModalContent(null), 'prophets-tree-share');

  const openShare = useCallback(
    (content: ShareableContent, focus: 'share' | 'download') => {
      if (soundEnabled) soundHaptics.playTap();
      setShareModalFocus(focus);
      setShareModalContent(content);
    },
    [soundEnabled]
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, ProphetTreeNode>();
    PROPHET_TREE_NODES.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const prophet25Map = useMemo(() => {
    const map = new Map<string, Prophet25Item>();
    PROPHETS_25_DATABASE.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  const otherHistoryMap = useMemo(() => {
    const map = new Map<string, OtherProphetHistoryItem>();
    OTHER_PROPHETS_HISTORY_LIST.forEach((item) => {
      map.set(item.id, item);
      if (item.treeOrSideId) map.set(item.treeOrSideId, item);
    });
    return map;
  }, []);

  const resolveNodeRichDetails = useCallback(
    (node: ProphetTreeNode) => {
      const p25 = node.prophetId ? prophet25Map.get(node.prophetId) : undefined;
      if (p25) {
        return {
          summary: isBn ? p25.summaryBn : p25.summaryEn,
          history: isBn ? p25.biographyBn : p25.biographyEn,
          events: p25.timelineEvents.map((ev) => ({
            title: isBn ? ev.titleBn : ev.titleEn,
            detail: isBn ? ev.detailBn : ev.detailEn,
          })),
          scholarlyNote: isBn ? p25.trialsAndPatienceBn : p25.trialsAndPatienceEn,
          miraclesOrLessons: isBn ? p25.miraclesBn : p25.miraclesEn,
          miraclesLabel: isBn ? 'মু‘জিযা ও বিশেষ নিদর্শন' : 'Miracles & Signs',
          references: isBn ? p25.referencesBn : p25.referencesEn,
          otherHistoryId: undefined as string | undefined,
        };
      }

      const otherItem =
        (node.otherProphetId ? otherHistoryMap.get(node.otherProphetId) : undefined) ||
        otherHistoryMap.get(node.id);
      if (otherItem) {
        return {
          summary: isBn ? otherItem.summaryBn : otherItem.summaryEn,
          history: isBn ? otherItem.historyBn : otherItem.historyEn,
          events: otherItem.timelineEvents.map((ev) => ({
            title: isBn ? ev.titleBn : ev.titleEn,
            detail: isBn ? ev.detailBn : ev.detailEn,
          })),
          scholarlyNote: isBn ? otherItem.scholarlyNoteBn : otherItem.scholarlyNoteEn,
          miraclesOrLessons: isBn ? otherItem.lessonsBn : otherItem.lessonsEn,
          miraclesLabel: isBn ? 'গুরুত্বপূর্ণ শিক্ষা' : 'Key Lessons',
          references: isBn ? otherItem.referencesBn : otherItem.referencesEn,
          otherHistoryId: otherItem.id,
        };
      }

      const ancestorDetail = TREE_ANCESTOR_NODE_DETAILS[node.id];
      if (ancestorDetail) {
        return {
          summary: isBn ? node.noteBn : node.noteEn,
          history: isBn ? ancestorDetail.historyBn : ancestorDetail.historyEn,
          events: ancestorDetail.events.map((ev) => ({
            title: isBn ? ev.titleBn : ev.titleEn,
            detail: isBn ? ev.detailBn : ev.detailEn,
          })),
          scholarlyNote: isBn ? ancestorDetail.scholarlyNoteBn : ancestorDetail.scholarlyNoteEn,
          miraclesOrLessons: [] as string[],
          miraclesLabel: '',
          references: isBn ? ancestorDetail.referencesBn : ancestorDetail.referencesEn,
          otherHistoryId: undefined as string | undefined,
        };
      }

      return {
        summary: isBn ? node.noteBn : node.noteEn,
        history: isBn ? node.noteBn : node.noteEn,
        events: [] as Array<{ title: string; detail: string }>,
        scholarlyNote: undefined as string | undefined,
        miraclesOrLessons: [] as string[],
        miraclesLabel: '',
        references: isBn
          ? ['আল-কুরআনুল কারীম · আল-বিদায়াহ ওয়ান-নিহায়াহ · আর-রাহীকুল মাখতূম']
          : ['The Holy Quran · Al-Bidayah wan-Nihayah · Ar-Raheeq al-Makhtum'],
        otherHistoryId: undefined as string | undefined,
      };
    },
    [isBn, prophet25Map, otherHistoryMap]
  );

  const resolveSideRichDetails = useCallback(
    (sp: SidePanelProphet) => {
      const otherItem = otherHistoryMap.get(sp.id);
      if (otherItem) {
        return {
          summary: isBn ? otherItem.summaryBn : otherItem.summaryEn,
          history: isBn ? otherItem.historyBn : otherItem.historyEn,
          events: otherItem.timelineEvents.map((ev) => ({
            title: isBn ? ev.titleBn : ev.titleEn,
            detail: isBn ? ev.detailBn : ev.detailEn,
          })),
          scholarlyNote: isBn ? otherItem.scholarlyNoteBn : otherItem.scholarlyNoteEn,
          lessons: isBn ? otherItem.lessonsBn : otherItem.lessonsEn,
          references: isBn ? otherItem.referencesBn : otherItem.referencesEn,
        };
      }
      return {
        summary: isBn ? sp.summaryBn : sp.summaryEn,
        history: isBn ? sp.summaryBn : sp.summaryEn,
        events: [] as Array<{ title: string; detail: string }>,
        scholarlyNote: undefined as string | undefined,
        lessons: [] as string[],
        references: [isBn ? sp.refBn : sp.refEn],
      };
    },
    [isBn, otherHistoryMap]
  );

  const nodeMatchesFilterAndQuery = useCallback(
    (node: ProphetTreeNode): boolean => {
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const hay = [
          node.nameBn,
          node.nameEn,
          node.nameAr,
          node.roleBn,
          node.roleEn,
          node.eraOrRegionBn,
          node.eraOrRegionEn,
          node.scriptureBn || '',
          node.scriptureEn || '',
          node.rank ? String(node.rank) : '',
          node.rank ? toBnDigits(node.rank) : '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      switch (activeFilter) {
        case 'ulul_azm':
          return Boolean(node.isUlulAzm);
        case 'early':
          return node.lineage === 'early';
        case 'ishmaelite':
          return node.lineage === 'ishmaelite' || node.id === 'ibrahim';
        case 'israelite':
          return node.lineage === 'israelite' || node.id === 'ibrahim';
        case 'scripture':
          return Boolean(node.scriptureBn);
        case 'other_prophets':
          return node.lineage === 'other_prophets';
        case 'all':
        default:
          return true;
      }
    },
    [activeFilter, searchQuery]
  );

  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) || null : null;

  const connectedContext = useMemo(() => {
    if (!selectedNode) return { parents: [] as ProphetTreeNode[], children: [] as ProphetTreeNode[], kin: [] as ProphetTreeNode[], edgeIds: new Set<string>() };
    const parents: ProphetTreeNode[] = [];
    const children: ProphetTreeNode[] = [];
    const kin: ProphetTreeNode[] = [];
    const edgeIds = new Set<string>();

    PROPHET_TREE_EDGES.forEach((edge) => {
      if (edge.to === selectedNode.id) {
        const other = nodeMap.get(edge.from);
        if (other) {
          edgeIds.add(edge.id);
          if (edge.kind === 'kinship') kin.push(other);
          else parents.push(other);
        }
      } else if (edge.from === selectedNode.id) {
        const other = nodeMap.get(edge.to);
        if (other) {
          edgeIds.add(edge.id);
          if (edge.kind === 'kinship') kin.push(other);
          else children.push(other);
        }
      }
    });

    return { parents, children, kin, edgeIds };
  }, [selectedNode, nodeMap]);

  const handleSelectNode = (nodeId: string) => {
    if (soundEnabled) soundHaptics.playTap();
    setSelectedSideProphet(null);
    setSelectedNodeId(nodeId);
  };

  const handleSelectSideProphet = (sp: SidePanelProphet) => {
    if (soundEnabled) soundHaptics.playTap();
    setSelectedNodeId(null);
    setSelectedSideProphet(sp);
  };

  const handleZoomChange = (nextZoom: number) => {
    if (soundEnabled) soundHaptics.playTap();
    setZoom(Math.min(1.25, Math.max(0.3, Number(nextZoom.toFixed(2)))));
  };

  const handleFitScreen = () => {
    if (soundEnabled) soundHaptics.playTap();
    const containerWidth = scrollRef.current?.clientWidth || 900;
    const fitted = Math.min(1.0, Math.max(0.3, (containerWidth - 24) / TREE_CANVAS_WIDTH));
    setZoom(Number(fitted.toFixed(2)));
  };

  const filterChips: Array<{ key: TreeFilterKey; labelBn: string; labelEn: string; labelAr: string }> = [
    { key: 'all', labelBn: 'সম্পূর্ণ ধারা (২৮+)', labelEn: 'Full Lineage (28+)', labelAr: 'الكل' },
    { key: 'ulul_azm', labelBn: 'উলুল আযম (৫)', labelEn: 'Ulul Azm (5)', labelAr: 'أولو العزم' },
    { key: 'early', labelBn: 'আদি যুগ (আদম–ছালেহ)', labelEn: 'Early Era', labelAr: 'الأنبياء الأوائل' },
    { key: 'ishmaelite', labelBn: 'ইসমাঈলী ও কুরাইশ', labelEn: 'Ishmaelite & Arab', labelAr: 'الفرع الإسماعيلي' },
    { key: 'israelite', labelBn: 'বনী ইসরাঈল ধারা', labelEn: 'Banu Israil', labelAr: 'بنو إسرائيل' },
    { key: 'scripture', labelBn: 'কিতাব ও সহীফা', labelEn: 'Scripture Bearers', labelAr: 'أصحاب الكتب' },
    { key: 'other_prophets', labelBn: 'সমান্তরাল ধারা', labelEn: 'Other Branches', labelAr: 'فروع أخرى' },
  ];

  const branchGroups = useMemo(() => {
    const groups: Array<{
      id: string;
      titleBn: string;
      titleEn: string;
      subtitleBn: string;
      subtitleEn: string;
      nodeIds: string[];
    }> = [
      {
        id: 'bg-early',
        titleBn: '১. মানবজাতির সূচনা ও প্রাচীন নবীগণ (আদম → ইদরীস → নূহ → হূদ ও ছালেহ)',
        titleEn: '1. Dawn of Humanity & Ancient Prophets (Adam → Idris → Nuh → Hud & Salih)',
        subtitleBn: 'আদম, হাওয়া, কাবীল, হাবীল, শীস → আনূশ, কাইনান, মাহলাঈল, আল-ইয়ারাদ → ইদরীস → মাতূশালাখ, লামিক → নূহ → সাম, হাম, ইয়াফিস, ইয়াম → হূদ ও ছালেহ (আ.)',
        subtitleEn: 'Adam, Hawwa, Qabil, Habil, Shayth → Anoush..Al-Yarad → Idris → Mattushalah, Lamick → Nuh → Sons → Hud & Salih (AS)',
        nodeIds: [
          'adam', 'hawwa', 'qabil', 'habil', 'shayth',
          'anoush', 'qinan', 'mahalalel', 'al_yarad', 'idris',
          'mattushalah', 'lamick', 'nuh',
          'sam', 'ham', 'yafith', 'yam',
          'arfakhshad', 'shalikh', 'eram', 'owa', 'aad_nation', 'kasir', 'thamud_nation',
          'hud', 'salih',
        ],
      },
      {
        id: 'bg-abrahamic',
        titleBn: '২. হূদ থেকে ইবরাহীম (আ.), লূত (আ.) ও শো‘আয়েব (আ.)',
        titleEn: '2. Hud to Ibrahim (AS), Lut (AS) & Shu‘ayb (AS)',
        subtitleBn: 'ফালিখ → রাউ → সারূখ → নাহূর → আযর ও হারান → খলীলুল্লাহ ইবরাহীম (আ.), হাজেরা, সারা, লূত (আ.), মাদইয়ান ও শো‘আয়েব (আ.)',
        subtitleEn: 'Falikh → Rau → Sarukh → Nahur → Aazar & Haran → Ibrahim (AS), Hajar, Sarah, Lut (AS), Madyan & Shu‘ayb (AS)',
        nodeIds: ['falikh', 'rau', 'sarukh', 'nahur', 'azar', 'haran', 'ibrahim', 'hajar', 'sarah', 'lut', 'madyan', 'shuayb'],
      },
      {
        id: 'bg-ishmaelite',
        titleBn: '৩. ইসমাঈলী ও কুরাইশের সম্পূর্ণ ২০ ধাপ → শেষনবী (ﷺ), আহলে বাইত ও ৪ খলীফা',
        titleEn: '3. Full Ishmaelite & 20-Step Quraysh Lineage → Muhammad (SAW) & 4 Caliphs',
        subtitleBn: 'ইসমাঈল (আ.) → আদনান..আব্দুল মুত্তালিব (২০ ধাপ) → ৬ চাচা-পিতা ও আমিনা → মুহাম্মাদ (ﷺ), ৪ স্ত্রী, ৭ সন্তান ও খোলাফায়ে রাশেদীন',
        subtitleEn: 'Ismail → Adnan to Abd al-Muttalib (20 steps) → Uncles & Parents → Muhammad (SAW), Wives, 7 Children & 4 Caliphs',
        nodeIds: [
          'ismail',
          'adnan', 'maad', 'nizar', 'mudhar', 'ilyas_mudhar', 'mudrikah', 'khuzaimah', 'kinanah', 'al_nazr', 'malik_quraysh',
          'fihr', 'ghalib', 'luay', 'kab_quraysh', 'murrah', 'kilab', 'qusay', 'abd_manaf', 'hashim', 'abd_muttalib',
          'abu_talib', 'abdullah_father', 'aminah', 'al_zubayr', 'hamza', 'al_abbas', 'abu_lahab',
          'khadijah', 'muhammad', 'aisha', 'hafsa', 'maria_qibtiyya',
          'fatimah', 'zainab_bint_muhammad', 'ruqayyah', 'umme_kulthum', 'qasim', 'abdullah_ibn_muhammad', 'ibrahim_ibn_muhammad',
          'abu_bakr', 'umar', 'uthman', 'ali', 'hasan_husayn',
        ],
      },
      {
        id: 'bg-israelite',
        titleBn: '৪. বনী ইসরাঈল নবুয়তী ধারা (ইসহাক্ব ও ইয়াকূব আ.)',
        titleEn: '4. Banu Israil Prophetic Lineage (Ishaq & Yaqub AS)',
        subtitleBn: 'ইসহাক্ব → ইয়াকূব → ইউসুফ, লাভী (কাহাত→ইমরান→মূসা, হারূন, মারইয়াম), যূশা‘, ইয়াহুদা (শামউইল→দাঊদ→সুলায়মান→ফাকূয), যাকারিয়া, ইয়াহইয়া, মারইয়াম ও ঈসা (আ.)',
        subtitleEn: 'Ishaq → Yaqub → Yusuf, Lawi (Kehath→Imran→Musa, Harun), Yusha, Yahuda (Shamwil→Dawud→Sulayman→Faqud), Zakariyya, Yahya, Maryam & Isa (AS)',
        nodeIds: [
          'ishaq', 'yaqub', 'yusuf',
          'lawi', 'kehath', 'imran_musa', 'asiya', 'saffurah', 'harun', 'maryam_sister_musa', 'musa', 'yusha',
          'yahuda', 'shamwil', 'dawud', 'sulayman', 'ilyas', 'al_yasa',
          'faqud', 'al_isabat', 'hannah', 'imran_maryam', 'zakariyya', 'yahya', 'maryam', 'isa',
        ],
      },
      {
        id: 'bg-other',
        titleBn: '৫. সমান্তরাল ধারা (ঈসু ও বিনইয়ামীন শাখা)',
        titleEn: '5. Parallel Branches (Esu & Benyamin Lines)',
        subtitleBn: 'ঈসু → আইয়ূব (আ.) ও যুল-কিফল (আ.) এবং বিনইয়ামীন → মাত্তা → ইউনুস (আ.)',
        subtitleEn: 'Esu → Ayyub (AS) & Dhul-Kifl (AS), and Benyamin → Amittai (Matta) → Yunus (AS)',
        nodeIds: ['esu', 'ayyub', 'dhul_kifl', 'benyamin', 'amittai_matta', 'yunus'],
      },
    ];

    return groups
      .map((g) => {
        const nodes = g.nodeIds
          .map((id) => nodeMap.get(id))
          .filter((n): n is ProphetTreeNode => Boolean(n))
          .filter((n) => (activeFilter === 'all' && !searchQuery.trim() ? true : nodeMatchesFilterAndQuery(n)));
        return { ...g, nodes };
      })
      .filter((g) => g.nodes.length > 0);
  }, [activeFilter, searchQuery, nodeMap, nodeMatchesFilterAndQuery]);

  const filteredSideProphets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SIDE_PANEL_PROPHETS.filter((sp) => {
      if (sideTierFilter !== 'all' && sp.evidenceTier !== sideTierFilter) return false;
      if (!q) return true;
      return [
        sp.nameBn,
        sp.nameEn,
        sp.nameAr,
        sp.statusBn,
        sp.statusEn,
        sp.eraOrRegionBn,
        sp.eraOrRegionEn,
        sp.reasonNotInTreeBn,
        sp.summaryBn,
        sp.refBn,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [sideTierFilter, searchQuery]);

  const branchSideProphets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SIDE_PANEL_PROPHETS.filter((sp) => {
      if (!q) return true;
      return [
        sp.nameBn,
        sp.nameEn,
        sp.nameAr,
        sp.statusBn,
        sp.statusEn,
        sp.eraOrRegionBn,
        sp.reasonNotInTreeBn,
        sp.summaryBn,
        sp.refBn,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [searchQuery]);

  const ranked25Nodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROPHET_TREE_NODES.filter((n) => n.isProphet25 && n.rank)
      .sort((a, b) => (a.rank || 0) - (b.rank || 0))
      .filter((n) => {
        if (!q) return true;
        return [n.nameBn, n.nameEn, n.nameAr, n.eraOrRegionBn, n.eraOrRegionEn, n.scriptureBn || '']
          .join(' ')
          .toLowerCase()
          .includes(q);
      });
  }, [searchQuery]);

  const filteredOtherFigures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OTHER_QURANIC_FIGURES.filter((f) => {
      if (figureFilter !== 'all' && f.category !== figureFilter) return false;
      if (!q) return true;
      return [f.nameBn, f.nameEn, f.nameAr, f.identificationBn, f.identificationEn, f.refBn]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [figureFilter, searchQuery]);

  const buildNodeShareContent = useCallback(
    (node: ProphetTreeNode): ShareableContent => {
      const name = isBn ? node.nameBn : node.nameEn;
      const role = isBn ? node.roleBn : node.roleEn;
      const region = isBn ? node.eraOrRegionBn : node.eraOrRegionEn;
      const details = resolveNodeRichDetails(node);
      const eventsBlock =
        details.events.length > 0
          ? [
              isBn ? '═══ ঘটনাপ্রবাহ ═══' : '═══ KEY EVENTS ═══',
              ...details.events.map((ev, idx) => `${formatNum(idx + 1, isBn)}. ${ev.title}\n   ${ev.detail}`),
            ].join('\n')
          : '';
      const refText = details.references.join(' · ');

      return {
        id: `prophet-tree-node-${node.id}`,
        badge: node.rank
          ? isBn
            ? `বংশলতিকা · ক্রমিক ${padRank(node.rank, true)} / ২৫`
            : `Family Tree · #${node.rank} of 25`
          : getLineageLabel(node.lineage, isBn, isAr),
        title: name,
        subtitle: `${role} (${node.nameAr})`,
        arabic: node.nameAr,
        body: details.summary,
        meta: [
          { label: isBn ? 'বংশধারা' : 'Lineage', value: getLineageLabel(node.lineage, isBn, isAr) },
          { label: isBn ? 'সময়কাল ও অঞ্চল' : 'Era & Region', value: region },
          ...(node.quranMentions
            ? [
                {
                  label: isBn ? 'কুরআনে উল্লেখ' : 'Quran Mentions',
                  value: isBn ? `${toBnDigits(node.quranMentions)} বার` : `${node.quranMentions} times`,
                },
              ]
            : []),
          ...(node.scriptureBn
            ? [{ label: isBn ? 'আসমানি কিতাব' : 'Scripture', value: isBn ? node.scriptureBn : node.scriptureEn || '' }]
            : []),
        ],
        fullDocumentText: [
          details.history,
          eventsBlock,
          details.scholarlyNote ? `${isBn ? 'তাহক্বীক্ব' : 'Scholarly Note'}: ${details.scholarlyNote}` : '',
          `${isBn ? 'তথ্যসূত্র' : 'References'}: ${refText}`,
        ]
          .filter(Boolean)
          .join('\n\n'),
        reference: refText,
        fileNamePrefix: `ZikrPlus-Prophet-Tree-${node.id}`,
      };
    },
    [isBn, isAr, resolveNodeRichDetails]
  );

  const buildSideProphetShareContent = useCallback(
    (sp: SidePanelProphet): ShareableContent => {
      const details = resolveSideRichDetails(sp);
      const eventsBlock =
        details.events.length > 0
          ? [
              isBn ? '═══ ঘটনাপ্রবাহ ═══' : '═══ KEY EVENTS ═══',
              ...details.events.map((ev, idx) => `${formatNum(idx + 1, isBn)}. ${ev.title}\n   ${ev.detail}`),
            ].join('\n')
          : '';
      const refText = details.references.join(' · ');

      return {
        id: `side-prophet-${sp.id}`,
        badge: getSideTierLabel(sp.evidenceTier, isBn, isAr),
        title: isBn ? sp.nameBn : sp.nameEn,
        subtitle: `${isBn ? sp.statusBn : sp.statusEn} (${sp.nameAr})`,
        arabic: sp.nameAr,
        body: details.summary,
        meta: [
          { label: isBn ? 'শরয়ী প্রমাণ' : 'Evidence Tier', value: getSideTierLabel(sp.evidenceTier, isBn, isAr) },
          { label: isBn ? 'সময়কাল ও অঞ্চল' : 'Era & Region', value: isBn ? sp.eraOrRegionBn : sp.eraOrRegionEn },
        ],
        highlights: [isBn ? sp.reasonNotInTreeBn : sp.reasonNotInTreeEn],
        reference: refText,
        fullDocumentText: [
          `${isBn ? 'মূল বংশ-ট্রি-তে অবস্থান' : 'Placement Note'}: ${isBn ? sp.reasonNotInTreeBn : sp.reasonNotInTreeEn}`,
          details.history,
          eventsBlock,
          details.scholarlyNote ? `${isBn ? 'তাহক্বীক্ব' : 'Scholarly Note'}: ${details.scholarlyNote}` : '',
          `${isBn ? 'সূত্র' : 'Ref'}: ${refText}`,
        ]
          .filter(Boolean)
          .join('\n\n'),
        fileNamePrefix: `ZikrPlus-Prophet-${sp.id}`,
      };
    },
    [isBn, isAr, resolveSideRichDetails]
  );

  const buildBranchGroupShareContent = useCallback(
    (titleBn: string, titleEn: string, subtitleBn: string, subtitleEn: string, nodes: ProphetTreeNode[]): ShareableContent => ({
      id: `prophet-branch-${titleEn.slice(0, 24).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      badge: isBn ? 'নবীগণের বংশধারা' : 'Prophetic Lineage Branch',
      title: isBn ? titleBn : titleEn,
      subtitle: isBn ? subtitleBn : subtitleEn,
      arabic: 'ذُرِّيَّةً بَعْضُهَا مِن بَعْضٍ',
      body: nodes
        .map(
          (n, idx) =>
            `${formatNum(idx + 1, isBn)}. ${isBn ? n.nameBn : n.nameEn} (${n.nameAr}) — ${
              isBn ? n.roleBn : n.roleEn
            } [${isBn ? n.eraOrRegionBn : n.eraOrRegionEn}]`
        )
        .join('\n'),
      fullDocumentText: nodes
        .map(
          (n, idx) =>
            `${formatNum(idx + 1, isBn)}. ${isBn ? n.nameBn : n.nameEn} (${n.nameAr})\n   ${
              isBn ? n.roleBn : n.roleEn
            } · ${isBn ? n.eraOrRegionBn : n.eraOrRegionEn}\n   ${isBn ? n.noteBn : n.noteEn}`
        )
        .join('\n\n'),
      reference: isBn
        ? 'আল-কুরআনুল কারীম · আর-রাহীকুল মাখতূম · আল-বিদায়া ওয়ান নিহায়া'
        : 'The Holy Quran · Ar-Raheeq Al-Makhtum · Al-Bidayah wan-Nihayah',
      fileNamePrefix: 'ZikrPlus-Prophets-Branch',
    }),
    [isBn]
  );

  const build25TableShareContent = useCallback((): ShareableContent => {
    const lines = ranked25Nodes.map(
      (n) =>
        `${formatNum(n.rank || 0, isBn)}. ${isBn ? n.nameBn : n.nameEn} (${n.nameAr}) — ${
          isBn ? n.eraOrRegionBn : n.eraOrRegionEn
        }${n.quranMentions ? ` [${isBn ? `কুরআনে ${toBnDigits(n.quranMentions)} বার` : `${n.quranMentions}x in Quran`}]` : ''}${
          n.scriptureBn ? ` · ${isBn ? n.scriptureBn : n.scriptureEn}` : ''
        }`
    );
    return {
      id: 'prophets-25-table',
      badge: isBn ? 'কুরআনের ২৫ নবী তালিকা' : '25 Quranic Prophets Table',
      title: isBn
        ? 'কুরআনে বর্ণিত ২৫ জন নবী ও রাসূলের ক্রমবিন্যস্ত তালিকা'
        : 'Chronological Table of 25 Prophets Named in the Quran',
      subtitle: 'الأنبياء والرسل في القرآن الكريم',
      arabic: 'لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ',
      body: lines.slice(0, 12).join('\n'),
      fullDocumentText: lines.join('\n\n'),
      reference: isBn ? 'আল-কুরআনুল কারীম ও ছহীহ হাদীস' : 'The Holy Quran & Sahih Hadith',
      fileNamePrefix: 'ZikrPlus-25-Prophets-Table',
    };
  }, [ranked25Nodes, isBn]);

  const buildOtherFiguresShareContent = useCallback((): ShareableContent => {
    const lines = filteredOtherFigures.map(
      (f, idx) =>
        `${formatNum(idx + 1, isBn)}. ${isBn ? f.nameBn : f.nameEn} (${f.nameAr})\n   ${
          isBn ? f.identificationBn : f.identificationEn
        }\n   [${isBn ? f.refBn : f.refEn}]`
    );
    return {
      id: 'quran-other-notable-figures',
      badge: isBn ? 'কুরআনে বর্ণিত ব্যক্তিত্ব' : 'Notable Quranic Figures',
      title: isBn
        ? 'কুরআনে উল্লেখিত অন্যান্য প্রসিদ্ধ ব্যক্তিত্ব ও নাম'
        : 'Other Notable Names Mentioned in the Quran',
      subtitle: 'شخصيات مذكورة في القرآن الكريم',
      arabic: 'لَقَدْ كَانَ فِي قَصَصِهِمْ عِبْرَةٌ',
      body: lines.slice(0, 10).join('\n\n'),
      fullDocumentText: lines.join('\n\n'),
      reference: isBn ? 'আল-কুরআনুল কারীম ও তাফসীরে ইবনে কাছীর' : 'The Holy Quran & Tafsir Ibn Kathir',
      fileNamePrefix: 'ZikrPlus-Quran-Notable-Figures',
    };
  }, [filteredOtherFigures, isBn]);

  const buildSideIndexShareContent = useCallback((): ShareableContent => {
    const lines = SIDE_PANEL_PROPHETS.map(
      (sp, idx) =>
        `${formatNum(idx + 1, isBn)}. ${isBn ? sp.nameBn : sp.nameEn} (${sp.nameAr}) — ${getSideTierLabel(
          sp.evidenceTier,
          isBn,
          isAr
        )}\n   ${isBn ? sp.reasonNotInTreeBn : sp.reasonNotInTreeEn}\n   ${
          isBn ? sp.summaryBn : sp.summaryEn
        }\n   [${isBn ? sp.refBn : sp.refEn}]`
    );
    return {
      id: 'prophets-side-panel-index',
      badge: isBn ? 'ট্রি-র বাইরের নবী তালিকা' : 'Side Index Prophets',
      title: isBn
        ? 'ট্রি-র বাইরের ও বংশলতিকাবিহীন নবীগণ (পার্শ্ব-তালিকা)'
        : 'Prophets Outside Direct Lineage Tree (Side Index)',
      subtitle: 'الأنبياء المذكورون في السنة والتفسير',
      arabic: 'وَرُسُلًا لَّمْ نَقْصُصْهُمْ عَلَيْكَ',
      body: lines.slice(0, 8).join('\n\n'),
      fullDocumentText: lines.join('\n\n'),
      reference: isBn ? 'কুরআন, ছহীহ হাদীস ও তাফসীরে ইবনে কাছীর' : 'Quran, Sahih Hadith & Tafsir Ibn Kathir',
      fileNamePrefix: 'ZikrPlus-Side-Prophets-List',
    };
  }, [isBn, isAr]);

  const buildActiveViewShareContent = useCallback((): ShareableContent => {
    if (viewMode === 'humanity') {
      const eraLines = HUMANITY_ERAS_LIST.map(
        (e, i) =>
          `${formatNum(i + 1, isBn)}. ${isBn ? e.titleBn : e.titleEn}\n   ${
            isBn ? 'মূল ধারা' : 'Root'
          }: ${isBn ? e.rootOrProphetBn : e.rootOrProphetEn}\n   ${
            isBn ? 'কীভাবে বিভক্ত' : 'How Split'
          }: ${isBn ? e.howSplitBn : e.howSplitEn}\n   ${
            isBn ? 'আজকের অবস্থান' : 'Today'
          }: ${isBn ? e.whereTodayBn : e.whereTodayEn}\n   ${isBn ? e.summaryBn : e.summaryEn}`
      );
      const nationLines = HUMANITY_PERSON_TO_NATION_LIST.map(
        (p, i) =>
          `${formatNum(i + 1, isBn)}. ${isBn ? p.ancestorPersonBn : p.ancestorPersonEn} → ${
            isBn ? p.nationsFormedBn : p.nationsFormedEn
          }\n   ${isBn ? p.howDividedBn : p.howDividedEn} | ${isBn ? p.whereTodayBn : p.whereTodayEn}`
      );
      return {
        id: 'humanity-branches-complete',
        badge: isBn ? 'মানবজাতির মূল শাখা' : 'Main Branches of Humanity',
        title: isBn
          ? 'আদম (আ.) ও নূহ (আ.) থেকে আজকের মানবজাতির শাখা ও বংশতালিকা'
          : 'Main Branches of Humanity from Adam & Nuh (AS) to Today',
        subtitle: 'أنساب البشرية من آدم ونوح عليهما السلام',
        arabic: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ',
        body: isBn
          ? 'হযরত আদম (আ.) ও মহাপ্লাবন-পরবর্তী হযরত নূহ (আ.)-এর তিন পুত্র সাম, হাম ও ইয়াফিস থেকে কীভাবে পৃথিবীর সকল জাতিগোষ্ঠী বিভক্ত হয়ে আজকের ১৯৫+ দেশে বসবাস করছে তার পূর্ণাঙ্গ ঐতিহাসিক ও কুরআনী মানচিত্র।'
          : 'Historical and scriptural overview of how humanity branched out from Adam (AS) and the three sons of Nuh (AS) — Sam, Ham, and Yafith — into modern nations.',
        fullDocumentText: [
          isBn ? '═══ মানবজাতির যুগভিত্তিক বিভাজন ═══' : '═══ HUMANITY ERAS & SPLITS ═══',
          eraLines.join('\n\n'),
          '',
          isBn ? '═══ ব্যক্তি থেকে জাতিগোষ্ঠী তালিকা ═══' : '═══ PERSON TO NATION DIRECTORY ═══',
          nationLines.join('\n\n'),
        ].join('\n\n'),
        reference: isBn ? 'সূরা হুজুরাত ৪৯:১৩ · আল-বিদায়া ওয়ান নিহায়া · আর-রাহীকুল মাখতূম' : 'Quran 49:13 · Al-Bidayah · Ar-Raheeq Al-Makhtum',
        fileNamePrefix: 'ZikrPlus-Humanity-Branches-Tree',
      };
    }

    if (viewMode === 'list') {
      return build25TableShareContent();
    }

    const fullTreeLines = PROPHET_TREE_NODES.map(
      (n, i) =>
        `${formatNum(i + 1, isBn)}. ${isBn ? n.nameBn : n.nameEn} (${n.nameAr}) — ${
          isBn ? n.roleBn : n.roleEn
        }\n   ${getLineageLabel(n.lineage, isBn, isAr)} · ${isBn ? n.eraOrRegionBn : n.eraOrRegionEn}\n   ${
          isBn ? n.noteBn : n.noteEn
        }`
    );

    return {
      id: 'prophets-family-tree-complete',
      badge: isBn ? 'নবী ও রাসূলগণের বংশলতিকা' : 'Prophets Family Tree',
      title: isBn
        ? 'নবী ও রাসূলগণের পবিত্র বংশলতিকা (আদম আ. থেকে মুহাম্মাদ ﷺ)'
        : 'Sacred Family Tree of the Prophets (Adam AS to Muhammad SAW)',
      subtitle: 'شَجَرَةُ الْأَنْبِيَاءِ وَالرُّسُلِ',
      arabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ',
      body: isBn
        ? `আদম (আ.) থেকে ইদরীস ও নূহ (আ.), আবুল আম্বিয়া ইবরাহীম (আ.), ইসমাঈলী-কুরাইশ ধারা (মুহাম্মাদ ﷺ) এবং ইসহাক্ব-বনী ইসরাঈল ধারার (মূসা, দাঊদ, সুলায়মান, ঈসা আ.) মোট ${toBnDigits(
            PROPHET_TREE_NODES.length
          )}টি বংশ-নোড ও পার্শ্ববর্তী নবী-তালিকা।`
        : `Complete genealogical map connecting ${PROPHET_TREE_NODES.length} nodes from Adam (AS) and Nuh (AS) through Ibrahim (AS) into Ishmaelite-Quraysh and Banu Israil branches.`,
      meta: [
        { label: isBn ? 'বংশ-নোড' : 'Tree Nodes', value: formatNum(PROPHET_TREE_NODES.length, isBn) },
        { label: isBn ? 'কুরআনের নবী' : 'Quranic Prophets', value: formatNum(25, isBn) },
        { label: isBn ? 'পার্শ্ব নবী তালিকা' : 'Side Index', value: formatNum(SIDE_PANEL_PROPHETS.length, isBn) },
      ],
      fullDocumentText: fullTreeLines.join('\n\n'),
      reference: isBn
        ? 'আল-কুরআনুল কারীম · আর-রাহীকুল মাখতূম · আল-বিদায়া ওয়ান নিহায়া · নবীদের কাহিনী'
        : 'The Holy Quran · Ar-Raheeq Al-Makhtum · Al-Bidayah wan-Nihayah',
      fileNamePrefix: 'ZikrPlus-Prophets-Family-Tree',
    };
  }, [viewMode, isBn, isAr, build25TableShareContent]);

  return (
    <div
      data-highlight-section="prophets_25"
      data-highlight-source={isBn ? 'নবী ও রাসূলগণের বংশলতিকা' : 'Prophets Family Tree'}
      className="space-y-4 pb-10 animate-in fade-in duration-200"
    >
      {/* QuranView-Matched Flat Header */}
      <div
        className={`pb-3.5 border-b space-y-2.5 transition-colors ${
          isDay ? 'border-[#dcebe8] text-slate-900' : 'border-[#163640] text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onBack();
              }}
              aria-label={isBn ? 'ফিরে যান' : 'Back'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center shrink-0 transition cursor-pointer active:scale-95 ${
                isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-[#006747]'
                  : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:border-emerald-500'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <GitBranch
              className={`w-5 h-5 shrink-0 hidden sm:block ${
                isDay ? 'text-[#006747]' : 'text-emerald-400'
              }`}
            />

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 min-w-0">
                <h1
                  className={`text-base sm:text-xl font-black tracking-tight leading-tight truncate ${
                    isDay ? 'text-[#006747]' : 'text-white'
                  }`}
                >
                  {isBn
                    ? 'নবী ও রাসূলগণের বংশলতিকা'
                    : isAr
                    ? 'شجرة الأنبياء والرسل'
                    : 'Prophets Family Tree'}
                </h1>
                <span
                  className={`text-xs font-semibold font-arabic hidden md:inline shrink-0 ${
                    isDay ? 'text-emerald-700/80' : 'text-emerald-300/80'
                  }`}
                >
                  شَجَرَةُ الْأَنْبِيَاءِ وَالرُّسُلِ
                </span>
              </div>
              <p
                className={`text-[11px] leading-tight mt-0.5 truncate ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? 'আদম (আ.) থেকে মুহাম্মাদ (ﷺ) • মূল বংশ-ট্রি ও পার্শ্ববর্তী নবী-তালিকা'
                  : 'Adam (AS) to Muhammad (SAW) • Connected Tree & Side Index'}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                onSwitchToBiographies();
              }}
              title={isBn ? '২৫ নবীর জীবনী' : '25 Biographies'}
              aria-label={isBn ? '২৫ নবীর জীবনী' : '25 Biographies'}
              className={`px-2 sm:px-2.5 py-1.5 min-h-[32px] sm:min-h-[36px] rounded-lg border text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition active:scale-95 cursor-pointer ${
                isDay
                  ? 'bg-white border-slate-200 text-[#006747] hover:bg-emerald-50'
                  : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:bg-[#132634]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">{isBn ? '২৫ নবীর জীবনী' : '25 Biographies'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setIsSearchOpen((prev) => {
                  if (prev && searchQuery) setSearchQuery('');
                  return !prev;
                });
              }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center shrink-0 transition active:scale-95 cursor-pointer ${
                isSearchOpen || searchQuery
                  ? isDay
                    ? 'bg-[#006A4E] border-[#006A4E] text-white'
                    : 'bg-emerald-600 border-emerald-500 text-white'
                  : isDay
                  ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-[#006A4E]'
                  : 'bg-[#0e1c26] border-[#1a3342] text-emerald-300 hover:border-emerald-500'
              }`}
              title={isBn ? 'নবী বা ধারা খুঁজুন' : 'Search tree'}
              aria-label={isBn ? 'খুঁজুন' : 'Search'}
            >
              {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <ShareDownloadButtons
              variant="compact"
              selectedLanguage={selectedLanguage}
              themeMode={themeMode}
              onShare={() => openShare(buildActiveViewShareContent(), 'share')}
              onDownload={() => openShare(buildActiveViewShareContent(), 'download')}
            />
          </div>
        </div>
      </div>

      {/* Expandable Search Input */}
      {(isSearchOpen || searchQuery.trim().length > 0) && (
        <div className="relative animate-in fade-in duration-150">
          <Search
            className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDay ? 'text-slate-400' : 'text-emerald-400/70'
            }`}
          />
          <input
            type="text"
            autoFocus={isSearchOpen}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isBn
                ? 'ট্রি-তে যেকোনো নবী, বংশ বা কিতাবের নাম খুঁজুন (যেমন: ইবরাহীম, মূসা, কুরাইশ)...'
                : 'Highlight any prophet, lineage, or scripture in the tree...'
            }
            className={`w-full min-h-[44px] pl-10 pr-10 rounded-2xl border text-xs sm:text-sm font-medium outline-none transition ${
              isDay
                ? 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-[#006A4E]'
                : 'bg-[#082026] border-teal-900/70 text-white placeholder:text-slate-400 focus:border-emerald-400'
            }`}
          />
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setIsSearchOpen(false);
            }}
            aria-label="Clear search"
            className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer ${
              isDay ? 'text-slate-500 hover:bg-slate-100' : 'text-slate-400 hover:bg-teal-900/50'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* View Mode Tabs + Lineage Filter Strip */}
      <div className="space-y-2.5">
        <div
          className={`inline-flex p-1 rounded-2xl border w-full sm:w-auto ${
            isDay ? 'bg-[#f3f8f6] border-emerald-200/80' : 'bg-[#071a20] border-teal-900/60'
          }`}
        >
          {(
            [
              { id: 'tree', icon: GitBranch, bn: 'নবী-ট্রি চার্ট', en: 'Prophets Tree' },
              { id: 'humanity', icon: Globe2, bn: 'মানবজাতির মূল শাখা', en: 'Humanity Tree' },
              { id: 'branches', icon: Layers, bn: 'বংশধারা', en: 'Lineages' },
              { id: 'list', icon: ListChecks, bn: '২৫ নবী ও অন্যান্য', en: 'Table & Figures' },
            ] as const
          ).map((tab) => {
            const IconComp = tab.icon;
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setViewMode(tab.id);
                }}
                className={`flex-1 sm:flex-initial min-h-[40px] px-3.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-[#006A4E] text-white shadow-xs'
                    : isDay
                    ? 'text-slate-600 hover:text-[#006A4E]'
                    : 'text-slate-300 hover:text-emerald-300'
                }`}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">{isBn ? tab.bn : tab.en}</span>
              </button>
            );
          })}
        </div>

        {viewMode !== 'list' && viewMode !== 'humanity' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {filterChips.map((chip) => {
              const active = activeFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) soundHaptics.playTap();
                    setActiveFilter(chip.key);
                  }}
                  className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    active
                      ? 'bg-[#006A4E] text-white border-[#006A4E]'
                      : isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                      : 'bg-[#082026] border-teal-900/60 text-slate-300 hover:border-emerald-500/50'
                  }`}
                >
                  {isBn ? chip.labelBn : isAr ? chip.labelAr : chip.labelEn}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* MODE 1: INTERACTIVE VISUAL TREE CHART                               */}
      {/* =================================================================== */}
      {viewMode === 'tree' && (
        <div className="space-y-2 w-full">
          {/* Sleek Toolbar: Legend + Zoom + Side Panel Toggle */}
          <div
            className={`rounded-2xl border px-3 py-2 flex items-center justify-between gap-2 ${
              isDay
                ? 'bg-white border-emerald-200/80'
                : 'bg-[#082026] border-teal-900/60'
            }`}
          >
            {/* Legend */}
            <div className="flex items-center gap-x-2.5 sm:gap-x-3.5 text-[10.5px] sm:text-[11px] font-bold overflow-x-auto scrollbar-none min-w-0 flex-1">
              <span className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
                <span className="w-4 h-0.5 bg-emerald-500 inline-block rounded-full" />
                <span className={isDay ? 'text-slate-600' : 'text-slate-300'}>
                  {isBn ? 'সরাসরি প্রজন্ম' : 'Direct'}
                </span>
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
                <span className="w-4 border-t-2 border-dashed border-sky-500 inline-block" />
                <span className={isDay ? 'text-slate-600' : 'text-slate-300'}>
                  {isBn ? 'বহু প্রজন্ম' : 'Generations'}
                </span>
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
                <span className="w-4 border-t-2 border-dotted border-amber-500 inline-block" />
                <span className={isDay ? 'text-slate-600' : 'text-slate-300'}>
                  {isBn ? 'বৈবাহিক / আত্মীয়তা' : 'Kinship'}
                </span>
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap shrink-0">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className={isDay ? 'text-slate-600' : 'text-slate-300'}>
                  {isBn ? 'উলুল আযম (৫)' : 'Ulul Azm'}
                </span>
              </span>
            </div>

            {/* Zoom + Side Panel Toggle Controls */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleZoomChange(zoom - 0.1)}
                aria-label={isBn ? 'ছোট করুন' : 'Zoom out'}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#006A4E]'
                    : 'bg-[#0c262d] border-teal-800/70 text-emerald-200 hover:border-emerald-400'
                }`}
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span
                className={`px-1.5 text-xs font-extrabold tabular-nums min-w-[44px] text-center ${
                  isDay ? 'text-slate-700' : 'text-emerald-200'
                }`}
              >
                {formatNum(Math.round(zoom * 100), isBn)}%
              </span>
              <button
                type="button"
                onClick={() => handleZoomChange(zoom + 0.1)}
                aria-label={isBn ? 'বড় করুন' : 'Zoom in'}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#006A4E]'
                    : 'bg-[#0c262d] border-teal-800/70 text-emerald-200 hover:border-emerald-400'
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleFitScreen}
                title={isBn ? 'স্ক্রিনে ফিট করুন' : 'Fit to screen'}
                className={`h-8 px-2.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition cursor-pointer ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#006A4E]'
                    : 'bg-[#0c262d] border-teal-800/70 text-emerald-200 hover:border-emerald-400'
                }`}
              >
                {zoom < 0.7 ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                <span className="hidden xs:inline">{isBn ? 'ফিট' : 'Fit'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleZoomChange(0.84);
                  setActiveFilter('all');
                  setSearchQuery('');
                  setSelectedNodeId(null);
                }}
                title={isBn ? 'রিসেট' : 'Reset'}
                className={`w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#006A4E]'
                    : 'bg-[#0c262d] border-teal-800/70 text-emerald-200 hover:border-emerald-400'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setIsSidePanelOpen((prev) => !prev);
                }}
                className={`h-8 px-2.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  isSidePanelOpen
                    ? isDay
                      ? 'bg-[#eef8f4] border-emerald-300 text-[#006A4E]'
                      : 'bg-[#0d2d34] border-emerald-500/50 text-emerald-300'
                    : 'bg-[#006A4E] border-[#006A4E] text-white'
                }`}
                title={isBn ? 'পার্শ্ব-তালিকা দেখুন বা লুকান' : 'Toggle side prophets panel'}
              >
                {isSidePanelOpen ? (
                  <PanelRightClose className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <PanelRightOpen className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="whitespace-nowrap">
                  {isBn
                    ? `বাইরের নবী (${formatNum(SIDE_PANEL_PROPHETS.length, true)})`
                    : `Beside (${SIDE_PANEL_PROPHETS.length})`}
                </span>
              </button>
            </div>
          </div>

          {/* Wide Hero Tree Workspace + Slim Compact Side Rail */}
          <div
            className={
              isSidePanelOpen
                ? 'grid grid-cols-1 lg:grid-cols-[1fr_224px] xl:grid-cols-[1fr_242px] gap-3 items-start'
                : 'grid grid-cols-1 items-start'
            }
          >
            {/* Left Column: Expansive Scrollable / Pannable Tree Viewport */}
            <div className="min-w-0 space-y-2">
              <div
                ref={scrollRef}
                style={{
                  backgroundImage: isDay
                    ? 'radial-gradient(rgba(0, 106, 78, 0.11) 1px, transparent 1px)'
                    : 'radial-gradient(rgba(52, 211, 153, 0.10) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
                className={`rounded-3xl border overflow-auto max-h-[82vh] min-h-[540px] sm:min-h-[620px] relative shadow-sm ${
                  isDay
                    ? 'bg-[#f6fbf8] border-emerald-200/90'
                    : 'bg-[#041318] border-teal-900/70'
                }`}
              >
                {/* Scaled Dimension Wrapper */}
                <div
                  style={{
                    width: `${TREE_CANVAS_WIDTH * zoom}px`,
                    height: `${TREE_CANVAS_HEIGHT * zoom}px`,
                    position: 'relative',
                  }}
                >
                  {/* Unscaled Coordinate Canvas */}
                  <div
                    ref={treeCanvasRef}
                    style={{
                      width: `${TREE_CANVAS_WIDTH}px`,
                      height: `${TREE_CANVAS_HEIGHT}px`,
                      transform: `scale(${zoom})`,
                      transformOrigin: 'top left',
                      position: 'relative',
                    }}
                  >
                    {/* Top-Left Ornamental Manuscript Title Block */}
                    <div
                      className={`absolute left-[36px] top-[24px] w-[385px] rounded-2xl border px-4 py-3 pointer-events-none ${
                        isDay
                          ? 'bg-white/85 border-emerald-200/80 text-slate-800'
                          : 'bg-[#072027]/85 border-teal-800/60 text-slate-100'
                      }`}
                    >
                      <div
                        dir="rtl"
                        className={`font-arabic text-base font-bold ${
                          isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                        }`}
                      >
                        بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ
                      </div>
                      <div
                        className={`text-sm font-black mt-0.5 ${
                          isDay ? 'text-[#006A4E]' : 'text-white'
                        }`}
                      >
                        {isBn
                          ? 'নবী ও রাসূলগণের পবিত্র বংশলতিকা'
                          : 'Sacred Family Tree of the Prophets'}
                      </div>
                      <div
                        className={`text-[10.5px] font-semibold mt-0.5 leading-snug ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        {isBn
                          ? 'আদম (আ.) → ইদরীস ও নূহ (আ.) → ইবরাহীম (আ.) → ইসমাঈল ও ইসহাক্ব → মুহাম্মাদ (ﷺ)'
                          : 'Adam (AS) → Idris & Nuh → Ibrahim → Ismail & Ishaq → Muhammad (SAW)'}
                      </div>
                    </div>

                    {/* Top-Right Summary & Ruling Note */}
                    <div
                      className={`absolute right-[36px] top-[24px] w-[365px] rounded-2xl border px-4 py-3 pointer-events-none ${
                        isDay
                          ? 'bg-white/85 border-amber-200/80 text-slate-800'
                          : 'bg-[#072027]/85 border-teal-800/60 text-slate-100'
                      }`}
                    >
                      <div
                        className={`text-xs font-black ${
                          isDay ? 'text-amber-800' : 'text-amber-300'
                        }`}
                      >
                        {isBn
                          ? `মোট ${formatNum(PROPHET_TREE_NODES.length, true)}টি বংশলতিকা নোড · ১,২৪,০০০ নবী`
                          : `${PROPHET_TREE_NODES.length} Connected Lineage Nodes · 124k Prophets`}
                      </div>
                      <div
                        className={`text-[10.5px] font-medium mt-1 leading-snug ${
                          isDay ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        {isBn
                          ? 'প্রত্যেক রাসূলই নবী, তবে প্রত্যেক নবী রাসূল নন। কুরআনে ২৫ জন নবীর নাম এসেছে; অন্যান্য প্রমাণিত ও মতভেদপূর্ণ নবীগণ ডানদিকের তালিকায়।'
                          : 'Every Rasool is a Nabi, while not every Nabi is a Rasool. Click any card for full biography & lineage.'}
                      </div>
                    </div>

                    {/* Subtle Era / Branch Backdrop Regions */}
                    <div
                      className={`absolute left-[35px] top-[1195px] w-[320px] h-[910px] rounded-3xl border border-dashed pointer-events-none ${
                        isDay
                          ? 'bg-emerald-100/25 border-emerald-400/55'
                          : 'bg-emerald-950/20 border-emerald-600/30'
                      }`}
                    >
                      <div
                        className={`text-center text-[11px] font-black tracking-wider pt-2 ${
                          isDay ? 'text-[#006A4E]' : 'text-emerald-300/85'
                        }`}
                      >
                        {isBn ? 'কুরাইশ বংশলতিকা (২০ ধাপ)' : 'QURAYSH LINEAGE (20 STEPS)'}
                      </div>
                    </div>

                    <div
                      className={`absolute left-[390px] top-[1185px] w-[945px] h-[885px] rounded-3xl border border-dashed pointer-events-none ${
                        isDay
                          ? 'bg-sky-100/20 border-sky-400/45'
                          : 'bg-sky-950/15 border-sky-600/25'
                      }`}
                    >
                      <div
                        className={`text-center text-[11px] font-black tracking-wider pt-2 ${
                          isDay ? 'text-sky-800' : 'text-sky-300/85'
                        }`}
                      >
                        {isBn ? 'বনী ইসরাঈল ও সমান্তরাল ধারা' : 'BANU ISRAIL & PARALLEL BRANCHES'}
                      </div>
                    </div>

                    {/* SVG Connectors Layer */}
                    <svg
                      viewBox={`0 0 ${TREE_CANVAS_WIDTH} ${TREE_CANVAS_HEIGHT}`}
                      width={TREE_CANVAS_WIDTH}
                      height={TREE_CANVAS_HEIGHT}
                      className="absolute inset-0 pointer-events-none"
                    >
                      {PROPHET_TREE_EDGES.map((edge: ProphetTreeEdge) => {
                        const fromNode = nodeMap.get(edge.from);
                        const toNode = nodeMap.get(edge.to);
                        if (!fromNode || !toNode) return null;

                        const { d, labelX, labelY } = buildConnectorPath(fromNode, toNode);
                        const style = getLineageStyles(edge.lineage, isDay, true);

                        const fromMatches = nodeMatchesFilterAndQuery(fromNode);
                        const toMatches = nodeMatchesFilterAndQuery(toNode);
                        const isFiltering = activeFilter !== 'all' || searchQuery.trim().length > 0;
                        const isHighlightedBySelection = selectedNodeId
                          ? connectedContext.edgeIds.has(edge.id)
                          : false;

                        let opacity = 0.78;
                        let strokeWidth = 2;
                        if (selectedNodeId) {
                          opacity = isHighlightedBySelection ? 1 : 0.14;
                          strokeWidth = isHighlightedBySelection ? 3.2 : 1.5;
                        } else if (isFiltering) {
                          opacity = fromMatches || toMatches ? 0.92 : 0.14;
                        }

                        const dashArray =
                          edge.kind === 'descent'
                            ? '6 4'
                            : edge.kind === 'kinship'
                            ? '2.5 3.5'
                            : undefined;

                        const labelText = isBn ? edge.labelBn : edge.labelEn;

                        return (
                          <g key={edge.id} style={{ opacity, transition: 'opacity 180ms ease' }}>
                            <path
                              d={d}
                              fill="none"
                              stroke={style.stroke}
                              strokeWidth={strokeWidth}
                              strokeDasharray={dashArray}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            {labelText && (
                              <g transform={`translate(${labelX}, ${labelY})`}>
                                <rect
                                  x={-38}
                                  y={-9}
                                  width={76}
                                  height={16}
                                  rx={6}
                                  fill={isDay ? '#f6fbf8' : '#041318'}
                                  fillOpacity={0.94}
                                />
                                <text
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fontSize="9.5"
                                  fontWeight="700"
                                  fill={isDay ? '#334155' : '#cbd5e1'}
                                >
                                  {labelText}
                                </text>
                              </g>
                            )}
                          </g>
                        );
                      })}
                    </svg>

                    {/* Interactive Prophet & Family Nodes Layer */}
                    {PROPHET_TREE_NODES.map((node) => {
                      const matches = nodeMatchesFilterAndQuery(node);
                      const isFiltering = activeFilter !== 'all' || searchQuery.trim().length > 0;
                      const isSelected = selectedNodeId === node.id;
                      const isNeighbor =
                        selectedNodeId !== null &&
                        (connectedContext.parents.some((p) => p.id === node.id) ||
                          connectedContext.children.some((c) => c.id === node.id) ||
                          connectedContext.kin.some((k) => k.id === node.id));
                      const isRead = node.prophetId ? readIds.includes(node.prophetId) : false;

                      let nodeOpacity = 1;
                      if (selectedNodeId) {
                        nodeOpacity = isSelected || isNeighbor ? 1 : 0.32;
                      } else if (isFiltering) {
                        nodeOpacity = matches ? 1 : 0.22;
                      }

                      const isProphetStyled = Boolean(node.isProphet25 || node.isHadithProphet);
                      const st = getLineageStyles(node.lineage, isDay, isProphetStyled);
                      const widthPx = node.size === 'lg' ? 168 : 128;

                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => handleSelectNode(node.id)}
                          style={{
                            left: `${node.x}px`,
                            top: `${node.y}px`,
                            width: `${widthPx}px`,
                            transform: 'translate(-50%, -50%)',
                            opacity: nodeOpacity,
                          }}
                          className={`absolute text-left transition-all duration-150 cursor-pointer hover:shadow-md active:scale-[0.98] ${
                            node.size === 'lg'
                              ? 'rounded-2xl border-[1.5px] px-2.5 py-2'
                              : 'rounded-xl border px-2 py-1.5'
                          } ${st.card} ${
                            isSelected
                              ? 'ring-4 ring-amber-400/75 z-20 scale-[1.04]'
                              : isNeighbor
                              ? 'ring-2 ring-emerald-400/70 z-10'
                              : node.isUlulAzm
                              ? 'ring-2 ring-amber-400/45 z-10'
                              : 'z-10'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1 min-w-0">
                              {node.rank ? (
                                <span
                                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-black tabular-nums leading-none shrink-0 ${st.badge}`}
                                >
                                  {padRank(node.rank, isBn)}
                                </span>
                              ) : node.isHadithProphet ? (
                                <span
                                  className={`px-1.5 py-0.5 rounded-md text-[9.5px] font-black leading-none shrink-0 ${st.badge}`}
                                >
                                  {isBn ? 'নবী' : 'Prophet'}
                                </span>
                              ) : null}
                              {node.isUlulAzm && (
                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                              )}
                              {isRead && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              )}
                            </div>
                            <span
                              dir="rtl"
                              className={`font-arabic text-xs font-bold truncate ${st.arabic}`}
                            >
                              {node.nameAr}
                            </span>
                          </div>

                          <div
                            className={`mt-1 font-black leading-tight truncate ${
                              node.size === 'lg' ? 'text-[12.5px]' : 'text-[11px]'
                            }`}
                          >
                            {isBn ? node.nameBn : node.nameEn}
                          </div>

                          <div className="mt-0.5 text-[9.5px] font-semibold leading-tight line-clamp-1 opacity-80">
                            {node.scriptureBn
                              ? isBn
                                ? `📜 ${node.scriptureBn}`
                                : `📜 ${node.scriptureEn}`
                              : isBn
                              ? node.roleBn
                              : node.roleEn}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p
                className={`text-[11px] font-medium text-center ${
                  isDay ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {isBn
                  ? 'যেকোনো নবী বা ব্যক্তির ওপর ক্লিক করে বংশসম্পর্ক দেখুন ও পূর্ণাঙ্গ জীবনী খুলুন · চার্টটি স্ক্রল বা জুম করা যাবে'
                  : 'Tap any Prophet or ancestor to inspect lineage connections and open full biography · Scroll or zoom canvas freely'}
              </p>
            </div>

            {/* Right Column: Slim & Compact Rail for Prophets Outside Direct Tree */}
            {isSidePanelOpen && (
              <aside
                aria-label={isBn ? 'ট্রি-র বাইরের ও স্বতন্ত্র নবীগণের তালিকা' : 'Prophets Outside Direct Tree'}
                className={`lg:sticky lg:top-[76px] lg:max-h-[82vh] flex flex-col rounded-2xl border overflow-hidden shadow-xs ${
                  isDay
                    ? 'bg-white border-emerald-200/90'
                    : 'bg-[#082026] border-teal-900/70'
                }`}
              >
                {/* Compact Header */}
                <div
                  className={`px-3 py-2.5 border-b space-y-2 ${
                    isDay
                      ? 'bg-[#f4faf7] border-emerald-200/80'
                      : 'bg-[#071a20] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="min-w-0">
                      <h2
                        className={`text-xs font-black leading-tight truncate ${
                          isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                        }`}
                      >
                        {isBn ? 'ট্রি-র বাইরের নবী' : 'Beside the Tree'}
                        <span className="ml-1 opacity-75 tabular-nums">
                          ({formatNum(filteredSideProphets.length, isBn)})
                        </span>
                      </h2>
                      <p
                        className={`text-[9.5px] font-medium mt-0.5 truncate ${
                          isDay ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        {isBn
                          ? 'মতভেদপূর্ণ, অজ্ঞাত বংশ ও ১,২৪,০০০ নবী'
                          : 'Unlinked, debated & 124k prophets'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (soundEnabled) soundHaptics.playTap();
                        setIsSidePanelOpen(false);
                      }}
                      aria-label={isBn ? 'প্যানেল ছোট করুন' : 'Collapse panel'}
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition ${
                        isDay
                          ? 'bg-white border-slate-200 text-slate-500 hover:text-[#006A4E]'
                          : 'bg-[#0c262d] border-teal-800/70 text-slate-300 hover:text-white'
                      }`}
                    >
                      <PanelRightClose className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Ultra-Compact Tier Filter Tabs */}
                  <div
                    className={`flex items-center gap-0.5 p-0.5 rounded-lg border overflow-x-auto no-scrollbar ${
                      isDay
                        ? 'bg-white border-slate-200/80'
                        : 'bg-[#05151a] border-teal-900/60'
                    }`}
                  >
                    {(
                      [
                        { key: 'all', bn: 'সকল', en: 'All' },
                        { key: 'quran_hadith', bn: 'হাদীস', en: 'Hadith' },
                        { key: 'tafsir_history', bn: 'তাফসীর', en: 'Tafsir' },
                        { key: 'scholarly_debate', bn: 'মতভেদ', en: 'Debated' },
                        { key: 'unspecified', bn: '১,২৪হ.', en: '124k' },
                      ] as const
                    ).map((tierBtn) => {
                      const active = sideTierFilter === tierBtn.key;
                      return (
                        <button
                          key={tierBtn.key}
                          type="button"
                          onClick={() => {
                            if (soundEnabled) soundHaptics.playTap();
                            setSideTierFilter(tierBtn.key);
                          }}
                          className={`min-h-[26px] px-1.5 rounded-md text-[10px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                            active
                              ? 'bg-[#006A4E] text-white'
                              : isDay
                              ? 'text-slate-600 hover:text-[#006A4E]'
                              : 'text-slate-300 hover:text-emerald-300'
                          }`}
                        >
                          {isBn ? tierBtn.bn : tierBtn.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Slim Compact List */}
                <div className="p-2 space-y-1.5 overflow-y-auto flex-1">
                  {filteredSideProphets.length === 0 ? (
                    <div
                      className={`p-4 text-center text-[11px] font-semibold ${
                        isDay ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {isBn ? 'কোনো নবী পাওয়া যায়নি।' : 'No matches found.'}
                    </div>
                  ) : (
                    filteredSideProphets.map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => handleSelectSideProphet(sp)}
                        className={`w-full px-2.5 py-2 rounded-xl border text-left transition cursor-pointer space-y-0.5 active:scale-[0.99] ${
                          isDay
                            ? 'bg-[#f8fcfa] border-slate-200/85 hover:border-[#006A4E] hover:bg-emerald-50/40'
                            : 'bg-[#0a2329] border-teal-900/60 hover:border-emerald-400/70 hover:bg-[#0d2c33]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={`text-[11.5px] font-extrabold leading-snug truncate ${
                              isDay ? 'text-slate-900' : 'text-white'
                            }`}
                          >
                            {isBn ? sp.nameBn : sp.nameEn}
                          </span>
                          <ChevronRight className="w-3 h-3 shrink-0 opacity-55" />
                        </div>

                        <div className="flex items-center justify-between gap-1.5 text-[9.5px] font-bold">
                          <span className={`truncate ${getSideTierAccentClass(sp.evidenceTier, isDay)}`}>
                            {getSideTierLabel(sp.evidenceTier, isBn, isAr)}
                          </span>
                          <span
                            dir="rtl"
                            className={`font-arabic text-[10.5px] font-bold truncate shrink-0 max-w-[95px] ${
                              isDay ? 'text-[#006A4E]/85' : 'text-emerald-300/85'
                            }`}
                          >
                            {sp.nameAr}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 1B: HUMANITY MAIN BRANCHES TREE (ADAM -> NUH 80 -> TODAY)      */}
      {/* =================================================================== */}
      {viewMode === 'humanity' && (
        <HumanityBranchesTreeSection
          themeMode={themeMode}
          selectedLanguage={selectedLanguage}
          soundEnabled={soundEnabled}
          searchQuery={searchQuery}
        />
      )}

      {/* =================================================================== */}
      {/* MODE 2: HIERARCHICAL LINEAGE BRANCHES (MOBILE-FRIENDLY)              */}
      {/* =================================================================== */}
      {viewMode === 'branches' && (
        <div className="space-y-3">
          {branchGroups.length === 0 ? (
            <div
              className={`p-5 rounded-2xl border text-center text-sm font-bold ${
                isDay
                  ? 'bg-white border-slate-200 text-slate-600'
                  : 'bg-[#082026] border-teal-900/60 text-slate-300'
              }`}
            >
              {isBn ? 'এই ফিল্টারে কোনো বংশধারা পাওয়া যায়নি।' : 'No lineage nodes match this filter.'}
            </div>
          ) : (
            branchGroups.map((group) => (
              <div
                key={group.id}
                className={`rounded-2xl border overflow-hidden ${
                  isDay
                    ? 'bg-white border-emerald-200/80'
                    : 'bg-[#082026] border-teal-900/60'
                }`}
              >
                <div
                  className={`px-3 sm:px-4 py-2.5 border-b flex items-start justify-between gap-2 ${
                    isDay
                      ? 'bg-[#f4faf7] border-emerald-200/70'
                      : 'bg-[#071a20] border-teal-900/50'
                  }`}
                >
                  <div className="min-w-0">
                    <h2
                      className={`text-sm sm:text-base font-black ${
                        isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn ? group.titleBn : group.titleEn}
                    </h2>
                    <p
                      className={`text-[11px] font-medium mt-0.5 ${
                        isDay ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {isBn ? group.subtitleBn : group.subtitleEn}
                    </p>
                  </div>
                  <ShareDownloadButtons
                    variant="compact"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() =>
                      openShare(
                        buildBranchGroupShareContent(
                          group.titleBn,
                          group.titleEn,
                          group.subtitleBn,
                          group.subtitleEn,
                          group.nodes
                        ),
                        'share'
                      )
                    }
                    onDownload={() =>
                      openShare(
                        buildBranchGroupShareContent(
                          group.titleBn,
                          group.titleEn,
                          group.subtitleBn,
                          group.subtitleEn,
                          group.nodes
                        ),
                        'download'
                      )
                    }
                  />
                </div>

                <div className="p-2 sm:p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {group.nodes.map((node) => {
                    const st = getLineageStyles(
                      node.lineage,
                      isDay,
                      Boolean(node.isProphet25 || node.isHadithProphet)
                    );
                    const isRead = node.prophetId ? readIds.includes(node.prophetId) : false;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleSelectNode(node.id)}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${st.card}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            {node.rank ? (
                              <span
                                className={`px-1.5 py-0.5 rounded-md text-[10px] font-black tabular-nums ${st.badge}`}
                              >
                                {padRank(node.rank, isBn)}
                              </span>
                            ) : node.isHadithProphet ? (
                              <span
                                className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${st.badge}`}
                              >
                                {isBn ? 'নবী' : 'Prophet'}
                              </span>
                            ) : (
                              <span
                                className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${st.badge}`}
                              >
                                {isBn ? 'বংশ' : 'Link'}
                              </span>
                            )}
                            {node.isUlulAzm && (
                              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                            )}
                            {isRead && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            )}
                          </div>
                          <span
                            dir="rtl"
                            className={`font-arabic text-sm font-bold ${st.arabic}`}
                          >
                            {node.nameAr}
                          </span>
                        </div>

                        <div>
                          <div className="text-sm font-black leading-snug">
                            {isBn ? node.nameBn : node.nameEn}
                          </div>
                          <div className="text-[11px] font-semibold opacity-80 mt-0.5 line-clamp-2">
                            {isBn ? node.roleBn : node.roleEn}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[10.5px] font-bold opacity-75 pt-1 border-t border-current/10">
                          <span className="truncate">
                            {isBn ? node.eraOrRegionBn : node.eraOrRegionEn}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}

          {/* Section 6: Side-Panel Prophets Without Direct Parent-Child Tree Placement */}
          {(activeFilter === 'all' || activeFilter === 'other_prophets') &&
            branchSideProphets.length > 0 && (
              <div
                className={`rounded-2xl border overflow-hidden ${
                  isDay
                    ? 'bg-white border-emerald-200/80'
                    : 'bg-[#082026] border-teal-900/60'
                }`}
              >
                <div
                  className={`px-3 sm:px-4 py-2.5 border-b flex items-start justify-between gap-2 ${
                    isDay
                      ? 'bg-[#f4faf7] border-emerald-200/70'
                      : 'bg-[#071a20] border-teal-900/50'
                  }`}
                >
                  <div className="min-w-0">
                    <h2
                      className={`text-sm sm:text-base font-black ${
                        isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn
                        ? '৬. ট্রি-র বাইরের ও বংশলতিকাবিহীন নবীগণ (পার্শ্ব-তালিকা)'
                        : '6. Prophets Outside Direct Lineage Tree (Side Index)'}
                    </h2>
                    <p
                      className={`text-[11px] font-medium mt-0.5 ${
                        isDay ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {isBn
                        ? 'খিজির, উযায়র, যুল-কারনাইন, তালূত, লুকমান, হিযকীল, ইরমিয়া, শা‘ইয়া, দানিয়াল, কালীবে, জিরজীস, হানযালা, তুব্বা ও ১,২৪,০০০ নবী'
                        : 'Al-Khidr, Uzayr, Dhul-Qarnayn, Talut, Luqman, Hizqil, Irmiya, Sha‘ya, Daniyal, Kaleeb, Jirjis, Hanzalah, Tubba & 124k Prophets'}
                    </p>
                  </div>
                  <ShareDownloadButtons
                    variant="compact"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() => openShare(buildSideIndexShareContent(), 'share')}
                    onDownload={() => openShare(buildSideIndexShareContent(), 'download')}
                  />
                </div>

                <div className="p-2 sm:p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {branchSideProphets.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => handleSelectSideProphet(sp)}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                        isDay
                          ? 'bg-[#f8fcfa] border-slate-200/90 hover:border-[#006A4E]'
                          : 'bg-[#0a2329] border-teal-900/60 hover:border-emerald-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-[10.5px] font-extrabold ${getSideTierAccentClass(
                            sp.evidenceTier,
                            isDay
                          )}`}
                        >
                          {getSideTierLabel(sp.evidenceTier, isBn, isAr)}
                        </span>
                        <span
                          dir="rtl"
                          className={`font-arabic text-xs font-bold ${
                            isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                          }`}
                        >
                          {sp.nameAr}
                        </span>
                      </div>

                      <div>
                        <div
                          className={`text-sm font-black leading-snug ${
                            isDay ? 'text-slate-900' : 'text-white'
                          }`}
                        >
                          {isBn ? sp.nameBn : sp.nameEn}
                        </div>
                        <div
                          className={`text-[11px] font-medium mt-0.5 line-clamp-2 ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}
                        >
                          {isBn ? sp.reasonNotInTreeBn : sp.reasonNotInTreeEn}
                        </div>
                      </div>

                      <div
                        className={`flex items-center justify-between text-[10.5px] font-bold pt-1 border-t ${
                          isDay
                            ? 'border-slate-200/70 text-[#006A4E]'
                            : 'border-teal-900/50 text-emerald-300'
                        }`}
                      >
                        <span className="truncate">{isBn ? sp.refBn : sp.refEn}</span>
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 3: 25 PROPHETS QUICK TABLE & OTHER QURANIC FIGURES             */}
      {/* =================================================================== */}
      {viewMode === 'list' && (
        <div className="space-y-5">
          {/* 25 Prophets Chronological Reference Table */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDay
                ? 'bg-white border-emerald-200/80'
                : 'bg-[#082026] border-teal-900/60'
            }`}
          >
            <div
              className={`px-4 sm:px-5 py-3.5 border-b flex items-center justify-between gap-2 ${
                isDay
                  ? 'bg-[#f4faf7] border-emerald-200/70'
                  : 'bg-[#071a20] border-teal-900/50'
              }`}
            >
              <div>
                <h2
                  className={`text-sm sm:text-base font-black ${
                    isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                  }`}
                >
                  {isBn
                    ? 'কুরআনে বর্ণিত ২৫ জন নবী ও রাসূলের ক্রমবিন্যস্ত তালিকা'
                    : 'List of All 25 Prophets Named in the Quran'}
                </h2>
                <p
                  className={`text-[11px] font-medium ${
                    isDay ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  {isBn
                    ? 'যেকোনো সারিতে ক্লিক করলে সেই নবীর পূর্ণাঙ্গ জীবনী ও দোয়া খুলবে'
                    : 'Tap any row to open full biography, timeline, and supplications'}
                </p>
              </div>
              <ShareDownloadButtons
                variant="compact"
                selectedLanguage={selectedLanguage}
                themeMode={themeMode}
                onShare={() => openShare(build25TableShareContent(), 'share')}
                onDownload={() => openShare(build25TableShareContent(), 'download')}
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className={`border-b text-[11px] font-black uppercase tracking-wider ${
                      isDay
                        ? 'bg-slate-50 border-slate-200 text-slate-600'
                        : 'bg-[#06181d] border-teal-900/60 text-emerald-300/80'
                    }`}
                  >
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">{isBn ? 'নবী / রাসূল' : 'Prophet'}</th>
                    <th className="py-2.5 px-3 hidden sm:table-cell">
                      {isBn ? 'প্রেরিত জাতি / অঞ্চল' : 'Sent To'}
                    </th>
                    <th className="py-2.5 px-3 text-right">
                      {isBn ? 'কুরআনে উল্লেখ' : 'Mentions'}
                    </th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y text-xs sm:text-sm ${
                    isDay ? 'divide-slate-100' : 'divide-teal-900/40'
                  }`}
                >
                  {ranked25Nodes.map((n) => {
                    const isRead = n.prophetId ? readIds.includes(n.prophetId) : false;
                    return (
                      <tr
                        key={n.id}
                        onClick={() => n.prophetId && onOpenProphetDetail(n.prophetId)}
                        className={`transition cursor-pointer ${
                          isDay ? 'hover:bg-emerald-50/70' : 'hover:bg-teal-950/50'
                        }`}
                      >
                        <td className="py-2.5 px-3 font-black tabular-nums">
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs ${
                              isRead
                                ? 'bg-[#006A4E] text-white'
                                : isDay
                                ? 'bg-[#edf7f4] text-[#006A4E]'
                                : 'bg-[#103038] text-emerald-300'
                            }`}
                          >
                            {padRank(n.rank || 0, isBn)}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`font-black ${
                                isDay ? 'text-slate-900' : 'text-white'
                              }`}
                            >
                              {isBn ? n.nameBn : n.nameEn}
                            </span>
                            <span
                              dir="rtl"
                              className={`font-arabic text-xs font-bold ${
                                isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                              }`}
                            >
                              {n.nameAr}
                            </span>
                            {n.isUlulAzm && (
                              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                            )}
                          </div>
                          <div
                            className={`text-[11px] sm:hidden ${
                              isDay ? 'text-slate-500' : 'text-slate-400'
                            }`}
                          >
                            {isBn ? n.eraOrRegionBn : n.eraOrRegionEn}
                          </div>
                        </td>
                        <td
                          className={`py-2.5 px-3 hidden sm:table-cell text-xs font-medium ${
                            isDay ? 'text-slate-600' : 'text-slate-300'
                          }`}
                        >
                          {isBn ? n.eraOrRegionBn : n.eraOrRegionEn}
                          {n.scriptureBn && (
                            <span
                              className={`ml-1.5 font-bold ${
                                isDay ? 'text-amber-700' : 'text-amber-300'
                              }`}
                            >
                              · {isBn ? n.scriptureBn : n.scriptureEn}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold tabular-nums">
                          <span
                            className={`inline-flex items-center gap-1 ${
                              isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                            }`}
                          >
                            <span>
                              {n.quranMentions ? formatNum(n.quranMentions, isBn) : '—'}
                              {isBn ? ' বার' : 'x'}
                            </span>
                            <ChevronRight className="w-4 h-4 opacity-60" />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Other Names Mentioned in the Quran */}
          <div
            className={`rounded-2xl border overflow-hidden ${
              isDay
                ? 'bg-white border-emerald-200/80'
                : 'bg-[#082026] border-teal-900/60'
            }`}
          >
            <div
              className={`px-4 sm:px-5 py-3.5 border-b space-y-2.5 ${
                isDay
                  ? 'bg-[#f4faf7] border-emerald-200/70'
                  : 'bg-[#071a20] border-teal-900/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Users
                    className={`w-4 h-4 shrink-0 ${
                      isDay ? 'text-[#006A4E]' : 'text-emerald-400'
                    }`}
                  />
                  <h2
                    className={`text-sm sm:text-base font-black ${
                      isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                    }`}
                  >
                    {isBn
                      ? 'কুরআনে উল্লেখিত অন্যান্য প্রসিদ্ধ ব্যক্তিত্ব ও নাম'
                      : 'Other Notable Names Mentioned in the Quran'}
                  </h2>
                </div>
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => openShare(buildOtherFiguresShareContent(), 'share')}
                  onDownload={() => openShare(buildOtherFiguresShareContent(), 'download')}
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(
                  [
                    { key: 'all', bn: 'সকল', en: 'All' },
                    { key: 'righteous', bn: 'নেককার ব্যক্তিত্ব', en: 'Righteous' },
                    { key: 'family', bn: 'পরিবার ও সাহাবি', en: 'Family & Sahaba' },
                    { key: 'historical', bn: 'বাদশাহ / ঐতিহাসিক', en: 'Historical Rulers' },
                    { key: 'angel', bn: 'ফেরেশতা', en: 'Angels' },
                    { key: 'opponent', bn: 'বিরোধী চরিত্র', en: 'Opponents' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) soundHaptics.playTap();
                      setFigureFilter(cat.key);
                    }}
                    className={`min-h-[34px] px-3 rounded-lg border text-[11px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                      figureFilter === cat.key
                        ? 'bg-[#006A4E] text-white border-[#006A4E]'
                        : isDay
                        ? 'bg-white border-slate-200 text-slate-600 hover:border-emerald-400'
                        : 'bg-[#0c262d] border-teal-800/60 text-slate-300 hover:border-emerald-500/50'
                    }`}
                  >
                    {isBn ? cat.bn : cat.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-2 sm:p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filteredOtherFigures.map((fig) => (
                <div
                  key={fig.id}
                  className={`p-2.5 sm:p-3 rounded-xl border space-y-1.5 ${
                    isDay
                      ? 'bg-[#f8fcfa] border-slate-200/80'
                      : 'bg-[#0a2329] border-teal-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-sm font-black ${
                        isDay ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {isBn ? fig.nameBn : fig.nameEn}
                    </h3>
                    <span
                      dir="rtl"
                      className={`font-arabic text-sm font-bold shrink-0 ${
                        isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                      }`}
                    >
                      {fig.nameAr}
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDay ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    {isBn ? fig.identificationBn : fig.identificationEn}
                  </p>
                  <div
                    className={`text-[11px] font-bold ${
                      isDay ? 'text-amber-700' : 'text-amber-300'
                    }`}
                  >
                    {isBn ? fig.refBn : fig.refEn}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* NODE FULL-VIEWPORT DETAIL READER (ZERO OUTER MARGIN)                */}
      {/* =================================================================== */}
      {selectedNode && (() => {
        const nodeDetails = resolveNodeRichDetails(selectedNode);
        const historyParagraphs = nodeDetails.history.split('\n\n').filter(Boolean);
        return (
          <div
            className={`fixed inset-0 z-50 flex flex-col w-full h-full animate-in fade-in duration-150 ${
              isDay ? 'bg-white text-slate-900' : 'bg-[#06181e] text-white'
            }`}
          >
            {/* Single-Line Sticky Top Bar */}
            <div
              className={`shrink-0 border-b ${
                isDay
                  ? 'bg-[#f4faf7] border-emerald-200/80'
                  : 'bg-[#071a20] border-teal-900/60'
              }`}
            >
              <div className="max-w-[1440px] mx-auto w-full px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(null)}
                    aria-label={isBn ? 'ফিরে যান' : 'Back'}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition active:scale-95 ${
                      isDay
                        ? 'bg-white border-slate-200 text-slate-700 hover:border-[#006A4E]'
                        : 'bg-[#0c262d] border-teal-800/70 text-emerald-300 hover:border-emerald-400'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-sm sm:text-base font-black truncate">
                      {isBn ? selectedNode.nameBn : selectedNode.nameEn}
                    </h3>
                    <span
                      dir="rtl"
                      className={`font-arabic text-sm sm:text-base font-bold shrink-0 ${
                        isDay ? 'text-[#006A4E]' : 'text-amber-300'
                      }`}
                    >
                      {selectedNode.nameAr}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <ShareDownloadButtons
                    variant="compact"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() => openShare(buildNodeShareContent(selectedNode), 'share')}
                    onDownload={() => openShare(buildNodeShareContent(selectedNode), 'download')}
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(null)}
                    aria-label="Close"
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer ${
                      isDay
                        ? 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                        : 'bg-[#0c262d] border-teal-800/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Full-Viewport Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-5 sm:py-7 space-y-6">
                {/* Identity & Metadata Header */}
                <div
                  className={`pb-5 border-b space-y-2.5 ${
                    isDay ? 'border-slate-200/90' : 'border-teal-900/60'
                  }`}
                >
                  <div
                    className={`text-xs font-extrabold ${
                      isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                    }`}
                  >
                    {selectedNode.rank
                      ? isBn
                        ? `ক্রমিক ${padRank(selectedNode.rank, true)} / ২৫`
                        : `Prophet #${selectedNode.rank} of 25`
                      : selectedNode.isHadithProphet
                      ? isBn
                        ? 'হাদীস ও তাফসীরে প্রমাণিত নবী'
                        : 'Confirmed Prophet (Hadith & Tafsir)'
                      : isBn
                      ? 'বংশলতিকা ও ঐতিহাসিক সংযোগ'
                      : 'Genealogical Link'}
                    {' · '}
                    {getLineageLabel(selectedNode.lineage, isBn, isAr)}
                  </div>

                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                      {isBn ? selectedNode.nameBn : selectedNode.nameEn}
                    </h2>
                    <span
                      dir="rtl"
                      className={`font-arabic text-2xl sm:text-3xl font-bold ${
                        isDay ? 'text-[#006A4E]' : 'text-amber-300'
                      }`}
                    >
                      {selectedNode.nameAr}
                    </span>
                  </div>

                  <p className={`text-sm font-semibold ${isDay ? 'text-slate-700' : 'text-slate-200'}`}>
                    {isBn ? selectedNode.roleBn : selectedNode.roleEn}
                  </p>

                  <div
                    className={`text-xs font-bold flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 ${
                      isDay ? 'text-slate-600' : 'text-slate-300'
                    }`}
                  >
                    <span>📍 {isBn ? selectedNode.eraOrRegionBn : selectedNode.eraOrRegionEn}</span>
                    {selectedNode.quranMentions && (
                      <>
                        <span aria-hidden="true" className="opacity-40">·</span>
                        <span>
                          📖{' '}
                          {isBn
                            ? `কুরআনে ${toBnDigits(selectedNode.quranMentions)} বার`
                            : `${selectedNode.quranMentions}x in Quran`}
                        </span>
                      </>
                    )}
                    {selectedNode.scriptureBn && (
                      <>
                        <span aria-hidden="true" className="opacity-40">·</span>
                        <span className={isDay ? 'text-amber-700' : 'text-amber-300'}>
                          📜 {isBn ? selectedNode.scriptureBn : selectedNode.scriptureEn}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Detailed Historical Narrative */}
                <section className="space-y-3">
                  <div className="flex items-center gap-2">
                    <ScrollText className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                    <h4 className="text-sm sm:text-base font-black">
                      {isBn ? 'বিস্তারিত ঘটনা ও ঐতিহাসিক বিবরণ' : 'Detailed Events & Historical Narrative'}
                    </h4>
                  </div>

                  {nodeDetails.summary && nodeDetails.summary !== historyParagraphs[0] && (
                    <p
                      className={`text-sm sm:text-[15px] font-semibold leading-relaxed ${
                        isDay ? 'text-slate-800' : 'text-emerald-100/90'
                      }`}
                    >
                      {nodeDetails.summary}
                    </p>
                  )}

                  <div className="space-y-3">
                    {historyParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={`text-sm sm:text-[15px] leading-relaxed ${
                          isDay ? 'text-slate-700' : 'text-slate-200'
                        }`}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Key Chronological Events */}
                {nodeDetails.events.length > 0 && (
                  <section
                    className={`pt-5 border-t space-y-3.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <ListChecks className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                      <h4 className="text-sm sm:text-base font-black">
                        {isBn ? 'উল্লেখযোগ্য ঘটনাপ্রবাহ' : 'Key Historical Milestones'}
                      </h4>
                    </div>

                    <div className="space-y-3">
                      {nodeDetails.events.map((ev, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span
                            className={`w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                              isDay
                                ? 'bg-emerald-100 text-[#006A4E]'
                                : 'bg-emerald-900/60 text-emerald-300'
                            }`}
                          >
                            {formatNum(idx + 1, isBn)}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-sm font-extrabold leading-snug">{ev.title}</div>
                            <p
                              className={`text-xs sm:text-sm leading-relaxed ${
                                isDay ? 'text-slate-600' : 'text-slate-300'
                              }`}
                            >
                              {ev.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Miracles / Lessons */}
                {nodeDetails.miraclesOrLessons.length > 0 && (
                  <section
                    className={`pt-5 border-t space-y-2.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <h4 className="text-sm sm:text-base font-black">{nodeDetails.miraclesLabel}</h4>
                    <ul className="space-y-1.5">
                      {nodeDetails.miraclesOrLessons.map((item, idx) => (
                        <li
                          key={idx}
                          className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                            isDay ? 'text-slate-700' : 'text-slate-200'
                          }`}
                        >
                          <span className={isDay ? 'text-[#006A4E] font-bold' : 'text-emerald-400 font-bold'}>•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Scholarly Context / Trials Note */}
                {nodeDetails.scholarlyNote && (
                  <section
                    className={`rounded-xl p-3.5 sm:p-4 space-y-1.5 ${
                      isDay
                        ? 'bg-[#f4faf7] text-slate-800'
                        : 'bg-[#09222a] text-slate-200'
                    }`}
                  >
                    <div
                      className={`text-xs font-black ${
                        isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn ? 'তাহক্বীক্ব ও ঐতিহাসিক গুরুত্ব' : 'Scholarly & Historical Context'}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{nodeDetails.scholarlyNote}</p>
                  </section>
                )}

                {/* Connected Lineage Links (Unboxed Hairline Section) */}
                {(connectedContext.parents.length > 0 ||
                  connectedContext.children.length > 0 ||
                  connectedContext.kin.length > 0) && (
                  <section
                    className={`pt-5 border-t space-y-3.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <GitBranch className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                      <h4 className="text-sm sm:text-base font-black">
                        {isBn ? 'বংশলতিকা ও পারিবারিক সম্পর্ক' : 'Genealogical & Family Links'}
                      </h4>
                    </div>

                    {connectedContext.parents.length > 0 && (
                      <div className="space-y-1.5">
                        <div
                          className={`text-[11px] font-black ${
                            isDay ? 'text-slate-500' : 'text-emerald-300/75'
                          }`}
                        >
                          {isBn ? 'পূর্বসূরি / পিতা-বংশ:' : 'Predecessor / Ancestor:'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {connectedContext.parents.map((rel) => (
                            <button
                              key={rel.id}
                              type="button"
                              onClick={() => handleSelectNode(rel.id)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                                isDay
                                  ? 'bg-[#f8fcfa] border-slate-200 text-[#006A4E] hover:border-[#006A4E]'
                                  : 'bg-[#0b232b] border-teal-800/70 text-emerald-300 hover:border-emerald-400'
                              }`}
                            >
                              ↑ {isBn ? rel.nameBn : rel.nameEn}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {connectedContext.children.length > 0 && (
                      <div className="space-y-1.5">
                        <div
                          className={`text-[11px] font-black ${
                            isDay ? 'text-slate-500' : 'text-emerald-300/75'
                          }`}
                        >
                          {isBn ? 'বংশধর / পরবর্তী ধারা:' : 'Descendants / Next Lineage:'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {connectedContext.children.map((rel) => (
                            <button
                              key={rel.id}
                              type="button"
                              onClick={() => handleSelectNode(rel.id)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                                isDay
                                  ? 'bg-[#f8fcfa] border-slate-200 text-[#006A4E] hover:border-[#006A4E]'
                                  : 'bg-[#0b232b] border-teal-800/70 text-emerald-300 hover:border-emerald-400'
                              }`}
                            >
                              ↓ {isBn ? rel.nameBn : rel.nameEn}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {connectedContext.kin.length > 0 && (
                      <div className="space-y-1.5">
                        <div
                          className={`text-[11px] font-black ${
                            isDay ? 'text-slate-500' : 'text-emerald-300/75'
                          }`}
                        >
                          {isBn ? 'পারিবারিক / সমসাময়িক সম্পর্ক:' : 'Family / Kinship Link:'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {connectedContext.kin.map((rel) => (
                            <button
                              key={rel.id}
                              type="button"
                              onClick={() => handleSelectNode(rel.id)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                                isDay
                                  ? 'bg-[#fffaf0] border-amber-200 text-amber-800 hover:border-amber-500'
                                  : 'bg-[#0b232b] border-teal-800/70 text-amber-300 hover:border-amber-400'
                              }`}
                            >
                              ↔ {isBn ? rel.nameBn : rel.nameEn}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                )}

                {/* Authentic References */}
                {nodeDetails.references.length > 0 && (
                  <section
                    className={`pt-5 border-t space-y-2.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                      <h4 className="text-sm sm:text-base font-black">
                        {isBn ? 'প্রামাণ্য তথ্যসূত্র ও দলিল' : 'Authentic References & Sources'}
                      </h4>
                    </div>
                    <ul className="space-y-1.5">
                      {nodeDetails.references.map((ref, idx) => (
                        <li
                          key={idx}
                          className={`text-xs sm:text-sm font-semibold leading-relaxed flex items-start gap-2 ${
                            isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-1 opacity-80" />
                          <span>{ref}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>

            {/* Footer CTA */}
            <div
              className={`shrink-0 border-t ${
                isDay
                  ? 'bg-slate-50 border-slate-200/80'
                  : 'bg-[#071a20] border-teal-900/60'
              }`}
            >
              <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(null)}
                  className={`min-h-[42px] px-4 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                    isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-[#0c262d] border-teal-800/70 text-slate-300 hover:bg-teal-950'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isBn ? 'ফিরে যান' : 'Back to Tree'}</span>
                </button>

                {selectedNode.prophetId && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = selectedNode.prophetId!;
                      setSelectedNodeId(null);
                      onOpenProphetDetail(targetId);
                    }}
                    className="min-h-[42px] px-4 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs sm:text-sm font-black flex items-center gap-1.5 transition cursor-pointer active:scale-95"
                  >
                    <ScrollText className="w-4 h-4" />
                    <span>{isBn ? 'পূর্ণাঙ্গ জীবনী ও দোয়া পড়ুন' : 'Read Full Biography'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
                {!selectedNode.prophetId &&
                  (selectedNode.isHadithProphet || selectedNode.otherProphetId || nodeDetails.otherHistoryId) &&
                  onOpenOtherProphetDetail && (
                    <button
                      type="button"
                      onClick={() => {
                        const targetId = nodeDetails.otherHistoryId || selectedNode.otherProphetId || selectedNode.id;
                        setSelectedNodeId(null);
                        onOpenOtherProphetDetail(targetId);
                      }}
                      className="min-h-[42px] px-4 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs sm:text-sm font-black flex items-center gap-1.5 transition cursor-pointer active:scale-95"
                    >
                      <ScrollText className="w-4 h-4" />
                      <span>{isBn ? 'পূর্ণাঙ্গ ইতিহাস পড়ুন' : 'Read Full History'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* =================================================================== */}
      {/* SIDE PROPHET FULL-VIEWPORT READER (ZERO OUTER MARGIN)               */}
      {/* =================================================================== */}
      {selectedSideProphet && (() => {
        const sideDetails = resolveSideRichDetails(selectedSideProphet);
        const historyParagraphs = sideDetails.history.split('\n\n').filter(Boolean);
        return (
          <div
            className={`fixed inset-0 z-50 flex flex-col w-full h-full animate-in fade-in duration-150 ${
              isDay ? 'bg-white text-slate-900' : 'bg-[#06181e] text-white'
            }`}
          >
            {/* Single-Line Sticky Header */}
            <div
              className={`shrink-0 border-b ${
                isDay
                  ? 'bg-[#f4faf7] border-emerald-200/80'
                  : 'bg-[#071a20] border-teal-900/60'
              }`}
            >
              <div className="max-w-[1440px] mx-auto w-full px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSideProphet(null)}
                    aria-label={isBn ? 'ফিরে যান' : 'Back'}
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer transition active:scale-95 ${
                      isDay
                        ? 'bg-white border-slate-200 text-slate-700 hover:border-[#006A4E]'
                        : 'bg-[#0c262d] border-teal-800/70 text-emerald-300 hover:border-emerald-400'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-sm sm:text-base font-black truncate">
                      {isBn ? selectedSideProphet.nameBn : selectedSideProphet.nameEn}
                    </h3>
                    <span
                      dir="rtl"
                      className={`font-arabic text-sm sm:text-base font-bold shrink-0 ${
                        isDay ? 'text-[#006A4E]' : 'text-amber-300'
                      }`}
                    >
                      {selectedSideProphet.nameAr}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <ShareDownloadButtons
                    variant="compact"
                    selectedLanguage={selectedLanguage}
                    themeMode={themeMode}
                    onShare={() => openShare(buildSideProphetShareContent(selectedSideProphet), 'share')}
                    onDownload={() => openShare(buildSideProphetShareContent(selectedSideProphet), 'download')}
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedSideProphet(null)}
                    aria-label="Close"
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer ${
                      isDay
                        ? 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                        : 'bg-[#0c262d] border-teal-800/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-5 sm:py-7 space-y-6">
                <div
                  className={`pb-5 border-b space-y-2.5 ${
                    isDay ? 'border-slate-200/90' : 'border-teal-900/60'
                  }`}
                >
                  <div className="flex items-center gap-1.5 flex-wrap text-xs font-extrabold">
                    <span className={getSideTierAccentClass(selectedSideProphet.evidenceTier, isDay)}>
                      {getSideTierLabel(selectedSideProphet.evidenceTier, isBn, isAr)}
                    </span>
                    <span aria-hidden="true" className="opacity-40">·</span>
                    <span className={isDay ? 'text-slate-600' : 'text-slate-300'}>
                      {isBn ? selectedSideProphet.eraOrRegionBn : selectedSideProphet.eraOrRegionEn}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                      {isBn ? selectedSideProphet.nameBn : selectedSideProphet.nameEn}
                    </h2>
                    <span
                      dir="rtl"
                      className={`font-arabic text-2xl sm:text-3xl font-bold ${
                        isDay ? 'text-[#006A4E]' : 'text-amber-300'
                      }`}
                    >
                      {selectedSideProphet.nameAr}
                    </span>
                  </div>

                  <p className={`text-sm font-semibold ${isDay ? 'text-slate-700' : 'text-slate-200'}`}>
                    {isBn ? selectedSideProphet.statusBn : selectedSideProphet.statusEn}
                  </p>
                </div>

                {/* Reason Not in Tree */}
                <div
                  className={`rounded-xl p-3.5 sm:p-4 space-y-1 ${
                    isDay
                      ? 'bg-amber-50/75 text-slate-800'
                      : 'bg-amber-950/25 text-amber-100'
                  }`}
                >
                  <div
                    className={`text-xs font-black ${
                      isDay ? 'text-amber-800' : 'text-amber-300'
                    }`}
                  >
                    {isBn
                      ? 'মূল বংশ-ট্রি-তে না থাকার কারণ'
                      : 'Why Placed Beside the Main Lineage Tree'}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {isBn
                      ? selectedSideProphet.reasonNotInTreeBn
                      : selectedSideProphet.reasonNotInTreeEn}
                  </p>
                </div>

                {/* Full History Narrative */}
                <section className="space-y-3">
                  <div className="flex items-center gap-2">
                    <ScrollText className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                    <h4 className="text-sm sm:text-base font-black">
                      {isBn ? 'বিস্তারিত ঘটনা ও ঐতিহাসিক বিবরণ' : 'Detailed Events & Historical Narrative'}
                    </h4>
                  </div>

                  {sideDetails.summary && sideDetails.summary !== historyParagraphs[0] && (
                    <p
                      className={`text-sm sm:text-[15px] font-semibold leading-relaxed ${
                        isDay ? 'text-slate-800' : 'text-emerald-100/90'
                      }`}
                    >
                      {sideDetails.summary}
                    </p>
                  )}

                  <div className="space-y-3">
                    {historyParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={`text-sm sm:text-[15px] leading-relaxed ${
                          isDay ? 'text-slate-700' : 'text-slate-200'
                        }`}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Timeline Events */}
                {sideDetails.events.length > 0 && (
                  <section
                    className={`pt-5 border-t space-y-3.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <ListChecks className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                      <h4 className="text-sm sm:text-base font-black">
                        {isBn ? 'উল্লেখযোগ্য ঘটনাপ্রবাহ' : 'Key Historical Milestones'}
                      </h4>
                    </div>

                    <div className="space-y-3">
                      {sideDetails.events.map((ev, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <span
                            className={`w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                              isDay
                                ? 'bg-emerald-100 text-[#006A4E]'
                                : 'bg-emerald-900/60 text-emerald-300'
                            }`}
                          >
                            {formatNum(idx + 1, isBn)}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-sm font-extrabold leading-snug">{ev.title}</div>
                            <p
                              className={`text-xs sm:text-sm leading-relaxed ${
                                isDay ? 'text-slate-600' : 'text-slate-300'
                              }`}
                            >
                              {ev.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Lessons */}
                {sideDetails.lessons.length > 0 && (
                  <section
                    className={`pt-5 border-t space-y-2.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <h4 className="text-sm sm:text-base font-black">
                      {isBn ? 'গুরুত্বপূর্ণ শিক্ষা' : 'Key Lessons'}
                    </h4>
                    <ul className="space-y-1.5">
                      {sideDetails.lessons.map((item, idx) => (
                        <li
                          key={idx}
                          className={`text-xs sm:text-sm leading-relaxed flex items-start gap-2 ${
                            isDay ? 'text-slate-700' : 'text-slate-200'
                          }`}
                        >
                          <span className={isDay ? 'text-[#006A4E] font-bold' : 'text-emerald-400 font-bold'}>•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Scholarly Note */}
                {sideDetails.scholarlyNote && (
                  <section
                    className={`rounded-xl p-3.5 sm:p-4 space-y-1.5 ${
                      isDay
                        ? 'bg-[#f4faf7] text-slate-800'
                        : 'bg-[#09222a] text-slate-200'
                    }`}
                  >
                    <div
                      className={`text-xs font-black ${
                        isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                      }`}
                    >
                      {isBn ? 'তাহক্বীক্ব ও আলেমদের মতামত' : 'Scholarly Analysis'}
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">{sideDetails.scholarlyNote}</p>
                  </section>
                )}

                {/* References */}
                {sideDetails.references.length > 0 && (
                  <section
                    className={`pt-5 border-t space-y-2.5 ${
                      isDay ? 'border-slate-200/80' : 'border-teal-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className={`w-4 h-4 shrink-0 ${isDay ? 'text-[#006A4E]' : 'text-emerald-400'}`} />
                      <h4 className="text-sm sm:text-base font-black">
                        {isBn ? 'প্রামাণ্য তথ্যসূত্র ও দলিল' : 'Authentic References & Sources'}
                      </h4>
                    </div>
                    <ul className="space-y-1.5">
                      {sideDetails.references.map((ref, idx) => (
                        <li
                          key={idx}
                          className={`text-xs sm:text-sm font-semibold leading-relaxed flex items-start gap-2 ${
                            isDay ? 'text-[#006A4E]' : 'text-emerald-300'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-1 opacity-80" />
                          <span>{ref}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>

            {/* Footer */}
            <div
              className={`shrink-0 border-t ${
                isDay
                  ? 'bg-slate-50 border-slate-200/80'
                  : 'bg-[#071a20] border-teal-900/60'
              }`}
            >
              <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 py-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedSideProphet(null)}
                  className={`min-h-[42px] px-4 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                    isDay
                      ? 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      : 'bg-[#0c262d] border-teal-800/70 text-slate-300 hover:bg-teal-950'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isBn ? 'ফিরে যান' : 'Back to Tree'}</span>
                </button>
                {onOpenOtherProphetDetail && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = selectedSideProphet.id;
                      setSelectedSideProphet(null);
                      onOpenOtherProphetDetail(targetId);
                    }}
                    className="min-h-[42px] px-4 rounded-xl bg-[#006A4E] hover:bg-[#00553e] text-white text-xs sm:text-sm font-black flex items-center gap-1.5 transition cursor-pointer active:scale-95"
                  >
                    <ScrollText className="w-4 h-4" />
                    <span>{isBn ? 'পূর্ণাঙ্গ ইতিহাস পড়ুন' : 'Read Full History'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      <ContentShareModal
        content={shareModalContent}
        isOpen={Boolean(shareModalContent)}
        onClose={() => setShareModalContent(null)}
        selectedLanguage={selectedLanguage}
        soundEnabled={soundEnabled}
        initialFocus={shareModalFocus}
        treeTargetRef={
          viewMode === 'tree' && shareModalContent?.id === 'prophets-family-tree-complete'
            ? treeCanvasRef
            : undefined
        }
        treeMeta={{
          titleAr: 'شَجَرَةُ الْأَنْبِيَاءِ وَالرُّسُلِ',
          isDay,
          diagramLabelBn: 'নবী ও রাসূলগণের পূর্ণাঙ্গ বংশলতিকা বৃক্ষচিত্র',
          diagramLabelEn: 'Complete Prophets Lineage Tree Diagram',
        }}
      />
    </div>
  );
};
