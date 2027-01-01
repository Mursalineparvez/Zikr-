import React, { useMemo } from 'react';
import {
  CoreTajweedRuleKey,
  getTajweedSegmentsForAyah,
  TajweedTextSegment,
} from '../utils/tajweedColorHelper';
import { ZikrLanguage } from '../types';

interface TajweedArabicTextProps {
  text?: string;
  segments?: TajweedTextSegment[];
  isDay?: boolean;
  selectedLanguage?: ZikrLanguage;
  className?: string;
  activeRule?: CoreTajweedRuleKey | null;
}

/**
 * Renders Arabic Quran text with exact letter-level colors for all 13 Tajweed rules.
 * Any letter not matching an active rule renders in pure black (day) or crisp white (night).
 * When `activeRule` is provided, only that specific rule is colored and all other letters stay black/white.
 * Uses plain inline <span> runs with NO padding, margin, border, or inline-block so
 * Arabic cursive ligatures and vowel diacritics remain perfectly joined.
 */
export const TajweedArabicText: React.FC<TajweedArabicTextProps> = ({
  text = '',
  segments: precomputedSegments,
  isDay = false,
  selectedLanguage = 'bn',
  className = '',
  activeRule = null,
}) => {
  const isBn = selectedLanguage === 'bn';
  const baseColor = isDay ? '#000000' : '#f8fafc';

  const segments = useMemo(() => {
    if (precomputedSegments) return precomputedSegments;
    return getTajweedSegmentsForAyah(text, isDay);
  }, [precomputedSegments, text, isDay]);

  return (
    <span className={className} style={{ color: baseColor }}>
      {segments.map((seg, idx) => {
        const shouldColor =
          seg.rule !== 'default' &&
          Boolean(seg.hexColor) &&
          (activeRule === null || seg.rule === activeRule);

        if (!shouldColor) {
          return <React.Fragment key={idx}>{seg.text}</React.Fragment>;
        }
        return (
          <span
            key={idx}
            style={{ color: seg.hexColor }}
            title={isBn ? seg.labelBn : seg.labelEn}
          >
            {seg.text}
          </span>
        );
      })}
    </span>
  );
};
