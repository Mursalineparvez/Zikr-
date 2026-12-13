import React from 'react';
import { Check } from 'lucide-react';
import { HadisBookDefinition } from '../data/hadisCatalog';

export interface HadithBookPalette {
  coverFrom: string;
  coverTo: string;
  spineBg: string;
  bottomEdgeBg: string;
  frameBorder: string;
  emblemColor: string;
  ribbonFrom: string;
  ribbonTo: string;
}

const BOOK_PALETTES: Record<string, HadithBookPalette> = {
  bukhari: {
    coverFrom: 'from-[#166534]',
    coverTo: 'to-[#0f4725]',
    spineBg: 'bg-[#0b381d]',
    bottomEdgeBg: 'bg-[#0c3f21]',
    frameBorder: 'border-emerald-200/35',
    emblemColor: 'text-emerald-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  muslim: {
    coverFrom: 'from-[#b91c1c]',
    coverTo: 'to-[#7f1d1d]',
    spineBg: 'bg-[#5c1414]',
    bottomEdgeBg: 'bg-[#6b1616]',
    frameBorder: 'border-amber-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  nasai: {
    coverFrom: 'from-[#4c3a7a]',
    coverTo: 'to-[#312454]',
    spineBg: 'bg-[#23193e]',
    bottomEdgeBg: 'bg-[#2a1e4a]',
    frameBorder: 'border-violet-200/35',
    emblemColor: 'text-sky-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  abudawud: {
    coverFrom: 'from-[#0f5e6e]',
    coverTo: 'to-[#0a3f4a]',
    spineBg: 'bg-[#072e36]',
    bottomEdgeBg: 'bg-[#093640]',
    frameBorder: 'border-cyan-100/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  tirmidhi: {
    coverFrom: 'from-[#92400e]',
    coverTo: 'to-[#5c2607]',
    spineBg: 'bg-[#451c04]',
    bottomEdgeBg: 'bg-[#512106]',
    frameBorder: 'border-amber-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-300',
    ribbonTo: 'to-amber-500',
  },
  ibnmajah: {
    coverFrom: 'from-[#1d4ed8]',
    coverTo: 'to-[#172554]',
    spineBg: 'bg-[#101a3d]',
    bottomEdgeBg: 'bg-[#14204a]',
    frameBorder: 'border-sky-200/35',
    emblemColor: 'text-sky-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  malik: {
    coverFrom: 'from-[#3f6212]',
    coverTo: 'to-[#263d0b]',
    spineBg: 'bg-[#1b2c07]',
    bottomEdgeBg: 'bg-[#213509]',
    frameBorder: 'border-lime-200/35',
    emblemColor: 'text-lime-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  nawawi: {
    coverFrom: 'from-[#86198f]',
    coverTo: 'to-[#581c87]',
    spineBg: 'bg-[#3b0764]',
    bottomEdgeBg: 'bg-[#4a0b75]',
    frameBorder: 'border-fuchsia-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  riyad_assalihin: {
    coverFrom: 'from-[#047857]',
    coverTo: 'to-[#064e3b]',
    spineBg: 'bg-[#02382b]',
    bottomEdgeBg: 'bg-[#044333]',
    frameBorder: 'border-emerald-200/35',
    emblemColor: 'text-emerald-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  bulugh_almaram: {
    coverFrom: 'from-[#9f1239]',
    coverTo: 'to-[#6b0d26]',
    spineBg: 'bg-[#4c081a]',
    bottomEdgeBg: 'bg-[#5c0b20]',
    frameBorder: 'border-rose-200/35',
    emblemColor: 'text-rose-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  aladab_almufrad: {
    coverFrom: 'from-[#334155]',
    coverTo: 'to-[#1e293b]',
    spineBg: 'bg-[#0f172a]',
    bottomEdgeBg: 'bg-[#172033]',
    frameBorder: 'border-slate-200/30',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  shamail_muhammadiyah: {
    coverFrom: 'from-[#0369a1]',
    coverTo: 'to-[#0c4a6e]',
    spineBg: 'bg-[#08334d]',
    bottomEdgeBg: 'bg-[#0a3e5e]',
    frameBorder: 'border-sky-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  mishkat_almasabih: {
    coverFrom: 'from-[#6d28d9]',
    coverTo: 'to-[#4c1d95]',
    spineBg: 'bg-[#34116b]',
    bottomEdgeBg: 'bg-[#3f167f]',
    frameBorder: 'border-violet-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  darimi: {
    coverFrom: 'from-[#0f766e]',
    coverTo: 'to-[#134e4a]',
    spineBg: 'bg-[#0b3835]',
    bottomEdgeBg: 'bg-[#0f4440]',
    frameBorder: 'border-teal-200/35',
    emblemColor: 'text-teal-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  ahmed: {
    coverFrom: 'from-[#7c2d12]',
    coverTo: 'to-[#431407]',
    spineBg: 'bg-[#2e0c03]',
    bottomEdgeBg: 'bg-[#381005]',
    frameBorder: 'border-orange-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  qudsi: {
    coverFrom: 'from-[#115e59]',
    coverTo: 'to-[#064e3b]',
    spineBg: 'bg-[#043628]',
    bottomEdgeBg: 'bg-[#054131]',
    frameBorder: 'border-amber-200/35',
    emblemColor: 'text-amber-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
  dehlawi: {
    coverFrom: 'from-[#4338ca]',
    coverTo: 'to-[#312e81]',
    spineBg: 'bg-[#1e1b4b]',
    bottomEdgeBg: 'bg-[#262364]',
    frameBorder: 'border-indigo-200/35',
    emblemColor: 'text-indigo-100',
    ribbonFrom: 'from-amber-400',
    ribbonTo: 'to-amber-600',
  },
};

const DEFAULT_PALETTE: HadithBookPalette = BOOK_PALETTES.bukhari;

type EmblemKind =
  | 'dome'
  | 'lantern'
  | 'chaliceStar'
  | 'rehal'
  | 'mihrab'
  | 'quill'
  | 'crescent'
  | 'kaaba';

const BOOK_EMBLEMS: Record<string, EmblemKind> = {
  bukhari: 'dome',
  muslim: 'lantern',
  nasai: 'chaliceStar',
  abudawud: 'rehal',
  tirmidhi: 'mihrab',
  ibnmajah: 'quill',
  malik: 'crescent',
  nawawi: 'kaaba',
  riyad_assalihin: 'dome',
  bulugh_almaram: 'lantern',
  aladab_almufrad: 'quill',
  shamail_muhammadiyah: 'crescent',
  mishkat_almasabih: 'mihrab',
  darimi: 'chaliceStar',
  ahmed: 'rehal',
  qudsi: 'kaaba',
  dehlawi: 'lantern',
};

const BookCoverEmblem: React.FC<{ kind: EmblemKind; className?: string }> = ({ kind, className = '' }) => {
  switch (kind) {
    case 'dome':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 7v5M29 10h6M32 14c-8.5 3-13 9.5-13 17v4h26v-4c0-7.5-4.5-14-13-17Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <rect x="13" y="35" width="38" height="4" rx="1.5" fill="currentColor" fillOpacity="0.8" />
          <path d="M16 39h32v14H16V39Z" fill="currentColor" fillOpacity="0.28" />
          <path d="M22 53V43a4 4 0 0 1 8 0v10M34 53V43a4 4 0 0 1 8 0v10" stroke="currentColor" strokeWidth="2.2" />
          <path d="M9 53h46" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 6v7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 17c2.5-3 5-4 8-4s5.5 1 8 4H24Z" fill="currentColor" fillOpacity="0.88" />
          <path d="M21 17h22l3 9-4 18H22l-4-18 3-9Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 21c-2.8 3.5-4 6.2-4 8.5a4 4 0 1 0 8 0c0-2.3-1.2-5-4-8.5Z" fill="currentColor" fillOpacity="0.95" />
          <path d="M24 44h16l-3 5H27l-3-5Z" fill="currentColor" fillOpacity="0.88" />
          <path d="M32 49v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'chaliceStar':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="18" width="24" height="24" rx="2" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
          <rect x="20" y="18" width="24" height="24" rx="2" transform="rotate(45 32 30)" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="30" r="6" fill="currentColor" fillOpacity="0.95" />
          <path d="M20 50h24M26 54h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'rehal':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 20c8 0 15 3.5 20 8 5-4.5 12-8 20-8v19c-8 0-15 3-20 7.5-5-4.5-12-7.5-20-7.5V20Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 28v18" stroke="currentColor" strokeWidth="2.2" />
          <path d="M18 27h9M18 32h9M37 27h9M37 32h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M20 46l12 8 12-8M23 54l9-6 9 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mihrab':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M16 53V29c0-9 7-15 16-20 9 5 16 11 16 20v24H16Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M23 53V31c0-6 4-10 9-14 5 4 9 8 9 14v22" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="32" cy="31" r="4.5" fill="currentColor" fillOpacity="0.95" />
          <path d="M12 53h40" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'quill':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M47 11c-10 2-20 11-24 23l-3 9 9-3c12-4 21-14 23-24l-5-5Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M17 47L42 22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M14 53h36" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="44" r="4" fill="currentColor" fillOpacity="0.88" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M37 14a16 16 0 1 0 11 27.6A13.2 13.2 0 0 1 37 14Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <path
            d="M44 21l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L44 21Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path d="M16 52h32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'kaaba':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 13l18 8v22l-18 8-18-8V21l18-8Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M14 21l18 8 18-8M32 29v22" stroke="currentColor" strokeWidth="2" />
          <path d="M14 27l18 8 18-8" stroke="currentColor" strokeWidth="2.6" strokeOpacity="0.95" />
        </svg>
      );
  }
};

interface HadithBookCoverCardProps {
  book: HadisBookDefinition;
  title: string;
  subtitle: string;
  isOfflineReady: boolean;
  isDay: boolean;
  onSelect: () => void;
}

export const HadithBookCoverCard: React.FC<HadithBookCoverCardProps> = ({
  book,
  title,
  subtitle,
  isOfflineReady,
  isDay,
  onSelect,
}) => {
  const palette = BOOK_PALETTES[book.id] || DEFAULT_PALETTE;
  const emblemKind = BOOK_EMBLEMS[book.id] || 'dome';

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group w-full text-left flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-2xl p-1 transition-transform duration-200 hover:-translate-y-1 active:scale-[0.98]"
      aria-label={`${title} — ${subtitle}`}
    >
      {/* Hardcover 3D Book Volume */}
      <div className="relative w-full max-w-[168px] mx-auto pb-2.5">
        <div
          className={`relative flex flex-col rounded-r-xl rounded-l-lg overflow-visible shadow-[0_10px_20px_-6px_rgba(0,0,0,0.28)] dark:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.6)] ${
            isDay ? '' : 'ring-1 ring-white/10'
          }`}
        >
          {/* Upper Hardcover Face + Left Rounded Spine */}
          <div className={`relative flex items-stretch rounded-tr-xl rounded-tl-md overflow-hidden bg-gradient-to-b ${palette.coverFrom} ${palette.coverTo}`}>
            {/* Left Rounded Leather Binding Spine */}
            <div className={`w-2.5 sm:w-3.5 shrink-0 ${palette.spineBg} relative border-r border-black/25`}>
              <div className="absolute inset-y-0 left-0.5 w-px bg-white/15" />
              <div className="absolute inset-y-0 right-0.5 w-px bg-white/10" />
            </div>

            {/* Front Hardcover Surface */}
            <div className="flex-1 aspect-[3/3.45] p-1.5 sm:p-2.5 flex flex-col justify-between relative">
              {/* Inner Decorative Foil Frame */}
              <div className={`absolute inset-1.5 sm:inset-2 rounded-md border ${palette.frameBorder} pointer-events-none`}>
                <span className="absolute -top-px -left-px w-1.5 h-1.5 border-t border-l border-white/55 rounded-tl-[2px]" />
                <span className="absolute -top-px -right-px w-1.5 h-1.5 border-t border-r border-white/55 rounded-tr-[2px]" />
                <span className="absolute -bottom-px -left-px w-1.5 h-1.5 border-b border-l border-white/55 rounded-bl-[2px]" />
                <span className="absolute -bottom-px -right-px w-1.5 h-1.5 border-b border-r border-white/55 rounded-br-[2px]" />
              </div>

              {/* Offline Ready Mark */}
              {isOfflineReady && (
                <span
                  className="absolute top-2 right-2 z-20 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                  title="Offline ready"
                >
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
              )}

              {/* TOP: Book Name (Written clearly at top of the cover) */}
              <div className="relative z-10 pt-1 sm:pt-1.5 px-1 text-center">
                <h2 className="text-[10.5px] sm:text-[13px] font-black leading-tight text-[#FFFDF7] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] line-clamp-2">
                  {title}
                </h2>
                <p
                  dir="rtl"
                  className="font-arabic text-[8px] sm:text-[10px] font-semibold text-white/80 mt-0.5 truncate"
                >
                  {book.arabicName}
                </p>
              </div>

              {/* CENTER/LOWER: Illuminated Cover Emblem Illustration */}
              <div className="relative z-10 flex-1 flex items-center justify-center pb-0.5">
                <BookCoverEmblem
                  kind={emblemKind}
                  className={`w-10 h-10 sm:w-14 sm:h-14 ${palette.emblemColor} drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)] group-hover:scale-105 transition-transform duration-200`}
                />
              </div>
            </div>
          </div>

          {/* Bottom Curved Cream Page Block + Spine Lip + Hanging Ribbon Bookmark */}
          <div className={`relative h-4 sm:h-5 flex items-stretch rounded-b-lg rounded-tl-md ${palette.spineBg} pl-1.5 sm:pl-2 pr-0.5 pt-0.5 pb-[3px]`}>
            {/* Curved Cream Paper Edges */}
            <div className="w-full h-full rounded-l-full rounded-r-sm bg-gradient-to-b from-[#ebe3cf] via-[#faf6eb] to-[#ede5d2] shadow-inner flex flex-col justify-evenly px-2 py-0.5 overflow-hidden">
              <div className="h-px w-full bg-stone-400/25" />
              <div className="h-px w-full bg-stone-400/20" />
            </div>

            {/* Bottom Hardboard Lip */}
            <div className={`absolute bottom-0 left-2 right-0 h-[3px] rounded-br-lg ${palette.bottomEdgeBg}`} />

            {/* Hanging Golden Ribbon Bookmark */}
            <div className="absolute -bottom-2.5 right-2.5 sm:right-3.5 w-2.5 sm:w-3 h-6 sm:h-7 pointer-events-none drop-shadow-xs">
              <div className={`w-full h-full bg-gradient-to-b ${palette.ribbonFrom} ${palette.ribbonTo} rounded-t-[1px] [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)]`} />
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Unboxed Caption Below Book */}
      <p className={`mt-1 text-center text-[10px] sm:text-[11px] font-bold tabular-nums leading-snug truncate max-w-full ${
        isDay ? 'text-slate-600' : 'text-slate-300'
      }`}>
        {subtitle}
      </p>
    </button>
  );
};
