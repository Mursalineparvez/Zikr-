export type KaramatCategoryKey =
  | 'barakah_sustenance'
  | 'insight_inspiration'
  | 'nature_creation'
  | 'martyrdom_unseen'
  | 'supplication_defense'
  | 'healing_spiritual';

export interface KaramatCategoryMeta {
  key: KaramatCategoryKey;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
}

export interface SahabaKaramatItem {
  no: number;
  id: string;
  sahabiNameBn: string;
  sahabiNameEn: string;
  sahabiNameAr: string;
  sahabaId?: string;
  secondarySahabaId?: string;
  categoryKey: KaramatCategoryKey;
  eraContextBn: string;
  eraContextEn: string;
  titleBn: string;
  titleEn: string;
  shortHookBn: string;
  shortHookEn: string;
  arabicPhrase?: {
    arabic: string;
    meaningBn: string;
    meaningEn: string;
  };
  historicalContextBn: string;
  historicalContextEn: string;
  detailedNarrativeBn: string[];
  detailedNarrativeEn: string[];
  aqidahAndWisdomBn: string;
  aqidahAndWisdomEn: string;
  lessonsBn: string[];
  lessonsEn: string[];
  referencesBn: string[];
  referencesEn: string[];
  scholarlyNoteBn?: string;
  scholarlyNoteEn?: string;
}

export const KARAMAT_INTRO = {
  eyebrowBn: 'হায়াতুস সাহাবার বিশেষ সংযোজন · ৭০টি প্রামাণ্য কারামাত',
  eyebrowEn: 'Hayatus Sahaba Special Collection · 70 Documented Karamat',
  titleBn: 'সাহাবিদের কারামাত : ঈমান, তাওয়াক্কুল ও গায়েবি সাহায্যের প্রামাণ্য ইতিবৃত্ত',
  titleEn: 'Karamat of the Sahabah: Documented Miraculous Honors & Unseen Aid',
  arabicTitle: 'كَرَامَاتُ الصَّحَابَةِ رَضِيَ اللَّهُ عَنْهُمْ',
  thesisBn:
    'আহলুস সুন্নাহ ওয়াল জামাআতের আকীদা অনুযায়ী, মহান আল্লাহ তাঁর প্রিয় নবী মুহাম্মাদ (সা.)-এর সত্যতা প্রমাণ এবং তাঁর নিবেদিতপ্রাণ সাহাবায়ে কেরামের মর্যাদা, তাওয়াক্কুল ও সৎকর্মের সম্মাননা হিসেবে যেসব অলৌকিক ঘটনা প্রকাশ করেছেন, পরিভাষায় সেগুলোকে ‘কারামাত’ বলা হয়। প্রতিটি কারামাত মূলত নবীজির (সা.) নবুওয়াতের নূর ও অনুসরণেরই প্রতিফলন।',
  thesisEn:
    'According to the creed of Ahlus Sunnah wal Jama‘ah, extraordinary events granted by Allah to upright followers—especially the noble Sahabah—as an honor for their faith, reliance upon Allah, and devotion are known as Karamat. Every Karamah of a Companion serves ultimately as a confirmation of the truthfulness and spiritual light of Prophet Muhammad (PBUH).',
  distinctionPointsBn: [
    {
      label: 'মুজিযা ও কারামাতের পার্থক্য',
      text: 'নবুওয়াতের দাবিসহ নবী-রাসূলগণের হাতে প্রকাশিত অলৌকিক ঘটনাকে ‘মুজিযা’ বলে; আর নবীজির (সা.) আনুগত্যে অবিচল ওলি ও সাহাবির হাতে প্রকাশিত অলৌকিক সাহায্যকে ‘কারামাত’ বলে।',
    },
    {
      label: 'উৎস ও নির্ভরযোগ্যতা',
      text: 'এই সম্প্রসারিত সংকলনের ৭০টি ঘটনাই সহীহ বুখারী, সহীহ মুসলিম, মুয়াত্তা মালেক, সুনান আত-তিরমিযী, সুনান আবু দাউদ, মুসনাদে আহমাদ এবং প্রামাণ্য সীরাত ও তারীখ গ্রন্থাবলি থেকে সনদ ও রেফারেন্সসহ সংকলিত।',
    },
    {
      label: 'মূল বার্তা',
      text: 'সাহাবায়ে কেরাম কখনোই কারামাতের অন্বেষণে ছুটতেন না বা তা নিয়ে গর্ব করতেন না; বরং দ্বীনের ওপর অবিচল থাকাকেই তাঁরা সর্বোচ্চ কারামাত মনে করতেন।',
    },
  ],
  distinctionPointsEn: [
    {
      label: 'Mu‘jizah vs. Karamah',
      text: 'Extraordinary signs accompanying a Prophet’s claim to prophethood are called Mu‘jizat, while divine honors manifested through righteous followers of Prophet Muhammad (PBUH) are called Karamat.',
    },
    {
      label: 'Authentic Sourcing',
      text: 'All 70 accounts are drawn from Sahih al-Bukhari, Sahih Muslim, Muwatta Malik, Jami‘ at-Tirmidhi, Sunan Abu Dawud, Musnad Ahmad, and classical biographical works with documented citations.',
    },
    {
      label: 'Core Lesson',
      text: 'The Companions never chased miracles or boasted of them; rather, steadfastness upon truth and complete trust in Allah remained their greatest honor.',
    },
  ],
};

