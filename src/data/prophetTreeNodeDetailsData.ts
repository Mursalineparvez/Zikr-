/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TreeNodeDetailedEvent {
  titleBn: string;
  titleEn: string;
  detailBn: string;
  detailEn: string;
}

export interface TreeAncestorNodeDetail {
  historyBn: string;
  historyEn: string;
  events: TreeNodeDetailedEvent[];
  scholarlyNoteBn?: string;
  scholarlyNoteEn?: string;
  referencesBn: string[];
  referencesEn: string[];
}

export const TREE_ANCESTOR_NODE_DETAILS: Record<string, TreeAncestorNodeDetail> = {
  hawwa: {
    historyBn: `বিবি হাওয়া (আ.) সমগ্র মানবজাতির আদি মাতা এবং প্রথম মানব ও নবী হযরত আদম (আ.)-এর সহধর্মিণী। মহান আল্লাহ সূরা নিসার শুরুতে ইরশাদ করেছেন: "হে মানবজাতি! তোমরা তোমাদের প্রতিপালককে ভয় করো, যিনি তোমাদের এক ব্যক্তি থেকে সৃষ্টি করেছেন এবং তা থেকে তাঁর স্ত্রী সৃষ্টি করেছেন, আর তাঁদের উভয় থেকে বহু নর-নারী ছড়িয়ে দিয়েছেন" (৪:১)। জান্নাতে আদম (আ.)-এর একাকীত্ব দূর করতে ও তাঁর জীবনসঙ্গী হিসেবে আল্লাহ তাঁকে সৃষ্টি করেন।\n\nজান্নাতের জীবনে শয়তানের প্ররোচনায় নিষিদ্ধ বৃক্ষের ফল ভক্ষণের পর উভয়ে অনুতপ্ত হয়ে আল্লাহর কাছে ক্ষমা প্রার্থনা করেন: "হে আমাদের প্রতিপালক! আমরা নিজেদের ওপর জুলুম করেছি; আপনি যদি আমাদের ক্ষমা না করেন ও দয়া না করেন, তবে অবশ্যই আমরা ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হব" (সূরা আ‘রাফ ৭:২৩)। আল্লাহ তাঁদের তাওবা কবুল করেন এবং পৃথিবীতে খিলাফতের দায়িত্ব পালনের জন্য প্রেরণ করেন।\n\nতাঁর গর্ভেই মানব ইতিহাসের প্রথম প্রজন্ম—কাবীল, হাবীল, হযরত শীস (আ.) ও তাঁদের সহোদরা ভগ্নিদের জন্ম হয়। হাবীলের মর্মান্তিক শাহাদাতের পর আল্লাহ শীস (আ.)-কে দান করে তাঁদের শোক দূর করেন।`,
    historyEn: `Lady Hawwa (Eve, AS) is the mother of all humanity and the beloved spouse of the first human and prophet, Adam (AS). Allah states in Surah An-Nisa (4:1) that He created humanity from a single soul and created from it its mate, spreading forth from the two countless men and women.\n\nIn Paradise, after being deceived by Shaytan into approaching the forbidden tree, both Adam and Hawwa turned immediately to Allah in sincere repentance (Quran 7:23). Allah forgave them and appointed them on earth to begin human civilization.\n\nThrough Hawwa (AS) were born Qabil, Habil, Prophet Shayth (AS), and the earliest generations of mankind, establishing the foundation of family, motherhood, and worship of the One Creator.`,
    events: [
      {
        titleBn: 'আদম (আ.)-এর জীবনসঙ্গী হিসেবে সৃষ্টি (সূরা নিসা ৪:১)',
        titleEn: 'Creation as Spouse of Adam (AS)',
        detailBn: 'জান্নাতে আদম (আ.)-এর প্রশান্তি ও সহচর হিসেবে আল্লাহ তাআলা তাঁকে সৃষ্টি করেন।',
        detailEn: 'Created by Allah so Adam (AS) might find tranquility and companionship.',
      },
      {
        titleBn: 'সম্মিলিত তাওবা ও ক্ষমালাভ (সূরা আ‘রাফ ৭:২৩)',
        titleEn: 'Sincere Repentance & Forgiveness',
        detailBn: 'নিষিদ্ধ বৃক্ষের পরীক্ষার পর আদম (আ.)-এর সাথে রবের দরবারে বিনীত ক্ষমা প্রার্থনা করে তাওবার আদর্শ স্থাপন করেন।',
        detailEn: 'Together with Adam (AS), uttered the timeless Quranic prayer of repentance (7:23).',
      },
      {
        titleBn: 'মানববংশের সূচনা ও শীস (আ.)-এর মাতা',
        titleEn: 'Mother of Humanity & Prophet Shayth (AS)',
        detailBn: 'পৃথিবীতে মানবজাতির প্রথম পরিবার গড়ে তোলেন এবং হযরত শীস (আ.)-কে লালন-পালন করেন।',
        detailEn: 'Nurtured the first human family on earth, including Prophet Shayth (AS).',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা নিসা ৪:১ · সূরা আ‘রাফ ৭:১৯–২৫ · সূরা ত্বাহা ২০:১১৭–১২৩',
      'ছহীহ বুখারী হা/৩৩৩১ · ছহীহ মুসলিম হা/১৪৬৮',
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — আদম ও হাওয়া (আ.) অধ্যায়',
    ],
    referencesEn: [
      'Holy Quran: Surah An-Nisa 4:1 · Al-A‘raf 7:19–25 · Taha 20:117–123',
      'Sahih al-Bukhari 3331 · Sahih Muslim 1468',
      'Al-Bidayah wan-Nihayah (Ibn Kathir)',
    ],
  },

  qabil: {
    historyBn: `কাবীল ছিলেন হযরত আদম (আ.)-এর পুত্রদের একজন, যাঁর এবং তাঁর ভাই হাবীলের ঐতিহাসিক ঘটনা পবিত্র কুরআনের সূরা মায়িদার ২৭ থেকে ৩১ নং আয়াতে মানবজাতির শিক্ষার জন্য বর্ণিত হয়েছে। উভয়েই আল্লাহর সন্তুষ্টির উদ্দেশ্যে কুরবানি পেশ করেছিলেন; কিন্তু হিংসা ও তাক্বওয়াহীনতার কারণে কাবীলের কুরবানি কবুল হয়নি, আর নেককার হাবীলের কুরবানি কবুল হয়।\n\nকাবীল ঈর্ষান্বিত হয়ে হাবীলকে হত্যার হুমকি দিলে হাবীল স্পষ্ট জানিয়ে দেন: "আল্লাহ কেবল মুত্তাকীদের (আল্লাহভীরুদের) কুরবানিই কবুল করেন; তুমি আমাকে হত্যা করতে হাত বাড়ালেও আমি তোমাকে হত্যা করতে হাত বাড়াব না" (৫:২৭–২৮)। তা সত্ত্বেও নফসের প্ররোচনায় কাবীল নিজ ভাই হাবীলকে হত্যা করে—যা পৃথিবীতে প্রথম অন্যায় হত্যাকাণ্ড।\n\nহত্যার পর মৃতদেহ কী করবে ভেবে দিশেহারা হলে আল্লাহ একটি কাক পাঠান, যে মাটি খুঁড়ে আরেকটি মৃত কাককে ঢেকে দেখায়। তা দেখে কাবীল অনুশোচনায় বলে ওঠে, "হায় আমার দুর্ভাগ্য! আমি কি এই কাকের মতোও হতে পারলাম না!"`,
    historyEn: `Qabil was a son of Adam (AS) whose confrontation with his righteous brother Habil is narrated in Surah Al-Maidah (5:27–31). When both brothers offered sacrifices to Allah, Habil’s sincere offering was accepted while Qabil’s was rejected.\n\nConsumed by envy, Qabil threatened to kill Habil. Despite Habil’s gentle reminder that Allah only accepts from the pious (Muttaqin), Qabil succumbed to his ego and committed the first unlawful murder on earth.\n\nAfterwards, Allah sent a crow scratching the earth to teach Qabil how to bury his brother’s body, leaving him overwhelmed with remorse.`,
    events: [
      {
        titleBn: 'দুই ভাইয়ের কুরবানি ও তাক্বওয়ার মানদণ্ড (৫:২৭)',
        titleEn: 'The Two Sacrifices (Quran 5:27)',
        detailBn: 'হাবীলের নিষ্ঠাপূর্ণ কুরবানি কবুল হয়, কিন্তু কাবীলের অমনোযোগী কুরবানি প্রত্যাখ্যাত হয়।',
        detailEn: 'Habil’s offering was accepted due to piety, while Qabil’s was rejected.',
      },
      {
        titleBn: 'পৃথিবীর প্রথম হত্যাকাণ্ড (৫:৩০)',
        titleEn: 'First Murder on Earth (Quran 5:30)',
        detailBn: 'ঈর্ষাবশত নিরপরাধ হাবীলকে হত্যা করে মানব ইতিহাসে প্রথম জুলুমের পাপ সূচনা করে।',
        detailEn: 'Driven by jealousy, Qabil took his brother’s life, initiating unlawful bloodshed.',
      },
      {
        titleBn: 'কাকের মাধ্যমে দাফনের শিক্ষা (৫:৩১)',
        titleEn: 'Lesson of Burial via the Crow (Quran 5:31)',
        detailBn: 'আল্লাহ একটি কাকের মাধ্যমে মৃতদেহ দাফনের নিয়ম দেখিয়ে দেন এবং কাবীল অনুতপ্ত হয়।',
        detailEn: 'Allah sent a crow digging the earth to show Qabil how to bury his brother.',
      },
    ],
    scholarlyNoteBn: 'ছহীহ বুখারী ও মুসলিমে রাসূলুল্লাহ (ﷺ) সতর্ক করেছেন: "যখনই কোনো মানুষ অন্যায়ভাবে নিহত হয়, তখন আদমের প্রথম পুত্র (হত্যাকারী)-এর ওপর সেই পাপের একটি অংশ বর্তায়; কারণ সেই প্রথম হত্যার প্রথা চালু করেছিল।"',
    scholarlyNoteEn: 'Sahih al-Bukhari (3335) & Muslim (1677) warn that a share of every unjust killing reverts to the first son of Adam who initiated murder.',
    referencesBn: [
      'আল-কুরআন: সূরা আল-মায়িদাহ ৫:২৭–৩১',
      'ছহীহ বুখারী হা/৩৩৩৫ · ছহীহ মুসলিম হা/১৬৭৭',
      'তাফসীরে ইবনে কাছীর (সূরা মায়িদাহ ৫:২৭–৩১)',
    ],
    referencesEn: [
      'Holy Quran: Surah Al-Maidah 5:27–31',
      'Sahih al-Bukhari 3335 · Sahih Muslim 1677',
      'Tafsir Ibn Kathir on 5:27–31',
    ],
  },

  habil: {
    historyBn: `হাবীল ছিলেন হযরত আদম (আ.)-এর মুত্তাকী, সৎ ও বিনয়ী পুত্র। সূরা মায়িদার (৫:২৭–৩০) বিবরণ অনুযায়ী তিনি ছিলেন আল্লাহর প্রতি গভীর ভয়ভীতি ও ইখলাসের অধিকারী। কুরবানির সময় তিনি নিজের পালের সবচেয়ে উৎকৃষ্ট ও সুস্থ দুম্বাটি আল্লাহর রাস্তায় উৎসর্গ করেছিলেন, যার ফলে আল্লাহ তাআলা আসমানি নিদর্শনের মাধ্যমে তাঁর কুরবানি কবুল করেন।\n\nকাবীল যখন হিংসার বশে তাঁকে হত্যার হুমকি দেয়, তখন হাবীল প্রতিহিংসায় লিপ্ত না হয়ে ইতিহাসের অন্যতম শ্রেষ্ঠ নৈতিক বাণী উচ্চারণ করেন: "নিশ্চয়ই আল্লাহ কেবল মুত্তাকীদের থেকেই কবুল করেন। তুমি আমাকে হত্যা করতে তোমার হাত প্রসারিত করলেও আমি তোমাকে হত্যা করতে হাত বাড়াব না; নিশ্চয়ই আমি বিশ্বজগতের প্রতিপালক আল্লাহকে ভয় করি" (৫:২৭–২৮)।\n\nহাবীল শান্তিপূর্ণ অবস্থান নিয়েই অন্যায় আক্রমণের শিকার হয়ে শাহাদাত বরণ করেন। পরবর্তীতে তাঁর শূন্যতা পূরণে আল্লাহ আদম (আ.)-কে হযরত শীস (আ.)-কে দান করেন।`,
    historyEn: `Habil was the righteous, God-fearing son of Prophet Adam (AS) immortalized in Surah Al-Maidah (5:27–29). When commanded to offer a sacrifice, Habil gladly offered his finest and healthiest animal out of sincere devotion, so Allah accepted his offering.\n\nWhen his brother Qabil threatened his life out of jealousy, Habil refused to retaliate with aggression, declaring: "Allah only accepts from the righteous. Even if you stretch out your hand against me to kill me, I will not stretch out my hand against you to kill you; indeed, I fear Allah, Lord of the worlds."\n\nHabil died an innocent martyr, becoming an eternal symbol of sincerity, taqwa, and restraint from bloodshed.`,
    events: [
      {
        titleBn: 'উৎকৃষ্ট ও ইখলাসপূর্ণ কুরবানি (৫:২৭)',
        titleEn: 'Sincere Sacrifice Accepted by Allah',
        detailBn: 'নিজের শ্রেষ্ঠ সম্পদ থেকে আল্লাহর সন্তুষ্টির জন্য কুরবানি দিয়ে কবুলিয়ত লাভ করেন।',
        detailEn: 'Offered the very best of his flock with sincerity, winning Allah’s acceptance.',
      },
      {
        titleBn: 'ফিতনা ও পাল্টা হত্যা পরিহারের আদর্শ (৫:২৮)',
        titleEn: 'Refusal to Initiate Violence',
        detailBn: 'নিজ ভাইয়ের ওপর আক্রমণ করতে অস্বীকার করে বিশ্বপ্রতিপালকের ভয়ের দৃষ্টান্ত স্থাপন করেন।',
        detailEn: 'Chose God-consciousness over retaliation even under threat of death.',
      },
      {
        titleBn: 'প্রথম নির্দোষ শাহাদাত',
        titleEn: 'First Innocent Martyr',
        detailBn: 'অন্যায় হত্যাকাণ্ডের শিকার হয়ে মানব ইতিহাসের প্রথম শহীদ হিসেবে পরিচিত হন।',
        detailEn: 'Became the first innocent victim of murder in human history.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আল-মায়িদাহ ৫:২৭–৩১',
      'তাফসীরে ইবনে কাছীর ও আল-বিদায়াহ ওয়ান-নিহায়াহ (১ম খণ্ড)',
    ],
    referencesEn: [
      'Holy Quran: Surah Al-Maidah 5:27–31',
      'Tafsir Ibn Kathir & Al-Bidayah wan-Nihayah, Vol. 1',
    ],
  },

  anoush: {
    historyBn: `আনূশ (أَنُوش) ছিলেন নবী হযরত শীস (আ.)-এর প্রিয় পুত্র এবং হযরত আদম (আ.)-এর নাতি। ইমাম তাবারী ও ইবনে কাছীরসহ সমস্ত ক্লাসিক্যাল ইসলামী ঐতিহাসিকদের মতে, হযরত শীস (আ.)-এর ইন্তেকালের পর আনূশ মানবজাতির নৈতিক ও আধ্যাত্মিক নেতৃত্ব গ্রহণ করেন এবং পিতার শেখানো তাওহীদ ও ৫০টি সহীফার শিক্ষা সংরক্ষণ করেন।\n\nতাঁরই পবিত্র বংশধারায় কাইনান, মাহলাঈল, আল-ইয়ারাদ এবং নবী হযরত ইদরীস (আ.) ও হযরত নূহ (আ.)-এর আগমন ঘটে।`,
    historyEn: `Anoush (Enos) was the righteous son of Prophet Shayth (AS) and grandson of Adam (AS). Classical historians such as Al-Tabari and Ibn Kathir note that after Shayth (AS), Anoush upheld pure monotheism and preserved the prophetic teachings handed down from Adam and Shayth (AS). From his son Qinan descended Mahalalel, Al-Yarad, Idris (AS), and Nuh (AS).`,
    events: [
      {
        titleBn: 'শীস (আ.)-এর উত্তরসূরি',
        titleEn: 'Heir to Prophet Shayth (AS)',
        detailBn: 'পিতা শীস (আ.)-এর পর আদম (আ.)-এর তাওহীদী বংশধারায় ৩য় প্রজন্মের নেতৃত্ব দেন।',
        detailEn: 'Carried forward the 3rd-generation monotheistic lineage after Shayth (AS).',
      },
      {
        titleBn: 'ইদরীস ও নূহ (আ.)-এর পূর্বপুরুষ',
        titleEn: 'Forefather of Idris & Nuh (AS)',
        detailBn: 'তাঁর পুত্র কাইনানের মাধ্যমে ইদরীস ও নূহ (আ.)-এর বংশধারা অগ্রসর হয়।',
        detailEn: 'Through his son Qinan continued the line leading to Idris and Nuh (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইমাম ইবনে কাছীর) — ১ম খণ্ড',
      'তারীখে তাবারী — প্রাচীন বংশলতিকা অধ্যায়',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir), Vol. 1',
      'Tarikh al-Tabari — Early Generations',
    ],
  },

  qinan: {
    historyBn: `কাইনান (قِينَان) ছিলেন আনূশের পুত্র এবং শীস ইবনে আদম (আ.)-এর পৌত্র। ইসলামী ইতিহাসে তিনি ৪র্থ প্রজন্মের তাওহীদপন্থী পূর্বপুরুষ হিসেবে পরিচিত, যিনি আদম ও শীস (আ.)-এর শরীয়তের ওপর জনগণকে সুসংগঠিত রেখেছিলেন এবং কাবীলের বিচ্যুত বংশধরদের প্রভাব থেকে মূল ধারাকে রক্ষা করেছিলেন।`,
    historyEn: `Qinan (Kenan) was the son of Anoush and grandson of Prophet Shayth (AS). In classical Islamic historiography, he represents the fourth generation preserving the worship of the One Creator before the spread of corruption.`,
    events: [
      {
        titleBn: '৪র্থ প্রজন্মের সংরক্ষক',
        titleEn: 'Fourth-Generation Patriarch',
        detailBn: 'আনূশের পর মানুষের মাঝে তাওহীদ ও আদম (আ.)-এর ওসীয়ত বজায় রাখেন।',
        detailEn: 'Maintained the monotheistic legacy transmitted through Anoush and Shayth (AS).',
      },
      {
        titleBn: 'মাহলাঈলের পিতা',
        titleEn: 'Father of Mahalalel',
        detailBn: 'তাঁর পুত্র মাহলাঈলের মাধ্যমে নবুয়তের পরবর্তী ধারা প্রবাহিত হয়।',
        detailEn: 'Fathered Mahalalel in the direct line toward Idris and Nuh (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ১ম খণ্ড',
      'তারীখে তাবারী · তাফসীরে কুরতুবী',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir), Vol. 1',
      'Tarikh al-Tabari',
    ],
  },

  mahalalel: {
    historyBn: `মাহলাঈল (مَهْلَائِيل) ছিলেন কাইনানের পুত্র এবং হযরত ইদরীস (আ.)-এর পিতামহ (দাদা)। প্রাচীন ইতিহাসবিদদের বর্ণনা অনুযায়ী তাঁর যুগে মানববসতি বিস্তৃত হতে থাকে এবং তিনি মানুষকে ন্যায়নীতি ও আল্লাহর একত্ববাদের ওপর একত্রিত রাখার চেষ্টা করেন। তাঁর পুত্র আল-ইয়ারাদের ঘরেই জন্ম নেন নবী হযরত ইদরীস (আ.)।`,
    historyEn: `Mahalalel was the son of Qinan and grandfather of Prophet Idris (AS). Classical Muslim historians note that during his era human settlements expanded across regions while he upheld the monotheistic covenant of his forefathers.`,
    events: [
      {
        titleBn: '৫ম প্রজন্মের নেতা ও ইদরীস (আ.)-এর দাদা',
        titleEn: 'Fifth Generation & Grandfather of Idris (AS)',
        detailBn: 'কাইনানের পর বংশধারার নেতৃত্ব দেন এবং আল-ইয়ারাদের পিতা হিসেবে ইদরীস (আ.)-এর পিতামহ হন।',
        detailEn: 'Father of Al-Yarad and grandfather of Prophet Idris (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ১ম খণ্ড',
      'তারীখে তাবারী · আল-কামিল ফিত-তারীখ (ইবনুল আছীর)',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir), Vol. 1',
      'Tarikh al-Tabari · Al-Kamil (Ibn al-Athir)',
    ],
  },

  al_yarad: {
    historyBn: `আল-ইয়ারাদ বা ইয়ারিদ (الْيَارِد) ছিলেন মাহলাঈলের পুত্র এবং হযরত ইদরীস (আ.)-এর সম্মানিত পিতা। ইসলামী ইতিহাস অনুযায়ী তাঁর জীবদ্দশায় কাবীলের বংশধরদের মধ্য থেকে মূর্খতা ও অনৈতিকতা বৃদ্ধি পেতে শুরু করলে আল্লাহ তাআলা তাঁর পুত্র ইদরীস (আ.)-কে (আখনূখ ইবনে ইয়ারিদ) নবুয়ত ও ৩০টি সহীফা দান করে মানবজাতির সংস্কারে প্রেরণ করেন।`,
    historyEn: `Al-Yarad (Jared) was the son of Mahalalel and the father of Prophet Idris (AS). Classical histories record him as the sixth-generation link between Prophet Adam (AS) and Prophet Idris (AS), raising his son in devotion to Allah as societal corruption began to emerge elsewhere.`,
    events: [
      {
        titleBn: '৬ষ্ঠ প্রজন্ম ও ইদরীস (আ.)-এর পিতা',
        titleEn: 'Father of Prophet Idris (AS)',
        detailBn: 'ইদরীস ইবনে ইয়ারিদ (আ.)-এর পিতা হিসেবে প্রসিদ্ধ এবং আদম (আ.)-এর সাথে নবুয়তী বংশধারার সেতুবন্ধন।',
        detailEn: 'Known in classical sources as the father of Idris ibn Yarad (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ইদরীস (আ.) অধ্যায়',
      'তারীখে তাবারী — ১ম খণ্ড',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) — Chapter on Idris (AS)',
      'Tarikh al-Tabari',
    ],
  },

  mattushalah: {
    historyBn: `মাতূশালাখ (مَتُّوشَلَح) ছিলেন নবী হযরত ইদরীস (আ.)-এর পুত্র এবং হযরত নূহ (আ.)-এর দাদা। প্রাচীন ইতিহাস ও তাফসীর গ্রন্থে তাঁকে প্রাক-প্লাবন যুগের অন্যতম দীর্ঘায়ু, নেককার ও ইদরীস (আ.)-এর জ্ঞানের উত্তরসূরি হিসেবে উল্লেখ করা হয়েছে। ইদরীস (আ.) আসমানে উত্তোলিত হওয়ার আগে তিনি পুত্র মাতূশালাখকে তাওহীদের ওসীয়ত করে যান।`,
    historyEn: `Mattushalah (Methuselah) was the son of Prophet Idris (AS) and grandfather of Prophet Nuh (AS). Classical Muslim historians mention him as a righteous patriarch of immense longevity who transmitted his father Idris’s prophetic wisdom toward Nuh’s generation.`,
    events: [
      {
        titleBn: 'ইদরীস (আ.)-এর পুত্র ও ওসীয়তের ধারক',
        titleEn: 'Son & Heir of Prophet Idris (AS)',
        detailBn: 'পিতা ইদরীস (আ.)-এর শিক্ষা, নৈতিকতা ও আসমানি সহীফার বিধান সংরক্ষণ করেন।',
        detailEn: 'Preserved the monotheistic teachings entrusted to him by Prophet Idris (AS).',
      },
      {
        titleBn: 'নূহ (আ.)-এর পিতামহ',
        titleEn: 'Grandfather of Prophet Nuh (AS)',
        detailBn: 'তাঁর পুত্র লামিকের মাধ্যমে হযরত নূহ (আ.)-এর আগমন ঘটে।',
        detailEn: 'Through his son Lamick came the great Messenger Prophet Nuh (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — নূহ (আ.) অধ্যায়',
      'তারীখে তাবারী · কাসাসুল আম্বিয়া',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) — Nuh (AS) Chapter',
      'Tarikh al-Tabari',
    ],
  },

  lamick: {
    historyBn: `লামিক (لَامِك) ছিলেন মাতূশালাখের পুত্র, হযরত ইদরীস (আ.)-এর পৌত্র এবং উলুল আযম রাসূল হযরত নূহ (আ.)-এর পিতা। তাঁর যুগে সৎপুরুষদের (ওয়াদ্দ, সুওয়া‘, ইয়াগুছ, ইয়াঊক ও নাসর) মৃত্যুর পর শয়তানের ধোঁকায় সমাজে প্রথমবারের মতো মূর্তিপূজার সূত্রপাত ঘটে (ছহীহ বুখারী হা/৪৯২০)। এমন শিরকপূর্ণ পরিবেশে আল্লাহ তাঁর পুত্র নূহ (আ.)-কে প্রথম রাসূল হিসেবে প্রেরণ করেন।`,
    historyEn: `Lamick (Lamech) was the son of Mattushalah and father of Prophet Nuh (AS). During his era, humanity began sliding from the veneration of deceased pious elders into outright idol worship—prompting Allah to send his son Nuh (AS) as the first Messenger to mankind.`,
    events: [
      {
        titleBn: 'ইদরীস (আ.) ও নূহ (আ.)-এর মধ্যবর্তী সংযোগ',
        titleEn: 'Bridge Between Idris & Nuh (AS)',
        detailBn: 'পিতা মাতূশালাখের পর তাওহীদের উত্তরাধিকার বহন করে নূহ (আ.)-এর পিতা হন।',
        detailEn: 'Linked the household of Prophet Idris (AS) directly to Prophet Nuh (AS).',
      },
      {
        titleBn: 'প্রাক-প্লাবন সমাজের অবক্ষয়কাল',
        titleEn: 'Pre-Flood Era',
        detailBn: 'সমাজে শিরক ও মূর্তিপূজা শুরু হওয়ার সন্ধিক্ষণে আল্লাহর তাওহীদী ধারা রক্ষা করেন।',
        detailEn: 'Upheld monotheism as idolatry began emerging before Nuh’s mission.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৪৯২০ (মূর্তিপূজার সূচনা)',
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) · তারীখে তাবারী',
    ],
    referencesEn: [
      'Sahih al-Bukhari 4920',
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  yam: {
    historyBn: `ইয়াম বা কানআন (يَام / كَنْعَان) ছিলেন হযরত নূহ (আ.)-এর সেই অবাধ্য পুত্র, যে পিতার দাওয়াত প্রত্যাখ্যান করে মহাপ্লাবনের দিন নৌকায় আরোহণ করতে অস্বীকার করেছিল। সূরা হূদে (১১:৪২–৪৬) এই মর্মস্পর্শী ঘটনা বর্ণিত হয়েছে। প্রলয়ংকরী ঢেউয়ের মাঝে নূহ (আ.) পিতৃস্নেহে ডাক দিলেন: "হে বৎস! আমাদের সাথে আরোহণ করো এবং কাফেরদের অন্তর্ভুক্ত হয়ো না।" কিন্তু সে দম্ভভরে জবাব দিল: "আমি এমন এক পাহাড়ে আশ্রয় নেব যা আমাকে পানি থেকে বাঁচাবে!"\n\nনূহ (আ.) বললেন, "আজ আল্লাহর আযাব থেকে বাঁচানোর কেউ নেই, কেবল তিনি যাঁর প্রতি দয়া করেন।" মুহূর্তেই বিশাল ঢেউ উভয়ের মাঝে আড়াল তৈরি করল এবং সে নিমজ্জিতদের অন্তর্ভুক্ত হলো।\n\nনূহ (আ.) রবের কাছে ফরিয়াদ করলে আল্লাহ জানিয়ে দেন: "হে নূহ! সে তোমার পরিবারভুক্ত নয় (অর্থাৎ ঈমানের সূত্রে নাজাতপ্রাপ্ত পরিজন নয়); নিশ্চয়ই সে অসৎ কর্মশীল।"`,
    historyEn: `Yam (also recorded as Kan‘an) was the unbelieving son of Prophet Nuh (AS) whose tragic refusal is narrated in Surah Hud (11:42–46). When the Great Flood surged, Nuh (AS) pleaded tenderly with him to board the Ark rather than remain with the disbelievers.\n\nRefusing in pride, he declared he would climb a mountain for safety—only to be swept away by a towering wave. When Nuh (AS) appealed for him as family, Allah established the eternal principle that true spiritual kinship rests on faith and righteous conduct, not blood alone (11:46).`,
    events: [
      {
        titleBn: 'নূহ (আ.)-এর স্নেহময় আহ্বান প্রত্যাখ্যান (১১:৪২–৪৩)',
        titleEn: 'Rejection of the Ark (Quran 11:42–43)',
        detailBn: 'নৌকায় ওঠার দাওয়াত অমান্য করে পার্বত্য আশ্রয়ের ওপর ভরসা করে প্লাবনে ডুবে মারা যায়।',
        detailEn: 'Trusted a mountain over Allah’s Ark of salvation and drowned in the Flood.',
      },
      {
        titleBn: 'ঈমানই প্রকৃত বংশ ও পরিচয় (১১:৪৫–৪৬)',
        titleEn: 'Faith Over Bloodline (Quran 11:45–46)',
        detailBn: 'কুফর ও অসৎ কর্মের কারণে নবী-পুত্র হয়েও আযাব থেকে রক্ষা পায়নি—যা কিয়ামত পর্যন্ত বড় শিক্ষা।',
        detailEn: 'Established that kinship to a prophet cannot save one who rejects faith.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা হূদ ১১:৪২–৪৬',
      'তাফসীরে ইবনে কাছীর ও তাবারী (১১:৪২–৪৬)',
    ],
    referencesEn: [
      'Holy Quran: Surah Hud 11:42–46',
      'Tafsir Ibn Kathir & Tafsir al-Tabari on 11:42–46',
    ],
  },

  arfakhshad: {
    historyBn: `আর্ফাখশাদ (أَرْفَخْشَذ) ছিলেন নূহ (আ.)-এর জ্যেষ্ঠ পুত্র সাম (আ.)-এর সন্তান। প্লাবন-পরবর্তী যুগে তাঁর বংশধারা থেকেই শালাখ ও নবী হযরত হূদ (আ.)-এর জন্ম হয় এবং পরবর্তীতে খলীলুল্লাহ ইবরাহীম (আ.), ইসমাঈল (আ.), ইসহাক্ব (আ.), বনী ইসরাঈলের নবীগণ ও শেষনবী মুহাম্মাদ (ﷺ)-এর পবিত্র বংশলতিকা বিস্তৃত হয়।`,
    historyEn: `Arfakhshad (Arphaxad) was the son of Sam ibn Nuh (AS). Following the Great Flood, his lineage gave rise to Shalikh, Prophet Hud (AS), Prophet Ibrahim (AS), and all subsequent Israelite and Ishmaelite prophets.`,
    events: [
      {
        titleBn: 'সাম ইবনে নূহ-এর মূল ধারা',
        titleEn: 'Main Line of Sam ibn Nuh',
        detailBn: 'মহাপ্লাবনের পর ইবরাহীম (আ.) ও শেষনবী (ﷺ)-এর পূর্বপুরুষের মূল সেতু।',
        detailEn: 'Direct post-Flood link connecting Sam ibn Nuh to Hud (AS) and Ibrahim (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ১ম খণ্ড',
      'তারীখে তাবারী · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  eram: {
    historyBn: `ইরাম (إِرَم) ছিলেন সাম ইবনে নূহ-এর পুত্র। তাঁর বংশধারা থেকেই দক্ষিণ আরবের শক্তিশালী প্রাচীন "আদ" জাতি (আউসের মাধ্যমে) এবং উত্তর-পশ্চিম আরবের পাথর-খোদাইকারী "সামূদ" জাতি (কাসীরের মাধ্যমে) গঠিত হয়। পবিত্র কুরআনের সূরা ফাজরে (৮৯:৬–৮) আল্লাহ ইরাম ও আদ জাতির প্রকাণ্ড স্তম্ভবিশিষ্ট নগরীর কথা স্মরণ করিয়েছেন: "তুমি কি দেখোনি তোমার রব আদ জাতির সাথে—সুউচ্চ স্তম্ভবিশিষ্ট ইরামের সাথে কীরূপ আচরণ করেছেন!"`,
    historyEn: `Eram (Iram) was a son of Sam ibn Nuh whose descendants formed the great ancient Arab civilizations of ‘Ad and Thamud. Surah Al-Fajr (89:6–8) explicitly references "Iram of lofty pillars" as a reminder of how Allah humbled mighty nations when they grew arrogant.`,
    events: [
      {
        titleBn: 'আদ ও সামূদ জাতির মূল পূর্বপুরুষ',
        titleEn: 'Forefather of ‘Ad & Thamud',
        detailBn: 'তাঁর দুই শাখা থেকে হূদ (আ.)-এর আদ জাতি এবং ছালেহ (আ.)-এর সামূদ জাতির উদ্ভব।',
        detailEn: 'Both ancient civilizations of ‘Ad and Thamud branched from his descendants.',
      },
      {
        titleBn: 'সূরা ফাজরে ইরামের উল্লেখ (৮৯:৭)',
        titleEn: 'Mentioned in Surah Al-Fajr (89:7)',
        detailBn: 'সুউচ্চ প্রাসাদ ও স্তম্ভের সভ্যতা "ইরাম যাতুল ইমাদ" হিসেবে কুরআনে উপমাপ্রাপ্ত।',
        detailEn: 'Quran 89:7 highlights "Iram of lofty pillars" as a warning against pride.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আল-ফাজর ৮৯:৬–৯',
      'তাফসীরে ইবনে কাছীর (৮৯:৬–৯) · আল-বিদায়াহ ওয়ান-নিহায়াহ',
    ],
    referencesEn: [
      'Holy Quran: Surah Al-Fajr 89:6–9',
      'Tafsir Ibn Kathir on 89:6–9',
    ],
  },

  kasir: {
    historyBn: `কাসীর বা জাছির (كَاثِير) ছিলেন ইরাম ইবনে সামের পুত্র এবং প্রাচীন আরবের সামূদ জাতির পিতা। তাঁর বংশধররাই পরবর্তীতে আল-হিজর (মাদায়েনে ছালেহ) অঞ্চলে বসতি স্থাপন করে, যেখানে আল্লাহ হযরত ছালেহ (আ.)-কে উষ্ট্রীর মু‘জিযাসহ প্রেরণ করেন।`,
    historyEn: `Kasir (Gether) was a son of Eram ibn Sam and the direct ancestor of the ancient Thamud nation, to whom Prophet Salih (AS) was later sent in Al-Hijr.`,
    events: [
      {
        titleBn: 'সামূদ জাতির পিতৃধারা',
        titleEn: 'Ancestor of the People of Thamud',
        detailBn: 'ইরাম ইবনে সাম থেকে সামূদ জাতি পর্যন্ত ঐতিহাসিক বংশ-সংযোগ।',
        detailEn: 'Genealogical bridge between Eram ibn Sam and the Thamud tribe.',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ছালেহ (আ.) অধ্যায়',
      'তারীখে তাবারী',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  shalikh: {
    historyBn: `শালাখ বা শালিখ (شَالِخ) ছিলেন আর্ফাখশাদের পুত্র এবং নবী হযরত হূদ বা আবির (আ.)-এর পিতা। ইবরাহীম (আ.) ও শেষনবী মুহাম্মাদ (ﷺ)-এর প্রামাণিক পূর্বপুরুষদের তালিকায় তিনি এক গুরুত্বপূর্ণ ধাপ।`,
    historyEn: `Shalikh (Shelah) was the son of Arfakhshad and father of Prophet Hud / Eber (AS), standing directly in the ancestral chain leading to Prophet Ibrahim (AS).`,
    events: [
      {
        titleBn: 'হূদ (আ.)-এর পিতা',
        titleEn: 'Father of Prophet Hud / Eber (AS)',
        detailBn: 'আর্ফাখশাদ ও হূদ (আ.)-এর মধ্যবর্তী প্রজন্ম হিসেবে ইসলামী ইতিহাসে স্বীকৃত।',
        detailEn: 'Recognized in classical historiography as the son of Arfakhshad and father of Hud (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ১ম খণ্ড',
      'তারীখে তাবারী · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  owa: {
    historyBn: `আউস বা উস (عُوص) ছিলেন ইরাম ইবনে সামের পুত্র এবং আদ জাতির জনক আদ-এর পিতা। তাঁর বংশধরেরা দক্ষিণ আরবের আহকাফ (বালুময় উপত্যকা, ইয়েমেন-ওমান সীমান্ত) অঞ্চলে শক্তিশালী বসতি গড়ে তোলে।`,
    historyEn: `Owa (‘Us) was the son of Eram ibn Sam and father of ‘Ad, whose descendants inhabited the sandy region of Al-Ahqaf in Southern Arabia.`,
    events: [
      {
        titleBn: 'আদ জাতির বংশমূল',
        titleEn: 'Root of the Tribe of ‘Ad',
        detailBn: 'ইরাম ইবনে সাম থেকে আদ জাতি গঠনের মধ্যবর্তী পূর্বপুরুষ।',
        detailEn: 'Direct ancestor connecting Eram ibn Sam to the tribe of ‘Ad.',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — হূদ (আ.) অধ্যায়',
      'তাফসীরে তাবারী',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tafsir al-Tabari',
    ],
  },

  aad_nation: {
    historyBn: `আদ জাতি ছিল মহাপ্লাবন-পরবর্তী পৃথিবীর অন্যতম শক্তিশালী ও সমৃদ্ধিশালী আরব জাতি (আউস → আদ)। তারা দক্ষিণ আরবের "আহকাফ" অঞ্চলে বিশাল সুউচ্চ স্তম্ভবিশিষ্ট প্রাসাদ নির্মাণ করত এবং অসাধারণ দৈহিক শক্তির অধিকারী ছিল। শক্তির দম্ভে তারা মূর্তিপূজা শুরু করে ও দুর্বলদের ওপর জুলুম চালায়।\n\nতাদের নিজেদেরই এক সম্ভ্রান্ত পরিবারের সন্তান হযরত হূদ (আ.)-কে আল্লাহ তাআলা তাওহীদের দাওয়াত নিয়ে প্রেরণ করেন। কিন্তু অহংকারী আদ জাতি জবাব দেয়: "আমাদের চেয়ে অধিক শক্তিশালী আর কে আছে?" (সূরা ফুসসিলাত ৪১:১৫)। পরিশেষে সাত রাত ও আট দিনব্যাপী ভয়ংকর প্রলয়ংকরী ঝড়বায়ুর মাধ্যমে আল্লাহ এই উদ্ধত জাতিকে ধ্বংস করেন এবং হূদ (আ.) ও মুমিনদের রক্ষা করেন।`,
    historyEn: `The people of ‘Ad were among the mightiest post-Flood Arab civilizations, residing in Al-Ahqaf (Southern Arabia) and famous for towering pillared structures and immense physical strength. Growing arrogant, they turned to idolatry and asked: "Who is mightier than us in strength?" (Quran 41:15).\n\nAllah sent their kinsman Prophet Hud (AS) to call them back to Tawhid and justice. When they persisted in stubborn disbelief, Allah destroyed the arrogant oppressors with a roaring wind lasting seven nights and eight days (69:6–8), saving Hud (AS) and the believers.`,
    events: [
      {
        titleBn: 'সুউচ্চ প্রাসাদ ও অহংকার (২৬:১২৮–১৩০, ৪১:১৫)',
        titleEn: 'Towering Monuments & Arrogance',
        detailBn: 'দৈহিক শক্তি ও স্থাপত্যের দম্ভে তারা স্রষ্টার একত্ববাদ ভুলে শিরকে লিপ্ত হয়।',
        detailEn: 'Boasted of unmatched physical might while rejecting Allah’s messengers.',
      },
      {
        titleBn: 'সাত রাত আট দিনের ঝড়ে ধ্বংস (৬৯:৬–৮)',
        titleEn: 'Destruction by Roaring Wind (69:6–8)',
        detailBn: 'হূদ (আ.)-এর সতর্কবার্তা অমান্য করায় প্রচণ্ড ঘূর্ণিঝড়ে নিশ্চিহ্ন হয়।',
        detailEn: 'Swept away by an unrelenting windstorm for seven nights and eight days.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আ‘রাফ ৭:৬৫–৭২ · সূরা হূদ ১১:৫০–৬০ · সূরা শু‘আরা ২৬:১২৩–১৪০ · সূরা ফুসসিলাত ৪১:১৫ · সূরা হাক্কাহ ৬৯:৬–৮',
      'তাফসীরে ইবনে কাছীর · আল-বিদায়াহ ওয়ান-নিহায়াহ',
    ],
    referencesEn: [
      'Holy Quran: 7:65–72 · 11:50–60 · 26:123–140 · 41:15 · 69:6–8',
      'Tafsir Ibn Kathir',
    ],
  },

  thamud_nation: {
    historyBn: `আদ জাতির ধ্বংসের পর উত্তর-পশ্চিম আরবের "আল-হিজর" (বর্তমান মাদায়েনে ছালেহ) অঞ্চলে গড়ে ওঠে সামূদ জাতি। তারা পাহাড়ের পাথর কেটে সুরম্য প্রাসাদ ও ঘরবাড়ি নির্মাণ করত। কিন্তু সময়ের সাথে তারাও মূর্তিপূজা ও অহংকারে ডুবে যায়।\n\nআল্লাহ তাদের নিকট হযরত ছালেহ (আ.)-কে প্রেরণ করেন এবং তাদেরই দাবিতে পাথরের ভেতর থেকে এক অলৌকিক গর্ভবতী উষ্ট্রী বের করে দেন। পানির পালা নির্ধারিত থাকা সত্ত্বেও দুষ্ট নেতারা ষড়যন্ত্র করে সেই উষ্ট্রীকে হত্যা করে। তিন দিনের অবকাশ শেষে এক ভয়ংকর আসমানি গর্জনে (সায়হা) ও ভূমিকম্পে সামূদ জাতি নিজ গৃহে মুখ থুবড়ে পড়ে ধ্বংস হয়।`,
    historyEn: `After ‘Ad, the civilization of Thamud flourished in Al-Hijr (northwestern Arabia), famed for carving intricate homes out of solid mountain rock. When they fell into idolatry, Allah sent Prophet Salih (AS) and brought forth a miraculous She-Camel from rock as an unmistakable sign.\n\nRebellious leaders hamstrung the She-Camel and defied Allah’s warning. After three days’ respite, a thunderous heavenly blast (Sayhah) and quake struck them lifeless inside their rock-carved homes (Quran 7:73–79; 11:61–68).`,
    events: [
      {
        titleBn: 'পাহাড় কেটে প্রাসাদ নির্মাণ ও উষ্ট্রীর পরীক্ষা',
        titleEn: 'Rock-Carved Dwellings & She-Camel Sign',
        detailBn: 'ছালেহ (আ.)-এর মু‘জিযা হিসেবে পাথর থেকে বের হওয়া উষ্ট্রীকে অবাধ্যতায় হত্যা করে।',
        detailEn: 'Witnessed the miraculous She-Camel yet slew her out of defiance.',
      },
      {
        titleBn: 'তিন দিন পর আসমানি গর্জনে ধ্বংস (১১:৬৫–৬৭)',
        titleEn: 'Divine Blast After Three Days',
        detailBn: 'উষ্ট্রী হত্যার তিন দিন পর ভয়ংকর নিনাদে পুরো অবাধ্য জাতি ধ্বংস হয়ে যায়।',
        detailEn: 'Struck by a devastating heavenly blast three days after their crime.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আ‘রাফ ৭:৭৩–৭৯ · সূরা হূদ ১১:৬১–৬৮ · সূরা হিজর ১৫:৮০–৮৪ · সূরা শামস ৯১:১১–১৫',
      'ছহীহ বুখারী হা/৩৩৭৮–৩৩৮১ · তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: [
      'Holy Quran: 7:73–79 · 11:61–68 · 15:80–84 · 91:11–15',
      'Sahih al-Bukhari 3378–3381 · Tafsir Ibn Kathir',
    ],
  },

  falikh: {
    historyBn: `ফালিখ (فَالِخ) ছিলেন নবী হযরত হূদ বা আবির (আ.)-এর পুত্র এবং খলীলুল্লাহ ইবরাহীম (আ.)-এর সরাসরি পূর্বপুরুষ। আদ জাতির ধ্বংসের পরবর্তী যুগে তিনি তাওহীদের ধারা বজায় রাখেন এবং তাঁর পুত্র রাউ-এর মাধ্যমে এই বংশলতিকা মেসোপটেমিয়ায় বিস্তৃত হয়।`,
    historyEn: `Falikh (Peleg) was the son of Hud/Eber (AS) and father of Rau, standing in the verified post-Hud genealogical line leading directly to Prophet Ibrahim (AS).`,
    events: [
      {
        titleBn: 'হূদ (আ.) থেকে ইবরাহীম (আ.) ধারার সূচনা',
        titleEn: 'Post-Hud Abrahamic Link',
        detailBn: 'হূদ (আ.)-এর পুত্র হিসেবে রাউ, সারূখ ও নাহূর হয়ে ইবরাহীম (আ.)-এর পূর্বপুরুষ।',
        detailEn: 'First generation after Hud (AS) along the direct ancestral path to Ibrahim (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) · তারীখে তাবারী',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  rau: {
    historyBn: `রাউ বা রা‘ঊ (رَاعُو) ছিলেন ফালিখের পুত্র এবং সারূখের পিতা। ইবরাহীম (আ.)-এর পূর্ববর্তী প্রজন্ম হিসেবে তিনি প্রাচীন মেসোপটেমিয়া অঞ্চলে বংশধারা বজায় রাখেন।`,
    historyEn: `Rau (Reu) was the son of Falikh and father of Sarukh, serving as an ancestral link between Hud (AS) and Ibrahim (AS).`,
    events: [
      {
        titleBn: 'ফালিখের পুত্র ও সারূখের পিতা',
        titleEn: 'Ancestral Link to Sarukh',
        detailBn: 'আদি আরব-মেসোপটেমিয়া যুগের বংশলতিকার অংশ।',
        detailEn: 'Part of the early ancestral bridge leading toward Prophet Ibrahim (AS).',
      },
    ],
    referencesBn: ['আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) · তারীখে তাবারী'],
    referencesEn: ['Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari'],
  },

  sarukh: {
    historyBn: `সারূখ (سَارُوخ) ছিলেন রাউ-এর পুত্র এবং নাহূরের পিতা। প্রাচীন ইতিহাস অনুযায়ী তাঁর যুগে মেসোপটেমীয় সমাজে নক্ষত্র ও মূর্তিপূজার প্রসার ঘটতে থাকে, আর তাঁর পুত্র নাহূরের বংশেই খলীলুল্লাহ ইবরাহীম (আ.)-এর আবির্ভাবের ক্ষেত্র প্রস্তুত হয়।`,
    historyEn: `Sarukh (Serug) was the son of Rau and father of Nahur in Mesopotamia, standing just three generations before Prophet Ibrahim (AS).`,
    events: [
      {
        titleBn: 'মেসোপটেমীয় যুগের পূর্বপুরুষ',
        titleEn: 'Forefather in Mesopotamia',
        detailBn: 'রাউ-এর পুত্র ও নাহূরের পিতা হিসেবে ইবরাহীম (আ.)-এর বংশসূত্রে স্থান পেয়েছেন।',
        detailEn: 'Son of Rau and grandfather of Aazar in the ancestral chain of Ibrahim (AS).',
      },
    ],
    referencesBn: ['আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) · তারীখে তাবারী'],
    referencesEn: ['Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari'],
  },

  nahur: {
    historyBn: `নাহূর (نَاحُور) ছিলেন সারূখের পুত্র এবং ইবরাহীম (আ.)-এর পিতা/অভিভাবক আযরের (তারিখ) পিতা। ব্যাবিলন ও হারান অঞ্চলের প্রাচীন ইতিহাসে তাঁকে ইবরাহীম (আ.)-এর দাদা হিসেবে উল্লেখ করা হয়।`,
    historyEn: `Nahur (Nahor) was the son of Sarukh and grandfather of Prophet Ibrahim (AS) in classical Islamic historiography.`,
    events: [
      {
        titleBn: 'ইবরাহীম (আ.)-এর পিতামহ',
        titleEn: 'Grandfather of Prophet Ibrahim (AS)',
        detailBn: 'আযরের পিতা হিসেবে খলীলুল্লাহ ইবরাহীম (আ.)-এর নিকটতম পূর্বপুরুষদের একজন।',
        detailEn: 'Father of Aazar/Tarikh and grandfather of Khalilullah Ibrahim (AS).',
      },
    ],
    referencesBn: ['আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) · তারীখে তাবারী'],
    referencesEn: ['Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari'],
  },

  azar: {
    historyBn: `আযর (آزَر) ছিলেন হযরত ইবরাহীম (আ.)-এর পিতা (মতান্তরে পিতার নাম তারিখ ও উপাধি আযর, অথবা চাচা যিনি অভিভাবক ছিলেন)। পবিত্র কুরআনের সূরা আনআম (৬:৭৪), সূরা মারইয়াম (১৯:৪১–৪৮) ও সূরা তাওবাহয় (৯:১১৪) তাঁর ও ইবরাহীম (আ.)-এর হৃদয়স্পর্শী সংলাপ বর্ণিত হয়েছে।\n\nআযর নিজেই মূর্তি খোদাই করত এবং নমরূদের শিরকপূর্ণ সমাজের পূজারী ছিল। ইবরাহীম (আ.) অত্যন্ত কোমল ভাষায় "ইয়া আবাতি" (হে আমার আব্বা!) বলে ডাক দিয়ে মূর্তিপূজা ত্যাগের আহ্বান জানান। কিন্তু আযর ক্রুদ্ধ হয়ে পাথর মেরে তাড়িয়ে দেওয়ার হুমকি দেয়। ইবরাহীম (আ.) প্রথমে তাঁর ক্ষমা প্রার্থনার ওয়াদা করলেও, পরে যখন স্পষ্ট হয়ে গেল যে সে আল্লাহর শত্রু অবস্থায় শিরকের ওপর অটল, তখন সূরা তাওবাহ (৯:১১৪) অনুযায়ী ইবরাহীম (আ.) তার সাথে সম্পর্ক ছিন্ন করেন।`,
    historyEn: `Aazar is named in the Quran (6:74) as the father/guardian of Prophet Ibrahim (AS) who carved and worshiped idols in Babylon. Across Surahs Al-An‘am (6:74), Maryam (19:41–48), and Al-Mumtahanah (60:4), the Quran preserves Ibrahim’s deeply respectful yet firm calls inviting Aazar to abandon lifeless idols.\n\nWhen Aazar threatened to stone him, Ibrahim still promised to pray for him—until it became unmistakable that Aazar died an enemy of Allah, upon which Ibrahim disassociated from his disbelief (9:114).`,
    events: [
      {
        titleBn: 'মূর্তি নির্মাণ ও শিরকের বিরোধিতা (৬:৭৪, ১৯:৪২)',
        titleEn: 'Idol Carving & Ibrahim’s Gentle Call',
        detailBn: 'আযর মূর্তি তৈরি ও পূজা করত; ইবরাহীম (আ.) পরম আদবের সাথে তাওহীদের দাওয়াত দেন।',
        detailEn: 'Ibrahim (AS) addressed him with utmost kindness while firmly rejecting idol worship.',
      },
      {
        titleBn: 'ক্ষমা প্রার্থনা ও চূড়ান্ত বিচ্ছিন্নতা (৯:১১৪)',
        titleEn: 'Disassociation Upon Persistence in Shirk',
        detailBn: 'শিরকের ওপর অটল ও আল্লাহর শত্রু প্রমাণিত হওয়ার পর ইবরাহীম (আ.) তার জন্য ক্ষমা প্রার্থনা ত্যাগ করেন।',
        detailEn: 'Once his enmity to Allah became clear, Ibrahim (AS) disassociated from him.',
      },
    ],
    scholarlyNoteBn: 'ছহীহ বুখারীতে (হা/৩৩৫০) বর্ণিত আছে, কিয়ামতের দিন ইবরাহীম (আ.) আযরকে ধূলিমলিন অবস্থায় দেখে রবের কাছে সুপারিশ করতে চাইবেন, কিন্তু কাফেরের জন্য জান্নাত হারাম হওয়ায় তার মুক্তির কোনো উপায় থাকবে না।',
    scholarlyNoteEn: 'Sahih al-Bukhari (3350) narrates a sobering scene on the Day of Judgment illustrating that kinship cannot avail one who dies upon shirk.',
    referencesBn: [
      'আল-কুরআন: সূরা আনআম ৬:৭৪ · সূরা তাওবাহ ৯:১১৪ · সূরা মারইয়াম ১৯:৪১–৪৮',
      'ছহীহ বুখারী হা/৩৩৫০ · তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: [
      'Holy Quran: 6:74 · 9:114 · 19:41–48',
      'Sahih al-Bukhari 3350 · Tafsir Ibn Kathir',
    ],
  },

  haran: {
    historyBn: `হারান (هَارَان) ছিলেন নাহূরের পুত্র আযরের সন্তান, হযরত ইবরাহীম (আ.)-এর সহোদর ভাই এবং নবী হযরত লূত (আ.)-এর পিতা। ইবরাহীম (আ.) ও লূত (আ.)-এর মধ্যকার চাচা-ভাতিজার নিবিড় সম্পর্ক এবং বাবেল থেকে একত্রে শাম অঞ্চলে হিজরত করার ভিত্তি এই পারিবারিক বন্ধনের মাধ্যমেই প্রতিষ্ঠিত ছিল।`,
    historyEn: `Haran was the brother of Prophet Ibrahim (AS) and father of Prophet Lut (AS). His lineage explains the close uncle-nephew bond between Ibrahim and Lut (AS) when they emigrated together from Babylon toward the Levant.`,
    events: [
      {
        titleBn: 'ইবরাহীম (আ.)-এর ভাই ও লূত (আ.)-এর পিতা',
        titleEn: 'Brother of Ibrahim & Father of Lut (AS)',
        detailBn: 'তাঁর পুত্র লূত (আ.) চাচা ইবরাহীম (আ.)-এর প্রতি ঈমান এনে প্রথম হিজরতকারীদের অন্তর্ভুক্ত হন।',
        detailEn: 'His son Lut (AS) believed in Ibrahim’s message and migrated alongside him.',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — লূত (আ.) অধ্যায়',
      'তাফসীরে তাবারী (সূরা আনকাবূত ২৯:২৬)',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  hajar: {
    historyBn: `হাজেরা (আ.) ছিলেন হযরত ইবরাহীম (আ.)-এর মহীয়সী সহধর্মিণী এবং নবী হযরত ইসমাঈল (আ.)-এর মাতা। মিসর সফরকালে মিসরের শাসক তাঁকে উপহার হিসেবে বিবি সারার খেদমতে দেন এবং পরবর্তীতে সারা (আ.)-এর সম্মতিতে ইবরাহীম (আ.)-এর সাথে তাঁর বিবাহ হয়।\n\nআল্লাহর ওহীর নির্দেশে ইবরাহীম (আ.) যখন স্ত্রী হাজেরা ও দুগ্ধপোষ্য শিশু ইসমাঈলকে নির্জন, জনমানবহীন ও পানিশূন্য মক্কার প্রান্তরে রেখে ফিরে যাচ্ছিলেন, তখন হাজেরা (আ.) প্রশ্ন করলেন: "আল্লাহ কি আপনাকে এর নির্দেশ দিয়েছেন?" ইবরাহীম (আ.) বললেন, "হ্যাঁ।" তখন পূর্ণ তাওয়াক্কুলের সাথে হাজেরা (আ.) বললেন: "তাহলে আল্লাহ আমাদের কখনোই ধ্বংস করবেন না!" (ছহীহ বুখারী হা/৩৩৬৪)।\n\nমশকের পানি শেষ হয়ে গেলে তৃষ্ণার্ত শিশুর জন্য পানির খোঁজে তিনি সাফা ও মারওয়া পাহাড়ের মাঝে সাতবার দৌড়াদৌড়ি (সাঈ) করেন। তাঁর এই ব্যাকুলতা ও তাওয়াক্কুলের পুরস্কার হিসেবে আল্লাহ ফেরেশতা জিবরীল (আ.)-এর মাধ্যমে শিশু ইসমাঈলের পায়ের কাছে চিরঞ্জীব "যমযম" কূপ প্রবাহিত করে দেন এবং মুসলিম উম্মাহর জন্য হজ্জ-ওমরাহয় সাফা-মারওয়া সাঈকে ইবাদত হিসেবে চিরস্থায়ী করে দেন।`,
    historyEn: `Lady Hajar (AS) was the noble wife of Prophet Ibrahim (AS) and mother of Prophet Ismail (AS), remembered eternally for her extraordinary reliance upon Allah (Tawakkul). When Ibrahim (AS) left her and infant Ismail in the barren, uninhabited valley of Makkah by divine command, she asked if Allah had ordered it; upon hearing "Yes," she replied with unshakeable faith: "Then He will not neglect us!" (Sahih al-Bukhari 3364).\n\nWhen their water ran dry, Hajar hurried seven times between the hills of Safa and Marwah searching for help for her parched infant. Answering her desperation, Allah sent Angel Jibril (AS) to uncover the miraculous spring of Zamzam. Today, millions of pilgrims reenact her devotion each year through Sa‘i between Safa and Marwah.`,
    events: [
      {
        titleBn: 'জনশূন্য মক্কায় অপূর্ব তাওয়াক্কুল (বুখারী হা/৩৩৬৪)',
        titleEn: 'Unmatched Tawakkul in Barren Makkah',
        detailBn: '"আল্লাহ আদেশ দিলে তিনি আমাদের ধ্বংস করবেন না"—এই দৃঢ় ঈমানের ঘোষণা দেন।',
        detailEn: 'Declared total trust in Allah when left alone with infant Ismail in Makkah.',
      },
      {
        titleBn: 'সাফা ও মারওয়া পাহাড়ে সাতবার সাঈ',
        titleEn: 'Running Between Safa and Marwah',
        detailBn: 'শিশু ইসমাঈলের পানির সন্ধানে সাতবার দৌড়ান, যা হজ্জ-ওমরাহর চিরস্থায়ী রুকন/ওয়াজিব হয়।',
        detailEn: 'Ran seven times between Safa and Marwah, immortalized in Hajj and Umrah.',
      },
      {
        titleBn: 'যমযম কূপের আবির্ভাব ও মক্কায় জনবসতি',
        titleEn: 'Emergence of Zamzam & Settlement',
        detailBn: 'তাঁর ত্যাগের ফলে মক্কায় যমযমের ঝর্ণাধারা ও জুরহুম গোত্রের বসতি গড়ে ওঠে।',
        detailEn: 'Zamzam attracted settlers to Makkah, nurturing the Ishmaelite Arab lineage.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা ইবরাহীম ১৪:৩৭ · সূরা বাকারা ২:১৫৮',
      'ছহীহ বুখারী হা/৩৩৬৪–৩৩৬৫ (কিতাবুল আম্বিয়া)',
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর)',
    ],
    referencesEn: [
      'Holy Quran: Surah Ibrahim 14:37 · Al-Baqarah 2:158',
      'Sahih al-Bukhari 3364–3365',
      'Al-Bidayah wan-Nihayah (Ibn Kathir)',
    ],
  },

  sarah: {
    historyBn: `বিবি সারা (আ.) ছিলেন খলীলুল্লাহ হযরত ইবরাহীম (আ.)-এর প্রথমা ও মহীয়সী সহধর্মিণী এবং নবী হযরত ইসহাক্ব (আ.)-এর মাতা। তিনি ইবরাহীম (আ.)-এর দাওয়াতের সূচনা থেকেই বাবেল, শাম, মিসর ও ফিলিস্তিনের দীর্ঘ হিজরতের প্রতিটি কঠিন পথে ছায়াসঙ্গী ছিলেন। মিসরের জালিম বাদশাহর চক্রান্তের সময় তাঁর দোয়ায় আল্লাহ তাঁর ইজ্জত ও মর্যাদা অলৌকিকভাবে রক্ষা করেন (ছহীহ বুখারী হা/৩৩৫৮)।\n\nদীর্ঘকাল নিঃসন্তান থাকার পর বার্ধক্যে পৌঁছে যখন ফেরেশতারা লূত (আ.)-এর জাতির আযাবের আগে ইবরাহীম (আ.)-এর গৃহে মেহমান হয়ে আসেন, তখন তাঁরা সারা (আ.)-কে নবী পুত্র ইসহাক্ব (আ.) এবং পৌত্র ইয়াকূব (আ.)-এর জন্মের সুসংবাদ দেন (সূরা হূদ ১১:৭১–৭৩; সূরা যারিয়াত ৫১:২৮–৩০)। বিস্ময়ের সাথে তিনি জিজ্ঞাসা করেন, "আমি বৃদ্ধা আর আমার স্বামীও বার্ধক্যে উপনীত—তা সত্ত্বেও কীভাবে সন্তান হবে?" ফেরেশতারা জানান, "তুমি কি আল্লাহর ফয়সালায় বিস্মিত হচ্ছ? হে নবী-পরিবার! তোমাদের প্রতি আল্লাহর রহমত ও বরকত বর্ষিত হোক।"`,
    historyEn: `Lady Sarah (AS) was the devoted first wife of Prophet Ibrahim (AS) and mother of Prophet Ishaq (AS). She stood steadfastly alongside Ibrahim (AS) throughout their emigration from Babylon across Syria, Egypt, and Canaan. When a tyrant ruler in Egypt sought to harm her, Allah answered her prayer and miraculously protected her honor (Sahih al-Bukhari 3358).\n\nIn her old age, angelic guests visited Ibrahim’s household and gave Lady Sarah the joyful glad tidings of a wise son, Ishaq (AS), and after him a grandson, Yaqub (AS) (Quran 11:71–73; 51:28–30)—initiating the entire Banu Israil prophetic line.`,
    events: [
      {
        titleBn: 'ইবরাহীম (আ.)-এর প্রথম সহযাত্রী ও মিসরে হিফাযত',
        titleEn: 'Faithful Companion & Protection in Egypt',
        detailBn: 'বাবেল থেকে হিজরত এবং মিসরে অত্যাচারী শাসকের হাত থেকে দোয়ার বরকতে অলৌকিক নিরাপত্তা লাভ করেন।',
        detailEn: 'Migrated with Ibrahim (AS) and was miraculously protected in Egypt by Allah.',
      },
      {
        titleBn: 'বার্ধক্যে ইসহাক্ব ও ইয়াকূব (আ.)-এর সুসংবাদ (১১:৭১)',
        titleEn: 'Glad Tidings of Ishaq & Yaqub (Quran 11:71)',
        detailBn: 'ফেরেশতারা তাঁকে সরাসরি পুত্র ইসহাক্ব ও পৌত্র ইয়াকূব (আ.)-এর সুসংবাদ ও বরকতের দোয়া প্রদান করেন।',
        detailEn: 'Received angelic glad tidings of Prophet Ishaq and grandson Yaqub in old age.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা হূদ ১১:৭১–৭৩ · সূরা যারিয়াত ৫১:২৮–৩০',
      'ছহীহ বুখারী হা/৩৩৫৮ · তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: [
      'Holy Quran: Surah Hud 11:71–73 · Adh-Dhariyat 51:28–30',
      'Sahih al-Bukhari 3358 · Tafsir Ibn Kathir',
    ],
  },

  madyan: {
    historyBn: `মাদইয়ান (مَدْيَن) ছিলেন কাতূরা নাম্নী স্ত্রীর গর্ভে জন্ম নেওয়া হযরত ইবরাহীম (আ.)-এর পুত্র। তাঁর বংশধরেরাই হিজাযের উত্তর-পশ্চিম সীমান্ত ও জর্ডান-আকাবা অঞ্চলের "মাদইয়ান" জনপদ গড়ে তোলে। বহু প্রজন্ম পর এই মাদইয়ান বংশেই আবির্ভূত হন আরব ও কুরআনের প্রসিদ্ধ নবী হযরত শো‘আয়েব (আ.) এবং পরবর্তীতে হযরত মূসা (আ.)-এর বিবাহ এই মাদইয়ান পরিবারের সাথেই সম্পন্ন হয়।`,
    historyEn: `Madyan (Midian) was a son of Prophet Ibrahim (AS) via his wife Qatura, giving his name to the ancient Arabian settlement of Madyan near the Gulf of Aqaba. Generations later, Prophet Shu‘ayb (AS) was raised among his descendants, and Prophet Musa (AS) sought refuge and married there.`,
    events: [
      {
        titleBn: 'মাদইয়ান জনপদ ও শো‘আয়েব (আ.)-এর বংশমূল',
        titleEn: 'Founder of Midian Lineage',
        detailBn: 'ইবরাহীম (আ.)-এর তৃতীয় প্রধান বংশশাখা, যার মাধ্যমে শো‘আয়েব (আ.)-এর আবির্ভাব।',
        detailEn: 'Third major Abrahamic branch through which Prophet Shu‘ayb (AS) arose.',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — ইবরাহীম ও শো‘আয়েব (আ.) অধ্যায়',
      'তারীখে তাবারী · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tarikh al-Tabari',
    ],
  },

  esu: {
    historyBn: `ঈসু বা ঈসাভ (عِيصُو) ছিলেন হযরত ইসহাক্ব (আ.) ও বিবি রিফকাহর জ্যেষ্ঠ পুত্র এবং হযরত ইয়াকূব (আ.)-এর যমজ ভাই। ঐতিহাসিক ও তাফসীরবিদদের (ইমাম তাবারী, ইবনে কাছীর) বর্ণনা অনুযায়ী তিনি শাম ও এদোম অঞ্চলে বসতি স্থাপন করেন এবং তাঁরই পবিত্র বংশধারায় ধৈর্য ও সবরের মহান প্রতীক নবী হযরত আইয়ূব (আ.)-এর আগমন ঘটে।`,
    historyEn: `Esu (Esau) was the elder son of Prophet Ishaq (AS) and twin brother of Prophet Yaqub (AS). Classical Islamic historians note that he settled in the region of Edom/Syria and that Prophet Ayyub (AS) descended from his noble line.`,
    events: [
      {
        titleBn: 'ইসহাক্ব (আ.)-এর পুত্র ও আইয়ূব (আ.)-এর পূর্বপুরুষ',
        titleEn: 'Son of Ishaq & Forefather of Ayyub (AS)',
        detailBn: 'বনী ইসরাঈল শাখার সমান্তরালে ঈসু বংশধারায় নবী হযরত আইয়ূব (আ.) প্রেরিত হন।',
        detailEn: 'Parallel Abrahamic branch from Ishaq (AS) leading to Prophet Ayyub (AS).',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — আইয়ূব (আ.) অধ্যায়',
      'তারীখে তাবারী',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) — Chapter on Ayyub (AS)',
    ],
  },

  lawi: {
    historyBn: `লাভী বা লেভি (لَاوِي) ছিলেন হযরত ইয়াকূব (আ.)-এর অন্যতম প্রধান পুত্র এবং বনী ইসরাঈলের ১২ গোত্রের একটি—ধর্মীয় ও আধ্যাত্মিক নেতৃত্বধারী "বনু লাভী"-র পূর্বপুরুষ। প্রথমদিকে ভাইদের সাথে ইউসুফ (আ.)-এর ঘটনায় জড়িত থাকলেও পরে অনুতপ্ত হয়ে পিতা ইয়াকূব (আ.) ও ইউসুফ (আ.)-এর কাছে ক্ষমা লাভ করেন। তাঁর পুত্র কাহাত ও পৌত্র ইমরানের ঘরেই জন্ম নেন হযরত মূসা (আ.) ও হযরত হারূন (আ.)।`,
    historyEn: `Lawi (Levi) was one of the twelve sons of Prophet Yaqub (AS) and patriarch of the Levitical tribe. Through his son Kehath and grandson Imran were born Prophets Harun and Musa (AS).`,
    events: [
      {
        titleBn: 'বনী ইসরাঈলের নবুয়তী ও তাওরাত ধারা',
        titleEn: 'Levitical Line of Musa & Harun (AS)',
        detailBn: 'লাভী → কাহাত → ইমরান বংশক্রমে মূসা (আ.) ও হারূন (আ.)-এর আবির্ভাব।',
        detailEn: 'Direct grandfather line of Imran, Harun, and Musa (AS).',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা ইউসুফ ১২:৪–১০০ · সূরা আরাফ ৭:১৬০',
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) · তাফসীরে তাবারী',
    ],
    referencesEn: [
      'Holy Quran: Surah Yusuf 12 · Al-A‘raf 7:160',
      'Al-Bidayah wan-Nihayah (Ibn Kathir)',
    ],
  },

  yahuda: {
    historyBn: `ইয়াহুদা (يَهُوذَا) ছিলেন হযরত ইয়াকূব (আ.)-এর জ্যেষ্ঠ বা অন্যতম প্রভাবশালী পুত্র এবং বনী ইসরাঈলের রাজকীয় গোত্রের মূল। সূরা ইউসুফে (১২:৯, ৮০) দেখা যায়, কূপে নিক্ষেপের সময় তিনিই ভাইদের হত্যা থেকে বিরত থাকতে বলেছিলেন এবং পরবর্তীতে বিনইয়ামীনকে ছাড়া পিতা ইয়াকূব (আ.)-এর সামনে মুখ দেখাতে অস্বীকার করে মিসরে অবস্থান নিয়েছিলেন।\n\nতাঁরই বংশধারায় পরবর্তীতে হযরত দাঊদ (আ.), হযরত সুলায়মান (আ.), ফাকূয ও আলে ইমরান (মারইয়াম ও ঈসা আ.)-এর আগমন ঘটে।`,
    historyEn: `Yahuda (Judah) was the influential son of Yaqub (AS) and forefather of the royal Israelite lineage. In Surah Yusuf, he urged his brothers not to kill Yusuf and later stayed behind in Egypt out of loyalty when Benyamin was detained (12:80). From his tribe descended Prophet-Kings Dawud and Sulayman (AS) as well as the lineage of Maryam and Isa (AS).`,
    events: [
      {
        titleBn: 'ইউসুফ (আ.)-কে হত্যা থেকে রক্ষা ও বিনইয়ামীনের পাশে অবস্থান (১২:৮০)',
        titleEn: 'Protected Yusuf & Stood by Benyamin',
        detailBn: 'কূপের পরামর্শে হত্যা ঠেকান এবং বিনইয়ামীন আটকা পড়লে মিসরে অপেক্ষা করার দৃঢ় সিদ্ধান্ত নেন।',
        detailEn: 'Prevented his brothers from slaying Yusuf and showed deep responsibility toward Benyamin.',
      },
      {
        titleBn: 'দাঊদ ও সুলায়মান (আ.)-এর রাজকীয় ধারা',
        titleEn: 'Royal Lineage of Dawud & Sulayman (AS)',
        detailBn: 'তাঁর বংশেই যাবূরপ্রাপ্ত বাদশাহ-নবী দাঊদ (আ.) ও সুলায়মান (আ.)-এর আগমন ঘটে।',
        detailEn: 'Forefather of the prophetic dynasty of Dawud and Sulayman (AS).',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা ইউসুফ ১২:৯–১০, ৮০–৮২',
      'তাফসীরে ইবনে কাছীর · আল-বিদায়াহ ওয়ান-নিহায়াহ',
    ],
    referencesEn: [
      'Holy Quran: Surah Yusuf 12:9–10, 80–82',
      'Tafsir Ibn Kathir',
    ],
  },

  benyamin: {
    historyBn: `বিনইয়ামীন (بِنْيَامِين) ছিলেন হযরত ইয়াকূব (আ.)-এর কনিষ্ঠ পুত্র এবং হযরত ইউসুফ (আ.)-এর একমাত্র সহোদর (একই মায়ের গর্ভজাত) ছোট ভাই। শৈশবে ইউসুফ (আ.) হারিয়ে যাওয়ার পর পিতা ইয়াকূব (আ.) বিনইয়ামীনকে বুকে আগলে রাখতেন (সূরা ইউসুফ ১২:৬৩–৭৭)।\n\nখাদ্য সংগ্রহের দ্বিতীয় সফরে ভাইয়েরা তাঁকে মিসরে নিয়ে গেলে আযীযে মিসর হযরত ইউসুফ (আ.) একান্তে তাঁকে নিজের পরিচয় জানিয়ে দেন: "আমিই তোমার ভাই ইউসুফ, অতএব তারা যা করেছে সেজন্য দুঃখ কোরো না" (১২:৬৯)। পরে বাদশাহর পানপাত্র (সা‘) কৌশলে তাঁর বস্তায় রেখে ইউসুফ (আ.) তাঁকে নিজের কাছে রেখে দেন এবং অবশেষে পিতা ও পুরো পরিবারকে মিসরে সম্মানের সাথে মিলিত করেন।\n\nতাঁর বংশধারাতেই পরবর্তীতে বাদশাহ তালূত ও নবী হযরত ইউনুস ইবনে মাত্তা (আ.)-এর আগমন বলে অনেক ইতিহাসবিদ উল্লেখ করেছেন।`,
    historyEn: `Benyamin (Benjamin) was the youngest son of Yaqub (AS) and the only full brother of Prophet Yusuf (AS). When his older half-brothers later came to Egypt for grain, Yusuf (AS) privately revealed his identity to Benyamin (Quran 12:69) and devised a plan to keep him safely at his side until the entire family was joyfully reunited in Egypt.`,
    events: [
      {
        titleBn: 'ইউসুফ (আ.)-এর গোপন আত্মপরিচয় দান (১২:৬৯)',
        titleEn: 'Private Reunion with Yusuf (Quran 12:69)',
        detailBn: 'মিসরের রাজপ্রাসাদে ইউসুফ (আ.) সহোদর ভাই বিনইয়ামীনকে বুকে টেনে নিজের প্রকৃত পরিচয় দেন।',
        detailEn: 'Yusuf (AS) consoled him privately and revealed himself as his lost brother.',
      },
      {
        titleBn: 'বাদশাহর পাত্রের কৌশল ও পারিবারিক পুনর্মিলন',
        titleEn: 'Royal Cup Plan & Family Reunion',
        detailBn: 'বিনইয়ামীনকে মিসরে রাখার মাধ্যমে আল্লাহ পুরো ইয়াকূব পরিবারের তাওবা ও মিলন ঘটান।',
        detailEn: 'His detainment set the stage for truth, repentance, and Yaqub’s joyful reunion.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা ইউসুফ ১২:৮, ৬৩–১০০',
      'তাফসীরে ইবনে কাছীর ও তাবারী',
    ],
    referencesEn: [
      'Holy Quran: Surah Yusuf 12:8, 63–100',
      'Tafsir Ibn Kathir',
    ],
  },

  kehath: {
    historyBn: `কাহাত (قَاهَت) ছিলেন লাভী ইবনে ইয়াকূবের পুত্র এবং মূসা ও হারূন (আ.)-এর পিতা ইমরানের পিতা। বনী ইসরাঈলের মিসর-বাসকালীন সময়ে তিনি বংশধারার নেতৃত্ব বহন করেন এবং তাঁরই পৌত্রেরা ফিরআউনের দাসত্ব থেকে বনী ইসরাঈলকে মুক্ত করেন।`,
    historyEn: `Kehath (Kohath) was the son of Lawi ibn Yaqub (AS) and father of Imran (father of Prophets Musa and Harun, AS), linking the generation of Egypt’s settlement to the Exodus prophets.`,
    events: [
      {
        titleBn: 'লাভী গোত্র ও ইমরানের মধ্যবর্তী ধাপ',
        titleEn: 'Father of Imran (Musa’s Father)',
        detailBn: 'মিসরে অবস্থানরত বনী ইসরাঈলের সম্মানিত পূর্বপুরুষ ও নবী মূসা (আ.)-এর দাদা।',
        detailEn: 'Direct paternal grandfather of Prophets Harun and Musa (AS).',
      },
    ],
    referencesBn: ['আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — মূসা (আ.) অধ্যায়'],
    referencesEn: ['Al-Bidayah wan-Nihayah (Ibn Kathir) — Musa (AS) Chapter'],
  },

  amittai_matta: {
    historyBn: `মাত্তা বা আমিত্তাই (مَتَّى / أَمِتَّاي) ছিলেন নবী হযরত ইউনুস (আ.)-এর পিতা (মতান্তরে কেউ কেউ বলেন মাতা; তবে ছহীহ হাদীসে পিতৃপরিচয়েই প্রসিদ্ধ)। ছহীহ বুখারী ও মুসলিমে রাসূলুল্লাহ (ﷺ) বারবার তাঁকে "ইউনুস ইবনে মাত্তা" বলে উল্লেখ করেছেন এবং বলেছেন: "কোনো বান্দার জন্য এটা বলা উচিত নয় যে আমি ইউনুস ইবনে মাত্তার চেয়ে উত্তম" (ছহীহ বুখারী হা/৩৪১৬)।`,
    historyEn: `Matta (Amittai) is famous in Sahih Hadith as the parent of Prophet Yunus (AS)—referred to by Prophet Muhammad (SAW) as "Yunus ibn Matta" (Sahih al-Bukhari 3416) when teaching humility among prophets.`,
    events: [
      {
        titleBn: 'হাদীসে "ইউনুস ইবনে মাত্তা" উল্লেখ (বুখারী হা/৩৪১৬)',
        titleEn: 'Honored as Father of Yunus (AS)',
        detailBn: 'ছহীহ বুখারী ও মুসলিমে ইউনুস (আ.)-কে তাঁর নামেই সম্বোধন করা হয়েছে।',
        detailEn: 'Prophet Muhammad (SAW) consistently honored Yunus (AS) as "Yunus ibn Matta."',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৩৪১২–৩৪১৬ · ছহীহ মুসলিম হা/২৩৭৬',
      'তাফসীরে ইবনে কাছীর (সূরা সাফফাত ৩৭:১৩৯)',
    ],
    referencesEn: [
      'Sahih al-Bukhari 3412–3416 · Sahih Muslim 2376',
    ],
  },

  imran_musa: {
    historyBn: `ইমরান ইবনে কাহাত (عِمْرَان) ছিলেন হযরত মূসা (আ.), হযরত হারূন (আ.) এবং তাঁদের বোন মারইয়ামের পিতা। ফিরআউন যখন বনী ইসরাঈলের সমস্ত নবজাতক পুত্রসন্তানকে হত্যা করার ফরমান জারি করেছিল, সেই ভয়াবহ নির্যাতনের যুগেই ইমরানের গৃহে ও ইউকাবাদের (ইয়াহাবিয) কোলে মূসা (আ.)-এর জন্ম হয়। সূরা ত্বাহা (২০:৩৮–৪০) ও সূরা কাসাসে (২৮:৭–১৩) মূসা (আ.)-এর মায়ের প্রতি ওহী ও নীলনদে ভাসিয়ে দেওয়ার ঘটনা বর্ণিত হয়েছে।`,
    historyEn: `Imran ibn Kehath was the father of Prophets Musa and Harun (AS) and their sister Maryam in Egypt. During Pharaoh’s brutal decree ordering the execution of newborn Israelite boys, Allah protected his newborn son Musa (AS) by inspiring his mother to place him in a chest upon the Nile (Quran 28:7–13).`,
    events: [
      {
        titleBn: 'ফিরআউনের হত্যাযজ্ঞের যুগে নবীদ্বয়ের পিতা',
        titleEn: 'Father of Two Great Prophets',
        detailBn: 'তাঁর ঘরেই তাওরাতপ্রাপ্ত রাসূল মূসা (আ.) এবং সহযোগী নবী হারূন (আ.) জন্মগ্রহণ করেন।',
        detailEn: 'Blessed with two illustrious sons who became Messengers of Allah to Pharaoh.',
      },
    ],
    scholarlyNoteBn: 'ইসলামী ইতিহাসে দুজন "ইমরান" প্রসিদ্ধ: প্রথমজন মূসা ও হারূন (আ.)-এর পিতা ইমরান ইবনে কাহাত, এবং দ্বিতীয়জন বহু শতাব্দী পরের ইমরান যিনি বিবি মারইয়াম (আ.)-এর পিতা (আলে ইমরান)।',
    scholarlyNoteEn: 'Islamic scholarship distinguishes two famous Imrans: Imran ibn Kehath (father of Musa & Harun) and Imran of the House of Dawud (father of Maryam, AS, centuries later).',
    referencesBn: [
      'আল-কুরআন: সূরা ত্বাহা ২০:৩৭–৪০ · সূরা কাসাস ২৮:৭–১৩',
      'তাফসীরে ইবনে কাছীর · আল-বিদায়াহ ওয়ান-নিহায়াহ',
    ],
    referencesEn: [
      'Holy Quran: 20:37–40 · 28:7–13',
      'Al-Bidayah wan-Nihayah (Ibn Kathir)',
    ],
  },

  asiya: {
    historyBn: `আসিয়া বিনতে মুযাহিম (آسِيَة) ছিলেন মিসরের অহংকারী ফিরআউনের স্ত্রী, কিন্তু অন্তরে তিনি ছিলেন একজন অতুলনীয় ঈমানদার, দয়ালু ও শহীদ মহীয়সী নারী। পবিত্র কুরআনে (সূরা তাহরীম ৬৬:১১) মহান আল্লাহ সমস্ত মুমিনের জন্য তাঁকে চিরন্তন আদর্শ হিসেবে উল্লেখ করেছেন এবং ছহীহ হাদীসে রাসূলুল্লাহ (ﷺ) তাঁকে জগতের শ্রেষ্ঠ চার পূর্ণাঙ্গ নারীর একজন বলে ঘোষণা করেছেন।\n\nনীলনদে ভেসে আসা শিশু মূসা (আ.)-কে ফিরআউনের প্রাসাদের সামনে পাওয়া গেলে ফিরআউন তাঁকে হত্যা করতে চেয়েছিল; কিন্তু আসিয়া (রা.) দৃঢ়ভাবে বললেন: "এ শিশু আমার ও তোমার জন্য চক্ষুশীতলতা; একে হত্যা কোরো না, হয়তো সে আমাদের উপকারে আসবে অথবা আমরা তাকে পুত্র হিসেবে গ্রহণ করব" (সূরা কাসাস ২৮:৯)। এভাবেই জালিম ফিরআউনের রাজপ্রাসাদে থেকেই তিনি শিশু মূসা (আ.)-কে লালন-পালন করেন।\n\nপরবর্তীতে মূসা (আ.) নবুয়ত লাভ করলে আসিয়া (রা.) গোপনে ঈমান আনেন। ফিরআউন তা জানতে পেরে তাঁকে প্রখর রোদে পেরেকবিদ্ধ করে চরম নির্যাতন চালায়। মৃত্যুকালে তিনি আসমানের দিকে চেয়ে দোয়া করেন: "হে আমার রব! আপনার নিকট জান্নাতে আমার জন্য একটি গৃহ নির্মাণ করুন এবং আমাকে ফিরআউন ও তার জুলুম থেকে রক্ষা করুন" (সূরা তাহরীম ৬৬:১১)। আল্লাহ তাঁর সামনে জান্নাতের বাসস্থান প্রদর্শন করেন এবং তিনি হাসিমুখে শাহাদাত বরণ করেন।`,
    historyEn: `Asiya bint Muzahim (RA) was the believing queen trapped in the palace of tyrannical Pharaoh, honored in Surah At-Tahrim (66:11) as a supreme example for all believers—men and women alike. When baby Musa (AS) floated to Pharaoh’s palace, Asiya saved his life with her plea: "A comfort of the eye for me and for you. Do not kill him!" (28:9).\n\nWhen Musa (AS) later returned with Allah’s message, Asiya embraced pure monotheism. Discovering her faith, Pharaoh subjected her to brutal torture under the scorching sun. In her final moments, she looked heavenward praying: "My Lord, build for me near You a house in Paradise and save me from Pharaoh and his deeds" (66:11). Hadith reports relate that Allah showed her home in Paradise before gently taking her soul.`,
    events: [
      {
        titleBn: 'শিশু মূসা (আ.)-এর প্রাণ রক্ষা ও লালন (২৮:৯)',
        titleEn: 'Rescuing Baby Musa (Quran 28:9)',
        detailBn: 'ফিরআউনকে থামিয়ে রাজপ্রাসাদেই ভবিষ্যৎ নবী মূসা (আ.)-কে নিরাপদে বড় করে তোলেন।',
        detailEn: 'Convinced Pharaoh to spare infant Musa and raised him safely inside the palace.',
      },
      {
        titleBn: 'ঈমান ও শাহাদাতের অমর দোয়া (৬৬:১১)',
        titleEn: 'Steadfast Faith & Martyrdom Prayer (66:11)',
        detailBn: 'কঠিন নির্যাতনের মাঝেও রাজপ্রাসাদ ত্যাগ করে আল্লাহর সান্নিধ্যে জান্নাতের ঘর প্রার্থনা করেন।',
        detailEn: 'Spurned earthly luxury under tyranny and prayed for a home near Allah in Jannah.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আল-কাসাস ২৮:৯ · সূরা আত-তাহরীম ৬৬:১১',
      'ছহীহ বুখারী হা/৩৪১১, ৩৭৬৯ · মুসনাদে আহমাদ',
    ],
    referencesEn: [
      'Holy Quran: 28:9 · 66:11',
      'Sahih al-Bukhari 3411, 3769',
    ],
  },

  saffurah: {
    historyBn: `ছাফূরা (صَفُّورَة) ছিলেন মাদইয়ানের নবী হযরত শো‘আয়েব (আ.)-এর (বা মাদইয়ানের সেই প্রবীণ নেককার ব্যক্তির) সলজ্জ ও বুদ্ধিমতী কন্যা এবং হযরত মূসা (আ.)-এর সহধর্মিণী। সূরা কাসাসে (২৮:২৩–২৮) তাঁর শালীনতা, বুদ্ধিমত্তা ও পিতার প্রতি দায়িত্বশীলতার প্রশংসা রয়েছে।\n\nমিসর থেকে হিজরত করে মূসা (আ.) মাদইয়ানের কূপের পাশে এসে দেখলেন দুই নারী পশুর পাল নিয়ে দূরে দাঁড়িয়ে আছেন; মূসা (আ.) বিনয়ের সাথে তাঁদের পশুগুলোকে পানি পান করিয়ে দেন। বাড়ি ফিরে তাঁদের একজন লজ্জাবনত ভঙ্গিতে মূসা (আ.)-কে ডেকে এনে পিতাকে প্রস্তাব দেন: "হে পিতা! তাঁকে কর্মচারী হিসেবে নিয়োগ করুন; নিশ্চয়ই আপনার নিয়োগকৃতদের মধ্যে তিনিই উত্তম, যিনি শক্তিশালী ও আমানতদার" (২৮:২৬)। এর পর পিতা ৮ বা ১০ বছরের শ্রমের শর্তে ছাফূরাকে মূসা (আ.)-এর সাথে বিবাহ দেন এবং মূসা (আ.) তাঁর সাথে মাদইয়ানে এক দশক অতিবাহিত করেন।`,
    historyEn: `Saffurah (Zipporah) was the modest and perceptive daughter of Prophet Shu‘ayb (AS) of Midian and the loyal wife of Prophet Musa (AS). As narrated in Surah Al-Qasas (28:23–28), after Musa (AS) chivalrously watered the flock of two shy sisters at Midian’s well, she returned walking in utmost modesty to invite him home and wisely advised her father to hire him as someone "strong and trustworthy" (28:26). Her father then wed her to Musa (AS) upon an eight-to-ten-year covenant of honest labor.`,
    events: [
      {
        titleBn: 'মাদইয়ানের কূপে লজ্জাশীলতা ও পরিচয় (২৮:২৩–২৫)',
        titleEn: 'Modesty at the Well of Midian',
        detailBn: 'পুরুষদের ভিড় এড়িয়ে অপেক্ষা করছিলেন; মূসা (আ.)-এর সাহায্যের পর অত্যন্ত শালীনতায় আমন্ত্রণ জানান।',
        detailEn: 'Exemplified modesty while waiting away from the crowd and inviting Musa (AS) home.',
      },
      {
        titleBn: 'শক্তিশালী ও আমানতদার কর্মী প্রস্তাব ও বিবাহ (২৮:২৬–২৮)',
        titleEn: 'Marriage to Prophet Musa (AS)',
        detailBn: '৮/১০ বছরের মোহরানায় মূসা (আ.)-এর জীবনসঙ্গিনী হয়ে তূর পর্বতের নবুয়ত সফরের সঙ্গী হন।',
        detailEn: 'Became Musa’s spouse through a dignified 8–10 year service contract.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আল-কাসাস ২৮:২৩–২৯',
      'তাফসীরে ইবনে কাছীর (২৮:২৩–২৮)',
    ],
    referencesEn: [
      'Holy Quran: Surah Al-Qasas 28:23–29',
      'Tafsir Ibn Kathir',
    ],
  },

  maryam_sister_musa: {
    historyBn: `মারইয়াম বিনতে ইমরান ছিলেন হযরত মূসা (আ.) ও হযরত হারূন (আ.)-এর বড় বোন। সূরা কাসাস (২৮:১১–১৩) ও সূরা ত্বাহায় (২০:৪০) তাঁর বিচক্ষণতা ও সাহসিকতার বিবরণ রয়েছে। মায়ের নির্দেশে শিশু মূসাকে কাঠের সিন্দুকে করে নীলনদে ভাসিয়ে দেওয়ার পর তিনি দূর থেকে তীর ধরে গোপনে অনুসরণ করতে থাকেন।\n\nসিন্দুকটি ফিরআউনের প্রাসাদে উদ্ধার হওয়ার পর যখন শিশু মূসা (আ.) কোনো ধাত্রীর স্তন্য পান করছিলেন না, তখন মূসার বোন অসাধারণ বুদ্ধিমত্তার সাথে রাজদরবারে প্রস্তাব দিলেন: "আমি কি আপনাদের এমন এক পরিবারের সন্ধান দেব যারা আপনাদের জন্য এর লালন-পালনের দায়িত্ব নেবে এবং তারা এর কল্যাণকামী হবে?" (২৮:১২)। তাঁর এই সূক্ষ্ম কৌশলেই মূসা (আ.) আবার নিজের আপন মায়ের কোলে ফিরে আসেন!`,
    historyEn: `Maryam bint Imran (Miriam) was the elder sister of Prophets Harun and Musa (AS). Instructed by her mother to watch over baby Musa’s chest floating down the Nile (Quran 28:11–13), she followed quietly until Pharaoh’s household rescued him. When infant Musa refused every royal wet nurse, she stepped forward gracefully and asked: "Shall I direct you to a household that will rear him for you and be sincere to him?"—reuniting Musa (AS) with his own mother.`,
    events: [
      {
        titleBn: 'নীলনদের তীরে অনুসরণ (২৮:১১)',
        titleEn: 'Tracking the Floating Chest (28:11)',
        detailBn: 'দূর থেকে নজর রেখে শিশু মূসা (আ.)-এর নিরাপদ গন্তব্য নিশ্চিত করেন।',
        detailEn: 'Kept watchful eyes from afar to trace where the Nile carried baby Musa.',
      },
      {
        titleBn: 'মাকে ফিরিয়ে দেওয়ার ঐতিহাসিক কৌশল (২৮:১২–১৩)',
        titleEn: 'Reuniting Mother and Child (28:12–13)',
        detailBn: 'স্তন্যপানকারী কোনো ধাত্রী না পেলে বুদ্ধিদীপ্ত প্রস্তাব দিয়ে মায়ের কোলেই মূসা (আ.)-কে ফিরিয়ে দেন।',
        detailEn: 'Suggested her own mother as nursemaid, returning Musa safely to his mother’s arms.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা ত্বাহা ২০:৪০ · সূরা আল-কাসাস ২৮:১১–১৩',
      'তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: [
      'Holy Quran: 20:40 · 28:11–13',
      'Tafsir Ibn Kathir',
    ],
  },

  faqud: {
    historyBn: `ফাকূয বা মাথান (فَاقُوذ) ছিলেন হযরত দাঊদ ও সুলায়মান (আ.)-এর বংশোদ্ভূত বনী ইসরাঈলের একজন সম্ভ্রান্ত পূর্বপুরুষ। তাফসীর ও ইতিহাসগ্রন্থসমূহের বর্ণনা অনুযায়ী তাঁর দুই কন্যা ছিলেন হান্নাহ (হযরত মারইয়াম আ.-এর মাতা) এবং আল-ইসাবাত (হযরত যাকারিয়া আ.-এর স্ত্রী ও ইয়াহইয়া আ.-এর মাতা)। এভাবে ফাকূযের পরিবার থেকেই ঈসা (আ.) ও ইয়াহইয়া (আ.)-এর পবিত্র মাতৃকুলের যোগসূত্র গঠিত হয়।`,
    historyEn: `Faqud was a noble descendant of the House of Dawud and Sulayman (AS) whose two daughters—Hannah (mother of Maryam, AS) and Al-Isabat (wife of Prophet Zakariyya and mother of Yahya, AS)—connected two illustrious prophetic households.`,
    events: [
      {
        titleBn: 'মারইয়াম ও ইয়াহইয়া (আ.)-এর নানামহ (মাতৃকুল)',
        titleEn: 'Maternal Grandfather of Maryam & Yahya (AS)',
        detailBn: 'তাঁর দুই কন্যা হান্নাহ ও আল-ইসাবাতের মাধ্যমে বনী ইসরাঈলের শেষ দুই নবুয়তী ঘরের মেলবন্ধন ঘটে।',
        detailEn: 'Linked the families of Imran/Maryam and Zakariyya/Yahya through his two daughters.',
      },
    ],
    referencesBn: [
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর) — মারইয়াম ও যাকারিয়া (আ.) অধ্যায়',
      'তাফসীরে তাবারী ও কুরতুবী (সূরা আলে ইমরান ৩:৩৫)',
    ],
    referencesEn: [
      'Al-Bidayah wan-Nihayah (Ibn Kathir) · Tafsir al-Tabari',
    ],
  },

  al_isabat: {
    historyBn: `আল-ইসাবাত বা ইলীসাবাত (إِلِيصَابَات / Elizabeth) ছিলেন ফাকূযের কন্যা, হান্নাহ (রা.)-এর বোন (অর্থাৎ মারইয়াম আ.-এর খালা), নবী হযরত যাকারিয়া (আ.)-এর সহধর্মিণী এবং নবী হযরত ইয়াহইয়া (আ.)-এর মাতা। আজীবন নিঃসন্তান ও বার্ধক্যে উপনীত হওয়া সত্ত্বেও যাকারিয়া (আ.)-এর আন্তরিক দোয়ার বরকতে (সূরা আলে ইমরান ৩:৩৮–৪০; সূরা মারইয়াম ১৯:৪–৮) আল্লাহ তাঁর বন্ধ্যাত্ব দূর করেন এবং শৈশব থেকেই হিকমত ও পবিত্রতাপ্রাপ্ত নবী হযরত ইয়াহইয়া (আ.)-কে দান করেন।\n\nছহীহ হাদীসে মি‘রাজের বিবরণেও উল্লেখিত আছে যে, ঈসা (আ.) ও ইয়াহইয়া (আ.) পরস্পর খালাতো ভাই ছিলেন।`,
    historyEn: `Al-Isabat (Elizabeth) was the daughter of Faqud, sister of Hannah, devoted wife of Prophet Zakariyya (AS), and mother of Prophet Yahya (AS). Though elderly and barren, Allah healed her and granted them Prophet Yahya (AS) in answer to Zakariyya’s heartfelt supplication (Quran 3:38–40; 19:5–8). Hadith traditions on Al-Isra wal-Mi‘raj note that Isa and Yahya (AS) were maternal cousins.`,
    events: [
      {
        titleBn: 'বার্ধক্যে ইয়াহইয়া (আ.)-এর মাতা হওয়ার মু‘জিযা (১৯:৮–৯)',
        titleEn: 'Miraculous Motherhood in Old Age',
        detailBn: 'বন্ধ্যাত্ব দূর করে আল্লাহ তাঁকে নবী ইয়াহইয়া (আ.)-এর জননী হওয়ার সৌভাগ্য দান করেন।',
        detailEn: 'Allah cured her barrenness as a sign and blessed her with Prophet Yahya (AS).',
      },
      {
        titleBn: 'ঈসা (আ.) ও ইয়াহইয়া (আ.)-এর খালাতো ভ্রাতৃত্ব (বুখারী)',
        titleEn: 'Maternal Kinship Between Isa & Yahya (AS)',
        detailBn: 'হান্নাহর বোন হওয়ায় ঈসা (আ.) ও ইয়াহইয়া (আ.) ঘনিষ্ঠ খালাতো ভাই ছিলেন।',
        detailEn: 'Sister of Hannah, making Isa and Yahya (AS) maternal cousins as noted in Hadith.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আলে ইমরান ৩:৩৮–৪১ · সূরা মারইয়াম ১৯:৪–১১',
      'ছহীহ বুখারী হা/৩৮৮৭ (মি‘রাজ হাদীস) · তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: [
      'Holy Quran: 3:38–41 · 19:4–11',
      'Sahih al-Bukhari 3887 · Tafsir Ibn Kathir',
    ],
  },

  hannah: {
    historyBn: `হান্নাহ বিনতে ফাকূয (حَنَّة) ছিলেন ইমরানের নেককার স্ত্রী এবং হযরত মারইয়াম (আ.)-এর মাতা। পবিত্র কুরআনের সূরা আলে ইমরানে (৩:৩৫–৩৬) তাঁর অতুলনীয় ঈমানী মানতের কথা চিরস্মরণীয় হয়ে আছে। দীর্ঘদিন সন্তান না হওয়ার পর যখন তিনি সন্তানসম্ভবা হলেন, তখন নিঃস্বার্থভাবে দোয়া করে মানত করলেন: "হে আমার রব! আমার গর্ভে যা রয়েছে, আমি তা একান্তভাবে আপনার খেদমতে (বাইতুল মুকাদ্দাসে) উৎসর্গ করলাম; অতএব আপনি আমার পক্ষ থেকে তা কবুল করুন!"\n\nযখন তিনি দেখলেন তাঁর কোল জুড়ে পুত্রের বদলে কন্যা সন্তান (মারইয়াম) জন্ম নিয়েছেন, তখন তিনি হতাশ না হয়ে আল্লাহর ওপর ভরসা রেখে নাম রাখলেন "মারইয়াম" (ইবাদতকারিণী) এবং দোয়া করলেন: "আমি তাকে ও তার ভবিষ্যৎ সন্তানদের বিতাড়িত শয়তানের অনিষ্ট থেকে আপনার আশ্রয়ে সোপর্দ করছি" (৩:৩৬)। ছহীহ বুখারী (হা/৩৪৩১) অনুযায়ী, এই কবুলিয়তপ্রাপ্ত দোয়ার বরকতেই জন্মলগ্নে শয়তান মারইয়াম ও ঈসা (আ.)-কে স্পর্শ করতে পারেনি!`,
    historyEn: `Lady Hannah (RA), wife of Imran and mother of Maryam (AS), is immortalized in Surah Ali Imran (3:35–36) for dedicating her unborn child completely to Allah’s service at Bayt al-Maqdis. When she gave birth to a daughter rather than a son, she named her Maryam ("Devoted Servant") and prayed: "I seek refuge for her in You and for her offspring from the outcast Shaytan." Sahih al-Bukhari (3431) records that Allah accepted this prayer so powerfully that Shaytan could never touch Maryam or Isa (AS) at birth.`,
    events: [
      {
        titleBn: 'গর্ভের সন্তানকে মসজিদুল আকসায় উৎসর্গের মানত (৩:৩৫)',
        titleEn: 'Dedicating Her Child to Allah (Quran 3:35)',
        detailBn: 'বাইতুল মুকাদ্দাসের খেদমতের জন্য নিজের সন্তানকে সম্পূর্ণভাবে ওয়াকফ করেন।',
        detailEn: 'Dedicated her child purely to the service of Bayt al-Maqdis before birth.',
      },
      {
        titleBn: 'শয়তান থেকে সুরক্ষার কবুল দোয়া (৩:৩৬, বুখারী হা/৩৪৩১)',
        titleEn: 'Accepted Prayer of Protection (3:36)',
        detailBn: 'তাঁর দোয়ায় মারইয়াম (আ.) ও ঈসা (আ.) জন্মকালে শয়তানের স্পর্শ থেকে নিরাপদ থাকেন।',
        detailEn: 'Her prayer shielded both Maryam and Isa (AS) from Satan’s touch at birth.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আলে ইমরান ৩:৩৫–৩৭',
      'ছহীহ বুখারী হা/৩৪৩১ · তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: [
      'Holy Quran: Surah Ali Imran 3:35–37',
      'Sahih al-Bukhari 3431 · Tafsir Ibn Kathir',
    ],
  },

  imran_maryam: {
    historyBn: `ইমরান (আলে ইমরান, عِمْرَان) ছিলেন হযরত দাঊদ (আ.) ও সুলায়মান (আ.)-এর বংশধর, হান্নাহ (রা.)-এর স্বামী এবং হযরত মারইয়াম (আ.)-এর সম্মানিত পিতা। পবিত্র কুরআনের তৃতীয় সূরার নামই রাখা হয়েছে "সূরা আলে ইমরান" এবং ৩:৩৩ আয়াতে আল্লাহ ঘোষণা করেছেন: "নিশ্চয়ই আল্লাহ আদম, নূহ, আলে ইবরাহীম এবং আলে ইমরানকে বিশ্বজগতের ওপর মনোনীত করেছেন।" মারইয়াম (আ.)-এর জন্মের পূর্বেই তিনি ইন্তেকাল করলে ভগ্নিপতি নবী হযরত যাকারিয়া (আ.) মারইয়ামের অভিভাবকত্ব লাভ করেন।`,
    historyEn: `Imran of the House of Dawud (AS) was the righteous husband of Lady Hannah and father of Lady Maryam (AS). Surah Ali Imran—the third chapter of the Quran—is named after his blessed family, whom Allah declares chosen above the worlds alongside Adam, Nuh, and the family of Ibrahim (3:33). Having passed away before Maryam’s birth, guardianship passed by divine lot to Prophet Zakariyya (AS).`,
    events: [
      {
        titleBn: 'সূরা আলে ইমরানে মর্যাদা (৩:৩৩)',
        titleEn: 'Chosen Lineage in Quran 3:33',
        detailBn: 'আদম, নূহ ও ইবরাহীম পরিবারসহ আলে ইমরানকে আল্লাহ বিশ্ববাসীর ওপর মনোনীত করেছেন।',
        detailEn: 'Honored directly in Quran 3:33 with a full Surah bearing his family’s name.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আলে ইমরান ৩:৩৩–৩৭ · সূরা তাহরীম ৬৬:১২',
      'তাফসীরে ইবনে কাছীর · আল-বিদায়াহ ওয়ান-নিহায়াহ',
    ],
    referencesEn: [
      'Holy Quran: Surah Ali Imran 3:33–37 · At-Tahrim 66:12',
      'Tafsir Ibn Kathir',
    ],
  },

  maryam: {
    historyBn: `হযরত মারইয়াম বিনতে ইমরান (আ.) সমগ্র বিশ্বনারীর সর্দার, চিরসতী "সিদ্দীকাহ" এবং রূহুল্লাহ হযরত ঈসা (আ.)-এর মহীয়সী মাতা। পবিত্র কুরআনে তিনিই একমাত্র নারী যাঁর নাম সরাসরি উল্লেখিত হয়েছে (৩৪ বার) এবং তাঁর নামে একটি পূর্ণাঙ্গ সূরা ("সূরা মারইয়াম", সূরা ১৯) অবতীর্ণ হয়েছে।\n\nমাতা হান্নাহর মানত অনুযায়ী শৈশবেই তিনি বাইতুল মুকাদ্দাসের খেদমতে নিযুক্ত হন এবং লটারির মাধ্যমে নবী যাকারিয়া (আ.) তাঁর অভিভাবক হন। তাঁর মেহরাবে ইবাদত করার সময় যাকারিয়া (আ.) অসময়েও জান্নাতি ফল-মূল দেখতে পেতেন; জিজ্ঞাসা করলে মারইয়াম জবাব দিতেন, "এসব আল্লাহর পক্ষ থেকেই" (৩:৩৭)। ফেরেশতারা এসে তাঁকে সুসংবাদ দেন: "হে মারইয়াম! নিশ্চয়ই আল্লাহ তোমাকে মনোনীত করেছেন, পবিত্র করেছেন এবং বিশ্বের সকল নারীর ওপর শ্রেষ্ঠত্ব দিয়েছেন" (৩:৪২)।\n\nএকাকী ইবাদতরত অবস্থায় জিবরীল (আ.) মানুষের রূপে এসে আল্লাহর কুদরতে পিতা ছাড়া এক পবিত্র পুত্র সন্তান (ঈসা আ.)-এর সুসংবাদ দেন। প্রসববেদনার সময় নির্জন খেজুরগাছের নিচে আল্লাহ তাঁর জন্য শুকনো খেজুরগাছ থেকে তাজা খেজুর ও ঝর্ণাধারা সৃষ্টি করেন। কওমের মিথ্যা অপবাদের জবাবে দোলনায় থাকা নবজাতক ঈসা (আ.) নিজেই কথা বলে মায়ের পবিত্রতার সাক্ষ্য দেন (১৯:২৭–৩৩)।`,
    historyEn: `Lady Maryam bint Imran (Mary, AS) is the purest and most honored woman in all of human history, titled As-Siddiqah ("The Truthful") in the Quran (5:75) and the only woman mentioned by name in the Holy Book (34 times, including Surah Maryam, Chapter 19).\n\nDedicated before birth to worship at Bayt al-Maqdis under the guardianship of Prophet Zakariyya (AS), she was miraculously sustained with out-of-season fruits in her sanctuary (3:37). Angels proclaimed to her: "O Maryam, indeed Allah has chosen you, purified you, and chosen you above the women of the worlds" (3:42).\n\nWhen Angel Jibril (AS) brought Allah’s word of a miraculous virgin birth, she endured intense loneliness and pain by a barren palm tree until Allah nourished her with fresh dates and a flowing stream (19:23–26). Facing slander from her people, her newborn son Isa (AS) miraculously spoke from the cradle, declaring his prophethood and vindicating her absolute purity (19:27–33).`,
    events: [
      {
        titleBn: 'মেহরাবে কারামত ও ফেরেশতাদের সুসংবাদ (৩:৩৭, ৪২)',
        titleEn: 'Miraculous Provision & Angels’ Greeting',
        detailBn: 'ইবাদতের মেহরাবে অসময়ে রিযিক লাভ করেন এবং বিশ্বনারীর ওপর শ্রেষ্ঠত্বের ঘোষণা পান।',
        detailEn: 'Provided heavenly sustenance in her sanctuary and chosen above all women (3:42).',
      },
      {
        titleBn: 'পিতা ছাড়া ঈসা (আ.)-এর কুদরতি জন্ম (১৯:১৬–২৬)',
        titleEn: 'Miraculous Virgin Birth (Quran 19:16–26)',
        detailBn: 'জিবরীল (আ.)-এর ফুঁক ও আল্লাহর "কুন" আদেশে গর্ভধারণ করেন এবং খেজুরগাছের তলে প্রসব করেন।',
        detailEn: 'Conceived by Allah’s command and comforted with fresh dates and a stream at birth.',
      },
      {
        titleBn: 'দোলনায় শিশুর সাক্ষ্য ও অপবাদ খণ্ডন (১৯:২৭–৩৩)',
        titleEn: 'Infant Isa Vindicated Her Purity',
        detailBn: 'কোলের নবজাতক ঈসা (আ.) কথা বলে মায়ের সতীত্ব ও নিজের নবুয়ত ঘোষণা করেন।',
        detailEn: 'Newborn Isa spoke from the cradle, silencing slander and defending her honor.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আলে ইমরান ৩:৩৫–৪৭ · সূরা মারইয়াম ১৯:১৬–৩৪ · সূরা তাহরীম ৬৬:১২',
      'ছহীহ বুখারী হা/৩৪১১, ৩৪৩২ · ছহীহ মুসলিম হা/২৪৩০',
    ],
    referencesEn: [
      'Holy Quran: 3:35–47 · 19:16–34 · 66:12',
      'Sahih al-Bukhari 3411, 3432 · Sahih Muslim 2430',
    ],
  },

  // --- 20 Verified Quraysh Ancestors (Adnan to Abd al-Muttalib) ---
  adnan: {
    historyBn: `আদনান (عَدْنَان) হলেন হযরত ইসমাঈল (আ.)-এর বংশধর এবং শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর প্রামাণিক বংশলতিকার সর্বসম্মত সূচনাবিন্দু। সীরাত ও হাদীসের ইমামগণ (ইমাম বুখারী, ইবনে ইসহাক, ইবনে হিশাম ও আল্লামা সফীউর রহমান মুবারকপুরী) একমত যে, রাসূলুল্লাহ (ﷺ) থেকে আদনান পর্যন্ত ২০ প্রজন্মের প্রতিটি নাম সম্পূর্ণ বিশুদ্ধ ও অকাট্যভাবে সংরক্ষিত; তবে আদনান থেকে ইসমাঈল (আ.) পর্যন্ত মধ্যবর্তী কতক প্রজন্মের নামে ঐতিহাসিকদের মতভেদ থাকায় নবীজি (ﷺ) স্বয়ং আদনানের ওপরের বংশনাম গণনা থামিয়ে দিতেন।`,
    historyEn: `Adnan is the unanimously verified ancestor of Prophet Muhammad (SAW) descending from Prophet Ismail (AS). Classical Sirah authorities (Ibn Ishaq, Ibn Hisham, Sahih al-Bukhari, Ar-Raheeq al-Makhtum) affirm that every single link from Prophet Muhammad (SAW) back to Adnan is preserved with historical certainty.`,
    events: [
      {
        titleBn: 'আদনানী আরবদের মূল ও প্রামাণিক সীমারেখা',
        titleEn: 'Verified Anchor of the Prophetic Lineage',
        detailBn: 'উত্তর ও হিজাযী আরব (আদনানী) গোত্রসমূহের পিতৃপুরুষ এবং সীরাতে স্বীকৃত ২১তম ঊর্ধ্বতন পূর্বপুরুষ।',
        detailEn: 'Patriarch of the Adnani Arabs and universally agreed genealogical anchor.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী (বাবু মাব‘আছিন নবী ﷺ)',
      'সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম (নসব অধ্যায়)',
    ],
    referencesEn: [
      'Sahih al-Bukhari · Sirah Ibn Hisham · Ar-Raheeq al-Makhtum',
    ],
  },

  maad: {
    historyBn: `মা‘আদ ইবনে আদনান (مَعَدّ بْنُ عَدْنَان) ছিলেন আদনানের সুযোগ্য পুত্র এবং নবীজি (ﷺ)-এর ২০তম ঊর্ধ্বতন পিতামহ। প্রাক-ইসলামী আরব ইতিহাসে মা‘আদ ছিলেন প্রচণ্ড সাহসী, যোদ্ধা ও আরব উপদ্বীপে ইসমাঈলী বংশধারার রক্ষক।`,
    historyEn: `Ma‘ad ibn Adnan was the son of Adnan and 20th-generation forefather of Prophet Muhammad (SAW), celebrated in early Arabian history for valor and leadership.`,
    events: [
      {
        titleBn: 'আদনানের পর আরব নেতৃত্ব রক্ষা',
        titleEn: 'Preserver of Adnani Heritage',
        detailBn: 'মা‘আদ ইবনে আদনান থেকে সমগ্র মুদার ও রবী‘আহ আরব গোত্রের বিস্তৃতি ঘটে।',
        detailEn: 'Direct ancestor through whom both Mudar and Rabi‘ah tribes branched.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম · আল-বিদায়াহ ওয়ান-নিহায়াহ'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  nizar: {
    historyBn: `নিযার ইবনে মা‘আদ (نِزَار) ছিলেন নবীজি (ﷺ)-এর ১৯তম ঊর্ধ্বতন পিতামহ। তাঁরই চার পুত্র (মুদার, রবী‘আহ, ইয়াদ ও আনমার) থেকে উত্তর আরবের বৃহৎ গোত্রগুলো গঠিত হয়; তন্মধ্যে মুদার শাখায় শেষনবী (ﷺ)-এর পবিত্র বংশ এগিয়ে যায়।`,
    historyEn: `Nizar ibn Ma‘ad was the 19th-generation ancestor of Prophet Muhammad (SAW), father of Mudar and Rabi‘ah from whom major northern Arab tribes descended.`,
    events: [
      {
        titleBn: 'মুদার ও রবী‘আহ শাখার পিতা',
        titleEn: 'Patriarch of Mudar & Rabi‘ah',
        detailBn: 'তাঁর পুত্র মুদার থেকেই কুরাইশ বংশের পরবর্তী ধারা প্রবাহিত হয়।',
        detailEn: 'Father of Mudar in the direct paternal chain of the Prophet (SAW).',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  mudhar: {
    historyBn: `মুদার ইবনে নিযার (مُضَر) ছিলেন নবীজি (ﷺ)-এর ১৮তম ঊর্ধ্বতন পিতামহ। আরব ইতিহাসে মুদার ছিলেন অপূর্ব কণ্ঠস্বর, বুদ্ধিমত্তা ও মক্কা-কেন্দ্রিক ঐতিহ্যের ধারক। আরবরা তাঁকে "মুদারুল হামরা" উপাধিতে জানত এবং কুরাইশসহ বহু শ্রেষ্ঠ গোত্র তাঁর বংশোদ্ভূত।`,
    historyEn: `Mudar ibn Nizar was the 18th ancestor of Prophet Muhammad (SAW), renowned for wisdom, eloquence, and loyalty to Abrahamic traditions around the Sacred House.`,
    events: [
      {
        titleBn: 'মুদারী আরবদের পূর্বপুরুষ',
        titleEn: 'Eponym of the Mudari Arabs',
        detailBn: 'ছহীহ মুসলিমে নবীজি (ﷺ) নিজেকে আদনান-মুদার বংশধারায় বর্ণিত শ্রেষ্ঠ শাখার সন্তান বলেছেন।',
        detailEn: 'Honored in Sahih Muslim (2276) as part of the chosen Kinanah-Mudar heritage.',
      },
    ],
    referencesBn: ['ছহীহ মুসলিম হা/২২৭৬ · সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sahih Muslim 2276 · Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  ilyas_mudhar: {
    historyBn: `ইলিয়াস ইবনে মুদার (إِلْيَاس) ছিলেন নবীজি (ﷺ)-এর ১৭তম ঊর্ধ্বতন পিতামহ (বিদ্র: তিনি নবী ইলিয়াস আ. নন)। ঐতিহাসিকদের মতে আরবরা মক্কার পবিত্র ভূমি ও হাজীদের সম্মান রক্ষায় তাঁর কাছ থেকে গভীর নির্দেশনা পেত এবং তাঁর স্ত্রী "খিনদিফ"-এর নামে অনেক গোত্রের উপাধি প্রচলিত ছিল।`,
    historyEn: `Ilyas ibn Mudar was the 17th paternal ancestor of Prophet Muhammad (SAW) (distinct from Prophet Ilyas AS), revered among pre-Islamic Hijazi Arabs for safeguarding honor around Makkah.`,
    events: [
      {
        titleBn: 'ইলিয়াস ইবনে মুদার ও খিনদিফ ধারা',
        titleEn: '17th Ancestor in Quraysh Line',
        detailBn: 'তাঁর পুত্র মুদরিকাহর মাধ্যমে খুযাইমাহ ও কিনানাহ বংশের ধারা অগ্রসর হয়।',
        detailEn: 'Father of Mudrikah in the unbroken line to Makkah’s Quraysh.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  mudrikah: {
    historyBn: `মুদরিকাহ (প্রকৃত নাম আমর, উপাধি মুদরিকাহ) ছিলেন ইলিয়াস ইবনে মুদারের পুত্র এবং নবীজি (ﷺ)-এর ১৬তম ঊর্ধ্বতন পিতামহ। ঐতিহাসিক ইবনে হিশামের মতে তিনি মক্কার আশপাশে পিতার পর আদর্শ ও আতিথেয়তার ঐতিহ্য ধরে রেখেছিলেন।`,
    historyEn: `Mudrikah (born Amr ibn Ilyas) was the 16th ancestor of Prophet Muhammad (SAW) and father of Khuzaimah.`,
    events: [
      {
        titleBn: '১৬তম ঊর্ধ্বতন পূর্বপুরুষ',
        titleEn: 'Father of Khuzaimah',
        detailBn: 'মুদারী বংশধারার অন্যতম মর্যাদাবান নেতা ও খুযাইমাহর পিতা।',
        detailEn: 'Carried forward the noble Mudari lineage toward Banu Kinanah.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  khuzaimah: {
    historyBn: `খুযাইমাহ ইবনে মুদরিকাহ (خُزَيْمَة) ছিলেন নবীজি (ﷺ)-এর ১৫তম ঊর্ধ্বতন পিতামহ এবং প্রখ্যাত "বনু কিনানাহ" গোত্রের জনক কিনানাহর পিতা। হিজাযের ধর্মীয় ও সামাজিক নেতৃত্ব তাঁর বংশের হাতেই বিকশিত হয়।`,
    historyEn: `Khuzaimah ibn Mudrikah was the 15th paternal ancestor of Prophet Muhammad (SAW) and father of Kinanah.`,
    events: [
      {
        titleBn: 'কিনানাহর পিতা ও হিজাযী নেতা',
        titleEn: '15th Ancestor & Father of Kinanah',
        detailBn: 'খুযাইমাহ ইবনে মুদরিকাহ থেকে কিনানাহ বংশধারা গঠিত হয়।',
        detailEn: 'Direct ancestor of the renowned Banu Kinanah tribe.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  kinanah: {
    historyBn: `কিনানাহ ইবনে খুযাইমাহ (كِنَانَة) ছিলেন নবীজি (ﷺ)-এর ১৪তম ঊর্ধ্বতন পিতামহ এবং বিশাল ও সম্মানিত "বনু কিনানাহ" গোত্রের মূল পুরুষ। ছহীহ মুসলিমে (হা/২২৭৬) রাসূলুল্লাহ (ﷺ) ইরশাদ করেছেন: "আল্লাহ তাআলা ইসমাঈলের বংশ থেকে কিনানাহকে মনোনীত করেছেন, কিনানাহ থেকে কুরাইশকে, কুরাইশ থেকে বনু হাশিমকে এবং বনু হাশিম থেকে আমাকে মনোনীত করেছেন।"`,
    historyEn: `Kinanah ibn Khuzaimah was the 14th ancestor of Prophet Muhammad (SAW) and founder of Banu Kinanah. Sahih Muslim (2276) records the Prophet (SAW) saying: "Allah chose Kinanah from the children of Ismail, chose Quraysh from Kinanah, chose Banu Hashim from Quraysh, and chose me from Banu Hashim."`,
    events: [
      {
        titleBn: 'ছহীহ মুসলিমে মনোনীত গোত্র (হা/২২৭৬)',
        titleEn: 'Chosen Tribe Mentioned in Sahih Muslim',
        detailBn: 'রাসূলুল্লাহ (ﷺ) হাদীসে ইসমাঈল (আ.)-এর সন্তানদের মধ্যে কিনানাহকে আল্লাহর বিশেষ মনোনয়নপ্রাপ্ত হিসেবে উল্লেখ করেছেন।',
        detailEn: 'Prophet Muhammad (SAW) specifically named Kinanah among Allah’s chosen lineages.',
      },
    ],
    referencesBn: ['ছহীহ মুসলিম হা/২২৭৬ · সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sahih Muslim 2276 · Sirah Ibn Hisham'],
  },

  al_nazr: {
    historyBn: `আন-নাদর বা আন-নাদর ইবনে কিনানাহ (النَّضْر) ছিলেন নবীজি (ﷺ)-এর ১৩তম ঊর্ধ্বতন পিতামহ। ঐতিহাসিক ও মুহাদ্দিসগণের একটি বৃহৎ অংশের মতে, আন-নাদরেরই প্রথম উপাধি ছিল "কুরাইশ" (যার অর্থ একত্রিতকারী অথবা সাগরের শক্তিশালী তিমি); আর অপর মতানুযায়ী তাঁর পৌত্র ফিহরের উপাধি ছিল কুরাইশ।`,
    historyEn: `Al-Nazr (An-Nadr ibn Kinanah) was the 13th ancestor of Prophet Muhammad (SAW). Many classical historians note that the title "Quraysh" first originated with him (while others attribute it to his grandson Fihr).`,
    events: [
      {
        titleBn: 'কুরাইশ নামের আদি উৎস ও ১৩তম পিতামহ',
        titleEn: '13th Ancestor & Root of Quraysh',
        detailBn: 'মক্কার আশপাশে ছড়িয়ে থাকা কিনানাহ পরিবারগুলোকে ঐক্যবদ্ধ করতে গুরুত্বপূর্ণ ভূমিকা রাখেন।',
        detailEn: 'Played a leading role in uniting the Hijazi clans that formed Quraysh.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · ফাতহুল বারী · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Fath al-Bari · Ar-Raheeq al-Makhtum'],
  },

  malik_quraysh: {
    historyBn: `মালিক ইবনে আন-নাদর (مَالِك) ছিলেন নবীজি (ﷺ)-এর ১২তম ঊর্ধ্বতন পিতামহ এবং মক্কার অভিজাত কুরাইশ গোত্রের নামধারক ফিহর ইবনে মালিকের পিতা।`,
    historyEn: `Malik ibn al-Nazr was the 12th ancestor of Prophet Muhammad (SAW) and father of Fihr (Quraysh).`,
    events: [
      {
        titleBn: 'ফিহর ইবনে মালিকের পিতা',
        titleEn: 'Father of Fihr (Quraysh)',
        detailBn: 'কুরাইশ বংশের ১১তম পিতামহ ফিহরের সম্মানিত পিতা।',
        detailEn: 'Direct link between Al-Nazr and Fihr (Quraysh).',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  fihr: {
    historyBn: `ফিহর ইবনে মালিক (فِهْر) ছিলেন নবীজি (ﷺ)-এর ১১তম ঊর্ধ্বতন পিতামহ এবং অধিকাংশ ঐতিহাসিকের মতে তাঁরই প্রসিদ্ধ উপাধি ছিল "কুরাইশ"। পরবর্তীতে তাঁর বংশধরেরাই মক্কা মুকাররামার অভিজাত "কুরাইশ" গোত্র হিসেবে পরিচিতি লাভ করে—যাঁদের নামে পবিত্র কুরআনে "সূরা কুরাইশ" (সূরা ১০৬) অবতীর্ণ হয়েছে।`,
    historyEn: `Fihr ibn Malik was the 11th ancestor of Prophet Muhammad (SAW) and the widely recognized eponym of the Quraysh tribe—immortalized by name in Surah Quraysh (Chapter 106 of the Quran).`,
    events: [
      {
        titleBn: 'কুরাইশ গোত্রের মূল পুরুষ (সূরা কুরাইশ ১০৬)',
        titleEn: 'Eponym of the Quraysh Tribe',
        detailBn: 'তাঁরই নামানুসারে সমস্ত কুরাইশ শাখা (বনু হাশিম, বনু উমাইয়া, বনু তাইম, বনু আদি প্রভৃতি) গঠিত হয়।',
        detailEn: 'All major Meccan clans trace their shared identity back to Fihr.',
      },
    ],
    referencesBn: ['আল-কুরআন: সূরা কুরাইশ ১০৬ · সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Holy Quran: Surah Quraysh 106 · Sirah Ibn Hisham'],
  },

  ghalib: {
    historyBn: `গালিব ইবনে ফিহর (غَالِب) ছিলেন নবীজি (ﷺ)-এর ১০ম ঊর্ধ্বতন পিতামহ এবং লুআই-এর পিতা। কুরাইশদের প্রাথমিক সংগঠন ও মক্কামুখী প্রভাব বৃদ্ধিতে তাঁর ভূমিকা ছিল।`,
    historyEn: `Ghalib ibn Fihr was the 10th paternal ancestor of Prophet Muhammad (SAW) and father of Lu‘ay.`,
    events: [
      {
        titleBn: 'ফিহরের জ্যেষ্ঠ ও প্রধান বংশধর',
        titleEn: '10th Ancestor of the Prophet (SAW)',
        detailBn: 'ফিহর ইবনে মালিক থেকে কুরাইশ নেতৃত্ব পরবর্তী প্রজন্মে পৌঁছে দেন।',
        detailEn: 'Maintained the prominent Quraysh line after Fihr.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  luay: {
    historyBn: `লুআই ইবনে গালিব (لُؤَيّ) ছিলেন নবীজি (ﷺ)-এর ৯ম ঊর্ধ্বতন পিতামহ এবং কা‘বের পিতা। প্রাচীন কুরাইশ গোত্রের বহু প্রসিদ্ধ শাখা লুআইয়ের পুত্রদের থেকেই বিভক্ত হয়।`,
    historyEn: `Lu‘ay ibn Ghalib was the 9th paternal ancestor of Prophet Muhammad (SAW) and father of Ka‘b.`,
    events: [
      {
        titleBn: 'কা‘ব ইবনে লুআই-এর পিতা',
        titleEn: 'Father of Ka‘b ibn Lu‘ay',
        detailBn: 'কুরাইশ বংশের ৯ম ঊর্ধ্বতন পূর্বপুরুষ ও কা‘বের পিতা।',
        detailEn: 'Ninth generation forefather linking Ghalib to Ka‘b.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  kab_quraysh: {
    historyBn: `কা‘ব ইবনে লুআই (كَعْب بْنُ لُؤَيّ) ছিলেন নবীজি (ﷺ)-এর ৮ম ঊর্ধ্বতন পিতামহ। সীরাতের ইতিহাসে প্রসিদ্ধ যে, আরবরা পূর্বে শুক্রবারকে "ইয়াওমুল আরূবা" বলত, কিন্তু কা‘ব ইবনে লুআই মানুষকে জড়ো করে নৈতিক উপদেশ ও জুমু‘আর খুতবা দেওয়ার প্রচলন করায় দিনটির নাম "জুমু‘আ" হয় বলে অনেক ঐতিহাসিক উল্লেখ করেছেন। এমনকি তিনি তাঁর কবিতায় ভবিষ্যৎ শেষনবীর আগমনের প্রত্যাশার কথাও ব্যক্ত করেছিলেন বলে বর্ণিত।`,
    historyEn: `Ka‘b ibn Lu‘ay was the 8th paternal ancestor of Prophet Muhammad (SAW). Classical historians record that he gathered Quraysh on Fridays to deliver moral sermons about Allah’s blessings, leading to the day being termed Yawm al-Jumu‘ah.`,
    events: [
      {
        titleBn: 'সমাবেশ ও জুমু‘আ নামকরণের ইতিহাস',
        titleEn: 'Friday Gatherings & Moral Counsel',
        detailBn: 'ইসলাম-পূর্ব যুগে মানুষকে একত্রিত করে স্রষ্টার নেয়ামত ও সত্যনীতির স্মরণ করিয়ে দিতেন।',
        detailEn: 'Gathered his people weekly for ethical counsel long before Islam.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আল-বিদায়াহ ওয়ান-নিহায়াহ · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Al-Bidayah wan-Nihayah · Ar-Raheeq al-Makhtum'],
  },

  murrah: {
    historyBn: `মুররাহ ইবনে কা‘ব (مُرَّة) ছিলেন নবীজি (ﷺ)-এর ৭ম (বা ৬ষ্ঠ-৭ম স্তরের) ঊর্ধ্বতন পিতামহ। তাঁর এক ঐতিহাসিক বৈশিষ্ট্য হলো—ইসলামের প্রথম খলীফা হযরত আবু বকর সিদ্দীক (রা.) (বনু তাইম ইবনে মুররাহ) এবং চতুর্থ খলীফা হযরত আলী (রা.) ও শেষনবী (ﷺ) (কিলাব ইবনে মুররাহ) উভয়েই এই মুররাহ ইবনে কা‘বের বংশোদ্ভূত।`,
    historyEn: `Murrah ibn Ka‘b is the revered Quraysh ancestor through whom both Prophet Muhammad (SAW) (via Kilab) and Abu Bakr as-Siddiq (RA) (via Taym) share common ancestry.`,
    events: [
      {
        titleBn: 'নবীজি (ﷺ) ও আবু বকর (রা.)-এর অভিন্ন পূর্বপুরুষ',
        titleEn: 'Shared Ancestor of Prophet (SAW) & Abu Bakr (RA)',
        detailBn: 'তাঁর এক পুত্র কিলাব থেকে নবীজি (ﷺ) এবং আরেক পুত্র তাইম থেকে আবু বকর সিদ্দীক (রা.)-এর বংশ।',
        detailEn: 'His sons Kilab and Taym link the Prophet (SAW) and Caliph Abu Bakr (RA).',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  kilab: {
    historyBn: `কিলাব ইবনে মুররাহ (كِلَاب) ছিলেন নবীজি (ﷺ)-এর ৫ম ঊর্ধ্বতন পিতামহ। সীরাতের আরেকটি অনন্য তথ্য হলো—নবীজি (ﷺ)-এর পিতা আব্দুল্লাহ (কুসাই ইবনে কিলাব ধারা) এবং মাতা আমিনা বিনতে ওয়াহব (যুহরাহ ইবনে কিলাব ধারা) উভয়ের পবিত্র বংশধারা এই কিলাব ইবনে মুররাহতে এসে মিলিত হয়েছে।`,
    historyEn: `Kilab ibn Murrah was the 5th paternal ancestor of Prophet Muhammad (SAW). Both the paternal line (via Qusai ibn Kilab) and maternal line via Aminah (via Zuhrah ibn Kilab) converge at Kilab.`,
    events: [
      {
        titleBn: 'পিতা-মাতা উভয় বংশধারার মিলনস্থল',
        titleEn: 'Meeting Point of Both Parental Lines',
        detailBn: 'তাঁর দুই পুত্র কুসাই ও যুহরা থেকে যথাক্রমে নবীজির পিতা আব্দুল্লাহ ও মাতা আমিনার (রা.) জন্ম।',
        detailEn: 'His sons Qusai and Zuhrah connect both parents of Prophet Muhammad (SAW).',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  qusay: {
    historyBn: `কুসাই ইবনে কিলাব (قُصَيّ) ছিলেন নবীজি (ﷺ)-এর ৪র্থ ঊর্ধ্বতন পিতামহ এবং মক্কার ইতিহাসে এক যুগান্তকারী নেতা। তিনি ছড়িয়ে-ছিটিয়ে থাকা কুরাইশ গোত্রগুলোকে মক্কা মুকাররামায় ঐক্যবদ্ধ করে বসতি স্থাপন করেন—যার কারণে তাঁকে "মুজাম্মি" (ঐক্যবদ্ধকারী) বলা হতো। তিনিই বায়তুল্লাহ শরীফের সমস্ত সম্মানজনক দায়িত্ব (হিজাবাহ/চাবি সংরক্ষণ, সিকায়া/পানি পান, রিফাদা/আতিথেয়তা, দারুন নাদওয়া/সংসদ ও লিওয়া/পতাকাবাহী) কুরাইশদের হাতে সুপ্রতিষ্ঠিত করেন।`,
    historyEn: `Qusai ibn Kilab was the 4th paternal ancestor of Prophet Muhammad (SAW) and the great unifier of Makkah. He brought scattered Quraysh clans together inside Makkah, built Dar al-Nadwah (the civic council), and established structured custodianship of the Ka‘bah including water distribution (Siqayah) and hospitality for pilgrims (Rifadah).`,
    events: [
      {
        titleBn: 'মক্কায় কুরাইশদের ঐক্যবদ্ধ বসতি স্থাপন',
        titleEn: 'Unification of Quraysh in Makkah',
        detailBn: 'পাহাড় ও উপত্যকা থেকে কুরাইশদের বায়তুল্লাহর চারপাশে বসবাসের ব্যবস্থা করেন।',
        detailEn: 'Settled the united Quraysh clans permanently around the Sacred Mosque.',
      },
      {
        titleBn: 'দারুন নাদওয়া ও কা‘বার ৬ দায়িত্ব প্রতিষ্ঠা',
        titleEn: 'Establishment of Ka‘bah Custodianship & Dar al-Nadwah',
        detailBn: 'হাজীদের খাবার, পানি, চাবি সংরক্ষণ ও পরামর্শসভা দারুন নাদওয়া গঠন করেন।',
        detailEn: 'Organized pilgrimage services and civic governance in Makkah.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম · তারীখে তাবারী'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  abd_manaf: {
    historyBn: `আবদে মানাফ ইবনে কুসাই (প্রকৃত নাম আল-মুগীরাহ, عَبْدُ مَنَاف) ছিলেন নবীজি (ﷺ)-এর প্র-প্রপিতামহ (৩য় ঊর্ধ্বতন পিতামহ)। তিনি মক্কায় অত্যন্ত প্রভাবশালী, উদার ও মর্যাদাবান নেতা হিসেবে পরিচিত ছিলেন এবং তাঁর চার পুত্র (হাশিম, আবদে শামস, মুত্তালিব ও নওফল) মক্কার আন্তর্জাতিক বাণিজ্য-ব্যবস্থার ভিত্তি স্থাপন করেন।`,
    historyEn: `Abd Manaf ibn Qusai (Al-Mughirah) was the great-great-grandfather of Prophet Muhammad (SAW), renowned throughout Arabia for nobility and leadership alongside his sons Hashim, Abd Shams, Muttalib, and Nawfal.`,
    events: [
      {
        titleBn: 'হাশিমের পিতা ও মক্কার প্রধান নেতা',
        titleEn: '3rd Ancestor & Leader of Makkah',
        detailBn: 'কুসাই-এর পর বায়তুল্লাহর মর্যাদা ও কুরাইশ নেতৃত্ব বজায় রাখেন।',
        detailEn: 'Upheld Qusai’s civic legacy and fathered Hashim.',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  hashim: {
    historyBn: `হাশিম ইবনে আবদে মানাফ (প্রকৃত নাম আমর, هَاشِم) ছিলেন শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর প্রপিতামহ এবং মর্যাদাবান "বনু হাশিম" গোত্রের মূল পুরুষ। দুর্ভিক্ষের সময় তিনি শাম থেকে রুটি এনে ভিজিয়ে সুরুয়ার সাথে মিশিয়ে (হাশম = ভেঙে চূর্ণ করা) ক্ষুধার্ত মক্কাবাসী ও হাজীদের খাওয়ান—তা থেকেই তাঁর নাম হয় "হাশিম"।\n\nএছাড়া সূরা কুরাইশে (১০৬:১–২) বর্ণিত কুরাইশদের শীত ও গ্রীষ্মের দুটি বিখ্যাত আন্তর্জাতিক বাণিজ্য সফর (শীতে ইয়েমেন ও গ্রীষ্মে শাম)—এই "ঈলাফ" বা নিরাপত্তা চুক্তির সূচনা করেছিলেন হাশিম (রহ.) এবং তাঁর ভ্রাতাগণ। মদিনার বনু নাজ্জারের সালমা বিনতে আমরের সাথে বিবাহের ফলে জন্ম নেন আব্দুল মুত্তালিব; এভাবেই মদিনার আনসারদের সাথে নবীজির নানির দিকের আত্মীয়তা গড়ে ওঠে!`,
    historyEn: `Hashim ibn Abd Manaf (born Amr) was the great-grandfather of Prophet Muhammad (SAW) and eponym of Banu Hashim. During a severe famine, he fed starving pilgrims and Meccans by crumbling bread into rich broth—earning the honorific "Hashim" (crusher of bread).\n\nHe also pioneered the famous winter (Yemen) and summer (Syria) trade treaties immortalized in Surah Quraysh (106:1–2) and wed Salma of Madinah’s Banu Najjar, forging the maternal kinship between Prophet Muhammad (SAW) and the Ansar.`,
    events: [
      {
        titleBn: 'হাজীদের আপ্যায়ন (রিফাদা ও সিকায়া)',
        titleEn: 'Generous Feeding of Pilgrims',
        detailBn: 'দুর্ভিক্ষে হাজীদের গোশত-রুটির সারীদ পরিবেশন করে মক্কার ইতিহাসে অমর হয়ে আছেন।',
        detailEn: 'Fed starving Meccans and pilgrims during famine, earning the name Hashim.',
      },
      {
        titleBn: 'শীত ও গ্রীষ্মের বাণিজ্য চুক্তি (সূরা কুরাইশ ১০৬:২)',
        titleEn: 'Winter & Summer Trade Security (Quran 106:2)',
        detailBn: 'ইয়েমেন ও শামের শাসকদের সাথে কুরাইশ কাফেলার নিরাপদ বাণিজ্য চুক্তি (ঈলাফ) করেন।',
        detailEn: 'Negotiated safe commercial caravans between Yemen and Syria.',
      },
      {
        titleBn: 'মদিনায় বিবাহ ও আব্দুল মুত্তালিবের জন্ম',
        titleEn: 'Marriage in Madinah & Birth of Abd al-Muttalib',
        detailBn: 'মদিনার বনু নাজ্জারে বিবাহের ফলে পরবর্তীতে হিজরতের আত্মীয়তার ভিত্তি রচিত হয়।',
        detailEn: 'Wed Salma bint Amr in Madinah, linking Banu Hashim to the Ansar.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা কুরাইশ ১০৬:১–৪',
      'সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: [
      'Holy Quran: Surah Quraysh 106 · Sirah Ibn Hisham · Ar-Raheeq al-Makhtum',
    ],
  },

  abd_muttalib: {
    historyBn: `আব্দুল মুত্তালিব (শায়বা ইবনে হাশিম, عَبْدُ الْمُطَّلِب) ছিলেন শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর স্নেহময় দাদা ও কুরাইশদের সর্বজনমান্য প্রধান নেতা। মদিনায় শৈশব কাটানোর পর চাচা মুত্তালিব তাঁকে মক্কায় নিয়ে আসেন; পরে স্বপ্নে আদিষ্ট হয়ে দীর্ঘকাল মাটিচাপা পড়ে থাকা পবিত্র "যমযম কূপ" পুনঃখনন করে উদ্ধার করেন (ছহীহ ইতিহাস ও বুখারী)।\n\n৫৭০ খ্রিষ্টাব্দে ইয়েমেনের খ্রিষ্টান শাসক আবরাহা বিশাল হস্তীবাহিনী নিয়ে কা‘বা ধ্বংস করতে এলে আব্দুল মুত্তালিব মক্কাবাসীদের পাহাড়ে সরিয়ে নিয়ে কা‘বার গিলাফ ধরে ঐতিহাসিক ঘোষণা দেন: "আমি কেবল আমার উটের মালিক, আর এই ঘরের একজন রব আছেন—তিনিই স্বয়ং একে রক্ষা করবেন!" আল্লাহ তাআলা আবাবীল পাখির পাথর-বর্ষণে হস্তীবাহিনীকে ধ্বংস করেন (সূরা ফীল ১০৫)।\n\nএকই বছরে তাঁর প্রিয়তম পুত্র আব্দুল্লাহর ওফাতের পর জন্ম নেয় শিশু মুহাম্মাদ (ﷺ)। আব্দুল মুত্তালিব নবজাতক নাতিকে কোলে নিয়ে কা‘বা শরীফের ভেতরে গিয়ে আল্লাহর শুকরিয়া আদায় করেন ও নাম রাখেন "মুহাম্মাদ"। মা আমিনা (রা.)-এর ইন্তেকালের পর ৬ থেকে ৮ বছর বয়স পর্যন্ত তিনিই পরম স্নেহে নবীজি (ﷺ)-কে লালন-পালন করেন।`,
    historyEn: `Abd al-Muttalib (Shaybah ibn Hashim) was the beloved grandfather of Prophet Muhammad (SAW) and revered leader of Makkah. Guided in repeated dreams, he famously rediscovered and excavated the lost Well of Zamzam.\n\nIn the Year of the Elephant (570 CE), when Abraha marched to demolish the Ka‘bah, Abd al-Muttalib stood firm at the door of the Sacred House declaring: "I am the lord of my camels; this House has its own Lord Who will defend it"—witnessing Allah’s destruction of the elephant army (Surah Al-Fil 105).\n\nThat same year, following the death of his son Abdullah, he carried his newborn grandson inside the Ka‘bah, thanked Allah, and named him Muhammad. After Aminah’s passing, he sheltered and loved the Prophet (SAW) dearly until his own death when the Prophet was eight.`,
    events: [
      {
        titleBn: 'যমযম কূপের পুনঃখনন ও পুনরুদ্ধার',
        titleEn: 'Rediscovery of the Well of Zamzam',
        detailBn: 'স্বপ্নে নির্দেশ পেয়ে শতাব্দীর পর হারিয়ে যাওয়া যমযম কূপ পুনরায় খনন করে বের করেন।',
        detailEn: 'Excavated and restored the forgotten Well of Zamzam after guiding visions.',
      },
      {
        titleBn: 'আবরাহার হস্তীবাহিনীর বিরুদ্ধে তাওয়াক্কুল (সূরা ফীল)',
        titleEn: 'Year of the Elephant (Surah Al-Fil)',
        detailBn: 'কা‘বা রক্ষার দায়িত্ব মহান রবের ওপর ছেড়ে দিয়ে মক্কার মানুষের নিরাপত্তা নিশ্চিত করেন।',
        detailEn: 'Entrusted the Ka‘bah’s defense to Allah before Abraha’s army was destroyed.',
      },
      {
        titleBn: 'নবীজি (ﷺ)-এর নামকরণ ও অভিভাবকত্ব',
        titleEn: 'Naming & Guardianship of Prophet (SAW)',
        detailBn: 'নাতিকে কা‘বার ভেতরে নিয়ে "মুহাম্মাদ" নাম রাখেন এবং ৬–৮ বছর বয়স পর্যন্ত পরম স্নেহে লালন করেন।',
        detailEn: 'Named his grandson Muhammad inside the Ka‘bah and raised him with tender care.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আল-ফীল ১০৫:১–৫ · সূরা দুহা ৯৩:৬',
      'সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: [
      'Holy Quran: Surah Al-Fil 105 · Ad-Duha 93:6 · Sirah Ibn Hisham',
    ],
  },

  // --- Uncles, Parents, Wives, Children & 4 Caliphs of Prophet Muhammad (SAW) ---
  abu_talib: {
    historyBn: `আবু তালিব (আবদে মানাফ ইবনে আব্দুল মুত্তালিব, أَبُو طَالِب) ছিলেন শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর আপন চাচা, দাদা আব্দুল মুত্তালিবের পর তাঁর অন্যতম প্রধান অভিভাবক এবং চতুর্থ খলীফা হযরত আলী (রা.)-এর পিতা। মাত্র ৮ বছর বয়স থেকে নবুয়তের দশম বছর পর্যন্ত দীর্ঘ ৪২ বছর তিনি ছায়ার মতো নবীজি (ﷺ)-কে আগলে রেখেছিলেন।\n\nমক্কার কুরাইশ মুশরিকরা যখন বারবার নবীজি (ﷺ)-কে হত্যা বা লাঞ্ছিত করার ষড়যন্ত্র করত এবং বনু হাশিমকে শি‘বে আবী তালিবে ৩ বছর অবরুদ্ধ করে রাখে, তখন আবু তালিব নিজের জীবন, সম্পদ ও নেতৃত্ব ঝুঁকিতে ফেলেও ভাতিজার ওপর কোনো আঁচ আসতে দেননি। তবুও দুর্ভাগ্যবশত পৈতৃক ধর্মের লজ্জায় শেষ মুহূর্তে কালিমা পাঠ না করেই তাঁর মৃত্যু হয়। ছহীহ বুখারী ও মুসলিমে বর্ণিত, তাঁর এই ত্যাগের কারণে কিয়ামতে নবীজি (ﷺ)-এর সুপারিশে তাঁর শাস্তি সর্বনিম্ন পর্যায়ে (দুটি আগুনের জুতা) নামিয়ে দেওয়া হবে।`,
    historyEn: `Abu Talib ibn Abd al-Muttalib was the loving uncle and lifelong protector of Prophet Muhammad (SAW) and father of Ali (RA). Taking custody of the orphaned Muhammad (SAW) at age eight, he defended him resolutely for over forty years—even enduring three years of harsh boycott in Shi‘b Abi Talib alongside Banu Hashim.\n\nThough he never formally uttered the Shahadah out of fear of ancestral reproach, Sahih Hadith confirms that due to his steadfast protection of the Prophet (SAW), Allah lightened his punishment in the Hereafter to the mildest level.`,
    events: [
      {
        titleBn: '৮ বছর বয়স থেকে নবীজির অভিভাবকত্ব ও বাণিজ্য সফর',
        titleEn: 'Guardianship from Age Eight',
        detailBn: 'আব্দুল মুত্তালিবের ওসীয়ত অনুযায়ী নিজের সন্তানদের চেয়েও বেশি স্নেহে নবীজিকে লালন করেন।',
        detailEn: 'Raised the orphaned Prophet (SAW) with deep affection above his own children.',
      },
      {
        titleBn: 'মক্কার ১০ বছর ও শি‘বে আবী তালিবের অবরোধে সুরক্ষা',
        titleEn: 'Shield During Persecution & Boycott',
        detailBn: 'কুরাইশদের হুমকি ও ৩ বছরের সামাজিক বয়কট উপেক্ষা করে নবীজির পাশে অটল থাকেন।',
        detailEn: 'Refused to surrender the Prophet (SAW) even under severe three-year boycott.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৩৮৮৩–৩৮৮৫ · ছহীহ মুসলিম হা/২৪, ২০৯–২১২',
      'আর-রাহীকুল মাখতূম · সীরাতে ইবনে হিশাম',
    ],
    referencesEn: [
      'Sahih al-Bukhari 3883–3885 · Sahih Muslim 209–212',
    ],
  },

  abdullah_father: {
    historyBn: `আব্দুল্লাহ ইবনে আব্দুল মুত্তালিব (عَبْدُ الله) ছিলেন শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর সম্মানিত পিতা। আব্দুল মুত্তালিবের ১০ পুত্রের মধ্যে তিনি ছিলেন সর্বকনিষ্ঠ, পরম স্নেহভাজন এবং পিতার মানত পূরণের ঘটনায় (১০০ উটের বিনিময়ে কুরবানি থেকে মুক্তি পাওয়ায়) তিনি "যবীহ"-র স্মৃতিবহ হিসেবে পরিচিত।\n\nমক্কার বনু যুহরার অভিজাত কন্যা আমিনা বিনতে ওয়াহবের সাথে বিবাহের কিছুকাল পর তিনি ব্যবসায়িক কাজে শাম (সিরিয়া) গমন করেন। ফেরার পথে মদিনায় (ইয়াসরিব) অসুস্থ হয়ে মাত্র ২৫ বছর বয়সে নবীজি (ﷺ)-এর জন্মের পূর্বেই ইন্তেকাল করেন এবং মদিনায় দারুন নাবীগাতে সমাহিত হন।`,
    historyEn: `Abdullah ibn Abd al-Muttalib was the noble father of Prophet Muhammad (SAW). Famously ransomed for one hundred camels when Abd al-Muttalib fulfilled his vow, he married Aminah bint Wahb of Banu Zuhrah. Returning from a trade caravan to Syria, he fell ill in Madinah (Yathrib) and passed away at around age twenty-five before the birth of the Prophet (SAW).`,
    events: [
      {
        titleBn: '১০০ উটের ফিদইয়া ও আমিনা (রা.)-এর সাথে বিবাহ',
        titleEn: 'Ransomed for 100 Camels & Marriage to Aminah',
        detailBn: 'পিতার মানতের লটারি থেকে ১০০ উটের বিনিময়ে মুক্তি পান এবং বনু যুহরার আমিনাকে বিবাহ করেন।',
        detailEn: 'Spared via the ransom of 100 camels and wed Aminah bint Wahb.',
      },
      {
        titleBn: 'শাম থেকে ফেরার পথে মদিনায় ইন্তেকাল',
        titleEn: 'Passing in Madinah Prior to the Prophet’s Birth',
        detailBn: 'নবীজি (ﷺ) মায়ের গর্ভে থাকা অবস্থায়ই মদিনায় মাতুল গোত্রের কাছে ইন্তেকাল করেন।',
        detailEn: 'Died in Yathrib (Madinah) while Prophet Muhammad (SAW) was still in the womb.',
      },
    ],
    referencesBn: [
      'সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম',
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর)',
    ],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  aminah: {
    historyBn: `আমিনা বিনতে ওয়াহব ইবনে আবদে মানাফ ইবনে যুহরা (آمِنَة) ছিলেন শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর মহীয়সী মাতা। সীরাতের বিবরণ অনুযায়ী, নবীজি (ﷺ) গর্ভে থাকাকালে তিনি এক অলৌকিক নূর দেখেন যা শামের বুসরার প্রাসাদসমূহ আলোকিত করে দিয়েছিল (মুসনাদে আহমাদ)।\n\nস্বামী আব্দুল্লাহর ওফাতের পর রবিউল আউয়াল মাসে তিনি নবীজি (ﷺ)-কে জন্ম দেন এবং দাদা আব্দুল মুত্তালিবের কাছে বার্তা পাঠান। শিশুর বয়স যখন ৬ বছর, তখন মা আমিনা ছেলে মুহাম্মাদ (ﷺ) ও পরিচারিকা উম্মে আইমানকে সাথে নিয়ে মদিনায় স্বামীর কবর জিয়ারত ও নানা-গোত্রের সাথে সাক্ষাতের উদ্দেশ্যে যান। মক্কায় ফেরার পথে মক্কা-মদিনার মধ্যবর্তী "আবওয়া" নামক স্থানে তিনি অসুস্থ হয়ে ইন্তেকাল করেন।`,
    historyEn: `Aminah bint Wahb of Banu Zuhrah was the gentle mother of Prophet Muhammad (SAW). Historical accounts report she witnessed a radiant light shining toward the palaces of Syria during her pregnancy. When the Prophet (SAW) was six years old, she took him and nursemaid Umm Ayman to visit his father’s grave and relatives in Madinah—passing away at Abwa on the journey home.`,
    events: [
      {
        titleBn: 'নবীজি (ﷺ)-এর জন্ম ও নূরের সুসংবাদ',
        titleEn: 'Birth of Prophet Muhammad (SAW)',
        detailBn: 'গর্ভকালে শামের প্রাসাদ আলোকিত হওয়ার নূর দর্শন করেন এবং ৫৭০ খ্রিষ্টাব্দে নবীজিকে জন্ম দেন।',
        detailEn: 'Witnessed a radiant light and gave birth to the Final Messenger in Makkah.',
      },
      {
        titleBn: 'মদিনা সফর ও আবওয়ায় ইন্তেকাল',
        titleEn: 'Journey to Madinah & Passing at Abwa',
        detailBn: '৬ বছর বয়সী নবীজিকে নিয়ে মদিনা থেকে ফেরার পথে আবওয়া প্রান্তরে ওফাত লাভ করেন।',
        detailEn: 'Passed away at Abwa on the return from Madinah when the Prophet was six.',
      },
    ],
    referencesBn: [
      'ছহীহ মুসলিম হা/৯৭৬ · মুসনাদে আহমাদ হা/১৭১৫০',
      'সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: ['Sahih Muslim 976 · Musnad Ahmad 17150 · Ar-Raheeq al-Makhtum'],
  },

  al_zubayr: {
    historyBn: `আয-যুবাইর ইবনে আব্দুল মুত্তালিব (الزُّبَيْر) ছিলেন নবীজি (ﷺ)-এর আপন চাচা, আব্দুল্লাহ ও আবু তালিবের সহোদর ভাই। তিনি কুরাইশের এক প্রভাবশালী কবি ও ন্যায়পরায়ণ সরদার ছিলেন। ফিজার যুদ্ধের পর জুলুম প্রতিরোধ ও মজলুমদের অধিকার আদায়ে মক্কায় যে ঐতিহাসিক "হিলফুল ফুযূল" শপথ গঠিত হয়—আয-যুবাইর ছিলেন তার প্রধান উদ্যোক্তা, যেখানে যুবক মুহাম্মাদ (ﷺ) সক্রিয়ভাবে অংশ নিয়েছিলেন (আর-রাহীকুল মাখতূম)।`,
    historyEn: `Al-Zubayr ibn Abd al-Muttalib was an honorable uncle of Prophet Muhammad (SAW) and full brother of Abdullah and Abu Talib. He initiated the celebrated Hilf al-Fudul (League of the Virtuous) pact in Makkah to defend the oppressed—a covenant the young Prophet (SAW) proudly attended.`,
    events: [
      {
        titleBn: 'হিলফুল ফুযূল প্রতিষ্ঠার অন্যতম প্রধান উদ্যোগী',
        titleEn: 'Co-Founder of Hilf al-Fudul Pact',
        detailBn: 'মক্কায় নিপীড়িতদের রক্ষায় তাঁর ডাকেই হিলফুল ফুযূল চুক্তি অনুষ্ঠিত হয়, যা নবীজি (ﷺ) নবুয়তের পরও প্রশংসা করেছেন।',
        detailEn: 'Organized the chivalrous pact against oppression praised later by the Prophet (SAW).',
      },
    ],
    referencesBn: ['সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sirah Ibn Hisham · Ar-Raheeq al-Makhtum'],
  },

  hamza: {
    historyBn: `হযরত হামযা ইবনে আব্দুল মুত্তালিব (রা.) ছিলেন রাসূলুল্লাহ (ﷺ)-এর চাচা, প্রায় সমবয়সী দুধভাই (ছুওয়ায়বা-র সূত্রে) এবং ইসলামের ইতিহাসে "আসাদুল্লাহ ওয়া আসাদু রাসূলিহ" (আল্লাহ ও তাঁর রাসূলের সিংহ) ও "সাইয়্যেদুশ শুহাদা" (শহীদদের সরদার)। নবুয়তের ৬ষ্ঠ বর্ষে আবু জাহলের ঔদ্ধত্যের প্রতিবাদ করে তিনি সাহসিকতার সাথে ইসলাম গ্রহণ করেন—যার ফলে মক্কায় দুর্বল মুসলিমদের মনোবল বহু গুণে বেড়ে যায়।\n\nবদর যুদ্ধে তিনি অসাধারণ বীরত্ব প্রদর্শন করেন। পরবর্তীতে ৩য় হিজরীতে উহুদের প্রান্তরে বীরত্বের সাথে লড়াই করতে গিয়ে ওয়াহশী ইবনে হারবের নিক্ষিপ্ত বর্শার আঘাতে তিনি শাহাদাত বরণ করেন। প্রিয় চাচার শাহাদাতে নবীজি (ﷺ) গভীরভাবে শোকাভিভূত হয়েছিলেন।`,
    historyEn: `Hamza ibn Abd al-Muttalib (RA) was the beloved uncle and foster-brother of Prophet Muhammad (SAW), renowned as "Asadullah" (Lion of Allah) and "Sayyid ash-Shuhada" (Chief of Martyrs). His bold conversion in the 6th year of Prophethood immensely strengthened early Muslims in Makkah. After heroic valor at Badr, he achieved martyrdom at the Battle of Uhud (3 AH).`,
    events: [
      {
        titleBn: 'মক্কায় সাহসী ইসলাম গ্রহণ (নবুয়তের ৬ষ্ঠ বর্ষ)',
        titleEn: 'Courageous Embrace of Islam',
        detailBn: 'আবু জাহলের অপমানের জবাবে প্রকাশ্যে ইসলাম ঘোষণা করে মুসলিমদের শক্তি বৃদ্ধি করেন।',
        detailEn: 'Publicly defended the Prophet (SAW) and embraced Islam, bolstering the community.',
      },
      {
        titleBn: 'বদর যুদ্ধে বীরত্ব ও উহুদে শাহাদাত (৩ হিজরী)',
        titleEn: 'Heroism at Badr & Martyrdom at Uhud',
        detailBn: 'উহুদের ময়দানে শহীদ হয়ে "সাইয়্যেদুশ শুহাদা" উপাধিতে ভূষিত হন।',
        detailEn: 'Fought heroically at Badr and achieved martyrdom at Uhud.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৪০৭২ · সীরাতে ইবনে হিশাম · আর-রাহীকুল মাখতূম',
    ],
    referencesEn: ['Sahih al-Bukhari 4072 · Ar-Raheeq al-Makhtum'],
  },

  al_abbas: {
    historyBn: `হযরত আল-আব্বাস ইবনে আব্দুল মুত্তালিব (রা.) ছিলেন রাসূলুল্লাহ (ﷺ)-এর কনিষ্ঠ চাচা, হিজরতের আগে আকাবার দ্বিতীয় শপথে মদিনার আনসারদের কাছ থেকে নবীজির নিরাপত্তার দৃঢ় প্রতিশ্রুতি আদায়কারী অভিভাবক এবং "উম্মতের রঈসুল মুফাসসিরীন" হযরত আব্দুল্লাহ ইবনে আব্বাস (রা.)-এর পিতা। মক্কা বিজয়ের পূর্বে আনুষ্ঠানিক হিজরত করেন এবং হুনাইনের যুদ্ধে ছত্রভঙ্গ মুসলিম বাহিনীকে উচ্চস্বরে ডেকে একত্রিত করতে ঐতিহাসিক ভূমিকা পালন করেন (ছহীহ মুসলিম হা/১৭৭৫)।`,
    historyEn: `Al-Abbas ibn Abd al-Muttalib (RA) was the respected uncle of Prophet Muhammad (SAW) and father of the great Quran scholar Abdullah ibn Abbas (RA). He stood beside the Prophet (SAW) during the Second Pledge of Aqabah, migrated before the Conquest of Makkah, and rallied scattered believers with his booming voice at the Battle of Hunayn (Sahih Muslim 1775).`,
    events: [
      {
        titleBn: 'আকাবার দ্বিতীয় শপথে নবীজির নিরাপত্তা নিশ্চিতকরণ',
        titleEn: 'Guardian at Second Pledge of Aqabah',
        detailBn: 'আনসারদের কাছ থেকে মক্কার চেয়েও কঠিনভাবে নবীজিকে রক্ষার অঙ্গীকার গ্রহণ করেন।',
        detailEn: 'Witnessed and secured the Ansar’s pledge of protection before Hijrah.',
      },
      {
        titleBn: 'হুনাইনের যুদ্ধে মুসলিম বাহিনীকে আহ্বান (মুসলিম হা/১৭৭৫)',
        titleEn: 'Rallying the Ranks at Hunayn',
        detailBn: 'প্রাথমিক বিপর্যয়ের মুহূর্তে "ইয়া আসহাবাস সামুরাহ!" ডেকে সাহাবিদের একত্রিত করেন।',
        detailEn: 'Called out forcefully to regroup the Companions at Hunayn.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৩৭১০ · ছহীহ মুসলিম হা/১৭৭৫',
      'আর-রাহীকুল মাখতূম',
    ],
    referencesEn: ['Sahih al-Bukhari 3710 · Sahih Muslim 1775'],
  },

  abu_lahab: {
    historyBn: `আবু লাহাব (আব্দুল উযযা ইবনে আব্দুল মুত্তালিব) ছিল রাসূলুল্লাহ (ﷺ)-এর চাচা হয়েও ইসলামের অন্যতম ভয়ংকর ও প্রকাশ্য শত্রু। সাফা পাহাড়ে নবীজি (ﷺ) যখন কুরাইশদের এক আল্লাহর দিকে দাওয়াত দিলেন, তখন সে সর্বপ্রথম অশালীন ভাষায় বলেছিল: "তাব্বান লাকা—তুমি ধ্বংস হও! এজন্যই কি আমাদের ডেকেছ?"\n\nতার এবং তার স্ত্রী উম্মে জামীলের ক্রমাগত নির্যাতন ও শত্রুতার জবাবে আল্লাহ তাআলা সমগ্র সূরা আল-মাসাদ (সূরা ১১১) অবতীর্ণ করেন, যেখানে তাদের উভয়ের ইহকালীন অপমান ও পরকালীন জাহান্নামের শাস্তির ঘোষণা রয়েছে—যা প্রমাণ করে যে নবী-বংশের রক্তের সম্পর্ক নয়, বরং ঈমান ও আনুগত্যই নাজাতের একমাত্র পথ।`,
    historyEn: `Abu Lahab (Abdul-Uzza ibn Abd al-Muttalib) was an uncle of Prophet Muhammad (SAW) who became one of Islam’s fiercest enemies. At Mount Safa, he publicly cursed the Prophet’s call—prompting the revelation of Surah Al-Masad (111), warning of the doom of both Abu Lahab and his hostile wife, proving that blood kinship cannot substitute for faith.`,
    events: [
      {
        titleBn: 'সাফা পাহাড়ে বিরোধিতা ও সূরা মাসাদ অবতরণ (সূরা ১১১)',
        titleEn: 'Hostility at Mount Safa & Surah Al-Masad',
        detailBn: 'ইসলামের প্রকাশ্য দাওয়াতের প্রথম দিনেই বিরোধিতা করায় কুরআনে চিরতরে নিন্দিত হয়।',
        detailEn: 'Opposed the Prophet’s first public call and is explicitly rebuked in Surah 111.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আল-মাসাদ ১১১:১–৫',
      'ছহীহ বুখারী হা/৪৭৭০ · তাফসীরে ইবনে কাছীর',
    ],
    referencesEn: ['Holy Quran: Surah Al-Masad 111 · Sahih al-Bukhari 4770'],
  },

  khadijah: {
    historyBn: `উম্মুল মুমিনীন হযরত খাদীজা বিনতে খুওয়াইলিদ (রা.) ছিলেন রাসূলুল্লাহ (ﷺ)-এর প্রথমা ও প্রিয়তমা সহধর্মিণী এবং সমগ্র উম্মতের মধ্যে সর্বপ্রথম ঈমান আনয়নকারী। বিয়ের আগে সততা ও আমানতদারিতার কারণে মুগ্ধ হয়ে তিনি নবীজি (ﷺ)-কে বিবাহের প্রস্তাব পাঠান এবং ২৫ বছর ধরে সুখ-দুঃখের প্রতিটি মুহূর্তে অবিচল ছিলেন।\n\nহেরা গুহায় প্রথম ওহী (সূরা আলাক্ব) অবতীর্ণের পর নবীজি (ﷺ) কম্পিত অবস্থায় বাড়ি ফিরলে খাদীজা (রা.) যে অমর সান্ত্বনা বাণী শুনিয়েছিলেন, তা ইতিহাসে স্বর্ণাক্ষরে লেখা: "কখনোই না! আল্লাহ আপনাকে কখনোই অপমানিত করবেন না; আপনি তো আত্মীয়তার সম্পর্ক রক্ষা করেন, অসহায়ের বোঝা বহন করেন, নিঃস্বকে দান করেন ও মেহমানদারি করেন!" (ছহীহ বুখারী হা/৩)।\n\nনবুয়তের ১০ম বর্ষে শি‘বে আবী তালিবের ৩ বছরের অবরোধের কষ্ট সহ্য করার পর তিনি ইন্তেকাল করেন; নবীজি (ﷺ) তাঁর বিরহে বছরটিকে "আমুল হুযন" (দুঃখের বছর) ঘোষণা করেন। আল্লাহ জিবরীল (আ.)-এর মাধ্যমে তাঁকে সালাম ও জান্নাতে মুক্তার নির্মিত শান্তিময় প্রাসাদের সুসংবাদ পাঠিয়েছিলেন (ছহীহ বুখারী হা/৩৮২০)।`,
    historyEn: `Khadijah bint Khuwaylid (RA) was the first wife of Prophet Muhammad (SAW), the very first person to embrace Islam, and mother of six of his children. When the first revelation shook the Prophet (SAW) in Cave Hira, she comforted him with unwavering faith and brought him to Waraqah ibn Nawfal (Sahih al-Bukhari 3).\n\nShe sacrificed her entire wealth supporting the early Muslim community, endured the three-year boycott at Shi‘b Abi Talib, and passed away in the Year of Sorrow (10th Year of Prophethood). Allah Himself sent her greetings of peace via Angel Jibril (AS) and glad tidings of a tranquil palace of hollowed pearl in Paradise (Sahih al-Bukhari 3820).`,
    events: [
      {
        titleBn: 'প্রথম ওহী ও প্রথম ঈমান গ্রহণ (বুখারী হা/৩)',
        titleEn: 'First Revelation & First Believer',
        detailBn: 'হেরা গুহা থেকে ফেরার পর নবীজিকে সাহস জোগান এবং সর্বপ্রথম ইসলাম গ্রহণ করেন।',
        detailEn: 'Reassured the Prophet (SAW) upon initial revelation and became the first Muslim.',
      },
      {
        titleBn: 'জান্নাতে মুক্তার প্রাসাদ ও আল্লাহর সালাম (বুখারী হা/৩৮২০)',
        titleEn: 'Greetings from Allah & Palace in Paradise',
        detailBn: 'জিবরীল (আ.)-এর মাধ্যমে আল্লাহ তাঁকে সালাম ও কোলাহলহীন জান্নাতি প্রাসাদের সুসংবাদ দেন।',
        detailEn: 'Honored by direct greetings of peace from Allah and Jibril (AS).',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৩, ৩৮১৫–৩৮২০ · ছহীহ মুসলিম হা/২৪৩২',
      'আর-রাহীকুল মাখতূম',
    ],
    referencesEn: ['Sahih al-Bukhari 3, 3815–3820 · Sahih Muslim 2432'],
  },

  aisha: {
    historyBn: `উম্মুল মুমিনীন হযরত আয়েশা আস-সিদ্দীকাহ (রা.) ছিলেন প্রথম খলীফা হযরত আবু বকর (রা.)-এর কন্যা, রাসূলুল্লাহ (ﷺ)-এর প্রিয় স্ত্রী এবং ইসলামী শরীয়ত, ফিকহ ও হাদীসের অন্যতম শ্রেষ্ঠ শিক্ষিকা। নবীজি (ﷺ)-এর ওফাতের সময়েও তিনিই তাঁর সেবা করেছিলেন এবং তাঁরই কক্ষে নবীজি (ﷺ) ওফাত লাভ করে সমাহিত হন।\n\nমোট ২,২১০টি হাদীস বর্ণনা করে তিনি সর্বাধিক হাদীস বর্ণনাকারী সাহাবিদের কাতারে চতুর্থ এবং নারীদের মধ্যে প্রথম। সূরা নূরে (২৪:১১–২৬) আল্লাহ তাঁর পবিত্রতা ও নির্দোষতার ঘোষণা ওহী হিসেবে চিরস্থায়ী করে দিয়েছেন।`,
    historyEn: `Aisha bint Abi Bakr (RA), Mother of the Believers and daughter of the first Caliph Abu Bakr (RA), was one of the foremost jurists and scholars of early Islam—narrating 2,210 Hadiths. Her innocence and honor against slander were forever vindicated by Allah through revelation in Surah An-Nur (24:11–26).`,
    events: [
      {
        titleBn: 'সূরা নূরে পবিত্রতার আসমানি সনদ (২৪:১১–২৬)',
        titleEn: 'Divine Vindication in Surah An-Nur',
        detailBn: 'ইফকের মিথ্যা অপবাদের জবাবে আল্লাহ তাআলা কুরআনের আয়াত নাযিল করে তাঁর সম্মান রক্ষা করেন।',
        detailEn: 'Allah revealed verses in Surah An-Nur establishing her complete innocence.',
      },
      {
        titleBn: '২,২১০ হাদীসের বর্ণনাকারী ও উম্মতের মুফতিয়া',
        titleEn: 'Preserver of 2,210 Hadiths',
        detailBn: 'সাহাবা ও তাবেঈনদের জটিল শরয়ী ও পারিবারিক মাসআলার সমাধান দিতেন।',
        detailEn: 'Guided Companions and Tabi‘in on jurisprudence and prophetic sunnah.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আন-নূর ২৪:১১–২৬',
      'ছহীহ বুখারী হা/৩৭৭০, ৪১৪১ · ছহীহ মুসলিম হা/২৪৪১',
    ],
    referencesEn: ['Holy Quran: 24:11–26 · Sahih al-Bukhari 3770, 4141'],
  },

  hafsa: {
    historyBn: `উম্মুল মুমিনীন হযরত হাফসা (রা.) ছিলেন দ্বিতীয় খলীফা হযরত উমর ইবনুল খাত্তাব (রা.)-এর কন্যা এবং প্রখ্যাত বদরী সাহাবি খুনাইস ইবনে হুযাফার বিধবা পত্নী। ৩য় হিজরীতে নবীজি (ﷺ) তাঁকে বিবাহ করেন।\n\nইসলামের ইতিহাসে তাঁর সবচেয়ে বড় অবদান হলো—আবু বকর (রা.)-এর যুগে সংকলিত পবিত্র কুরআনের মূল পাণ্ডুলিপি (মুসহাফ) তাঁর তত্ত্বাবধানে পরম আমানত হিসেবে সংরক্ষিত ছিল, যা দেখে পরবর্তীতে উসমান (রা.) মুসলিম বিশ্বে কুরআনের প্রামাণ্য কপিসমূহ প্রেরণ করেন (ছহীহ বুখারী হা/৪৯৮৭)।`,
    historyEn: `Hafsa bint Umar (RA) was the daughter of the second Caliph Umar ibn al-Khattab (RA), noted for intense worship, fasting, and scholarship. After Abu Bakr and Umar (RA) compiled the first complete Mushaf of the Quran, it remained safely entrusted in her care until Caliph Uthman (RA) used it to distribute standardized copies across the Muslim world (Sahih al-Bukhari 4987).`,
    events: [
      {
        titleBn: 'পবিত্র কুরআনের মূল মুসহাফ সংরক্ষণ (বুখারী হা/৪৯৮৭)',
        titleEn: 'Custodian of the Compiled Mushaf',
        detailBn: 'আবু বকর ও উমর (রা.)-এর সংকলিত কুরআনের কপি আমানত হিসেবে রক্ষা করে উম্মতের অশেষ উপকার করেন।',
        detailEn: 'Safeguarded the master manuscript of the Quran used under Caliph Uthman (RA).',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/৪৯৮৬–৪৯৮৭ · সুনানে নাসাঈ'],
    referencesEn: ['Sahih al-Bukhari 4986–4987'],
  },

  maria_qibtiyya: {
    historyBn: `হযরত মারিয়া আল-কিবতিয়্যা (রা.) ছিলেন মিসরের শাসক মুকাউকিসের পাঠানো একজন মর্যাদাবান নারী, যিনি ইসলাম গ্রহণ করেন এবং ৮ম হিজরীতে রাসূলুল্লাহ (ﷺ)-এর কনিষ্ঠ পুত্র হযরত ইবরাহীম (রা.)-এর মাতা হওয়ার সৌভাগ্য অর্জন করেন (সীরাত ও তাবাকাতে ইবনে সা‘দ)।`,
    historyEn: `Maria al-Qibtiyya (RA) arrived from Egypt, embraced Islam, and became the honored mother of Ibrahim (RA), the youngest child of Prophet Muhammad (SAW) born in 8 AH in Madinah.`,
    events: [
      {
        titleBn: 'ইবরাহীম ইবনে মুহাম্মাদ (রা.)-এর মাতা',
        titleEn: 'Mother of Ibrahim ibn Muhammad',
        detailBn: 'মদিনায় নবীজি (ﷺ)-এর কনিষ্ঠ সন্তানের জন্ম দিয়ে সম্মানিত হন।',
        detailEn: 'Bore the Prophet’s youngest son Ibrahim in 8 AH.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/১৩০৩ · আল-ইসাবাহ ও তাবাকাতে ইবনে সা‘দ'],
    referencesEn: ['Sahih al-Bukhari 1303 · Tabaqat Ibn Sa‘d'],
  },

  fatimah: {
    historyBn: `হযরত ফাতিমা আয-যাহরা (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও খাদীজা (রা.)-এর কনিষ্ঠা এবং সর্বাধিক প্রিয় কন্যা। ২য় হিজরীতে হযরত আলী (রা.)-এর সাথে তাঁর বিবাহ হয় এবং তাঁদের ঘরেই জন্ম নেন জান্নাতের যুবকদের সর্দার হযরত হাসান ও হযরত হুসাইন (রা.)।\n\nনবীজি (ﷺ) বলেছেন: "ফাতিমা আমার দেহের অংশ; যে তাকে কষ্ট দিল, সে আমাকেই কষ্ট দিল" (ছহীহ বুখারী হা/৩৭৬৭)। নবীজি (ﷺ)-এর ওফাতের প্রাক্কালে তিনি কন্যা ফাতিমাকে জানিয়েছিলেন যে, জান্নাতের মুমিন নারীদের সরদার হিসেবে তুমিই আমার পরিবারের মধ্যে সর্বপ্রথম আমার সাথে মিলিত হবে—এবং নবীজির ওফাতের মাত্র ছয় মাস পর ১১ হিজরীতে তিনি ইন্তেকাল করেন (ছহীহ বুখারী হা/৩৬২৪)।`,
    historyEn: `Fatimah az-Zahra (RA) was the youngest and deeply cherished daughter of Prophet Muhammad (SAW) and Khadijah (RA), wife of Ali ibn Abi Talib (RA), and mother of Hasan and Husayn (RA). Honored by the Prophet (SAW) as Leader of the Women of Paradise (Sahih al-Bukhari 3624), she passed away six months after her father in 11 AH, becoming the first member of his family to rejoin him.`,
    events: [
      {
        titleBn: 'আলী (রা.)-এর সাথে বিবাহ ও হাসান-হুসাইন (রা.)-এর জন্ম',
        titleEn: 'Marriage to Ali (RA) & Ahl al-Bayt',
        detailBn: 'নবুয়তী পরিবারের পবিত্র বংশধারা তাঁর সন্তান হাসান ও হুসাইন (রা.)-এর মাধ্যমেই অব্যাহত থাকে।',
        detailEn: 'Married Ali (RA) in 2 AH; through their sons continues the Prophet’s living progeny.',
      },
      {
        titleBn: 'জান্নাতের নারীদের সরদার উপাধি (বুখারী হা/৩৬২৪)',
        titleEn: 'Leader of Women of Paradise',
        detailBn: 'ওফাতের প্রাক্কালে নবীজি (ﷺ) তাঁকে জান্নাতের নারীদের সরদার হওয়ার সুসংবাদ দেন।',
        detailEn: 'Given glad tidings by the Prophet (SAW) before his passing.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/৩৬২৩–৩৬২৪, ৩৭৬৭ · ছহীহ মুসলিম হা/২৪৪৯–২৪৫০'],
    referencesEn: ['Sahih al-Bukhari 3623–3624, 3767 · Sahih Muslim 2449–2450'],
  },

  zainab_bint_muhammad: {
    historyBn: `হযরত যায়নাব (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও খাদীজা (রা.)-এর জ্যেষ্ঠা কন্যা। নবুয়তের পূর্বে আবুল আস ইবনে রাবীর সাথে তাঁর বিবাহ হয়। বদর যুদ্ধে আবুল আস বন্দী হলে যায়নাব (রা.) মুক্তিপণ হিসেবে মা খাদীজা (রা.)-এর দেওয়া গলার হার পাঠিয়ে দেন—যা দেখে নবীজি (ﷺ) আবেগাপ্লুত হয়ে সাহাবিদের অনুমতি নিয়ে হার ফিরিয়ে দেন এবং যায়নাব (রা.)-কে মদিনায় পাঠাতে বলেন। পরবর্তীতে আবুল আস ইসলাম গ্রহণ করে মদিনায় এসে তাঁদের দাম্পত্য পুনর্মিলিত হয় এবং ৮ম হিজরীতে যায়নাব (রা.) ইন্তেকাল করেন।`,
    historyEn: `Zainab bint Muhammad (RA) was the eldest daughter of Prophet Muhammad (SAW) and Khadijah (RA). Following the Battle of Badr, her devoted husband Abul-As later embraced Islam and rejoined her in Madinah before her passing in 8 AH.`,
    events: [
      {
        titleBn: 'বদরের পর মুক্তিপণের হার ও মদিনায় হিজরত',
        titleEn: 'Badr Necklace & Migration to Madinah',
        detailBn: 'মা খাদীজার হার মুক্তিপণ হিসেবে দেখে নবীজি (ﷺ) অত্যন্ত আবেগাপ্লুত হন; পরে তিনি মদিনায় হিজরত করেন।',
        detailEn: 'Migrated to Madinah after Badr and later joyfully reunited when Abul-As became Muslim.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী · সুনানে আবু দাউদ হা/২৬৯২ · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sunan Abi Dawud 2692 · Ar-Raheeq al-Makhtum'],
  },

  ruqayyah: {
    historyBn: `হযরত রুকাইয়া (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও খাদীজা (রা.)-এর দ্বিতীয়া কন্যা এবং তৃতীয় খলীফা হযরত উসমান ইবনে আফফান (রা.)-এর স্ত্রী। প্রাথমিক নির্যাতনের যুগে স্বামীর সাথে তিনি হাবশায় (আবিসিনিয়ায়) এবং পরবর্তীতে মদিনায় হিজরত করেন। ২য় হিজরীতে বদরের যুদ্ধের সময় তিনি কঠিন অসুস্থ থাকায় নবীজি (ﷺ) উসমান (রা.)-কে তাঁর সেবার জন্য মদিনায় রেখে যান এবং বদরের বিজয়ের সংবাদ যেদিন মদিনায় পৌঁছে, সেদিনই রুকাইয়া (রা.) ইন্তেকাল করেন (ছহীহ বুখারী)।`,
    historyEn: `Ruqayyah (RA) was the second daughter of Prophet Muhammad (SAW) and Khadijah (RA) and wife of Uthman ibn Affan (RA). Together they performed both Hijrahs—to Abyssinia and Madinah. Falling gravely ill during the Battle of Badr (2 AH), she passed away on the very day news of the Muslim victory reached Madinah.`,
    events: [
      {
        titleBn: 'হাবশা ও মদিনায় দুই হিজরত (উসমান রা.-এর সাথে)',
        titleEn: 'Two Migrations with Uthman (RA)',
        detailBn: 'প্রথম দলটির সাথে হাবশায় ও পরবর্তীতে মদিনায় হিজরত করে ত্যাগের দৃষ্টান্ত রাখেন।',
        detailEn: 'Migrated both to Abyssinia and Madinah alongside Uthman (RA).',
      },
      {
        titleBn: 'বদরের দিন মদিনায় ইন্তেকাল (২ হিজরী)',
        titleEn: 'Passing in Madinah (2 AH)',
        detailBn: 'বদর যুদ্ধের দিন অসুস্থ অবস্থায় ইন্তেকাল করেন; উসমান (রা.) তাঁর সেবায় নিয়োজিত ছিলেন।',
        detailEn: 'Passed away on the day of Badr’s victory while Uthman (RA) tended her.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/৩১৩০, ৩৬৯৮ · আর-রাহীকুল মাখতূম'],
    referencesEn: ['Sahih al-Bukhari 3130, 3698'],
  },

  umme_kulthum: {
    historyBn: `হযরত উম্মে কুলসুম (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও খাদীজা (রা.)-এর তৃতীয়া কন্যা। বদরের পর রুকাইয়া (রা.)-এর ইন্তেকাল হলে ৩য় হিজরীতে নবীজি (ﷺ) হযরত উসমান (রা.)-এর সাথে তাঁর বিবাহ দেন—যার ফলে উসমান (রা.) "যুন্নূরাইন" (দুই আলোর অধিকারী) উপাধি লাভ করেন। ৯ম হিজরীতে তিনি মদিনায় ইন্তেকাল করেন এবং জান্নাতুল বাকীতে সমাহিত হন।`,
    historyEn: `Umme Kulthum (RA) was the third daughter of Prophet Muhammad (SAW) and Khadijah (RA). Married to Uthman ibn Affan (RA) in 3 AH after the passing of her sister Ruqayyah (RA)—earning Uthman the title "Dhun-Nurayn" (Possessor of Two Lights)—she passed away peacefully in Madinah in 9 AH.`,
    events: [
      {
        titleBn: '৩য় হিজরীতে উসমান (রা.)-এর সাথে বিবাহ (যুন্নূরাইন)',
        titleEn: 'Marriage to Uthman (RA) in 3 AH',
        detailBn: 'রুকাইয়া (রা.)-এর পর নবী-কন্যা উম্মে কুলসুম (রা.)-কে বিয়ে করায় উসমান (রা.) যুন্নূরাইন হন।',
        detailEn: 'Completed Uthman’s unique honor as Dhun-Nurayn.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/১২৮৫, ১৩৪২ · আল-ইসাবাহ'],
    referencesEn: ['Sahih al-Bukhari 1285, 1342'],
  },

  qasim: {
    historyBn: `হযরত কাসিম (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও খাদীজা (রা.)-এর গর্ভজাত প্রথম সন্তান ও জ্যেষ্ঠ পুত্র। নবুয়তের পূর্বে মক্কায় তাঁর জন্ম হয় এবং তাঁরই নামানুসারে রাসূলুল্লাহ (ﷺ)-এর সম্মানজনক কুনিয়াত (উপনাম) হয় "আবুল কাসিম"। প্রায় দুই বছর বয়সে হাঁটা শেখার সময় মক্কায় তিনি ইন্তেকাল করেন (ছহীহ বুখারী ও ইবনে সা‘দ)।`,
    historyEn: `Qasim ibn Muhammad (RA) was the firstborn child and eldest son of Prophet Muhammad (SAW) and Khadijah (RA), born in Makkah before Prophethood—from whom the Prophet received his beloved kunyah "Abul-Qasim." He passed away in early childhood in Makkah.`,
    events: [
      {
        titleBn: 'নবীজির প্রথম সন্তান ও "আবুল কাসিম" কুনিয়াত',
        titleEn: 'Firstborn Son & Kunyah Abul-Qasim',
        detailBn: 'তাঁর নামেই নবীজি (ﷺ)-কে "আবুল কাসিম" ডাকা হতো; শৈশবেই মক্কায় ইন্তেকাল করেন।',
        detailEn: 'Gave the Prophet (SAW) the kunyah Abul-Qasim before passing in infancy.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/৩৫৩৭ · তাবাকাতে ইবনে সা‘দ'],
    referencesEn: ['Sahih al-Bukhari 3537 · Tabaqat Ibn Sa‘d'],
  },

  abdullah_ibn_muhammad: {
    historyBn: `হযরত আব্দুল্লাহ (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও খাদীজা (রা.)-এর কনিষ্ঠ পুত্র, যিনি মক্কায় নবুয়ত লাভের পর জন্ম নেওয়ায় "তাইয়িব" (পবিত্র) ও "তাহির" (নির্মল) নামেও প্রসিদ্ধ ছিলেন। শৈশবেই মক্কায় তাঁর ইন্তেকাল হলে কাফেররা নবীজিকে "আবতার" (নির্বংশ) বলে কটূক্তি করেছিল; যার জবাবে আল্লাহ তাআলা "সূরা আল-কাওসার" (১০৮) নাযিল করে ঘোষণা করেন—আপনার শত্রুরাই নির্বংশ, আপনার জন্য রয়েছে কাওসার!`,
    historyEn: `Abdullah ibn Muhammad (RA), also affectionately known as At-Tayyib and At-Tahir, was born in Makkah to Prophet Muhammad (SAW) and Khadijah (RA). Upon his passing in infancy, opponents mocked the Prophet (SAW) as being "cut off without male legacy"—prompting the revelation of Surah Al-Kawthar (108).`,
    events: [
      {
        titleBn: 'শৈশবে ওফাত ও সূরা আল-কাওসারের প্রেক্ষাপট (১০৮:১–৩)',
        titleEn: 'Passing & Revelation of Surah Al-Kawthar',
        detailBn: 'তাঁর ওফাতে শত্রুদের কটূক্তির জবাবে আল্লাহ নবীজিকে চিরস্থায়ী কাওসারের সুসংবাদ দেন।',
        detailEn: 'Following his death, Surah Al-Kawthar refuted enemies mocking the Prophet’s legacy.',
      },
    ],
    referencesBn: ['তাফসীরে ইবনে কাছীর (সূরা কাওসার ১০৮) · আল-ইসাবাহ'],
    referencesEn: ['Tafsir Ibn Kathir on Surah 108 · Al-Isabah'],
  },

  ibrahim_ibn_muhammad: {
    historyBn: `হযরত ইবরাহীম (রা.) ছিলেন রাসূলুল্লাহ (ﷺ) ও মারিয়া আল-কিবতিয়্যা (রা.)-এর পুত্র, যাঁর জন্ম হয় ৮ম হিজরীতে মদিনায়। আনন্দের সাথে নবীজি (ﷺ) সপ্তম দিনে আকীকা করে তাঁর পূর্বপুরুষ খলীলুল্লাহ ইবরাহীম (আ.)-এর নামে নাম রাখেন "ইবরাহীম"।\n\nপ্রায় ১৬–১৮ মাস বয়সে ১০ম হিজরীতে তিনি অসুস্থ হয়ে ইন্তেকাল করেন। নবীজি (ﷺ) সন্তানকে বুকে জড়িয়ে নীরবে অশ্রু বিসর্জন করে বলেন: "চোখ অশ্রুসিক্ত হয়, অন্তর ব্যথিত হয়, তবে আমরা কেবল তাই বলি যা আমাদের রবকে সন্তুষ্ট করে; হে ইবরাহীম! তোমার বিচ্ছেদে আমরা গভীরভাবে শোকার্ত" (ছহীহ বুখারী হা/১৩০৩)। সেদিনই সূর্যগ্রহণ হলে অজ্ঞ মানুষেরা ভাবল ইবরাহীমের মৃত্যুর কারণে গ্রহণ লেগেছে—তখন নবীজি (ﷺ) তা খণ্ডন করে ঘোষণা করেন: "সূর্য ও চন্দ্র কারও জন্ম বা মৃত্যুর জন্য গ্রহণ হয় না।"`,
    historyEn: `Ibrahim ibn Muhammad (RA) was the youngest son of Prophet Muhammad (SAW), born in Madinah in 8 AH to Maria al-Qibtiyya (RA) and named after Prophet Ibrahim (AS). When he passed away at around 16–18 months old, the Prophet (SAW) wept tenderly and taught the Ummah balanced grief: "The eye weeps and the heart grieves, yet we say only what pleases our Lord" (Sahih al-Bukhari 1303). That same day, a solar eclipse occurred, allowing the Prophet (SAW) to dispel superstition that eclipses happen for anyone’s death.`,
    events: [
      {
        titleBn: 'অশ্রুসিক্ত বিদায় ও সন্তুষ্টির শিক্ষা (বুখারী হা/১৩০৩)',
        titleEn: 'Tender Grief & Patience (Bukhari 1303)',
        detailBn: 'নবীজি (ﷺ) নীরবে কেঁদে আল্লাহর ফয়সালার ওপর সন্তুষ্ট থাকার জীবন্ত শিক্ষা দেন।',
        detailEn: 'Taught humanity compassionate grief combined with total submission to Allah.',
      },
      {
        titleBn: 'সূর্যগ্রহণের কুসংস্কার খণ্ডন (বুখারী হা/১০৪৩)',
        titleEn: 'Dispelling Eclipse Superstition',
        detailBn: 'সূর্যগ্রহণ কারও মৃত্যুতে হয় না—ঘোষণা দিয়ে তাওহীদী বিজ্ঞানসম্মত চেতনা প্রতিষ্ঠা করেন।',
        detailEn: 'Corrected people who linked the solar eclipse on the day of his passing to his death.',
      },
    ],
    referencesBn: ['ছহীহ বুখারী হা/১০৪৩, ১৩০৩ · ছহীহ মুসলিম হা/২৩১৫'],
    referencesEn: ['Sahih al-Bukhari 1043, 1303 · Sahih Muslim 2315'],
  },

  abu_bakr: {
    historyBn: `হযরত আবু বকর আস-সিদ্দীক (রা.) (আব্দুল্লাহ ইবনে আবী কুহাফাহ, মৃত্যুর সন ১৩ হিজরী) ছিলেন নবীজি (ﷺ)-এর আজীবন ঘনিষ্ঠ সহচর, প্রাপ্তবয়স্ক পুরুষদের মধ্যে সর্বপ্রথম ইসলাম গ্রহণকারী, উম্মুল মুমিনীন আয়েশা (রা.)-এর পিতা এবং ইসলামের প্রথম খলীফা। মিরাজের ঘটনা শোনামাত্রই বিনা দ্বিধায় বিশ্বাস স্থাপন করায় তিনি "আস-সিদ্দীক" উপাধি পান। হিজরতের সময় তিনি সাওর গুহায় নবীজির একমাত্র সঙ্গী ছিলেন, যাঁর কথা সূরা তাওবাহয় (৯:৪০) "ছানিয়াস নাইনি ইয হুমা ফিল গার" হিসেবে অমর হয়েছে।\n\nনবীজি (ﷺ)-এর ওফাতের কঠিন সংকটময় মুহূর্তে তিনিই দৃঢ়ভাবে ঘোষণা করেন: "যে মুহাম্মাদের ইবাদত করত সে জানুক মুহাম্মাদ ইন্তেকাল করেছেন; আর যে আল্লাহর ইবাদত করে সে জানুক আল্লাহ চিরঞ্জীব!" তাঁর ২ বছর ৩ মাসের খিলাফতে তিনি রিদ্দার ফিতনা দমন করেন এবং প্রথমবারের মতো পবিত্র কুরআনুল কারীমকে একটি পূর্ণাঙ্গ গ্রন্থাকারে সংকলন করার ঐতিহাসিক নির্দেশ দেন।`,
    historyEn: `Abu Bakr as-Siddiq (RA) was the closest lifelong companion of Prophet Muhammad (SAW), first adult male to embrace Islam, father of Aisha (RA), and the First Rightly Guided Caliph (11–13 AH). Known as "The Second of the Two in the Cave" (Quran 9:40), he guided the Ummah through the shock of the Prophet’s passing, suppressed apostasy, and initiated the first complete written compilation of the Holy Quran.`,
    events: [
      {
        titleBn: 'হিজরতে সাওর গুহার সঙ্গী (সূরা তাওবাহ ৯:৪০)',
        titleEn: 'Companion in Cave Thawr (Quran 9:40)',
        detailBn: 'মদিনায় হিজরতের কঠিন সফরে নবীজি (ﷺ)-এর একান্ত সাথী ছিলেন।',
        detailEn: 'Accompanied the Prophet (SAW) during the perilous Hijrah to Madinah.',
      },
      {
        titleBn: 'প্রথম খিলাফত ও কুরআন সংকলনের সূচনা',
        titleEn: 'First Caliphate & Quran Compilation',
        detailBn: 'নবীজি (ﷺ)-এর ওফাতের পর উম্মাহকে ঐক্যবদ্ধ করেন এবং যায়দ ইবনে ছাবিত (রা.)-কে দিয়ে কুরআন সংকলন করান।',
        detailEn: 'Stabilized the Ummah and commissioned the compilation of the Quran.',
      },
    ],
    referencesBn: [
      'আল-কুরআন: সূরা আত-তাওবাহ ৯:৪০',
      'ছহীহ বুখারী হা/৩৬৫৪–৩৬৭৮, ৪৯৮৬ · ছহীহ মুসলিম হা/২৩৮২',
    ],
    referencesEn: ['Holy Quran: 9:40 · Sahih al-Bukhari 3654–3678, 4986'],
  },

  umar: {
    historyBn: `হযরত উমর ইবনুল খাত্তাব (রা.) ("আল-ফারূক", ১৩–২৩ হিজরী) ছিলেন উম্মুল মুমিনীন হাফসা (রা.)-এর পিতা এবং ইসলামের দ্বিতীয় খলীফা। নবুয়তের ৬ষ্ঠ বর্ষে তাঁর ইসলাম গ্রহণ ছিল মক্কার মুসলিমদের জন্য প্রকাশ্যে কা‘বায় নামায পড়ার এক যুগান্তকারী বিজয়। নবীজি (ﷺ) তাঁর সম্পর্কে বলেছেন: "আমার পরে যদি কোনো নবী হতো, তবে উমর হতো" (তিরমিযী)।\n\nতাঁর ১০ বছরের সুশাসনে শাম, ইরাক, মিসর ও পারস্য পর্যন্ত ইসলাম ও ইনসাফের আলো ছড়িয়ে পড়ে; হিজরী সনের প্রবর্তন, রাষ্ট্রীয় ভাতা (বায়তুল মাল) ও বিচারব্যবস্থা প্রাতিষ্ঠানিক রূপ পায়। ২৩ হিজরীতে ফজরের নামাযের ইমামতিকালে আবু লুলুআহ ফিরোজের ছুরিকাঘাতে তিনি শাহাদাত বরণ করেন।`,
    historyEn: `Umar ibn al-Khattab (RA), titled "Al-Faruq" (Distinguisher of Truth from Falsehood), was the father of Hafsa (RA) and Second Caliph (13–23 AH). His conversion enabled Muslims to pray openly at the Ka‘bah. His ten-year caliphate set an enduring standard of justice, administrative accountability, and establishment of the Hijri calendar before his martyrdom in 23 AH.`,
    events: [
      {
        titleBn: 'প্রকাশ্যে কা‘বায় সালাত ও মক্কায় দাওয়াতের শক্তি',
        titleEn: 'Public Prayer at the Ka‘bah',
        detailBn: 'তাঁর ইসলাম গ্রহণের পর মুসলিমরা প্রকাশ্যে বায়তুল্লাহর প্রাঙ্গণে নামায আদায় শুরু করেন।',
        detailEn: 'Following his conversion, Muslims prayed openly inside Masjid al-Haram.',
      },
      {
        titleBn: 'ন্যায়বিচারের খিলাফত ও হিজরী সন প্রবর্তন (১৩–২৩ হি.)',
        titleEn: 'Exemplary Caliphate & Islamic Calendar',
        detailBn: 'বাইতুল মাল, জনকল্যাণ ও হিজরী পঞ্জিকা প্রতিষ্ঠা করে ২৩ হিজরীতে ফজরের সালাতে শহীদ হন।',
        detailEn: 'Established public welfare institutions and Hijri dating before his martyrdom.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৩৬৮৩–৩৭০০ · তিরমিযী হা/৩৬৮৬',
    ],
    referencesEn: ['Sahih al-Bukhari 3683–3700 · Jami at-Tirmidhi 3686'],
  },

  uthman: {
    historyBn: `হযরত উসমান ইবনে আফফান (রা.) ("যুন্নূরাইন", ২৩–৩৫ হিজরী) ছিলেন ইসলামের তৃতীয় খলীফা এবং নবীজি (ﷺ)-এর দুই কন্যা রুকাইয়া ও উম্মে কুলসুম (রা.)-এর স্বামী। দানশীলতা ও লজ্জাশীলতার জন্য তিনি অনন্য—মদিনায় "বি‘রে রূমাহ" কূপ কিনে ওয়াকফ করেন এবং তাবূকের "জায়শুল উসরাহ" বাহিনীর জন্য একাই শত শত উট ও প্রচুর স্বর্ণমুদ্রা দান করেন।\n\nতাঁর ১২ বছরের খিলাফতকালে সমগ্র মুসলিম বিশ্বে পবিত্র কুরআনের ক্বিরাআত ও লিপিবদ্ধ রূপে ঐক্য ধরে রাখতে তিনি হাফসা (রা.)-এর সংরক্ষিত মুসহাফ থেকে প্রামাণ্য "মুসহাফে উসমানী" প্রস্তুত করে বিভিন্ন প্রদেশে প্রেরণ করেন। ৩৫ হিজরীতে নিজ গৃহে কুরআন তিলাওয়াতরত অবস্থায় বিদ্রোহীদের হাতে তিনি শাহাদাত বরণ করেন।`,
    historyEn: `Uthman ibn Affan (RA), titled "Dhun-Nurayn" for marrying two daughters of the Prophet (SAW), was the Third Caliph (23–35 AH). Renowned for extraordinary generosity—purchasing the Well of Rumah for the public and equipping the Tabuk expedition—he unified the Muslim world around standardized Mushaf copies before being martyred while reciting the Quran in 35 AH.`,
    events: [
      {
        titleBn: 'বি‘রে রূমাহ ও তাবূক অভিযানে অকৃপণ দান',
        titleEn: 'Generosity at Madinah & Tabuk',
        detailBn: 'মদিনাবাসীর পানির কষ্ট দূর করতে বি‘রে রূমাহ কেনেন এবং তাবূক বাহিনীকে বিপুল রসদ দেন।',
        detailEn: 'Funded public water access in Madinah and outfitted the Tabuk expedition.',
      },
      {
        titleBn: 'মুসহাফে উসমানী ও ৩৫ হিজরীতে শাহাদাত (বুখারী হা/৪৯৮৭)',
        titleEn: 'Standardized Mushaf & Martyrdom (35 AH)',
        detailBn: 'কুরআনের নির্ভুল কপি তৈরি করে মুসলিম বিশ্বে পাঠান এবং তিলাওয়াতরত অবস্থায় শহীদ হন।',
        detailEn: 'Dispatched standardized Quran manuscripts across regions and died reciting it.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/২৭৭৮, ৩৬৯৫–৩৬৯৯, ৪৯৮৭ · ছহীহ মুসলিম হা/২৪০১',
    ],
    referencesEn: ['Sahih al-Bukhari 2778, 3695–3699, 4987 · Sahih Muslim 2401'],
  },

  ali: {
    historyBn: `হযরত আলী ইবনে আবী তালিব (রা.) (আসাদুল্লাহ ও আবু তুরাব, ৩৫–৪০ হিজরী) ছিলেন রাসূলুল্লাহ (ﷺ)-এর চাচাতো ভাই, নবীজির গৃহে লালিত-পালিত, কিশোরদের মধ্যে সর্বপ্রথম ইসলাম গ্রহণকারী, হযরত ফাতিমা (রা.)-এর স্বামী, হাসান-হুসাইন (রা.)-এর পিতা এবং ইসলামের চতুর্থ খলীফা। হিজরতের রাতে নিজের প্রাণ বাজি রেখে নবীজির বিছানায় শয়ন করে আমানত ফেরত দেওয়ার দায়িত্ব পালন করেন।\n\nখাইবারের দুর্গ বিজয়ের দিন নবীজি (ﷺ) তাঁকে পতাকা প্রদান করে বলেছিলেন: "আমি আগামীকাল এমন একজনকে পতাকা দেব যে আল্লাহ ও তাঁর রাসূলকে ভালোবাসে এবং আল্লাহ ও তাঁর রাসূলও তাঁকে ভালোবাসেন" (ছহীহ বুখারী হা/৩৭০১)। ৪০ হিজরীতে রমযান মাসে কুফার মসজিদে ফজরের নামাযে যাওয়ার পথে ইবনে মুলজিমের আঘাতে তিনি শাহাদাত বরণ করেন।`,
    historyEn: `Ali ibn Abi Talib (RA) was the cousin and son-in-law of Prophet Muhammad (SAW), husband of Fatimah (RA), father of Hasan and Husayn (RA), and Fourth Rightly Guided Caliph (35–40 AH). Raised in the Prophet’s household, he embraced Islam as a youth, risked his life sleeping in the Prophet’s bed on the night of Hijrah, and carried the banner of victory at Khaybar (Sahih al-Bukhari 3701) before his martyrdom in 40 AH.`,
    events: [
      {
        titleBn: 'হিজরতের রাতে নবীজির বিছানায় শয়ন',
        titleEn: 'Night of the Hijrah',
        detailBn: 'মক্কার কাফেরদের হত্যার ষড়যন্ত্রের রাতে নবীজির শয্যায় থেকে জনগণের আমানত ফেরত দেন।',
        detailEn: 'Slept in the Prophet’s bed to return Makkans’ trusts safely on Hijrah night.',
      },
      {
        titleBn: 'খাইবার বিজয় ও চতুর্থ খিলাফত (বুখারী হা/৩৭০১)',
        titleEn: 'Banner of Khaybar & Fourth Caliphate',
        detailBn: 'খাইবার জয় করেন এবং পরবর্তীতে কঠিন ফিতনার সময়ে ন্যায়পরায়ণ খলীফা হিসেবে দায়িত্ব পালন করেন।',
        detailEn: 'Granted the victory banner at Khaybar and led the Caliphate until martyrdom in 40 AH.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/৩৭০০–৩৭১০ · ছহীহ মুসলিম হা/২৪০৪–২৪০৮',
    ],
    referencesEn: ['Sahih al-Bukhari 3700–3710 · Sahih Muslim 2404–2408'],
  },

  hasan_husayn: {
    historyBn: `হযরত হাসান ইবনে আলী (রা.) ও হযরত হুসাইন ইবনে আলী (রা.) ছিলেন হযরত আলী (রা.) ও ফাতিমা (রা.)-এর দুই মহিমান্বিত পুত্র এবং শেষনবী হযরত মুহাম্মাদ (ﷺ)-এর পরম প্রিয় দৌহিত্র (নাতি)। ছহীহ তিরমিযীর হাদীসে নবীজি (ﷺ) ঘোষণা করেছেন: "হাসান ও হুসাইন জান্নাতের যুবকদের সর্দার" এবং তিনি তাঁদের উভয়কে দুনিয়ায় নিজের দুটি সুগন্ধিময় ফুল ("রায়হানাতায়া মিনাদ দুনিয়া") বলে অভিহিত করেছেন (ছহীহ বুখারী হা/৩৭৫৩)।\n\nহযরত হাসান (রা.) ৪১ হিজরীতে মুসলিম উম্মাহর রক্তপাত বন্ধ ও ঐক্য প্রতিষ্ঠার লক্ষ্যে নিজের খিলাফতের দাবি ত্যাগ করে মু‘আবিয়া (রা.)-এর সাথে ঐতিহাসিক সন্ধি করেন—যা নবীজি (ﷺ)-এর ভবিষ্যদ্বাণী অনুযায়ী বাস্তবায়িত হয় ("আমার এই পুত্র সরদার; তার মাধ্যমে আল্লাহ মুসলিমদের দুটি বড় দলের মাঝে মীমাংসা করবেন", ছহীহ বুখারী হা/২৭০৪)। আর হযরত হুসাইন (রা.) ৬১ হিজরীতে কারবালার প্রান্তরে সত্য ও ন্যায়ের পক্ষে আপোসহীন অবস্থান নিয়ে পরিবার ও সঙ্গীদেরসহ শাহাদাত বরণ করে চিরস্মরণীয় হয়ে আছেন।`,
    historyEn: `Hasan and Husayn ibn Ali (RA), the beloved grandsons of Prophet Muhammad (SAW) through Ali and Fatimah (RA), were honored by the Prophet (SAW) as "Leaders of the Youth of Paradise" and his "two fragrant flowers in this world" (Sahih al-Bukhari 3753).\n\nIn 41 AH, Hasan (RA) fulfilled a specific prophetic forecast (Bukhari 2704) by relinquishing political power to reconcile two Muslim factions and prevent bloodshed. In 61 AH, Husayn (RA) stood firmly for justice and truth until achieving martyrdom with his companions at Karbala.`,
    events: [
      {
        titleBn: 'জান্নাতের যুবকদের সরদার ও নবীজির সুগন্ধিময় ফুল (বুখারী হা/৩৭৫৩)',
        titleEn: 'Leaders of the Youth of Paradise',
        detailBn: 'নবীজি (ﷺ) দোয়া করতেন: "হে আল্লাহ! আমি তাদের ভালোবাসি, আপনিও তাদের ভালোবাসুন।"',
        detailEn: 'Beloved grandsons honored in Sahih Hadith as leaders of youth in Jannah.',
      },
      {
        titleBn: 'হাসান (রা.)-এর ঐতিহাসিক ঐক্য সন্ধি (৪১ হি., বুখারী হা/২৭০৪)',
        titleEn: 'Hasan’s Historic Peace Reconciliation (41 AH)',
        detailBn: 'উম্মতের রক্তপাত এড়াতে ক্ষমতা ত্যাগ করে দুটি বৃহৎ মুসলিম দলের মধ্যে মীমাংসা ঘটান।',
        detailEn: 'Preserved Muslim unity by stepping down from leadership as foretold by the Prophet (SAW).',
      },
      {
        titleBn: 'কারবালার প্রান্তরে হুসাইন (রা.)-এর শাহাদাত (৬১ হি.)',
        titleEn: 'Martyrdom of Husayn (RA) at Karbala (61 AH)',
        detailBn: '১০ই মুহাররম ৬১ হিজরীতে অন্যায়ের কাছে মাথা নত না করে কারবালায় শাহাদাত বরণ করেন।',
        detailEn: 'Refused allegiance to tyranny and achieved martyrdom on Ashura 61 AH.',
      },
    ],
    referencesBn: [
      'ছহীহ বুখারী হা/২৭০৪, ৩৭৪৬–৩৭৫৩ · ছহীহ তিরমিযী হা/৩৭৬৮',
      'আল-বিদায়াহ ওয়ান-নিহায়াহ (ইবনে কাছীর)',
    ],
    referencesEn: ['Sahih al-Bukhari 2704, 3746–3753 · Jami at-Tirmidhi 3768'],
  },
};
