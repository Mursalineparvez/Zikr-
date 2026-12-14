import React from 'react';
import { Share2, Download } from 'lucide-react';
import { ZikrLanguage, ThemeMode } from '../types';

export interface ShareDownloadButtonsProps {
  onShare: () => void;
  onDownload: () => void;
  selectedLanguage: ZikrLanguage;
  themeMode?: ThemeMode;
  variant?: 'hero' | 'card' | 'compact';
  shareLabel?: string;
  downloadLabel?: string;
  className?: string;
}

export const ShareDownloadButtons: React.FC<ShareDownloadButtonsProps> = ({
  onShare,
  onDownload,
  selectedLanguage,
  themeMode = 'day',
  variant = 'card',
  shareLabel,
  downloadLabel,
  className = '',
}) => {
  const isBn = selectedLanguage === 'bn';
  const isAr = selectedLanguage === 'ar';

  const sLabel =
    shareLabel || (isBn ? 'শেয়ার' : isAr ? 'مشاركة' : 'Share');
  const dLabel =
    downloadLabel || (isBn ? 'ডাউনলোড' : isAr ? 'تحميل' : 'Download');

  if (variant === 'hero') {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onShare();
          }}
          title={sLabel}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white text-[11px] font-bold backdrop-blur-sm transition active:scale-95 cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{sLabel}</span>
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDownload();
          }}
          title={dLabel}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/30 text-amber-100 text-[11px] font-bold backdrop-blur-sm transition active:scale-95 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{dLabel}</span>
        </button>
      </div>
    );
  }

  if (variant === 'compact') {
    const btnClass =
      themeMode === 'night'
        ? 'bg-slate-800/80 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 border-slate-700'
        : 'bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border-slate-200';
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onShare();
          }}
          title={sLabel}
          aria-label={sLabel}
          className={`p-1.5 rounded-xl border transition active:scale-95 cursor-pointer ${btnClass}`}
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDownload();
          }}
          title={dLabel}
          aria-label={dLabel}
          className={`p-1.5 rounded-xl border transition active:scale-95 cursor-pointer ${btnClass}`}
        >
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  const cardBtnShare =
    themeMode === 'night'
      ? 'bg-slate-800/90 hover:bg-emerald-500/20 border-slate-700 text-emerald-300'
      : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800';
  const cardBtnDownload =
    themeMode === 'night'
      ? 'bg-slate-800/90 hover:bg-amber-500/20 border-slate-700 text-amber-300'
      : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800';

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onShare();
        }}
        title={sLabel}
        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition active:scale-95 cursor-pointer ${cardBtnShare}`}
      >
        <Share2 className="w-3.5 h-3.5" />
        <span>{sLabel}</span>
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDownload();
        }}
        title={dLabel}
        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold transition active:scale-95 cursor-pointer ${cardBtnDownload}`}
      >
        <Download className="w-3.5 h-3.5" />
        <span>{dLabel}</span>
      </button>
    </div>
  );
};
