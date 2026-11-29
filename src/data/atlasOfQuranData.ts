import { AtlasCategory, AtlasEntry } from './atlasTypes';
import { ATLAS_PROPHETS_ENTRIES } from './atlasProphetsData';
import { ATLAS_NATIONS_PLACES_ENTRIES } from './atlasNationsPlacesData';
import { ATLAS_BATTLES_APPENDIX_ENTRIES } from './atlasBattlesAppendixData';
import { TopicAyah } from './quranTopicsData';

export * from './atlasTypes';

export const ATLAS_OF_QURAN_ENTRIES: AtlasEntry[] = [
  ...ATLAS_PROPHETS_ENTRIES,
  ...ATLAS_NATIONS_PLACES_ENTRIES,
  ...ATLAS_BATTLES_APPENDIX_ENTRIES,
].sort((a, b) => a.order - b.order);

export const ATLAS_TOTAL_COUNT = ATLAS_OF_QURAN_ENTRIES.length;

export function getAtlasEntriesByCategory(category: AtlasCategory | 'all'): AtlasEntry[] {
  if (category === 'all') return ATLAS_OF_QURAN_ENTRIES;
  return ATLAS_OF_QURAN_ENTRIES.filter((entry) => entry.category === category);
}

/**
 * Matches relevant Atlas of the Qur'an entries for the currently active Topic-wise Verses card
 * using topic keywords + overlapping Surah numbers & verse citations.
 */
export function findAtlasEntriesForTopic(
  topicNameBn: string,
  topicNameEn: string | undefined,
  topicAyahs: TopicAyah[]
): AtlasEntry[] {
  const haystack = `${topicNameBn} ${topicNameEn || ''}`.toLowerCase();
  const topicSurahs = new Set(topicAyahs.map((a) => a.surahNumber));
  const topicSurahAyahKeys = new Set(topicAyahs.map((a) => `${a.surahNumber}:${a.ayahNumber}`));

  const scored: Array<{ entry: AtlasEntry; score: number }> = [];

  for (const entry of ATLAS_OF_QURAN_ENTRIES) {
    let score = 0;

    // 1. Direct keyword matches in topic title
    for (const kw of entry.topicKeywords) {
      const k = kw.toLowerCase();
      if (haystack.includes(k)) {
        score += 35;
      }
    }

    // 2. Title overlap
    const enTitleCore = entry.titleEn.toLowerCase();
    if (topicNameEn && enTitleCore.includes(topicNameEn.toLowerCase().replace(/^prophet\s+/i, '').replace(/\s*\(as\)/i, '').trim())) {
      score += 45;
    }

    // 3. Exact Surah:Ayah intersection in verseOccurrences
    for (const occ of entry.verseOccurrences) {
      if (topicSurahs.has(occ.surah)) {
        score += 3;
      }
      // Check explicit ayah string hits
      for (const aKey of topicSurahAyahKeys) {
        const [sStr, ayStr] = aKey.split(':');
        if (Number(sStr) === occ.surah && new RegExp(`\\b${ayStr}\\b`).test(occ.ayahs)) {
          score += 20;
        }
      }
    }

    if (score >= 20) {
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.entry.order - b.entry.order);

  // If topic has general historical themes (e.g. Creed / Islam / Guidance), include Makkan/Hijrah anchor if none matched
  if (scored.length === 0) {
    const surahOverlap: Array<{ entry: AtlasEntry; hits: number }> = [];
    for (const entry of ATLAS_OF_QURAN_ENTRIES) {
      let hits = 0;
      for (const s of entry.linkedSurahs) {
        if (topicSurahs.has(s)) hits += 1;
      }
      if (hits > 0 && entry.category !== 'references') {
        surahOverlap.push({ entry, hits });
      }
    }
    surahOverlap.sort((a, b) => b.hits - a.hits);
    if (surahOverlap.length > 0) {
      return surahOverlap.slice(0, 4).map((x) => x.entry);
    }
    // Always surface Makkah & Hijrah + Appendix Index as baseline geographic anchors
    return ATLAS_OF_QURAN_ENTRIES.filter((e) =>
      ['makkah_mother_towns', 'hijrah', 'fig_olive_sinai_makkah', 'appendix_verse_index'].includes(e.id)
    );
  }

  return scored.slice(0, 6).map((x) => x.entry);
}

export function searchAtlasEntries(query: string, category: AtlasCategory | 'all' = 'all'): AtlasEntry[] {
  const base = getAtlasEntriesByCategory(category);
  const q = query.trim().toLowerCase();
  if (!q) return base;

  return base.filter((entry) => {
    if (
      entry.titleEn.toLowerCase().includes(q) ||
      entry.titleBn.toLowerCase().includes(q) ||
      entry.titleAr.toLowerCase().includes(q) ||
      entry.subtitleEn.toLowerCase().includes(q) ||
      entry.subtitleBn.toLowerCase().includes(q) ||
      entry.summaryEn.toLowerCase().includes(q) ||
      entry.summaryBn.toLowerCase().includes(q) ||
      entry.pdfPages.toLowerCase().includes(q)
    ) {
      return true;
    }
    if (
      entry.locations.some(
        (l) =>
          l.nameEn.toLowerCase().includes(q) ||
          l.nameBn.toLowerCase().includes(q) ||
          (l.nameAr && l.nameAr.includes(q))
      )
    ) {
      return true;
    }
    if (
      entry.verseOccurrences.some(
        (v) =>
          `${v.surah}:${v.ayahs}`.toLowerCase().includes(q) ||
          v.surahNameEn.toLowerCase().includes(q) ||
          v.surahNameBn.toLowerCase().includes(q) ||
          v.ayahs.toLowerCase().includes(q)
      )
    ) {
      return true;
    }
    if (
      entry.tables?.some((t) =>
        t.rows.some((r) => r.cellsEn.some((c) => c.toLowerCase().includes(q)) || r.cellsBn.some((c) => c.toLowerCase().includes(q)))
      )
    ) {
      return true;
    }
    return entry.topicKeywords.some((k) => k.toLowerCase().includes(q));
  });
}
