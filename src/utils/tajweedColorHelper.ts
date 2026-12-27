export type TajweedRuleType =
  | 'ghunnah'
  | 'ikhfa'
  | 'ikhfa_shafawi'
  | 'iqlab'
  | 'idgham_ghunnah'
  | 'idgham_no_ghunnah'
  | 'idgham_shafawi'
  | 'qalqalah'
  | 'madd_tabii'
  | 'madd_jaiz'
  | 'madd_wajib'
  | 'madd_lazim'
  | 'silent'
  // Legacy aliases retained for backwards compatibility
  | 'ghunna'
  | 'idgham'
  | 'izhar'
  | 'madd'
  | 'default';

export type CoreTajweedRuleKey =
  | 'ghunnah'
  | 'ikhfa'
  | 'ikhfa_shafawi'
  | 'iqlab'
  | 'idgham_ghunnah'
  | 'idgham_no_ghunnah'
  | 'idgham_shafawi'
  | 'qalqalah'
  | 'madd_tabii'
  | 'madd_jaiz'
  | 'madd_wajib'
  | 'madd_lazim'
  | 'silent';

export interface TajweedColorStyle {
  rule: TajweedRuleType;
  labelBn: string;
  labelEn: string;
  labelAr?: string;
  durationBn?: string;
  durationEn?: string;
  descriptionBn?: string;
  descriptionEn?: string;
  sampleAr?: string;
  icon: string;
  // Day theme Tailwind helpers
  dayText: string;
  dayBg: string;
  dayBorder: string;
  // Night theme Tailwind helpers
  nightText: string;
  nightBg: string;
  nightBorder: string;
  // Exact hex colors matching the 13-rule Tajweed chart
  hexColor: string;
  nightHexColor: string;
}

export interface TajweedTextSegment {
  text: string;
  rule: CoreTajweedRuleKey | 'default';
  hexColor: string;
  labelBn: string;
  labelEn: string;
}

export interface TajweedBadge {
  symbol: string; // '১' | '৩' | '৪' | 'গু' | 'ম' | 'ক্ব'
  labelBn: string;
  labelEn: string;
  type: 'stretch' | 'ghunna' | 'heavy' | 'qalqalah';
  colorClass: string;
  bgClass: string;
  borderClass: string;
}

export interface TajweedSignLegendItem {
  symbol: string;
  labelBn: string;
  labelEn: string;
  descriptionBn: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
}

/**
 * Exact 13-rule Tajweed color system matching the reference chart:
 * "তাজবীদের সব নিয়ম একসাথে — ১৩টি নিয়ম, প্রতিটি নিজের রঙে, এক নজরে"
 */