export const KARAMAT_CATEGORIES: KaramatCategoryMeta[] = [
  {
    key: 'barakah_sustenance',
    titleBn: 'খাদ্য, পানি ও রিজিকে বরকত',
    titleEn: 'Barakah in Food & Sustenance',
    subtitleBn: 'সাহাবিদের মেহমানদারি, দুর্ভিক্ষ ও সফরে রিজিকের অলৌকিক প্রাচুর্য',
    subtitleEn: 'Miraculous abundance during hospitality, famine, and journeys',
  },
  {
    key: 'insight_inspiration',
    titleBn: 'অদৃশ্য দৃষ্টি, ইলহাম ও স্বপ্ন',
    titleEn: 'Unseen Insight & Inspiration',
    subtitleBn: 'ফিরাসা, ওহির সাথে সামঞ্জস্য ও সত্য স্বপ্ন',
    subtitleEn: 'Spiritual discernment, alignment with revelation, and true visions',
  },
  {
    key: 'nature_creation',
    titleBn: 'প্রকৃতি, নদী ও প্রাণীর আনুগত্য',
    titleEn: 'Nature, Rivers & Creation',
    subtitleBn: 'সমুদ্র-নদী অতিক্রম, আলোকবর্তিকা ও সৃষ্টির তাসবিহ শ্রবণ',
    subtitleEn: 'Crossing waters, radiant light, and creation responding by Allah’s leave',
  },
  {
    key: 'martyrdom_unseen',
    titleBn: 'শাহাদাত ও ফেরেশতাদের সাক্ষ্য',
    titleEn: 'Martyrdom & Angelic Witness',
    subtitleBn: 'শহিদদের দেহের সুরক্ষা, ফেরেশতার গোসল ও আসমানি সম্মাননা',
    subtitleEn: 'Preservation of martyrs, angelic rites, and unseen honors',
  },
  {
    key: 'supplication_defense',
    titleBn: 'মজলুমের দোয়া ও গায়েবি সাহায্য',
    titleEn: 'Answered Prayers & Divine Defense',
    subtitleBn: 'মিথ্যা অপবাদের জবাব, বন্দিদশায় আতিথেয়তা ও বিজয়ের কসম',
    subtitleEn: 'Vindication of the wronged, unseen provision, and victory through du‘a',
  },
  {
    key: 'healing_spiritual',
    titleBn: 'আরোগ্য, স্মৃতি ও মর্যাদা',
    titleEn: 'Healing, Memory & Spiritual Ranks',
    subtitleBn: 'চোখের জ্যোতি ফেরা, অসীম স্মৃতিশক্তি ও ফেরেশতার সালাম',
    subtitleEn: 'Restored sight, preservation of Hadith memory, and unseen greetings',
  },
];
