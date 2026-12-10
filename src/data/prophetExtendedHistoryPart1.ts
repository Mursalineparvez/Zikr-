export interface ProphetHistoryChapter {
  headingBn: string;
  headingEn: string;
  bodyBn: string;
  bodyEn: string;
}

export interface ProphetExtendedHistory {
  id: string;
  chapters: ProphetHistoryChapter[];
}

export const PROPHET_EXTENDED_HISTORY_PART1: Record<string, ProphetExtendedHistory> = {
  adam: {
    id: 'adam',
    chapters: [
      {
        headingBn: '০১. সৃষ্টির প্রারম্ভ, ফেরেশতাদের প্রশ্ন ও মানবমর্যাদার ঘোষণা',
        headingEn: '01. Dawn of Creation, Angels’ Inquiry & Human Honor',
        bodyBn:
          'মানবজাতির ইতিহাস শুরু হয়েছিল আসমানের এক মহান ঘোষণার মধ্য দিয়ে। আল্লাহ তাআলা যখন ফেরেশতাদের সামনে ঘোষণা করলেন—“আমি পৃথিবীতে খলীফা (প্রতিনিধি) সৃষ্টি করতে যাচ্ছি” (সূরা বাকারা ২:৩০)—তখন ফেরেশতারা বিনয়ের সাথে বিস্ময় প্রকাশ করেছিলেন যে, মানুষ কি আবার পূর্বের জ্বিন জাতির মতো রক্তপাত ও বিপর্যয় সৃষ্টি করবে? আল্লাহ সুবহানাহু ওয়া তাআলা জবাবে বুঝিয়ে দিলেন যে মানুষের ভেতর কেবল অশান্তির সম্ভাবনা নয়, বরং অসীম জ্ঞান, ইচ্ছাশক্তি, তাওবা ও আল্লাহর ভালোবাসা অর্জনের অপার ক্ষমতা প্রোথিত থাকবে। তিনি পৃথিবীর সকল অঞ্চল—লাল, সাদা, কালো, কোমল ও কঠিন মাটির সংমিশ্রণ থেকে নিজ দু’হাতে হযরত আদম (আ.)-কে সৃষ্টি করেন (তিরমিযী হা/২৯৫৫; সূরা ছোয়াদ ৩৮:৭৫)। এজন্যই আদম-সন্তানদের স্বভাব, বর্ণ ও প্রকৃতিতে এত বিচিত্রতা দেখা যায়।',
        bodyEn:
          'Human history opened with a grand heavenly announcement when Allah told the angels He would place a vicegerent on Earth (2:30). Gathering varied soils from across the earth—soft, firm, dark, light, and fertile—Allah fashioned Adam (AS) directly with His Hands (38:75; Tirmidhi 2955), explaining the remarkable diversity of character and appearance across all future humanity.',
      },
      {
        headingBn: '০২. জান্নাতে অবস্থান, শয়তানের চক্রান্ত ও পৃথিবীতে অবতরণ',
        headingEn: '02. Life in Paradise, Iblis’s Deception & Descent to Earth',
        bodyBn:
          'জান্নাতে থাকাকালে আল্লাহ তাআলা আদম (আ.)-এর একাকিত্ব দূর করতে তাঁর বাম পাঁজর থেকে হযরত হাওয়া (আ.)-কে সৃষ্টি করে দেন (ছহীহ বুখারী হা/৩৩৩১)। তাঁদেরকে জান্নাতের অফুরন্ত নেয়ামত ভোগ করার অনুমতি দেওয়া হলেও একটি নির্দিষ্ট বৃক্ষের নিকটবর্তী হতে নিষেধ করা হয়েছিল—যা ছিল আনুগত্যের প্রথম পরীক্ষা। অপরদিকে অভিশপ্ত ইবলীস প্রতিশোধ নেওয়ার জন্য ধাপে ধাপে মিথ্যা উপদেষ্টার বেশে তাঁদের কাছে গিয়ে আল্লাহর নামে মিথ্যা কসম খেয়ে প্রলুব্ধ করে যে এই ফল খেলে তাঁরা চিরঞ্জীব ও ফেরেশতাতুল্য হয়ে যাবেন (সূরা আ‘রাফ ৭:২০–২১)। ফল আস্বাদনের সাথে সাথে তাঁদের জান্নাতী পোশাক খসে পড়ে; লজ্জায় তাঁরা জান্নাতের পাতা জড়িয়ে নিজেকে ঢাকতে থাকেন এবং অনুতপ্ত হয়ে আল্লাহর শেখানো দোয়ায় (৭:২৩) অঝোরে কাঁদতে থাকেন।',
        bodyEn:
          'In Paradise, Allah created Lady Hawwa (AS) as Adam’s companion from his rib (Bukhari 3331) and permitted them every delight except a single test tree. Swearing false oaths as a “sincere adviser,” Iblis deceived them (7:20–21). Their heavenly garments fell away, prompting immediate modesty as they covered themselves with leaves and wept in sincere repentance using the words Allah taught them (7:23).',
      },
      {
        headingBn: '০৩. পৃথিবীতে মানবসভ্যতার পত্তন ও হাবীল-কাবীলের মর্মান্তিক পরীক্ষা',
        headingEn: '03. Founding Civilization & The Trial of Habil and Qabil',
        bodyBn:
          'পৃথিবীতে অবতরণের পর আদম (আ.) ও হাওয়া (আ.) নতুন জীবনের সংগ্রামে নামেন। আল্লাহর ফেরেশতা জিবরাঈল (আ.)-এর নির্দেশনায় তিনি চাষাবাদ, গম বপন, রুটি তৈরি, আগুনের ব্যবহার ও বস্ত্র বয়নের সূচনা করেন। তাঁদের সন্তানসন্ততির সংখ্যা দ্রুত বৃদ্ধি পেতে থাকে; ইতিহাসের নির্ভরযোগ্য বর্ণনায় প্রতি গর্ভে একটি পুত্র ও একটি কন্যা যমজ জন্ম নিত। কিন্তু মানবসমাজের প্রথম বড় নৈতিক বিপর্যয় আসে কাবীলের হিংসা থেকে। আল্লাহ উভয় ভাইয়ের নিকট থেকে কুরবানী চাইলে পশুপালক হাবীল তাকওয়ার সাথে শ্রেষ্ঠ ভেড়াটি উৎসর্গ করেন, আর কৃষক কাবীল অমনোযোগী ও নিম্নমানের ফসল পেশ করে (সূরা মায়েদাহ ৫:২৭)। হাবীলের কুরবানী কবুল হলে কাবীল হিংসায় অন্ধ হয়ে প্রথম মানবহত্যা ঘটায় এবং কাকের মাটি খোঁড়া দেখে দাফনের পদ্ধতি শেখে।',
        bodyEn:
          'Upon descending to Earth, Adam (AS) pioneered farming, weaving, shelter, and family law under divine guidance. Humanity’s first moral crisis struck when Qabil envied Habil whose sincere sacrifice was accepted (5:27), committing the first murder and learning burial from a raven sent by Allah (5:31).',
      },
      {
        headingBn: '০৪. হযরত শীস (আ.)-এর উত্তরাধিকার ও আদম (আ.)-এর শেষ অসিয়ত',
        headingEn: '04. Prophetic Succession of Shayth (AS) & Final Legacy',
        bodyBn:
          'হাবীলের শাহাদাতে শোকাহত আদম (আ.)-কে আল্লাহ তাআলা নেককার ও জ্ঞানবান পুত্র হযরত শীস (আ.)-কে দান করেন—যিনি এককভাবে জন্ম নেন এবং পরবর্তীতে ৫০টি আসমানি সহীফা লাভ করেন (ছহীহ ইবনে হিব্বান হা/৩৬১)। দীর্ঘ ৯৬০ বছরের জীবনে আদম (আ.) অসংখ্য নাতি-নাতনি ও প্রপৌত্রের প্রজন্ম দেখে যান এবং মৃত্যুর পূর্বে শীস (আ.)-কে তাওহীদ প্রতিষ্ঠা, ইবলীসের ধোঁকা থেকে সাবধান থাকা এবং সৎ জীবনযাপনের অসিয়ত করে যান। শুক্রবার জুম‘আর দিনে তাঁর ইন্তেকাল হলে ফেরেশতারা স্বয়ং তাঁর গোসল, কাফন ও দাফনের বিধান বাস্তবে শিখিয়ে দেন (মুসতাদরাক হাকিম), যাতে পরবর্তী মানবসমাজ সম্মানের সাথে মৃত ব্যক্তিকে কবরস্থ করার সুন্নাহ জানতে পারে।',
        bodyEn:
          'Following Habil’s martyrdom, Allah consoled Adam (AS) with righteous Prophet Shayth (AS), recipient of 50 scrolls. Living 960 years, Adam witnessed thriving generations and entrusted Shayth with preserving Tawhid before passing away on a Friday, when angels modeled the sacred rites of washing, shrouding, and burial.',
      },
    ],
  },

  idris: {
    id: 'idris',
    chapters: [
      {
        headingBn: '০১. শীস (আ.)-এর পরবর্তী প্রজন্ম ও প্রথম জ্ঞানচর্চার বিপ্লব',
        headingEn: '01. Post-Shayth Era & Dawn of Recorded Knowledge',
        bodyBn:
          'হযরত আদম (আ.) ও হযরত শীস (আ.)-এর ওফাতের কয়েক প্রজন্ম পর মানুষের সংখ্যা যখন পৃথিবীতে ছড়িয়ে পড়তে শুরু করে, তখন কাবীলের বংশধরদের মাঝে ধীরে ধীরে গানবাজনা, মদপান ও চরিত্রহীনতার প্রবণতা বৃদ্ধি পায়। এই সন্ধিক্ষণেই শীস (আ.)-এর বংশে জন্মগ্রহণ করেন ‘আখনূখ’, যিনি প্রগাঢ় অধ্যয়ন, চিন্তাশীলতা ও আসমানি কিতাব পাঠের কারণে ইতিহাসে ‘ইদরীস’ নামে খ্যাতি লাভ করেন (তাফসীরে ইবনে কাছীর)। তাঁর ওপর ৩০টি আসমানি সহীফা নাযিল হয়েছিল (ছহীহ ইবনে হিব্বান)। তিনি মানুষের হাতে সর্বপ্রথম কলম তুলে দেন এবং লিখনশিল্পের মাধ্যমে ইলম সংরক্ষণের যুগের সূচনা করেন।',
        bodyEn:
          'Generations after Adam and Shayth (AS), as corruption and heedlessness began spreading among segments of society, Akhnukh arose from Shayth’s righteous lineage. Known as Idris for his tireless study of scripture, he received 30 revealed scrolls (Sahih Ibn Hibban) and introduced writing with the pen to preserve sacred knowledge.',
      },
      {
        headingBn: '০২. পোশাক, জ্যোতির্বিজ্ঞান ও নৈতিক সংস্কারের দাওয়াত',
        headingEn: '02. Tailoring, Astronomy & Moral Reform',
        bodyBn:
          'ইদরীস (আ.)-এর পূর্বে মানুষ সাধারণত পশুর চামড়া গায়ে জড়িয়ে চলাফেরা করত। আল্লাহ তাআলা তাঁকে সর্বপ্রথম সুই দিয়ে কাপড় সেলাই করার কৌশল শিক্ষা দেন, যার মাধ্যমে মানুষের পোশাকে শালীনতা, পরিচ্ছন্নতা ও সৌন্দর্য আসে (আল-বিদায়াহ ওয়ান-নিহায়াহ ১ম খণ্ড)। এছাড়া তিনি নক্ষত্রের গতিপথ পর্যবেক্ষণ, মাস-বর্ষ গণনা, ওজন-পরিমাপের সঠিক মানদণ্ড এবং নগর-বসতি নির্মাণের শৃঙ্খলাবদ্ধ পদ্ধতি মানবজাতিকে শিক্ষা দেন। তবে তিনি প্রতিটি জ্ঞানকে ব্যবহার করতেন মানুষকে স্রষ্টার মহিমা বোঝাতে—জাগতিক উন্নতির পাশাপাশি তাওহীদ, নামায, রোজা ও জাকাতের মতো ইবাদত পালনের প্রতি জোরালো তাগিদ দিতেন।',
        bodyEn:
          'Before Idris (AS), people typically draped raw animal hides. Classical histories record that Allah taught him tailoring with needles, early astronomy, calendars, and precise weights and measures—always pairing material advancement with strict devotion, prayer, and pure monotheism.',
      },
      {
        headingBn: '০৩. ‘ছিদ্দীক্বান নাবিয়্যা’ উপাধি ও চরম ধৈর্যের পরীক্ষা',
        headingEn: '03. Title of Truthful Prophet & Steadfast Endurance',
        bodyBn:
          'কাবীলের অনুসারী এবং শীস (আ.)-এর পথভ্রষ্ট একদল লোকের অবাধ্যতার বিপরীতে হযরত ইদরীস (আ.) অসীম সবর ও সত্যনিষ্ঠার পরিচয় দেন। অসত্যের সাথে কোনো আপস না করায় পবিত্র কুরআনে আল্লাহ তাআলা তাঁকে ‘ছিদ্দীক্বান নাবিয়্যা’ (পরম সত্যবাদী ও নবী—সূরা মারইয়াম ১৯:৫৬) এবং সূরা আম্বিয়ায় (২১:৮৫) হযরত ইসমাঈল ও যুল-কিফল (আ.)-এর সাথে ‘মিনাস সাবিরীন’ (শ্রেষ্ঠ ধৈর্যশীলদের অন্তর্ভুক্ত) বলে প্রশংসা করেছেন। তাঁর দাওয়াতের ফলে আদম (আ.)-এর আদি তাওহীদী সমাজ বহু বছর পর্যন্ত বিশুদ্ধ আকীদার ওপর সুদৃঢ় থাকতে সক্ষম হয়েছিল।',
        bodyEn:
          'Resisting widespread moral laxity without compromise, Idris (AS) earned the Quranic accolade “Siddiqan Nabiyya” (a profoundly truthful Prophet — 19:56) and “among the steadfast” alongside Ismail and Dhul-Kifl (21:85). His resolute leadership preserved core monotheism for generations.',
      },
      {
        headingBn: '০৪. উচ্চ মর্যাদায় উত্তোলন ও মি‘রাজের রাতে চতুর্থ আসমানে সাক্ষাৎ',
        headingEn: '04. Elevated Station & Meeting in the Fourth Heaven',
        bodyBn:
          'সূরা মারইয়ামে (১৯:৫৭) আল্লাহ ইদরীস (আ.) সম্পর্কে ঘোষণা করেছেন: “ওয়া রাফা‘নাহু মাকানান আলিয়্যা” (আর আমি তাঁকে উচ্চ মর্যাদায় উন্নীত করেছিলাম)। অধিকাংশ নির্ভরযোগ্য তাফসীরবিদ ও ছহীহ হাদীসের সমন্বয়ে জানা যায়, আল্লাহ তাঁকে সম্মানজনকভাবে ৪র্থ আসমানে উন্নীত করেছিলেন এবং সেখানেই তিনি ইন্তেকাল করেন অথবা অবস্থানরত আছেন। মি‘রাজের রজনীতে রাসূলুল্লাহ (ﷺ) চতুর্থ আসমানে পৌঁছে তাঁর সাথে সাক্ষাৎ ও সালাম বিনিময় করেন, তখন ইদরীস (আ.) “মারহাবান বিল আখিস সালিহ ওয়ান নাবিয়্যিস সালিহ” (স্বাগতম নেককার ভাই ও নেককার নবী) বলে অভিবাদন জানিয়েছিলেন (ছহীহ বুখারী হা/৩৪৯, ৩৩৪২)।',
        bodyEn:
          'Allah declares: “And We raised him to a high station” (19:57). During the miraculous Night Journey (Isra & Mi‘raj), Prophet Muhammad (SAW) met Idris (AS) in the Fourth Heaven, where Idris warmly welcomed him as a righteous brother and prophet (Sahih Bukhari 349, 3342).',
      },
    ],
  },

  nuh: {
    id: 'nuh',
    chapters: [
      {
        headingBn: '০১. শিরকের সূচনা: নেককার মানুষদের মূর্তি থেকে পূজার উৎপত্তি',
        headingEn: '01. Origin of Idolatry: From Honoring Saints to Worship',
        bodyBn:
          'হযরত আদম (আ.) থেকে হযরত ইদরীস (আ.) পর্যন্ত দীর্ঘ দশ শতাব্দী মানবজাতি এক আল্লাহর তাওহীদের ওপর প্রতিষ্ঠিত ছিল (তাফসীরে ইবনে কাছীর; মুসতাদরাক হাকিম)। অতঃপর নূহ (আ.)-এর পূর্বে ওয়াদ্দ, সুওয়া‘, ইয়াগূছ, ইয়া‘ঊক ও নাসর নামে পাঁচজন অত্যন্ত পরহেযগার মানুষ ইন্তেকাল করলে জাতি গভীর শোকে নিমজ্জিত হয়। শয়তান মানুষের মনে ধোঁকা দেয় যে—স্মরণ ও অনুপ্রেরণার জন্য তাঁদের বসার জায়গায় মূর্তি স্থাপন করো। প্রথম প্রজন্ম পূজা করেনি; কিন্তু কয়েক প্রজন্ম পর জ্ঞান লোপ পেলে উত্তরসূরিরা সেই মূর্তিগুলোকেই ইলাহ ভেবে পূজা শুরু করে (ছহীহ বুখারী হা/৪৯২০; সূরা নূহ ৭১:২৩)। মানব ইতিহাসের এই প্রথম শিরক উচ্ছেদ করতেই আল্লাহ নূহ (আ.)-কে প্রথম রাসূল হিসেবে প্রেরণ করেন।',
        bodyEn:
          'For ten centuries after Adam (AS), humanity remained purely monotheistic. Following the deaths of five famously pious elders—Wadd, Suwa‘, Yaghuth, Ya‘uq, and Nasr—Shaytan urged mourners to erect statues in their memory. Generations later, true knowledge faded and descendants began worshipping those monuments (Sahih Bukhari 4920; Quran 71:23). Prophet Nuh (AS) was sent as humanity’s first Messenger to eradicate this earliest idolatry.',
      },
      {
        headingBn: '০২. সাড়ে নয়শ বছরের অক্লান্ত দাওয়াত ও সমাজের তীব্র উপহাস',
        headingEn: '02. 950 Years of Tireless Da‘wah & Elite Ridicule',
        bodyBn:
          'হযরত নূহ (আ.) ৯৫০ বছর ধরে জাতির দ্বারে দ্বারে গিয়ে প্রকাশ্যে, গোপনে, দিন ও রাতে দাওয়াত দিয়েছেন (সূরা আনকাবূত ২৯:১৪; সূরা নূহ ৭১:৫–৯)। তিনি বুঝিয়েছেন যে তাওবা ও ইস্তেগফার করলে আল্লাহ আকাশ থেকে মুষলধারে বৃষ্টি দেবেন, ধন-সম্পদ, উদ্যান, নদী ও সন্তানসন্ততিতে বরকত দান করবেন (৭১:১০–১২)। কিন্তু ক্ষমতাসীন নেতারা তাঁকে “পথভ্রষ্ট পাগল” বলে গালি দেয়, গলা টিপে ধরে মারধর করে, কানে আঙুল ও মুখে কাপড় গুঁজে দিয়ে পালায় (৭১:৭) এবং শর্ত দেয় যে দরিদ্র-নির্যাতিত ঈমানদারদের তাড়িয়ে দিলে তবেই তারা কথা শুনবে। নূহ (আ.) স্পষ্ট ঘোষণা করেন: “যারা ঈমান এনেছে আমি তাদের কখনোই তাড়িয়ে দিতে পারি না” (সূরা হূদ ১১:২৯)।',
        bodyEn:
          'For 950 years, Nuh (AS) appealed publicly and privately, linking forgiveness with rainfall, prosperity, and children (71:10–12). Arrogant chieftains plugged their ears, veiled their faces in contempt (71:7), mocked his impoverished followers, and demanded he expel the weak—a condition Nuh firmly refused (11:29).',
      },
      {
        headingBn: '০৩. মরুভূমিতে জাহাজ নির্মাণ ও মহাপ্লাবনের ভয়াবহ দৃশ্য',
        headingEn: '03. Building the Ark on Dry Land & The Great Flood',
        bodyBn:
          'সাড়ে নয়শ বছরে মাত্র মুষ্টিমেয় মানুষ (প্রসিদ্ধ বর্ণনায় প্রায় ৪০ থেকে ৮০ জন নারী-পুরুষ) ঈমান আনার পর আল্লাহ জানালেন: “যারা ইতিমধ্যে ঈমান এনেছে তারা ব্যতীত আর কেউ ঈমান আনবে না” (হূদ ১১:৩৬)। অতঃপর নূহ (আ.) নবী হিসেবে জাতির ধ্বংসের বদদোয়া করেন এবং আল্লাহর ওহী ও তত্ত্বাবধানে বিশাল কাষ্ঠনির্মিত জাহাজ বানানো শুরু করেন। মরুভূমির শুকনো প্রান্তরে নৌকা বানাতে দেখে পথচারীরা অট্টহাসি করত; তিনি শান্তভাবে বলতেন: “আজ তোমরা হাসছ, শীঘ্রই আমরাই তোমাদের ওপর হাসব” (১১:৩৮)। অবশেষে চুল্লী থেকে পানি উথলে উঠলে আসমানের দ্বার খুলে যায় ও জমিন ফেটে প্রবল স্রোত বইতে থাকে; মুমিন ও প্রতিটি প্রজাতির এক জোড়া প্রাণীসহ তিনি বিসমিল্লাহ বলে জাহাজে ওঠেন।',
        bodyEn:
          'After centuries yielding only a small band of believers, Allah revealed none further would accept faith (11:36) and commanded construction of the Ark far from any sea. Mocked endlessly by passersby (11:38), Nuh completed the vessel; when the oven gushed water and the skies poured torrents, the believers and animal pairs boarded in Allah’s name.',
      },
      {
        headingBn: '০৪. অবিশ্বাসী পুত্রের করুণ পরিণতি, জুদী পর্বতে অবতরণ ও আদমে ছানী',
        headingEn: '04. Loss of His Disbelieving Son, Mount Judi & Second Father of Mankind',
        bodyBn:
          'পর্বতপ্রমাণ উত্তাল ঢেউয়ের মাঝে নিজের বিচ্ছিন্ন পুত্র কান‘আনকে (ইয়াম) দেখে পিতৃস্নেহে কাতর হয়ে নূহ (আ.) ডেকে বলেন: “হে আমার বৎস, আমাদের সাথে আরোহণ করো, কাফিরদের সাথি হয়ো না” (১১:৪২)। অহংকারী পুত্র উত্তর দিল: “আমি এমন পাহাড়ে উঠব যা আমাকে পানি থেকে বাঁচাবে।” মুহূর্তেই প্রকাণ্ড ঢেউ উভয়কে বিচ্ছিন্ন করে দেয় ও পুত্র ডুবে মারা যায়। নূহ (আ.) সন্তানহারা বেদনায় আল্লাহর কাছে প্রার্থনা করলে আল্লাহ তাঁকে শিক্ষা দেন: “সে তোমার প্রকৃত পরিবারের অন্তর্ভুক্ত নয়, কারণ তার আমল অসৎ” (১১:৪৬)। ছয় মাস ভেসে থাকার পর মহররমের ১০ তারিখে (আশুরা) জাহাজ ‘জুদী’ পর্বতে থামে। প্লাবনের পর শুধু নূহ (আ.)-এর তিন মুমিন পুত্র—সাম, হাম ও ইয়াফিসের—বংশধরাই পৃথিবীতে টিকে থাকে, তাই তাঁকে ‘আদমে ছানী’ (মানবজাতির দ্বিতীয় পিতা) বলা হয়।',
        bodyEn:
          'Amidst mountain-like waves, Nuh pleaded with his estranged son to board, yet the youth trusted a mountain peak instead and drowned (11:42–43). Taught by Allah that faith defines true family (11:46), Nuh repented and safely landed on Mount Judi. Surviving humanity descended solely through his three believing sons—Sam, Ham, and Yafith—earning him the title “Second Father of Mankind.”',
      },
    ],
  },

  hud: {
    id: 'hud',
    chapters: [
      {
        headingBn: '০১. সামের বংশে আবির্ভাব ও প্রতাপশালী ‘আদ জাতির সভ্যতা',
        headingEn: '01. Noble Arab Roots & Civilization of the First ‘Ad',
        bodyBn:
          'মহাপ্লাবনের পর নূহ (আ.)-এর জ্যেষ্ঠ পুত্র সামের বংশধর ইরাম-বংশীয় ‘আদ’ জাতি দক্ষিণ আরবের ‘আহকাফ’ অঞ্চলে (ইয়েমেন ও ওমানের মধ্যবর্তী বিশাল বালুময় উপত্যকায়) বিশাল সাম্রাজ্য গড়ে তোলে। তারা শারীরিকভাবে ছিল অত্যন্ত দীর্ঘকায় ও বলশালী, উঁচু উঁচু স্তম্ভবিশিষ্ট রাজপ্রাসাদ (‘ইরাম যাতিল ইমাদ’ — সূরা ফজর ৮৯:৭) ও দুর্ভেদ্য দুর্গ নির্মাণে ছিল সমসাময়িক বিশ্বের অদ্বিতীয়। কিন্তু এই অভাবনীয় শক্তি, সম্পদ ও কারিগরি উৎকর্ষের অহংকারে তারা স্রষ্টাকে ভুলে গিয়ে মূর্তিপূজা শুরু করে এবং দুর্বল প্রতিবেশী জাতিগুলোর ওপর নির্মম জুলুম চালাতে থাকে (সূরা শু‘আরা ২৬:১২৮–১৩০)। আল্লাহ তখন এই জাতিকে সুপথে আনার জন্য তাঁদেরই সম্ভ্রান্ত বংশের হযরত হূদ (আ.)-কে নবী মনোনীত করেন।',
        bodyEn:
          'Descending from Sam ibn Nuh, the ancient ‘Ad settled in Al-Ahqaf between Yemen and Oman, erecting monumental columned palaces unmatched anywhere on Earth (89:7–8). Intoxicated by towering physical strength and wealth, they turned to idolatry and ruthless oppression (26:128–130), until Allah sent their noble kinsman Prophet Hud (AS).',
      },
      {
        headingBn: '০২. যুক্তিপূর্ণ দাওয়াত ও ‘একজনের কথায় বাপ-দাদার ধর্ম ছাড়ব না’ অহংকার',
        headingEn: '02. Reasoned Appeal vs. Ancestral Arrogance',
        bodyBn:
          'হযরত হূদ (আ.) অত্যন্ত দরদ দিয়ে জাতিকে ডাকেন: “হে আমার জাতি! তোমরা একমাত্র আল্লাহর ইবাদত করো, তিনি ছাড়া তোমাদের কোনো প্রকৃত ইলাহ নেই... আমি তোমাদের কাছ থেকে কোনো পারিশ্রমিক চাই না” (সূরা হূদ ১১:৫০–৫১)। তিনি দেখিয়ে দেন যে, বাগান, গবাদিপশু, সন্তান ও প্রাসাদসমূহ কোনো পাথরের মূর্তি দেয়নি—এসব একমাত্র আল্লাহর অনুগ্রহ। জবাবে উদ্ধত ‘আদ নেতারা দাম্ভিকতা দেখিয়ে বলে: “আমরা আমাদের উপাস্যদের ত্যাগ করব না এবং তোমার কথায় বিশ্বাসও করি না; বরং মনে হয় আমাদের কোনো দেবতা তোমাকে অভিশাপ দিয়ে পাগল বানিয়েছে!” (১১:৫৩–৫৪)। হূদ (আ.) নির্ভীকভাবে ঘোষণা করেন: তোমরা ও তোমাদের সমস্ত মূর্তি মিলে আমার বিরুদ্ধে ষড়যন্ত্র করো; আমি এক আল্লাহর ওপর ভরসা রাখি—যিনি সকল প্রাণীর মাথার ঝুঁটি ধরে নিয়ন্ত্রণ করেন (১১:৫৫–৫৬)।',
        bodyEn:
          'Hud (AS) reminded them that cattle, gardens, springs, and towering castles were pure gifts from Allah while asking zero payment (11:50–52). Mocking him as cursed by their idols (11:54), they challenged him boldly—yet Hud stood firm: plot against me all you wish, for my trust rests solely on Allah who holds every creature’s forelock (11:55–56).',
      },
      {
        headingBn: '০৩. তিন বছরের খরা, প্রতারক কালো মেঘ ও আট দিনব্যাপী ভয়াল ঘূর্ণিঝড়',
        headingEn: '03. Three-Year Drought, Deceptive Cloud & Eight-Day Storm',
        bodyBn:
          'দাওয়াতের পাশাপাশি ‘আদ জাতির ওপর দীর্ঘ তিন বছর অনাবৃষ্টি ও ভয়াবহ দুর্ভিক্ষ নেমে আসে। তবু তারা শিরক ত্যাগ করেনি। অবশেষে একদিন দিগন্তে ঘন কালো মেঘের পাহাড় এগিয়ে আসতে দেখে তারা উল্লাসে ফেটে পড়ে বলে: “এই তো মেঘ, আমাদের ওপর বৃষ্টি বর্ষণ করবে!” (সূরা আহকাফ ৪৬:২৪)। হূদ (আ.) সতর্ক করে দেন: “না, এটি বৃষ্টির মেঘ নয়; বরং তোমরা যা ত্বরান্বিত করছিলে সেই যন্ত্রণাদায়ক আজাব, এক ঝড়ো বায়ু!”। তৎক্ষণাৎ বিরামহীন ৭ রাত ও ৮ দিন ধরে প্রচণ্ড গর্জনশীল শীতল ঘূর্ণিঝড় (‘রীহান সারসারান আতিয়া’ — সূরা হাক্কাহ ৬৯:৬–৭) প্রবাহিত হয়—যা সেই বিশালদেহী বীরদের উপড়ে ফেলে খেজুর গাছের কাণ্ডের মতো লুটিয়ে দিয়ে ধ্বংস করে দেয়।',
        bodyEn:
          'After three years of severe drought failed to humble them, a massive black cloud appeared on the horizon. Rejoicing that rain had come (46:24), they were warned by Hud (AS) it carried their chosen punishment. For seven nights and eight days a roaring gale tore through Al-Ahqaf, uprooting the giants like fallen palm trunks (69:6–7).',
      },
      {
        headingBn: '০৪. হূদ (আ.)-এর মুক্তি ও আরব নবী হিসেবে মর্যাদা',
        headingEn: '04. Deliverance of Believers & Honor Among Arab Prophets',
        bodyBn:
          'সেই প্রলয়ংকরী ঝড় কেবল অবাধ্য জালিমদের স্পর্শ করেছিল; আল্লাহ তাআলা হযরত হূদ (আ.) ও তাঁর মুষ্টিমেয় ঈমানদার সাথিদের জন্য ঝড়টিকে সুশীতল বাতাসে পরিণত করে নিরাপদ স্থানে পৌঁছে দেন (সূরা হূদ ১১:৫৮)। ‘আদ জাতির পরিত্যক্ত বালুময় উপত্যকা আজও মানুষের জন্য সতর্কবার্তা হয়ে দাঁড়িয়ে আছে—দাম্ভিকতা ও প্রাসাদের উচ্চতা কখনো আল্লাহর আজাব ঠেকাতে পারে না। ছহীহ ইবনে হিব্বান অনুযায়ী হযরত হূদ (আ.) ছিলেন চারজন প্রাচীন ও মহান আরব নবীর (হূদ, সালিহ, শুআইব ও মুহাম্মদ ﷺ) প্রথম জন, এবং তাঁর নামেই পবিত্র কুরআনের একাদশ সূরা ‘সূরা হূদ’ অবতীর্ণ হয়েছে।',
        bodyEn:
          'Allah shielded Hud (AS) and his believing followers in peace while the ruins of ‘Ad remained an enduring warning against civilizational arrogance (11:58). Celebrated in Sahih Ibn Hibban as the first of the four Arab Prophets (Hud, Salih, Shu‘ayb, and Muhammad SAW), his legacy crowns the eleventh Surah of the Quran.',
      },
    ],
  },

  salih: {
    id: 'salih',
    chapters: [
      {
        headingBn: '০১. ‘আদ-পরবর্তী ছামূদ সাম্রাজ্য ও হিজর (মাদায়েনে সালিহ)-এর পাহাড়ি নগরী',
        headingEn: '01. Rise of Thamud & The Rock-Carved Cities of Al-Hijr',
        bodyBn:
          '‘আদ জাতির ধ্বংসের পর তাঁদেরই উত্তরসূরি গোত্র ‘ছামূদ’ মদীনা মুনাওয়ারা ও তাবুকের মধ্যবর্তী ‘আল-হিজর’ (বর্তমান আল-উলা / মাদায়েনে সালিহ) উপত্যকায় বসবাস শুরু করে। এরা প্রযুক্তি ও স্থাপত্যশিল্পে এমন শিখরে পৌঁছেছিল যে বিশাল বিশাল গ্রানাইট ও বেলেপাথরের পাহাড় কেটে সুদৃশ্য ও সুরক্ষিত অট্টালিকা নির্মাণ করত (সূরা শু‘আরা ২৬:১৪৯; হিজর ১৫:৮২)। সমতল ভূমিতে গ্রীষ্মকালীন প্রাসাদ ও পাহাড় খোদাই করে শীতকালীন দুর্গ বানিয়ে তারা নিজেদের অপরাজেয় ভাবত। আল্লাহর নবী হযরত সালিহ (আ.) শৈশব থেকেই এই সমাজে প্রখর বুদ্ধিমত্তা ও সচ্চরিত্রতার কারণে সবার আশা-ভরসার কেন্দ্রবিন্দু ছিলেন—এমনকি তারা ভেবেছিল বড় হয়ে তিনি তাদের মূর্তিপূজার নেতা হবেন।',
        bodyEn:
          'Inheriting ‘Ad’s legacy, the tribe of Thamud inhabited Al-Hijr between Madinah and Tabuk, carving majestic residences directly into towering stone mountains (26:149; 15:82). Growing up among them as a brilliant, respected youth, Prophet Salih (AS) disappointed their elites when he rejected their ancestral idols.',
      },
      {
        headingBn: '০২. প্রকাশ্য মু‘জিযা দাবি ও পাথর চিরে অলৌকিক উটনীর আবির্ভাব',
        headingEn: '02. Demand for a Miracle & The She-Camel from Solid Rock',
        bodyBn:
          'সালিহ (আ.) যখন তাওহীদের দাওয়াত দিলেন, তখন ছামূদ নেতারা বিস্ময়ে বলল: “হে সালিহ! পূর্বে তো তুমি ছিলে আমাদের আশার প্রতীক, এখন আমাদের বাপ-দাদাদের উপাস্যদের পূজা করতে নিষেধ করছ!” (সূরা হূদ ১১:৬২)। তারা চ্যালেঞ্জ ছুড়ে দিল যে, নবী হলে নির্দিষ্ট একটি কঠিন পাথর থেকে দশ মাসের গর্ভবতী লোমশ বিশাল এক উটনী বের করে দেখাতে হবে। হযরত সালিহ (আ.) কওমের অঙ্গীকার নিয়ে আল্লাহর দরবারে দোয়া করলে সমস্ত মানুষের চোখের সামনে সেই কঠিন পাথর ফেটে ঠিক তেমনই এক বিশাল উটনী বেরিয়ে এসে বাচ্চা প্রসব করল (সূরা আ‘রাফ ৭:৭৩; আশ-শামস ৯১:১৩)। উটনীর নিয়ম ছিল: একদিন সমস্ত কূপের পানি উটনী পান করবে (এবং সবার পাত্রে অফুরন্ত দুধ দেবে), আর পরদিন ছামূদবাসী নিজেরা পানি নেবে (২৬:১৫৫)।',
        bodyEn:
          'Demanding proof of his prophethood, Thamud challenged Salih (AS) to summon a pregnant she-camel from a specific solid rock. Taking their pledge, Salih prayed—and before their eyes the stone split open, bringing forth Allah’s blessed She-Camel (7:73; 91:13). Her miracle alternated water access cleanly: one day for her (while providing abundant milk), the next for the people (26:155).',
      },
      {
        headingBn: '০৩. নয় দুষ্কৃতকারীর ষড়যন্ত্র, উটনী হত্যা ও তিন দিনের চূড়ান্ত আলটিমেটাম',
        headingEn: '03. Conspiracy of the Nine & Three-Day Ultimatum',
        bodyBn:
          'উটনীটি জীবিত থাকায় বহু দরিদ্র ও সাধারণ মানুষ ঈমান আনতে থাকলে সমাজের নয়জন কুখ্যাত সন্ত্রাসী নেতা (‘তিসআতু রাহতিন’ — সূরা নামল ২৭:৪৮) গোপনে সালিহ (আ.)-এর পরিবারকে হত্যার ও উটনী জবাই করার ষড়যন্ত্র করে। অবশেষে কুদার ইবনে সালিফ নামে এক হতভাগা পাপিষ্ঠ (৯১:১২) তীর ও তলোয়ার দিয়ে উটনীটির পা কেটে নির্মমভাবে হত্যা করে এবং দাম্ভিকতার সাথে বলে: “হে সালিহ! তোমার আজাব নিয়ে এসো যদি সত্যবাদী হও” (৭:৭৭)। তখন আল্লাহর নির্দেশে সালিহ (আ.) তাদেরকে তিন দিন সময় দিয়ে দিলেন—“তোমরা তোমাদের ঘরে আরও তিন দিন ভোগ করে নাও; এটি মিথ্যাহীন ওয়াদা” (১১:৬৫): প্রথম দিন তাদের মুখ হলুদ, দ্বিতীয় দিন লাল এবং তৃতীয় দিন কালো বর্ণ ধারণ করেছিল।',
        bodyEn:
          'Threatened by growing conversions, a cabal of nine criminals (27:48) incited Qudar ibn Salif to hamstring and slay the She-Camel, daring Salih to bring the punishment (7:77). Salih pronounced a final three-day respite (11:65)—during which their faces turned pale yellow, crimson red, and pitch black in dread.',
      },
      {
        headingBn: '০৪. প্রলয়ংকরী ‘সাইহা’ ও হিজর উপত্যকা সম্পর্কে নবীজীর (ﷺ) হাদীস',
        headingEn: '04. The Thunderous Blast & Hadith Guidance on Al-Hijr',
        bodyBn:
          'চতুর্থ দিন সকালে সূর্যোদয়ের সাথে সাথে আসমান থেকে এক প্রচণ্ড বিস্ফোরণধ্বনি (‘আস-সাইহা’ — ১১:৬৭) এবং নিচে প্রবল ভূমিকম্প (‘আর-রাজফাহ’ — ৭:৭৮) আঘাত হানে। মুহূর্তের মধ্যে সমস্ত অবাধ্য ছামূদবাসী নিজ নিজ পাহাড়ি অট্টালিকার ভেতর উপুড় হয়ে পড়ে মৃত্যুবরণ করে; আর আল্লাহ তাআলা সালিহ (আ.) ও তাঁর সাথিদের নিরাপদ রেখে ধ্বংস করেন জালিমদের। পরবর্তীতে তাবূক অভিযানের পথে রাসূলুল্লাহ (ﷺ) আল-হিজরের পাশ দিয়ে অতিক্রম করার সময় সাহাবীদের নির্দেশ দিয়েছিলেন: “যারা নিজেদের ওপর জুলুম করেছিল তাদের ধ্বংসপ্রাপ্ত জনপদে আল্লাহর ভয়ে ক্রন্দনরত অবস্থা ছাড়া প্রবেশ করো না এবং এই কূপের পানি ব্যবহার করো না—যাতে তোমাদের ওপরও ওই বিপদ না আসে” (ছহীহ বুখারী হা/৩৩৭৮–৩৩৮১)।',
        bodyEn:
          'On the fourth dawn, an earth-shattering cosmic blast (11:67) and violent quake (7:78) struck them lifeless inside their carved fortresses while Salih and the believers were spared. Passing Al-Hijr centuries later during the Tabuk campaign, Prophet Muhammad (SAW) instructed companions never to enter those ruined sites casually without weeping in fear of Allah (Sahih Bukhari 3378–3381).',
      },
    ],
  },

  ibrahim: {
    id: 'ibrahim',
    chapters: [
      {
        headingBn: '০১. ব্যবিলনে বুদ্ধিবৃত্তিক তাওহীদ, মূর্তি ভাঙা ও শীতল অগ্নিকুণ্ড',
        headingEn: '01. Reasoning Against Idols in Babylon & The Cool Furnace',
        bodyBn:
          'আধুনিক ইরাকের ঐতিহাসিক উর/ব্যাবিলন নগরীতে মূর্তিপূজক পুরোহিত পরিবারে হযরত ইবরাহীম (আ.) জন্মগ্রহণ করেন—তাঁর পিতা আযর নিজে মূর্তি তৈরি ও বিক্রি করতেন (সূরা আন‘আম ৬:৭৪)। শৈশব থেকেই স্রষ্টার সন্ধানে তিনি আকাশ, চন্দ্র, সূর্য ও নক্ষত্রের উদয়-অস্ত পর্যবেক্ষণ করে নিজের জাতিকে যুক্তির মাধ্যমে বুঝিয়ে দেন যে, ডুবে যাওয়া বা ক্ষণস্থায়ী কোনো বস্তুই স্রষ্টা হতে পারে না (৬:৭৫–৭৯)। এরপর উৎসবের দিনে মন্দিরে ঢুকে বড় মূর্তিটি ছাড়া সমস্ত মূর্তি ভেঙে কুড়ালটি বড় মূর্তির গলায় ঝুলিয়ে রাখেন; যাতে জাতি উপলব্ধি করে যে নিজেদেরই রক্ষা করতে না পারা পাথর মানুষকে কী করে রক্ষা করবে (সূরা আম্বিয়া ২১:৫৮–৬৫)! ক্রুদ্ধ নমরূদ ও পুরোহিতরা বিরাট অগ্নিকুণ্ড তৈরি করে মিনজানীক (গুলাল যন্ত্র) দিয়ে তাঁকে আগুনে নিক্ষেপ করলে আল্লাহ নির্দেশ দেন: “হে আগুন! ইবরাহীমের জন্য শীতল ও শান্তিময় হয়ে যাও” (২১:৬৯)। আগুন কেবল তাঁর হাতের রশি পুড়িয়ে দিয়েছিল; শরীরের একটি লোমও স্পর্শ করেনি (ছহীহ বুখারী হা/৪৫৬৩)।',
        bodyEn:
          'Born in idol-crafting Babylon to Azar (6:74), young Ibrahim (AS) dismantled star, moon, and sun worship through luminous logic (6:75–79). On a festival day he shattered the temple idols save the largest—leaving the axe in its grip to force reflection (21:58–65). Cast by King Nimrod into a raging pyre while declaring “Allah is sufficient for us” (Bukhari 4563), the flames became cool and peaceful by Allah’s command (21:69).',
      },
      {
        headingBn: '০২. শাম-মিসর হিজরত, বিবি সারা-হাজেরা ও মক্কার জনশূন্য প্রান্তর',
        headingEn: '02. Hijrah Across Levant & Egypt and Founding Makkah',
        bodyBn:
          'স্বদেশ ত্যাগ করে ইবরাহীম (আ.) সহধর্মিণী সারা (আ.) ও ভাতিজা লূত (আ.)-কে নিয়ে শামে ও পরবর্তীতে মিসরে হিজরত করেন। মিসরের জালিম শাসকের কুদৃষ্টি থেকে বিবি সারা (আ.)-এর ইজ্জত রক্ষার্থে আল্লাহ সরাসরি মু‘জিযা প্রদর্শন করলে সেই রাজা সম্মান জানিয়ে সারা (আ.)-এর সেবার জন্য সম্ভ্রান্ত কন্যা হাজেরা (আ.)-কে উপহার দেন (ছহীহ বুখারী হা/৩৩৫৮)। ৮৬ বছর বয়সে বিবি হাজেরা (আ.)-এর গর্ভে প্রিয় পুত্র ইসমাঈল (আ.) জন্ম নেন। আল্লাহর নির্দেশে তিনি মা হাজেরা ও দুগ্ধপোষ্য শিশু ইসমাঈলকে পানাহারহীন মক্কার পাহাড়ঘেরা উপত্যকায় রেখে চলে যান এবং পিছন ফিরে ঐতিহাসিক দোয়া করেন (সূরা ইবরাহীম ১৪:৩৭)। বিবি হাজেরা সাফা ও মারওয়া পাহাড়ে সাতবার দৌড়ালে জিবরাঈল (আ.)-এর ডানার আঘাতে ‘যমযম’ কূপ প্রবাহিত হয় এবং জুরহুম গোত্রের বসবাসের মাধ্যমে মক্কা নগরীর গোড়াপত্তন হয়।',
        bodyEn:
          'Migrating through Syria and Egypt—where Allah miraculously protected Lady Sarah (AS), leading the ruler to gift Lady Hajar (AS) (Bukhari 3358)—Ibrahim was blessed with Ismail (AS) at age 86. Following divine command, he settled Hajar and infant Ismail in barren Makkah, praying at the hills (14:37). Hajar’s tireless sprint between Safa and Marwah brought forth Zamzam spring, birthing the Sacred City.',
      },
      {
        headingBn: '০৩. মহান কুরবানীর পরীক্ষা, ইসহাকের সুসংবাদ ও বায়তুল্লাহ নির্মাণ',
        headingEn: '03. The Supreme Sacrifice, Glad Tidings of Ishaq & Building the Kaaba',
        bodyBn:
          'ইসমাঈল (আ.) যখন পিতার সাথে দৌড়ঝাঁপ করার বয়সে উপনীত হন, তখন ইবরাহীম (আ.) পরপর স্বপ্নে দেখেন যে তিনি নিজ হাতে প্রিয় পুত্রকে জবাই করছেন। পিতা জিজ্ঞাসা করলে আদর্শ পুত্র সাথে সাথে বলেন: “হে আব্বাজান! আপনাকে যে আদেশ করা হয়েছে তা পালন করুন; ইনশাআল্লাহ আমাকে ধৈর্যশীল পাবেন” (সূরা ছোয়াফফাত ৩৭:১০২)। জামরার পথে শয়তানের প্ররোচনায় কঙ্কর নিক্ষেপ করে তাঁরা মিনা প্রান্তরে পৌঁছে কুরবানীর পূর্ণ প্রস্তুতি নিতেই আল্লাহ আসমান থেকে জিবরাঈল (আ.)-এর মাধ্যমে জান্নাতি দুম্বা পাঠিয়ে দেন—যা কিয়ামত পর্যন্ত ঈদুল আযহা ও হজের অমর সুন্নাহ। এরই পুরস্কারস্বরূপ ফেরেশতারা বৃদ্ধা সারা (আ.)-এর গর্ভে নবী ইসহাক (আ.) ও তাঁর পুত্র ইয়াকূব (আ.)-এর জন্মের সুসংবাদ দেন (১১:৭১)। অতঃপর পিতা-পুত্র মিলে মকামে ইবরাহীমে দাঁড়িয়ে পবিত্র কাবাঘর পুনর্নির্মাণ করেন ও চারদিকে ‘রাব্বানা তাক্বাব্বাল মিন্না’ দোয়া করেন (সূরা বাকারা ২:১২৭–১২৯)।',
        bodyEn:
          'When Ismail came of age, Ibrahim saw in dreams he must sacrifice his son; Ismail replied fearlessly, “Father, do as you are commanded” (37:102). Passing Satan’s temptations at Mina, Allah ransomed Ismail with a great ram—instituting Eid al-Adha forever—and rewarded Ibrahim with glad tidings of Ishaq and Ya‘qub (11:71). Together, father and son raised the Kaaba walls while praying for acceptance and a final Messenger (2:127–129).',
      },
      {
        headingBn: '০৪. ‘খলীলুল্লাহ’ মর্যাদা, উম্মাহর একক আদর্শ ও বিদায়-উত্তরাধিকার',
        headingEn: '04. Rank of Khalilullah & Universal Patriarch of Faith',
        bodyBn:
          'জীবনের প্রতিটি পরীক্ষায় শতভাগ উত্তীর্ণ হওয়ায় আল্লাহ হযরত ইবরাহীম (আ.)-কে “ইন্নী জা‘ইলুকা লিন-নাসি ইমামা” (বিশ্বমানবতার নেতা—বাকারা ২:১২৪) এবং “ওয়াত্তাখাযাল্লাহু ইবরাহীমা খালীলা” (আল্লাহর পরম বন্ধু—নিসা ৪:১২৫) হিসেবে ঘোষণা করেন। রাসূলুল্লাহ (ﷺ) মি‘রাজের রাতে সপ্তম আসমানে বায়তুল মা‘মুরে পিঠ ঠেকিয়ে উপবিষ্ট অবস্থায় হযরত ইবরাহীম (আ.)-কে দেখেছিলেন (ছহীহ বুখারী হা/৩৪৯) এবং তিনি উম্মতে মুহাম্মাদীর প্রতি সালাম পাঠিয়েছিলেন যে জান্নাতের মাটি পবিত্র ও সুজলা, আর ‘সুবহানাল্লাহ, আলহামদুলিল্লাহ, লা ইলাহা ইল্লাল্লাহু, আল্লাহু আকবার’ হলো জান্নাতের চারাগাছ (তিরমিযী হা/৩৪৬২)। হেবরনে (মসজিদে ইবরাহীমী) তাঁকে দাফন করা হয়।',
        bodyEn:
          'Having passed every divine trial, Ibrahim (AS) was crowned Imam of Humanity (2:124) and Khalilullah, Friend of Allah (4:125). In the Seventh Heaven during Mi‘raj, Prophet Muhammad (SAW) saw him reclining against Bayt al-Ma‘mur (Bukhari 349), sending salam to this Ummah and teaching that SubhanAllah, Alhamdulillah, La ilaha illaAllah, Allahu Akbar plant trees in Paradise (Tirmidhi 3462).',
      },
    ],
  },

  lut: {
    id: 'lut',
    chapters: [
      {
        headingBn: '০১. খলীলুল্লাহর ছায়াসঙ্গী ও সাদূম-আমূরাহ উপত্যকায় নবুওয়ত লাভ',
        headingEn: '01. Companion of Ibrahim (AS) & Mission to Sodom',
        bodyBn:
          'হযরত লূত (আ.) ছিলেন হযরত ইবরাহীম (আ.)-এর সহোদর ভাই হারানের পুত্র—তাঁর জন্ম ইরাকে এবং নবুওয়তের প্রথম দিনই তিনি চাচার দাওয়াতে পূর্ণ ঈমান আনেন (সূরা আনকাবূত ২৯:২৬)। ব্যবিলন থেকে হিজরত করে শামে আসার পর আল্লাহ তাঁকে জর্ডান ও মৃত সাগরের (Dead Sea) তীরবর্তী সমৃদ্ধ ‘সাদূম’, ‘আমূরাহ’ সহ পাঁচটি শহরের জনপদে নবী হিসেবে প্রেরণ করেন। ভৌগোলিকভাবে অঞ্চলটি ছিল অত্যন্ত উর্বর ও বাণিজ্যপথের সংযোগস্থল; কিন্তু সম্পদের প্রাচুর্যের সাথে সাথে এখানকার মানুষ চরম নৈতিক অধঃপতনে নিমজ্জিত হয়েছিল।',
        bodyEn:
          'Nephew of Prophet Ibrahim (AS) and among his very first believers in Iraq (29:26), Prophet Lut (AS) accompanied him to the Levant before Allah appointed him prophet over Sodom, Gomorrah, and neighboring Dead Sea cities—fertile crossroads sunk in moral decay.',
      },
      {
        headingBn: '০২. মানব ইতিহাসের জঘন্যতম বিকৃতি ও অবিচল সংস্কার সংগ্রাম',
        headingEn: '02. Confronting Unprecedented Moral Corruption & Highway Robbery',
        bodyBn:
          'সাদূমবাসী মানব ইতিহাসে সর্বপ্রথম এমন এক অশ্লীল সমকামী পাপাচার (‘ফাহিশাহ’) আবিষ্কার ও প্রকাশ্য প্রথায় পরিণত করেছিল, যা পূর্বে পৃথিবীর কোনো মানুষ কখনো করেনি (সূরা আ‘রাফ ৭:৮০; শু‘আরা ২৬:১৬৫–১৬৬)। পাশাপাশি তারা পথিকদের ওপর ডাকাতি, প্রকাশ্য বৈঠকে অশ্লীলতা ও সৎ অতিথিদের ওপর লাঞ্ছনা চালাত (২৯:২৯)। কোনো রক্তের সম্পর্ক ছাড়াই প্রবাসী নবী হিসেবে লূত (আ.) বছরের পর বছর ধরে তাদের বিবেক জাগানোর চেষ্টা করেন। উদ্ধত পাপীরা উত্তরে তাঁকে ঠাট্টা করে বলত: “এই পবিত্র-শুদ্ধ লোকদের আমাদের জনপদ থেকে বের করে দাও!” (৭:৮২) এবং বলত: “সত্যবাদী হলে আল্লাহর আজাব নিয়ে এসো” (২৯:২৯)।',
        bodyEn:
          'The people of Sodom pioneered open same-sex immorality unprecedented in human history (7:80; 26:165–166), alongside highway banditry and public indecency (29:29). Living among them as an outsider, Lut (AS) pleaded tirelessly until they threatened expulsion simply because he and his household stayed pure (7:82).',
      },
      {
        headingBn: '০৩. তরুণ অতিথির রূপে ফেরেশতাদের আগমন ও শেষ রজনীর উদ্ধার অভিযান',
        headingEn: '03. Angels in Disguise & The Final Night Rescue',
        bodyBn:
          'প্রথমে ইবরাহীম (আ.)-এর গৃহে ইসহাকের সুসংবাদ দেওয়ার পর হযরত জিবরাঈল, মীকাঈল ও ইসরাফীল (আ.) সুদর্শন তরুণ অতিথিদের বেশে সাদূমে লূত (আ.)-এর গৃহে আসেন (সূরা হূদ ১১:৭৭)। লূত (আ.) নিজের জাতির কুকীর্তির ভয়ে অতিথিদের গোপনে ঘরে রাখেন; কিন্তু তাঁরই অবিশ্বাসী স্ত্রী ওয়াহিলা/ওয়ালিহা গোপনে শহরে খবর ফাঁস করে দেয় (৬৬:১০)। মুহূর্তেই পাপাচারীরা দরজা ভেঙে ঢোকার উপক্রম করলে লূত (আ.) অসহায় হয়ে বলেন: “হায়, আমার যদি তোমাদের প্রতিরোধের শক্তি থাকত!” (১১:৮০)। তখন ফেরেশতারা পরিচয় প্রকাশ করে বলেন: “ভয় পাবেন না, আমরা আপনার রবের প্রেরিত ফেরেশতা; এরা আপনার কাছে পৌঁছাতে পারবে না!” জিবরাঈল (আ.)-এর ডানার ঝাপটায় দুষ্কৃতকারীরা তাৎক্ষণিক অন্ধ হয়ে যায় এবং লূত (আ.)-কে তাঁর মুমিন কন্যাদের নিয়ে শেষ রাতে পিছন ফিরে না তাকিয়ে শহর ছাড়ার নির্দেশ দেওয়া হয় (১১:৮১)।',
        bodyEn:
          'Angels arrived disguised as handsome travelers to protect Lut’s mission, yet his faithless wife betrayed their presence (66:10). When a violent mob surrounded the house, the angels revealed their identity, blinded the attackers, and commanded Lut to evacuate with his believing family before dawn without looking back (11:81).',
      },
      {
        headingBn: '০৪. উল্টে যাওয়া নগরী ও মৃত সাগরের চিরন্তন নিদর্শন',
        headingEn: '04. Upheaval of the Cities & The Dead Sea Warning',
        bodyBn:
          'সূর্যোদয়ের ঠিক পূর্বমুহূর্তে সাদূমবাসীর ওপর প্রলয়ংকরী ‘সাইহা’ (বিকট গর্জন) নেমে আসে। জিবরাঈল (আ.) নিজের ডানার এক প্রান্ত দিয়ে সম্পূর্ণ পাঁচটি শহরের ভূখণ্ডকে মাটিসহ আকাশের দিকে তুলে উল্টে জমিনে আছড়ে ফেলেন এবং ওপর থেকে প্রতিটি পাপীর নামে চিহ্নিত উত্তপ্ত পোড়ামাটির প্রস্তরবৃষ্টি (‘হিজারাতাম মিন সিজ্জীল’ — ১১:৮২–৮৩) বর্ষণ করা হয়। লূত (আ.)-এর অবিশ্বাসী স্ত্রী পিছন ফিরে তাকালে তার ওপরও প্রস্তর পড়ে এবং সে ধ্বংস হয়ে যায়। আজও জর্ডান উপত্যকায় লবণাক্ত ও প্রাণহীন ‘মৃত সাগর’ (Dead Sea) সমগ্র মানবজাতির জন্য নৈতিক অবক্ষয়ের ভয়াবহ পরিণামের জীবন্ত দলিল হিসেবে বিদ্যমান।',
        bodyEn:
          'At sunrise, a thunderous blast shook the plain; Angel Jibril lifted the entire settlement and overturned it upside down while raining inscribed stones of baked clay (11:82–83). Lut’s wife looked back and perished. Today the lifeless, hyper-saline Dead Sea remains a stark monument to the consequence of moral rebellion.',
      },
    ],
  },

  ismail: {
    id: 'ismail',
    chapters: [
      {
        headingBn: '০১. নিঃসঙ্গ মক্কায় জন্ম, যমযম ও জুরহুম গোত্রের সাথে শৈশব',
        headingEn: '01. Infancy in Barren Makkah, Zamzam & Tribe of Jurhum',
        bodyBn:
          'খলীলুল্লাহ হযরত ইবরাহীম (আ.)-এর বৃদ্ধ বয়সের দীর্ঘ প্রতীক্ষা ও দোয়ার (“রাব্বি হাব লী মিনাস সালিহীন” — ৩৭:১০০) ফসল হলেন জ্যেষ্ঠ পুত্র হযরত ইসমাঈল (আ.)। দুগ্ধপোষ্য শিশু অবস্থায় মাতা হাজেরা (আ.)-কে সাথে নিয়ে তিনি যখন পানিশূন্য মরুপ্রান্তরে ছিলেন, তখন ‘মাকামে যমযম’ উন্মোচিত হয়। পানির সন্ধান পেয়ে দক্ষিণ আরবের প্রাচীন ‘জুরহুম’ গোত্র মাতা হাজেরার অনুমতিক্রমে সেখানে বসতি স্থাপন করে। ইসমাঈল (আ.) এই সম্ভ্রান্ত আরব গোত্রের মাঝে বেড়ে উঠে অত্যন্ত বিশুদ্ধ ‘আরবী মুস্তা‘রিবা’ ভাষা, অশ্বারোহণ ও তীরন্দাজিতে পারদর্শী হয়ে ওঠেন এবং জুরহুম গোত্রের মুদাদ ইবনে আমরের কন্যাকে বিবাহ করেন (ছহীহ বুখারী হা/৩৩৬৪–৩৩৬৫)।',
        bodyEn:
          'Born after Ibrahim’s lifelong prayer for a righteous son (37:100), infant Ismail (AS) grew up beside the miraculous Zamzam well in Makkah. Welcoming the southern Arab tribe of Jurhum with Lady Hajar’s permission, he mastered eloquent Arabic, horsemanship, and archery, eventually marrying into their noble household (Sahih Bukhari 3364–3365).',
      },
      {
        headingBn: '০২. কুরবানীর অনন্য আনুগত্য ও পিতার সাথে কাবাঘর পুনর্নির্মাণ',
        headingEn: '02. Exemplary Submission at Mina & Raising the Kaaba',
        bodyBn:
          'আল্লাহর পথে আত্মসমর্পণের ইতিহাসে কৈশোরের ইসমাঈল (আ.)-এর জবাব ছিল অদ্বিতীয়—পিতার স্বপ্নে নিজের জবাই হওয়ার সংবাদ শুনে বিন্দুমাত্র ভীত না হয়ে দৃঢ়কণ্ঠে বলেছিলেন: “হে আমার পিতা, আপনাকে যা আদেশ করা হয়েছে তা-ই করুন; ইনশাআল্লাহ আমাকে ধৈর্যশীলদের মাঝে পাবেন” (সূরা ছোয়াফফাত ৩৭:১০২)। বহু বছর পর জুরহুমের সাথে পারিবারিক জীবন চলাকালে ইবরাহীম (আ.) মক্কায় এসে পুত্রের দাম্পত্য পরীক্ষা করেন—প্রথমে অকৃতজ্ঞ স্ত্রীকে বিদায় ও পরবর্তীতে কৃতজ্ঞ, ধৈর্যশীল স্ত্রী (‘উম্মু কিরাফ / আম্মারা’)-কে বরণের উপদেশ দিয়ে যান (ছহীহ বুখারী হা/৩৩৬৪)। অতঃপর পিতা পাথর লাগাতেন আর পুত্র ইসমাঈল (আ.) পাথর এগিয়ে দিতেন—এভাবেই উভয়ে বিশ্বের আদি গৃহ পবিত্র কাবার ভিত্তি সুউচ্চ করেন।',
        bodyEn:
          'Ismail’s adolescent surrender at Mina (“Do as you are commanded” — 37:102) set the gold standard of obedience. Years later, Ibrahim tested Ismail’s households, guiding him to stay with a grateful, God-fearing wife before father and son labored shoulder to shoulder to raise the sacred Kaaba foundations (Bukhari 3364).',
      },
      {
        headingBn: '০৩. জুরহুম-আমালিকাদের মাঝে নবুওয়ত ও “সাদিক্বুল ওয়াদ” উপাধি',
        headingEn: '03. Prophetic Mission in Arabia & Title “True to His Promise”',
        bodyBn:
          'কাবাঘর নির্মাণের পর আল্লাহ তাআলা ইসমাঈল (আ.)-কে নবুওয়ত দান করে মক্কা ও ইয়েমেন-সংলগ্ন জুরহুম, আমালিকা ও ইয়েমেনী আরব গোত্রগুলোর প্রতি রাসূলরূপে প্রেরণ করেন। তিনি ছিলেন ‘নবী ও রাসূল’ এবং পবিত্র কুরআনে (১৯:৫৪–৫৫) তাঁর দুইটি বিরল গুণের বিশেষ প্রশংসা করা হয়েছে: প্রথমত, তিনি ছিলেন “সাদিক্বুল ওয়াদ” (অঙ্গীকার পালনে চরম সত্যনিষ্ঠ—কখনো সামান্যতম ওয়াদা ভঙ্গ করেননি); দ্বিতীয়ত, তিনি নিজ পরিবারবর্গ ও জাতিকে সর্বদা সালাত ও জাকাত আদায়ের কঠোর নির্দেশ দিতেন। তাঁরই কারণে মক্কার হেরেম ও কাবার সম্মান যুগ যুগ ধরে আরবের সর্বস্তরে প্রতিষ্ঠিত ছিল।',
        bodyEn:
          'Appointed prophet and messenger to Makkah, Jurhum, and Yemeni tribes, Ismail (AS) earned twin Quranic praises (19:54–55): being steadfastly “True to His Promise” (Sadiq al-Wa‘d) and consistently commanding his household to establish Salah and Zakah—anchoring Kaaba reverence across Arabia.',
      },
      {
        headingBn: '০৪. সাইয়্যিদুল মুরসালীন মুহাম্মদ (ﷺ)-এর মহিমান্বিত পিতৃধারা',
        headingEn: '04. Direct Forefather of Prophet Muhammad (SAW)',
        bodyBn:
          'হযরত ইসমাঈল (আ.)-এর ১২ জন প্রসিদ্ধ পুত্র (যার মধ্যে নাবিত ও কাইদার সর্বশ্রেষ্ঠ) সারা আরব উপদ্বীপে ছড়িয়ে পড়ে উত্তর আরবের ‘আদনানী’ ও পরবর্তীতে ‘কুরাইশ’ বংশের জন্ম দেয়। কাইদার ইবনে ইসমাঈল (আ.)-এর সোজাসুজি ধারা থেকেই আদনান, ফাহর (কুরাইশ), কুসাই, আব্দুল মুত্তালিব ও হযরত আব্দুল্লাহ হয়ে সর্বশেষ ও সর্বশ্রেষ্ঠ নবী হযরত মুহাম্মদ মুস্তাফা (ﷺ) আগমন করেন (ছহীহ মুসলিম হা/২২৭৬)। ১৩৭ বছর বয়সে ইন্তেকালের পর মক্কার পবিত্র কাবা শরীফের উত্তর-পশ্চিম প্রান্তে মাতা হাজেরা (আ.)-এর পার্শ্বে ‘হিজরে ইসমাঈল’ বা হাতীমের নিকটে তাঁকে দাফন করা হয় বলে ঐতিহাসিক প্রসিদ্ধি রয়েছে।',
        bodyEn:
          'Through Ismail’s twelve sons—chiefly Nabit and Qaydar—descended the Adnani Arabs and the Quraysh, culminating directly in the Seal of Prophets, Muhammad (SAW) (Sahih Muslim 2276). Passing away around age 137, classical traditions note his burial beside his mother Hajar near Hijr Ismail by the Sacred Kaaba.',
      },
    ],
  },

  ishaq: {
    id: 'ishaq',
    chapters: [
      {
        headingBn: '০১. ৯০ বছর বয়সে বিবি সারা (আ.)-এর হাসি ও ফেরেশতাদের সুসংবাদ',
        headingEn: '01. Glad Tidings to Ninety-Year-Old Sarah (AS)',
        bodyBn:
          'হযরত ইবরাহীম (আ.) শামের হেবরন (আল-খালীল) এলাকায় মেহমানদারির জন্য প্রসিদ্ধ ছিলেন। একদিন সাদূম ধ্বংসের উদ্দেশ্যে আগত ফেরেশতাগণ মানুষের রূপে তাঁর মেহমান হলে ইবরাহীম (আ.) ভুনা বাছুর পেশ করেন, কিন্তু তারা হাত না বাড়ানোয় তিনি চিন্তিত হন (সূরা হূদ ১১:৬৯–৭০)। তখন ফেরেশতারা নিজেদের পরিচয় দিয়ে সুসংবাদ দেন যে, প্রায় ১০০ বছর বয়সী ইবরাহীম ও ৯০ বছর বয়সী চিরবন্ধ্যা বিবি সারা (আ.)-এর ঘরেই এক ‘জ্ঞানী ও সহনশীল পুত্র’ হযরত ইসহাক (আ.) জন্ম নেবেন এবং তাঁর ঔরসে হযরত ইয়াকূব (আ.)-ও জন্মগ্রহণ করবেন (সূরা হূদ ১১:৭১; যারিয়াত ৫১:২৮)। বিস্ময়ে ও আনন্দে সারা (আ.) নিজের মুখে হাত রেখে বলেছিলেন: “হায়, আমি তো বৃদ্ধা আর আমার স্বামীও বয়োবৃদ্ধ—এ যে বড়ই বিস্ময়কর ঘটনা!” (১১:৭২)। ফেরেশতারা আশ্বস্ত করেন: “আল্লাহর কুদরতে কি বিস্মিত হচ্ছ? হে নবী-পরিবার, তোমাদের ওপর আল্লাহর রহমত ও বরকত!”',
        bodyEn:
          'Hosting angels disguised as travelers in Hebron, Ibrahim (AS) and his ninety-year-old barren wife Sarah (AS) received miraculous glad tidings of a wise son Ishaq and grandson Ya‘qub (11:71; 51:28). Astonished in joy, Sarah exclaimed at the wonder—prompting the angels to remind her of Allah’s boundless mercy and blessings upon the Prophetic house (11:72–73).',
      },
      {
        headingBn: '০২. বনী ইসরাঈলের নবুওয়তি শিকড় ও ফিলিস্তিনে দাওয়াত',
        headingEn: '02. Root of Bani Isra’il & Mission in Palestine',
        bodyBn:
          'বড় ভাই ইসমাঈল (আ.)-এর চেয়ে প্রায় ১৪ বছর পর জন্মগ্রহণকারী হযরত ইসহাক (আ.) পিতার জীবদ্দশায় শাম ও ফিলিস্তিনের কেন‘আন অঞ্চলে বড় হন এবং পিতার আদর্শের পূর্ণ অনুসরণ করেন। আল্লাহ তাআলা তাঁকে নবুওয়ত, গভীর ধর্মীয় প্রজ্ঞা ও হৃদয়ের আলোক (“উলিল আইদী ওয়াল আবসার” — ৩৮:৪৫) দান করে কেন‘আন ও পার্শ্ববর্তী জনপদগুলোতে তাওহীদের দাওয়াত প্রসারের দায়িত্ব অর্পণ করেন। ইবরাহীম (আ.) নিজ ভ্রাতুষ্পুত্রের বংশ (ইরাক/হারানের নেককার কন্যা রিবকা বা রাফকা বিনতে বাতূয়ীল)-এর সাথে তাঁর বিবাহের ব্যবস্থা করে দিয়েছিলেন যাতে শিরকমুক্ত পবিত্র পরিবার অব্যাহত থাকে।',
        bodyEn:
          'Born fourteen years after Ismail (AS), Ishaq (AS) matured in Canaan alongside Ibrahim (AS) and was blessed with prophethood, deep spiritual insight (38:45), and steadfast devotion. Marriage to righteous Rifqah (Rebecca) preserved a household grounded in pure monotheism across Palestine.',
      },
      {
        headingBn: '০৩. যমজ পুত্র ঈছ ও ইয়াকূব (আ.)-এর মাধ্যমে নবুওয়তের বিস্তার',
        headingEn: '03. Twin Sons ‘Esau & Ya‘qub (AS) Expanding Prophetic Lineage',
        bodyBn:
          'বহু বছর সন্তানহীন থাকার পর ইসহাক (আ.)-এর কাতর দোয়ায় স্ত্রী রিবকা (আ.)-এর গর্ভে একত্রে যমজ দুই পুত্র জন্মগ্রহণ করেন: বড় পুত্র ‘ঈছ’ (ঈসাউ—যাঁর বংশধর পরবর্তীতে রূম ও আদূমবাসী ও প্রসিদ্ধ নবী আইয়ুব আ.) এবং কনিষ্ঠ পুত্র হযরত ‘ইয়াকূব’ (আ.), যাঁর উপাধি ‘ইসরাঈল’। পবিত্র কুরআন (৬:৮৪; ২৯:২৭) স্পষ্ট ঘোষণা করেছে যে, ইসহাক ও ইয়াকূব উভয়কেই আল্লাহ নবুওয়তের বরকতমণ্ডিত ওয়াহী দান করেছিলেন—ফলে ইসহাক (আ.) পৃথিবীর অন্যতম সর্বাধিক নবীর পূর্বপুরুষ (ইউসুফ, মূসা, হারূন, দাঊদ, সুলাইমান, ইলইয়াস, ইয়াসা, যাকারিয়্যা, ইয়াহইয়া ও ঈসা আ.) হওয়ার অনন্য সৌভাগ্য লাভ করেন।',
        bodyEn:
          'After years of patient supplication, Rifqah bore twin sons: ‘Esau (ancestor of the Edomites and, according to many historians, Prophet Ayyub AS) and Ya‘qub (Isra’il) (AS). Through Ishaq (AS), Allah blessed the earth with an extraordinary chain of prophets including Yusuf, Musa, Harun, Dawud, Sulayman, Zakariyya, Yahya, and ‘Isa (AS) (29:27).',
      },
      {
        headingBn: '০৪. নবী-দৌহিত্রের মর্যাদা ও ‘মসজিদে ইবরাহীমী’-তে চিরনিদ্রা',
        headingEn: '04. Resting in Hebron & Honors in Hadith',
        bodyBn:
          'হাদীস শরীফে রাসূলুল্লাহ (ﷺ) বংশগত আভিজাত্য ও আল্লাহর নিকট সম্মানের প্রসঙ্গে হযরত ইউসুফ (আ.)-কে বিশেষভাবে স্মরণ করে বলেছেন: “সম্মানিত পিতা ইয়াকূবের পুত্র, যিনি সম্মানিত পিতা ইসহাকের পুত্র, যিনি সম্মানিত পিতা ইবরাহীমের (আ.) পুত্র” (ছহীহ বুখারী হা/৩৩৮২, ৩৩৯০)। পবিত্র কুরআন হযরত ইসহাক (আ.)-কে আখিরাতের অটল স্মরণকারী (‘যিকরাদ দার’ — ৩৮:৪৬) হিসেবে সম্মানিত করেছে। প্রায় ১৮০ বছর বয়সে ইন্তেকাল করার পর তাঁর দুই পুত্র ঈছ ও ইয়াকূব (আ.) মিলে হেবরনের ‘মাগারায়ে মাকফীলা’ (বর্তমান মসজিদে ইবরাহীমী)-তে পিতা ইবরাহীম (আ.) ও মাতা সারা (আ.)-এর সন্নিকটে তাঁকে দাফন করেন।',
        bodyEn:
          'Honored in Sahih Bukhari (3382, 3390) within the “noble chain of four prophets” and praised in the Quran for pure remembrance of the Hereafter (38:46), Ishaq (AS) passed away around age 180 and was buried by his twin sons beside Ibrahim and Sarah in Hebron’s sacred sanctuary.',
      },
    ],
  },

  yaqub: {
    id: 'yaqub',
    chapters: [
      {
        headingBn: '০১. ‘ইসরাঈল’ উপাধি, মামার বাড়িতে প্রবাস ও চার বিবাহ',
        headingEn: '01. Title “Isra’il”, Exile in Haran & Four Marriages',
        bodyBn:
          'হযরত ইসহাক (আ.)-এর কনিষ্ঠ পুত্র হযরত ইয়াকূব (আ.)-এর অপর মর্যাদাপূর্ণ উপাধি ছিল ‘ইসরাঈল’ (হিব্রু ভাষায় ‘ইসরা’ অর্থ বান্দা বা মুসাফির এবং ‘ঈল’ অর্থ আল্লাহ; অর্থাৎ আল্লাহর প্রিয় বান্দা—নবীদের কাহিনী-১)। যৌবনে ভাই ঈছের সাথে সামান্য মনোমালিন্য এড়াতে পিতার পরামর্শে তিনি ফাদ্দান-আরাম (হারান) অঞ্চলে মামা লাবানের বাড়িতে হিজরত করেন। সেখানে দীর্ঘ ১৪ থেকে ২০ বছর অক্লান্ত পরিশ্রম ও মেষপালনের বিনিময়ে মামাতো দুই বোন লাইয়া (আ.) ও রাহীল (আ.)-কে (তৎকালীন শরীয়তে দুই বোন একত্রে বিবাহ বৈধ ছিল, যা মূসা আ.-এর তাওরাতে নিষিদ্ধ হয়) এবং তাঁদের পরিচারিকা জুলফা ও বালহাকে বিবাহ করেন—যাঁদের মাধ্যমে ‘বনী ইসরাঈলের ১২ গোত্রের’ (আসবাত) ১২ জন প্রসিদ্ধ পুত্র জন্ম লাভ করেন।',
        bodyEn:
          'Son of Ishaq (AS), Ya‘qub (AS) bore the noble title Isra’il (“Servant of Allah”). Traveling to Haran to preserve brotherhood, he labored faithfully for years and married sisters Layya and Rahil (permitted prior to Torah law) alongside Zilpah and Bilhah—becoming father to the twelve founders of Bani Isra’il’s twelve tribes.',
      },
      {
        headingBn: '০২. প্রিয়পুত্র ইউসুফ ও বিনইয়ামীনের বিরহ এবং ৪০ বছরের শোক',
        headingEn: '02. Forty Years of Separation, Weeping & Pure Sabr',
        bodyBn:
          'রাহীল (আ.)-এর ইন্তেকালের পর তাঁর দুই শিশু সন্তান ইউসুফ ও বিনইয়ামীনের প্রতি পিতার গভীর মমতা দেখে অপর ১০ ভাইয়ের মনে তীব্র হিংসা জন্মে (সূরা ইউসুফ ১২:৮)। তারা চক্রান্ত করে ইউসুফকে কূপে নিক্ষেপ করে রক্তমাখা জামা নিয়ে এসে বলে যে বাঘে খেয়েছে (১২:১৮)। প্রিয়পুত্রের এই বিচ্ছেদ-শোকে দীর্ঘ প্রায় ৪০ বছর কেঁদে কেঁদে ইয়াকূব (আ.)-এর উভয় চোখ সাদা হয়ে দৃষ্টিশক্তি হারিয়ে যায় (১২:৮৪)। কিন্তু পিতা কখনো আল্লাহর রহমত থেকে নিরাশ হননি কিংবা সন্তানদের অভিশাপ দেননি; বরং প্রতি মুহূর্তে বলেছিলেন: “ছাবরুন জামীল—উত্তম ধৈর্যই আমার অবলম্বন; আমি আমার দুঃখ-বেদনা কেবল আল্লাহর কাছেই নিবেদন করছি” (১২:১৮, ৮৩, ৮৬)।',
        bodyEn:
          'Jealous over his tender care for maternal brothers Yusuf and Binyamin (12:8), the elder ten sons threw Yusuf into a well and presented a bloodstained shirt. Grieving for decades until blindness veiled his eyes (12:84), Ya‘qub never lost hope or cursed Allah, declaring: “Patience is most fitting; I complain of my sorrow and grief only to Allah” (12:18, 86).',
      },
      {
        headingBn: '০৩. ইউসুফের জামায় দৃষ্টিশক্তি ফেরা ও মিসরে সপরিবারে মিলন',
        headingEn: '03. Sight Restored by Yusuf’s Shirt & Reunion in Egypt',
        bodyBn:
          'ইউসুফ (আ.) যখন মিসরের অর্থ ও খাদ্যমন্ত্রীর আসনে অধিষ্ঠিত হয়ে ভাইদের কাছে বিনইয়ামীনকে আটকে রাখেন এবং প্রবীণ পিতার দৃঢ় বিশ্বাসকে নির্দেশ করে বলেন: “তোমরা গিয়ে ইউসুফ ও তার ভাইয়ের সন্ধান করো, আল্লাহর রহমত থেকে নিরাশ হয়ো না” (১২:৮৭)—তখনই অবশেষে সত্য প্রকাশিত হয়। মিসর থেকে ইউসুফের পাঠানো জামাটি কাফেলা রওনা হওয়ার সাথে সাথেই দূর কেন‘আন থেকে পিতা ইউসুফের ঘ্রাণ অনুভব করেন (১২:৯৪) এবং জামাটি মুখের ওপর রাখতেই আল্লাহর মু‘জিযায় চোখের দৃষ্টিশক্তি সম্পূর্ণ ফিরে আসে (১২:৯৬)! অতঃপর সপরিবারে প্রায় ৭০ জন সদস্য নিয়ে তিনি মিসরে হিজরত করলে ইউসুফ (আ.) পিতা-মাতাকে রাজসিংহাসনে বসান এবং ১১ নক্ষত্র ও চন্দ্র-সূর্য সিজদার স্বপ্ন বাস্তবে সত্য হয় (১২:৯৯–১০০)।',
        bodyEn:
          'When Binyamin was held in Egypt, Ya‘qub urged his sons: “Go seek Yusuf and his brother, and never despair of Allah’s mercy” (12:87). Sensing Yusuf’s scent miles away from the returning caravan, his eyesight returned the moment Yusuf’s shirt touched his face (12:94–96). Migrating to Egypt with seventy relatives, he witnessed Yusuf’s childhood dream fulfilled in royal honor (12:100).',
      },
      {
        headingBn: '০৪. মৃত্যুপূর্বে বংশধরদের প্রতি তাওহীদের ঐতিহাসিক অসিয়ত',
        headingEn: '04. Final Deathbed Covenant of Pure Tawhid',
        bodyBn:
          'মিসরে ১৭ বছর শান্তিতে বসবাস করার পর ১৪৭ বছর বয়সে হযরত ইয়াকূব (আ.)-এর ইন্তেকালের সময় উপস্থিত হয়। মৃত্যুশয্যায় তিনি কোনো জমিজমা বা রাজত্বের বণ্টন নিয়ে চিন্তিত ছিলেন না; বরং নিজ ১২ পুত্রকে পাশে ডেকে ঐতিহাসিক প্রশ্ন করেছিলেন—যা কুরআন মাজীদ (সূরা বাকারা ২:১৩৩) চিরস্মরণীয় করে রেখেছে: “আমার মৃত্যুর পর তোমরা কার ইবাদত করবে?” সমস্বরে ১২ পুত্র জবাব দিয়েছিলেন: “আমরা আপনার ইলাহ এবং আপনার পিতৃপুরুষ ইবরাহীম, ইসমাঈল ও ইসহাকের ইলাহ—এক আল্লাহরই ইবাদত করব এবং আমরা তাঁর প্রতি আত্মসমর্পণকারী মুসলিম।” অতঃপর তাঁর অসিয়ত অনুযায়ী পুত্র ইউসুফ (আ.) মিসর থেকে সসন্মানে তাঁর কফিন নিয়ে ফিলিস্তিনের হেবরনে পিতা ইসহাক (আ.)-এর পাশে দাফন করেন।',
        bodyEn:
          'After seventeen peaceful years in Egypt, dying at 147, Ya‘qub gathered his sons not to divide estates, but to secure their faith—immortalized in 2:133: “Whom will you worship after me?” They pledged allegiance solely to the One God of Ibrahim, Ismail, and Ishaq. Fulfilling his wish, Yusuf carried his father back to Hebron for burial beside Ishaq and Ibrahim (AS).',
      },
    ],
  },

  yusuf: {
    id: 'yusuf',
    chapters: [
      {
        headingBn: '০১. ‘আহসানুল কাসাস’: বিস্ময়কর স্বপ্ন ও ভাইদের কূপ-চক্রান্ত',
        headingEn: '01. “Best of Stories”: Prophetic Dream & The Dark Well',
        bodyBn:
          'পবিত্র কুরআনে পূর্ণ একটি সূরা (‘সূরা ইউসুফ’) জুড়ে একমাত্র হযরত ইউসুফ (আ.)-এর ধারাবাহিক জীবনকাহিনী বর্ণিত হয়েছে এবং আল্লাহ একে ‘আহসানুল কাসাস’ (সর্বশ্রেষ্ঠ কাহিনী — ১২:৩) আখ্যা দিয়েছেন। শৈশবেই তিনি স্বপ্নে দেখেন যে এগারোটি নক্ষত্র, সূর্য ও চন্দ্র তাঁকে সিজদা করছে (১২:৪)। দূরদর্শী পিতা স্বপ্নটি ভাইদের কাছে প্রকাশ করতে বারণ করলেও ১০ সৎ ভাই তাঁর প্রতি পিতার অসীম ভালোবাসা দেখে চরম ঈর্ষায় ভুগতে থাকে। খেলার ছলে জঙ্গল-প্রান্তরে নিয়ে তারা ইউসুফ (আ.)-এর জামা খুলে একটি গভীর অন্ধকার ও নির্জন কূপের ভেতর ফেলে দেয়। সেই ভয়াল অন্ধকারে আল্লাহর ওহী এসে বালক ইউসুফের হৃদয়ে সাহস সঞ্চার করে: “একদিন আসবে যখন তুমি তাদেরকে এ কাজের কথা জানাবে, অথচ তারা তোমাকে চিনবেই না” (১২:১৫)।',
        bodyEn:
          'Honored by Allah as “the Best of Stories” (12:3), Surah Yusuf traces his life in one unbroken arc. As a child he dreamt of eleven stars, the sun, and the moon bowing to him (12:4). Consumed by jealousy, his elder brothers stripped his coat and cast him into a remote well, where Divine revelation consoled him that one day he would remind them unawares (12:15).',
      },
      {
        headingBn: '০২. দাসবাজার, আযীয-পত্নী যুলাইখার ফিতনা ও নীরব জেলজীবন',
        headingEn: '02. Slavery in Egypt, Moral Trial & Dignity in Prison',
        bodyBn:
          'মাদইয়ানগামী এক বণিক কাফেলা পানি তুলতে গিয়ে বালক ইউসুফকে উদ্ধার করে এবং স্বল্প মূল্যে মিসরে বিক্রি করে দেয়—যেখানে মিসরের অর্থমন্ত্রী (‘আযীয-ই-মিসর’ কিৎফীর) তাঁকে সসম্মানে পুত্রবৎ প্রতিপালন করেন। আল্লাহ ইউসুফ (আ.)-কে অর্ধেক বিশ্বসৌন্দর্যের অধিকারী করেছিলেন (ছহীহ মুসলিম হা/১৬২)। যৌবনে আযীযের স্ত্রী (প্রসিদ্ধ নাম যুলাইখা) নির্জন কক্ষে দরজা বন্ধ করে প্রলোভিত করলে ইউসুফ (আ.) আকাশপানে তাকিয়ে বজ্রকণ্ঠে বলেন: “মা‘আযাল্লাহ! আমি আল্লাহর আশ্রয় চাই; আমার মনিব আমাকে সম্মান দিয়েছেন, নিশ্চয় জালিমরা সফল হয় না” (১২:২৩)। দৌড়ে পালাতে গিয়ে পেছন থেকে জামা ছিঁড়ে গেলে নির্দোষ হওয়া সত্ত্বেও সমাজের মুখরক্ষার অজুহাতে তাঁকে বছরের পর বছর কারাগারে বন্দী রাখা হয় (১২:৩৫)। কারাগারেও তিনি দাওয়াত ও স্বপ্নের ব্যাখ্যার মাধ্যমে বন্দীদের মাঝে তাওহীদের আলো ছড়ান।',
        bodyEn:
          'Sold in Egypt into the palace of Al-‘Aziz and gifted half of all human beauty (Muslim 162), young Yusuf resisted seduction in locked chambers by crying “Ma‘adhallah! I seek refuge in Allah” (12:23). Though a torn rear shirt proved his innocence, he chose years of unjust prison over moral compromise (12:33–35), guiding inmates through Tawhid and dream interpretation.',
      },
      {
        headingBn: '০৩. বাদশাহর স্বপ্ন, মহাদুর্ভিক্ষ ব্যবস্থাপনা ও সৎ-দক্ষ মন্ত্রীত্ব',
        headingEn: '03. The King’s Dream, Seven-Year Famine & Statesmanship',
        bodyBn:
          'মিসরের বাদশাহ (‘রাইয়ান ইবনুল ওয়ালীদ’) এক রাতে স্বপ্নে দেখেন যে সাতটি শীর্ণ গাভী সাতটি মোটা গাভীকে খেয়ে ফেলছে এবং সাতটি সবুজ শীষের পাশে সাতটি শুকনো শীষ। দরবারের সমস্ত পণ্ডিত ব্যর্থ হলে মুক্তিপ্রাপ্ত সাকী ইউসুফ (আ.)-এর কথা স্মরণ করে। তিনি কারাগার থেকে তাৎক্ষণিক বের না হয়ে আগে নারীদের ও বাদশাহর সামনে নিজের নির্দোষিতা ও চারিত্রিক পবিত্রতা ঘোষণা করান (১২:৫০–৫৩)। অতঃপর তিনি স্পষ্ট ভবিষ্যদ্বাণী ও ১৫ বছরের অর্থনৈতিক মহাপরিকল্পনা দেন: প্রথম ৭ বছর প্রচুর ফসল হবে যা শীষসহ গুদামজাত করতে হবে, আর পরের ৭ বছর চরম দুর্ভিক্ষে তা রেশনিং করে মিসর ও পার্শ্ববর্তী শাম-কেন‘আনকে বাঁচানো হবে (১২:৪৭–৪৯)। বাদশাহ মুগ্ধ হয়ে তাঁকে সমগ্র মিসরের খাদ্য ও রাজকোষের সর্বময় মন্ত্রী নিযুক্ত করেন (১২:৫৫)।',
        bodyEn:
          'When King Rayyan’s court failed to interpret his dream of seven lean cows devouring seven fat ones, Yusuf first insisted his innocence be publicly cleared from prison (12:50–53). Unveiling a 15-year food-security plan of grain storage in stalks (12:47–49), he was entrusted with Egypt’s treasury and saved nations from devastating famine (12:55).',
      },
      {
        headingBn: '০৪. অবিশ্বাস্য ক্ষমা, পিতা-মাতার মিলন ও “তাওয়াফ্ফানী মুসলিমান” দোয়া',
        headingEn: '04. Magnanimous Forgiveness, Reunion & Final Prayer',
        bodyBn:
          'দুর্ভিক্ষে খাদ্য কিনতে সুদূর ফিলিস্তিন থেকে সেই দশ ভাই এসে মিসরের মন্ত্রীর সামনে মাথা নত করলে তিনি অত্যন্ত প্রজ্ঞা ও আদরের সাথে ছোট ভাই বিনইয়ামীনকে কাছে টেনে নেন এবং শেষে আত্মপরিচয় দিয়ে অশ্রুসিক্ত চোখে বলেন: “আজ তোমাদের ওপর কোনো ভর্ৎসনা নেই; আল্লাহ তোমাদের ক্ষমা করুন—তিনি শ্রেষ্ঠ দয়ালু” (১২:৯২)। অতঃপর পিতা ইয়াকূব, মাতা ও সকল ভাই-ভগিনীসহ পুরো পরিবারকে মিসরে এনে রাষ্ট্রীয় মর্যাদায় বসবাসের ব্যবস্থা করেন। ক্ষমতার শিখরে পৌঁছেও তাঁর শেষ আকুতি কোনো দুনিয়াবি সাম্রাজ্য ছিল না; বরং আল্লাহর কাছে হাত তুলে বলেছিলেন: “তাওয়াফ্ফানী মুসলিমান ওয়া আলহিক্বনী বিস-সালিহীন—আমাকে মুসলিম অবস্থায় মৃত্যু দান করুন এবং সৎকর্মশীলদের সাথে মিলিত করুন” (১২:১০১)।',
        bodyEn:
          'When his starving brothers stood helplessly before him years later, Yusuf withheld every drop of vengeance, declaring: “No blame rests upon you today; may Allah forgive you” (12:92). Reunited with Ya‘qub and his whole tribe at the height of Egyptian sovereignty, his crowning prayer asked only to die as a Muslim and join the righteous (12:101).',
      },
    ],
  },

  ayyub: {
    id: 'ayyub',
    chapters: [
      {
        headingBn: '০১. শামের হাওরান অঞ্চলে বিপুল ঐশ্বর্য, উদারতা ও নবুওয়ত',
        headingEn: '01. Prosperity, Generosity & Prophethood in Hawran',
        bodyBn:
          'হযরত আইয়ুব (আ.) ছিলেন হযরত ইসহাক (আ.)-এর পুত্র ঈছের বংশধর—বর্তমান সিরিয়ার দামেস্ক ও জর্ডান সীমান্তবর্তী উর্বর ‘হাওরান’ (বাছানিয়াহ) অঞ্চলের অত্যন্ত সম্ভ্রান্ত, ধনাঢ্য ও পরহেযগার নবী (আল-বিদায়াহ ওয়ান-নিহায়াহ ১ম খণ্ড)। হাজার হাজার উট, গরু, ছাগল, মেষ এবং শত শত একর ফসলি ক্ষেতের মালিক হওয়া সত্ত্বেও তিনি কখনো অহংকারী ছিলেন না; বরং তাঁর ঘর ছিল এতিম, বিধবা, পথিক ও দরিদ্রদের চিরন্তন আশ্রয়স্থল। তাঁর স্ত্রী হযরত রাহমাত (আ.) ছিলেন হযরত ইউসুফ (আ.)-এর প্রপৌত্রী ও পরম নেককার মহীয়সী নারী। এত বিপুল সুখ-স্বাচ্ছন্দ্যের মাঝে থেকেও তিনি সর্বদা শুকরিয়া আদায় করতেন।',
        bodyEn:
          'Descending from Prophet Ishaq (AS), Ayyub (AS) lived in the fertile Hawran region near Damascus as a deeply grateful, generous prophet surrounded by vast estates, livestock, and family—turning his home into an open sanctuary for orphans, widows, and travelers alongside his devout wife Rahmah (AS).',
      },
      {
        headingBn: '০২. সর্বস্বহারা হওয়া, সন্তানের মৃত্যু ও ১৮ বছরের কঠিন রোগ-পরীক্ষা',
        headingEn: '02. Total Loss, Bereavement & Eighteen Years of Illness',
        bodyBn:
          'আল্লাহ তাআলা তাঁর প্রিয় বান্দাকে বিশ্বমানবতার জন্য ধৈর্যের চূড়ান্ত আদর্শ বানাতে এক বিরল পরীক্ষায় ফেলেন। একে একে তাঁর সমস্ত খামার-সম্পদ নষ্ট হয়ে যায়, প্রাসাদ ও ঘরের ছাদ ধসে পড়ে সকল সন্তান মৃত্যুবরণ করেন, এবং সমগ্র শরীরে এক যন্ত্রণাদায়ক কঠিন চর্ম ও দুরারোগ্য ব্যাধি দেখা দেয় (ছহীহ ইবনে হিব্বান হা/২৮৯৮; সিলসিলা ছহীহাহ হা/১৭)। দীর্ঘ ১৮ বছর পর্যন্ত (আল-বিদায়াহ ১ম খণ্ড) এই তীব্র অসুস্থতা স্থায়ী হয়—যে কারণে আত্মীয়স্বজন ও বন্ধুবান্ধব সবাই মুখ ফিরিয়ে নেয়। কেবল তাঁর জীবনসঙ্গিনী হযরত রাহমাত (আ.) পরম মমতায় মানুষের বাড়িতে পরিশ্রম করে সেবা-শুশ্রূষা চালিয়ে যান; তবুও আইয়ুব (আ.)-এর জিহ্বা ও হৃদয় থেকে এক মুহূর্তের জন্যও আল্লাহর জিকির থামেনি।',
        bodyEn:
          'To establish an eternal benchmark of Sabr, Allah tested Ayyub with sudden ruin: his wealth vanished, his children perished beneath a collapsed home, and a painful illness afflicted him for eighteen years (Sahih Ibn Hibban 2898). Forsaken by neighbors, only his faithful wife Rahmah stood beside him through hardship, yet his tongue and heart never stopped remembering Allah.',
      },
      {
        headingBn: '০৩. ‘আন্নী মাসসানিয়াদ দুররু’ দোয়া ও মাটি থেকে শীতল ঝরনার আরোগ্য',
        headingEn: '03. The Humble Prayer & Healing Springs from the Earth',
        bodyBn:
          'সুদীর্ঘ ১৮ বছর সবরের পর যখন কষ্ট জিকির-ইবাদতেও বাধা সৃষ্টির উপক্রম হয়, তখন তিনি কোনো অভিযোগ না করে—এমনকি রোগকে আল্লাহর পক্ষ থেকে না বলে আদবের সাথে বিনম্র স্বরে প্রার্থনা করেন: “হে আমার রব! আমাকে তো দুঃখ-কষ্ট স্পর্শ করেছে, আর আপনি তো সকল দয়ালুর চেয়ে শ্রেষ্ঠ দয়ালু” (সূরা আম্বিয়া ২১:৮৩)। সাথে সাথে আল্লাহ তাআলার পক্ষ থেকে ওহী আসে: “আপনি আপনার পা দিয়ে মাটিতে আঘাত করুন—এই তো গোসল করার ও পান করার সুশীতল পানি!” (সূরা ছোয়াদ ৩৮:৪২)। পায়ের আঘাতে উৎসারিত দুইটি অলৌকিক ঝরনার একটিতে গোসল করে বাইরের রোগ এবং অপরটির পানি পান করে ভেতরের সমস্ত ব্যাধি মুহূর্তের মধ্যে সম্পূর্ণ আরোগ্য লাভ করেন এবং যৌবনের স্বাস্থ্য ফিরে পান।',
        bodyEn:
          'After eighteen years, solely out of concern that weakness might hinder his worship, Ayyub prayed with supreme courtesy—attributing no harshness to Allah: “Indeed, adversity has touched me, and You are the Most Merciful of the merciful” (21:83). Allah instructed him to strike the ground, opening two cool springs—one for bathing to heal the body, one for drinking to restore inward vitality (38:42).',
      },
      {
        headingBn: '০৪. স্বর্ণের পঙ্গপাল ও হারানো পরিবার দ্বিগুণ ফিরে পাওয়ার সুসংবাদ',
        headingEn: '04. Golden Locusts & Double Restoration of Family',
        bodyBn:
          'রোগমুক্তির পর একদিন তিনি খোলা আকাশের নিচে গোসল করছিলেন; হঠাৎ আকাশ থেকে আল্লাহর কুদরতে স্বর্ণের পঙ্গপাল ঝরে পড়তে শুরু করলে তিনি কাপড়ে কুড়াতে থাকেন (ছহীহ বুখারী হা/২৭৯, ৩৩৯১)। আল্লাহ জিজ্ঞাসা করেন: “হে আইয়ুব! আমি কি তোমাকে এর থেকে অমুখাপেক্ষী করিনি?” তিনি চমৎকার জবাব দেন: “হ্যাঁ হে রব! তবে আপনার বরকত থেকে আমি কখনো অমুখাপেক্ষী নই!”। অসুস্থকালে স্ত্রী রাহমাতকে রাগবশত দেওয়া ১০০ বেত্রাঘাতের শপথ রক্ষার্থে আল্লাহ করুণাময় সমাধান দেন যে ১০০টি নরম ঘাস একসাথে বেঁধে একবার আলতো করে স্পর্শ করতে—যাতে শপথও রক্ষা হয় এবং বিশ্বস্ত স্ত্রীও কষ্ট না পান (৩৮:৪৪)। অতঃপর আল্লাহ তাঁর হারানো সমস্ত সন্তান, পরিবার ও সম্পদ দ্বিগুণ করে ফিরিয়ে দেন (২১:৮৪) এবং “নি‘মাল আবদ! ইন্নাহু আউওয়াব” (কত চমৎকার বান্দা, সদা প্রত্যাবর্তনশীল — ৩৮:৪৪) সনদে ভূষিত করেন।',
        bodyEn:
          'While bathing after recovery, golden locusts rained down and Ayyub gathered them eagerly—explaining that a servant can never feel independent of Allah’s blessing (Bukhari 279, 3391). Allah even offered a merciful way to honor his oath toward Rahmah using a bundle of grass (38:44), restored his family and wealth twofold (21:84), and crowned him: “What an excellent servant! Indeed, he was one repeatedly turning back to Allah.”',
      },
    ],
  },

  shuayb: {
    id: 'shuayb',
    chapters: [
      {
        headingBn: '০১. ‘খাতীবুল আম্বিয়া’ ও মাদইয়ান-আইকার বাণিজ্যিক সমাজ',
        headingEn: '01. “Orator of the Prophets” in Commercial Madyan',
        bodyBn:
          'লোহিত সাগরের আকাবা উপসাগরের পূর্ব তীরে অবস্থিত প্রাচীন ‘মাদইয়ান’ ও ঘন বনাঞ্চলবেষ্টিত ‘আইকা’ ছিল আরব, শাম ও মিসরের অন্যতম প্রধান বাণিজ্যিক ট্রানজিট কেন্দ্র। এখানেই নবুওয়ত লাভ করেন হযরত শুআইব (আ.), যাঁর সুমধুর, যুক্তিশীল ও হৃদয়স্পর্শী বাগ্মিতার কারণে রাসূলুল্লাহ (ﷺ)-এর সালাফগণ তাঁকে ‘খাতীবুল আম্বিয়া’ (নবীদের বক্তা) উপাধিতে ভূষিত করেছেন (তাফসীরে ইবনে কাছীর; আল-বিদায়াহ ১ম খণ্ড)। মাদইয়ানবাসীরা সম্পদশালী হয়েও দুইটি ভয়াবহ অপরাধে লিপ্ত ছিল—তারা ‘আইকা’ বৃক্ষ ও মূর্তির উপাসনা করত এবং বাণিজ্যে পরিমাপ ও ওজনে পরিকল্পিতভাবে কারচুপি ও ঠগবাজি করত।',
        bodyEn:
          'Along the vital Red Sea trade corridor between Arabia, Egypt, and the Levant flourished Madyan and Al-Aykah. Endowed with extraordinary eloquence that earned him the classical title Khatib al-Anbiya (“Orator of the Prophets”), Prophet Shu‘ayb (AS) confronted a wealthy society sunk in tree/idol worship and systematic commercial fraud.',
      },
      {
        headingBn: '০২. অর্থনৈতিক সততা, ওজন-পরিমাপ ও নৈতিক বিপ্লবের ডাক',
        headingEn: '02. Pioneering Call for Economic Justice & Fair Trade',
        bodyBn:
          'পবিত্র কুরআনে (সূরা আ‘রাফ ৭:৮৫; হূদ ১১:৮৪–৮৮; শু‘আরা ২৬:১৭৬–১৮৪) শুআইব (আ.)-এর অর্থনৈতিক ও আধ্যাত্মিক সংস্কারের অত্যন্ত বিস্তারিত বিবরণ এসেছে। তিনি স্পষ্ট বলেন: “ওজন ও মাপ পরিপূর্ণ করে দাও, মানুষকে তাদের প্রাপ্য বস্তু কম দিও না এবং সমাজে বিপর্যয় সৃষ্টি করো না... আল্লাহর দেওয়া হালাল মুনাফাই তোমাদের জন্য উত্তম” (১১:৮৫–৮৬)। ব্যবসায়ী নেতারা বিদ্রূপ করে বলে ওঠে: “হে শুআইব! তোমার নামায কি তোমাকে এই নির্দেশ দেয় যে আমরা বাপ-দাদাদের ধর্ম ছাড়ব কিংবা আমাদের নিজেদের সম্পদে যা খুশি তা করার স্বাধীনতা হারাব?” (১১:৮৭)। তিনি অত্যন্ত বিনয় ও দৃঢ়তার সাথে উত্তর দেন: “আমি তো কেবল আমার সাধ্যমতো তোমাদের সংশোধন চাই; আর আমার তাওফীক তো একমাত্র আল্লাহর হাতেই” (১১:৮৮)।',
        bodyEn:
          'With razor-sharp clarity across Surahs Al-A‘raf, Hud, and Ash-Shu‘ara, Shu‘ayb (AS) challenged market corruption: give full measure and weight, never shortchange people, and treasure lawful blessing over crooked profit (11:84–86). When merchants mocked whether his prayers interfered with how they spent their wealth (11:87), he replied calmly: “I only intend reform as much as I am able, and my success is solely through Allah” (11:88).',
      },
      {
        headingBn: '০৩. মেঘাচ্ছন্ন ছায়ার দিনের ভয়াবহ অগ্নিবর্ষণ (‘ইয়াওমুয যুল্লাহ’)',
        headingEn: '03. The Day of the Overshadowing Cloud (Yawm az-Zullah)',
        bodyBn:
          'প্রায়শ্চিত্ত করার পরিবর্তে মাদইয়ান ও আইকার অহংকারী নেতারা শুআইব (আ.)-কে “জাদুগ্রস্ত মিথ্যাবাদী” বলে হুমকি দেয়: “তুমি ও তোমার সাথিরা আমাদের ধর্মে ফিরে না এলে আমরা তোমাদেরকে মাদইয়ান থেকে বের করে দেব অথবা পাথর মেরে হত্যা করব” (সূরা আ‘রাফ ৭:৮৮; হূদ ১১:৯১)। চ্যালেঞ্জ করে তারা বলে: “আকাশ থেকে আমাদের ওপর এক খণ্ড টুকরো ফেলে দাও” (২৬:১৮৭)। অতঃপর আল্লাহ তাআলা সমগ্র এলাকায় টানা সাত দিন এমন প্রচণ্ড দমবন্ধকর উষ্ণতা ও অগ্নিবায়ু প্রবাহিত করেন যে মানুষ ঘরে-বাইরে ছটফট করতে থাকে। হঠাৎ আকাশে একটি ঘন শীতল মেঘের ছায়া দেখে সবাই উল্লাসে সেই মেঘের নিচে জড়ো হতেই মেঘ ফেটে প্রচণ্ড আগুনের বৃষ্টি, বজ্রনাদ ও ভূমিকম্প একসাথে আঘাত হানে—একেই কুরআনে ‘আযাবু ইয়াওমিয যুল্লাহ’ (২৬:১৮৯) বলা হয়েছে। মুহূর্তেই সমস্ত অবাধ্য মানুষ পুড়ে ভস্ম হয়ে যায় ও শুআইব (আ.) ও তাঁর সাথিরা রক্ষা পান।',
        bodyEn:
          'Threatening Shu‘ayb with expulsion or stoning (7:88; 11:91) and daring him to drop fragments of the sky (26:187), the stubborn merchants endured seven days of unbearable scorching heat. Running eagerly beneath a sudden dark cloud for shade, fireballs, lightning, and a violent earthquake engulfed them—the “Punishment of the Day of the Canopy” (26:189)—while Shu‘ayb and the believers were spared.',
      },
      {
        headingBn: '০৪. বৃদ্ধ বয়সে মূসা (আ.)-কে আশ্রয় দান ও কন্যার বিবাহের সুন্নাহ',
        headingEn: '04. Hosting Exiled Musa (AS) & Model Fatherly Wisdom',
        bodyBn:
          'জাতির ধ্বংসের পর হযরত শুআইব (আ.) বৃদ্ধ বয়স পর্যন্ত মাদইয়ানে এক নেককার পরিবার পরিচালনা করেন—যেখানে তাঁর দুই লজ্জাশীলা কন্যা পশুপালনের মাধ্যমে বয়োবৃদ্ধ পিতার সেবা করতেন। মিসর থেকে নিঃস্ব অবস্থায় পালিয়ে আসা যুবক হযরত মূসা (আ.) কূপের ধারে অসহায় কন্যাদের সাহায্য করলে শুআইব (আ.) তাঁর কন্যা সাফূরা (আ.)-কে মূসা (আ.)-এর সাথে বিবাহ দেন (সূরা ক্বাছাছ ২৮:২৫–২৮)। ইবনে কাছীর ও তাবারীসহ প্রখ্যাত ঐতিহাসিকগণ উল্লেখ করেন যে, মাদইয়ানে মূসা (আ.)-এর সাথে ১০ বছর সময় অতিবাহিত করা এই মহান শ্বশুর ও আরব নবী হযরত শুআইব (আ.) কেবল অর্থনৈতিক ও নৈতিক বিপ্লবের নায়কই নন, বরং এক নবী কর্তৃক অপর নবীর অভিভাবকত্বের অনন্য দৃষ্টান্ত।',
        bodyEn:
          'In his peaceful twilight years, aging Shu‘ayb (AS) welcomed exiled young Musa (AS) in Madyan, recognizing him through his modest daughter’s insight as “strong and trustworthy” (28:26). Hosting him for ten formative years and marrying Safura (AS) to him (28:27–28), Shu‘ayb stood as a bridge of prophetic wisdom between ancient Arabia and Bani Isra’il.',
      },
    ],
  },
};
