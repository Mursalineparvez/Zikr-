import {
  PROPHET_EXTENDED_HISTORY_PART1,
  type ProphetExtendedHistory,
  type ProphetHistoryChapter,
} from './prophetExtendedHistoryPart1';
import { PROPHET_EXTENDED_HISTORY_PART2 } from './prophetExtendedHistoryPart2';

export type { ProphetExtendedHistory, ProphetHistoryChapter };

export const PROPHET_EXTENDED_HISTORY: Record<string, ProphetExtendedHistory> = {
  ...PROPHET_EXTENDED_HISTORY_PART1,
  ...PROPHET_EXTENDED_HISTORY_PART2,
};

const ID_ALIASES: Record<string, string> = {
  sulaiman: 'sulayman',
  ayub: 'ayyub',
  shuaib: 'shuayb',
  zakariya: 'zakariyya',
  alyasa: 'al_yasa',
  dhulkifl: 'dhul_kifl',
};

export function getProphetExtendedHistory(
  prophetId: string
): ProphetExtendedHistory | undefined {
  const normalized = ID_ALIASES[prophetId] || prophetId;
  return PROPHET_EXTENDED_HISTORY[normalized];
}