export const TAJWEED_13_RULES: TajweedColorStyle[] = [
  {
    rule: 'ghunnah',
    labelBn: 'গুন্নাহ',
    labelEn: 'Ghunnah',
    labelAr: 'غُنَّة',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'নূন বা মীমে তাশদীদ থাকলে নাকে আওয়াজ রেখে দুই হরকত।',
    descriptionEn: 'Hold nasal sound for 2 counts on Noon or Meem with Shaddah.',
    sampleAr: 'نّ مّ',
    icon: '●',
    dayText: 'text-[#D45500]',
    dayBg: 'bg-orange-50',
    dayBorder: 'border-orange-300',
    nightText: 'text-[#FB923C]',
    nightBg: 'bg-orange-950/45',
    nightBorder: 'border-orange-700/60',
    hexColor: '#EA6A0A',
    nightHexColor: '#FFA14A',
  },
  {
    rule: 'ikhfa',
    labelBn: 'ইখফা',
    labelEn: 'Ikhfa',
    labelAr: 'إِخْفَاء',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'নূন সাকিন বা তানবীনের পরে ১৫টি হরফ এলে নূন অর্ধেক লুকিয়ে, গুন্নাহসহ।',
    descriptionEn: 'Partially conceal Noon Sakin or Tanween before 15 letters with Ghunnah.',
    sampleAr: 'نْ',
    icon: '●',
    dayText: 'text-[#8619B8]',
    dayBg: 'bg-purple-50',
    dayBorder: 'border-purple-300',
    nightText: 'text-[#C88CFF]',
    nightBg: 'bg-purple-950/45',
    nightBorder: 'border-purple-700/60',
    hexColor: '#9C27B0',
    nightHexColor: '#CE8CFF',
  },
  {
    rule: 'ikhfa_shafawi',
    labelBn: 'ইখফা শাফাবি',
    labelEn: 'Ikhfa Shafawi',
    labelAr: 'إِخْفَاء شَفَوِي',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'মীম সাকিনের পরে ب এলে ঠোঁট আলতো মিলিয়ে, গুন্নাহসহ।',
    descriptionEn: 'Conceal Meem Sakin before Ba with soft lip closure and Ghunnah.',
    sampleAr: 'مْ ب',
    icon: '●',
    dayText: 'text-[#C2185B]',
    dayBg: 'bg-pink-50',
    dayBorder: 'border-pink-300',
    nightText: 'text-[#FF6EB4]',
    nightBg: 'bg-pink-950/45',
    nightBorder: 'border-pink-700/60',
    hexColor: '#E11D6B',
    nightHexColor: '#FF6EB4',
  },
  {
    rule: 'iqlab',
    labelBn: 'ইকলাব',
    labelEn: 'Iqlab',
    labelAr: 'إِقْلَاب',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'নূন সাকিন বা তানবীনের পরে ب এলে নূনকে মীম বানিয়ে গুন্নাহসহ।',
    descriptionEn: 'Convert Noon Sakin or Tanween into Meem before Ba with Ghunnah.',
    sampleAr: 'نْۢ',
    icon: '●',
    dayText: 'text-[#0284C7]',
    dayBg: 'bg-sky-50',
    dayBorder: 'border-sky-300',
    nightText: 'text-[#38BDF8]',
    nightBg: 'bg-sky-950/45',
    nightBorder: 'border-sky-700/60',
    hexColor: '#06A2E3',
    nightHexColor: '#38CBFF',
  },
  {
    rule: 'idgham_ghunnah',
    labelBn: 'ইদগাম (গুন্নাহসহ)',
    labelEn: 'Idgham w/ Ghunnah',
    labelAr: 'إِدْغَام بِغُنَّة',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'নূন সাকিন বা তানবীনের পরে ي ن م و এলে নূন মিশে যায়, গুন্নাহ থাকে।',
    descriptionEn: 'Merge Noon Sakin or Tanween into ي ن م و with nasalization.',
    sampleAr: 'ي ن م و',
    icon: '●',
    dayText: 'text-[#0D7D6A]',
    dayBg: 'bg-teal-50',
    dayBorder: 'border-teal-300',
    nightText: 'text-[#2DD4BF]',
    nightBg: 'bg-teal-950/45',
    nightBorder: 'border-teal-700/60',
    hexColor: '#0D9A82',
    nightHexColor: '#2EE6CF',
  },
  {
    rule: 'idgham_no_ghunnah',
    labelBn: 'ইদগাম (গুন্নাহ ছাড়া)',
    labelEn: 'Idgham w/o Ghunnah',
    labelAr: 'إِدْغَام بِلَا غُنَّة',
    durationBn: 'গুন্নাহ নেই',
    durationEn: 'No Ghunnah',
    descriptionBn: 'নূন সাকিন বা তানবীনের পরে ل বা ر এলে নূন পুরো মিশে যায়, গুন্নাহ নেই।',
    descriptionEn: 'Merge Noon Sakin or Tanween completely into ل or ر without Ghunnah.',
    sampleAr: 'ل ر',
    icon: '●',
    dayText: 'text-[#1E8A3B]',
    dayBg: 'bg-green-50',
    dayBorder: 'border-green-300',
    nightText: 'text-[#4ADE80]',
    nightBg: 'bg-green-950/45',
    nightBorder: 'border-green-700/60',
    hexColor: '#249E44',
    nightHexColor: '#4ADE80',
  },
  {
    rule: 'idgham_shafawi',
    labelBn: 'ইদগাম শাফাবি',
    labelEn: 'Idgham Shafawi',
    labelAr: 'إِدْغَام شَفَوِي',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'মীম সাকিনের পরে আরেকটি মীম এলে দুই মীম মিলে যায়, গুন্নাহসহ।',
    descriptionEn: 'Merge Meem Sakin into following Meem with Ghunnah.',
    sampleAr: 'مْ م',
    icon: '●',
    dayText: 'text-[#5C8A00]',
    dayBg: 'bg-lime-50',
    dayBorder: 'border-lime-300',
    nightText: 'text-[#A3E635]',
    nightBg: 'bg-lime-950/45',
    nightBorder: 'border-lime-700/60',
    hexColor: '#76AB0A',
    nightHexColor: '#B2F041',
  },
  {
    rule: 'qalqalah',
    labelBn: 'কলকলা',
    labelEn: 'Qalqalah',
    labelAr: 'قَلْقَلَة',
    durationBn: 'ধাক্কা',
    durationEn: 'Echo',
    descriptionBn: 'ق ط ب ج د সাকিন হলে আওয়াজে হালকা ধাক্কা বা প্রতিধ্বনি।',
    descriptionEn: 'Light bouncing echo when ق ط ب ج د carries Sukun or at pause.',
    sampleAr: 'قُطُبُ جَدٍّ',
    icon: '●',
    dayText: 'text-[#C62828]',
    dayBg: 'bg-red-50',
    dayBorder: 'border-red-300',
    nightText: 'text-[#FF6B6B]',
    nightBg: 'bg-red-950/45',
    nightBorder: 'border-red-700/60',
    hexColor: '#DC2626',
    nightHexColor: '#FF6B6B',
  },
  {
    rule: 'madd_tabii',
    labelBn: 'মাদ্দ তবায়ী',
    labelEn: 'Madd Tabi‘i',
    labelAr: 'مَدّ طَبِيعِي',
    durationBn: '২ হরকত',
    durationEn: '2 counts',
    descriptionBn: 'মাদ্দের হরফ বা খাড়া যবর, খাড়া যের, উল্টা পেশে দুই হরকত টান।',
    descriptionEn: 'Natural elongation for 2 counts.',
    sampleAr: 'ا و ي ٰ',
    icon: '●',
    dayText: 'text-[#2E6EC2]',
    dayBg: 'bg-blue-50',
    dayBorder: 'border-blue-300',
    nightText: 'text-[#60A5FA]',
    nightBg: 'bg-blue-950/45',
    nightBorder: 'border-blue-700/60',
    hexColor: '#3B82D6',
    nightHexColor: '#60AFFF',
  },
  {
    rule: 'madd_jaiz',
    labelBn: 'মাদ্দ জায়েয',
    labelEn: 'Madd Ja‘iz',
    labelAr: 'مَدّ جَائِز',
    durationBn: '২, ৪ বা ৬',
    durationEn: '2–4–6',
    descriptionBn: 'মাদ্দের পরে পরের শব্দে হামযা, বা থামার কারণে সুকুন এলে।',
    descriptionEn: 'Permissible elongation before Hamzah in next word or temporary stop.',
    sampleAr: 'مَآ أ',
    icon: '●',
    dayText: 'text-[#4F46E5]',
    dayBg: 'bg-indigo-50',
    dayBorder: 'border-indigo-300',
    nightText: 'text-[#A5B4FC]',
    nightBg: 'bg-indigo-950/45',
    nightBorder: 'border-indigo-700/60',
    hexColor: '#564BE0',
    nightHexColor: '#98A4FF',
  },
  {
    rule: 'madd_wajib',
    labelBn: 'মাদ্দ ওয়াজিব',
    labelEn: 'Madd Wajib',
    labelAr: 'مَدّ وَاجِب',
    durationBn: '৪ বা ৫ হরকত',
    durationEn: '4–5 counts',
    descriptionBn: 'মাদ্দের হরফের পরে একই শব্দে হামযা এলে ৪ বা ৫ হরকত।',
    descriptionEn: 'Obligatory elongation when Hamzah follows Madd in the same word.',
    sampleAr: 'آءَ',
    icon: '●',
    dayText: 'text-[#1D4ED8]',
    dayBg: 'bg-blue-50',
    dayBorder: 'border-blue-400',
    nightText: 'text-[#5B9BFF]',
    nightBg: 'bg-blue-950/50',
    nightBorder: 'border-blue-600/70',
    hexColor: '#1E56C8',
    nightHexColor: '#5CA4FF',
  },
  {
    rule: 'madd_lazim',
    labelBn: 'মাদ্দ লাযিম',
    labelEn: 'Madd Lazim',
    labelAr: 'مَدّ لَازِم',
    durationBn: '৬ হরকত',
    durationEn: '6 counts',
    descriptionBn: 'মাদ্দের পরে স্থায়ী সুকুন বা তাশদীদ এলে সবসময় ৬ হরকত।',
    descriptionEn: 'Compulsory 6-count elongation before permanent Sukun or Shaddah.',
    sampleAr: 'آلّ',
    icon: '●',
    dayText: 'text-[#102A63]',
    dayBg: 'bg-slate-100',
    dayBorder: 'border-blue-900/40',
    nightText: 'text-[#89A8FF]',
    nightBg: 'bg-indigo-950/60',
    nightBorder: 'border-indigo-500/60',
    hexColor: '#122E6E',
    nightHexColor: '#8CA8FF',
  },
  {
    rule: 'silent',
    labelBn: 'যা পড়া হয় না',
    labelEn: 'Silent Letters',
    labelAr: 'لَا تُنْطَق',
    durationBn: 'উচ্চারণ নেই',
    durationEn: 'Silent',
    descriptionBn: 'হামযাতুল ওয়াসল, লাম শামসিয়া আর লেখা থাকলেও না পড়া অক্ষর।',
    descriptionEn: 'Hamzatul Wasl, Lam Shamsiyyah, and silent orthographic letters.',
    sampleAr: 'ٱل',
    icon: '●',
    dayText: 'text-[#8E877E]',
    dayBg: 'bg-stone-100',
    dayBorder: 'border-stone-300',
    nightText: 'text-[#64748B]',
    nightBg: 'bg-slate-900/70',
    nightBorder: 'border-slate-700/70',
    hexColor: '#ABA399',
    nightHexColor: '#6E7B8B',
  },
];

