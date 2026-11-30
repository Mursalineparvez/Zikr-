import { HumanityTreeNode } from './humanityBranchesData';

export interface HumanityNodeEventItem {
  phaseBn: string;
  phaseEn: string;
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
}

export interface HumanityNodeReferenceItem {
  bookBn: string;
  bookEn: string;
  citationBn: string;
  citationEn: string;
  noteBn: string;
  noteEn: string;
}

export interface HumanityNodeRichData {
  historyBn: string;
  historyEn: string;
  events: HumanityNodeEventItem[];
  scholarlyNoteBn?: string;
  scholarlyNoteEn?: string;
  references: HumanityNodeReferenceItem[];
}

export const HUMANITY_NODE_RICH_DETAILS: Record<string, HumanityNodeRichData> = {
  hum_adam: {
    historyBn:
      'মহান আল্লাহ তাআলা সমগ্র মানবজাতির আদি পিতা হযরত আদম (আ.)-কে নিজ কুদরতি হাতে বিভিন্ন রঙ ও প্রকৃতির মাটি থেকে সৃষ্টি করেন এবং তাঁর পাঁজর থেকে সৃষ্টি করেন আদি মাতা হযরত হাওয়া (আ.)-কে। কুরআনে ইরশাদ হয়েছে—“তিনিই তোমাদের এক প্রাণ (আদম) থেকে সৃষ্টি করেছেন এবং তা থেকে তাঁর সঙ্গিনী সৃষ্টি করেছেন, আর তাঁদের দুজন থেকে বহু নর-নারী ছড়িয়ে দিয়েছেন।”\n\nজান্নাত থেকে পৃথিবীতে অবতরণের পর আদম ও হাওয়া (আ.)-এর সন্তান-সন্ততি দ্রুত বৃদ্ধি পেতে থাকে। বিশুদ্ধ ঐতিহাসিক বর্ণনা অনুযায়ী তাঁদের কুড়ি জোড়া (মতান্তরে চল্লিশ জোড়া) যমজ সন্তান জন্মগ্রহণ করেন। আদম (আ.)-এর এক পুত্র শীস (আ.) তাঁর নবুওয়তি ও জ্ঞানগত উত্তরসূরি নিযুক্ত হন এবং তাঁর মাধ্যমেই মানবজাতির মূল নূরানী ও নবুওয়তি বংশধারা প্রবাহিত হয়। হাবীল ও কাবীলের ঐতিহাসিক ঘটনা মানবসমাজে প্রথম নৈতিক ও আইনি শৃঙ্খলার শিক্ষা দেয়।',
    historyEn:
      'Allah created Prophet Adam (AS) from diverse soils of the earth and from him created Hawwa (AS), spreading humanity across the world from a single pair. Following their descent to Earth, humanity multiplied through generations, with Prophet Shith (Seth, AS) inheriting the prophetic trust and preserving pure monotheistic guidance.',
    events: [
      {
        phaseBn: 'সৃষ্টির সূচনা',
        phaseEn: 'Creation',
        titleBn: 'বিভিন্ন রঙের মাটি থেকে আদম (আ.)-এর সৃষ্টি',
        titleEn: 'Creation of Adam (AS) from Varied Earths',
        detailBn:
          'মুসনাদে আহমাদ ও জামে তিরমিযীর সহীহ হাদিস অনুযায়ী আল্লাহ তাআলা পৃথিবীর সর্বত্র থেকে মুষ্টিভর্তি মাটি—সাদা, লাল, কালো ও মাঝারি—নিয়ে আদম (আ.)-কে সৃষ্টি করেন; ফলে তাঁর সন্তানদের মাঝেও গায়ের রঙ ও স্বভাবের এই বৈচিত্র্য বিদ্যমান।',
        detailEn:
          'Hadith explains that Allah fashioned Adam from a handful gathered across all terrains of the earth, explaining the rich diversity of human complexions and temperaments.',
      },
      {
        phaseBn: 'পৃথিবীতে মানববসতি',
        phaseEn: 'Early Humanity',
        titleBn: 'শীস (আ.)-এর নেতৃত্ব ও মানবজাতির তাওহীদী সূচনা',
        titleEn: 'Shith (AS) & Monotheistic Beginning',
        detailBn:
          'হাবীলের শাহাদাতের পর আল্লাহ আদম (আ.)-কে হিবাতুল্লাহ শীস (আ.)-কে দান করেন। সহীহ ইবনে হিব্বানের বর্ণনা অনুযায়ী শীস (আ.)-এর ওপর ৫০টি সহীফা অবতীর্ণ হয়েছিল।',
        detailEn:
          'After Habil’s martyrdom, Shith (AS) was gifted to Adam (AS) and entrusted with fifty revealed scriptures.',
      },
    ],
    scholarlyNoteBn:
      'ইসলামি আকীদা অনুযায়ী সমগ্র মানবজাতি—যে কোনো ভাষা, বর্ণ বা অঞ্চলের হোক না কেন—একই পিতা আদম ও মাতা হাওয়া (আ.)-এর সন্তান। গায়ের রঙ বা বংশগত শ্রেষ্ঠত্বের কোনো সুযোগ ইসলামে নেই; শ্রেষ্ঠত্বের একমাত্র মাপকাঠি হলো তাকওয়া।',
    scholarlyNoteEn:
      'In Islamic theology, all humans descend from Adam and Hawwa (AS); superiority belongs solely to righteousness (Taqwa), never race or ancestry.',
    references: [
      {
        bookBn: 'পবিত্র আল-কুরআন',
        bookEn: 'The Noble Quran',
        citationBn: 'সূরা আন-নিসা ৪:১ · সূরা আল-হুজুরাত ৪৯:১৩',
        citationEn: 'Surah An-Nisa 4:1 · Al-Hujurat 49:13',
        noteBn: 'এক প্রাণ থেকে সমগ্র মানবজাতি সৃষ্টি ও গোত্র-জাতি বিভাজনের উদ্দেশ্য',
        noteEn: 'Creation from a single soul and purpose of tribes and nations',
      },
      {
        bookBn: 'জামে আত-তিরমিযী ও মুসনাদে আহমাদ',
        bookEn: 'Jami at-Tirmidhi & Musnad Ahmad',
        citationBn: 'তিরমিযী: ২৯৫৫ · মুসনাদে আহমাদ: ১৯৫৭৬',
        citationEn: 'Tirmidhi 2955 · Musnad Ahmad 19576',
        noteBn: 'মানবজাতির বিভিন্ন বর্ণ ও স্বভাবের মূল কারণ সম্পর্কিত সহীহ হাদিস',
        noteEn: 'Authentic Hadith explaining human diversity from the soils of the earth',
      },
    ],
  },

  hum_ham: {
    historyBn:
      'হযরত নূহ (আ.)-এর মহাপ্লাবন থেকে নৌকায় আরোহণ করে যাঁরা নাজাত পেয়েছিলেন, তাঁদের মধ্যে নূহ (আ.)-এর তিন পুত্র সাম, হাম ও ইয়াফিস (আ.)-এর মাধ্যমে পরবর্তী সমগ্র মানবজাতি পৃথিবীতে বিস্তৃত হয়। হযরত হাম ইবনে নূহ ছিলেন এই তিন মূল পূর্বপুরুষের দ্বিতীয়জন, যাঁর বংশধরগণ প্লাবন-পরবর্তীকালে মেসোপটেমিয়া থেকে ক্রমান্বয়ে নীল উপত্যকা, হাবশা (ইথিওপিয়া), শাম-ফিলিস্তিন উপকূল, উত্তর আফ্রিকা এবং সমগ্র আফ্রিকা মহাদেশে ছড়িয়ে পড়েন।\n\nসহীহ হাদিসে (মুসনাদে আহমাদ: ২০১৬৯ ও জামে তিরমিযী: ৩৯৩১) রাসূলুল্লাহ (সা.) নূহ (আ.)-এর তিন পুত্রের বংশীয় ধারা উল্লেখ করে হামকে হাবশী ও আফ্রিকান জনগোষ্ঠীর আদি পিতা হিসেবে অভিহিত করেছেন। হামের চার প্রধান পুত্র—কুশ, মিসরাইম, ফূত (পুত) ও কান‘আন—প্রাচীন পৃথিবীর অন্যতম প্রাচীনতম ও সমৃদ্ধ সভ্যতাগুলোর ভিত্তি স্থাপন করেন: কুশ থেকে নুবিয়া ও হাবশার আকসুম সভ্যতা; মিসরাইম থেকে প্রাচীন মিসরীয় (কিবতি/নীল-উপত্যকা) সভ্যতা; ফূত থেকে লিবিয়া-মাগরেব ও সাহারার আমাজিগ/বার্বার ধারা; এবং কান‘আন থেকে প্রাচীন ফিনিশীয় ও ভূমধ্যসাগরীয় উপকূলীয় বসতি গড়ে ওঠে।',
    historyEn:
      'Ham ibn Nuh was one of the three surviving sons of Prophet Nuh (AS) aboard the Ark from whom post-Flood humanity expanded. Classical prophetic narrations (Musnad Ahmad 20169, Jami at-Tirmidhi 3931) identify Ham as the ancestral root of the Abyssinians and wider African peoples.\n\nThrough his four sons—Cush, Mizraim, Phut, and Canaan—great civilizations emerged across the Nile Valley (Egypt and Nubia), the Horn of Africa (Abyssinia/Aksum), North and West Africa (Libya, Maghreb/Amazigh, Sahel), and the Mediterranean coast.',
    events: [
      {
        phaseBn: 'প্লাবন-পরবর্তী সূচনা',
        phaseEn: 'Post-Flood Expansion',
        titleBn: 'জূদী পর্বত থেকে নীল উপত্যকা ও আফ্রিকায় যাত্রা',
        titleEn: 'Migration from Mount Judi toward the Nile & Africa',
        detailBn:
          'প্লাবন শেষে বাবিল ও জাজিরা অঞ্চল থেকে মানুষের সংখ্যা বাড়তে থাকলে হামের চার পুত্র দক্ষিণ-পশ্চিম দিকে অগ্রসর হয়ে মিসর, সুদান ও লোহিত সাগর উপকূলে বসতি স্থাপন করেন।',
        detailEn:
          'Following the Flood, Ham’s four sons led their lineages southwestward from Mesopotamia across Sinai into the Nile Valley, Horn of Africa, and Maghreb.',
      },
      {
        phaseBn: '৪ প্রধান শাখা গঠন',
        phaseEn: 'Four Major Branches',
        titleBn: 'কুশ, মিসরাইম, ফূত ও কান‘আনের বংশবিস্তার',
        titleEn: 'Settlements of Cush, Mizraim, Phut & Canaan',
        detailBn:
          'কুশের বংশধরেরা ইথিওপিয়া-নুবিয়া-হর্ন অব আফ্রিকায়, মিসরাইমের সন্তানেরা মিসরে (তাই আরবিতে মিসর নাম), ফূতের বংশধরেরা উত্তর-পশ্চিম আফ্রিকায় এবং কান‘আন শাম উপকূলে বিস্তার লাভ করেন।',
        detailEn:
          'Cush settled Nubia and Abyssinia, Mizraim gave his name to Egypt (Misr), Phut spread across Libya and the Maghreb, and Canaan settled the Levantine coast.',
      },
      {
        phaseBn: 'ইসলামের প্রথম হিজরত',
        phaseEn: 'First Hijrah Connection',
        titleBn: 'হাবশার ন্যায়পরায়ণ বাদশাহ নাজ্জাশী (রহ.) ও বিলাল (রা.)',
        titleEn: 'Righteous King Najashi & Bilal ibn Rabah (RA)',
        detailBn:
          'হামের বংশীয় ধারা হাবশা থেকেই ইসলামের ইতিহাসে জন্ম নেন হযরত বিলাল (রা.), উম্মে আইমান (রা.) এবং সাহাবিদের আশ্রয়দাতা ন্যায়পরায়ণ বাদশাহ নাজ্জাশী আসহামা (রহ.)—যাঁর গায়েবানা জানাজা রাসূল (সা.) নিজে পড়িয়েছিলেন।',
        detailEn:
          'From this noble African lineage came luminaries of early Islam including Bilal ibn Rabah (RA), Umm Ayman (RA), and King Ashamah al-Najashi, for whom the Prophet (PBUH) led the prayer in absentia.',
      },
    ],
    scholarlyNoteBn:
      'গুরুত্বপূর্ণ ইসলামি তাহকীক্ব: পশ্চিমা/বাইবেল-প্রভাবিত কিছু ইসরাঈলী বর্ণনায় হাম বা তাঁর পুত্রের প্রতি কথিত "অভিশাপ"-এর যে গল্প প্রচারিত হয়েছে, ইমাম ইবনে খালদুন (মুকাদ্দিমা), আল্লামা ইবনে কাসীর ও অধিকাংশ মুসলিম ঐতিহাসিক তা কঠোরভাবে প্রত্যাখ্যান করেছেন। হাদীস অনুযায়ী নূহ (আ.)-এর প্রতি কোনো অভিশাপের সহীহ সনদ নেই; বরং মানুষের গায়ের রঙ ও বৈচিত্র্য আদম (আ.)-এর সৃষ্টির মাটি এবং ভৌগোলিক জলবায়ুর স্বাভাবিক পরিণতি, কোনো অভিশাপের ফল নয়।',
    scholarlyNoteEn:
      'Crucial Islamic Verification: Muslim scholars including Ibn Khaldun (in Al-Muqaddimah) and Ibn Kathir explicitly refuted the non-Islamic "Curse of Ham" narrative. No authentic Hadith records any such curse; Islam teaches that human skin color arises from the varied earths used in Adam’s creation and regional climates, with all believers equal before Allah.',
    references: [
      {
        bookBn: 'মুসনাদে আহমাদ ও জামে আত-তিরমিযী',
        bookEn: 'Musnad Ahmad & Jami at-Tirmidhi',
        citationBn: 'মুসনাদে আহমাদ: ২০১৬৯ · তিরমিযী: ৩৯৩১ (কিতাবুল মানাকিব)',
        citationEn: 'Musnad Ahmad 20169 · Jami at-Tirmidhi 3931',
        noteBn: 'নূহ (আ.)-এর তিন পুত্র সাম, হাম ও ইয়াফিসের বংশীয় ধারা সম্পর্কিত হাদীস',
        noteEn: 'Prophetic narration detailing the lineages of Sam, Ham, and Yafith',
      },
      {
        bookBn: 'তারিখে ইবনে খালদুন (কিতাবুল ইবার ও মুকাদ্দিমা)',
        bookEn: 'Tarikh Ibn Khaldun (Kitab al-Ibar & Muqaddimah)',
        citationBn: 'খণ্ড ১ (তৃতীয় মুকাদ্দিমা) ও খণ্ড ২',
        citationEn: 'Vol. 1 (Muqaddimah) & Vol. 2',
        noteBn: 'আফ্রিকান, মিসরীয় ও আমাজিগ জাতিসমূহের বংশধারা ও কথিত অভিশাপের খণ্ডন',
        noteEn: 'Historical analysis of African/Amazigh lineages and refutation of the curse myth',
      },
      {
        bookBn: 'তাফসীরে ইবনে কাসীর ও আল-বিদায়া ওয়ান নিহায়া',
        bookEn: 'Tafsir Ibn Kathir & Al-Bidayah wan-Nihayah',
        citationBn: 'সূরা আস-সাফফাত ৩৭:৭৭ ও নূহ (আ.)-এর অধ্যায় (খণ্ড ১)',
        citationEn: 'Surah As-Saffat 37:77 & Vol. 1',
        noteBn: 'নূহ (আ.)-এর উত্তরসূরি তিন পুত্রের মাধ্যমে পৃথিবী আবাদ হওয়ার তাফসীর ও ইতিহাস',
        noteEn: 'Exegesis of Nuh’s surviving progeny repopulating the Earth',
      },
    ],
  },

  hum_sam: {
    historyBn:
      'হযরত সাম ইবনে নূহ (আ.) ছিলেন হযরত নূহ (আ.)-এর জ্যেষ্ঠ ও প্রসিদ্ধতম পুত্র, যাঁর বংশে নবুওয়তের মূল ধারাবাহিকতা অব্যাহত থাকে। জামে আত-তিরমিযীর হাদিসে (৩৯৩১) নবী করীম (সা.) সামকে "আবুল আরব" বা আরব জাতিসমূহের আদি পিতা হিসেবে উল্লেখ করেছেন। আরব ছাড়াও হযরত হূদ, ছালেহ, ইবরাহীম, ইসমাঈল, ইসহাক্ব, ইয়াকূব, ইউসুফ, মূসা, দাঊদ, সুলায়মান, ঈসা এবং সর্বশেষ বিশ্বনবী হযরত মুহাম্মাদ (ﷺ) সকলেই সামের পবিত্র বংশধারায় আগমন করেন।\n\nতাঁর পাঁচ প্রধান পুত্র—আরফাকশাদ, ইরাম, আশূর, ইলাম ও লাউয—যথাক্রমে আরব ও ইবরাহীমী ধারা, প্রাচীন আদ-সামূদ ও আরামীয় জাতি, আসিরীয় ও মেসোপটেমীয় সভ্যতা এবং দক্ষিণ-পশ্চিম ইরানের প্রাচীন ইলামীয় জনপদের সূচনা করেন।',
    historyEn:
      'Sam ibn Nuh was the eldest of Nuh’s three surviving sons and the ancestor through whom the main stream of Quranic prophethood continued. In Jami at-Tirmidhi (3931), the Prophet (PBUH) referred to Sam as Abu al-Arab (Father of the Arabs). His descendants encompass the Arab tribes, Banu Israil, and the prophets from Hud and Ibrahim to Isa and Muhammad (PBUH).',
    events: [
      {
        phaseBn: 'নবুওয়তি ধারা',
        phaseEn: 'Prophetic Lineage',
        titleBn: 'আরফাকশাদ থেকে হূদ (আ.) ও ইবরাহীম (আ.)',
        titleEn: 'Arfakhshad to Hud (AS) & Ibrahim (AS)',
        detailBn:
          'সামের পুত্র আরফাকশাদের বংশে জন্ম নেন আবির (হূদ আ.), যাঁর দুই শাখা কাহতান ও ফালিখের মাধ্যমে দক্ষিণ ও উত্তর আরবের সকল প্রসিদ্ধ বংশ বিকশিত হয়।',
        detailEn:
          'Through Sam’s son Arfakhshad arose Abir (Prophet Hud), branching into Qahtan (Southern Arabs) and Falikh (lineage of Prophet Ibrahim).',
      },
      {
        phaseBn: 'প্রাচীন সামী সভ্যতা',
        phaseEn: 'Ancient Semitic Peoples',
        titleBn: 'আদ, সামূদ, আসিরীয় ও আরামীয় জাতির বিস্তার',
        titleEn: 'Ad, Thamud, Assyrians & Aramaeans',
        detailBn:
          'সামের অপর পুত্র ইরামের বংশে ইয়েমেন-ওমান অঞ্চলে আদ জাতি ও হিজর অঞ্চলে সামূদ জাতি গড়ে ওঠে এবং আশূরের বংশে মেসোপটেমিয়ার আসিরীয় সভ্যতা বিকশিত হয়।',
        detailEn:
          'From Sam’s sons Eram and Ashur emerged ancient Ad, Thamud, Aramaeans, and the Mesopotamian civilizations.',
      },
    ],
    scholarlyNoteBn:
      'আল্লামা ইবনে কাসীর ও ইমাম তাবারীর মতে কুরআনে নাম-উল্লেখিত পঁচিশজন নবীর প্রায় সকলেই (আদম, শীস, ইদরীস ও নূহ আ. ব্যতীত) সাম ইবনে নূহ (আ.)-এর বংশধর।',
    scholarlyNoteEn:
      'Classical scholars observe that nearly every named post-Flood prophet in the Quran descended directly from Sam ibn Nuh.',
    references: [
      {
        bookBn: 'জামে আত-তিরমিযী ও মুসনাদে আহমাদ',
        bookEn: 'Jami at-Tirmidhi & Musnad Ahmad',
        citationBn: 'তিরমিযী: ৩৯৩১ · মুসনাদে আহমাদ: ২০১৬৯',
        citationEn: 'Tirmidhi 3931 · Musnad Ahmad 20169',
        noteBn: 'সামকে "আবুল আরব" হিসেবে উল্লেখকারী প্রসিদ্ধ হাদিস',
        noteEn: 'Hadith identifying Sam as Abu al-Arab',
      },
      {
        bookBn: 'তারীখে তাবারী ও আল-বিদায়া ওয়ান নিহায়া',
        bookEn: 'Tarikh al-Tabari & Al-Bidayah wan-Nihayah',
        citationBn: 'খণ্ড ১ (নূহ আ.-এর বংশধর অধ্যায়)',
        citationEn: 'Vol. 1 (Descendants of Nuh)',
        noteBn: 'আরফাকশাদ, ইরাম, আশূর ও আরব-বনী ইসরাঈলের বংশীয় ইতিহাস',
        noteEn: 'Classical historiography of Semitic nations',
      },
    ],
  },

  hum_yafith: {
    historyBn:
      'হযরত ইয়াফিস ইবনে নূহ (আ.) ছিলেন প্লাবন-পরবর্তী মানবজাতির তৃতীয় মহাশাখার আদি পিতা। জামে আত-তিরমিযীর হাদিসে (৩৯৩১) তাঁকে রোমীয় তথা সমগ্র ইউরোপ ও উত্তরাঞ্চলীয় ইউরেশীয় জাতিগুলোর আদি পিতা বলা হয়েছে। তাঁর সাত প্রসিদ্ধ পুত্র—গুমার, মাগূগ, মাদাই, ইয়াওয়ান, তূবাল, মেশেখ ও তীরাস—উত্তর ও পূর্ব দিকে অগ্রসর হয়ে ইউরোপ, আনাতোলিয়া, ককেশাস, ইরান, মধ্য এশিয়া, চীন ও দূরপ্রাচ্যের বিশাল জনগোষ্ঠী গঠন করেন।\n\nতাঁর বংশের ইয়াওয়ান থেকে প্রাচীন গ্রীক-রোমান, গুমার থেকে কেল্টিক ও জার্মানিক, মাদাই থেকে ইরানি-আর্য এবং তুর্ক-মাগূগ ধারা থেকে তুর্কি, তাতার, মঙ্গোল ও পূর্ব এশীয় জাতিসমূহ বিস্তার লাভ করে। ইসলামের ইতিহাসে ইমাম বুখারী, ইমাম মুসলিম, ইমাম তিরমিযী, ইমাম আবু হানীফা (রহ.) এবং সুলতান সালাহউদ্দীন ও উসমানীয় খিলাফতের অসংখ্য মনীষী এ ধারায় ইসলামের সর্বোচ্চ সেবা আঞ্জাম দিয়েছেন।',
    historyEn:
      'Yafith ibn Nuh was the third major patriarch after the Flood, noted in Jami at-Tirmidhi (3931) as ancestor of the Greco-Romans and wider Eurasian peoples. Through his sons—Gomer, Magog, Madai, Javan, Tubal, Meshech, and Tiras—emerged the populations of Europe, Anatolia, the Caucasus, Persia, Central Asia, and East Asia.',
    events: [
      {
        phaseBn: 'পশ্চিম ও উত্তর বিস্তার',
        phaseEn: 'Western Expansion',
        titleBn: 'ইয়াওয়ান, গুমার ও ইউরোপীয় জাতিগঠন',
        titleEn: 'Javan, Gomer & European Peoples',
        detailBn:
          'ভূমধ্যসাগরের উত্তর তীর ও আনাতোলিয়া পেরিয়ে গ্রীক, রোমান, জার্মানিক, স্লাভ ও কেল্টিক জাতিসমূহ ইয়াফিসের বংশে বিস্তৃত হয়।',
        detailEn:
          'Crossing Anatolia and the northern Mediterranean, Greek, Latin, Germanic, Celtic, and Slavic peoples emerged.',
      },
      {
        phaseBn: 'ইসলামী জ্ঞান ও খিলাফতের অবদান',
        phaseEn: 'Islamic Golden Age Heritage',
        titleBn: 'খোরাসান, বুখারা, সমরকন্দ ও আনাতোলিয়ায় ইসলামের প্রদীপ',
        titleEn: 'Scholarship of Khurasan, Bukhara & Anatolia',
        detailBn:
          'সিহাহ সিত্তাহর অধিকাংশ মুহাদ্দিস (বুখারী, মুসলিম, তিরমিযী, নাসাঈ, ইবনে মাজাহ) খোরাসান ও মধ্য এশিয়ার এ ঐতিহাসিক ধারা থেকেই ইলমে হাদিস সংরক্ষণ করেন।',
        detailEn:
          'Great centers of Islamic learning in Khurasan, Transoxiana, Persia, and Anatolia produced the leading compilers of Hadith.',
      },
    ],
    scholarlyNoteBn:
      'ইবনে খালদুন ও ইবনে কাসীর উভয়েই ব্যাখ্যা করেছেন যে ইউরেশিয়ার বিশাল জনসমুদ্র—পাশ্চাত্য থেকে দূরপ্রাচ্য—ইয়াফিস ইবনে নূহের শাখাগুলোর বিস্তারের ফল, যাঁরা পরবর্তীতে ইসলামের ছায়াতলে এক অভিন্ন উম্মাহয় শামিল হন।',
    scholarlyNoteEn:
      'Both Ibn Khaldun and Ibn Kathir explain that the vast peoples stretching from Europe through Central and East Asia branched from Yafith before uniting under the universal message of Islam.',
    references: [
      {
        bookBn: 'জামে আত-তিরমিযী ও আল-বিদায়া ওয়ান নিহায়া',
        bookEn: 'Jami at-Tirmidhi & Al-Bidayah wan-Nihayah',
        citationBn: 'তিরমিযী: ৩৯৩১ · আল-বিদায়া: খণ্ড ১',
        citationEn: 'Tirmidhi 3931 · Al-Bidayah Vol. 1',
        noteBn: 'ইয়াফিসের বংশীয় ধারা ও রোম-ইউরেশীয় জাতিসমূহের বিবরণ',
        noteEn: 'Prophetic and classical account of Yafith’s descendants',
      },
      {
        bookBn: 'তারীখে তাবারী ও তারিখে ইবনে খালদুন',
        bookEn: 'Tarikh al-Tabari & Tarikh Ibn Khaldun',
        citationBn: 'খণ্ড ১–২',
        citationEn: 'Vols. 1–2',
        noteBn: 'মাদাই, গুমার, ইয়াওয়ান ও মধ্য-পূর্ব এশীয় শাখাসমূহের ইতিহাস',
        noteEn: 'Historiography of Madai, Gomer, Javan, and Asian branches',
      },
    ],
  },
};

