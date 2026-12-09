import type { ProphetDuaId } from '../../types';

export interface ProphetBookChapterMeta {
  id: ProphetDuaId;
  order: number;
  nameBn: string;
  nameEn: string;
  nameAr: string;
  titleBn: string;
  titleEn: string;
  eraNationBn: string;
  eraNationEn: string;
  keySurahsBn: string;
  keySurahsEn: string;
  pagesLabel: string;
  themeBn: string;
  themeEn: string;
  detailedBioBn: string;
  detailedBioEn: string;
  duaWisdomBn: string;
  duaWisdomEn: string;
  keyLessonsBn: string[];
  keyLessonsEn: string[];
}

export const PROPHETS_PDF_CHAPTERS: ProphetBookChapterMeta[] = [
  {
    id: 'adam',
    order: 1,
    nameBn: 'আদম (আ.) ও হাওয়া (আ.)',
    nameEn: 'Adam & Hawwa (AS)',
    nameAr: 'آدم وحواء عليهما السلام',
    titleBn: 'আবুল বাশার ও প্রথম মানুষ ও নবী',
    titleEn: 'Father of Humanity & First Prophet',
    eraNationBn: 'মানবসৃষ্টির প্রারম্ভকাল • সমগ্র মানবজাতি',
    eraNationEn: 'Dawn of Creation • All Humanity',
    keySurahsBn: 'সূরা বাকারা ২:৩০–৩৭ • সূরা আ‘রাফ ৭:১১–২৫ • সূরা ত্বোয়াহা ২০:১১৫–১২৩',
    keySurahsEn: 'Al-Baqarah 2:30–37 • Al-A‘raf 7:11–25 • Ta-Ha 20:115–123',
    pagesLabel: 'আদি অধ্যায়',
    themeBn: 'ভুল স্বীকার, শয়তানের কৌশল চেনা ও নির্ভেজাল তাওবা',
    themeEn: 'Confessing error, recognizing Shaytan’s traps & sincere repentance',
    detailedBioBn:
      'মানবজাতির আদি পিতা হযরত আদম (আ.)-কে আল্লাহ তাআলা নিজ কুদরতি দু’হাতে মাটি থেকে সৃষ্টি করে সকল সৃষ্টির ওপর মর্যাদা দান করেন এবং জগতের সমস্ত বস্তুর নাম ও জ্ঞান শিক্ষা দেন। ফেরেশতারা আল্লাহর নির্দেশে তাঁকে সম্মানসূচক সিজদা করেন, কিন্তু অহংকারের কারণে ইবলীস সিজদা করতে অস্বীকার করে চিরতরে অভিশপ্ত হয়। এরপর আদম (আ.) ও হাওয়া (আ.)-কে জান্নাতে বসবাসের অনুমতি দিয়ে একটি নির্দিষ্ট বৃক্ষের নিকটবর্তী হতে নিষেধ করা হয়।\n\nশয়তান মিথ্যা কসম ও চতুর প্ররোচনার মাধ্যমে ধীরে ধীরে তাঁদের প্রলোভিত করে। ফলে অনিচ্ছাকৃত ভুলের পরপরই ইবলীসের মতো অজুহাত বা অহংকার না করে আদম (আ.) ও হাওয়া (আ.) সঙ্গে সঙ্গে লজ্জিত হয়ে লজ্জাস্থান আবৃত করেন এবং সরাসরি আল্লাহর শেখানো বাক্যে কান্নাকাটি করে ক্ষমা প্রার্থনা করেন। আল্লাহ তাঁদের তাওবা কবুল করেন এবং মানবজাতির পরীক্ষার জন্য পৃথিবীতে খিলাফতের দায়িত্ব দিয়ে প্রেরণ করেন।',
    detailedBioEn:
      'Prophet Adam (AS), the father of humanity, was shaped directly by Allah from clay and honored with knowledge of all things. While the angels prostrated out of respect, Iblis refused out of arrogance and became humanity’s sworn enemy. Placed in Paradise, Adam and Hawwa (AS) were warned against approaching one tree, yet Shaytan deceived them with false oaths.\n\nUnlike Iblis—who blamed Allah after sinning—Adam and Hawwa (AS) immediately felt shame, covered themselves, offered zero excuses, and turned back to Allah in broken humility. Allah accepted their repentance, taught them words of forgiveness (7:23), and entrusted them with vicegerency on Earth.',
    duaWisdomBn:
      'তাওবার সর্বপ্রথম ও সর্বশ্রেষ্ঠ কুরআনিক কাঠামো হলো ‘রাব্বানা যালামনা আনফুসানা...’ (সূরা আ‘রাফ ৭:২৩)। এখানে দু’টি মূল স্তম্ভ রয়েছে: প্রথমত, নিজের দোষ সম্পূর্ণ নিজের কাঁধে নেওয়া (“আমরা নিজেদের ওপর যুলুম করেছি”)—অন্যকে বা ভাগ্যকে দোষ না দেওয়া; দ্বিতীয়ত, নিজের নেক আমলের বদলে একমাত্র আল্লাহর ক্ষমা ও রহমতকেই মুক্তির কারণ হিসেবে স্বীকার করা (“আপনি ক্ষমা ও দয়া না করলে আমরা ধ্বংস হয়ে যাব”)।',
    duaWisdomEn:
      'Their prayer (7:23) establishes the eternal blueprint of Islamic repentance: full personal accountability (“We have wronged ourselves”) paired with total dependence on Allah’s pardon and mercy (“If You do not forgive and have mercy on us, we will surely be losers”).',
    keyLessonsBn: [
      'শয়তান সরাসরি বড় গুনাহে নয়, বরং ধাপে ধাপে সীমানার কাছাকাছি নিয়ে অভ্যস্ত করে ফাঁদে ফেলে।',
      'ভুল হওয়ার পর অজুহাত বা অন্যের দোষ খোঁজা হলো ইবলীসী স্বভাব; আর দোষ স্বীকার করে ফিরে আসা হলো নবী-আদর্শ।',
      'আল্লাহর ক্ষমা ও রহমত ছাড়া কোনো মানুষই কেবল নিজের আমলের জোরে সফল হতে পারে না।',
    ],
    keyLessonsEn: [
      'Shaytan lures gradually: approaching boundaries, normalizing error, and finally causing a fall.',
      'Blaming circumstances is Iblis’s trait; instant confession without excuses is the Prophetic way.',
      'True salvation always rests upon Allah’s forgiveness and mercy.',
    ],
  },
  {
    id: 'nuh',
    order: 2,
    nameBn: 'নূহ (আ.)',
    nameEn: 'Nuh (AS)',
    nameAr: 'نوح عليه السلام',
    titleBn: 'শাইখুল আম্বিয়া ও প্রথম উলুল আযম রাসূল',
    titleEn: 'Patriarch of Messengers & First Ulul-Azm',
    eraNationBn: 'প্রাচীন মেসোপটেমিয়া (ইরাক) • ৯৫০ বছরের দাওয়াত',
    eraNationEn: 'Ancient Mesopotamia • 950 Years of Da‘wah',
    keySurahsBn: 'সূরা হূদ ১১:২৫–৪৮ • সূরা মু’মিনূন ২৩:২৩–৩০ • সূরা নূহ ৭১:১–২৮',
    keySurahsEn: 'Hud 11:25–48 • Al-Mu’minun 23:23–30 • Nuh 71:1–28',
    pagesLabel: 'প্লাবন ও ধৈর্যের অধ্যায়',
    themeBn: 'সাড়ে নয়শ বছরের ধৈর্য, আদব, জাহাজে সফর ও পারিবারিক পরীক্ষা',
    themeEn: '950 years of Da‘wah patience, humble Adab, deliverance & family trials',
    detailedBioBn:
      'মানব ইতিহাসে সর্বপ্রথম মূর্তিপূজা শুরু হলে আল্লাহ তাআলা হযরত নূহ (আ.)-কে প্রথম শরীয়তধারী রাসূল হিসেবে প্রেরণ করেন। তিনি টানা ৯৫০ বছর দিন-রাত, প্রকাশ্যে ও গোপনে নিজ জাতিকে এক আল্লাহর দিকে দাওয়াত দেন (সূরা আনকাবূত ২৯:১৪; সূরা নূহ ৭১:৫–৯)। কিন্তু সমাজের অহংকারী নেতারা তাঁকে উপহাস করে, কানে আঙুল দেয়, পাথর নিক্ষেপের হুমকি দেয় এবং দরিদ্র ঈমানদারদের তাড়িয়ে দিতে বলে।\n\nঅবশেষে আল্লাহর নির্দেশে তিনি বিশাল নৌকা নির্মাণ করেন এবং মহাপ্লাবন শুরু হলে মুমিন ও জোড়ায় জোড়ায় প্রাণীসহ নৌকায় আরোহণ করেন। সেই ভয়াবহ মুহূর্তে তাঁর অবিশ্বাসী পুত্র কান‘আন পাহাড়ে আশ্রয় নিতে গিয়ে ডুবে যাচ্ছিল; নূহ (আ.) পিতৃস্নেহে কাতর হয়ে আল্লাহর কাছে আবেদন করলে আল্লাহ তাঁকে স্পষ্ট জানিয়ে দেন যে, ঈমান ও নেক আমলের সম্পর্কই প্রকৃত পরিবার (‘আহল’)। তৎক্ষণাৎ তিনি নিজেকে সংশোধন করে ক্ষমা চান এবং জুদী পর্বতে নিরাপদে অবতরণ করে পিতা-মাতা ও সকল মুমিনের জন্য দোয়া করেন।',
    detailedBioEn:
      'Sent when idol worship first emerged among humanity, Prophet Nuh (AS) called his people to Tawhid day and night, privately and publicly, for 950 years. Mocked by arrogant elites and threatened with stoning, he endured centuries until Allah instructed him to build the Ark.\n\nAs the Flood engulfed the land, Nuh (AS) experienced an agonizing parental test when his disbelieving son perished despite his heartfelt plea. Corrected by Allah that spiritual kinship in faith supersedes blood ties (11:46), Nuh (AS) immediately repented for asking without full knowledge, landed safely on Mount Judi, and prayed for his parents and all future believers.',
    duaWisdomBn:
      'নূহ (আ.)-এর দু‘আগুলোতে মানব-জীবনের প্রতিটি সংকটের সমাধান রয়েছে: নৌযান বা যানবাহনে আরোহণ ও অবতরণের সুন্নাহ দু‘আ (‘বিসমিল্লাহি মাজরেহা...’ ও ‘রাব্বি আনযিলনী মুনযালাম মুবারাকান’), মিথ্যা অপবাদ ও কোণঠাসা অবস্থায় সাহায্য প্রার্থনা (‘আন্নী মাগলূবুন ফানতাসির’), এবং সন্তান বা প্রিয়জনের আবেগি পরীক্ষায় আল্লাহর হুকুমকে সর্বোচ্চ মেনে নিয়ে বিনয়ী তাওবা করা।',
    duaWisdomEn:
      'Nuh’s (AS) supplications cover crises across human life: invoking Allah’s blessing upon embarking and disembarking (11:41, 23:29), seeking Allah’s aid when utterly outnumbered (54:10), submitting personal family sorrow to divine wisdom (11:45–47), and praying for parents and every believer until Judgment Day (71:28).',
    keyLessonsBn: [
      'দাওয়াত বা ভালো কাজের ফলাফল তাৎক্ষণিক না পেলেও ধৈর্য হারানো যাবে না—৯৫০ বছরের সবরই তার প্রমাণ।',
      'আত্মীয়তা ও ভালোবাসার চেয়ে ঈমান ও তাওহীদের সম্পর্কই চিরস্থায়ী ও আসল পরিচয়।',
      'যানবাহন, ঘরবাড়ি বা নতুন কর্মস্থলে প্রবেশ ও অবতরণের সময় বরকত ও নিরাপত্তার দোয়া করা নবীদের সুন্নাত।',
    ],
    keyLessonsEn: [
      'Long-term perseverance in truth without impatience defines true faith.',
      'Spiritual brotherhood in faith outweighs blood ties when choosing ultimate loyalty.',
      'Always seek Allah’s blessing and safe landing at the start and end of every journey.',
    ],
  },
  {
    id: 'ibrahim',
    order: 3,
    nameBn: 'ইবরাহিম (আ.)',
    nameEn: 'Ibrahim (AS)',
    nameAr: 'إبراهيم عليه السلام',
    titleBn: 'খলীলুল্লাহ ও মুসলিম জাতির পিতা',
    titleEn: 'Friend of Allah & Patriarch of Monotheism',
    eraNationBn: 'ব্যাবিলন (ইরাক), শাম ও পবিত্র মক্কা • প্রায় ৪০০০ বছর পূর্বে',
    eraNationEn: 'Babylon, Levant & Makkah • Father of Prophets',
    keySurahsBn: 'সূরা বাকারা ২:১২৪–১২৯ • সূরা ইবরাহীম ১৪:৩৫–৪১ • সূরা আশ-শু‘আরা ২৬:৬৯–৮৯',
    keySurahsEn: 'Al-Baqarah 2:124–129 • Ibrahim 14:35–41 • Ash-Shu‘ara 26:69–89',
    pagesLabel: 'তাওহীদ ও প্রজন্মের অধ্যায়',
    themeBn: 'তাওয়াক্কুল, কলবে সালীম, শিরকমুক্ত সমাজ ও নেক প্রজন্মের দু‘আ',
    themeEn: 'Tawakkul, Qalbun Salim, peace & prayers for righteous generations',
    detailedBioBn:
      'সমগ্র মানবজাতির জন্য নেতৃত্ব ও আত্মসমর্পণের (‘ইসলাম’) উজ্জ্বলতম আদর্শ হলেন ‘খলীলুল্লাহ’ হযরত ইবরাহিম (আ.)। জন্মভূমি ব্যবিলনে নিজ পিতা আযর এবং প্রতাপশালী বাদশাহ নমরূদের মূর্তিপূজার বিরুদ্ধে একাকী দাঁড়িয়ে তিনি যুক্তি, প্রজ্ঞা ও অসীম সাহসের সাথে তাওহীদের প্রমাণ তুলে ধরেন। অগ্নিকুণ্ডে নিক্ষিপ্ত হয়েও তিনি কেবল “হাসবুনাল্লাহু ওয়া নি‘মাল ওয়াকীল” (আল্লাহই আমার জন্য যথেষ্ট) বলে অবিচল থাকেন এবং আল্লাহ আগুনকে তাঁর জন্য শীতল ও নিরাপদ করে দেন।\n\nএরপর হিজরত করে তিনি স্ত্রী হাজেরা (আ.) ও শিশুপুত্র ইসমাঈল (আ.)-কে জনমানবহীন মক্কা উপত্যকায় রেখে আল্লাহর ওপর ভরসা করে দীর্ঘ দোয়া করেন—যাতে তাঁর প্রজন্ম সালাত কায়েম করে এবং মক্কা শান্তি ও বরকতের নগরীতে পরিণত হয়। বৃদ্ধ বয়সে তিনি সন্তান লাভের পর কুরবানীর কঠিনতম পরীক্ষায় উত্তীর্ণ হন এবং কাবাঘর পুনর্নির্মাণ করে কিয়ামত পর্যন্ত সকল মুসলিমের জন্য হজ ও তাওহীদের কেন্দ্র স্থাপন করেন।',
    detailedBioEn:
      'Honored as Khalilullah (Close Friend of Allah) and Imam of Humanity, Prophet Ibrahim (AS) stood completely alone in Babylon against both his father’s idols and King Nimrod’s tyranny. Cast into a blazing furnace, he placed absolute trust in Allah, who made the fire cool and peaceful for him.\n\nMigrating across lands, Ibrahim (AS) left his wife Hajar and infant Ismail in the barren valley of Makkah—praying that his offspring establish Salah and live in gratitude. Passed through the supreme test of sacrifice, he rebuilt the Sacred Kaaba and left behind the most comprehensive Quranic prayers for wisdom, a pure heart (Qalbun Salim), security, sustenance, and righteous descendants.',
    duaWisdomBn:
      'কুরআনে সবচেয়ে বেশি বিস্তৃত ও সুবিন্যস্ত দু‘আ এসেছে ইবরাহিম (আ.)-এর জবানে। তাঁর দু‘আর অন্যতম সৌন্দর্য হলো: (১) চাওয়ার আগে আল্লাহর গুণাবলি—সৃষ্টি, হিদায়াত, রিজিক ও আরোগ্যদানের প্রশংসা করা (২৬:৭৮–৮২); (২) নিজের পাশাপাশি পিতা-মাতা, সন্তান, ভবিষ্যৎ বংশধর ও সকল মুমিনের জন্য দোয়া করা (১৪:৪০–৪১); এবং (৩) দুনিয়ার নিরাপত্তা ও রিযিকের চাইতে ‘সালাত কায়েম’ ও ‘কলবে সালীম’ (সুস্থ-পবিত্র অন্তর)-কে সর্বপ্রথম অগ্রাধিকার দেওয়া।',
    duaWisdomEn:
      'Prophet Ibrahim’s (AS) prayers teach three timeless arts of supplication: praising Allah deeply as Creator, Guide, Feeder, and Healer before asking (26:78–82); prioritizing Salah and a pure heart (Qalbun Salim) above material comfort (14:37, 26:89); and widening one’s prayer to include parents, unborn generations, and the entire community of believers (14:40–41).',
    keyLessonsBn: [
      'অসুস্থতা বা সংকটকালে স্রষ্টার প্রশংসা দিয়ে দু‘আ শুরু করলে অন্তরে প্রশান্তি ও তাওয়াক্কুল বহুগুণ বেড়ে যায়।',
      'সন্তান ও পরিবারের জন্য দুনিয়াবি সচ্ছলতার আগেই ‘সালাত কায়েম’ ও ‘শিরকমুক্ত ঈমান’ চাওয়া উচিত।',
      'মানসিক ও সামাজিক নিরাপত্তা (‘বালাদান আমিনা’) এবং নেককারদের সান্নিধ্য প্রতিটি সমাজের জন্য অপরিহার্য।',
    ],
    keyLessonsEn: [
      'Begin supplications during hardship by recounting Allah’s continuous care, guidance, and healing.',
      'Prioritize children’s devotion to Salah and freedom from idolatry before wealth.',
      'Seek both spiritual purity (Qalbun Salim) and peaceful, secure communities.',
    ],
  },
  {
    id: 'ismail',
    order: 4,
    nameBn: 'ইসমাঈল (আ.)',
    nameEn: 'Ismail (AS)',
    nameAr: 'إسماعيل عليه السلام',
    titleBn: 'যবীহুল্লাহ ও সাদিক্বুল ওয়া‘দ (অঙ্গীকারে সত্যনিষ্ঠ)',
    titleEn: 'The Willing Sacrifice & True to His Promise',
    eraNationBn: 'পবিত্র মক্কা ও জুরহুম গোত্র • শেষনবী ﷺ-এর পূর্বপুরুষ',
    eraNationEn: 'Sacred Makkah & Banu Jurhum • Forefather of Prophet Muhammad ﷺ',
    keySurahsBn: 'সূরা বাকারা ২:১২৫–১২৯ • সূরা মারইয়াম ১৯:৫৪–৫৫ • সূরা ছাফফাত ৩৭:১০১–১০৭',
    keySurahsEn: 'Al-Baqarah 2:125–129 • Maryam 19:54–55 • As-Saffat 37:101–107',
    pagesLabel: 'কাবা ও আত্মসমর্পণের অধ্যায়',
    themeBn: 'পবিত্র কাবা নির্মাণ, বিনয়ী আমল কবুল চাওয়া ও ওয়াদা রক্ষা',
    themeEn: 'Raising the Kaaba, seeking acceptance of deeds & keeping promises',
    detailedBioBn:
      'শিশুবয়সে মাতা হাজেরা (আ.)-এর সাথে মরুভূমির তপ্ত মক্কায় বড় হয়ে ওঠা হযরত ইসমাঈল (আ.)-এর পায়ের তলা থেকেই আল্লাহ তাআলা পবিত্র জমজমের প্রস্রবণ প্রবাহিত করেন। কৈশোরে পিতা ইবরাহিম (আ.) যখন আল্লাহর নির্দেশে তাঁকে কুরবানী করার স্বপ্নের কথা জানান, তখন তিনি বিন্দুমাত্র ভয় বা আপত্তি না করে বলেছিলেন: “হে আমার পিতা! আপনি যে বিষয়ে আদিষ্ট হয়েছেন তা বাস্তবায়ন করুন; ইনশাআল্লাহ আপনি আমাকে ধৈর্যশীলদের মধ্যে পাবেন” (সূরা ছাফফাত ৩৭:১০২)।\n\nপরবর্তীতে পিতা-পুত্র উভয়ে মিলে পবিত্র কাবাঘরের ভিত্তি পুনর্নির্মাণ করেন। মজার ব্যাপার হলো, এত বড় মহান ইবাদত—আল্লাহর ঘর কাবা নির্মাণ—করার সময়ও তাঁরা অহংকার করেননি; বরং ঘর্মাক্ত দেহে পাথর গাঁথতে গাঁথতে ভীতসন্ত্রস্ত হৃদয়ে দোয়া করেছিলেন: “হে আমাদের রব, আমাদের এই আমল কবুল করুন!” এবং ভবিষ্যতের উম্মতের মাঝে একজন মহামানব রাসূল প্রেরণের জন্য প্রার্থনা করেছিলেন—যার বাস্তবায়ন হলেন শেষনবী হযরত মুহাম্মাদ (ﷺ)।',
    detailedBioEn:
      'Raised beside the miraculous Zamzam spring in Makkah, Prophet Ismail (AS) exemplified ultimate surrender when he willingly submitted to Allah’s command of sacrifice in his youth (37:102). Later, alongside his father Ibrahim (AS), he physically carried stones to rebuild the Sacred House of Allah, the Kaaba.\n\nWhat makes their prayer (2:127–129) extraordinary is their humility: while building the holiest sanctuary on earth, they begged Allah with trembling hearts simply to accept their deed, keep them and their offspring in sincere Islam, teach them the rites of Hajj, and raise the Final Messenger from among them.',
    duaWisdomBn:
      'ইবরাহিম ও ইসমাঈল (আ.)-এর যৌথ দু‘আ (সূরা বাকারা ২:১২৭–১২৮) প্রতিটি আমলকারীর জন্য মূলনীতি শেখায়: কোনো বড় নেক কাজ—মসজিদ নির্মাণ, দান, হজ বা দাওয়াত—সম্পাদন করার পরও কাজটি নিয়ে গর্ব না করে বিনয়ের সাথে বলতে হয় “রাব্বানা তাক্বাব্বাল মিন্না” (হে আমাদের রব, আমাদের পক্ষ থেকে কবুল করুন)। কারণ কাজের চেয়েও বেশি গুরুত্বপূর্ণ হলো আল্লাহর দরবারে তা কবুল হওয়া।',
    duaWisdomEn:
      'Their joint prayer teaches every believer that after performing even the greatest act of worship, true piety does not boast—it humbly begs, “Rabbana taqabbal minna” (Our Lord, accept this from us), recognizing that acceptance lies solely with Allah.',
    keyLessonsBn: [
      'যেকোনো বড় নেক আমলের পর আত্মতুষ্টি নয়, বরং ‘আমল কবুল হওয়ার’ জন্য কাতর হয়ে দোয়া করা উচিত।',
      'সন্তান ও পিতার যৌথ ইবাদত ও সম্মিলিত দোয়ায় পরিবারে অসামান্য বরকত নেমে আসে।',
      'নিজ পরিবারকে সালাত ও যাকাতের আদেশ দেওয়া এবং দেওয়া ওয়াদা রক্ষা করা ছিল ইসমাঈল (আ.)-এর বিশেষ গুণ (১৯:৫৪–৫৫)।',
    ],
    keyLessonsEn: [
      'Always follow major righteous deeds with humble prayer for Allah’s acceptance.',
      'Parents and children worshipping and praying together build generational blessings.',
      'Faithfulness to promises and guiding one’s household in prayer earn Allah’s praise.',
    ],
  },
  {
    id: 'lut',
    order: 5,
    nameBn: 'লূত (আ.)',
    nameEn: 'Lut (AS)',
    nameAr: 'لوط عليه السلام',
    titleBn: 'পবিত্রতা, চারিত্রিক নির্মলতা ও অশ্লীলতার বিরুদ্ধে আপসহীন নবী',
    titleEn: 'Defender of Purity Against Moral Corruption',
    eraNationBn: 'সাদূম ও আমূরা (জর্ডান-মৃতসাগর অঞ্চল) • ইবরাহিম (আ.)-এর ভ্রাতুষ্পুত্র',
    eraNationEn: 'Sodom & Gomorrah (Dead Sea Region) • Nephew of Ibrahim (AS)',
    keySurahsBn: 'সূরা হূদ ১১:৭৭–৮৩ • সূরা আশ-শু‘আরা ২৬:১৬০–১৭৩ • সূরা আনকাবূত ২৯:২৮–৩০',
    keySurahsEn: 'Hud 11:77–83 • Ash-Shu‘ara 26:160–173 • Al-Ankabut 29:28–30',
    pagesLabel: 'পবিত্রতা ও সুরক্ষার অধ্যায়',
    themeBn: 'অশ্লীল সমাজ থেকে নিজ পরিবার ও ঈমানের হেফাযতের প্রার্থনা',
    themeEn: 'Seeking refuge for self & family amidst pervasive immorality',
    detailedBioBn:
      'হযরত ইবরাহিম (আ.)-এর ভ্রাতুষ্পুত্র ও একান্ত সঙ্গী হযরত লূত (আ.)-কে আল্লাহ তাআলা জর্ডানের সাদূম ও আমূরা অঞ্চলের এক চরম অবাধ্য জাতির প্রতি প্রেরণ করেন। ইতিহাসে সর্বপ্রথম সেই জাতি প্রকাশ্যে জঘন্য সমকামিতা, ডাকাতি ও নানা অশ্লীলতায় লিপ্ত হয়েছিল। লূত (আ.) বছরের পর বছর তাদের অক্লান্তভাবে বোঝাতে থাকেন যে, তারা সীমালঙ্ঘন করছে এবং তাদের পবিত্র থাকা উচিত।\n\nকিন্তু পুরো সমাজ বিকৃত হয়ে যাওয়ায় তারা লূত (আ.)-কে তাচ্ছিল্য করে বলত—“লূতের পরিবারকে শহর থেকে বের করে দাও, এরা তো বড় পবিত্র থাকতে চায়!” এমনকি তাঁর নিজের স্ত্রীও সেই পাপাচারীদের গোপন সহযোগী ছিল। চারপাশের অসহায় ও বিষাক্ত পরিবেশে দাঁড়িয়ে তিনি আল্লাহর কাছে দুটি অমূল্য দু‘আ করেন: প্রথমত, তাদের কুৎসিত কর্মকাণ্ড থেকে নিজেকে ও নিজের নেককার পরিবারকে বাঁচানোর জন্য (২৬:১৬৯); দ্বিতীয়ত, ফাসাদ সৃষ্টিকারীদের বিরুদ্ধে আল্লাহর সাহায্যের জন্য (২৯:৩০)। অবশেষে ফেরেশতারা এসে তাঁকে রাতের আঁধারে নিরাপদে সরিয়ে নেন এবং সূর্যোদয়ের সময় আকাশ থেকে কঙ্কর-বৃষ্টি ও ভূমি উল্টে দিয়ে সেই জনপদ ধ্বংস করে দেওয়া হয়।',
    detailedBioEn:
      'Nephew and companion of Prophet Ibrahim (AS), Prophet Lut (AS) was sent to the cities of Sodom and Gomorrah near the Dead Sea—a society that pioneered unprecedented sexual immorality, highway robbery, and public indecency. Though mocked as “people who keep themselves pure” and betrayed even by his own wife, Lut (AS) stood firm for moral purity.\n\nCornered by a thoroughly corrupt society, Lut (AS) turned to Allah with two powerful prayers: asking Allah to rescue him and his faithful family from what the wicked were doing (26:169), and calling for Allah’s support against the corrupters on earth (29:30). Allah sent angels to lead him out safely before overturning the cities at dawn.',
    duaWisdomBn:
      'আধুনিক যুগেও যখন চারপাশের পরিবেশ অশ্লীলতা, গুনাহ বা নৈতিক অধঃপতনে ভরে যায় এবং ঈমানদার মানুষ একা ও অসহায় বোধ করে, তখন লূত (আ.)-এর দু‘আ (‘রাব্বি নাজ্জিনী ওয়া আহলী মিম্মা ইয়া‘মালূন’ এবং ‘রাব্বিনসুরনী আলাল ক্বওমিল মুফসিদীন’) নিজেকে ও নিজের সন্তান-পরিবারকে পাপের দূষণ থেকে রক্ষার সর্বশ্রেষ্ঠ কুরআনিক আশ্রয়।',
    duaWisdomEn:
      'Whenever believers feel surrounded by pervasive moral decay, Lut’s (AS) twin supplications (26:169 and 29:30) serve as a lifeline—asking Allah not merely to keep oneself clean, but to shield one’s entire household from cultural corruption.',
    keyLessonsBn: [
      'সমাজের সবাই অন্যায়কে স্বাভাবিক মনে করলেও মুমিন কখনো পাপের সাথে আপস করতে পারে না।',
      'চারপাশের অশ্লীলতা ও ফিতনা থেকে নিজ পরিবার ও সন্তানদের বাঁচাতে নিয়মিত লূত (আ.)-এর দু‘আ পড়া জরুরি।',
      'পাপাচারের বিরুদ্ধে প্রকাশ্যে ঘৃণা (‘ইননি লি-আমালিকুম মিনাল ক্বালীন’) ঈমানী চরিত্রের অংশ।',
    ],
    keyLessonsEn: [
      'Majority acceptance never makes immorality acceptable in Allah’s sight.',
      'Constantly pray for your household’s protection when society normalizes sin.',
      'True faith maintains clear moral boundaries against corruption.',
    ],
  },
  {
    id: 'yusuf',
    order: 6,
    nameBn: 'ইউসুফ (আ.)',
    nameEn: 'Yusuf (AS)',
    nameAr: 'يوسف عليه السلام',
    titleBn: 'আহসানুল ক্বাসাস ও চারিত্রিক পবিত্রতার মূর্ত প্রতীক',
    titleEn: 'Ahsanul Qasas & Beacon of Chastity and Wisdom',
    eraNationBn: 'কেন‘আন (ফিলিস্তিন) ও মিসর • ইয়াকূব (আ.)-এর প্রিয় পুত্র',
    eraNationEn: 'Canaan & Ancient Egypt • Son of Yaqub (AS)',
    keySurahsBn: 'সূরা ইউসুফ ১২:১–১০১ (সম্পূর্ণ সূরায় অনবদ্য জীবনকাহিনী)',
    keySurahsEn: 'Surah Yusuf 12:1–101 (Complete Quranic Narrative)',
    pagesLabel: 'ধৈর্য ও পবিত্রতার অধ্যায়',
    themeBn: 'প্রলোভন থেকে আত্মরক্ষা, কারাগারে তাওহীদ ও সাফল্যের পর শোকরিয়া',
    themeEn: 'Refuge from temptation, integrity in prison & humility in power',
    detailedBioBn:
      'হযরত ইয়াকূব (আ.)-এর স্নেহধন্য পুত্র হযরত ইউসুফ (আ.)-এর জীবনকাহিনীকে আল্লাহ তাআলা কুরআনে “আহসানুল ক্বাসাস” বা সর্বোত্তম উপাখ্যান হিসেবে অভিহিত করেছেন। শৈশবে আপন ভাইদের হিংসার শিকার হয়ে অন্ধকূপে নিক্ষিপ্ত হওয়া, মিসরের বাজারে দাস হিসেবে বিক্রি হওয়া এবং আযীযে মিসরের প্রাসাদে বড় হয়ে ওঠা—সবকিছুর ভেতর দিয়ে আল্লাহ তাঁকে মহাপরীক্ষায় গড়ে তোলেন।\n\nযৌবনের দীপ্ত সময়ে প্রাসাদের প্রভাবশালী নারী দরজা বন্ধ করে তাঁকে গুনাহের দিকে আহ্বান করলে মুহূর্তের মধ্যে তিনি “মা‘আযাল্লাহ” (আমি আল্লাহর আশ্রয় চাই) বলে পালাতে থাকেন এবং চরিত্র বাঁচাতে কারাগারের অন্ধকারকে প্রাসাদের আরামের ওপর প্রাধান্য দেন। দীর্ঘ কারাবাসের পর সত্য উদ্ভাসিত হলে মিসরের বাদশাহ তাঁকে সমগ্র রাষ্ট্রীয় কোষাগারের দায়িত্ব দেন। অবশেষে দীর্ঘ বিচ্ছেদের পর পিতা-মাতা ও ভাইদের সাথে পুনর্মিলন ঘটলে তিনি ভাইদের ক্ষমা করে দেন এবং ক্ষমতার সর্বোচ্চ শিখরে দাঁড়িয়েও বিনয়ের সাথে ইসলামের ওপর মৃত্যুর দোয়া করেন।',
    detailedBioEn:
      'Narrated in Surah Yusuf as “the best of stories” (Ahsanul Qasas), Prophet Yusuf (AS) endured betrayal by his jealous brothers, abandonment in a dark well, enslavement in Egypt, and years of unjust imprisonment—never once losing moral clarity or trust in Allah.\n\nWhen cornered behind locked doors by intense temptation, he immediately cried out “Ma‘adhallah!” (I seek refuge in Allah) and chose prison over sin. Elevated eventually to govern Egypt’s treasury during famine, he forgave his brothers gracefully and, upon reuniting with his aged parents at the pinnacle of worldly power, prayed simply to die as a Muslim among the righteous.',
    duaWisdomBn:
      'ইউসুফ (আ.)-এর তিনটি প্রধান দু‘আ যুবসমাজ ও সাফল্যপ্রত্যাশী সবার জন্য অমূল্য দিকনির্দেশনা: (১) পাপের তীব্র প্রলোভনে যুক্তি-বিতর্ক না করে তাৎক্ষণিক “মা‘আযাল্লাহ” বলা (১২:২৩); (২) নিজের তাকওয়ার ওপর আত্মম্ভরিতা না করে “আপনি যদি তাদের চক্রান্ত সরিয়ে না দেন তবে আমিও দুর্বল হয়ে পড়ব” বলে আল্লাহর দয়া চাওয়া (১২:৩৩); এবং (৩) ক্ষমতা, জ্ঞান ও পরিবারের মিলন লাভের পর দুনিয়ায় মগ্ন না হয়ে ‘মুসলিম হয়ে মৃত্যু ও নেককারদের সাথি হওয়ার’ আখিরাতমুখী দোয়া করা (১২:১০১)।',
    duaWisdomEn:
      'Yusuf’s (AS) three supplications trace the full arc of spiritual maturity: instant refuge from temptation without overconfidence (12:23); humble acknowledgment that human resolve fails without Allah’s protection (12:33); and ending the height of worldly honor with an akhirah-focused prayer to pass away in complete submission to Allah (12:101).',
    keyLessonsBn: [
      'গোপন গুনাহের সুযোগ এলে এক সেকেন্ড চিন্তা না করে “মা‘আযাল্লাহ” বলে সরে আসাই পবিত্রতার চাবিকাঠি।',
      'নিজের ইবাদত বা চরিত্রের ওপর অহংকার নয়—সবসময় আল্লাহর হেফাযত ছাড়া নিজেকে অসহায় মনে করতে হবে।',
      'দুনিয়ার সর্বোচ্চ সাফল্য বা পদমর্যাদা পেলেও মুমিনের আসল লক্ষ্য থাকে “তাওয়াফফানী মুসলিমা”—ঈমানসহ মৃত্যু।',
    ],
    keyLessonsEn: [
      'Flee temptation instantly with “Ma‘adhallah” rather than negotiating with desires.',
      'Never rely on ego or past piety; always beg Allah to guard your heart.',
      'Let the final prayer at the peak of worldly success remain dying upon Islam.',
    ],
  },
  {
    id: 'ayyub',
    order: 7,
    nameBn: 'আইয়ুব (আ.)',
    nameEn: 'Ayyub (AS)',
    nameAr: 'أيوب عليه السلام',
    titleBn: 'ধৈর্যের সর্বোচ্চ মূর্ত প্রতীক (ইমামুস সাবিরীন)',
    titleEn: 'Paragon of Patience in Severe Affliction',
    eraNationBn: 'হাওরান অঞ্চল (শাম/দক্ষিণ সিরিয়া) • ইসহাক (আ.)-এর বংশধর',
    eraNationEn: 'Hawran Region (Levant) • Descendant of Ishaq (AS)',
    keySurahsBn: 'সূরা আম্বিয়া ২১:৮৩–৮৪ • সূরা ছোয়াদ ৩৮:৪১–৪৪',
    keySurahsEn: 'Al-Anbiya 21:83–84 • Sad 38:41–44',
    pagesLabel: 'সবর ও আরোগ্যের অধ্যায়',
    themeBn: 'দীর্ঘ রোগ ও পরীক্ষায় অভিযোগহীন ধৈর্য ও দয়ালু রবের সাথে সম্পর্ক',
    themeEn: 'Dignified patience in prolonged illness & intimacy with Ar-Rahman',
    detailedBioBn:
      'হযরত আইয়ুব (আ.) ছিলেন বিপুল ধন-সম্পদ, অসংখ্য সন্তান-সন্ততি, সুস্থ-সবল দেহ ও সম্মানজনক অবস্থানের অধিকারী একজন নবী। কিন্তু আল্লাহ তাআলা তাঁকে মহাপরীক্ষায় অবতীর্ণ করেন—ক্রমান্বয়ে তাঁর সমস্ত সম্পদ ধ্বংস হয়ে যায়, সন্তানেরা ইন্তেকাল করেন এবং তাঁর শরীরে দীর্ঘস্থায়ী ও কষ্টদায়ক রোগব্যাধি দেখা দেয়। বহু বছর (হাদীসের বর্ণনায় প্রায় ১৮ বছর) তিনি এই কঠিন অসুস্থতা ভোগ করেন। নিকটাত্মীয়রা দূরে সরে গেলেও কেবল তাঁর পূণ্যবতী স্ত্রী রহমত বিনতে ইফরায়ীম ছায়ার মতো সেবা দিয়ে যান।\n\nএত দীর্ঘ কষ্টেও আইয়ুব (আ.) কখনো আল্লাহর বিরুদ্ধে সামান্যতম অভিযোগ করেননি কিংবা ‘কেন আমার সাথে এমন হলো’ বলে অনুযোগ তোলেননি। শেষ পর্যন্ত আল্লাহর যিকির ও ইবাদতে বিঘ্ন ঘটার আশঙ্কা এবং স্ত্রীর কষ্ট দেখে তিনি অত্যন্ত বিনয়ের সাথে শুধু নিজের দুরবস্থা আর দয়ালু রবের করুণার কথা স্মরণ করে ছোট্ট দুটি দোয়া করেন (২১:৮৩ ও ৩৮:৪১)। তৎক্ষণাৎ আল্লাহ তাঁর দোয়া কবুল করে ভূমি থেকে শীতল ঝরনা প্রবাহিত করেন—যার পানিতে গোসল ও পান করার মাধ্যমে তিনি সম্পূর্ণ আরোগ্য লাভ করেন এবং পূর্বে যা হারিয়েছিলেন তার দ্বিগুণ ফিরে পান।',
    detailedBioEn:
      'Blessed originally with vast wealth, thriving orchards, many children, and radiant health, Prophet Ayyub (AS) was tested by Allah with the loss of his possessions, the passing of his children, and a prolonged debilitating illness lasting years. Abandoned by acquaintances, only his faithful wife stayed tirelessly by his side.\n\nThroughout years of pain, Ayyub (AS) never voiced a single complaint against Allah. Finally, fearing disruption to his remembrance of Allah and moved by his wife’s exhaustion, he murmured two brief, extraordinarily polite supplications (21:83 and 38:41). Allah immediately responded, commanding him to strike the earth for a cool healing spring, restoring his health completely and doubling his family and blessings.',
    duaWisdomBn:
      'আইয়ুব (আ.)-এর দু‘আ (‘রাব্বি ইন্নী মাসসানিয়াদ দুররু ওয়া আনতা আরহামুর রাহিমীন’) অসুস্থ ও বিপর্যস্ত হৃদয়ের জন্য আদবের এক বিস্ময়কর পাঠ। লক্ষ্য করুন: তিনি সরাসরি “আমাকে সুস্থ করে দিন” বলেও হুকুমের সুরে কিছু বলেননি; বরং কেবল নিজের অবস্থা (“আমাকে কষ্ট স্পর্শ করেছে”) এবং আল্লাহর সর্বশ্রেষ্ঠ গুণ (“আর আপনি তো পরম দয়ালুদের শ্রেষ্ঠ দয়ালু”) উল্লেখ করে সবকিছু দয়ালু রবের ওপর ছেড়ে দিয়েছেন। এটিই পূর্ণ তাওয়াক্কুল ও আত্মিক সূক্ষ্মতা।',
    duaWisdomEn:
      'Ayyub’s (AS) prayer (21:83) exhibits peak Prophetic refinement: rather than demanding relief, he simply stated his condition (“Adversity has touched me”) alongside Allah’s supreme attribute (“and You are the Most Merciful of the merciful”), trusting Ar-Rahman completely to decide the best timing and manner of relief.',
    keyLessonsBn: [
      'দীর্ঘস্থায়ী অসুস্থতা বা ক্ষতির সময় অভিযোগ নয়—বরং “আল্লাহ পরম দয়ালু” এই বিশ্বাস ধরে রাখাই আসল সবর।',
      'রোগ-শোকে শয়তান যেন ঈমান বা ইবাদত থেকে দূরে সরাতে না পারে, সেজন্য ৩৮:৪১-এর আশ্রয় ও শিফা চাওয়া সুন্নাত।',
      'সবরের পরীক্ষা শেষ হলে আল্লাহ বান্দাকে তার হারানো নিআমতের চেয়ে বহুগুণ উত্তম প্রতিদান দান করেন।',
    ],
    keyLessonsEn: [
      'True patience avoids complaining against Allah and leans quietly on His mercy.',
      'Seek physical and spiritual healing so illness never disrupts remembrance of Allah.',
      'After steadfast patience, Allah’s restoration exceeds what was lost.',
    ],
  },
  {
    id: 'shuayb',
    order: 8,
    nameBn: 'শুআইব (আ.)',
    nameEn: 'Shu‘ayb (AS)',
    nameAr: 'شعيب عليه السلام',
    titleBn: 'খত্বীবুল আম্বিয়া (নবীদের বাগ্মী বক্তা)',
    titleEn: 'Orator of the Prophets & Champion of Honest Trade',
    eraNationBn: 'মাদইয়ান ও আসহাবুল আইকাহ (উত্তর-পশ্চিম আরব) • মূসা (আ.)-এর শ্বশুর',
    eraNationEn: 'Madyan & People of the Wood • Father-in-law of Musa (AS)',
    keySurahsBn: 'সূরা আ‘রাফ ৭:৮৫–৯৩ • সূরা হূদ ১১:৮৪–৯৫ • সূরা আশ-শু‘আরা ২৬:১৭৬–১৮৯',
    keySurahsEn: 'Al-A‘raf 7:85–93 • Hud 11:84–95 • Ash-Shu‘ara 26:176–189',
    pagesLabel: 'সত্য ও ন্যায়ের অধ্যায়',
    themeBn: 'বাণিজ্যে সততা, সামাজিক সংশোধন ও হক্ব-বাতিলের ফয়সালার দু‘আ',
    themeEn: 'Honest commerce, moral reform & seeking Allah’s just decision',
    detailedBioBn:
      'অসাধারণ বাগ্মিতা, প্রজ্ঞা ও হৃদয়স্পর্শী বক্তৃতার কারণে আলিমগণ হযরত শুআইব (আ.)-কে “খত্বীবুল আম্বিয়া” (নবীদের প্রধান বক্তা) উপাধিতে ভূষিত করেছেন। তিনি আরবের উত্তর-পশ্চিম সীমান্তে মাদইয়ান ও আইকাহবাসীর নিকট প্রেরিত হন—যারা তাওহীদ অমান্য করার পাশাপাশি ব্যবসায় ওজনে কম দেওয়া, মাপে কারচুপি করা, রাস্তায় ছিনতাই ও জনসাধারণের সম্পদ আত্মসাৎ করার মতো সামাজিক অপরাধে লিপ্ত ছিল।\n\nশুআইব (আ.) তাদের স্পষ্ট ভাষায় অর্থনৈতিক ও নৈতিক শুদ্ধতার আহ্বান জানিয়ে বলেন: “আমি আমার সাধ্যমতো কেবল সংশোধনই করতে চাই; আর আমার তাওফীক একমাত্র আল্লাহরই পক্ষ থেকে” (হূদ ১১:৮৮)। কিন্তু অহংকারী নেতারা তাঁকে ও ঈমানদারদের দেশছাড়া করার বা তাঁদের পূর্বপুরুষের ভ্রান্ত ধর্মে জোর করে ফিরিয়ে নেওয়ার হুমকি দিলে তিনি দ্ব্যর্থহীন ঘোষণা দেন যে, মুমিন কখনো সত্যের পথ থেকে পিছু হটে না, এবং সত্য-মিথ্যার চূড়ান্ত মীমাংসার জন্য আল্লাহর দরবারে “রাব্বানাফতাহ বাইনানা...” (৭:৮৯) দোয়া করেন।',
    detailedBioEn:
      'Celebrated by scholars as Khatibul-Anbiya (Orator of the Prophets) for his compelling eloquence, Prophet Shu‘ayb (AS) was sent to the affluent merchants of Madyan and the Wood. Alongside idolatry, his society normalized cheating in weights and scales, defrauding consumers, and harassing travelers.\n\nAppealing passionately for moral and economic justice (“I only desire reform as much as I am able” — 11:88), Shu‘ayb (AS) faced ultimatums of exile unless he reverted to their corrupt ways. Refusing to compromise truth, he invoked Allah’s just verdict between the believers and their oppressors (7:89), after which a mighty tremor and day of shadow swept away the arrogant wrongdoers.',
    duaWisdomBn:
      'যখন কোনো সমাজ, কর্মস্থল বা প্রতিষ্ঠান থেকে সত্যনিষ্ঠ ও সৎ মানুষকে অন্যায়ভাবে কোণঠাসা করা হয়, অপবাদ দেওয়া হয় কিংবা দুর্নীতির সাথে আপস করার চাপ সৃষ্টি করা হয়—তখন শুআইব (আ.)-এর দু‘আ (‘আলা আল্লাহি তাওয়াক্কালনা; রাব্বানাফতাহ বাইনানা ওয়া বাইনা ক্বওমিনা বিল-হাক্কি...’) মানবিক প্রতিহিংসার বদলে সর্বশ্রেষ্ঠ ফয়সালাকারী আল্লাহর হাতে বিচার ছেড়ে দেওয়ার অনন্য শিক্ষা দেয়।',
    duaWisdomEn:
      'When truthful people are pressured to compromise ethics or threatened by corrupt majorities, Shu‘ayb’s (AS) prayer (7:89) anchors the heart in total reliance on Allah (“Upon Allah we have relied”) and asks Him—the Best of Deciders—to open the way of truth and justice.',
    keyLessonsBn: [
      'ইবাদতের পাশাপাশি ব্যবসা-বাণিজ্য ও ওজন-পরিমাপে সততা রক্ষা ইসলামের অপরিহার্য দাবি।',
      'কোনো বিপদ বা হুমকির মুখে নিজের নীতি ও ঈমান বিসর্জন দেওয়া মুমিনের জন্য অসম্ভব।',
      'সংঘাত বা জটিল পরিস্থিতিতে ব্যক্তিগত প্রতিশোধ নয়, বরং “আল্লাহই সর্বোত্তম মীমাংসাকারী” ভেবে তাঁর ওপর ভরসা করতে হয়।',
    ],
    keyLessonsEn: [
      'Financial honesty and fair dealing stand at the heart of prophetic reform.',
      'Never surrender faith or integrity under social or economic threats.',
      'Trust Allah, the Best of Judges, to settle disputes between truth and falsehood.',
    ],
  },
  {
    id: 'musa',
    order: 9,
    nameBn: 'মূসা (আ.)',
    nameEn: 'Musa (AS)',
    nameAr: 'موسى عليه السلام',
    titleBn: 'কালীমুল্লাহ ও সর্বাধিক উল্লিখিত উলুল আযম রাসূল',
    titleEn: 'Speaker with Allah & Most Mentioned Messenger in the Quran',
    eraNationBn: 'মিসর, মাদইয়ান ও সিনাই প্রান্তর • ১৩৬ বার কুরআনে উল্লিখিত',
    eraNationEn: 'Egypt, Madyan & Sinai • Mentioned 136 Times in the Quran',
    keySurahsBn: 'সূরা আ‘রাফ ৭:১০৩–১৬২ • সূরা ত্বোয়াহা ২০:৯–৯৮ • সূরা আল-কাসাস ২৮:৩–৪৬',
    keySurahsEn: 'Al-A‘raf 7:103–162 • Ta-Ha 20:9–98 • Al-Qasas 28:3–46',
    pagesLabel: 'নেতৃত্ব ও সাহসিকতার অধ্যায়',
    themeBn: 'তাওবা, হেদায়াত, অসহায় অবস্থায় রিজিক, মনোবল, বাগ্মিতা ও জালিম থেকে আশ্রয়',
    themeEn: 'Repentance, guidance, sustenance, courage, eloquence & protection from tyranny',
    detailedBioBn:
      'পবিত্র কুরআনে যে নবীর জীবনসংগ্রাম সবচেয়ে বিস্তারিতভাবে (১৩৬ বার) বর্ণিত হয়েছে, তিনি হলেন ‘কালীমুল্লাহ’ হযরত মূসা (আ.)। ফিরআউনের নির্মম শিশু-হত্যার যুগে জন্ম নিয়েও আল্লাহর কুদরতে সিন্দুকে ভেসে তিনি সেই ফিরআউনেরই প্রাসাদে লালিত-পালিত হন। যৌবনে এক কিবতীর অনিচ্ছাকৃত মৃত্যুর পর তাৎক্ষণিক তাওবা করে তিনি শূন্য হাতে পায়ে হেঁটে মিসর ত্যাগ করেন এবং মাদইয়ানের দিকে পথচলার সময় হিদায়াত ও রিযিকের জন্য আল্লাহর কাছে কাতর প্রার্থনা করেন (২৮:১৬–২৪)।\n\nতূর পর্বতে সরাসরি আল্লাহর কথোপকথন ও নবুওয়তের গুরুদায়িত্ব লাভের পর তিনি বক্ষ প্রশস্ততা, জিহ্বার জড়তা দূরীকরণ এবং নিজ ভাই হারূন (আ.)-কে সাহায্যকারী হিসেবে দেওয়ার জন্য ঐতিহাসিক দু‘আ করেন (২০:২৫–৩২; ২৮:৩৪)। লোহিত সাগর দ্বিখণ্ডিত করে বনী ইসরাঈলকে দাসত্ব থেকে মুক্ত করার পরও অবাধ্য জাতির গো-বৎস পূজা ও নানা আবদারের মাঝে তিনি বারবার নিজ ও জাতির ক্ষমা, রহমত এবং মূর্খদের আচরণ থেকে আল্লাহর আশ্রয় চেয়ে পথ দেখিয়েছেন।',
    detailedBioEn:
      'Mentioned 136 times across the Noble Quran, Prophet Musa (AS)—Kalimullah, the one to whom Allah spoke directly—was miraculously raised inside Pharaoh’s own palace before fleeing Egypt alone on foot after an unintended incident. In exile and utter poverty by the well of Madyan, his humble prayers earned immediate guidance, shelter, and livelihood.\n\nSummoned at Mount Tur to confront the greatest tyrant on earth, Musa (AS) taught humanity how to seek spiritual courage, ease in hard duties, clarity of speech, and righteous teamwork alongside his brother Harun (AS). Throughout leading Bani Israil across the parted sea and enduring their stubbornness in Sinai, his rich prayers reflect instant repentance, utter dependence on Allah, and fearless reliance before tyranny.',
    duaWisdomBn:
      'নবীদের মধ্যে সবচেয়ে বৈচিত্র্যময় পরিস্থিতির দু‘আ শিখিয়েছেন মূসা (আ.): (১) অপরাধের পর তাৎক্ষণিক অনুতাপ ও অপরাধীদের সহচর না হওয়ার শপথ (২৮:১৬–১৭); (২) বেকারত্ব, একাকীত্ব ও দারিদ্র্যের মুহূর্তে চাওয়ার অনবদ্য দোয়া ‘রাব্বি ইন্নী লিমা আনযালতা ইলাইয়্যা মিন খাইরিন ফাক্বীর’ (২৮:২৪); (৩) বক্তৃতা, পরীক্ষা ও বড় দায়িত্বের আগে ৪-অংশের দোয়া ‘রাব্বিশরাহ লী ছাদরী...’ (২০:২৫–২৮); এবং (৪) অহংকারী ক্ষমতাধরের হুমকির মুখে নির্ভীক আশ্রয় (৪০:২৭)।',
    duaWisdomEn:
      'Musa’s (AS) supplications map onto every real-world turning point: instant repentance paired with renouncing wrongdoers (28:16–17); turning poverty and loneliness into provision after helping others selflessly (28:24); praying for open-hearted courage, ease, and clear speech before daunting responsibilities (20:25–28); and standing fearless before arrogant tyrants (40:27).',
    keyLessonsBn: [
      'পরোপকার করার পর মানুষের কাছে প্রতিদান না চেয়ে আল্লাহর কাছে চাইলে (‘ইন্নী লিমা আনযালতা...’) রিজিক ও আশ্রয়ের পথ খুলে যায়।',
      'নিজের দুর্বলতা লুকিয়ে না রেখে আল্লাহর সামনে প্রকাশ করা এবং যোগ্য সহকর্মী চাওয়া (হারূন আ.) সফল নেতৃত্বের লক্ষণ।',
      'ক্ষমা চাওয়ার সাথে ভবিষ্যতে আর পাপ বা পাপীদের সহযোগী না হওয়ার দৃঢ় অঙ্গীকারই প্রকৃত তাওবা।',
    ],
    keyLessonsEn: [
      'After serving others without expecting reward, present your needs solely to Allah (28:24).',
      'Admitting personal limits and praying for capable, honest teammates strengthens every noble mission.',
      'True repentance joins seeking pardon with resolving never to assist wrongdoing.',
    ],
  },
  {
    id: 'dawud',
    order: 10,
    nameBn: 'দাঊদ (আ.) ও তালূত বাহিনী',
    nameEn: 'Dawud (AS) & Talut’s Faithful Band',
    nameAr: 'داود عليه السلام وجنود طالوت',
    titleBn: 'যবূরপ্রাপ্ত নবী, ন্যায়পরায়ণ বাদশাহ ও জালূত-বিজয়ী',
    titleEn: 'Recipient of Zabur, Righteous King & Conqueror of Jalut',
    eraNationBn: 'বায়তুল মাকদিস / ফিলিস্তিন • সুলাইমান (আ.)-এর পিতা',
    eraNationEn: 'Jerusalem / Palestine • Father of Sulaiman (AS)',
    keySurahsBn: 'সূরা বাকারা ২:২৪৬–২৫১ • সূরা আম্বিয়া ২১:৭৮–৮০ • সূরা ছোয়াদ ৩৮:১৭–২৬',
    keySurahsEn: 'Al-Baqarah 2:246–251 • Al-Anbiya 21:78–80 • Sad 38:17–26',
    pagesLabel: 'দৃঢ়তা ও বিজয়ের অধ্যায়',
    themeBn: 'অল্প শক্তি নিয়েও ধৈর্য, অবিচলতা ও সত্যের বিজয়ের দু‘আ',
    themeEn: 'Steadfastness, unshakeable resolve & victory despite small numbers',
    detailedBioBn:
      'জালিম সম্রাট জালূত যখন বনী ইসরাঈলকে স্বদেশ থেকে বিতাড়িত করে নির্যাতন চালাচ্ছিল, তখন নবী শামউঈল (আ.)-এর যুগে আল্লাহর পক্ষ থেকে সৎ ও জ্ঞানী সেনাপতি তালূতকে নেতৃত্ব দেওয়া হয়। নদীর পানির কঠিন পরীক্ষায় উত্তীর্ণ হয়ে মাত্র বদরী সাহাবীদের সমান (৩১৩ জন) খাঁটি মুমিন প্রকাণ্ড জালূত বাহিনীর মুখোমুখি দাঁড়ান। ভীত হয়ে অনেকে পিছিয়ে গেলেও দৃঢ় ঈমানদাররা ঘোষণা করেন—“আল্লাহর হুকুমে বহু ছোট দল বড় বাহিনীকে পরাজিত করেছে!”\n\nতখন সেই মুমিন বাহিনীর সাথে থাকা তরুণ হযরত দাঊদ (আ.) ও তাঁর সাথীরা ময়দানে দাঁড়িয়ে ঐতিহাসিক দু‘আ করেন: “হে আমাদের রব, আমাদের ওপর অঢেল ধৈর্য ঢেলে দিন, আমাদের পা-গুলোকে অটল রাখুন এবং কাফের জাতির বিরুদ্ধে আমাদের সাহায্য করুন” (সূরা বাকারা ২:২৫০)। এই দু‘আর বরকতে তরুণ দাঊদ (আ.) সাধারণ গুলতি-পাথর দিয়েই পরাক্রমশালী জালূতকে হত্যা করেন এবং পরবর্তীতে আল্লাহ তাঁকে যবূর কিতাব, নবুওয়ত, প্রজ্ঞা ও সুবিশাল ন্যায়বিচারপূর্ণ সাম্রাজ্য দান করেন।',
    detailedBioEn:
      'When the tyrant Jalut (Goliath) oppressed Bani Israil, Commander Talut led a small, purified band of devoted believers—numbering only around three hundred after a severe test at the river—against an overwhelming army. While the faint-hearted turned back, the true believers declared that small righteous bands often overcome vast hosts by Allah’s permission.\n\nStanding face to face with Jalut’s legions, Dawud (AS) and the faithful raised the immortal prayer of Quran 2:250: asking Allah to pour out patience upon them, plant their feet firm, and grant victory. With just a slingshot, young Dawud (AS) felled Jalut, and Allah later granted him the Zabur, prophethood, iron-shaping miracles, and just kingship.',
    duaWisdomBn:
      'সূরা বাকারার ২:২৫০ নম্বর দু‘আয় মুমিনদের বিজয়ের ৩টি ধাপ অত্যন্ত বিজ্ঞানসম্মতভাবে সাজানো হয়েছে: প্রথমে “আফরিগ আলাইনা ছাবরান” (অর্থাৎ মাথার ওপর থেকে প্রশান্তি ও ধৈর্য বর্ষণ করুন—যাতে বিপদের মুহূর্তে মন ঘাবড়ে না যায়); দ্বিতীয়ত “ওয়া ছাব্বিত আক্বদামানা” (পা দুটিকে মাটিতে গেড়ে অটল রাখুন—যাতে কেউ পলায়ন না করে); তৃতীয়ত বিজয় (“ওয়ানসুরনা আলাল ক্বওমিল কাফিরীন”)। আগে মানসিক দৃঢ়তা ও নৈতিক অটলতা, তারপরই আল্লাহর সাহায্য।',
    duaWisdomEn:
      'The three-step structure of Quran 2:250 reveals the spiritual sequence of triumph: first, pouring out overwhelming patience (“afrigh ‘alayna sabran”) to calm the heart; second, making one’s footsteps unshakeable against panic or retreat; and third, granting victory from Allah.',
    keyLessonsBn: [
      'সত্যের পথে সংখ্যা কম হলেও খাঁটি ঈমান, ধৈর্য ও ঐক্য থাকলে অসম্ভব জয়ও সম্ভব হয়।',
      'কঠিন পরীক্ষা, বিতর্ক বা জীবন-সংগ্রামে জয়ের আগেই মানসিক স্থিরতা (‘সবর’ ও ‘ছাবাত’) আল্লাহর কাছে চাইতে হয়।',
      'রাষ্ট্রক্ষমতা বা দক্ষতা লাভের পরও দাঊদ (আ.)-এর মতো একদিন পর পর রোযা, তাহাজ্জুদ ও ইস্তিগফারে অবিচল থাকা উচিত।',
    ],
    keyLessonsEn: [
      'Victory belongs not to vast numbers, but to purified hearts anchored in patience and Tawakkul.',
      'Before seeking success in any hardship, pray first for composure (sabr) and firm resolve.',
      'Honor great blessings—as Dawud (AS) did—with regular fasting, night prayer, and justice.',
    ],
  },
  {
    id: 'sulaiman',
    order: 11,
    nameBn: 'সুলাইমান (আ.)',
    nameEn: 'Sulaiman (AS)',
    nameAr: 'سليمان عليه السلام',
    titleBn: 'বিশাল সাম্রাজ্যের শোকরগুযার সম্রাট-নবী',
    titleEn: 'The Grateful Prophet-King Over Creation',
    eraNationBn: 'বায়তুল মাকদিস ও সমগ্র পৃথিবী • দাঊদ (আ.)-এর পুত্র',
    eraNationEn: 'Jerusalem & Global Sovereignty • Son of Dawud (AS)',
    keySurahsBn: 'সূরা আন-নামল ২৭:১৫–৪৪ • সূরা ছোয়াদ ৩৮:৩০–৪০ • সূরা সাবা ৩৪:১২–১৪',
    keySurahsEn: 'An-Naml 27:15–44 • Sad 38:30–40 • Saba 34:12–14',
    pagesLabel: 'ক্ষমতা ও শোকরিয়ার অধ্যায়',
    themeBn: 'অতুলনীয় ক্ষমতার মাঝেও বিনয়, শোকরিয়া ও নেককারদের সান্নিধ্যের দু‘আ',
    themeEn: 'Humility amidst vast sovereignty, deep gratitude & joining the righteous',
    detailedBioBn:
      'হযরত দাঊদ (আ.)-এর যোগ্য উত্তরসূরি হযরত সুলাইমান (আ.)-কে আল্লাহ তাআলা মানব ইতিহাসের এমন এক অদ্বিতীয় সাম্রাজ্য দান করেছিলেন, যা অন্য কাউকে দেওয়া হয়নি। বায়ুপ্রবাহ তাঁর আদেশে চলত, পশুপাখি ও পিঁপড়ার ভাষা তিনি বুঝতেন, জিন ও মানুষের বিশাল সুশৃঙ্খল বাহিনী তাঁর অধীনস্থ ছিল এবং গলিত তামার প্রস্রবণ তাঁর জন্য প্রবাহিত করা হয়েছিল।\n\nএত অভাবনীয় ক্ষমতা পেয়েও তাঁর হৃদয়ে বিন্দুমাত্র অহংকার স্থান পায়নি। এক দিন বিশাল সেনাবাহিনী নিয়ে পিঁপড়াদের উপত্যকা অতিক্রম করার সময় একটি ক্ষুদ্র পিঁপড়ার সতর্কবাণী শুনে তিনি মুচকি হাসেন এবং তৎক্ষণাৎ আল্লাহর দরবারে ৪-অংশের অসাধারণ শোকরিয়ার দু‘আ করেন (২৭:১৯)। আরেকবার অশ্ব-প্রেমে আসরের ইবাদতে সামান্য বিচ্যুতির আশঙ্কায় নিজের সব প্রিয় ঘোড়া আল্লাহর রাস্তায় কুরবানী করে ক্ষমা চান এবং এমন এক রাজত্ব কামনা করেন যা একমাত্র আল্লাহর নিদর্শন হিসেবে প্রতিষ্ঠিত থাকে (৩৮:৩৫)—আর আল্লাহ সেই দোয়াও কবুল করেন।',
    detailedBioEn:
      'Inheriting wisdom and kingship from his father Dawud (AS), Prophet Sulaiman (AS) was granted an unmatched dominion over winds, jinn, birds, and human armies. Yet immense power never bred arrogance in his heart.\n\nWhen his vast army marched past the Valley of the Ants and he overheard a tiny ant warning its colony, Sulaiman (AS) smiled gently and raised one of the Quran’s noblest prayers of humility (27:19): asking for gratitude on behalf of himself and his parents, ability to do deeds pleasing to Allah, and entry into Paradise among the righteous purely by Allah’s mercy. Likewise, after sacrificing his beloved horses lest they distract him from Allah’s remembrance, he sought forgiveness and a unique kingdom solely in service of Tawhid (38:35).',
    duaWisdomBn:
      'সুলাইমান (আ.)-এর দু‘আ (২৭:১৯) ক্ষমতাবান ও সফল মানুষদের জন্য শ্রেষ্ঠ প্রতিষেধক: “রাব্বি আওযি‘নী আন আশকুরা নি‘মাতাকাল লাতী আন‘আমতা আলাইয়্যা ওয়া আলা ওয়ালিদাইয়্যা...”। এখানে তিনি কেবল নিজের ওপর নয়, বরং মাতা-পিতার ওপর প্রদত্ত নিআমতের শোকরিয়া আদায়ের তাওফীকও চেয়েছেন এবং শেষে বলেছেন—“আমার নিজের আমল দিয়ে নয়, বরং আপনার রহমতে আমাকে সৎ বান্দাদের অন্তর্ভুক্ত করুন!” ক্ষমতার শিখরে থেকেও নিজের আমলকে তুচ্ছ মনে করা নবুওয়তি বিনয়ের চূড়ান্ত দৃষ্টান্ত।',
    duaWisdomEn:
      'Sulaiman’s (AS) supplication in 27:19 is the antidote to pride at the height of wealth or authority: seeking the inner discipline to be grateful for blessings upon both oneself and one’s parents, performing deeds Allah loves, and entering the company of the righteous not by entitlement, but “by Your mercy.”',
    keyLessonsBn: [
      'ক্ষমতা, অর্থ বা জ্ঞান বাড়ার সাথে সাথে বিনয় ও কৃতজ্ঞতা আরও বাড়তে হবে—ক্ষুদ্র সৃষ্টির প্রতিও দয়াশীল হতে হবে।',
      'ইবাদতের চেয়ে কোনো প্রিয় শখ বা সম্পদ বড় হয়ে উঠলে আল্লাহর সন্তুষ্টির জন্য তা ত্যাগ করতে দ্বিধা করা উচিত নয়।',
      'নেক আমল করার পরও জান্নাত প্রত্যাশা করতে হবে নিজের গর্বের জোরে নয়, বরং “বিরাহমাতিকা”—আল্লাহর রহমতে।',
    ],
    keyLessonsEn: [
      'Growing power or wealth must produce deeper humility and care even for the smallest creatures.',
      'Never let worldly passions outshine prayer and remembrance of Allah.',
      'Hope for entry among the righteous through Allah’s mercy, not self-righteousness.',
    ],
  },
  {
    id: 'yunus',
    order: 12,
    nameBn: 'ইউনুস (আ.)',
    nameEn: 'Yunus (AS)',
    nameAr: 'يونس عليه السلام',
    titleBn: 'যুন-নূন (মাছওয়ালা নবী) ও আয়াত-ই-কারীমার প্রবক্তা',
    titleEn: 'Dhun-Nun & Teacher of the Great Prayer of Distress',
    eraNationBn: 'নীনাওয়া (বর্তমান মসুল, ইরাক) • একমাত্র জাতি যারা আযাব দেখে তাওবা করেছিল',
    eraNationEn: 'Nineveh (Modern Mosul, Iraq) • Whose Entire Nation Repented',
    keySurahsBn: 'সূরা আম্বিয়া ২১:৮৭–৮৮ • সূরা ছাফফাত ৩৭:১৩৯–১৪৮ • সূরা ইউনুস ১০:৯৮',
    keySurahsEn: 'Al-Anbiya 21:87–88 • As-Saffat 37:139–148 • Yunus 10:98',
    pagesLabel: 'সংকট ও মুক্তির অধ্যায়',
    themeBn: 'তিন স্তরের অন্ধকারে তাওহীদ, তাসবীহ ও আত্মসমালোচনার অদ্বিতীয় দু‘আ',
    themeEn: 'Tawhid, glorification & self-critique in the deepest darkness',
    detailedBioBn:
      'ইরাকের নীনাওয়া শহরের লক্ষ মানুষের নিকট প্রেরিত হয়েছিলেন হযরত ইউনুস (আ.)। দীর্ঘ দাওয়াতের পরও জাতি অবাধ্য থাকায় তিনি আল্লাহর স্পষ্ট অনুমতির অপেক্ষা না করেই আযাবের সতর্কবার্তা দিয়ে শহর ত্যাগ করেন। তাঁর চলে যাওয়ার পর আকাশে আযাবের কালো মেঘ দেখে পুরো নীনাওয়াবাসী আন্তরিকভাবে তাওবা করে এবং আল্লাহ ইতিহাসের একমাত্র দৃষ্টান্ত হিসেবে তাদের আযাব ক্ষমা করে দেন (১০:৯৮)।\n\nএদিকে ইউনুস (আ.) এক উত্তাল সমুদ্রে জাহাজে উঠলে ঝড়ের কবলে লটারিতে তাঁর নাম আসে এবং তাঁকে সাগরে নিক্ষেপ করা হয়। এক বিশাল তিমি মাছ আল্লাহর হুকুমে তাঁকে অক্ষত গিলে ফেলে। রাতের অন্ধকার, গভীর সমুদ্রের অন্ধকার এবং মাছের পেটের অন্ধকার—এই তিন স্তরের ঘোর অমানিশার ভেতরে বসেও তিনি হতাশ হননি; বরং অনন্য এক কালেমায় আল্লাহর দরবারে ডেকে ওঠেন: “লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নী কুনতু মিনায যোয়ালিমীন!” আল্লাহ তাৎক্ষণিক ডাকে সাড়া দিয়ে তাঁকে তীরে নিরাপদে ফিরিয়ে দেন এবং কিয়ামত পর্যন্ত সকল মুমিনের জন্য এ দোয়া কবুলের সুসংবাদ ঘোষণা করেন (২১:৮৮)।',
    detailedBioEn:
      'Sent to over a hundred thousand residents of Nineveh, Prophet Yunus (AS) departed his city after persistent rejection without awaiting Allah’s explicit permission—while his people miraculously repented upon seeing signs of punishment and were spared. Boarding a tempest-tossed ship, Yunus (AS) was cast into the sea after drawing lots and swallowed whole by a giant whale.\n\nTrapped inside three layers of utter darkness—the night, the ocean depths, and the whale’s belly—Yunus (AS) neither despaired nor complained. Instead, he called out in pure Tawhid, glorification, and humble self-criticism (21:87). Allah immediately rescued him, healed him under a gourd plant, and promised to save every sincere believer who prays with those same words (21:88).',
    duaWisdomBn:
      '‘আয়াত-ই-কারীমা’ (২১:৮৭)-এর তিনটি বাক্যে দুঃখ-সংকট থেকে মুক্তির পূর্ণ বিজ্ঞান নিহিত: (১) “লা ইলাহা ইল্লা আনতা” (তাওহীদ—আপনি ছাড়া কেউ উদ্ধারের ক্ষমতা রাখে না); (২) “সুবহানাকা” (তাসবীহ—আপনি সব অবিচার ও ত্রুটি থেকে পবিত্র, আমার ওপর কোনো জুলুম করেননি); (৩) “ইন্নী কুনতু মিনায যোয়ালিমীন” (তাওবা—বিপদ আমারই ভুলের ফল)। রাসূলুল্লাহ (ﷺ) বলেছেন, যেকোনো মুসলিম যেকোনো বিপদে এ দু‘আ করলে আল্লাহ অবশ্যই তা কবুল করেন (জামে তিরমিযী হা/৩৫০৫)।',
    duaWisdomEn:
      'The three clauses of Dua Yunus (21:87) form a spiritual diamond: absolute Tawhid (“There is no deity except You”), praising Allah’s perfection (“Glory be to You—Your decree is never unjust”), and candid self-accountability (“Indeed, I have been of the wrongdoers”). Authentic Hadith (Tirmidhi 3505) guarantees Allah answers the believer who calls upon Him with these words in distress.',
    keyLessonsBn: [
      'পৃথিবীর সমস্ত দুয়ার বন্ধ মনে হলেও “লা ইলাহা ইল্লা আনতা সুবহানাকা...”-এর দুয়ার কখনো বন্ধ হয় না।',
      'বিপদ এলে আল্লাহ বা অন্যকে দোষারোপ না করে নিজের ভুলের জন্য ইস্তিগফার করলে আসমান থেকে সাহায্য আসে।',
      'হতাশা ও মানসিক অবসাদ (‘গাম্ম’) দূর করার জন্য আল্লাহ নিজেই এই দোয়াকে “ওকাযালিকা নুনজিল মু’মিনীন” বলে ঘোষণা করেছেন।',
    ],
    keyLessonsEn: [
      'No darkness—physical, financial, or emotional—is too deep for Allah’s rescue.',
      'Replace bitterness during trials with praise of Allah and honest self-reflection.',
      'Allah Himself guarantees relief from crushing sorrow through this blessed invocation (21:88).',
    ],
  },
  {
    id: 'zakariyya',
    order: 13,
    nameBn: 'যাকারিয়্যা (আ.)',
    nameEn: 'Zakariyya (AS)',
    nameAr: 'زكريا عليه السلام',
    titleBn: 'বার্ধক্যে অটল আশাবাদ ও নেক সন্তানের জন্য গোপন মুনাজাতকারী নবী',
    titleEn: 'Model of Hopeful Whispered Prayer & Seeking Pious Offspring',
    eraNationBn: 'বায়তুল মাকদিস (জেরুজালেম) • ইয়াহইয়া (আ.)-এর পিতা ও মারইয়াম (আ.)-এর অভিভাবক',
    eraNationEn: 'Jerusalem (Baytul Maqdis) • Father of Yahya (AS) & Guardian of Maryam (AS)',
    keySurahsBn: 'সূরা আলে ইমরান ৩:৩৭–৪১ • সূরা মারইয়াম ১৯:২–১১ • সূরা আম্বিয়া ২১:৮৯–৯০',
    keySurahsEn: 'Aal-Imran 3:37–41 • Maryam 19:2–11 • Al-Anbiya 21:89–90',
    pagesLabel: 'আশা ও উত্তরাধিকারের অধ্যায়',
    themeBn: 'নিঃসন্তান অবস্থায় ও বৃদ্ধ বয়সে অসম্ভবের আশায় চুপিচুপি দু‘আ ও নেক সন্তান লাভ',
    themeEn: 'Quiet heartfelt supplication in old age & blessing of righteous offspring',
    detailedBioBn:
      'বায়তুল মাকদিসের সম্মানিত ইমাম ও নবী হযরত যাকারিয়্যা (আ.) ছিলেন হযরত মারইয়াম (আ.)-এর তত্ত্বাবধায়ক। বৃদ্ধ বয়সে পৌঁছে যাওয়া সত্ত্বেও তাঁর ও তাঁর স্ত্রীর কোনো সন্তান ছিল না; হাড়গুলো দুর্বল হয়ে পড়েছিল, মাথা শুভ্র কেশে ঢেকে গিয়েছিল এবং স্ত্রী ছিলেন নিঃসন্তান। চিকিৎসাবিজ্ঞান ও প্রাকৃতিক নিয়মের দৃষ্টিতে সন্তান লাভের কোনো সম্ভাবনাই তখন অবশিষ্ট ছিল না।\n\nকিন্তু একদিন তিনি যখন মিহরাবে গিয়ে দেখলেন—অসময়েও আল্লাহ তাআলা হযরত মারইয়াম (আ.)-কে তাজা জান্নাতি ফলমূল দিয়ে রিজিক দিচ্ছেন, তখনই তাঁর অন্তরে দৃঢ় বিশ্বাস জাগ্রত হলো: যিনি মৌসুম ছাড়া ফল দিতে পারেন, তিনি বৃদ্ধ বয়সেও সন্তান দিতে পারেন! মিহরাবের নিভৃত কোণে তিনি চুপিচুপি ডাক দিয়ে উঠলেন—“হে রব, আমাকে আপনার পক্ষ থেকে পবিত্র ও সৎ উত্তরসূরি দান করুন!” (৩:৩৮; ১৯:৪–৬; ২১:৮৯)। আল্লাহ তৎক্ষণাৎ ফেরেশতাদের মাধ্যমে হযরত ইয়াহইয়া (আ.)-এর মতো অতুলনীয় নবী-সন্তানের সুসংবাদ দান করেন এবং তাঁর তাড়াহুড়ো করে নেক কাজের প্রতিযোগিতার ভূয়সী প্রশংসা করেন।',
    detailedBioEn:
      'Caretaker of Lady Maryam (AS) at Baytul Maqdis, Prophet Zakariyya (AS) reached frail old age—his bones weakened, hair white, and his wife barren—with no human hope of having an heir to carry the prophetic legacy.\n\nYet upon witnessing out-of-season fruits provided miraculously by Allah in Maryam’s sanctuary, faith sparked inside his heart: the One who creates fruit out of season can surely grant a child in old age. Whispering softly in private (“nida’an khafiyya” — 19:3), he prayed sincerely for an heir pleasing to Allah. Immediately Allah answered, healing his wife’s barrenness and blessing them with Prophet Yahya (AS).',
    duaWisdomBn:
      'যাকারিয়্যা (আ.)-এর তিনটি দু‘আ (৩:৩৮, ১৯:৪–৬, ২১:৮৯) নিঃসন্তান দম্পতি ও যেকোনো ‘অসম্ভব’ অবস্থায় পতিত মানুষের জন্য মহৌষধ। প্রথম শিক্ষা: দু‘আ হবে নীরব ও আন্তরিক (“নিদাআন খাফিয়্যা”—১৯:৩), এবং যুক্তি ছাড়িয়ে “আমি আপনাকে ডেকে কখনো ব্যর্থকাম হইনি” (১৯:৪)—এই সুধারণা রাখা। দ্বিতীয় শিক্ষা: তিনি শুধু সন্তান চাননি, বরং চেয়েছেন “যুররিয়্যাতান ত্বয়্যিবাহ” (পবিত্র ও নেককার সন্তান) এবং “রাব্বিরজআহু রাদ্বিয়্যা” (যেন সে আপনার সন্তুষ্টিপ্রাপ্ত হয়)—অর্থাৎ সন্তান চাওয়ার উদ্দেশ্য ছিল দ্বীন ও আদর্শের ধারাবাহিকতা রক্ষা।',
    duaWisdomEn:
      'Zakariyya’s (AS) whispered prayers teach two secrets of answered dua: never measure Allah’s power by human biology or deadlines (“I have never been unblessed in supplicating to You” — 19:4), and ask specifically for righteous, Allah-pleasing children (3:38, 19:6) rather than worldly pride.',
    keyLessonsBn: [
      'বয়স, রোগ বা পরিস্থিতি যতই অসম্ভব মনে হোক—আল্লাহর দরবারে ‘অসম্ভব’ বলে কিছু নেই।',
      'নিভৃতে, চুপিচুপি এবং মন ভেঙে আল্লাহর সাথে কথা বলার (‘নিদাআন খাফিয়্যা’) বিশেষ মূল্য রয়েছে।',
      'নেক কাজে দ্রুত অগ্রসর হওয়া এবং আশা ও ভয় নিয়ে দু‘আ করাই যাকারিয়্যা (আ.)-এর পরিবারের কবুলিয়তের রহস্য (২১:৯০)।',
    ],
    keyLessonsEn: [
      'No biological or worldly barrier can restrict Allah’s decree when a servant asks with certainty.',
      'Private, whispered supplications carry profound sincerity before Allah (19:3).',
      'Racing to good deeds and praying with both hope and humility invite swift divine response (21:90).',
    ],
  },
  {
    id: 'isa',
    order: 14,
    nameBn: 'ঈসা (আ.)',
    nameEn: 'Isa (AS)',
    nameAr: 'عيسى عليه السلام',
    titleBn: 'রূহুল্লাহ, ইঞ্জীলপ্রাপ্ত ও চতুর্থ উলুল আযম রাসূল',
    titleEn: 'Ruhullah, Bearer of the Injil & Fourth Ulul-Azm',
    eraNationBn: 'ফিলিস্তিন (বাইতুল্লাহম ও নাসিরাহ) • পিতা ছাড়াই অলৌকিক জন্ম',
    eraNationEn: 'Palestine • Miraculous Birth Without a Father',
    keySurahsBn: 'সূরা আলে ইমরান ৩:৪৫–৫৯ • সূরা আল-মায়েদাহ ৫:১১০–১১৮ • সূরা মারইয়াম ১৯:১৬–৩৬',
    keySurahsEn: 'Aal-Imran 3:45–59 • Al-Maidah 5:110–118 • Maryam 19:16–36',
    pagesLabel: 'বরকত ও তাওহীদের অধ্যায়',
    themeBn: 'অতুলনীয় রিজিক, ঈমানের দৃঢ়তা, কৃতজ্ঞতা ও পবিত্র তাওহীদের সাক্ষ্য',
    themeEn: 'Heavenly sustenance, steadfast Iman, gratitude & pure Tawhid',
    detailedBioBn:
      'বনী ইসরাঈলের সর্বশেষ নবী ও চতুর্থ ‘উলুল আযম’ রাসূল হলেন হযরত ঈসা ইবনে মারইয়াম (আ.)। আল্লাহর কুদরতে “কুন” বাণীতে পিতা ব্যতীত সতী-সাধ্বী মাতা মারইয়াম (আ.)-এর গর্ভে তাঁর অলৌকিক জন্ম হয় এবং দোলনায় শুয়েই শিশু অবস্থায় তিনি নিজের নবুওয়ত ও মাতার পবিত্রতার ঘোষণা দেন (সূরা মারইয়াম ১৯:৩০)। আল্লাহ তাঁকে ইঞ্জীল কিতাব এবং আল্লাহর হুকুমে জন্ম-অন্ধ ও কুষ্ঠরোগী সুস্থ করা এবং মৃতকে জীবিত করার মতো অনন্য মু‘জিযা দান করেন।\n\nএকদিন তাঁর হাওয়ারী (একনিষ্ঠ সহচর)-রা অনুরোধ জানাল যেন তাদের অন্তর প্রশান্ত হওয়ার জন্য এবং মানুষের ঈদ-আনন্দের নিদর্শন হিসেবে আকাশ থেকে খাবারভর্তি ‘মায়েদাহ’ (খাদ্যের দস্তরখান) অবতীর্ণ হয়। তখন ঈসা (আ.) তাদেরকে আল্লাহর তাকওয়া অবলম্বন করার পরামর্শ দিয়ে একটি সুন্দর দোয়া করেন—“হে আল্লাহ, আমাদের প্রতিপালক! আকাশ থেকে আমাদের ওপর খাদ্য-সম্ভার অবতীর্ণ করুন, যাতে তা আমাদের পূর্ববর্তী ও পরবর্তীদের জন্য আনন্দের দিন (‘ঈদ’) ও আপনার পক্ষ থেকে নিদর্শন হয়, এবং আমাদের রিজিক দান করুন—কেননা আপনিই সর্বোত্তম রিজিকদাতা” (সূরা মায়েদাহ ৫:১১৪)।',
    detailedBioEn:
      'The final prophet sent to Bani Israil and fourth of the Ulul-Azm Messengers, Prophet Isa ibn Maryam (AS) was born miraculously without a father by Allah’s command and spoke from the cradle declaring himself a humble servant and prophet of Allah (19:30). Given the Injil and extraordinary miracles by Allah’s permission, he tirelessly called his people back to pure Tawhid.\n\nWhen his disciples asked whether Allah could send down a celestial table spread with food (Al-Ma’idah) to reassure their hearts and commemorate the day, Isa (AS) cautioned them to fear Allah and then raised the graceful supplication of 5:114—asking for provision that becomes a celebration of gratitude (“Eid”) and a clear sign, affirming Allah as the Best of Providers.',
    duaWisdomBn:
      'ঈসা (আ.)-এর ‘মায়েদাহ’র দু‘আয় (৫:১১৪) রিজিক ও আনন্দকে ইবাদতের সাথে জুড়ে দেওয়ার অসাধারণ দর্শন রয়েছে। তিনি দু’টি নামে আল্লাহকে ডাকেন—“আল্লাহুম্মা রাব্বানা”—অর্থাৎ সব কিছুর উপাস্য ও লালনপালনকারী। এরপর এমন বরকতময় হালাল রিজিক চান, যা শুধু ক্ষুধা নিবারণই করবে না বরং সমগ্র সমাজ ও প্রজন্মের জন্য আনন্দের উপলক্ষ (‘ঈদান লি-আউওয়ালিনা ওয়া আখিরিনা’) এবং আল্লাহর কুদরতের সাক্ষী হয়ে থাকবে—অর্থাৎ ভোগবিলাস নয়, কৃতজ্ঞতা ও ঈমান বৃদ্ধির মাধ্যম।',
    duaWisdomEn:
      'Isa’s (AS) prayer in 5:114 elevates daily sustenance into spiritual gratitude: invoking Allah with both “Allahumma” and “Rabbana,” he asks for provision that serves not selfish luxury, but a joyful sign of Allah’s mercy uniting both present and future generations in worship.',
    keyLessonsBn: [
      'হালাল রিজিক ও আনন্দ-উৎসব (‘ঈদ’) আল্লাহর নিদর্শন স্মরণ ও শোকরিয়া আদায়ের মাধ্যম হওয়া উচিত।',
      'নিজে কোনো মু‘জিযা বা সাফল্য অর্জন করলেও ঈসা (আ.)-এর মতো তা নিজের কৃতিত্ব নয়, বরং একমাত্র আল্লাহর হুকুম (“বি-ইযনিল্লাহ”) বলে স্বীকার করতে হবে।',
      'দু‘আর শেষে আল্লাহকে “খাইরুর রাযিক্বীন” (সর্বোত্তম রিজিকদাতা) বলে স্মরণ করলে রিজিক নিয়ে দুশ্চিন্তা দূর হয়।',
    ],
    keyLessonsEn: [
      'Lawful provision and joyous celebration should strengthen awareness of Allah and gratitude.',
      'All blessings and achievements happen solely “by Allah’s permission,” never human pride.',
      'Ending financial prayers by affirming Allah as “the Best of Providers” cures anxiety.',
    ],
  },
  {
    id: 'muhammad',
    order: 15,
    nameBn: 'মুহাম্মাদ (ﷺ)',
    nameEn: 'Muhammad (SAW)',
    nameAr: 'محمد ﷺ',
    titleBn: 'খাতামুন নাবিয়্যীন, রাহমাতুল্লিল আলামীন ও সর্বশ্রেষ্ঠ রাসূল',
    titleEn: 'Seal of the Prophets & Mercy to All Worlds',
    eraNationBn: 'মক্কা ও মদীনা • সমগ্র মানব ও জিন জাতির চিরন্তন রাসূল',
    eraNationEn: 'Makkah & Madinah • Final Messenger to All Humanity',
    keySurahsBn: 'সূরা আল-ইসরা ১৭:৮০ • সূরা ত্বোয়াহা ২০:১১৪ • সূরা আল-মুমিনূন ২৩:৯৩–১১৮',
    keySurahsEn: 'Al-Isra 17:80 • Ta-Ha 20:114 • Al-Mu’minun 23:93–118',
    pagesLabel: 'সর্বশেষ ও পরিপূর্ণ অধ্যায়',
    themeBn: 'উপকারী জ্ঞান বৃদ্ধি, সত্য-প্রবেশ ও প্রস্থান, শয়তানের কুমন্ত্রণা থেকে আশ্রয় ও মাগফিরাত',
    themeEn: 'Beneficial knowledge, honored entry/exit, refuge from Shaytan & mercy',
    detailedBioBn:
      'সমগ্র সৃষ্টির জন্য রহমত এবং নবুওয়তের সিলমোহর (‘খাতামুন নাবিয়্যীন’) হযরত মুহাম্মাদ মুস্তফা (ﷺ)-এর মাধ্যমে আল্লাহ তাআলা দ্বীন ইসলামকে চিরকালের জন্য পূর্ণতা দান করেছেন। মক্কায় দীর্ঘ ১৩ বছরের অমানুষিক নির্যাতন, সামাজিক বয়কট, তায়েফে প্রস্তরাঘাত এবং অবশেষে প্রাণপ্রিয় মাতৃভূমি ছেড়ে মদীনায় হিজরত—প্রতিটি ঐতিহাসিক সন্ধিক্ষণে আল্লাহ তাআলা সরাসরি কুরআনের আয়াতে তাঁকে দু‘আ শিক্ষা দিয়েছেন।\n\nমদীনায় হিজরতের প্রাক্কালে তাঁকে শেখানো হয়েছে মর্যাদাপূর্ণ প্রবেশ ও প্রস্থানের দোয়া (১৭:৮০)। ওহীর গভীরতা ও বোধগম্যতা বাড়াতে একমাত্র জিনিস হিসেবে ‘জ্ঞান বৃদ্ধি’র দোয়া শেখানো হয়েছে—“রাব্বি যিদনী ইলমা” (২০:১১৪)। আবার অবিশ্বাসী জাতির আসন্ন আযাব, প্রতিপক্ষের কটূক্তি এবং শয়তানের সূক্ষ্ম কুমন্ত্রণা থেকে বাঁচতে তাঁকে শেখানো হয়েছে নম্রতা, ক্ষমা এবং শয়তানের উপস্থিতি থেকে পানাহ চাওয়ার পূর্ণাঙ্গ কুরআনিক দোয়াসমূহ (২১:১১২, ২৩:৯৪, ২৩:৯৭–৯৮, ২৩:১১৮)।',
    detailedBioEn:
      'As the Seal of the Prophets and Mercy to All Creation, Prophet Muhammad (SAW) perfected the final revelation across Makkah and Madinah through twenty-three years of trials, boycotts, migration, and historic triumph. At every pivotal juncture, Allah revealed specific Quranic prayers directly onto his blessed tongue.\n\nBefore migrating from Makkah to Madinah, he was taught to ask for truthful entry, truthful exit, and empowering authority (17:80). To deepen understanding of revelation, he was commanded to pray for one increase alone: beneficial knowledge (“Rabbi zidni ‘ilma” — 20:114). And when confronting hostility or unseen spiritual whispers, he was instructed to seek refuge from falling among wrongdoers, repel evil whispers of devils, and close every plea with forgiveness and mercy (23:94, 97–98, 118).',
    duaWisdomBn:
      'শেষনবী (ﷺ)-কে আল্লাহ কুরআনে যে দু‘আগুলো শিখিয়েছেন তা আমাদের দৈনন্দিন জীবনের শ্রেষ্ঠ গাইডলাইন: (১) কোনো কিছুতে বাড়তি চাইতে হলে তা হলো ইলম বা জ্ঞান (“রাব্বি যিদনী ইলমা”—২০:১১৪), কারণ প্রকৃত জ্ঞানই মানুষকে আল্লাহর নিকটবর্তী করে; (২) নতুন শহর, চাকরি, ঘর বা কাজে প্রবেশ ও প্রস্থানের সময় সত্যতা ও সাহায্য (‘সুলত্বানান নাসীরা’—১৭:৮০) চাওয়া; (৩) শয়তান যেন পাশে এসেও বসতে না পারে, সেজন্য ‘আ‘ঊযু বিকা মিন হামাযাতিশ শায়াত্বীন...’ (২৩:৯৭–৯৮) পড়া; এবং (৪) সকল দোয়ার সারসংক্ষেপ “রাব্বিগফির ওয়ারহাম ওয়া আনতা খাইরুর রাহিমীন” (২৩:১১৮)।',
    duaWisdomEn:
      'The Quranic prayers taught directly to Prophet Muhammad (SAW) anchor everyday Muslim life: praying exclusively for growth in beneficial knowledge (20:114); seeking sincere beginnings, peaceful departures, and divine support in every transition (17:80); barring the presence and whispers of devils from one’s heart (23:97–98); and summarizing all needs in seeking Allah’s pardon and mercy (23:118).',
    keyLessonsBn: [
      'দুনিয়ার আর কোনো সম্পদ নয়—কুরআনে নবী (ﷺ)-কে কেবল “জ্ঞান বৃদ্ধির” জন্যই দোয়া করতে আদেশ করা হয়েছে (২০:১১৪)।',
      'নতুন বাড়ি, অফিস, ভ্রমণ বা প্রকল্পে প্রবেশ ও বিদায়ের সময় সূরা বনী ইসরাঈলের ১৭:৮০ দোয়া পড়া সুন্নাত।',
      'রাগ, অশান্তি বা ওয়াসওয়াসার মুহূর্তে ২৩:৯৭–৯৮ পড়ে শয়তানের উপস্থিতি থেকেই আল্লাহর আশ্রয় নিতে হয়।',
    ],
    keyLessonsEn: [
      'True knowledge is the sole increase Allah commanded His Messenger to pray for (20:114).',
      'Begin and conclude every life transition—work, travel, or home—with Quran 17:80.',
      'Guard mental peace against negative whispers and anger by reciting Quran 23:97–98.',
    ],
  },
];