const RULE_MAP = new Map<CoreTajweedRuleKey, TajweedColorStyle>(
  TAJWEED_13_RULES.map((item) => [item.rule as CoreTajweedRuleKey, item])
);

export const TAJWEED_LEGEND_ITEMS: TajweedColorStyle[] = TAJWEED_13_RULES;

export const TAJWEED_SIGN_LEGEND_ITEMS: TajweedSignLegendItem[] = [
  {
    symbol: '২',
    labelBn: 'মাদ্দ তবায়ী (২ হরকত)',
    labelEn: '2 Count Madd',
    descriptionBn: 'স্বাভাবিক মাদ্দের হরফ, খাড়া যবর/যের ও উল্টা পেশ ২ হরকত টানুন',
    colorClass: 'text-[#3F6DA3] dark:text-[#60A5FA]',
    bgClass: 'bg-blue-50 dark:bg-blue-950/60',
    borderClass: 'border-blue-300 dark:border-blue-800',
  },
  {
    symbol: '৪',
    labelBn: 'ওয়াজিব / জায়েয (৪-৫)',
    labelEn: '4–5 Count Madd',
    descriptionBn: 'একই শব্দে হামযা এলে ওয়াজিব (৪-৫), পরের শব্দে এলে জায়েয',
    colorClass: 'text-[#1F4F99] dark:text-[#5B9BFF]',
    bgClass: 'bg-indigo-50 dark:bg-indigo-950/60',
    borderClass: 'border-indigo-300 dark:border-indigo-800',
  },
  {
    symbol: '৬',
    labelBn: 'মাদ্দ লাযিম (৬ হরকত)',
    labelEn: '6 Count Madd',
    descriptionBn: 'মাদ্দের পরে স্থায়ী সুকুন বা তাশদীদ এলে সবসময় ৬ হরকত টানুন',
    colorClass: 'text-[#14326E] dark:text-[#7C9CF0]',
    bgClass: 'bg-slate-100 dark:bg-indigo-950/80',
    borderClass: 'border-blue-900/35 dark:border-indigo-600/70',
  },
  {
    symbol: 'গু',
    labelBn: 'গুন্নাহ (২ হরকত)',
    labelEn: 'Ghunnah',
    descriptionBn: 'নূন বা মীমে তাশদীদ থাকলে নাকে আওয়াজ রেখে ২ হরকত',
    colorClass: 'text-[#C86414] dark:text-[#FB923C]',
    bgClass: 'bg-orange-50 dark:bg-orange-950/60',
    borderClass: 'border-orange-300 dark:border-orange-800',
  },
  {
    symbol: 'ম',
    labelBn: 'মোটা পাঠ (তাফখীম)',
    labelEn: 'Heavy Sound',
    descriptionBn: 'মুখ ভর্তি করে ভারী ও মোটা আওয়াজে পড়া (খ, ছ, দ্ব, ত্ব, যো, গ, ক্ব)',
    colorClass: 'text-[#0F7E69] dark:text-[#2DD4BF]',
    bgClass: 'bg-teal-50 dark:bg-teal-950/60',
    borderClass: 'border-teal-300 dark:border-teal-800',
  },
  {
    symbol: 'ক্ব',
    labelBn: 'কলকলা (ধাক্কা)',
    labelEn: 'Qalqalah',
    descriptionBn: 'ق ط ب ج د সাকিন হলে আওয়াজে হালকা ধাক্কা বা প্রতিধ্বনি',
    colorClass: 'text-[#C62828] dark:text-[#F87171]',
    bgClass: 'bg-red-50 dark:bg-red-950/60',
    borderClass: 'border-red-300 dark:border-red-800',
  },
];

// =========================================================================
// UNICODE CHARACTER-LEVEL ARABIC UTHMANI TAJWEED PARSER (ALL 13 RULES)
// =========================================================================

const COMBINING_RE = /[\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u08F0-\u08F2]/;
const ARABIC_LETTER_RE = /[\u0621-\u063A\u0641-\u064A\u066E-\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF]/;
const STOP_SIGN_RE = /[\u06D6-\u06DC\u06DE\u06E9]/;

const IKHFA_LETTERS = new Set([
  'ت', 'ث', 'ج', 'د', 'ذ', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ف', 'ق', 'ك',
]);
const IDGHAM_GHUNNAH_LETTERS = new Set(['ي', 'ن', 'م', 'و']);
const IDGHAM_NO_GHUNNAH_LETTERS = new Set(['ل', 'ر']);
const QALQALAH_LETTERS = new Set(['ق', 'ط', 'ب', 'ج', 'د']);
const HAMZAH_LETTERS = new Set(['ء', 'أ', 'إ', 'ؤ', 'ئ', 'ٱ']);
const TRUE_HAMZAH_LETTERS = new Set(['ء', 'أ', 'إ', 'ؤ', 'ئ']);
const MUQATTAAT_SET = new Set([
  'الم', 'المص', 'الر', 'المر', 'كهيعص', 'طه', 'طسم', 'طس', 'يس', 'ص', 'حم', 'عسق', 'ق', 'ن',
]);

interface ArabicUnit {
  base: string;
  marks: string;
  raw: string;
  wordIndex: number;
  isLetter: boolean;
  isSpace: boolean;
  isStopSign: boolean;
  isTatweel: boolean;
  startChar: number;
  endChar: number;
}

