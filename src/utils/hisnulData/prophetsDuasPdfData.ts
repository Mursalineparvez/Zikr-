import type { DuaItem } from '../duasData';
import type { DuaCategory, ProphetDuaId } from '../../types';

export interface ProphetBookChapterMeta {
  id: ProphetDuaId;
  order: number;
  nameBn: string;
  nameEn: string;
  nameAr: string;
  pagesLabel: string;
  themeBn: string;
  themeEn: string;
}

export const PROPHETS_PDF_CHAPTERS: ProphetBookChapterMeta[] = [
  {
    id: 'adam',
    order: 1,
    nameBn: 'আদম (আ.) ও হাওয়া (আ.)',
    nameEn: 'Adam & Hawwa (AS)',
    nameAr: 'آدم وحواء عليهما السلام',
    pagesLabel: 'পৃষ্ঠা ৮–২০',
    themeBn: 'ভুল স্বীকার, শয়তানের কৌশল থেকে সতর্কতা ও তাওবা',
    themeEn: 'Confessing error, recognizing Shaytan’s traps & sincere repentance',
  },
  {
    id: 'nuh',
    order: 2,
    nameBn: 'নূহ (আ.)',
    nameEn: 'Nuh (AS)',
    nameAr: 'نوح عليه السلام',
    pagesLabel: 'পৃষ্ঠা ২১–৩৫',
    themeBn: 'দীর্ঘ দাওয়াতি ধৈর্য, আল্লাহর সাথে বিনয়ী আদব ও ঈমানের বন্ধন',
    themeEn: 'Patient perseverance, humble etiquette with Allah & the bond of faith',
  },
  {
    id: 'ibrahim',
    order: 3,
    nameBn: 'ইবরাহিম (আ.)',
    nameEn: 'Ibrahim (AS)',
    nameAr: 'إبراهيم عليه السلام',
    pagesLabel: 'পৃষ্ঠা ৩৬–৫৭',
    themeBn: 'তাওয়াক্কুল, কলবে সালীম, শিরকমুক্ত সমাজ ও প্রজন্মের জন্য দু‘আ',
    themeEn: 'Reliance on Allah, Qalbun Salim, peace & righteous generations',
  },
  {
    id: 'yusuf',
    order: 4,
    nameBn: 'ইউসুফ (আ.)',
    nameEn: 'Yusuf (AS)',
    nameAr: 'يوسف عليه السلام',
    pagesLabel: 'পৃষ্ঠা ৫৮–৮৮',
    themeBn: 'প্রলোভন থেকে আশ্রয়, চারিত্রিক দৃঢ়তা ও সাফল্যের পর শোকরিয়া',
    themeEn: 'Seeking refuge from temptation, integrity & gratitude at the peak of honor',
  },
  {
    id: 'ayyub',
    order: 5,
    nameBn: 'আইয়ুব (আ.)',
    nameEn: 'Ayyub (AS)',
    nameAr: 'أيوب عليه السلام',
    pagesLabel: 'পৃষ্ঠা ৮৯–১০০',
    themeBn: 'দীর্ঘ পরীক্ষায় ধৈর্য, আর-রাহমানের সাথে সম্পর্ক ও আত্মিক সুস্থতা',
    themeEn: 'Dignified patience in trial, relationship with Ar-Rahman & spiritual healing',
  },
  {
    id: 'musa',
    order: 6,
    nameBn: 'মূসা (আ.)',
    nameEn: 'Musa (AS)',
    nameAr: 'موسى عليه السلام',
    pagesLabel: 'পৃষ্ঠা ১০১–১৪৬',
    themeBn: 'অনুতাপ, হেদায়াত, রিজিক, মনোবল, বাগ্মিতা ও জালিমের বিরুদ্ধে আশ্রয়',
    themeEn: 'Repentance, guidance, sustenance, courage, clarity of speech & protection',
  },
  {
    id: 'sulaiman',
    order: 7,
    nameBn: 'সুলাইমান (আ.)',
    nameEn: 'Sulaiman (AS)',
    nameAr: 'سليمان عليه السلام',
    pagesLabel: 'পৃষ্ঠা ১৪৭–১৫৮',
    themeBn: 'বিশাল ক্ষমতার মাঝেও বিনয়, শোকরিয়া ও নেককারদের সান্নিধ্য',
    themeEn: 'Humility amidst sovereignty, gratitude & joining the righteous',
  },
];

