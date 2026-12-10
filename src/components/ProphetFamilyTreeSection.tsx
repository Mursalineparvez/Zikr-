import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  GitBranch,
  Heart,
  Layers,
  ScrollText,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { ThemeMode, ZikrLanguage } from '../types';
import {
  getProphetFamilyChronicle,
  ProphetFamilyPersonNode,
} from '../data/prophetFamilyChroniclesData';
import { soundHaptics } from '../utils/audioHaptics';
import { copyToClipboard } from '../utils/clipboard';
import { useBackLayer } from '../utils/backNavigation';
import { ShareableContent } from '../utils/shareDownload';
import { ContentShareModal, ShareDownloadButtons } from './ContentShareModal';

interface ProphetFamilyTreeSectionProps {
  prophetId: string;
  themeMode: ThemeMode;
  selectedLanguage: ZikrLanguage;
  soundEnabled?: boolean;
  showExtendedNarrative?: boolean;
  onShowToast?: (msg: string) => void;
}

type AccentKey = 'emerald' | 'amber' | 'violet' | 'blue' | 'teal' | 'rose' | 'indigo';

interface ProphetTreeNodePayload {
  id: string;
  no: number;
  roleBn: string;
  roleEn: string;
  nameBn: string;
  nameEn: string;
  pointsBn: string[];
  pointsEn: string[];
  sourceBn: string;
  sourceEn: string;
  accent: AccentKey;
  highlightDirect?: boolean;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = (n: number, pad = false): string => {
  const raw = pad ? String(n).padStart(2, '0') : String(n);
  return raw.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
};

function shortProphetLabel(nameBn: string, nameEn: string, isBn: boolean): string {
  if (!isBn) {
    return nameEn.replace(/Prophet\s+/i, '').replace(/\s*\((?:AS|SAW)\)/gi, '').trim();
  }
  return nameBn
    .replace(/হযরত\s+/g, '')
    .replace(/\s*\((?:আ\.|ﷺ)\)/g, '')
    .trim();
}

function extractCoreBn(raw: string): string {
  return (
    raw
      .replace(/\(আ\.\)|\(রা\.\)|ﷺ/g, '')
      .replace(/উম্মুল মুমিনীন|সায়্যিদাহ|হযরত|বিবি|রানী|ইমাম|বাদশাহ/g, '')
      .split(/ও|এবং|,|\(/)[0]
      .trim()
      .split(/\s+/)[0]
      ?.replace(/[,.:;—-]/g, '')
      .trim() || raw
  );
}

export const ProphetFamilyTreeSection: React.FC<ProphetFamilyTreeSectionProps> = ({
  prophetId,
  themeMode,
  selectedLanguage,
  soundEnabled = true,
  showExtendedNarrative = false,
  onShowToast,
}) => {
  const chronicle = useMemo(() => getProphetFamilyChronicle(prophetId), [prophetId]);
  const isDay = themeMode === 'day';
  const isBn = selectedLanguage === 'bn';

  const [displayMode, setDisplayMode] = useState<'tree' | 'cards'>('tree');
  const [selectedNode, setSelectedNode] = useState<ProphetTreeNodePayload | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [internalToast, setInternalToast] = useState<string | null>(null);
  const [activeCardFilter, setActiveCardFilter] = useState<
    'all' | 'spouses' | 'children' | 'kin'
  >('all');
  const [shareModalContent, setShareModalContent] = useState<ShareableContent | null>(null);
  const [shareModalFocus, setShareModalFocus] = useState<'share' | 'download'>('download');
  const treeCanvasRef = useRef<HTMLDivElement | null>(null);

  useBackLayer(
    Boolean(selectedNode),
    () => setSelectedNode(null),
    `prophet-tree-node-${prophetId}`
  );
  useBackLayer(
    Boolean(shareModalContent),
    () => setShareModalContent(null),
    `prophet-tree-share-${prophetId}`
  );

  const notify = (msg: string) => {
    if (onShowToast) {
      onShowToast(msg);
      return;
    }
    setInternalToast(msg);
    setTimeout(() => setInternalToast((prev) => (prev === msg ? null : prev)), 2000);
  };

  const formatNum = (val: string | number) =>
    isBn ? String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d) : String(val);

  const treeModel = useMemo(() => {
    if (!chronicle) return null;

    let seq = 1;
    const nextNo = () => seq++;

    const toPayload = (
      person: ProphetFamilyPersonNode,
      accent: AccentKey,
      highlightDirect = false
    ): ProphetTreeNodePayload => ({
      id: person.id,
      no: nextNo(),
      roleBn: person.roleBn,
      roleEn: person.roleEn,
      nameBn: person.nameBn,
      nameEn: person.nameEn,
      pointsBn: person.pointsBn,
      pointsEn: person.pointsEn && person.pointsEn.length > 0 ? person.pointsEn : person.pointsBn,
      sourceBn: person.sourceBn || chronicle.defaultSourceBn,
      sourceEn: person.sourceEn || chronicle.defaultSourceEn,
      accent,
      highlightDirect,
    });

    const isDirectCreationAdam = chronicle.id === 'adam';
    const isMiraculousIsa = chronicle.id === 'isa';

    const fatherNode: ProphetTreeNodePayload = {
      id: `${chronicle.id}-father`,
      no: nextNo(),
      roleBn: isDirectCreationAdam
        ? 'সৃষ্টির সূচনা'
        : isMiraculousIsa
        ? 'পিতাবিহীন সৃষ্টি'
        : 'পিতা',
      roleEn: isDirectCreationAdam
        ? 'Direct Creation'
        : isMiraculousIsa
        ? 'Miraculous Origin'
        : 'Father',
      nameBn: chronicle.fatherBn,
      nameEn: chronicle.fatherEn,
      pointsBn: [
        isDirectCreationAdam
          ? 'আদম (আ.)-কে আল্লাহ তাআলা সরাসরি মাটি থেকে নিজ কুদরতে সৃষ্টি করেছেন (সূরা সাদ ৩৮:৭৫)।'
          : isMiraculousIsa
          ? 'আল্লাহর ‘কুন’ (হয়ে যাও) আদেশে পিতা ছাড়াই অলৌকিকভাবে সৃষ্টি হন (সূরা আলে ইমরান ৩:৫৯)।'
          : `পিতা: ${chronicle.fatherBn}`,
        `বংশধারা: ${chronicle.tribeOrLineageBn}`,
      ],
      pointsEn: [
        isDirectCreationAdam
          ? 'Created directly from clay by Allah without human parents (38:75).'
          : isMiraculousIsa
          ? 'Miraculously conceived without a father by Allah’s command “Be, and it is” (3:59).'
          : `Father: ${chronicle.fatherEn}`,
        `Lineage: ${chronicle.tribeOrLineageEn}`,
      ],
      sourceBn: chronicle.defaultSourceBn,
      sourceEn: chronicle.defaultSourceEn,
      accent: 'amber',
      highlightDirect: true,
    };

    const motherNode: ProphetTreeNodePayload = {
      id: `${chronicle.id}-mother`,
      no: nextNo(),
      roleBn: isDirectCreationAdam ? 'কুদরতি উপাদান' : 'মাতা',
      roleEn: isDirectCreationAdam ? 'Divine Fashioning' : 'Mother',
      nameBn: chronicle.motherBn,
      nameEn: chronicle.motherEn,
      pointsBn: [
        isDirectCreationAdam
          ? 'পবিত্র মাটি ও আল্লাহর ফুঁকে দেওয়া রূহ থেকে মানবজাতির প্রথম সূচনা।'
          : `মাতা: ${chronicle.motherBn}`,
        `পারিবারিক বংশধারা: ${chronicle.tribeOrLineageBn}`,
      ],
      pointsEn: [
        isDirectCreationAdam
          ? 'Fashioned from earthly clay and breathed with the divine soul.'
          : `Mother: ${chronicle.motherEn}`,
        `Family Lineage: ${chronicle.tribeOrLineageEn}`,
      ],
      sourceBn: chronicle.defaultSourceBn,
      sourceEn: chronicle.defaultSourceEn,
      accent: 'amber',
      highlightDirect: true,
    };

    const overviewNode: ProphetTreeNodePayload = {
      id: `${chronicle.id}-overview`,
      no: 0,
      roleBn: 'এক নজরে · সন্তানসন্ততি ও নবুওয়তি পরিবার',
      roleEn: 'At a Glance · Children & Prophetic Family',
      nameBn: `${chronicle.nameBn}-এর পরিবার ও সন্তানসংখ্যা`,
      nameEn: `Family & Children of ${chronicle.nameEn}`,
      pointsBn: [
        `সন্তান সংখ্যা ও বিবরণ: ${chronicle.childrenCountBadgeBn}`,
        ...chronicle.overviewPointsBn,
      ],
      pointsEn: [
        `Children Summary: ${chronicle.childrenCountBadgeEn}`,
        ...chronicle.overviewPointsEn,
      ],
      sourceBn: chronicle.defaultSourceBn,
      sourceEn: chronicle.defaultSourceEn,
      accent: 'emerald',
      highlightDirect: true,
    };

    const branches = chronicle.spouseBranches.map((br) => ({
      spouseNode: toPayload(br.spouse, 'violet', true),
      children: br.children.map((ch) => {
        const isDaughter =
          ch.roleBn.includes('কন্যা') ||
          ch.nameBn.includes('বিনতে') ||
          ch.roleEn.toLowerCase().includes('daughter');
        return toPayload(ch, isDaughter ? 'blue' : 'teal', false);
      }),
    }));

    const branchCardsWithChildren = branches.filter((b) => b.children.length > 0);
    const spouseCardsOnly = branches.filter((b) => b.children.length === 0);
    const unlinkedSons = chronicle.unlinkedSons.map((s) => toPayload(s, 'teal', false));
    const unlinkedDaughters = chronicle.unlinkedDaughters.map((d) =>
      toPayload(d, 'blue', false)
    );
    const notableKinNodes = chronicle.notableKin.map((k) => toPayload(k, 'indigo', false));

    const allCards: Array<{
      group: 'spouses' | 'children' | 'kin';
      node: ProphetTreeNodePayload;
    }> = [
      ...branches.map((b) => ({ group: 'spouses' as const, node: b.spouseNode })),
      ...branches.flatMap((b) =>
        b.children.map((ch) => ({ group: 'children' as const, node: ch }))
      ),
      ...unlinkedSons.map((s) => ({ group: 'children' as const, node: s })),
      ...unlinkedDaughters.map((d) => ({ group: 'children' as const, node: d })),
      ...notableKinNodes.map((k) => ({ group: 'kin' as const, node: k })),
    ];

    const documentedNamedChildrenCount =
      branches.reduce((acc, b) => acc + b.children.length, 0) +
      unlinkedSons.length +
      unlinkedDaughters.length;

    return {
      isDirectCreationAdam,
      isMiraculousIsa,
      fatherNode,
      motherNode,
      overviewNode,
      branchCardsWithChildren,
      spouseCardsOnly,
      unlinkedSons,
      unlinkedDaughters,
      notableKinNodes,
      allCards,
      documentedNamedChildrenCount,
      totalSpousesCount: branches.length,
    };
  }, [chronicle]);

  if (!chronicle || !treeModel) return null;

  const filteredCards = treeModel.allCards.filter((item) => {
    if (activeCardFilter === 'all') return true;
    return item.group === activeCardFilter;
  });

  const handleOpenNode = (node: ProphetTreeNodePayload) => {
    if (soundEnabled) soundHaptics.playTap();
    setSelectedNode(node);
  };

  const handleCopyNode = async (node: ProphetTreeNodePayload) => {
    if (soundEnabled) soundHaptics.playTap();
    const pts = isBn ? node.pointsBn : node.pointsEn;
    const text = [
      `${isBn ? node.nameBn : node.nameEn} (${isBn ? node.roleBn : node.roleEn})`,
      ...pts.map((p) => `• ${p}`),
      `${isBn ? 'সূত্র' : 'Source'}: ${isBn ? node.sourceBn : node.sourceEn}`,
    ].join('\n');
    await copyToClipboard(text);
    setCopiedId(node.id);
    notify(isBn ? 'তথ্য ও রেফারেন্স কপি হয়েছে' : 'Details & references copied');
    setTimeout(() => setCopiedId(null), 1800);
  };

  const openTreeShare = (focus: 'share' | 'download') => {
    if (soundEnabled) soundHaptics.playTap();
    const sections = [
      `❖ ${isBn ? 'সন্তানসংখ্যা ও পরিবার' : 'Children & Family Overview'}`,
      isBn ? chronicle.childrenCountBadgeBn : chronicle.childrenCountBadgeEn,
      `${isBn ? 'পিতা' : 'Father'}: ${isBn ? chronicle.fatherBn : chronicle.fatherEn}`,
      `${isBn ? 'মাতা' : 'Mother'}: ${isBn ? chronicle.motherBn : chronicle.motherEn}`,
      `${isBn ? 'বংশ' : 'Lineage'}: ${isBn ? chronicle.tribeOrLineageBn : chronicle.tribeOrLineageEn}`,
      ...(isBn ? chronicle.overviewPointsBn : chronicle.overviewPointsEn).map((pt) => `• ${pt}`),
      '',
      ...treeModel.allCards.map((c, idx) => {
        const pts = isBn ? c.node.pointsBn : c.node.pointsEn;
        return [
          `${isBn ? toBn(idx + 1) : idx + 1}. ${isBn ? c.node.nameBn : c.node.nameEn} [${isBn ? c.node.roleBn : c.node.roleEn}]`,
          ...pts.map((p) => `   • ${p}`),
          `   ${isBn ? 'সূত্র' : 'Ref'}: ${isBn ? c.node.sourceBn : c.node.sourceEn}`,
        ].join('\n');
      }),
      '',
      `❖ ${isBn ? 'বিস্তারিত ঐতিহাসিক বিবরণ' : 'Extended Narrative'}`,
      isBn ? chronicle.extraNarrativeBn : chronicle.extraNarrativeEn,
    ];

    setShareModalFocus(focus);
    setShareModalContent({
      id: `prophet-family-tree-${chronicle.id}`,
      badge: isBn ? 'নবীদের পরিবার ও সন্তান বংশবৃক্ষ' : 'Prophetic Family & Children Tree',
      title: isBn
        ? `${chronicle.nameBn}-এর পরিবার ও সন্তান-বংশবৃক্ষ`
        : `Family & Children Tree of ${chronicle.nameEn}`,
      subtitle: isBn ? chronicle.childrenCountBadgeBn : chronicle.childrenCountBadgeEn,
      arabic: chronicle.nameAr,
      body: (isBn ? chronicle.overviewPointsBn : chronicle.overviewPointsEn).slice(0, 3).join('\n'),
      meta: [
        {
          label: isBn ? 'বংশধারা' : 'Lineage',
          value: isBn ? chronicle.tribeOrLineageBn : chronicle.tribeOrLineageEn,
        },
        {
          label: isBn ? 'সদস্য কার্ড' : 'Cards',
          value: formatNum(treeModel.allCards.length || 1),
        },
      ],
      fullDocumentText: sections.join('\n\n'),
      reference: isBn ? chronicle.defaultSourceBn : chronicle.defaultSourceEn,
      fileNamePrefix: `ZikrPlus-Prophet-${chronicle.id}-Family-Tree`,
    });
  };

  const openNodeShare = (node: ProphetTreeNodePayload, focus: 'share' | 'download') => {
    if (soundEnabled) soundHaptics.playTap();
    const pts = isBn ? node.pointsBn : node.pointsEn;
    setShareModalFocus(focus);
    setShareModalContent({
      id: `prophet-family-node-${node.id}`,
      badge: isBn ? node.roleBn : node.roleEn,
      title: isBn ? node.nameBn : node.nameEn,
      subtitle: `${isBn ? chronicle.nameBn : chronicle.nameEn} · ${isBn ? node.roleBn : node.roleEn}`,
      arabic: chronicle.nameAr,
      body: pts.join('\n\n'),
      fullDocumentText: [
        `❖ ${isBn ? node.roleBn : node.roleEn}`,
        ...pts.map((p) => `• ${p}`),
        '',
        `❖ ${isBn ? 'প্রামাণ্য সূত্র' : 'Verified Source'}`,
        isBn ? node.sourceBn : node.sourceEn,
      ].join('\n'),
      reference: isBn ? node.sourceBn : node.sourceEn,
      fileNamePrefix: `ZikrPlus-Prophet-Node-${node.id}`,
    });
  };

  const renderNodeCard = (node: ProphetTreeNodePayload, compact = false) => {
    const isSelected = selectedNode?.id === node.id;
    const accentStyles: Record<
      AccentKey,
      { border: string; badge: string; bar: string; ring: string }
    > = {
      emerald: {
        border: isDay
          ? 'border-emerald-200/95 hover:border-emerald-500'
          : 'border-emerald-700/65 hover:border-emerald-400',
        badge: isDay ? 'text-emerald-700' : 'text-emerald-300',
        bar: 'bg-emerald-500',
        ring: 'ring-2 ring-emerald-500 border-emerald-500',
      },
      amber: {
        border: isDay
          ? 'border-amber-200/95 hover:border-amber-500'
          : 'border-amber-700/65 hover:border-amber-400',
        badge: isDay ? 'text-amber-700' : 'text-amber-300',
        bar: 'bg-amber-500',
        ring: 'ring-2 ring-amber-500 border-amber-500',
      },
      violet: {
        border: isDay
          ? 'border-violet-200/95 hover:border-violet-500'
          : 'border-violet-700/60 hover:border-violet-400',
        badge: isDay ? 'text-violet-700' : 'text-violet-300',
        bar: 'bg-violet-500',
        ring: 'ring-2 ring-violet-500 border-violet-500',
      },
      blue: {
        border: isDay
          ? 'border-sky-200/95 hover:border-sky-500'
          : 'border-sky-700/65 hover:border-sky-400',
        badge: isDay ? 'text-sky-700' : 'text-sky-300',
        bar: 'bg-sky-500',
        ring: 'ring-2 ring-sky-500 border-sky-500',
      },
      teal: {
        border: isDay
          ? 'border-teal-200/95 hover:border-teal-500'
          : 'border-teal-700/65 hover:border-teal-400',
        badge: isDay ? 'text-teal-700' : 'text-teal-300',
        bar: 'bg-teal-500',
        ring: 'ring-2 ring-teal-500 border-teal-500',
      },
      rose: {
        border: isDay
          ? 'border-rose-200/95 hover:border-rose-400'
          : 'border-rose-800/65 hover:border-rose-400',
        badge: isDay ? 'text-rose-700' : 'text-rose-300',
        bar: 'bg-rose-500',
        ring: 'ring-2 ring-rose-500 border-rose-500',
      },
      indigo: {
        border: isDay
          ? 'border-indigo-200/95 hover:border-indigo-400'
          : 'border-indigo-800/65 hover:border-indigo-400',
        badge: isDay ? 'text-indigo-700' : 'text-indigo-300',
        bar: 'bg-indigo-500',
        ring: 'ring-2 ring-indigo-500 border-indigo-500',
      },
    };

    const st = accentStyles[node.accent];
    const roleLabel = isBn ? node.roleBn : node.roleEn;
    const displayName = isBn ? node.nameBn : node.nameEn;

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => handleOpenNode(node)}
        className={`group/node w-full text-left rounded-xl border transition-all duration-150 cursor-pointer relative overflow-hidden active:scale-[0.98] ${
          compact ? 'px-2.5 py-2' : 'px-3 py-2'
        } ${
          isDay
            ? node.highlightDirect
              ? 'bg-gradient-to-br from-emerald-50/80 via-white to-amber-50/40 shadow-2xs'
              : 'bg-white shadow-2xs hover:shadow-sm'
            : node.highlightDirect
            ? 'bg-gradient-to-br from-[#0b2f27] to-[#08221d]'
            : 'bg-[#07201b] hover:bg-[#0a2b24]'
        } ${isSelected ? st.ring : st.border}`}
      >
        {node.highlightDirect && (
          <span aria-hidden="true" className={`absolute top-0 inset-x-0 h-[2px] ${st.bar} opacity-75`} />
        )}
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <span className={`text-[0.625rem] sm:text-[0.6875rem] font-extrabold tracking-wide truncate ${st.badge}`}>
            {roleLabel}
          </span>
          {node.no > 0 && (
            <span
              className={`text-[0.625rem] sm:text-[0.6875rem] font-bold tabular-nums shrink-0 ${
                isDay ? 'text-slate-400' : 'text-emerald-400/75'
              }`}
            >
              {isBn ? toBn(node.no, true) : String(node.no).padStart(2, '0')}
            </span>
          )}
        </div>
        <div
          className={`font-extrabold leading-snug ${
            compact ? 'text-[0.6875rem] sm:text-xs' : 'text-xs sm:text-[0.8125rem]'
          } ${isDay ? 'text-slate-900' : 'text-white'}`}
        >
          {displayName}
        </div>
        <div
          className={`mt-1 flex items-center justify-between text-[0.625rem] font-semibold ${
            isDay
              ? 'text-slate-400 group-hover/node:text-emerald-700'
              : 'text-emerald-400/65 group-hover/node:text-amber-300'
          }`}
        >
          <span className="truncate">{isBn ? 'বিস্তারিত ও রেফারেন্স' : 'Details & Ref'}</span>
          <ChevronRight className="w-3 h-3 shrink-0 transition-transform group-hover/node:translate-x-0.5" />
        </div>
      </button>
    );
  };

  const renderMarriageBond = (tone: 'amber' | 'emerald' = 'amber') => (
    <div className="flex items-center justify-center shrink-0" aria-hidden="true">
      <div
        className={`w-2 sm:w-3 h-[2px] ${
          tone === 'amber'
            ? isDay
              ? 'bg-amber-300'
              : 'bg-amber-600/70'
            : isDay
            ? 'bg-emerald-300'
            : 'bg-emerald-600/70'
        }`}
      />
      <div
        className={`flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-full border shrink-0 ${
          tone === 'amber'
            ? isDay
              ? 'bg-amber-50 border-amber-300 text-amber-600'
              : 'bg-amber-950/70 border-amber-500/60 text-amber-300'
            : isDay
            ? 'bg-emerald-50 border-emerald-300 text-emerald-600'
            : 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300'
        }`}
      >
        <Heart className="w-2.5 h-2.5 fill-current" />
      </div>
      <div
        className={`w-2 sm:w-3 h-[2px] ${
          tone === 'amber'
            ? isDay
              ? 'bg-amber-300'
              : 'bg-amber-600/70'
            : isDay
            ? 'bg-emerald-300'
            : 'bg-emerald-600/70'
        }`}
      />
    </div>
  );

  const renderVerticalTrunk = (labelBn?: string, labelEn?: string) => (
    <div className="flex flex-col items-center select-none" aria-hidden="true">
      <div
        className={`w-[2px] h-3 ${
          isDay
            ? 'bg-gradient-to-b from-emerald-400 via-amber-400 to-emerald-400'
            : 'bg-gradient-to-b from-emerald-500/80 via-amber-400/80 to-emerald-500/80'
        }`}
      />
      {(labelBn || labelEn) && (
        <>
          <span
            className={`text-[0.625rem] font-extrabold tracking-wide px-2.5 py-0.5 rounded-full border text-center ${
              isDay
                ? 'bg-emerald-50 border-emerald-200/90 text-emerald-800'
                : 'bg-[#06221c] border-emerald-700/75 text-amber-300'
            }`}
          >
            {isBn ? labelBn : labelEn}
          </span>
          <div className={`w-[2px] h-2.5 ${isDay ? 'bg-emerald-400' : 'bg-emerald-500/80'}`} />
        </>
      )}
    </div>
  );

  const renderChildForkHeader = (labelBn: string, labelEn: string, multiColumn: boolean) => (
    <div className="flex flex-col items-center select-none mt-1" aria-hidden="true">
      <div className={`w-[2px] h-2.5 ${isDay ? 'bg-teal-400' : 'bg-teal-500/80'}`} />
      <span
        className={`text-[0.625rem] font-extrabold px-2 py-0.5 rounded-full border ${
          isDay
            ? 'bg-teal-50 border-teal-200 text-teal-800'
            : 'bg-[#05231e] border-teal-700/70 text-teal-300'
        }`}
      >
        {isBn ? labelBn : labelEn}
      </span>
      <div className={`w-[2px] h-2 ${isDay ? 'bg-teal-400' : 'bg-teal-500/80'}`} />
      {multiColumn && (
        <div className="w-[54%] h-2 border-t-2 border-x-2 rounded-t-md border-teal-400/75 dark:border-teal-500/70" />
      )}
    </div>
  );

  const prophetShort = shortProphetLabel(chronicle.nameBn, chronicle.nameEn, isBn);
  const narrativeParagraphs = (
    isBn ? chronicle.extraNarrativeBn : chronicle.extraNarrativeEn
  )
    .split(/\n\s*\n/)
    .filter(Boolean);

  return (
    <div
      className={`rounded-2xl border overflow-hidden shadow-md ${
        isDay
          ? 'bg-gradient-to-b from-emerald-50/55 via-[#FAFBF9] to-white border-emerald-200/90 text-slate-900'
          : 'bg-gradient-to-b from-[#06201b] via-[#051814] to-[#041210] border-emerald-800/50 text-slate-100'
      }`}
    >
      {/* Internal lightweight copy toast if parent doesn't supply onShowToast */}
      {internalToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded-xl bg-emerald-900 text-white text-xs font-bold shadow-lg border border-amber-400/50">
          {internalToast}
        </div>
      )}

      {/* Emerald & Gold Header */}
      <div
        className={`px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b ${
          isDay
            ? 'bg-gradient-to-r from-[#064e3b] via-[#065f46] to-[#047857] text-white border-amber-400/50'
            : 'bg-gradient-to-r from-[#052920] via-[#08382c] to-[#0a4435] text-white border-amber-500/35'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-amber-400/20 border border-amber-300/40 flex items-center justify-center shrink-0">
            <GitBranch className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <div className="min-w-0">
            <h3 className="font-black text-xs sm:text-sm text-white leading-tight">
              {isBn
                ? 'পারিবারিক বংশবৃক্ষ · পিতা-মাতা, স্ত্রী ও সন্তানসন্ততি'
                : 'Prophetic Genealogy Tree · Parents, Spouses & Children'}
            </h3>
            <p className="text-[0.6875rem] text-amber-200/95 font-bold truncate">
              {isBn ? chronicle.childrenCountBadgeBn : chronicle.childrenCountBadgeEn}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <ShareDownloadButtons
            variant="compact"
            selectedLanguage={selectedLanguage}
            themeMode={themeMode}
            onShare={() => openTreeShare('share')}
            onDownload={() => openTreeShare('download')}
          />

          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-black/25 border border-white/15 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) soundHaptics.playTap();
                setDisplayMode('tree');
              }}
              className={`px-2.5 py-1 rounded-lg text-[0.6875rem] font-bold transition cursor-pointer flex items-center gap-1 ${
                displayMode === 'tree'
                  ? 'bg-amber-400 text-slate-950 shadow-xs'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              <GitBranch className="w-3 h-3" />
              <span>{isBn ? 'বংশবৃক্ষ' : 'Tree'}</span>
            </button>
            {treeModel.allCards.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) soundHaptics.playTap();
                  setDisplayMode('cards');
                }}
                className={`px-2.5 py-1 rounded-lg text-[0.6875rem] font-bold transition cursor-pointer flex items-center gap-1 ${
                  displayMode === 'cards'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-emerald-100 hover:bg-white/10'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>
                  {isBn
                    ? `কার্ড (${formatNum(treeModel.allCards.length)})`
                    : `Cards (${treeModel.allCards.length})`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MODE 1: VISUAL GENEALOGY TREE (MATCHING SAHABA FAMILY TREE)       */}
      {/* ================================================================= */}
      {displayMode === 'tree' ? (
        <div ref={treeCanvasRef} className="p-3 sm:p-4 space-y-2.5">
          {/* Instruction Note + Source */}
          <div className="flex flex-wrap items-center justify-between gap-1 text-[0.6875rem]">
            <span className={`font-semibold ${isDay ? 'text-emerald-800' : 'text-emerald-300/85'}`}>
              {isBn
                ? 'যেকোনো নামের ওপর ট্যাপ করলে বিস্তারিত বিবরণ ও প্রামাণ্য সূত্র খুলবে'
                : 'Tap any family card to read detailed narrative & authentic citations'}
            </span>
            <span className={`font-semibold truncate max-w-full ${isDay ? 'text-amber-700' : 'text-amber-300/80'}`}>
              {isBn ? 'সূত্র:' : 'Source:'}{' '}
              {isBn ? chronicle.defaultSourceBn : chronicle.defaultSourceEn}
            </span>
          </div>

          <div className="flex flex-col items-center">
            {/* LEVEL 1: PARENTS / CREATION ORIGIN */}
            <div className="w-full max-w-xl">
              <div className="text-[0.625rem] font-extrabold tracking-wider uppercase text-center mb-1.5 text-amber-700 dark:text-amber-300">
                {treeModel.isDirectCreationAdam
                  ? isBn
                    ? '১ম স্তর · সরাসরি সৃষ্টি'
                    : 'Origin · Direct Creation'
                  : treeModel.isMiraculousIsa
                  ? isBn
                    ? '১ম স্তর · অলৌকিক জন্ম ও জননী'
                    : 'Origin · Miraculous Birth & Mother'
                  : isBn
                  ? '১ম স্তর · পিতা ও মাতা'
                  : 'Generation I · Parents'}
              </div>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                {renderNodeCard(treeModel.fatherNode, true)}
                {renderMarriageBond('amber')}
                {renderNodeCard(treeModel.motherNode, true)}
              </div>
            </div>

            {renderVerticalTrunk(
              chronicle.tribeOrLineageBn,
              chronicle.tribeOrLineageEn
            )}

            {/* LEVEL 2: CENTRAL PROPHET ILLUMINATED CREST */}
            <button
              type="button"
              onClick={() => handleOpenNode(treeModel.overviewNode)}
              className={`group/crest relative overflow-hidden rounded-2xl border-[1.5px] px-4 py-3 text-center max-w-md w-full transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                isDay
                  ? selectedNode?.id === treeModel.overviewNode.id
                    ? 'ring-2 ring-emerald-400/60 border-emerald-400 bg-gradient-to-br from-[#ecf9f2] via-white to-[#fefaf0] shadow-[0_8px_24px_-8px_rgba(5,150,105,0.22)]'
                    : 'border-emerald-300/85 hover:border-amber-400/90 bg-gradient-to-br from-[#edf9f3] via-white to-[#fefaf0] shadow-[0_6px_20px_-8px_rgba(5,150,105,0.16)] hover:shadow-[0_10px_24px_-8px_rgba(5,150,105,0.24)]'
                  : selectedNode?.id === treeModel.overviewNode.id
                  ? 'ring-2 ring-amber-400/70 border-amber-400 bg-gradient-to-br from-[#0d3a2f] via-[#092b23] to-[#12332a] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)]'
                  : 'border-emerald-600/65 hover:border-amber-400/75 bg-gradient-to-br from-[#0b3329] via-[#08261f] to-[#0f2d25] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.38)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 inset-x-10 h-[2.5px] rounded-b-full ${
                  isDay
                    ? 'bg-gradient-to-r from-emerald-400/75 via-amber-400/85 to-emerald-400/75'
                    : 'bg-gradient-to-r from-emerald-400/60 via-amber-300/75 to-emerald-400/60'
                }`}
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 w-24 h-24 transition-transform duration-500 group-hover/crest:rotate-12 ${
                  isDay ? 'text-emerald-600/[0.07]' : 'text-amber-300/[0.08]'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <rect x="24" y="24" width="72" height="72" />
                <rect x="24" y="24" width="72" height="72" transform="rotate(45 60 60)" />
                <circle cx="60" cy="60" r="22" />
              </svg>

              <div className="relative z-10 space-y-0.5">
                <p
                  dir="rtl"
                  className={`font-arabic text-base sm:text-lg leading-none ${
                    isDay ? 'text-amber-700/90' : 'text-amber-200/95'
                  }`}
                >
                  {chronicle.nameAr}
                </p>
                <h4
                  className={`text-sm sm:text-base font-black tracking-tight ${
                    isDay ? 'text-[#064e3b]' : 'text-white'
                  }`}
                >
                  {isBn ? chronicle.nameBn : chronicle.nameEn}
                </h4>
                <p
                  className={`text-[0.6875rem] font-extrabold ${
                    isDay ? 'text-amber-800' : 'text-amber-300'
                  }`}
                >
                  {isBn ? chronicle.childrenCountBadgeBn : chronicle.childrenCountBadgeEn}
                </p>
                <p
                  className={`text-[0.6875rem] font-semibold ${
                    isDay ? 'text-emerald-800/80' : 'text-emerald-200/85'
                  }`}
                >
                  {isBn ? chronicle.summaryHeadlineBn : chronicle.summaryHeadlineEn}
                </p>
                <span
                  className={`inline-flex items-center gap-1 pt-0.5 text-[0.6875rem] font-bold transition-colors ${
                    isDay
                      ? 'text-emerald-700 group-hover/crest:text-amber-700'
                      : 'text-amber-300/95 group-hover/crest:text-amber-200'
                  }`}
                >
                  <span>{isBn ? 'এক নজরে পরিবার ও সন্তান-বিবরণ পড়ুন' : 'Read Family & Children Overview'}</span>
                  <ChevronRight className="w-3 h-3 transition-transform group-hover/crest:translate-x-0.5" />
                </span>
              </div>
            </button>

            {/* TRUNK TO SPOUSES & DESCENDANTS */}
            {renderVerticalTrunk(
              isBn ? chronicle.childrenCountBadgeBn : chronicle.childrenCountBadgeEn,
              chronicle.childrenCountBadgeEn
            )}

            {/* LEVEL 3A: SPOUSE -> CHILDREN BRANCH CARDS */}
            {treeModel.branchCardsWithChildren.length > 0 && (
              <div
                className={`w-full grid grid-cols-1 ${
                  treeModel.branchCardsWithChildren.length === 2
                    ? 'lg:grid-cols-2'
                    : treeModel.branchCardsWithChildren.length >= 3
                    ? 'lg:grid-cols-3'
                    : 'max-w-xl mx-auto'
                } gap-2.5 items-start`}
              >
                {treeModel.branchCardsWithChildren.map((branch, bIdx) => (
                  <div
                    key={branch.spouseNode.id}
                    className={`rounded-2xl border p-2.5 space-y-1.5 ${
                      isDay
                        ? 'bg-white border-emerald-200/90 shadow-2xs'
                        : 'bg-[#061d18] border-emerald-800/60'
                    }`}
                  >
                    <div className="text-[0.625rem] font-extrabold text-emerald-700 dark:text-amber-300 uppercase tracking-wide text-center flex items-center justify-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-amber-500 shrink-0" />
                      <span className="truncate">
                        {isBn
                          ? `পরিবার শাখা ${toBn(bIdx + 1)} · ${extractCoreBn(branch.spouseNode.nameBn)}`
                          : `Branch ${bIdx + 1} · ${branch.spouseNode.nameEn}`}
                      </span>
                    </div>

                    {/* Side-by-side Couple Bond (Prophet ♥ Spouse) */}
                    <div className="grid grid-cols-[1fr_auto_1fr] items-center">
                      <div
                        className={`rounded-xl border px-2 py-1.5 text-left ${
                          isDay
                            ? 'bg-emerald-50/75 border-emerald-200/90 text-emerald-950'
                            : 'bg-[#082922] border-emerald-700/60 text-emerald-100'
                        }`}
                      >
                        <div className="text-[0.5625rem] font-extrabold text-emerald-700 dark:text-emerald-300 truncate">
                          {isBn ? 'নবী' : 'Prophet'}
                        </div>
                        <div className="text-[0.6875rem] font-black leading-snug truncate">
                          {prophetShort}
                        </div>
                      </div>
                      {renderMarriageBond(bIdx === 0 ? 'emerald' : 'amber')}
                      {renderNodeCard(branch.spouseNode, true)}
                    </div>

                    <div>
                      {renderChildForkHeader(
                        `সন্তান (${toBn(branch.children.length)} জন)`,
                        `Children (${branch.children.length})`,
                        branch.children.length > 1
                      )}
                      <div
                        className={`grid ${
                          branch.children.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                        } gap-1.5`}
                      >
                        {branch.children.map((ch) => renderNodeCard(ch, true))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* LEVEL 3B: REMAINING SPOUSES WITHOUT NAMED CHILDREN */}
            {treeModel.spouseCardsOnly.length > 0 && (
              <div
                className={`w-full mt-2.5 rounded-2xl border p-2.5 sm:p-3 space-y-2 ${
                  isDay
                    ? 'bg-white/95 border-violet-200/85 shadow-2xs'
                    : 'bg-[#061c17]/95 border-violet-800/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[0.6875rem] font-black text-violet-800 dark:text-violet-300 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-current shrink-0" />
                    <span>
                      {isBn
                        ? `অন্যান্য সহধর্মিণী ও দাম্পত্য (${toBn(treeModel.spouseCardsOnly.length)})`
                        : `Spouses (${treeModel.spouseCardsOnly.length})`}
                    </span>
                  </span>
                  <span className="text-[0.625rem] font-semibold text-slate-500 dark:text-emerald-300/65">
                    {isBn ? 'নামে ট্যাপ করে বিবরণ দেখুন' : 'Tap any card for details'}
                  </span>
                </div>
                <div
                  className={`grid grid-cols-1 ${
                    treeModel.spouseCardsOnly.length >= 2 ? 'sm:grid-cols-2' : ''
                  } gap-1.5 items-start`}
                >
                  {treeModel.spouseCardsOnly.map((sp) => renderNodeCard(sp.spouseNode, true))}
                </div>
              </div>
            )}

            {/* LEVEL 4A: UNLINKED SONS BOX */}
            {treeModel.unlinkedSons.length > 0 && (
              <div
                className={`w-full mt-2.5 rounded-2xl border p-2.5 sm:p-3 space-y-2 ${
                  isDay
                    ? 'bg-white/95 border-sky-200/85 shadow-2xs'
                    : 'bg-[#061c17]/95 border-sky-800/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[0.6875rem] font-black text-sky-800 dark:text-sky-300">
                    {isBn
                      ? `পুত্র সন্তান (${toBn(treeModel.unlinkedSons.length)} জন)`
                      : `Sons (${treeModel.unlinkedSons.length})`}
                  </span>
                  <span className="text-[0.625rem] font-semibold text-slate-500 dark:text-emerald-300/65 truncate max-w-[70%]">
                    {treeModel.unlinkedSons
                      .slice(0, 4)
                      .map((s) => (isBn ? s.nameBn : s.nameEn))
                      .join(' · ')}
                  </span>
                </div>
                <div
                  className={`grid grid-cols-1 ${
                    treeModel.unlinkedSons.length === 2
                      ? 'sm:grid-cols-2'
                      : treeModel.unlinkedSons.length >= 3
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : ''
                  } gap-1.5 items-start`}
                >
                  {treeModel.unlinkedSons.map((son) => renderNodeCard(son, true))}
                </div>
              </div>
            )}

            {/* LEVEL 4B: UNLINKED DAUGHTERS BOX */}
            {treeModel.unlinkedDaughters.length > 0 && (
              <div
                className={`w-full mt-2.5 rounded-2xl border p-2.5 sm:p-3 space-y-2 ${
                  isDay
                    ? 'bg-white/95 border-teal-200/85 shadow-2xs'
                    : 'bg-[#061c17]/95 border-teal-800/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[0.6875rem] font-black text-teal-800 dark:text-teal-300">
                    {isBn
                      ? `কন্যা সন্তান (${toBn(treeModel.unlinkedDaughters.length)} জন)`
                      : `Daughters (${treeModel.unlinkedDaughters.length})`}
                  </span>
                </div>
                <div
                  className={`grid grid-cols-1 ${
                    treeModel.unlinkedDaughters.length >= 2 ? 'sm:grid-cols-2' : ''
                  } gap-1.5 items-start`}
                >
                  {treeModel.unlinkedDaughters.map((daughter) => renderNodeCard(daughter, true))}
                </div>
              </div>
            )}

            {/* FALLBACK EXPLICIT VERIFICATION NOTE WHEN NO CHILDREN RECORDED */}
            {treeModel.documentedNamedChildrenCount === 0 && (
              <div
                className={`w-full mt-1 rounded-2xl border p-3 text-center space-y-1.5 ${
                  isDay
                    ? 'bg-amber-50/75 border-amber-200/90 text-amber-950'
                    : 'bg-[#09231d] border-amber-500/30 text-amber-100'
                }`}
              >
                <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                  {isBn ? chronicle.childrenCountBadgeBn : chronicle.childrenCountBadgeEn}
                </p>
                <p className="text-[0.75rem] leading-relaxed opacity-90">
                  {isBn ? chronicle.overviewPointsBn[1] || chronicle.overviewPointsBn[0] : chronicle.overviewPointsEn[1] || chronicle.overviewPointsEn[0]}
                </p>
              </div>
            )}

            {/* LEVEL 5: NOTABLE RELATIVES & KINSHIP */}
            {treeModel.notableKinNodes.length > 0 && (
              <div
                className={`w-full mt-2.5 rounded-2xl border p-2.5 sm:p-3 space-y-2 ${
                  isDay
                    ? 'bg-white/95 border-indigo-200/80 shadow-2xs'
                    : 'bg-[#061c17]/95 border-indigo-800/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[0.6875rem] font-black text-indigo-800 dark:text-indigo-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isBn
                        ? `বিশিষ্ট আত্মীয়স্বজন ও বংশীয় সম্পর্ক (${toBn(treeModel.notableKinNodes.length)})`
                        : `Notable Relatives & Prophetic Kin (${treeModel.notableKinNodes.length})`}
                    </span>
                  </span>
                </div>
                <div
                  className={`grid grid-cols-1 ${
                    treeModel.notableKinNodes.length === 2
                      ? 'sm:grid-cols-2'
                      : treeModel.notableKinNodes.length >= 3
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : ''
                  } gap-1.5 items-start`}
                >
                  {treeModel.notableKinNodes.map((rel) => renderNodeCard(rel, true))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ================================================================= */
        /* MODE 2: DETAILED SEQUENTIAL CARDS                                 */
        /* ================================================================= */
        <div className="p-3 sm:p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                {
                  id: 'all',
                  bn: `সব (${formatNum(treeModel.allCards.length)})`,
                  en: `All (${treeModel.allCards.length})`,
                },
                { id: 'spouses', bn: 'সহধর্মিণী', en: 'Spouses' },
                { id: 'children', bn: 'সন্তানগণ', en: 'Children' },
                { id: 'kin', bn: 'বিশিষ্ট আত্মীয়', en: 'Notable Kin' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCardFilter(tab.id);
                  if (soundEnabled) soundHaptics.playTap();
                }}
                className={`px-2.5 py-1 rounded-lg text-[0.6875rem] font-bold border transition cursor-pointer ${
                  activeCardFilter === tab.id
                    ? 'bg-emerald-700 text-white border-emerald-600'
                    : isDay
                    ? 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                    : 'bg-[#092020] text-slate-300 border-emerald-900/60 hover:bg-emerald-950'
                }`}
              >
                {isBn ? tab.bn : tab.en}
              </button>
            ))}
          </div>

          <div
            className={`grid grid-cols-1 ${
              filteredCards.length > 1 ? 'md:grid-cols-2' : ''
            } gap-3 items-start`}
          >
            {filteredCards.map(({ node }) => {
              const pts = isBn ? node.pointsBn : node.pointsEn;
              const src = isBn ? node.sourceBn : node.sourceEn;
              return (
                <div
                  key={node.id}
                  className={`rounded-xl border overflow-hidden shadow-2xs ${
                    isDay
                      ? 'bg-white border-emerald-200/90'
                      : 'bg-[#071c1b] border-emerald-800/50'
                  }`}
                >
                  <div
                    className={`px-3 py-2 flex items-start justify-between gap-2 border-b ${
                      isDay
                        ? 'bg-gradient-to-r from-[#064e3b] to-[#065f46] text-white border-amber-400/60'
                        : 'bg-gradient-to-r from-[#072b24] to-[#0b392e] text-white border-amber-500/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[0.625rem] font-black text-amber-200">
                        {isBn ? node.roleBn : node.roleEn}
                      </div>
                      <h5 className="text-xs sm:text-sm font-black text-white leading-snug">
                        {isBn ? node.nameBn : node.nameEn}
                      </h5>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyNode(node)}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <ul className="p-3 space-y-1.5 text-xs leading-relaxed">
                    {pts.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                            isDay
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span className={isDay ? 'text-slate-700' : 'text-slate-200'}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div
                    className={`px-3 py-1.5 border-t text-[0.6875rem] font-semibold flex items-center gap-1.5 ${
                      isDay
                        ? 'bg-amber-50/60 border-amber-200/70 text-amber-900'
                        : 'bg-[#051414] border-amber-500/20 text-amber-300/90'
                    }`}
                  >
                    <BookOpen className="w-3 h-3 text-amber-500 shrink-0" />
                    <span className="truncate">
                      {isBn ? 'সূত্র:' : 'Source:'} {src}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Extended Tafsir / History Narrative */}
      {showExtendedNarrative && narrativeParagraphs.length > 0 && (
        <div
          className={`px-3.5 sm:px-4 py-3 border-t space-y-2 ${
            isDay
              ? 'bg-amber-50/45 border-amber-200/70 text-slate-800'
              : 'bg-[#051b16] border-emerald-800/45 text-slate-200'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <ScrollText
              className={`w-3.5 h-3.5 shrink-0 ${isDay ? 'text-amber-700' : 'text-amber-400'}`}
            />
            <h4
              className={`text-xs font-extrabold ${
                isDay ? 'text-emerald-900' : 'text-amber-300'
              }`}
            >
              {isBn
                ? 'আরও বিস্তারিত জীবন-ইতিহাস ও তাফসীরী শিক্ষা'
                : 'Extended Historical Context & Quranic Reflections'}
            </h4>
          </div>
          {narrativeParagraphs.map((para, idx) => (
            <p key={idx} className="text-xs sm:text-[0.8125rem] leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      )}

      {/* ================================================================= */}
      {/* INTERACTIVE NODE DETAIL & REFERENCES SHEET                        */}
      {/* ================================================================= */}
      {selectedNode && (
        <div className="fixed inset-0 z-50 w-full h-[100dvh] flex flex-col overflow-hidden animate-in fade-in duration-150">
          <div
            className={`w-full h-full flex flex-col overflow-hidden ${
              isDay ? 'bg-[#FDFBF7] text-slate-900' : 'bg-[#061d18] text-white'
            }`}
          >
            <div className="bg-gradient-to-r from-[#064e3b] via-[#065f46] to-[#047857] px-4 py-3 text-white flex items-start justify-between gap-3 border-b border-amber-400/50 shrink-0">
              <div className="min-w-0 space-y-0.5">
                <div className="text-[0.6875rem] font-extrabold text-amber-200">
                  {isBn ? selectedNode.roleBn : selectedNode.roleEn}
                </div>
                <h4 className="text-sm sm:text-base font-black text-white leading-snug">
                  {isBn ? selectedNode.nameBn : selectedNode.nameEn}
                </h4>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <ShareDownloadButtons
                  variant="compact"
                  selectedLanguage={selectedLanguage}
                  themeMode={themeMode}
                  onShare={() => openNodeShare(selectedNode, 'share')}
                  onDownload={() => openNodeShare(selectedNode, 'download')}
                />
                <button
                  type="button"
                  onClick={() => handleCopyNode(selectedNode)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[0.6875rem] font-bold cursor-pointer"
                >
                  {copiedId === selectedNode.id ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>
                    {copiedId === selectedNode.id
                      ? isBn
                        ? 'কপি হয়েছে'
                        : 'Copied'
                      : isBn
                      ? 'কপি'
                      : 'Copy'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedNode(null)}
                  className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-3 overflow-y-auto text-xs sm:text-sm leading-relaxed">
              <ul className="space-y-2">
                {(isBn ? selectedNode.pointsBn : selectedNode.pointsEn).map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className={`mt-1 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                        isDay
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className={isDay ? 'text-slate-700' : 'text-slate-200'}>{pt}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`pt-2.5 border-t flex items-start gap-1.5 text-[0.6875rem] font-semibold ${
                  isDay
                    ? 'border-amber-200/70 text-amber-900'
                    : 'border-amber-500/25 text-amber-300'
                }`}
              >
                <ScrollText className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  {isBn ? 'প্রামাণ্য সূত্র:' : 'Verified Reference:'}{' '}
                  {isBn ? selectedNode.sourceBn : selectedNode.sourceEn}
                </span>
              </div>
            </div>
          </div>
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
          displayMode === 'tree' &&
          shareModalContent?.id === `prophet-family-tree-${chronicle.id}`
            ? treeCanvasRef
            : undefined
        }
        treeMeta={{
          titleAr: chronicle.nameAr,
          isDay,
          diagramLabelBn: `${chronicle.nameBn}-এর পারিবারিক ও সন্তান বংশবৃক্ষ`,
          diagramLabelEn: `Family & Children Tree of ${chronicle.nameEn}`,
        }}
      />
    </div>
  );
};