const hasSukun = (u: ArabicUnit) => /[\u0652\u06E1]/.test(u.marks);
const hasShaddah = (u: ArabicUnit) => /\u0651/.test(u.marks);
const hasFatha = (u: ArabicUnit) => /[\u064E\u064B\u08F0]/.test(u.marks);
const hasDamma = (u: ArabicUnit) => /[\u064F\u064C\u08F1]/.test(u.marks);
const hasKasra = (u: ArabicUnit) => /[\u0650\u064D\u08F2]/.test(u.marks);
const hasTanween = (u: ArabicUnit) => /[\u064B\u064C\u064D\u08F0-\u08F2]/.test(u.marks);
const hasMaddah = (u: ArabicUnit) => /[\u0653\u06E4]/.test(u.marks);
const hasDaggerAlif = (u: ArabicUnit) => /\u0670/.test(u.marks);
const hasSmallAlifBelow = (u: ArabicUnit) => /\u0656/.test(u.marks);
const hasInvertedDamma = (u: ArabicUnit) => /\u0657/.test(u.marks);
const hasSifrMustadir = (u: ArabicUnit) => /\u06DF/.test(u.marks);
const hasSifrMustatil = (u: ArabicUnit) => /\u06E0/.test(u.marks);
const hasIqlabMark = (u: ArabicUnit) => /[\u06E2\u06ED]/.test(u.marks);
const hasAnyShortVowel = (u: ArabicUnit) =>
  /[\u064B-\u0650\u0656\u0657\u0670\u08F0-\u08F2]/.test(u.marks);

/**
 * Normalizes a word's bare letters to check Izhar Mutlaq & Muqatta'at exceptions
 */
function stripMarks(word: string): string {
  return word.replace(new RegExp(COMBINING_RE.source, 'g'), '').replace(/[^\u0621-\u064A\u0671]/g, '');
}

const IZHAR_MUTLAQ_WORDS = ['دنيا', 'بنيان', 'قنوان', 'صنوان'];

function tokenizeArabicAyah(arabic: string): { units: ArabicUnit[]; plainWords: string[] } {
  const units: ArabicUnit[] = [];
  const plainWords: string[] = [];
  let wordIndex = 0;
  let currentWordRaw = '';
  let inWord = false;
  let i = 0;

  while (i < arabic.length) {
    const ch = arabic[i];
    const startChar = i;

    if (/\s/.test(ch)) {
      if (inWord) {
        plainWords.push(stripMarks(currentWordRaw));
        currentWordRaw = '';
        wordIndex += 1;
        inWord = false;
      }
      units.push({
        base: ch,
        marks: '',
        raw: ch,
        wordIndex: -1,
        isLetter: false,
        isSpace: true,
        isStopSign: false,
        isTatweel: false,
        startChar,
        endChar: i + 1,
      });
      i += 1;
      continue;
    }

    let marks = '';
    let j = i + 1;
    while (j < arabic.length && COMBINING_RE.test(arabic[j])) {
      marks += arabic[j];
      j += 1;
    }

    const raw = arabic.slice(i, j);
    const isStopSign = STOP_SIGN_RE.test(ch);
    const isTatweel = ch === '\u0640';
    const isLetter = ARABIC_LETTER_RE.test(ch);

    if (isLetter || isTatweel) {
      inWord = true;
      currentWordRaw += raw;
    }

    units.push({
      base: ch,
      marks,
      raw,
      wordIndex: isStopSign ? -1 : wordIndex,
      isLetter,
      isSpace: false,
      isStopSign,
      isTatweel,
      startChar,
      endChar: j,
    });

    i = j;
  }

  if (inWord) {
    plainWords.push(stripMarks(currentWordRaw));
  }

  return { units, plainWords };
}

function isSilentFathatanCarrier(units: ArabicUnit[], idx: number): boolean {
  const u = units[idx];
  if (u.base !== 'ا' && u.base !== 'ى') return false;
  if (hasAnyShortVowel(u) || hasMaddah(u) || hasShaddah(u) || hasSukun(u)) return false;
  for (let k = idx - 1; k >= 0; k--) {
    const p = units[k];
    if (p.isSpace || p.wordIndex !== u.wordIndex) break;
    if (p.isLetter) {
      return /\u064B|\u08F0/.test(p.marks);
    }
  }
  return false;
}

function findPrevLetterIdx(units: ArabicUnit[], idx: number): number {
  for (let k = idx - 1; k >= 0; k--) {
    if (units[k].isLetter) return k;
  }
  return -1;
}

function findNextLetterIdx(units: ArabicUnit[], idx: number, sameWordOnly = false): number {
  const curWord = units[idx].wordIndex;
  for (let k = idx + 1; k < units.length; k++) {
    const next = units[k];
    if (sameWordOnly && next.wordIndex !== curWord && !next.isSpace && next.isLetter) return -1;
    if (sameWordOnly && next.isSpace) return -1;
    if (next.isLetter) return k;
  }
  return -1;
}

function findNextPronouncedIdx(
  units: ArabicUnit[],
  idx: number,
  rules: Array<CoreTajweedRuleKey | 'default'>,
  sameWordOnly = false
): number {
  const curWord = units[idx].wordIndex;
  for (let k = idx + 1; k < units.length; k++) {
    const next = units[k];
    if (sameWordOnly && next.isSpace) return -1;
    if (sameWordOnly && next.wordIndex !== curWord && next.isLetter) return -1;
    if (!next.isLetter) continue;
    if (rules[k] === 'silent') continue;
    if (isSilentFathatanCarrier(units, k)) continue;
    if (next.base === 'ٱ' && k > 0) continue;
    if (hasSifrMustadir(next)) continue;
    return k;
  }
  return -1;
}

function getCoreRuleMeta(rule: CoreTajweedRuleKey | 'default', isDay: boolean) {
  if (rule === 'default') {
    return {
      hexColor: '',
      labelBn: '',
      labelEn: '',
    };
  }
  const meta = RULE_MAP.get(rule);
  return {
    hexColor: meta ? (isDay ? meta.hexColor : meta.nightHexColor) : '',
    labelBn: meta ? meta.labelBn : '',
    labelEn: meta ? meta.labelEn : '',
  };
}

/**
 * Computes exact rule for every unit across a full Arabic ayah string.
 * Cross-word Tajweed rules (Idgham, Ikhfa, Iqlab, Madd Ja'iz, Shafawi rules)
 * are evaluated across full ayah boundaries so every single letter is accurate.
 */