export const PROPHETS_PDF_NEW_DUAS: DuaItem[] = [
  {
    id: 'prophet_nuh_11_45',
    title: 'Humble Plea of Nuh (AS) Regarding His Son (11:45)',
    category: 'prophets_dua',
    secondaryCategories: ['quranic', 'family', 'hardship'],
    prophetId: 'nuh',
    prophetOrder: 3,
    timing: 'When appealing to Allah with humility about loved ones & tests',
    arabic: 'رَبِّ إِنَّ ابْنِي مِنْ أَهْلِي وَإِنَّ وَعْدَكَ الْحَقُّ وَأَنتَ أَحْكَمُ الْحَاكِمِينَ',
    transliteration: 'Rabbi inna ibnee min ahlee wa inna wa‘dakal-haqqu wa Anta ahkamul-hakimeen',
    pronunciationBn: 'রাব্বি ইন্নাবনী মিন আহলী ওয়া ইন্না ওয়া‘দাকাল হাক্বক্বু ওয়া আনতা আহকামুল হাকিমীন।',
    translation:
      'My Lord, indeed my son is of my family; and indeed, Your promise is true; and You are the most just of judges.',
    reference: 'Al-Qur’an, Surah Hud - 11:45 (Prophets’ Duas — Ustadh Nouman Ali Khan)',
    referenceBn: 'আল-কুরআন, সূরা হূদ - ১১:৪৫ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
    grade: 'Al-Qur’an',
    gradeBn: 'কুরআনুল কারীম',
    virtue:
      'In his final desperate moment as the flood rose, Prophet Nuh (AS) pleaded for his son—showing extraordinary etiquette with Allah: he reminded Allah of His true promise and acknowledged Him as the Most Just of Judges without questioning His decree.',
    benefits: [
      'Teaches supreme politeness (Adab) when presenting painful family matters to Allah.',
      'Reminds believers (together with verse 11:46) that the bond of Iman and righteous deeds surpasses blood ties.',
      'Prepares the heart to submit gracefully even when Allah’s wisdom differs from our wishes.',
    ],
    suggestedCount: 1,
    chapterNumber: 219,
    hisnulNumber: 'Q-78',
    translations: {
      bn: {
        title: 'পুত্রকে রক্ষার জন্য নূহ (আ.)-এর বিনয়ী আবেদন [১১:৪৫]',
        timing: 'পরিবার ও প্রিয়জনদের পরীক্ষার মুহূর্তে আল্লাহর দরবারে আরয করার সময়',
        translation:
          'হে আমার রব, নিশ্চয়ই আমার পুত্র আমার পরিবারের অন্তর্ভুক্ত; আর নিশ্চয়ই আপনার ওয়াদা সত্য এবং আপনিই সর্বোত্তম বিচারক।',
        virtue:
          'বই: নবীদের দু‘আ (পৃ. ২১–৩৫): মহাপ্লাবনের ভয়াবহ মুহূর্তে পিতৃস্নেহে কাতর হয়ে হযরত নূহ (আ.) পুত্র কান‘আনের জন্য আল্লাহর কাছে ফরিয়াদ করেন। তিনি অভিযোগের সুরে নয়, বরং আল্লাহর ওয়াদাকে ‘সত্য’ এবং আল্লাহকে ‘সর্বোত্তম বিচারক’ বলে স্বীকৃতি দিয়ে বিনয়ের সাথে আবেদন জানান। এরপর ১১:৪৬ আয়াতে আল্লাহ তাঁকে শেখান যে, রক্তের সম্পর্কের চেয়ে ঈমান ও নেক আমলের সম্পর্কই প্রকৃত ও চিরস্থায়ী।',
        benefits: [
          'আল্লাহর সাথে কথা বলার বিনয়ী আদব—দুঃখ-কষ্টের সময়েও তাঁর ন্যায়বিচারের প্রতি পূর্ণ আস্থা রাখা।',
          'প্রকৃত পরিবার বা ‘আহল’ গঠিত হয় ঈমান ও সৎকর্মের ভিত্তিতে, শুধু রক্তের সূত্রে নয়।',
          'নিজের চাওয়া পূর্ণ না হলেও আল্লাহর ফয়সালাকে নির্দ্বিধায় মেনে নেওয়ার মানসিক শিক্ষা।',
        ],
        reference: 'আল-কুরআন, সূরা হূদ - ১১:৪৫ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
        grade: 'কুরআনুল কারীম',
      },
      en: {
        title: 'Humble Plea of Nuh (AS) Regarding His Son (11:45)',
        timing: 'When appealing to Allah with humility about loved ones & tests',
        translation:
          'My Lord, indeed my son is of my family; and indeed, Your promise is true; and You are the most just of judges.',
        virtue:
          'From "Duas of the Prophets" (Nouman Ali Khan): Facing the rising flood, Prophet Nuh (AS) pleaded for his son with remarkable etiquette—affirming Allah’s promise as truth and Allah as the Most Just of Judges, before learning in 11:46 that spiritual kinship in faith outweighs blood ties.',
        benefits: [
          'Models supreme etiquette (Adab) when bringing painful family trials before Allah.',
          'Illustrates how faith and righteous action define true spiritual kinship.',
          'Cultivates submission to Allah’s ultimate wisdom.',
        ],
        reference: 'Al-Qur’an, Surah Hud - 11:45 • Book: Duas of the Prophets (Nouman Ali Khan)',
        grade: 'Al-Qur’an',
      },
    },
  },
  {
    id: 'prophet_ibrahim_26_78_82',
    title: 'Ibrahim (AS) Glorifying the Creator, Healer & Forgiver (26:78–82)',
    category: 'prophets_dua',
    secondaryCategories: ['quranic', 'sickness_funeral', 'forgiveness'],
    prophetId: 'ibrahim',
    prophetOrder: 5,
    timing: 'Before making personal dua—praising Allah alone for guidance, rizq, healing & mercy',
    arabic:
      'الَّذِي خَلَقَنِي فَهُوَ يَهْدِينِ ۝ وَالَّذِي هُوَ يُطْعِمُنِي وَيَسْقِينِ ۝ وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ ۝ وَالَّذِي يُمِيتُنِي ثُمَّ يُحْيِينِ ۝ وَالَّذِي أَطْمَعُ أَن يَغْفِرَ لِي خَطِيئَتِي يَوْمَ الدِّينِ',
    transliteration:
      'Alladhee khalaqanee fahuwa yahdeen. Walladhee huwa yut‘imunee wa yasqeen. Wa idha maridtu fahuwa yashfeen. Walladhee yumeetunee thumma yuhyeen. Walladhee atma‘u an yaghfira lee khatee’atee yawmad-deen.',
    pronunciationBn:
      'আল্লাযী খালাক্বানী ফাহুওয়া ইয়াহদীন। ওয়াল্লাযী হুওয়া ইউত্ব‘ইমুনী ওয়া ইয়াসক্বীন। ওয়া ইযা মারিদতু ফাহুওয়া ইয়াশফীন। ওয়াল্লাযী ইউমীতুনী ছুম্মা ইয়ুহয়ীন। ওয়াল্লাযী আতমা‘উ আইঁ ইয়াগফিরা লী খাত্বীআতী ইয়াওমাদ-দীন।',
    translation:
      'Who created me, and He [it is who] guides me. And it is He who feeds me and gives me drink. And when I am ill, it is He who cures me. And who will cause me to die and then bring me to life. And who I aspire that He will forgive me my sin on the Day of Recompense.',
    reference: 'Al-Qur’an, Surah Ash-Shu‘ara - 26:78–82 (Prophets’ Duas — Ustadh Nouman Ali Khan)',
    referenceBn: 'আল-কুরআন, সূরা আশ-শু‘আরা - ২৬:৭৮–৮২ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
    grade: 'Al-Qur’an',
    gradeBn: 'কুরআনুল কারীম',
    virtue:
      'Prophet Ibrahim (AS) began his celebrated Ash-Shu‘ara supplication (26:78–89) by recognizing Allah as Creator, Guide, Sustainer, Healer, Giver of life and death, and the One he hopes will pardon his shortcomings—teaching the essential etiquette of praising Allah deeply before asking.',
    benefits: [
      'Notice the beautiful Prophetic politeness: Allah is credited directly with creation, guidance, food, and cure, while illness (“when I fall ill”) and mistakes (“my sin”) are attributed humbly to oneself.',
      'Establishes pure Tawhid and deep Tawakkul in complete solitude against idol worshippers.',
      'Forms the opening praise directly preceding the 7-part Dua of 26:83–89 for wisdom and a pure heart (Qalbun Salim).',
    ],
    suggestedCount: 1,
    chapterNumber: 220,
    hisnulNumber: 'Q-79',
    translations: {
      bn: {
        title: 'স্রষ্টার প্রশংসা, হিদায়াত, শিফা ও তাওয়াক্কুলের দু‘আ — ইবরাহিম (আ.) [২৬:৭৮–৮২]',
        timing: 'যে কোনো দু‘আর শুরুতে আল্লাহর তাওহীদ, নিআমত ও তাওয়াক্কুল স্মরণের সময়',
        translation:
          'যিনি আমাকে সৃষ্টি করেছেন, অতঃপর তিনিই আমাকে পথ দেখান; যিনি আমাকে আহার করান ও পান করান; আর আমি যখন অসুস্থ হই, তখন তিনিই আমাকে আরোগ্য দান করেন; যিনি আমার মৃত্যু ঘটাবেন এবং পুনরায় আমাকে জীবিত করবেন; আর যাঁর কাছে আমি আশা করি যে, তিনি বিচার দিবসে আমার ত্রুটি-বিচ্যুতি ক্ষমা করে দেবেন।',
        virtue:
          'বই: নবীদের দু‘আ (পৃ. ৩৬–৪৭): মূর্তিপূজক সমাজের বিরুদ্ধে সম্পূর্ণ নিঃসঙ্গ অবস্থায় দাঁড়িয়ে হযরত ইবরাহিম (আ.) প্রথমেই তাঁর রবের পরিচয় ও প্রশংসা তুলে ধরেন এবং এরপর ২৬:৮৩–৮৯ আয়াতে নিজের প্রজ্ঞা, জান্নাত ও ‘কলবে সালীম’ প্রার্থনা করেন। লক্ষণীয় আদব হলো—সৃষ্টি, খাদ্য ও শিফাকে সরাসরি আল্লাহর দিকে সম্বোধন করলেও অসুস্থতাকে (‘যখন আমি অসুস্থ হই’) অত্যন্ত বিনয়ের সাথে নিজের দিকে সম্পৃক্ত করেছেন।',
        benefits: [
          'দু‘আর আগে আল্লাহর সৃষ্টি, হিদায়াত, রিজিক ও আরোগ্যদানের গুণের প্রশংসা করার নবী-শিক্ষিত আদব।',
          'একাকী ও প্রতিকূল পরিবেশে একমাত্র আল্লাহর ওপর অটল তাওয়াক্কুল সৃষ্টি হয়।',
          '২৬:৮৩–৮৯ আয়াতের পূর্ণাঙ্গ দু‘আর (প্রজ্ঞা ও কলবে সালীম) ভূমিকা ও ভিত্তি।',
        ],
        reference: 'আল-কুরআন, সূরা আশ-শু‘আরা - ২৬:৭৮–৮২ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
        grade: 'কুরআনুল কারীম',
      },
      en: {
        title: 'Ibrahim (AS) Glorifying the Creator, Healer & Forgiver (26:78–82)',
        timing: 'Before making personal dua—praising Allah alone for guidance, rizq, healing & mercy',
        translation:
          'Who created me, and He [it is who] guides me. And it is He who feeds me and gives me drink. And when I am ill, it is He who cures me. And who will cause me to die and then bring me to life. And who I aspire that He will forgive me my sin on the Day of Recompense.',
        virtue:
          'From "Duas of the Prophets" (Nouman Ali Khan): Standing utterly alone against idolatry, Prophet Ibrahim (AS) began his Ash-Shu‘ara supplication (26:78–89) with heartfelt praise of Allah’s nurturing care before presenting the petitions of 26:83–89.',
        benefits: [
          'Displays sublime Prophetic etiquette: attributing guidance, provision, and healing to Allah while humbly attributing illness to oneself.',
          'Builds unshakeable Tawakkul and awareness of Allah’s continuous care.',
          'Directly precedes the petition for wisdom and Qalbun Salim (26:83–89).',
        ],
        reference: 'Al-Qur’an, Surah Ash-Shu‘ara - 26:78–82 • Book: Duas of the Prophets (Nouman Ali Khan)',
        grade: 'Al-Qur’an',
      },
    },
  },
  {
    id: 'prophet_ibrahim_14_37',
    title: 'Dua of Ibrahim (AS) Leaving Family in Barren Makkah (14:37)',
    category: 'prophets_dua',
    secondaryCategories: ['quranic', 'family', 'salat', 'rizq'],
    prophetId: 'ibrahim',
    prophetOrder: 8,
    timing: 'When entrusting family to Allah & praying for Salah, love & lawful Rizq',
    arabic:
      'رَّبَّنَا إِنِّي أَسْكَنتُ مِن ذُرِّيَّتِي بِوَادٍ غَيْرِ ذِي زَرْعٍ عِندَ بَيْتِكَ الْمُحَرَّمِ رَبَّنَا لِيُقِيمُوا الصَّلَاةَ فَاجْعَلْ أَفْئِدَةً مِّنَ النَّاسِ تَهْوِي إِلَيْهِمْ وَارْزُقْهُم مِّنَ الثَّمَرَاتِ لَعَلَّهُمْ يَشْكُرُونَ',
    transliteration:
      'Rabbana innee askantu min dhurriyyatee biwadin ghayri dhee zar‘in ‘inda baytikal-muharrami Rabbana liyuqeemu as-salata faj‘al af’idatan minan-nasi tahwee ilayhim warzuqhum minath-thamarati la‘allahum yashkuroon',
    pronunciationBn:
      'রাব্বানা ইন্নী আসকানতু মিন যুররিয়্যাতী বিওয়াদিন গাইরি যী যার‘ইন ‘ইনদা বাইতিকাল মুহাররাম; রাব্বানা লি-ইউক্বীমুস স্বালাতা ফাজ‘আল আফইদাতাম মিনান নাসি তাহওয়ী ইলাইহিম ওয়ারযুক্বহুম মিনাছ ছামারাতি লা‘আল্লাহুম ইয়াশকুরূন।',
    translation:
      'Our Lord, indeed I have settled some of my descendants in an uncultivated valley near Your sacred House, our Lord, that they may establish prayer. So make hearts among the people incline toward them and provide for them from the fruits that they might be grateful.',
    reference: 'Al-Qur’an, Surah Ibrahim - 14:37 (Prophets’ Duas — Ustadh Nouman Ali Khan)',
    referenceBn: 'আল-কুরআন, সূরা ইবরাহীম - ১৪:৩৭ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
    grade: 'Al-Qur’an',
    gradeBn: 'কুরআনুল কারীম',
    virtue:
      'After leaving Hajar (AS) and infant Ismail (AS) in the barren desert valley of Makkah by Allah’s command, Prophet Ibrahim (AS) offered this profound 4-part prayer prioritizing Salah first, then loving community and sustenance, all aimed at gratitude (Shukr).',
    benefits: [
      'Four structured pillars: (1) Placing family near Allah’s House, (2) Establishing Salah above all worldly security, (3) Turning believing hearts affectionately toward them, (4) Provision of fruits so they remain grateful.',
      'Teaches parents to prioritize their children’s connection with Salah and Allah’s House above material comfort.',
      'Connects worldly sustenance directly to gratitude (La‘allahum yashkurun).',
    ],
    suggestedCount: 1,
    chapterNumber: 221,
    hisnulNumber: 'Q-80',
    translations: {
      bn: {
        title: 'মরুপ্রান্তরে সন্তানদের রেখে সালাত, ভালোবাসা ও রিযিকের ৪-অংশের দু‘আ — ইবরাহিম (আ.) [১৪:৩৭]',
        timing: 'পরিবার ও সন্তানদের দ্বীনদারী, সালাত ও হালাল রিযিকের জন্য দু‘আর সময়',
        translation:
          'হে আমাদের রব, নিশ্চয় আমি আমার কিছু বংশধরকে বসবাস করালাম এমন এক অনুর্বর উপত্যকায়, যেখানে কোনো ফসল নেই—আপনার সম্মানিত ঘরের পাশে; হে আমাদের রব, যাতে তারা সালাত কায়েম করে। অতএব আপনি কিছু মানুষের অন্তরকে তাদের প্রতি অনুরাগী করে দিন এবং ফলমূল থেকে তাদের রিযিক দান করুন, যাতে তারা কৃতজ্ঞতা প্রকাশ করে।',
        virtue:
          'বই: নবীদের দু‘আ (পৃ. ৪৮–৫৭): আল্লাহর নির্দেশে স্ত্রী হাজেরা (আ.) ও শিশুপুত্র ইসমাইল (আ.)-কে জনমানবহীন মরুপ্রান্তরে রেখে আসার পর হযরত ইবরাহিম (আ.) ৪টি অংশে এই অসাধারণ দু‘আ করেন: (১) পরিবারকে আল্লাহর ঘরের সান্নিধ্যে রাখা, (২) দুনিয়ার সুখের আগে ‘সালাত কায়েম’কে মূল লক্ষ্য বানানো, (৩) একাকীত্ব দূর করতে নেককার মানুষের অন্তর আকৃষ্ট করে দেওয়া, এবং (৪) রিযিক দান—যার চূড়ান্ত উদ্দেশ্য হলো আল্লাহর কৃতজ্ঞতা (শোকর) আদায় করা।',
        benefits: [
          'সন্তান ও পরিবারের জন্য দু‘আয় প্রথম অগ্রাধিকার ‘সালাত কায়েম’ এবং আল্লাহর ঘরের সান্নিধ্য।',
          'নিঃসঙ্গ অবস্থায় নেককার মানুষের ভালোবাসা ও সহযোগিতা লাভের কুরআনি আবেদন।',
          'রিযিক ও সুখ-সমৃদ্ধি চাওয়ার আসল উদ্দেশ্য—আল্লাহর শোকরিয়া আদায় করা।',
        ],
        reference: 'আল-কুরআন, সূরা ইবরাহীম - ১৪:৩৭ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
        grade: 'কুরআনুল কারীম',
      },
      en: {
        title: 'Dua of Ibrahim (AS) Leaving Family in Barren Makkah (14:37)',
        timing: 'When entrusting family to Allah & praying for Salah, love & lawful Rizq',
        translation:
          'Our Lord, indeed I have settled some of my descendants in an uncultivated valley near Your sacred House, our Lord, that they may establish prayer. So make hearts among the people incline toward them and provide for them from the fruits that they might be grateful.',
        virtue:
          'From "Duas of the Prophets" (Nouman Ali Khan): Leaving Hajar and baby Ismail (AS) in desolate Makkah, Prophet Ibrahim (AS) raised a 4-part prayer putting prayer establishment first, then heartfelt community, then sustenance aimed at gratitude.',
        benefits: [
          'Four parts: Proximity to Allah’s House, establishing Salah, inclining people’s hearts in affection, and provision leading to gratitude.',
          'Prioritizes children’s spiritual grounding in Salah before material comfort.',
          'Ties Allah’s provision directly to living a life of Shukr (gratitude).',
        ],
        reference: 'Al-Qur’an, Surah Ibrahim - 14:37 • Book: Duas of the Prophets (Nouman Ali Khan)',
        grade: 'Al-Qur’an',
      },
    },
  },
  {
    id: 'prophet_musa_28_22',
    title: 'Seeking the Straight & Right Path — Musa (AS) (28:22)',
    category: 'prophets_dua',
    secondaryCategories: ['quranic', 'travel', 'hardship'],
    prophetId: 'musa',
    prophetOrder: 15,
    timing: 'When confused, traveling in uncertainty, or seeking right direction',
    arabic: 'عَسَىٰ رَبِّي أَن يَهْدِيَنِي سَوَاءَ السَّبِيلِ',
    transliteration: '‘Asa Rabbee an yahdiyanee sawa’as-sabeel',
    pronunciationBn: '‘আসা রাব্বী আইঁ ইয়াহদিয়ানী সাওয়াআস সাবীল।',
    translation: 'Perhaps my Lord will guide me to the sound [and straight] way.',
    reference: 'Al-Qur’an, Surah Al-Qasas - 28:22 (Prophets’ Duas — Ustadh Nouman Ali Khan)',
    referenceBn: 'আল-কুরআন, সূরা আল-কাসাস - ২৮:২২ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
    grade: 'Al-Qur’an',
    gradeBn: 'কুরআনুল কারীম',
    virtue:
      'Having fled Egypt alone on foot without provisions or map toward Madyan, Prophet Musa (AS) expressed hopeful, trusting reliance on Allah to guide him along the straight, balanced path (Sawa’as-Sabil).',
    benefits: [
      'Combines realistic humility (“Perhaps...”) with deep optimism in Allah’s guidance when facing an unknown future.',
      'Ideal supplication during unfamiliar journeys, career/life crossroads, or moments of confusion.',
      'Allah answered immediately by leading him safely to the well of Madyan.',
    ],
    suggestedCount: 1,
    chapterNumber: 222,
    hisnulNumber: 'Q-81',
    translations: {
      bn: {
        title: 'অজানা পথে সঠিক ও সরল দিকনির্দেশনা পাওয়ার দু‘আ — মূসা (আ.) [২৮:২২]',
        timing: 'অজানা সফর, জীবনের সিদ্ধান্তহীনতা বা নতুন পথচলার শুরুতে',
        translation: 'আশা করি আমার রব আমাকে সঠিক ও সরল পথে পরিচালিত করবেন।',
        virtue:
          'বই: নবীদের দু‘আ (পৃ. ১০১–১৪৬): মিসর থেকে পায়ে হেঁটে নিঃস্ব অবস্থায় মাদইয়ানের উদ্দেশ্যে যাত্রাকালে হযরত মূসা (আ.)-এর কাছে কোনো মানচিত্র বা পথপ্রদর্শক ছিল না। তখনই তিনি বিনয় ও দৃঢ় আশাবাদের সাথে ‘সাওয়াআস সাবীল’ অর্থাৎ সুষম ও সরল পথের হিদায়াত কামনা করে এই দু‘আ করেন।',
        benefits: [
          'জীবনের দিশেহারা মুহূর্ত, সিদ্ধান্তহীনতা বা নতুন গন্তব্যের পথে আল্লাহর সরাসরি পথপ্রদর্শনের দু‘আ।',
          'হতাশার পরিবর্তে ‘আসা রাব্বী’—অর্থাৎ আল্লাহর রহমতের প্রতি সুধারণা ও আশা জাগ্রত করে।',
          'এই দু‘আর বরকতে আল্লাহ তাআলা মূসা (আ.)-কে নিরাপদে মাদইয়ানের কূপের প্রান্তে পৌঁছে দেন।',
        ],
        reference: 'আল-কুরআন, সূরা আল-কাসাস - ২৮:২২ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
        grade: 'কুরআনুল কারীম',
      },
      en: {
        title: 'Seeking the Straight & Right Path — Musa (AS) (28:22)',
        timing: 'When confused, traveling in uncertainty, or seeking right direction',
        translation: 'Perhaps my Lord will guide me to the sound [and straight] way.',
        virtue:
          'From "Duas of the Prophets" (Nouman Ali Khan): Leaving Egypt on foot without supplies or directions toward Madyan, Prophet Musa (AS) placed hopeful trust in Allah to guide him directly to the balanced, right path.',
        benefits: [
          'Pairs humble hope (“Perhaps my Lord...”) with quiet trust in Allah during uncertainty.',
          'Ideal at life crossroads or unfamiliar journeys.',
          'Allah immediately guided him safely to Madyan.',
        ],
        reference: 'Al-Qur’an, Surah Al-Qasas - 28:22 • Book: Duas of the Prophets (Nouman Ali Khan)',
        grade: 'Al-Qur’an',
      },
    },
  },
  {
    id: 'prophet_musa_28_34',
    title: 'Asking for Brother Harun (AS) as a Supporting Companion (28:34)',
    category: 'prophets_dua',
    secondaryCategories: ['quranic', 'family', 'daily_living'],
    prophetId: 'musa',
    prophetOrder: 17,
    timing: 'When asking Allah for pious helpers, teamwork & supportive companions',
    arabic:
      'وَأَخِي هَارُونُ هُوَ أَفْصَحُ مِنِّي لِسَانًا فَأَرْسِلْهُ مَعِيَ رِدْءًا يُصَدِّقُنِي ۖ إِنِّي أَخَافُ أَن يُكَذِّبُونِ',
    transliteration:
      'Wa akhee Haroonu huwa afsahu minnee lisanan fa-arsilhu ma‘iya rid’an yusaddiqunee innee akhafu an yukadhdhiboon',
    pronunciationBn:
      'ওয়া আখী হারূনু হুওয়া আফস্বাহু মিন্নী লিসানান ফাআরসিলহু মা‘ইয়া রিদ্আইঁ ইউস্বাদ্দিক্বুনী; ইন্নী আখাফু আইঁ ইউকাযযিবূন।',
    translation:
      'And my brother Aaron is more fluent than me in tongue, so send him with me as support, verifying me. Indeed, I fear that they will deny me.',
    reference: 'Al-Qur’an, Surah Al-Qasas - 28:34 (Prophets’ Duas — Ustadh Nouman Ali Khan)',
    referenceBn: 'আল-কুরআন, সূরা আল-কাসাস - ২৮:৩৪ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
    grade: 'Al-Qur’an',
    gradeBn: 'কুরআনুল কারীম',
    virtue:
      'Appointed to confront Pharaoh, Prophet Musa (AS) candidly acknowledged his brother Harun’s (AS) greater eloquence without jealousy and asked Allah for him as a supportive partner (Rid’a)—teaching humility, family loyalty, and seeking righteous allies in good work.',
    benefits: [
      'Acknowledging a sibling’s or colleague’s superior talent without envy is a Prophetic trait.',
      'Encourages praying for sincere, righteous partners to strengthen good deeds and Da‘wah.',
      'Models honest vulnerability before Allah regarding one’s own weaknesses and fears.',
    ],
    suggestedCount: 1,
    chapterNumber: 223,
    hisnulNumber: 'Q-82',
    translations: {
      bn: {
        title: 'দাওয়াতি কাজে ভাই হারূন (আ.)-কে সমর্থক ও সাথি চাওয়ার দু‘আ — মূসা (আ.) [২৮:৩৪]',
        timing: 'গুরুত্বপূর্ণ দ্বীনি ও সামাজিক দায়িত্বে সৎ ও যোগ্য সহযোগী কামনার সময়',
        translation:
          'আর আমার ভাই হারূন—সে আমার চেয়ে স্পষ্টভাষী; সুতরাং তাকে আমার সাথে সাহায্যকারী হিসেবে প্রেরণ করুন, যে আমাকে সত্যবাদী বলে সমর্থন করবে। নিশ্চয়ই আমি আশঙ্কা করি যে, তারা আমাকে মিথ্যাবাদী বলবে।',
        virtue:
          'বই: নবীদের দু‘আ (পৃ. ১০১–১৪৬): ফিরআউনের মতো পরাক্রমশালী শাসকের সামনে দাঁড়ানোর দায়িত্ব পাওয়ার পর হযরত মূসা (আ.) কোনো হীনমন্যতা বা হিংসা ছাড়াই নিজ ভাই হারূন (আ.)-এর বাগ্মিতার স্বীকৃতি দেন এবং তাঁকে নিজের সহযোগী (‘রিদ্আ’) হিসেবে চান। দুনিয়ায় মানুষের কাছে সবচেয়ে বড় সম্মান হলো পরিবারের কাউকে নবুয়তের অংশীদার হিসেবে চাওয়া—মূসা (আ.) সে দৃষ্টান্তই স্থাপন করেছেন।',
        benefits: [
          'অন্যের (বিশেষত ভাই-বোন বা সহকর্মীর) যোগ্যতা ও প্রতিভাকে অহংকারমুক্তভাবে স্বীকার করার শিক্ষা।',
          'সৎকাজ ও দাওয়াতি দায়িত্বে নেককার, বিশ্বস্ত সহযোগী ও টিমওয়ার্ক কামনার কুরআনি দু‘আ।',
          'নিজের দুর্বলতা ও ভয় অকপটে আল্লাহর সামনে তুলে ধরার বিনয়ী আদর্শ।',
        ],
        reference: 'আল-কুরআন, সূরা আল-কাসাস - ২৮:৩৪ • বই: নবীদের দু‘আ (ওস্তাদ নোমান আলী খান)',
        grade: 'কুরআনুল কারীম',
      },
      en: {
        title: 'Asking for Brother Harun (AS) as a Supporting Companion (28:34)',
        timing: 'When asking Allah for pious helpers, teamwork & supportive companions',
        translation:
          'And my brother Aaron is more fluent than me in tongue, so send him with me as support, verifying me. Indeed, I fear that they will deny me.',
        virtue:
          'From "Duas of the Prophets" (Nouman Ali Khan): Facing Pharaoh’s court, Prophet Musa (AS) openly praised his brother Harun’s fluency without ego and asked Allah to make him his supporting companion—a timeless lesson in humility and teamwork for truth.',
        benefits: [
          'Models praising another person’s gift openly without jealousy.',
          'Encourages asking Allah for trustworthy companions in noble missions.',
          'Demonstrates sincere honesty with Allah about personal limitations.',
        ],
        reference: 'Al-Qur’an, Surah Al-Qasas - 28:34 • Book: Duas of the Prophets (Nouman Ali Khan)',
        grade: 'Al-Qur’an',
      },
    },
  },
];

