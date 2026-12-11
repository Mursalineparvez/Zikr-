/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type BookPartId =
  | 'preface-intro'
  | 'part-1'
  | 'part-2'
  | 'part-3'
  | 'part-4'
  | 'part-5'
  | 'appendices';

export type CalloutTone = 'neutral' | 'gold' | 'warning' | 'emerald' | 'slate';

export interface BookBulletItem {
  lead?: string;
  text: string;
}

export interface BookTimelineItem {
  period: string;
  title?: string;
  description: string;
}

export interface BookFlowNode {
  title: string;
  subtitle?: string;
  highlight?: boolean;
}

export interface BookFlowChain {
  title?: string;
  nodes: BookFlowNode[];
  result?: string;
  caption?: string;
}

export interface BookQuestionGroup {
  partTitle: string;
  questions: string[];
}

export type BookContentBlock =
  | {
      type: 'paragraph';
      text: string;
      emphasis?: boolean;
    }
  | {
      type: 'subheading';
      text: string;
    }
  | {
      type: 'bullets';
      title?: string;
      ordered?: boolean;
      items: BookBulletItem[];
    }
  | {
      type: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
      footnote?: string;
    }
  | {
      type: 'scripture';
      kind: 'quran' | 'hadith';
      arabic: string;
      translation?: string;
      source: string;
    }
  | {
      type: 'callout';
      title?: string;
      tone?: CalloutTone;
      paragraphs?: string[];
      bullets?: BookBulletItem[];
      arabicInline?: string;
      table?: {
        headers: string[];
        rows: string[][];
      };
      footnote?: string;
    }
  | {
      type: 'timeline';
      items: BookTimelineItem[];
    }
  | {
      type: 'flowchain';
      chains: BookFlowChain[];
    }
  | {
      type: 'questions';
      groups: BookQuestionGroup[];
    }
  | {
      type: 'note';
      text: string;
    };

export interface BookSection {
  id: string;
  titleBn: string;
  blocks: BookContentBlock[];
}

export interface BookChapter {
  id: string;
  orderNo: number;
  codeBn: string;
  partId: BookPartId;
  partLabelBn: string;
  titleBn: string;
  subtitleBn: string;
  pageRangeBn: string;
  coreSummaryBn?: string;
  sections: BookSection[];
  closingNoteBn?: string;
}

export interface BookPartMeta {
  id: BookPartId;
  partNoBn: string;
  titleBn: string;
  subtitleBn: string;
  accentHex: string;
  chapterIds: string[];
}

export interface BookPublicationMeta {
  elevatedTitleBn: string;
  elevatedTitleEn: string;
  arabicTitle: string;
  bookTitleBn: string;
  bookSubtitleBn: string;
  spanDescriptionBn: string;
  authorBn: string;
  publisherBn: string;
  publishedDateBn: string;
  website: string;
  whatsapp: string;
  publisherNoteBn: string;
  symbolLegendBn: string;
  totalPagesBn: string;
  pdfAssetUrl: string;
  metadataRows: Array<{ label: string; value: string }>;
}

export const RASULER_SOMOYE_PRITHIBI_META: BookPublicationMeta = {
  elevatedTitleBn: 'বিশ্ব-প্রেক্ষাপটে সীরাত কোষ: রাসূলের ﷺ সময়ে পৃথিবী (৫৭০–৬৩২ খ্রি.)',
  elevatedTitleEn: 'Seerah in Global Context: The World During the Era of the Prophet ﷺ (570–632 CE)',
  arabicTitle: 'العالم في عهد النبي ﷺ : قراءة السيرة في السياق العالمي',
  bookTitleBn: 'রাসূলের ﷺ সময়ে পৃথিবী',
  bookSubtitleBn: 'সীরাতকে বিশ্ব প্রেক্ষাপটে পড়ি',
  spanDescriptionBn:
    '৫৭০ থেকে ৬৩২ খ্রিস্টাব্দ : নবীজির জীবদ্দশায় রোম, পারস্য, আফ্রিকা, এশিয়া, ইউরোপ ও আমেরিকা',
  authorBn: 'সীরাহ পড়ি টিম',
  publisherBn: 'সীরাহ পড়ি',
  publishedDateBn: 'ডিসেম্বর ২০২৬',
  website: 'seerahpori.com',
  whatsapp: '+880 1349-002157',
  publisherNoteBn: 'সীরাহ পড়ি টিম কর্তৃক লিখিত এবং সীরাহ পড়ি কর্তৃক প্রকাশিত একটি ই-বুক।',
  symbolLegendBn: '⚑ চিহ্ন : যে তথ্য বা রেফারেন্স মূল উৎসে পৃষ্ঠা ধরে মেলানো হয়নি, সেখানে এই চিহ্ন দেওয়া।',
  totalPagesBn: '১৮১ পৃষ্ঠা',
  pdfAssetUrl: '/assets/aistudio/Rasuler-Somoye-Prithibi-ebook-6x9_b0863b19.pdf',
  metadataRows: [
    { label: 'বইয়ের নাম', value: 'রাসূলের ﷺ সময়ে পৃথিবী' },
    { label: 'উপশিরোনাম', value: 'সীরাতকে বিশ্ব প্রেক্ষাপটে পড়ি' },
    { label: 'লেখক', value: 'সীরাহ পড়ি টিম' },
    { label: 'প্রকাশক', value: 'সীরাহ পড়ি' },
    { label: 'প্রকাশকাল', value: 'ডিসেম্বর ২০২৬' },
    { label: 'ওয়েবসাইট', value: 'seerahpori.com' },
    { label: 'যোগাযোগ', value: 'WhatsApp +880 1349-002157' },
  ],
};