function analyzeArabicUnits(arabic: string): {
  units: ArabicUnit[];
  rules: Array<CoreTajweedRuleKey | 'default'>;
} {
  const { units, plainWords } = tokenizeArabicAyah(arabic);
  const rules: Array<CoreTajweedRuleKey | 'default'> = new Array(units.length).fill('default');

  // Detect last letter index in ayah (for Madd Arid lis-Sukun & Qalqalah Kubra at pause)
  let lastLetterIdx = -1;
  for (let i = units.length - 1; i >= 0; i--) {
    if (units[i].isLetter && !hasSifrMustadir(units[i]) && !isSilentFathatanCarrier(units, i)) {
      lastLetterIdx = i;
      break;
    }
  }

  // Pass 1: Silent / Unpronounced Letters (Rule 13 — حروف لا تنطق)
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (!u.isLetter) continue;

    // 1a. Sifr Mustadir (۟ \u06DF) — letter is always silent (e.g. أُو۟لَٰئِكَ, كَفَرُو۟ا۟)
    if (hasSifrMustadir(u)) {
      rules[i] = 'silent';
      continue;
    }

    // 1b. Sifr Mustatil (۠ \u06E0) on bare final alif (e.g. أَنَا۠ when continuing)
    if (hasSifrMustatil(u) && u.base === 'ا') {
      rules[i] = 'silent';
      continue;
    }

    // 1c. Hamzatul Wasl (ٱ) mid-ayah (always dropped in continuous reading)
    const prevIdx = findPrevLetterIdx(units, i);
    if (u.base === 'ٱ' && prevIdx !== -1) {
      rules[i] = 'silent';
      continue;
    }

    // 1d. Lam Shamsiyyah: bare ل (no vowel, no sukun, no shaddah) followed by shaddah letter
    if (
      u.base === 'ل' &&
      !hasAnyShortVowel(u) &&
      !hasSukun(u) &&
      !hasShaddah(u)
    ) {
      const nextSame = findNextLetterIdx(units, i, true);
      if (nextSame !== -1 && hasShaddah(units[nextSame])) {
        const prevUnit = prevIdx !== -1 ? units[prevIdx] : null;
        if (
          prevUnit &&
          (prevUnit.base === 'ٱ' || prevUnit.base === 'ا' || prevUnit.base === 'ل' || prevUnit.base === 'و' || prevUnit.base === 'ف' || prevUnit.base === 'ب')
        ) {
          rules[i] = 'silent';
          continue;
        }
      }
    }

    // 1e. Orthographic silent Alif after plural Waw when lacking sifr mark (e.g., fallback text قالوا)
    if (
      u.base === 'ا' &&
      !hasAnyShortVowel(u) &&
      !hasMaddah(u) &&
      !hasSukun(u) &&
      prevIdx !== -1 &&
      units[prevIdx].wordIndex === u.wordIndex &&
      units[prevIdx].base === 'و' &&
      !hasAnyShortVowel(units[prevIdx])
    ) {
      const nextSame = findNextLetterIdx(units, i, true);
      if (nextSame === -1) {
        rules[i] = 'silent';
        continue;
      }
    }
  }

  // Pass 2: Noon Sakin / Tanween / Meem Sakin Rules (Rules 2, 3, 4, 5, 6, 7)
  // Run BEFORE standalone Ghunnah so Idgham targets (نّ / مّ) get Idgham colors instead of plain Orange Ghunnah.
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (!u.isLetter || rules[i] === 'silent') continue;

    // 2A. Small high meem / low meem Iqlab mark directly on letter (e.g. سَمِيعٌۢ بَصِيرٌ or مِنۢ بَعْدِ)
    if (hasIqlabMark(u)) {
      rules[i] = 'iqlab';
      continue;
    }

    // 2B. Noon Sakin (with sukun OR bare in Uthmani) or Tanween
    const isNoonSakin =
      u.base === 'ن' &&
      !hasShaddah(u) &&
      (hasSukun(u) || !hasAnyShortVowel(u));
    const isTanween = hasTanween(u);

    if (isNoonSakin || isTanween) {
      const nextIdx = findNextPronouncedIdx(units, i, rules, false);
      if (nextIdx !== -1) {
        const nextUnit = units[nextIdx];
        const sameWord = nextUnit.wordIndex === u.wordIndex;
        const rawWordBare = plainWords[u.wordIndex] || '';
        const isIzharMutlaq =
          sameWord && IZHAR_MUTLAQ_WORDS.some((w) => rawWordBare.includes(w));

        if (!isIzharMutlaq) {
          if (nextUnit.base === 'ب') {
            // Rule 4: Iqlab
            rules[i] = 'iqlab';
            continue;
          }
          if (IDGHAM_GHUNNAH_LETTERS.has(nextUnit.base) && !sameWord) {
            // Rule 5: Idgham with Ghunnah (cross-word)
            rules[i] = 'idgham_ghunnah';
            rules[nextIdx] = 'idgham_ghunnah';
            continue;
          }
          if (IDGHAM_NO_GHUNNAH_LETTERS.has(nextUnit.base) && !sameWord) {
            // Rule 6: Idgham without Ghunnah (cross-word)
            rules[i] = 'idgham_no_ghunnah';
            rules[nextIdx] = 'idgham_no_ghunnah';
            continue;
          }
          if (IKHFA_LETTERS.has(nextUnit.base)) {
            // Rule 2: Ikhfa (15 letters)
            rules[i] = 'ikhfa';
            continue;
          }
        }
      }
    }

    // 2C. Meem Sakin (with sukun OR bare in Uthmani)
    const isMeemSakin =
      u.base === 'م' &&
      !hasShaddah(u) &&
      (hasSukun(u) || !hasAnyShortVowel(u));

    if (isMeemSakin) {
      const nextIdx = findNextPronouncedIdx(units, i, rules, false);
      if (nextIdx !== -1) {
        const nextUnit = units[nextIdx];
        if (nextUnit.base === 'ب') {
          // Rule 3: Ikhfa Shafawi
          rules[i] = 'ikhfa_shafawi';
          continue;
        }
        if (nextUnit.base === 'م' && nextUnit.wordIndex !== u.wordIndex) {
          // Rule 7: Idgham Shafawi
          rules[i] = 'idgham_shafawi';
          rules[nextIdx] = 'idgham_shafawi';
          continue;
        }
      }
    }
  }

  // Pass 3: Standalone Ghunnah (Rule 1 — Noon/Meem Mushaddad: نّ / مّ)
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (!u.isLetter || rules[i] !== 'default') continue;
    if ((u.base === 'ن' || u.base === 'م') && hasShaddah(u)) {
      rules[i] = 'ghunnah';
    }
  }

  // Pass 4: Qalqalah (Rule 8 — ق ط ب ج د with sukun or at ayah end pause)
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (!u.isLetter || rules[i] !== 'default') continue;
    if (QALQALAH_LETTERS.has(u.base)) {
      if (hasSukun(u) || i === lastLetterIdx) {
        rules[i] = 'qalqalah';
      }
    }
  }

  // Pass 5: Madd Family — Exact 4 Blue Shades (Rules 9, 10, 11, 12)
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (rules[i] !== 'default') continue;

    // 5a. Check standalone dagger alif / tatweel carrying dagger alif / subscript alif / inverted damma / small waw & yeh
    const isSmallMaddCarrier =
      hasDaggerAlif(u) ||
      hasSmallAlifBelow(u) ||
      hasInvertedDamma(u) ||
      u.base === '\u06E5' ||
      u.base === '\u06E6' ||
      u.base === '\u0670';

    // 5b. Check regular Madd letters (ا / ى / و / ي) or آ
    const prevIdx = findPrevLetterIdx(units, i);
    const prev = prevIdx !== -1 ? units[prevIdx] : null;
    const isBareOrSukun = !hasAnyShortVowel(u) && !hasShaddah(u);

    const isAlifMadd =
      (u.base === 'ا' || u.base === 'ى') &&
      isBareOrSukun &&
      prev !== null &&
      prev.wordIndex === u.wordIndex &&
      hasFatha(prev);

    const isWawMadd =
      u.base === 'و' &&
      isBareOrSukun &&
      prev !== null &&
      prev.wordIndex === u.wordIndex &&
      hasDamma(prev);

    const isYaMadd =
      (u.base === 'ي' || u.base === 'ى') &&
      isBareOrSukun &&
      prev !== null &&
      prev.wordIndex === u.wordIndex &&
      hasKasra(prev);

    const isAlifWithMaddahLetter = u.base === 'آ';
    const hasExplicitMaddah = hasMaddah(u);
    const hasEffectiveMaddah = hasExplicitMaddah || isAlifWithMaddahLetter;
    const isMuqattaatWord =
      u.wordIndex >= 0 && MUQATTAAT_SET.has(plainWords[u.wordIndex] || '');

    // Check if this unit is a Madd candidate at all
    if (!isSmallMaddCarrier && !isAlifMadd && !isWawMadd && !isYaMadd && !hasEffectiveMaddah) {
      continue;
    }

    // Determine exact Madd class (12 Lazim > 11 Wajib > 10 Ja'iz > 9 Tabi'i)
    const nextAnyIdx = findNextPronouncedIdx(units, i, rules, false);
    const nextSameIdx = findNextPronouncedIdx(units, i, rules, true);
    const nextAny = nextAnyIdx !== -1 ? units[nextAnyIdx] : null;
    const nextSame = nextSameIdx !== -1 ? units[nextSameIdx] : null;

    // Rule 12: Madd Lazim (6 counts)
    // - Muqatta'at letters with maddah sign (e.g. الٓمٓ, يسٓ, قٓ, نٓ, حمٓ)
    // - Madd letter followed in same word by Shaddah or permanent Sukun (e.g. الضَّآلِّينَ, آلْـَٔـٰنَ, دَآبَّةٍ)
    if (
      (hasEffectiveMaddah && isMuqattaatWord) ||
      (nextSame && (hasShaddah(nextSame) || hasSukun(nextSame)) && (hasEffectiveMaddah || isAlifMadd || isWawMadd || isYaMadd))
    ) {
      rules[i] = 'madd_lazim';
      continue;
    }

    // Rule 11: Madd Wajib Muttasil (4–5 counts)
    // - Madd letter followed in the SAME word by Hamzah (ء, أ, إ, ؤ, ئ)
    if (
      nextSame &&
      TRUE_HAMZAH_LETTERS.has(nextSame.base) &&
      (hasEffectiveMaddah || isSmallMaddCarrier || isAlifMadd || isWawMadd || isYaMadd)
    ) {
      rules[i] = 'madd_wajib';
      continue;
    }

    // Rule 10: Madd Ja'iz Munfasil (4–5 counts) or Madd Arid lis-Sukun (2–4–6 counts at ayah end)
    // - Madd letter with maddah (or regular word-final madd) followed by Hamzah in the NEXT word
    // - OR Madd letter directly before the final letter of an ayah (pause creates temporary sukun)
    const isFollowedByNextWordHamzah =
      nextAny &&
      nextAny.wordIndex !== u.wordIndex &&
      HAMZAH_LETTERS.has(nextAny.base) &&
      (hasEffectiveMaddah || (nextAny.base !== 'ٱ' && (isAlifMadd || isWawMadd || isYaMadd || isSmallMaddCarrier)));

    const isMaddAridAtAyahEnd =
      nextSameIdx !== -1 &&
      nextSameIdx === lastLetterIdx &&
      (isAlifMadd || isWawMadd || isYaMadd || isSmallMaddCarrier) &&
      !isSilentFathatanCarrier(units, i);

    if (
      (hasEffectiveMaddah && isFollowedByNextWordHamzah) ||
      isMaddAridAtAyahEnd
    ) {
      rules[i] = 'madd_jaiz';
      continue;
    }

    // Rule 9: Madd Tabi'i / Natural Madd (2 counts)
    // Skip silent fathatan-alif when continuing inside the ayah
    if (isSmallMaddCarrier || isAlifMadd || isWawMadd || isYaMadd || hasEffectiveMaddah) {
      if (isSilentFathatanCarrier(units, i) && i !== lastLetterIdx) {
        rules[i] = 'silent';
      } else {
        rules[i] = 'madd_tabii';
      }
    }
  }

  return { units, rules };
}

