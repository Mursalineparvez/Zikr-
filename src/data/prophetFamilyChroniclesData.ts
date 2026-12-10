import type { ProphetFamilyChronicle } from './prophetFamilyChronicleTypes';
import { PROPHET_FAMILY_CHRONICLES_PART1 } from './prophetFamilyChroniclesPart1';
import { PROPHET_FAMILY_CHRONICLES_PART2 } from './prophetFamilyChroniclesPart2';

export type {
  ProphetFamilyPersonNode,
  ProphetSpouseBranch,
  ProphetFamilyChronicle,
} from './prophetFamilyChronicleTypes';

export const PROPHET_FAMILY_CHRONICLES: Record<string, ProphetFamilyChronicle> = {
  ...PROPHET_FAMILY_CHRONICLES_PART1,
  ...PROPHET_FAMILY_CHRONICLES_PART2,
};

const ID_ALIASES: Record<string, string> = {
  sulaiman: 'sulayman',
  ayub: 'ayyub',
  shuaib: 'shuayb',
  zakariya: 'zakariyya',
  alyasa: 'al_yasa',
  al_yasa: 'al_yasa',
  dhulkifl: 'dhul_kifl',
  dhul_kifl: 'dhul_kifl',
};

export function getProphetFamilyChronicle(prophetId: string): ProphetFamilyChronicle | undefined {
  const normalized = ID_ALIASES[prophetId] || prophetId;
  return PROPHET_FAMILY_CHRONICLES[normalized];
}