export const RASULER_SOMOYE_PRITHIBI_PARTS: BookPartMeta[] = [
  {
    id: 'preface-intro',
    partNoBn: 'সূচনা',
    titleBn: 'ভূমিকা ও প্রারম্ভিক চিত্র',
    subtitleBn: 'বিশ্ব-প্রেক্ষাপট, তিনটা মুহূর্ত ও ইতিহাসের উৎস',
    accentHex: '#047857',
    chapterIds: ['bhumika', 'chapter-1', 'chapter-2'],
  },
  {
    id: 'part-1',
    partNoBn: 'প্রথম পর্ব',
    titleBn: 'দুই পরাশক্তি',
    subtitleBn:
      'রোম আর পারস্য, যাদের ছায়ায় আরব উপদ্বীপ, আর যাদের ছাব্বিশ বছরের যুদ্ধ নবীজির নবুওয়াতের প্রায় পুরো সময় জুড়ে চলেছে',
    accentHex: '#0f766e',
    chapterIds: ['chapter-3', 'chapter-4', 'chapter-5'],
  },
  {
    id: 'part-2',
    partNoBn: 'দ্বিতীয় পর্ব',
    titleBn: 'আরবের প্রতিবেশী',
    subtitleBn: 'ইয়েমেন, হাবশা, হীরা আর গাসসান, আর পৃথিবীর রাজদরবারে নবীজির চিঠি',
    accentHex: '#b45309',
    chapterIds: ['chapter-6', 'chapter-7', 'chapter-8', 'chapter-9', 'chapter-10'],
  },
  {
    id: 'part-3',
    partNoBn: 'তৃতীয় পর্ব',
    titleBn: 'এশিয়া',
    subtitleBn: 'বাংলা, ভারত, আফগানিস্তান, মধ্য এশিয়া, চীন, তিব্বত, জাপান, কোরিয়া আর দক্ষিণ-পূর্ব এশিয়া',
    accentHex: '#0369a1',
    chapterIds: ['chapter-11', 'chapter-12', 'chapter-13', 'chapter-14', 'chapter-15'],
  },
  {
    id: 'part-4',
    partNoBn: 'চতুর্থ পর্ব',
    titleBn: 'ইউরোপ, আফ্রিকা ও আমেরিকা',
    subtitleBn: 'পশ্চিম রোমের পতনের পরের ইউরোপ, নীলনদ থেকে সাহারা পর্যন্ত আফ্রিকা, আর আটলান্টিকের ওপারের সম্পূর্ণ আলাদা এক পৃথিবী',
    accentHex: '#6d28d9',
    chapterIds: ['chapter-16', 'chapter-17', 'chapter-18'],
  },
  {
    id: 'part-5',
    partNoBn: 'পঞ্চম পর্ব',
    titleBn: 'বড় ছবি',
    subtitleBn: 'ধর্ম, জ্ঞান, জলবায়ু আর মহামারি, আর পৃথিবীর ঘটনাগুলো কীভাবে একটা আরেকটাকে ধাক্কা দিয়ে সীরাত পর্যন্ত পৌঁছেছে',
    accentHex: '#be123c',
    chapterIds: ['chapter-19', 'chapter-20', 'chapter-21', 'chapter-22', 'chapter-23', 'chapter-24'],
  },
  {
    id: 'appendices',
    partNoBn: 'পরিশিষ্ট',
    titleBn: 'পরিশিষ্ট (ক–ঙ)',
    subtitleBn: 'বছর-বছর টাইমলাইন, লেকচারের জন্য সমান্তরাল তথ্য, কোর্সের প্রশ্ন, প্রাচীন জায়গাগুলোর আজকের অবস্থান, আর গ্রন্থপঞ্জি',
    accentHex: '#475569',
    chapterIds: ['appendix-a', 'appendix-b', 'appendix-c', 'appendix-d', 'appendix-e'],
  },
];