/**
 * Merges adjacent units sharing the same Tajweed rule into contiguous spans.
 * Merging preserves Arabic cursive shaping and keeps DOM node count minimal.
 */
function mergeUnitsToSegments(
  units: ArabicUnit[],
  rules: Array<CoreTajweedRuleKey | 'default'>,
  isDay: boolean
): TajweedTextSegment[] {
  const segments: TajweedTextSegment[] = [];

  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    const rule = u.isSpace || u.isStopSign ? 'default' : rules[i];
    const prev = segments[segments.length - 1];

    if (prev && prev.rule === rule) {
      prev.text += u.raw;
    } else {
      const meta = getCoreRuleMeta(rule, isDay);
      segments.push({
        text: u.raw,
        rule,
        hexColor: meta.hexColor,
        labelBn: meta.labelBn,
        labelEn: meta.labelEn,
      });
    }
  }

  return segments;
}

/**
 * Splits a full Arabic ayah into color-coded Tajweed letter segments
 * matching the 13-rule chart.
 */
export function getTajweedSegmentsForAyah(
  arabicText: string,
  isDay: boolean = false
): TajweedTextSegment[] {
  if (!arabicText) return [];
  const { units, rules } = analyzeArabicUnits(arabicText);
  return mergeUnitsToSegments(units, rules, isDay);
}

/**
 * Evaluates full-ayah Tajweed context (including cross-word rules!) and returns
 * exact letter-level Tajweed segments aligned to each word in `words`.
 */