export interface ProphetDuaEnrichment {
  prophetId: ProphetDuaId;
  prophetOrder: number;
  pronunciationBn: string;
  extraSecondaryCategories?: DuaCategory[];
  extraVirtueBn?: string;
  extraVirtueEn?: string;
  extraBenefitsBn?: string[];
  extraBenefitsEn?: string[];
}

export const PROPHETS_PDF_ENRICHMENTS: Record<string, ProphetDuaEnrichment> = {
  gtaf_268: {
    prophetId: 'adam',
    prophetOrder: 1,
    pronunciationBn: 'রাব্বানা যলামনা আনফুসানা ওয়া ইল্লাম তাগফির লানা ওয়া তারহামনা লানাকূনান্না মিনাল খাসিরীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৮–২০, ওস্তাদ নোমান আলী খান): জান্নাতে নিষিদ্ধ বৃক্ষের ঘটনায় শয়তানের ৩-ধাপ কৌশল ছিল—(১) সীমানার কাছাকাছি যাওয়া, (২) অভ্যস্ত হয়ে ভয় হারানো, (৩) সরাসরি পাপে লিপ্ত হওয়া। ইবলিশ ভুলের পর অহংকার করেছিল, আর আদম (আ.) ও হাওয়া (আ.) বিন্দুমাত্র অজুহাত না দেখিয়ে নিজের ভুল স্বীকার করে ক্ষমা চেয়েছিলেন।',
    extraVirtueEn:
      'From "Duas of the Prophets" (Nouman Ali Khan, pp. 8–20): Shaytan used a 3-step strategy (approaching the boundary -> desensitization -> falling into sin). Unlike Iblis’s arrogance, Adam & Hawwa (AS) offered zero excuses, confessed immediately, and sought forgiveness and mercy.',
    extraBenefitsBn: [
      'শয়তানের ৩ ধাপের ফাঁদ থেকে সতর্ক থাকতে সীমানার কাছাকাছি না যাওয়ার শিক্ষা।',
      'ভুলের পর অজুহাত নয়—ইবলিশের বিপরীতে বিনয়ের সাথে তাৎক্ষণিক তাওবাই মুক্তির পথ।',
    ],
  },
  gtaf_296: {
    prophetId: 'nuh',
    prophetOrder: 2,
    pronunciationBn: 'রাব্বিনসুরনী বিমা কাযযাবূন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ২১–৩৫): দীর্ঘ ৯৫০ বছর দাওয়াতের পরও যখন জাতি সত্য অস্বীকার ও উপহাস অব্যাহত রাখে, তখন হযরত নূহ (আ.) প্রতিশোধ নয় বরং আল্লাহর কাছে সাহায্য ও সত্যের বিজয় চেয়ে এই সংক্ষিপ্ত অথচ গভীর দু‘আ করেন।',
    extraBenefitsBn: [
      'শত শত বছরের বিরোধিতা সত্ত্বেও নিজের হাতে আইন না তুলে আল্লাহর সাহায্যের ওপর নির্ভরতা।',
    ],
  },
  gtaf_279: {
    prophetId: 'nuh',
    prophetOrder: 4,
    pronunciationBn:
      'রাব্বি ইন্নী আ‘ঊযু বিকা আন আসআলাকা মা লাইসা লী বিহী ‘ইলমুন ওয়া ইল্লা তাগফির লী ওয়া তারহামনী আকুম মিনাল খাসিরীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ২১–৩৫): আল্লাহ তাআলা যখন জানিয়ে দেন যে নূহ (আ.)-এর অবিশ্বাসী পুত্র প্রকৃত ‘আহল’ (ঈমানী পরিবার)-এর অন্তর্ভুক্ত নয় (১১:৪৬), তখন তিনি তৎক্ষণাৎ নিজের আবেগ সংবরণ করে অজ্ঞাত বিষয়ে আবদার করা থেকে আল্লাহর আশ্রয় চান এবং ক্ষমা ও রহমত প্রার্থনা করেন।',
    extraBenefitsBn: [
      'আল্লাহর হুকুম স্পষ্ট হওয়ার পর নিজের ‘বিপথগামী ইচ্ছা’ ত্যাগ করে হেদায়েতসমৃদ্ধ ইচ্ছায় ফিরে আসার আদর্শ।',
    ],
  },
  gtaf_304: {
    prophetId: 'ibrahim',
    prophetOrder: 6,
    pronunciationBn:
      'রাব্বি হাব লী হুকমাওঁ ওয়া আলহিক্বনী বিস স্বালিহীন। ওয়াজ‘আল লী লিসানা ছিদক্বিন ফিল আখিরীন। ওয়াজ‘আলনী মিওঁ ওয়ারাছাতি জান্নাতিন না‘ঈম। ওয়াগফির লিআবী ইন্নাহু কানা মিনাদ দ্বাল্লীন। ওয়ালা তুখযিনী ইয়াওমা ইউব‘আছূন। ইয়াওমা লা ইয়ানফা‘উ মালুওঁ ওয়ালা বানূন। ইল্লা মান আতাল্লাহা বিক্বালবিন সালীম।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৩৬–৪৭): এটি ২৬:৭৮–৮২-এর প্রশংসার পর ইবরাহিম (আ.)-এর পূর্ণাঙ্গ দু‘আ। ‘কলবে সালীম’ হলো এমন নিষ্কলুষ অন্তর, যা শিরক, হিংসা ও দুনিয়ার প্রতারণা থেকে মুক্ত এবং একমাত্র আল্লাহর প্রতি সমর্পিত। উল্লেখ্য, পিতার জন্য ক্ষমা প্রার্থনা তিনি তাঁর প্রাক-বিচ্ছেদ অঙ্গীকার অনুযায়ী করেছিলেন; পরবর্তীতে পিতা আল্লাহর শত্রু স্পষ্ট হলে তা থেকে বিরত হন (সূরা তাওবা ৯:১১৪)—তাই মুমিনদের জন্য এ আয়াতের মূল শিক্ষা হলো প্রজ্ঞা, সৎসঙ্গ ও কলবে সালীম অর্জন।',
    extraBenefitsBn: [
      'সম্পদ ও সন্তান সেদিন কোনো কাজে আসবে না—তাই ‘কলবে সালীম’ (সুস্থ-পবিত্র অন্তর) গঠনে মনোযোগী হওয়ার তাগিদ।',
      'পিতার জন্য ক্ষমা প্রার্থনা ছিল ইবরাহিম (আ.)-এর বিশেষ ওয়াদা (৯:১১৪ অনুযায়ী মুশরিকদের জন্য মাগফিরাত কামনা বৈধ নয়)।',
    ],
  },
  gtaf_283: {
    prophetId: 'ibrahim',
    prophetOrder: 7,
    pronunciationBn: 'রাব্বিজ‘আল হাযাল বালাদা আমিনাওঁ ওয়াজনুবনী ওয়া বানিয়্যা আন না‘বুদাল আসনাম।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৪৮–৫৭): এখানে ‘আমান’ বলতে শুধু নিরাপত্তাই নয়, বরং মানসিক প্রশান্তি ও ভয়মুক্ত পরিবেশ বোঝানো হয়েছে। আর ‘আসনাম’ (মূর্তি) বলতে শুধু পাথরের মূর্তিই নয়, বরং অন্তরের রূপক মূর্তি—যেমন নফসের প্রবৃত্তি, অহংকার, অর্থ-খ্যাতির মোহ ও কামনা-বাসনাকেও বোঝায়, যা থেকে নবী-সন্তানসহ সকলকে বাঁচাতে ইবরাহিম (আ.) দু‘আ করেছেন।',
    extraBenefitsBn: [
      'সমাজে ‘আমান’ (নিরাপত্তা ও প্রশান্তি) থাকলে ইবাদত ও দাওয়াত সহজ হয়।',
      'দৈহিক মূর্তিপূজার পাশাপাশি অন্তরের রূপক মূর্তি (প্রবৃত্তি ও প্রলোভনের দাসত্ব) থেকেও সুরক্ষার প্রার্থনা।',
    ],
  },
  gtaf_280: {
    prophetId: 'yusuf',
    prophetOrder: 9,
    pronunciationBn: 'মা‘আযাল্লাহি ইন্নাহু রাব্বী আহসানা মাছওয়ায়া; ইন্নাহু লা ইউফলিহুয যোয়ালিমূন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৫৮–৭৪): নির্জন কক্ষে দরজা বন্ধ করে প্রবল প্রলোভনের মুখে পড়েও হযরত ইউসুফ (আ.) যুক্তিতর্ক নয়, বরং ‘মা‘আযাল্লাহ’ (আল্লাহর আশ্রয় চাই!) বলে প্রথম প্রতিক্রিয়ায়ই আল্লাহকে স্মরণ করেন এবং উপকারীর প্রতি বিশ্বাসঘাতকতাকে যুলুম হিসেবে প্রত্যাখ্যান করেন।',
    extraBenefitsBn: [
      'পাপের প্রলোভন সামনে এলে মুহূর্ত মাত্র বিলম্ব না করে ‘মা‘আযাল্লাহ’ বলে আল্লাহর আশ্রয় চাওয়ার শিক্ষা।',
    ],
  },
  gtaf_281: {
    prophetId: 'yusuf',
    prophetOrder: 10,
    pronunciationBn:
      'রাব্বিস সিজ্নু আহাব্বু ইলাইয়্যা মিম্মা ইয়াদ‘ঊনানী ইলাইহি ওয়া ইল্লা তাসরিফ ‘আন্নী কাইদাহুন্না আসবু ইলাইহিন্না ওয়া আকুম মিনাল জাহিলীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৭০–৭৯): চারপাশের প্রবল ফিতনা ও মিথ্যা চাপের মুখে ইউসুফ (আ.) নিজের তাকওয়ার অহংকার করেননি; বরং স্পষ্টভাবে স্বীকার করেন—“হে রব! আপনি যদি আমার পক্ষ থেকে তাদের চক্রান্ত সরিয়ে না দেন, তবে আমিও দুর্বল হয়ে ঝুঁকে পড়তে পারি।” দুনিয়ার কারাগারকেও তিনি আল্লাহর অবাধ্যতার চেয়ে প্রিয় মনে করেছিলেন।',
    extraBenefitsBn: [
      'নিজের ঈমান বা চরিত্রের ওপর আত্মম্ভরিতা নয়, বরং গুনাহ থেকে বাঁচতে প্রতি মুহূর্তে আল্লাহর অনুগ্রহের মুখাপেক্ষী থাকা।',
    ],
  },
  gtaf_282: {
    prophetId: 'yusuf',
    prophetOrder: 11,
    pronunciationBn:
      'রাব্বি ক্বদ আতাইতানী মিনাল মুলকি ওয়া ‘আল্লামতানী মিন তা’বীলিল আহাদীছ; ফাত্বিরাস সামাওয়াতি ওয়াল আরদ্বি আনতা ওয়ালিয়্যী ফিদ্দুনইয়া ওয়াল আখিরাতি তাওয়াফফানী মুসলিমাওঁ ওয়া আলহিক্বনী বিস স্বালিহীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৮০–৮৮): মিসরের সর্বোচ্চ ক্ষমতা ও পিতা-মাতা-ভাইদের সাথে পুনর্মিলনের মহা আনন্দের দিনে ইউসুফ (আ.) ৬টি সুন্দর অংশে এই দু‘আ করেন: (১) ক্ষমতা ও রাজত্ব দানের শোকরিয়া, (২) স্বপ্নের ব্যাখ্যা/জ্ঞানের শোকরিয়া, (৩) আসমান-জমিনের স্রষ্টার বড়ত্ব স্বীকার, (৪) দুনিয়া-আখিরাতে আল্লাহকে ওয়ালি (অভিভাবক) হিসেবে মানা, (৫) ইসলামের ওপর মৃত্যু কামনা, (৬) নেককার বান্দাদের সাথি হওয়ার আকুতি।',
    extraBenefitsBn: [
      'দু‘আটির ৬ অংশের বিন্যাস: দুনিয়ার সাফল্য ও জ্ঞান লাভে শোকরিয়া আদায় করে শেষ চাওয়াটি রাখা হয়েছে আখিরাতের—মুসলিম হয়ে মৃত্যু ও নেককারদের সান্নিধ্য।',
    ],
  },
  gtaf_292: {
    prophetId: 'ayyub',
    prophetOrder: 12,
    pronunciationBn: 'রাব্বি ইন্নী মাসসানিয়াদ দুররু ওয়া আনতা আরহামুর রাহিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ৮৯–১০০): দীর্ঘ রোগ, সম্পদহানি ও সন্তান-শোকের পরও হযরত আইয়ুব (আ.) কোনো অভিযোগ করেননি; বরং পরম দয়ালু ‘আর-রাহমান’-এর সাথে গভীর আত্মিক সম্পর্কের জায়গা থেকে শুধু নিজের কষ্টের কথা বিনয়ের সাথে পেশ করেন এবং আত্মিক ও শারীরিক সুস্থতা কামনা করেন। (আয়াতে ‘আন্নী মাসসানিয়াদ দুররু...’ রূপে বর্ণিত; দু‘আয় ‘রাব্বি ইন্নী...’ বা আয়াতাংশ উভয়ই পাঠ করা যায়)।',
    extraBenefitsBn: [
      'দীর্ঘস্থায়ী কষ্টেও অভিযোগ বা হতাশা না করে আল্লাহর ‘আরহামুর রাহিমীন’ গুণের ওপর ভরসা রাখার শিক্ষা।',
      'শারীরিক সুস্থতার পাশাপাশি আত্মিক প্রশান্তি ও ঈমানী সুস্থতাকে সর্বোচ্চ প্রাধান্য দেওয়া।',
    ],
  },
  gtaf_309: {
    prophetId: 'musa',
    prophetOrder: 13,
    pronunciationBn:
      'রাব্বি ইন্নী যলামতু নাফসী ফাগফির লী। রাব্বি বিমা আন‘আমতা ‘আলাইয়্যা ফালান আকূনা যাহীরাল লিল-মুজরিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১০১–১১৫): মিসরের এক অত্যাচারীকে প্রতিহত করতে গিয়ে অনিচ্ছাকৃত মৃত্যুর ঘটনার পরপরই হযরত মূসা (আ.) দু‘টি পরপর দু‘আ করেন: প্রথমত (২৮:১৬) অকপট অনুতাপ ও ক্ষমা প্রার্থনা—যার জবাবে আল্লাহ তাৎক্ষণিক তাঁকে ক্ষমা করেন; দ্বিতীয়ত (২৮:১৭) ক্ষমা ও নিআমতের শোকরিয়াস্বরূপ কখনো আর অপরাধীদের সাহায্যকারী না হওয়ার দৃঢ় অঙ্গীকার।',
    extraBenefitsBn: [
      'তাওবার পূর্ণাঙ্গ রূপ: শুধু ক্ষমা চাওয়া নয়, ভবিষ্যতে অন্যায় ও অপরাধীদের সহযোগিতা থেকে দূরে থাকার প্রতিজ্ঞা।',
    ],
  },
  gtaf_310: {
    prophetId: 'musa',
    prophetOrder: 14,
    pronunciationBn: 'রাব্বি নাজ্জিনী মিনাল ক্বওমিয যোয়ালিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১১৬–১২২): গোপন হত্যার ষড়যন্ত্রের খবর পেয়ে শূন্য হাতে মিসর ত্যাগ করার সময় ভয় ও অনিশ্চয়তার মাঝে হযরত মূসা (আ.) যালিম সম্প্রদায়ের কবল থেকে মুক্তির এই দু‘আ করেন এবং বিপদসঙ্কুল পরিস্থিতিতে আল্লাহর ওপর ভরসা রাখেন।',
    extraBenefitsBn: [
      'জালিম শাসক বা অন্যায় পরিবেশ থেকে নিরাপদ প্রস্থান ও নাজাত লাভের সহজ নবী-দোয়া।',
    ],
  },
  gtaf_311: {
    prophetId: 'musa',
    prophetOrder: 16,
    pronunciationBn: 'রাব্বি ইন্নী লিমা আনযালতা ইলাইয়্যা মিন খাইরিন ফাক্বীর।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১২৩–১৩২): ক্ষুধার্ত, ক্লান্ত ও গৃহহীন অবস্থায় মাদইয়ানের কূপের পাশে দুটি অসহায় নারীর পশুকে বিনিময়হীনভাবে পানি পান করিয়ে গাছের ছায়ায় বসে হযরত মূসা (আ.) নিজের অসহায়ত্ব শুধু আল্লাহর কাছে প্রকাশ করেন। মুহূর্তেই আল্লাহ তাঁর জন্য নিরাপদ আশ্রয়, হালাল কর্মসংস্থান ও সৎ জীবনসঙ্গিনীর ব্যবস্থা করে দেন।',
    extraBenefitsBn: [
      'মানুষের কাছে হাত না পেতে বা প্রতিদানের আশা না করে পরোপকারের পর একমাত্র আল্লাহর কাছে চাহিদা পেশ করার শিক্ষা।',
    ],
  },
  gtaf_290: {
    prophetId: 'musa',
    prophetOrder: 18,
    pronunciationBn: 'রাব্বিশরাহ লী সাদরী ওয়া ইয়াসসির লী আমরী ওয়াহলুল ‘উক্বদাতাম মিল লিসানী ইয়াফক্বাহূ ক্বওলী।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১৩৩–১৪০): ফিরআউনের মতো স্বেচ্ছাচারী শাসকের মুখোমুখি হওয়ার পূর্বে হযরত মূসা (আ.) ৪টি অংশে এই দু‘আ করেন: (১) বক্ষ প্রশস্ততা ও মানসিক সাহস, (২) কঠিন দায়িত্ব সহজ হওয়া, (৩) জিহ্বার জড়তা ও বাধার গ্রন্থি খুলে দেওয়া, এবং (৪) যেন শ্রোতারা তাঁর কথা সঠিকভাবে বুঝতে পারে।',
    extraBenefitsBn: [
      'দাওয়াত, পরীক্ষা, বক্তৃতা বা যেকোনো দায়িত্বের আগে আত্মিক সাহস, কর্মসহজতা ও স্পষ্টবক্তৃতার ৪-অংশের পূর্ণাঙ্গ দু‘আ।',
    ],
  },
  gtaf_317: {
    prophetId: 'musa',
    prophetOrder: 19,
    pronunciationBn: 'ইন্নী ‘উযতু বিরাব্বী ওয়া রাব্বিকুম মিন কুল্লি মুতাকাব্বিরিল লা ইউ’মিনু বিইয়াওমিল হিসাব।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১৪১–১৪৩): ফিরআউন যখন মূসা (আ.)-কে হত্যার প্রকাশ্য হুমকি দেয়, তখন তিনি ভয় না পেয়ে ‘আমার রব ও তোমাদের রব’-এর আশ্রয় ঘোষণা করেন—যা অহংকারী স্বৈরশাসককেও স্মরণ করিয়ে দেয় যে, সেও আল্লাহর অধীন এবং হিসাবের দিনের জবাবদিহির ঊর্ধ্বে নয়।',
    extraBenefitsBn: [
      'অহংকারী ও জালিম প্রতিপক্ষের সামনে ‘আমার ও তোমাদের রব’ বলে আল্লাহর সার্বভৌমত্বের আশ্রয়ে অটল থাকার সাহস।',
    ],
  },
  gtaf_251: {
    prophetId: 'musa',
    prophetOrder: 20,
    pronunciationBn: 'আ‘ঊযু বিল্লাহি আন আকূনা মিনাল জাহিলীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১৪৪–১৪৬): বনী ইসরাঈল যখন গাভী কুরবানির সুস্পষ্ট আদেশ পেয়েও মূসা (আ.)-কে ব্যঙ্গ করে বলল “আপনি কি আমাদের সাথে ঠাট্টা করছেন?”, তখন তিনি ক্রোধের বশে পাল্টা অজ্ঞতাসুলভ জবাব না দিয়ে নিজেকে সংযত রাখতে ‘মূর্খ ও অজ্ঞদের অন্তর্ভুক্ত হওয়া থেকে আল্লাহর আশ্রয়’ প্রার্থনা করেন।',
    extraBenefitsBn: [
      'রাগ, প্ররোচনা বা উপহাসের মুখে নিজেকে নিয়ন্ত্রণ করে মূর্খতাসুলভ আচরণ থেকে বেঁচে থাকার নবী-শিক্ষিত ঢাল।',
    ],
  },
  gtaf_307: {
    prophetId: 'sulaiman',
    prophetOrder: 21,
    pronunciationBn:
      'রাব্বি আওযি‘নী আন আশকুরা নি‘মাতাকাল লাতী আন‘আমতা ‘আলাইয়্যা ওয়া ‘আলা ওয়ালিদাইয়্যা ওয়া আন আ‘মালা স্বালিহান তারদ্বাহু ওয়া আদখিলনী বিরাহমাতিকা ফী ‘ইবাদিকাস স্বালিহীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'বই: নবীদের দু‘আ (পৃ. ১৪৭–১৫৮): জিন-ইনসান ও পাখির বিশাল রাজকীয় বাহিনীর সম্রাট হয়েও একটি ক্ষুদ্র পিঁপড়ার কথা শুনে মুচকি হেসে হযরত সুলাইমান (আ.) ক্ষমতা ও সাফল্যের অহংকার নয়, বরং ৪টি অংশে বিনয় ও শোকরিয়ার এই দু‘আ করেন: (১) নিজের ওপর প্রদত্ত নিআমতের শোকরিয়া, (২) পিতামাতার ওপর প্রদত্ত নিআমতের শোকরিয়া, (৩) আল্লাহর সন্তুষ্টিদায়ক নেক আমলের তাওফীক, এবং (৪) কেবল নিজের আমলের জোরে নয়, বরং আল্লাহর রহমতে সৎ বান্দাদের কাতারে শামিল হওয়ার আবেদন।',
    extraBenefitsBn: [
      'সাফল্য ও ক্ষমতার শিখরে থেকেও ক্ষুদ্রতম সৃষ্টির প্রতি মমতা এবং অহংকারমুক্ত শোকরিয়ার অনুপম আদর্শ।',
      'নিজে ও পিতামাতার নিআমত, সন্তুষ্টিজনক নেক আমল এবং আল্লাহর রহমতে জান্নাতি নেককারদের সান্নিধ্য—এই ৪ স্তম্ভের সমন্বয়।',
    ],
  },
};