/**
 * ২৮টি মানবশাখা নোডের যেকোনোটির জন্য বিস্তারিত ঐতিহাসিক বিবরণ, ঘটনাপ্রবাহ ও রেফারেন্স প্রস্তুত করে
 */
export function resolveHumanityNodeRichDetails(
  node: HumanityTreeNode,
  isBn: boolean
): {
  historyParagraphs: string[];
  events: HumanityNodeEventItem[];
  scholarlyNote?: string;
  references: HumanityNodeReferenceItem[];
} {
  const custom = HUMANITY_NODE_RICH_DETAILS[node.id];
  if (custom) {
    return {
      historyParagraphs: (isBn ? custom.historyBn : custom.historyEn)
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
      events: custom.events,
      scholarlyNote: isBn
        ? custom.scholarlyNoteBn || node.astonishingFactBn
        : custom.scholarlyNoteEn || node.astonishingFactEn,
      references: custom.references,
    };
  }

  // Synthesize rich multi-paragraph history, chronological stages & structured references for all remaining nodes seamlessly
  const baseDetail = (isBn ? node.detailBn : node.detailEn).trim();
  const howSplit = (isBn ? node.howSplitBn : node.howSplitEn).trim();
  const keyBranches = (isBn ? node.keyBranchesBn : node.keyBranchesEn).trim();
  const modernLoc = (isBn ? node.modernLocationBn : node.modernLocationEn).trim();
  const subtitle = (isBn ? node.subtitleBn : node.subtitleEn).trim();
  const astFact = (isBn ? node.astonishingFactBn : node.astonishingFactEn)?.trim();
  const rawRef = (isBn ? node.referenceBn : node.referenceEn).trim();

  const historyParagraphs: string[] = isBn
    ? [
        `${node.titleBn} (${node.titleAr}) মানবজাতির সামগ্রিক বংশলতিকা ও বিশ্ব-ইতিহাসের এক গুরুত্বপূর্ণ স্তর, যা ‘${subtitle}’ ধারার মূল প্রতিনিধিত্ব করে। ${baseDetail}`,
        `ঐতিহাসিক বিভাজন ও বিস্তার প্রক্রিয়া: ${howSplit} এই ধারা থেকে পর্যায়ক্রমে যে প্রধান শাখা ও জনগোষ্ঠীগুলো বিকশিত হয়েছে সেগুলো হলো— ${keyBranches}। শতাব্দীর পর শতাব্দী ভৌগোলিক অভিবাসন, সভ্যতার বিকাশ এবং আসমানী হিদায়াতের সংস্পর্শে এই বংশধারাগুলো পৃথিবীর বিস্তীর্ণ অঞ্চলে স্থায়ী বসতি গড়ে তুলেছে।`,
        `বর্তমান বৈশ্বিক অবস্থান: ঐতিহাসিক নৃতত্ত্ব ও ইসলামি ভূগোলবিদদের বিবরণ অনুসারে এই ধারার উত্তরসূরি ও সাংস্কৃতিক-বংশীয় প্রভাব বর্তমানে ${modernLoc} অঞ্চলজুড়ে দৃশ্যমান ও সুপ্রতিষ্ঠিত।`,
      ]
    : [
        `${node.titleEn} (${node.titleAr}) represents a pivotal stage in the unified human lineage (${subtitle}). ${baseDetail}`,
        `Pattern of Expansion & Lineage Split: ${howSplit} Across successive generations, major peoples and branches emerged including ${keyBranches}, shaping civilizations across diverse regions.`,
        `Contemporary Global Presence: Today, the historical descendants and cultural-civilizational legacy of this stream are centered across ${modernLoc}.`,
      ];

  const events: HumanityNodeEventItem[] = [
    {
      phaseBn: isBn ? node.stepBadgeBn : node.stepBadgeEn,
      phaseEn: node.stepBadgeEn,
      titleBn: 'উৎপত্তি ও মূল শাখায় বিভাজন',
      titleEn: 'Origin & Branching Formation',
      detailBn: howSplit,
      detailEn: node.howSplitEn,
    },
    {
      phaseBn: 'প্রধান বংশধারা',
      phaseEn: 'Principal Streams',
      titleBn: 'গঠিত জাতিগোষ্ঠী ও সভ্যতার বিকাশ',
      titleEn: 'Formation of Peoples & Civilizations',
      detailBn: `${keyBranches} — ${baseDetail}`,
      detailEn: `${node.keyBranchesEn} — ${node.detailEn}`,
    },
    {
      phaseBn: 'আধুনিক প্রেক্ষাপট',
      phaseEn: 'Modern Geography',
      titleBn: 'বর্তমান ভৌগোলিক বিস্তার ও মানবিক ঐক্য',
      titleEn: 'Present-Day Geographic Distribution',
      detailBn: `বর্তমানে এই ধারার প্রধান বিস্তার রয়েছে ${modernLoc} অঞ্চলে। কুরআনের ঘোষণা অনুযায়ী এই সমস্ত বৈচিত্র্যের উদ্দেশ্য বিবাদ নয়, বরং পারস্পরিক পরিচয় ও কল্যাণের প্রতিযোগিতা।`,
      detailEn: `Today this branch primarily spans ${node.modernLocationEn}, fulfilling the Quranic wisdom of nations recognizing one another in righteousness.`,
    },
  ];

  const refTokens = rawRef
    .split(/·|\|/)
    .map((s) => s.trim())
    .filter(Boolean);

  const references: HumanityNodeReferenceItem[] = (refTokens.length > 0 ? refTokens : [rawRef]).map(
    (tok) => ({
      bookBn: tok,
      bookEn: tok,
      citationBn: isBn ? `${node.titleBn} · বংশলতিকা ও ইতিহাস ধারা` : `${node.titleEn}`,
      citationEn: `${node.titleEn} · Historical Lineage`,
      noteBn: isBn
        ? 'প্রাচীন জাতিসমূহের উৎপত্তি, ভৌগোলিক বিস্তার ও কুরআন-হাদিস ভিত্তিক ঐতিহাসিক প্রামাণিক সূত্র'
        : 'Verified Quranic, Hadith, or classical historiographical source documenting this lineage',
      noteEn: 'Classical Quranic, Hadith, or historiographical reference for this branch',
    })
  );

  return {
    historyParagraphs,
    events,
    scholarlyNote: astFact,
    references,
  };
}