export function getTajweedSegmentsByWord(
  words: Array<{ arabic: string }>,
  isDay: boolean = false
): TajweedTextSegment[][] {
  if (!words || words.length === 0) return [];
  const fullText = words.map((w) => w.arabic || '').join(' ');
  const { units, rules } = analyzeArabicUnits(fullText);

  const groupedUnits: Array<{ units: ArabicUnit[]; rules: Array<CoreTajweedRuleKey | 'default'> }> =
    words.map(() => ({ units: [], rules: [] }));

  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.wordIndex >= 0 && u.wordIndex < groupedUnits.length) {
      groupedUnits[u.wordIndex].units.push(u);
      groupedUnits[u.wordIndex].rules.push(rules[i]);
    }
  }

  return groupedUnits.map((bucket, idx) => {
    if (bucket.units.length === 0) {
      return [
        {
          text: words[idx]?.arabic || '',
          rule: 'default',
          hexColor: '',
          labelBn: '',
          labelEn: '',
        },
      ];
    }
    return mergeUnitsToSegments(bucket.units, bucket.rules, isDay);
  });
}

/**
 * Extracts ordered unique active Tajweed accent hex colors present in a word's segments.
 * Used to paint delicate multi-rule underline bars and subtle card borders/tints.
 */
export function getWordRuleHexColors(
  segments: TajweedTextSegment[],
  includeSilent: boolean = false
): string[] {
  const seen = new Set<string>();
  const colors: string[] = [];
  for (const seg of segments) {
    if (seg.rule === 'default' || !seg.hexColor) continue;
    if (!includeSilent && seg.rule === 'silent') continue;
    if (!seen.has(seg.rule)) {
      seen.add(seg.rule);
      colors.push(seg.hexColor);
    }
  }
  return colors;
}

/**
 * Returns the primary (highest-priority active) rule color & metadata for a word's segments.
 */
export function getWordPrimaryRule(
  segments: TajweedTextSegment[]
): { rule: CoreTajweedRuleKey; hexColor: string; labelBn: string; labelEn: string } | null {
  for (const candidate of WORD_RULE_PRIORITY) {
    if (candidate === 'silent') continue;
    const match = segments.find((s) => s.rule === candidate && s.hexColor);
    if (match) {
      return {
        rule: candidate,
        hexColor: match.hexColor,
        labelBn: match.labelBn,
        labelEn: match.labelEn,
      };
    }
  }
  return null;
}

// =========================================================================
// WORD-LEVEL RULE LOOKUP & BENGALI TRANSLITERATION HELPERS
// =========================================================================

const DEFAULT_WORD_STYLE: TajweedColorStyle = {
  rule: 'default',
  labelBn: 'সাধারণ',
  labelEn: 'Plain',
  icon: '·',
  dayText: 'text-slate-800',
  dayBg: 'bg-white',
  dayBorder: 'border-slate-200',
  nightText: 'text-slate-200',
  nightBg: 'bg-[#0f2430]',
  nightBorder: 'border-[#1d3a4b]',
  hexColor: '#0f172a',
  nightHexColor: '#f1f5f9',
};

const WORD_RULE_PRIORITY: CoreTajweedRuleKey[] = [
  'madd_lazim',
  'madd_wajib',
  'madd_jaiz',
  'iqlab',
  'idgham_ghunnah',
  'idgham_no_ghunnah',
  'idgham_shafawi',
  'ikhfa_shafawi',
  'ikhfa',
  'ghunnah',
  'qalqalah',
  'madd_tabii',
  'silent',
];

/**
 * Returns the dominant Tajweed rule style for a single Arabic word
 * using the exact 13-rule chart colors (no arbitrary rainbow fallback).
 */
export function detectTajweedRule(arabic: string, _wordIndex: number = 0): TajweedColorStyle {
  if (!arabic) return DEFAULT_WORD_STYLE;
  const { rules } = analyzeArabicUnits(arabic);
  for (const candidate of WORD_RULE_PRIORITY) {
    if (rules.includes(candidate)) {
      return RULE_MAP.get(candidate) || DEFAULT_WORD_STYLE;
    }
  }
  return DEFAULT_WORD_STYLE;
}

export interface PhoneticSyllable {
  text: string;
  badges: TajweedBadge[];
}

export interface ColoredPronunciationWord {
  text: string;
  style: TajweedColorStyle;
  wordIndex: number;
  badges: TajweedBadge[];
  syllables?: PhoneticSyllable[];
  arabic?: string;
}

/**
 * Splits a Bengali transliteration word into natural phonetic syllables
 */
export function splitBengaliWordIntoSyllables(word: string): string[] {
  if (!word) return [];

  if (word.includes('-') || word.includes('–')) {
    const parts = word.split(/([-–])/);
    const result: string[] = [];
    for (const part of parts) {
      if (part === '-' || part === '–') {
        if (result.length > 0) {
          result[result.length - 1] += part;
        } else {
          result.push(part);
        }
      } else if (part) {
        result.push(...splitBengaliWordIntoSyllables(part));
      }
    }
    return result;
  }

  const regex = /(?:[অ-ঔ]|(?:[ক-হ]্)*[ক-হ])(?:[\u09BE-\u09CC\u09D7])?(?:্[ক-হ]|ং|ঃ|ঁ)?/g;
  const matches = word.match(regex);
  if (!matches || matches.length === 0) {
    return [word];
  }

  const joined = matches.join('');
  if (joined.length < word.length) {
    const remainder = word.slice(joined.length);
    matches[matches.length - 1] += remainder;
  }

  return matches;
}

/**
 * Detects specific Tajweed signs for a specific Bengali syllable
 */
