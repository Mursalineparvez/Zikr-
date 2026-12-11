import { SahabaKaramatItem } from './sahabaKaramatData';
import { SAHABA_KARAMAT_PART1 } from './sahabaKaramatPart1';
import { SAHABA_KARAMAT_PART2 } from './sahabaKaramatPart2';
import { SAHABA_KARAMAT_PART3 } from './sahabaKaramatPart3';
import { SAHABA_KARAMAT_PART4 } from './sahabaKaramatPart4';

export {
  KARAMAT_INTRO,
  KARAMAT_CATEGORIES,
  type KaramatCategoryKey,
  type KaramatCategoryMeta,
  type SahabaKaramatItem,
} from './sahabaKaramatData';

export const SAHABA_KARAMAT_ALL: SahabaKaramatItem[] = [
  ...SAHABA_KARAMAT_PART1,
  ...SAHABA_KARAMAT_PART2,
  ...SAHABA_KARAMAT_PART3,
  ...SAHABA_KARAMAT_PART4,
];
