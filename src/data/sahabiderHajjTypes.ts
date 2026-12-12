export interface SahabiBookQuoteBlock {
  type: 'arabicQuote';
  arabic: string;
  translationBn: string;
  sourceRefBn?: string;
}

export interface SahabiBookParagraphBlock {
  type: 'paragraph';
  textBn: string;
}

export interface SahabiBookNoteBlock {
  type: 'note';
  textBn: string;
}

export type SahabiBookContentBlock =
  | SahabiBookParagraphBlock
  | SahabiBookQuoteBlock
  | SahabiBookNoteBlock;

export interface SahabiBookMasala {
  numberBn: string;
  textBn: string;
}

export interface SahabiHajjEvent {
  id: number;
  numberBn: string;
  chapterNumber: number;
  titleBn: string;
  pageNumber: number;
  blocks: SahabiBookContentBlock[];
  masalah?: SahabiBookMasala;
  sourceRefBn: string;
}

export interface SahabiHajjChapter {
  number: number;
  numberBn: string;
  labelBn: string;
  titleBn: string;
  pageNumber: number;
  eventIds: number[];
}

export interface SahabiBookTimelineEntry {
  periodBn: string;
  descriptionBn: string;
}

export interface SahabiBookBibliographySection {
  headingBn: string;
  entriesBn: string[];
}

export interface SahabiBookSahabiIndexEntry {
  nameBn: string;
  eventIds: number[];
}

export interface SahabiBookMasailIndexEntry {
  eventId: number;
  eventNumberBn: string;
  summaryBn: string;
}

export interface SahabiBookMetadata {
  bookTitleBn: string;
  subtitleBn: string;
  authorBn: string;
  publisherBn: string;
  publishedDateBn: string;
  website: string;
  contact: string;
  editionNoteBn: string;
  totalPages: number;
  forewordSignoff: {
    nameBn: string;
    email: string;
    dateBn: string;
  };
  authorBio: {
    nameBn: string;
    bioParagraphBn: string;
    publisherBn: string;
    website: string;
    whatsapp: string;
  };
}