export function detectSyllableBadges(
  syllable: string,
  fullBnWord: string,
  arWord?: string,
  isAyahEnd: boolean = false,
  isLastSyllableOfWord: boolean = false
): TajweedBadge[] {
  const badges: TajweedBadge[] = [];
  if (!syllable) return badges;

  const s = syllable;
  const ar = arWord || '';

  const isMadd6 =
    /[\u0653]/.test(ar) &&
    (/[ء-ي]\u0651/.test(ar) || MUQATTAAT_SET.has(stripMarks(ar)));

  const isMadd4 =
    !isMadd6 &&
    (/[\u0653~ٓآ]/.test(ar) ||
      ar.includes('أُولَٰئِكَ') ||
      ar.includes('السَّمَاءِ') ||
      ar.includes('جَاءَ') ||
      s.includes('~') ||
      s.includes('ٓ') ||
      s.includes('আ-') ||
      s.includes('ঈ-') ||
      s.includes('ঊ-'));

  const isMadd2 =
    !isMadd6 &&
    !isMadd4 &&
    (/[াীূ]/.test(s) || /^[আঈঊ]/.test(s) || /[\u0670\u06E5\u06E6ٰ]/.test(ar));

  if (isMadd6) {
    const legend = TAJWEED_SIGN_LEGEND_ITEMS.find((i) => i.symbol === '৬');
    if (legend) {
      badges.push({
        symbol: '৬',
        labelBn: legend.labelBn,
        labelEn: legend.labelEn,
        type: 'stretch',
        colorClass: legend.colorClass,
        bgClass: legend.bgClass,
        borderClass: legend.borderClass,
      });
    }
  } else if (isMadd4) {
    const legend = TAJWEED_SIGN_LEGEND_ITEMS.find((i) => i.symbol === '৪');
    if (legend) {
      badges.push({
        symbol: '৪',
        labelBn: legend.labelBn,
        labelEn: legend.labelEn,
        type: 'stretch',
        colorClass: legend.colorClass,
        bgClass: legend.bgClass,
        borderClass: legend.borderClass,
      });
    }
  } else if (isMadd2) {
    const legend = TAJWEED_SIGN_LEGEND_ITEMS.find((i) => i.symbol === '২');
    if (legend) {
      badges.push({
        symbol: '২',
        labelBn: legend.labelBn,
        labelEn: legend.labelEn,
        type: 'stretch',
        colorClass: legend.colorClass,
        bgClass: legend.bgClass,
        borderClass: legend.borderClass,
      });
    }
  }

  const isHeavy =
    s.includes('ক্ব') ||
    s.includes('ত্ব') ||
    s.includes('সো') ||
    s.includes('ছ') ||
    s.includes('দ্ব') ||
    s.includes('যো') ||
    s.includes('জো') ||
    s.includes('খ') ||
    s.includes('গ') ||
    /^(?:র[াোু]|রা|রো|রু)/.test(s) ||
    (s.includes('ল্লা') && (ar.includes('الله') || ar.includes('اللَّهِ')));

  if (isHeavy) {
    const legend = TAJWEED_SIGN_LEGEND_ITEMS.find((i) => i.symbol === 'ম');
    if (legend) {
      badges.push({
        symbol: 'ম',
        labelBn: legend.labelBn,
        labelEn: legend.labelEn,
        type: 'heavy',
        colorClass: legend.colorClass,
        bgClass: legend.bgClass,
        borderClass: legend.borderClass,
      });
    }
  }

  const isGhunna =
    s.includes('ং') ||
    s.includes('ম্ম') ||
    s.includes('ন্ন') ||
    (/[নণ]্/.test(s) && /[তথদধজঝসশছক]/.test(fullBnWord.slice(fullBnWord.indexOf(s) + s.length)));

  if (isGhunna) {
    const legend = TAJWEED_SIGN_LEGEND_ITEMS.find((i) => i.symbol === 'গু');
    if (legend) {
      badges.push({
        symbol: 'গু',
        labelBn: legend.labelBn,
        labelEn: legend.labelEn,
        type: 'ghunna',
        colorClass: legend.colorClass,
        bgClass: legend.bgClass,
        borderClass: legend.borderClass,
      });
    }
  }

  const isQalqalah =
    /ক্ব্|ত্ব্|ব্|জ্|দ্/.test(s) ||
    (isAyahEnd && isLastSyllableOfWord && /[ক্বত্বব্জ্দ]$/.test(s.replace(/[\s\(\)০-৯]/g, '')));

  if (isQalqalah) {
    const legend = TAJWEED_SIGN_LEGEND_ITEMS.find((i) => i.symbol === 'ক্ব');
    if (legend) {
      badges.push({
        symbol: 'ক্ব',
        labelBn: legend.labelBn,
        labelEn: legend.labelEn,
        type: 'qalqalah',
        colorClass: legend.colorClass,
        bgClass: legend.bgClass,
        borderClass: legend.borderClass,
      });
    }
  }

  return badges;
}

export function parseBengaliWordIntoPhoneticSyllables(
  bnWord: string,
  arWord?: string,
  isAyahEnd: boolean = false
): PhoneticSyllable[] {
  if (!bnWord) return [];

  if (/^[\s\(\)০-৯.,;:!?–-]+$/.test(bnWord.trim())) {
    return [{ text: bnWord, badges: [] }];
  }

  const rawSyllables = splitBengaliWordIntoSyllables(bnWord);
  if (rawSyllables.length === 0) {
    return [{ text: bnWord, badges: [] }];
  }

  return rawSyllables.map((syl, sIdx) => {
    const isLastSyllableOfWord = sIdx === rawSyllables.length - 1;
    const badges = detectSyllableBadges(syl, bnWord, arWord, isAyahEnd, isLastSyllableOfWord);
    return {
      text: syl,
      badges,
    };
  });
}

export function detectWordBadges(arabic: string, tokenBn: string): TajweedBadge[] {
  const syllables = parseBengaliWordIntoPhoneticSyllables(tokenBn, arabic);
  const badgesMap = new Map<string, TajweedBadge>();
  for (const syl of syllables) {
    for (const b of syl.badges) {
      badgesMap.set(b.symbol, b);
    }
  }
  return Array.from(badgesMap.values());
}

/**
 * Splits transliteration string into tokens paired with the dominant
 * exact 13-rule Tajweed color for the corresponding Arabic word.
 */
export function getColoredPronunciationTokens(
  pronunciationText: string,
  arabicWords?: Array<{ arabic: string; position?: number }>,
  isDay: boolean = false
): ColoredPronunciationWord[] {
  if (!pronunciationText) return [];

  const tokens = pronunciationText.trim().split(/\s+/);
  if (tokens.length === 0) return [];

  const wordCount = arabicWords?.length || tokens.length;
  const wordSegmentsList =
    arabicWords && arabicWords.length > 0
      ? getTajweedSegmentsByWord(arabicWords, isDay)
      : [];

  return tokens.map((token, idx) => {
    const mappedWordIdx = Math.min(idx, wordCount - 1);
    const arabicWordObj = arabicWords ? arabicWords[mappedWordIdx] : undefined;
    const arabicText = arabicWordObj?.arabic || '';
    const isAyahEnd = idx === tokens.length - 1;

    let style: TajweedColorStyle = DEFAULT_WORD_STYLE;
    const segs = wordSegmentsList[mappedWordIdx];
    if (segs && segs.length > 0) {
      const primaryRule = getWordPrimaryRule(segs);
      if (primaryRule) {
        style = RULE_MAP.get(primaryRule.rule) || DEFAULT_WORD_STYLE;
      } else if (segs.some((s) => s.rule === 'silent')) {
        style = RULE_MAP.get('silent') || DEFAULT_WORD_STYLE;
      }
    } else if (arabicText) {
      style = detectTajweedRule(arabicText, mappedWordIdx);
    }

    const syllables = parseBengaliWordIntoPhoneticSyllables(token, arabicText, isAyahEnd);
    const badges = detectWordBadges(arabicText, token);

    return {
      text: token,
      style,
      wordIndex: mappedWordIdx,
      badges,
      syllables,
      arabic: arabicText,
    };
  });
}
