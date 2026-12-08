import React from 'react';
import { RotateCcw, Trash2, Edit3, CheckCircle2, ArrowUp, ArrowDown, Plus, Eye } from 'lucide-react';
import { ZikrItem, ThemeMode, ZikrLanguage } from '../types';

interface ZikrCardProps {
  zikr: ZikrItem;
  index: number;
  totalCards: number;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onReset: (zikr: ZikrItem) => void;
  onDelete: (zikr: ZikrItem) => void;
  onEdit: (zikr: ZikrItem) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onOpenFocusMode?: (index: number) => void;
  themeMode?: ThemeMode;
  selectedLanguage?: ZikrLanguage;
}

export const ZikrCard: React.FC<ZikrCardProps> = React.memo(({
  zikr,
  index,
  totalCards,
  onIncrement,
  onDecrement,
  onReset,
  onDelete,
  onEdit,
  onMoveUp,
  onMoveDown,
  onOpenFocusMode,
  themeMode = 'night',
  selectedLanguage = 'bn',
}) => {
  const currentLang = selectedLanguage;
  const hasTarget = zikr.target !== undefined && zikr.target > 0;
  const target = zikr.target || 0;
  const isGoalMet = hasTarget && zikr.count >= target;
  const progressPercent = hasTarget ? Math.min(100, Math.round((zikr.count / target) * 100)) : 100;

  const isDay = themeMode === 'day';
  const displayArabic = zikr.arabic || '';

  // Get pronunciation and meaning according to selected language
  const translationData = zikr.translations?.[currentLang];
  const displayPronunciation =
    (currentLang === 'bn' ? zikr.pronunciationBn : translationData?.pronunciation) ||
    translationData?.pronunciation ||
    zikr.transliteration ||
    zikr.name;

  const displayMeaning =
    currentLang === 'bn'
      ? (zikr.meaningBn || translationData?.meaning || zikr.meaning || '')
      : (translationData?.meaning || zikr.meaning || zikr.meaningBn || '');

  const isUrdu = currentLang === 'ur';

  const getMeaningLabel = (lang: ZikrLanguage) => {
    switch (lang) {
      case 'bn':
        return 'অর্থ: ';
      case 'ur':
        return 'ترجمہ: ';
      case 'ar':
        return 'المعنى: ';
      case 'hi':
        return 'अर्थ: ';
      case 'id':
        return 'Arti: ';
      case 'tr':
        return 'Anlamı: ';
      case 'ms':
        return 'Maksud: ';
      case 'fr':
        return 'Signification: ';
      case 'es':
        return 'Significado: ';
      case 'ru':
        return 'Значение: ';
      case 'fa':
        return 'معنی: ';
      case 'de':
        return 'Bedeutung: ';
      case 'sw':
        return 'Maana: ';
      case 'en':
      default:
        return 'Meaning: ';
    }
  };

  const getTargetLabel = (lang: ZikrLanguage) => {
    switch (lang) {
      case 'bn': return 'লক্ষ্য: ';
      case 'ur': return 'ہدف: ';
      case 'ar': return 'الهدف: ';
      case 'hi': return 'लक्ष्य: ';
      case 'id': return 'Target: ';
      case 'tr': return 'Hedef: ';
      case 'ms': return 'Sasaran: ';
      case 'fr': return 'Objectif: ';
      case 'es': return 'Meta: ';
      case 'ru': return 'Цель: ';
      case 'fa': return 'هدف: ';
      case 'de': return 'Ziel: ';
      case 'sw': return 'Lengo: ';
      case 'en':
      default: return 'Target: ';
    }
  };

  const getCompletedLabel = (lang: ZikrLanguage) => {
    switch (lang) {
      case 'bn': return 'সম্পন্ন';
      case 'ur': return 'مکمل';
      case 'ar': return 'مكتمل';
      case 'hi': return 'पूर्ण';
      case 'id': return 'Selesai';
      case 'tr': return 'Tamamlandı';
      case 'ms': return 'Selesai';
      case 'fr': return 'Terminé';
      case 'es': return 'Completado';
      case 'ru': return 'Завершено';
      case 'fa': return 'تکمیل شد';
      case 'de': return 'Abgeschlossen';
      case 'sw': return 'Imekamilika';
      case 'en':
      default: return 'Completed';
    }
  };

  const getResetLabel = (lang: ZikrLanguage) => {
    switch (lang) {
      case 'bn': return 'রিসেট';
      case 'ur': return 'ری سیٹ';
      case 'ar': return 'إعادة ضبط';
      case 'hi': return 'रीसेट';
      case 'id': return 'Reset';
      case 'tr': return 'Sıfırla';
      case 'ms': return 'Set Semula';
      case 'fr': return 'Réinit.';
      case 'es': return 'Reiniciar';
      case 'ru': return 'Сброс';
      case 'fa': return 'بازنشانی';
      case 'de': return 'Reset';
      case 'sw': return 'Weka Upya';
      case 'en':
      default: return 'Reset';
    }
  };

  const getCountLabel = (lang: ZikrLanguage) => {
    switch (lang) {
      case 'bn': return 'গণনা';
      case 'ur': return 'شمار';
      case 'ar': return 'العدد';
      case 'hi': return 'गणना';
      case 'id': return 'Hitungan';
      case 'tr': return 'Sayı';
      case 'ms': return 'Kiraan';
      case 'fr': return 'Compte';
      case 'es': return 'Conteo';
      case 'ru': return 'Счёт';
      case 'fa': return 'شمارش';
      case 'de': return 'Zählung';
      case 'sw': return 'Hesabu';
      case 'en':
      default: return 'Count';
    }
  };

  const [ripples, setRipples] = React.useState<{ id: number; x: number; y: number }[]>([]);
  const [particles, setParticles] = React.useState<{ id: number; x: number; y: number }[]>([]);
  const [isBumping, setIsBumping] = React.useState(false);
  const prevCount = React.useRef(zikr.count);

  React.useEffect(() => {
    if (zikr.count > prevCount.current) {
      setIsBumping(true);
      const timer = setTimeout(() => setIsBumping(false), 240);
      prevCount.current = zikr.count;
      return () => clearTimeout(timer);
    }
    prevCount.current = zikr.count;
  }, [zikr.count]);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newId = Date.now();
    setRipples((prev) => [...prev.slice(-2), { id: newId, x, y }]);
    setParticles((prev) => [...prev.slice(-2), { id: newId, x, y }]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newId));
    }, 550);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newId));
    }, 650);

    onIncrement(zikr.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`relative rounded-[1.625rem] border transition-all duration-200 p-4 sm:p-5 shadow-sm flex flex-col justify-between overflow-hidden cursor-pointer select-none active:scale-[0.99] group ${
        isDay
          ? isGoalMet
            ? 'bg-[var(--app-surface,#fafdfb)] border-amber-300 shadow-md ring-2 ring-amber-400/20'
            : 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] hover:border-[var(--app-primary,#006A4E)]/50 shadow-sm hover:shadow-md'
          : isGoalMet
          ? 'bg-[var(--app-dark-surface,#062024)] border-amber-500/80 ring-2 ring-amber-500/25'
          : 'bg-[var(--app-dark-surface,#062024)] border-[var(--app-dark-border,#184850)] hover:border-[var(--app-primary-mid,#059669)]/60 shadow-black/60'
      }`}
    >
      {/* Tap Ripple Effect Layers */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-[var(--app-primary-mid,#059669)]/20 pointer-events-none animate-ripple"
        />
      ))}

      {/* Floating "+1" Micro-Particle on Card Tap */}
      {particles.map((p) => (
        <span
          key={p.id}
          style={{ left: p.x, top: p.y - 12 }}
          className="absolute font-black text-sm text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)] drop-shadow-sm pointer-events-none z-20 animate-out fade-out slide-out-to-top duration-500 select-none"
        >
          +1
        </span>
      ))}

      {/* Goal Completion Subtle Shimmer Banner */}
      {isGoalMet && (
        <div className="absolute inset-0 pointer-events-none animate-goal-shimmer opacity-25" />
      )}
      {/* Top Header Row: Index & Completed status / quick reset */}
      <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-2 min-w-0">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span
            className={`text-[0.625rem] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)] border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-surface-soft,#0c3138)] text-[var(--app-primary-light,#6ee7b7)] border-[var(--app-dark-border,#184850)]'
            }`}
          >
            #{String(index + 1).padStart(2, '0')}
          </span>

          {hasTarget && (
            <span
              className={`text-[0.6875rem] font-semibold whitespace-nowrap truncate ${
                isDay ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              {getTargetLabel(currentLang)} <span className="font-bold text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)]">{target}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          {/* Status pill */}
          {isGoalMet ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[0.625rem] font-bold rounded-full whitespace-nowrap bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)] border border-[var(--app-border,#cbe6d8)] dark:bg-[var(--app-dark-surface-soft,#0c3138)] dark:text-[var(--app-primary-light,#6ee7b7)] dark:border-[var(--app-dark-border,#184850)] shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--app-primary-mid,#059669)] shrink-0" />
              <span>{getCompletedLabel(currentLang)}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[0.625rem] font-bold rounded-full whitespace-nowrap bg-[var(--app-surface-soft,#e9f6ef)] text-[var(--app-primary,#006A4E)] border border-[var(--app-border,#cbe6d8)] dark:bg-[var(--app-dark-surface-soft,#0c3138)] dark:text-[var(--app-primary-light,#6ee7b7)] dark:border-[var(--app-dark-border,#184850)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--app-primary,#006A4E)] dark:bg-[var(--app-primary-light,#6ee7b7)] shrink-0" />
              <span>{currentLang === 'bn' ? 'সক্রিয়' : currentLang === 'ar' ? 'نشط' : 'Active'}</span>
            </span>
          )}

          {/* Quick Reset icon button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReset(zikr);
            }}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[0.625rem] font-medium whitespace-nowrap transition active:scale-95 cursor-pointer border ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-slate-700 border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-surface-soft,#0c3138)] hover:bg-[var(--app-dark-border,#184850)] text-[var(--app-primary-light,#6ee7b7)] border-[var(--app-dark-border,#184850)]'
            }`}
            title={`${getResetLabel(currentLang)} (0)`}
          >
            <RotateCcw className="w-3 h-3 shrink-0" />
            <span>{getResetLabel(currentLang)}</span>
          </button>

          {/* Focus Mode button */}
          {onOpenFocusMode && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenFocusMode(index);
              }}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[0.625rem] font-bold whitespace-nowrap transition active:scale-95 cursor-pointer border ${
                isDay
                  ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-[var(--app-primary,#006A4E)] border-[var(--app-border,#cbe6d8)]'
                  : 'bg-[var(--app-dark-surface-soft,#0c3138)] hover:bg-[var(--app-dark-border,#184850)] text-[var(--app-primary-light,#6ee7b7)] border-[var(--app-dark-border,#184850)]'
              }`}
              title={currentLang === 'bn' ? 'ফোকাস মোডে এক নজরে পড়ুন' : 'View in Focus Mode'}
            >
              <Eye className="w-3 h-3 shrink-0" />
              <span>{currentLang === 'bn' ? 'ফোকাস' : (currentLang === 'ar' ? 'تركيز' : (currentLang === 'ur' ? 'فوکس' : 'Focus'))}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content:
          1. Arabic Zikir (Centered, RTL, compact font for long texts like Ayatul Kursi)
          2. Pronunciation (Gold / Yellow accent color)
          3. Meaning (Full text, clearly readable, compact font)
      */}
      <div className="py-2 text-center space-y-1.5">
        {/* 1. Arabic Zikir */}
        {displayArabic && (
          <div
            dir="rtl"
            style={{ direction: 'rtl', textAlign: 'center' }}
            className={`font-arabic font-bold leading-relaxed select-none transition-colors break-words ${
              displayArabic.length > 150
                ? 'text-xs sm:text-sm py-1'
                : displayArabic.length > 70
                ? 'text-sm sm:text-base'
                : displayArabic.length > 35
                ? 'text-lg sm:text-xl'
                : 'text-xl sm:text-2xl'
            } ${
              isDay ? 'text-[var(--app-ink,#0d2e24)]' : 'text-[var(--app-primary-light,#6ee7b7)]'
            }`}
          >
            {displayArabic}
          </div>
        )}

        {/* 2. Pronunciation in selected language */}
        <div
          dir={isUrdu ? 'rtl' : 'ltr'}
          className={`text-center font-bold text-sm sm:text-base text-amber-500 dark:text-amber-400 tracking-wide ${
            isUrdu ? 'font-arabic' : ''
          }`}
        >
          {displayPronunciation}
        </div>

        {/* 3. Meaning in selected language */}
        {displayMeaning && (
          <div
            dir={isUrdu ? 'rtl' : 'ltr'}
            className={`text-xs leading-relaxed px-1 break-words whitespace-normal opacity-90 ${
              isDay ? 'text-slate-700 font-medium' : 'text-slate-200'
            }`}
          >
            <span className="font-bold text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)]">
              {getMeaningLabel(currentLang)}
            </span>
            <span>{displayMeaning}</span>
          </div>
        )}
      </div>

      {/* Counter Inset Box */}
      <div
        className={`my-2 p-3 sm:p-4 rounded-2xl border transition-colors ${
          isDay
            ? 'bg-[var(--app-surface-soft,#e9f6ef)] border-[var(--app-border,#cbe6d8)]'
            : 'bg-[var(--app-dark-canvas,#03171b)] border-[var(--app-dark-border,#184850)]'
        }`}
      >
        <div className="flex items-center justify-between mb-1.5 text-xs font-bold">
          <span className={`uppercase tracking-wider ${isDay ? 'text-slate-600 font-extrabold' : 'text-slate-300'}`}>
            {getCountLabel(currentLang)}
          </span>
          {hasTarget && (
            <span className={isGoalMet ? 'text-amber-500 font-bold' : isDay ? 'text-[var(--app-primary,#006A4E)] font-extrabold' : 'text-[var(--app-primary-light,#6ee7b7)]'}>
              {isGoalMet ? `${getCompletedLabel(currentLang)} (100%)` : `${progressPercent}%`}
            </span>
          )}
        </div>

        {/* Big Count Display */}
        <div className="flex items-baseline justify-between gap-2">
          <div
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-sans select-none drop-shadow-xs transition-all duration-150 ${
              isBumping
                ? 'scale-110 text-[var(--app-primary,#006A4E)] dark:text-[var(--app-primary-light,#6ee7b7)]'
                : isDay
                ? 'text-slate-900'
                : 'text-white'
            }`}
          >
            {zikr.count.toLocaleString()}
          </div>

          <div
            className={`text-xs font-bold px-2.5 py-1 rounded-xl border ${
              isDay
                ? 'bg-[var(--app-surface,#fafdfb)] border-[var(--app-border,#cbe6d8)] text-[var(--app-primary,#006A4E)] shadow-xs'
                : 'bg-[var(--app-dark-surface-soft,#0c3138)] border-[var(--app-dark-border,#184850)] text-[var(--app-primary-light,#6ee7b7)]'
            }`}
          >
            {hasTarget ? `${zikr.count} / ${target}` : `${zikr.count}`}
          </div>
        </div>

        {/* Progress Bar */}
        {hasTarget && (
          <div
            className={`w-full h-2 rounded-full overflow-hidden mt-2.5 ${
              isDay ? 'bg-[var(--app-surface-tray,#dff2e8)]' : 'bg-[var(--app-dark-surface-soft,#0c3138)]'
            }`}
          >
            <div
              className={`h-full transition-all duration-300 ${
                isGoalMet
                  ? 'bg-gradient-to-r from-amber-500 to-amber-300'
                  : 'bg-[var(--app-primary,#006A4E)] dark:bg-[var(--app-primary-mid,#059669)]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </div>

      {/* Primary Tap Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onIncrement(zikr.id);
        }}
        className="w-full py-3 sm:py-3.5 mt-1 rounded-xl text-sm font-bold shadow-sm transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 bg-[var(--app-primary,#006A4E)] hover:bg-[var(--app-primary-dark,#00523c)] text-white border-none"
      >
        <Plus className="w-4 h-4 stroke-[3]" />
        <span>+1 {getCountLabel(currentLang)} ({displayPronunciation})</span>
      </button>

      {/* Secondary Controls Bar */}
      <div
        className={`flex items-center justify-between gap-1.5 mt-3 pt-2.5 border-t border-dashed ${
          isDay ? 'border-[var(--app-border,#cbe6d8)]' : 'border-[var(--app-dark-border,#184850)]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-1">
          {/* Decrement Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDecrement(zikr.id);
            }}
            disabled={zikr.count <= 0}
            className={`px-2.5 py-1 rounded-xl text-xs font-bold transition active:scale-95 disabled:opacity-40 cursor-pointer border ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-[var(--app-primary,#006A4E)] border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-canvas,#03171b)] hover:bg-[var(--app-dark-surface-soft,#0c3138)] text-[var(--app-primary-light,#6ee7b7)] border-[var(--app-dark-border,#184850)]'
            }`}
            title={currentLang === 'bn' ? '১ কমান (-১)' : 'Decrease (-1)'}
          >
            -1
          </button>

          {/* Reset Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReset(zikr);
            }}
            className={`p-1.5 rounded-xl transition active:scale-95 cursor-pointer border ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-slate-600 hover:text-[var(--app-primary,#006A4E)] border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-canvas,#03171b)] hover:bg-[var(--app-dark-surface-soft,#0c3138)] text-slate-300 hover:text-white border-[var(--app-dark-border,#184850)]'
            }`}
            title={currentLang === 'bn' ? 'রিসেট (০)' : 'Reset (0)'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          {/* Reorder Up */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMoveUp(index);
            }}
            disabled={index === 0}
            className={`p-1.5 rounded-xl transition active:scale-95 disabled:opacity-30 cursor-pointer border ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-[var(--app-ink,#0d2e24)] border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-canvas,#03171b)] text-slate-300 border-[var(--app-dark-border,#184850)]'
            }`}
            title={currentLang === 'bn' ? 'উপরে নিন' : 'Move Up'}
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

          {/* Reorder Down */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMoveDown(index);
            }}
            disabled={index === totalCards - 1}
            className={`p-1.5 rounded-xl transition active:scale-95 disabled:opacity-30 cursor-pointer border ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-[var(--app-ink,#0d2e24)] border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-canvas,#03171b)] text-slate-300 border-[var(--app-dark-border,#184850)]'
            }`}
            title={currentLang === 'bn' ? 'নিচে নিন' : 'Move Down'}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          {/* Edit */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(zikr);
            }}
            className={`p-1.5 rounded-xl transition active:scale-95 cursor-pointer border ${
              isDay
                ? 'bg-[var(--app-surface-soft,#e9f6ef)] hover:bg-[var(--app-surface-tray,#dff2e8)] text-[var(--app-ink,#0d2e24)] hover:text-[var(--app-primary,#006A4E)] border-[var(--app-border,#cbe6d8)]'
                : 'bg-[var(--app-dark-canvas,#03171b)] hover:bg-[var(--app-dark-surface-soft,#0c3138)] text-slate-300 hover:text-white border-[var(--app-dark-border,#184850)]'
            }`}
            title={currentLang === 'bn' ? 'সম্পাদনা' : 'Edit'}
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(zikr);
            }}
            className={`p-1.5 rounded-xl transition active:scale-95 cursor-pointer border ${
              isDay
                ? 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200'
                : 'bg-red-950/30 hover:bg-red-900/50 text-red-300 border-red-900/40'
            }`}
            title={currentLang === 'bn' ? 'মুছুন' : 'Delete'}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});
