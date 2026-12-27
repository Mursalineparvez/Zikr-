import React, { useMemo } from 'react';
import {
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
}

/**
 * Renders Arabic Quran text with exact letter-level colors for all 13 Tajweed rules.
 * Uses plain inline <span> runs with NO padding, margin, border, or inline-block so
 * Arabic cursive ligatures and vowel diacritics remain perfectly joined.
 */
export const TajweedArabicText: React.FC<TajweedArabicTextProps> = ({
  text = '',
  segments: precomputedSegments,
  isDay = false,
  selectedLanguage = 'bn',
  className = '',
}) => {
  const isBn = selectedLanguage === 'bn';

  const segments = useMemo(() => {
    if (precomputedSegments) return precomputedSegments;
    return getTajweedSegmentsForAyah(text, isDay);
  }, [precomputedSegments, text, isDay]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.rule === 'default' || !seg.hexColor) {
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
