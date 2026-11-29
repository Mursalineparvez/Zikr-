import { ZikrLanguage } from '../types';

export type AtlasCategory =
  | 'ancient_geography'
  | 'prophets'
  | 'nations_landmarks'
  | 'madinah_expeditions'
  | 'riddah'
  | 'appendix'
  | 'references';

export type AtlasRegionFocus =
  | 'all'
  | 'middle_east'
  | 'mesopotamia'
  | 'levant'
  | 'egypt_sinai'
  | 'hijaz'
  | 'makkah'
  | 'madinah'
  | 'yemen'
  | 'eurasia';

export type AtlasDiagramType =
  | 'tigris_euphrates'
  | 'badr_tactical'
  | 'uhud_tactical'
  | 'khandaq_trench'
  | 'khaibar_forts'
  | 'makkah_conquest'
  | 'makkah_landmarks'
  | 'idols_14'
  | 'hajj_4_routes'
  | 'solstice_east_west'
  | 'riddah_11'
  | 'hijrah_dual';

export interface AtlasCoordinate {
  id: string;
  nameEn: string;
  nameBn: string;
  nameAr?: string;
  lat: number;
  lng: number;
  /** X coordinate on the 0..1000 illustrated historical SVG map */
  svgX: number;
  /** Y coordinate on the 0..600 illustrated historical SVG map */
  svgY: number;
  kind: 'prophet_site' | 'holy_city' | 'battle' | 'ancient_nation' | 'idol' | 'landmark' | 'port' | 'fortress';
  numberBadge?: string;
  noteEn?: string;
  noteBn?: string;
}

export interface AtlasRoute {
  id: string;
  labelEn: string;
  labelBn: string;
  color: string;
  dashed?: boolean;
  /** [lat, lng] polyline for Leaflet map */
  geoPoints: Array<[number, number]>;
  /** [svgX, svgY] polyline on the 1000x600 SVG map */
  svgPoints: Array<[number, number]>;
}

export interface AtlasVerseOccurrence {
  surah: number;
  surahNameEn: string;
  surahNameBn: string;
  ayahs: string;
  count?: number;
  noteEn?: string;
  noteBn?: string;
}

export interface AtlasDataTable {
  id: string;
  titleEn: string;
  titleBn: string;
  headersEn: string[];
  headersBn: string[];
  rows: Array<{
    cellsEn: string[];
    cellsBn: string[];
    surahJump?: { surah: number; ayah: number };
  }>;
}

export interface AtlasEntry {
  id: string;
  order: number;
  category: AtlasCategory;
  pdfPages: string;
  eraEn: string;
  eraBn: string;
  mentionCount?: number;
  mentionLabelEn?: string;
  mentionLabelBn?: string;
  titleEn: string;
  titleBn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleBn: string;
  summaryEn: string;
  summaryBn: string;
  summaryAr?: string;
  historicalNotesEn: string[];
  historicalNotesBn: string[];
  archaeologicalNotesEn?: string[];
  archaeologicalNotesBn?: string[];
  regionFocus: AtlasRegionFocus;
  diagramType?: AtlasDiagramType;
  locations: AtlasCoordinate[];
  routes?: AtlasRoute[];
  verseOccurrences: AtlasVerseOccurrence[];
  linkedSurahs: number[];
  topicKeywords: string[];
  tables?: AtlasDataTable[];
}

export interface AtlasLocalizedText {
  title: string;
  subtitle: string;
  era: string;
  summary: string;
  historicalNotes: string[];
  archaeologicalNotes: string[];
  mentionLabel?: string;
}

export interface AtlasUIProps {
  lang: ZikrLanguage;
}
