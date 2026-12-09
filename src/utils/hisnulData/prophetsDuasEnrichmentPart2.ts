import type { DuaCategory, ProphetDuaId } from '../../types';

export interface ProphetDuaEnrichmentExtra {
  prophetId: ProphetDuaId;
  prophetOrder: number;
  pronunciationBn: string;
  extraSecondaryCategories?: DuaCategory[];
  extraVirtueBn?: string;
  extraVirtueEn?: string;
  extraBenefitsBn?: string[];
  extraBenefitsEn?: string[];
}

export const PROPHETS_DUAS_ENRICHMENT_PART2: Record<string, ProphetDuaEnrichmentExtra> = {
  // ---- NUH (AS) EXTRA DUAS ----
  gtaf_278: {
    prophetId: 'nuh',
    prophetOrder: 1,
    pronunciationBn: 'বিসমিল্লাহি মাজরেহা ওয়া মুরসাহা; ইন্না রাব্বী লাগাফূরুর রাহীম।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা হূদ ১১:৪১): যখন প্রলয়ঙ্করী প্লাবনের উত্তাল ঢেউয়ের মধ্যে নূহ (আ.)-এর বিশাল নৌযান ভাসতে শুরু করে, তখন যাত্রীরা যেন জাহাজের শক্তির ওপর নয় বরং একমাত্র আল্লাহর নামের বরকতের ওপর নির্ভর করে—সেজন্য তিনি ‘বিসমিল্লাহি মাজরেহা ওয়া মুরসাহা’ (এর গতি ও স্থিতি উভয়ই আল্লাহর নামে) পাঠ করে আরোহণ করেন। প্রতিটি যাত্রা, গাড়ি বা নৌভ্রমণে এটি আমাদের নিরাপদ সফরের কুরআনিক আদর্শ।',
    extraVirtueEn:
      'Deep Context (11:41): As the Ark prepared to sail across mountains of floodwater, Prophet Nuh (AS) anchored every passenger’s trust in Allah—invoking Allah’s name over both its sailing (“majreha”) and docking (“mursaha”), then reminding them that safety rests on the Most Forgiving, Most Merciful.',
    extraBenefitsBn: [
      'গাড়ি, ট্রেন, নৌকা বা বিমানে ওঠার সময় নিয়মিত পাঠ করলে আল্লাহর নামে যাত্রা শুরু ও নিরাপদ সমাপ্তির বরকত লাভ হয়।',
    ],
    extraBenefitsEn: [
      'Invoking Allah’s name over both departure and arrival sanctifies every modern journey.',
    ],
  },
  gtaf_297: {
    prophetId: 'nuh',
    prophetOrder: 5,
    pronunciationBn: 'রাব্বি আনযিলনী মুনযালাম মুবারাকাওঁ ওয়া আনতা খাইরুল মুনযিলীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা মু’মিনূন ২৩:২৯): প্লাবন-পরবর্তী সম্পূর্ণ নতুন ও শূন্য পৃথিবীতে পা রাখার আগে নূহ (আ.) কেবল ‘নিরাপদ’ স্থান নয়, বরং ‘মুনযালাম মুবারাকান’—অর্থাৎ বরকতময় ও কল্যাণকর অবতরণস্থল কামনা করেন। নতুন ঘর, নতুন শহর, চাকরি বা বিদেশ সফরে গন্তব্যে পৌঁছানোর পর এটি পাঠ করা অত্যন্ত কল্যাণকর সুন্নাত।',
    extraVirtueEn:
      'Deep Context (23:29): Before stepping onto a newly washed, unfamiliar earth after the Flood, Nuh (AS) did not ask merely for survival—he prayed for a “blessed landing” (munzalan mubarakan), entrusting his new beginning to Allah, the Best of Hosts.',
    extraBenefitsBn: [
      'নতুন বাড়িতে ওঠা, নতুন কর্মক্ষেত্রে যোগদান বা বিদেশ সফরে অবতরণের সময় বরকত লাভের সর্বশ্রেষ্ঠ কুরআনিক দোয়া।',
    ],
    extraBenefitsEn: [
      'Ideal prayer whenever moving into a new home, workplace, or arriving at a new destination.',
    ],
  },
  gtaf_305: {
    prophetId: 'nuh',
    prophetOrder: 6,
    pronunciationBn: 'রাব্বি ইন্না ক্বওমী কাযযাবূন। ফাফতাহ বাইনী ওয়া বাইনাহুম ফাতহান ওয়া নাজ্জিনী ওয়া মাম মা‘ইয়া মিনাল মু’মিনীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আশ-শু‘আরা ২৬:১১৭–১১৮): শত শত বছর দাওয়াত দেওয়ার পর জাতি যখন প্রস্তরাঘাতের হুমকি দিল, তখন নূহ (আ.) কেবল নিজের নয় বরং নিজের সাথে থাকা দরিদ্র-অসহায় মুমিনদের সম্মিলিত নাজাত ও সত্যের চূড়ান্ত ফয়সালা কামনা করেন। সত্যের পথে নেতৃত্বের বৈশিষ্ট্যই হলো নিজের সাথে থাকা অনুসারীদের নিরাপত্তাকে সমান গুরুত্ব দেওয়া।',
    extraVirtueEn:
      'Deep Context (26:117–118): Threatened with stoning after centuries of rejection, Nuh (AS) asked Allah both for a decisive judgment and for the rescue of himself alongside every believer with him—exemplifying selfless leadership.',
    extraBenefitsBn: [
      'বিপদে নিজের মুক্তির পাশাপাশি পরিবার ও সাথি-মুমিনদের মুক্তির জন্য দোয়া করার নবী-সুন্নাত।',
    ],
    extraBenefitsEn: [
      'True leaders pray not for self alone, but for the safety of every believer with them.',
    ],
  },
  gtaf_320: {
    prophetId: 'nuh',
    prophetOrder: 7,
    pronunciationBn: 'আন্নী মাগলূবুন ফানতাসির।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা ক্বামার ৫৪:১০): মাত্র তিনটি শব্দে পৃথিবীর ইতিহাসের সবচেয়ে বড় পরিবর্তন ঘটেছিল! সাড়ে নয়শ বছরের ক্লান্তি ও অসহায়ত্বের পর নূহ (আ.) সংক্ষেপে বললেন—“আমি পরাভূত, অতএব আপনি প্রতিবিধান করুন!” তাফসীরবিদগণ বলেন, মানুষের ক্ষমতা যেখানে শেষ হয়, আল্লাহর কুদরত ঠিক সেখান থেকেই শুরু হয়।',
    extraVirtueEn:
      'Deep Context (54:10): Just three Arabic words—literally “I am overpowered, so help!”—unleashed the gates of heaven and earth. When human strength runs dry in an unfair struggle, plain, unembellished humility before Allah brings swift deliverance.',
    extraBenefitsBn: [
      'যখন সব চেষ্টা শেষ হয়ে যায় এবং মানুষ পুরোপুরি অসহায় হয়ে পড়ে, তখন মাত্র এই ৩ শব্দের আকুতি আসমানের দরজা খুলে দেয়।',
    ],
    extraBenefitsEn: [
      'When every earthly avenue feels exhausted, this concise cry summons immediate divine aid.',
    ],
  },
  gtaf_325: {
    prophetId: 'nuh',
    prophetOrder: 8,
    pronunciationBn: 'রাব্বি লা তাযার আলাল আরদ্বি মিনাল কাফিরীনা দাইয়্যারা।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা নূহ ৭১:২৬): এই দোয়াটি কোনো ব্যক্তিগত রাগের বহিঃপ্রকাশ ছিল না; বরং আল্লাহ তাআলা যখন ওহীর মাধ্যমে নূহ (আ.)-কে জানিয়ে দিলেন যে তাঁর জাতি থেকে আর কেউ কখনো ঈমান আনবে না (১১:৩৬) এবং প্রজন্মের পর প্রজন্ম পাপাচারীই জন্ম নেবে (৭১:২৭), কেবল তখনই তিনি পৃথিবীকে চূড়ান্ত ফাসাদ থেকে পবিত্র করার জন্য এ আবেদন জানান।',
    extraVirtueEn:
      'Deep Context (71:26): Prophet Nuh (AS) uttered this prayer only after 950 years of patient calling AND explicit revelation informing him that no further person among them would ever believe (11:36)—warning against generations multiplying in corruption.',
    extraBenefitsBn: [
      'কোনো জাতি বা ব্যক্তির বিরুদ্ধে বদদোয়া নয়, বরং দীর্ঘতম সবর ও হেদায়াতের শেষ চেষ্টার পরই চূড়ান্ত ফয়সালার ইতিহাস বুঝতে হয়।',
    ],
    extraBenefitsEn: [
      'Reminds believers that Prophetic sternness comes only after centuries of compassionate patience.',
    ],
  },
  gtaf_326: {
    prophetId: 'nuh',
    prophetOrder: 9,
    pronunciationBn: 'রাব্বিগফির লী ওয়া লিওয়ালিদাইয়্যা ওয়া লিমান দাখালা বাইতিয়া মু’মিনাওঁ ওয়া লিল-মু’মিনীনা ওয়াল-মু’মিনাত।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা নূহ ৭১:২৮): কী অসাধারণ উদার হৃদয়ের দোয়া! প্রথমে নিজের ক্ষমা, এরপর নিজ ঈমানদার পিতা-মাতার ক্ষমা, তারপর নিজের ঘরে বা নৌকায় আশ্রয় নেওয়া অতিথি-মুমিনদের ক্ষমা এবং শেষে কিয়ামত পর্যন্ত সমস্ত মুমিন নারী ও পুরুষের মাগফিরাত কামনা করেছেন হযরত নূহ (আ.)। আজও আমরা তাঁর এ দোয়ার অংশীদার।',
    extraVirtueEn:
      'Deep Context (71:28): Expanding outward in concentric circles of love, Nuh (AS) prayed first for himself, then his parents, then every believer who entered his home, and finally every believing man and woman until the Last Day.',
    extraBenefitsBn: [
      'মা-বাবা, অতিথি, পরিবারের সদস্য এবং বিশ্বজুড়ে সকল জীবিত ও মৃত মুমিন-মুমিনার জন্য একসাথে মাগফিরাত কামনার পূর্ণাঙ্গ দোয়া।',
    ],
    extraBenefitsEn: [
      'Unites forgiveness for self, parents, household guests, and all believers in one timeless prayer.',
    ],
  },

  // ---- IBRAHIM (AS) & ISMAIL (AS) EXTRA DUAS ----
  gtaf_252: {
    prophetId: 'ibrahim',
    prophetOrder: 10,
    pronunciationBn: 'রাব্বিজ‘আল হাযা বালাদান আমিনাওঁ ওয়ারযুক্ব আহলাহু মিনাছ ছামারাতি মান আমানা মিনহুম বিল্লাহি ওয়াল ইয়াওমিল আখির।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা বাকারা ২:১২৬): ইবরাহিম (আ.) প্রথমেই মক্কার জন্য ‘আমান’ বা শান্তি-নিরাপত্তা চান—কারণ অশান্ত বা ভীতিকর সমাজে সুস্থভাবে ইবাদত ও জীবনযাপন সম্ভব নয়। এরপর তিনি রিযিকের দোয়ায় কেবল ঈমানদারদের নাম নিয়েছিলেন, কিন্তু আল্লাহ তাঁকে শেখান যে দুনিয়ার রিযিক মুমিন-অবিশ্বাসী সবার জন্যই উন্মুক্ত, তবে আখিরাতের চিরস্থায়ী হিসাব ভিন্ন হবে।',
    extraVirtueEn:
      'Deep Context (2:126): Ibrahim (AS) prioritized civic peace and security (“a secure city”) before economic provision (“fruits”), realizing that true worship flourishes in stability—while Allah clarified that earthly sustenance extends to all before ultimate accountability.',
    extraBenefitsBn: [
      'নিজ শহর, দেশ ও পরিবারে শান্তি, নিরাপত্তা এবং হালাল ফসলাদি ও বরকতময় জীবিকার জন্য নিয়মিত পাঠযোগ্য দোয়া।',
    ],
    extraBenefitsEn: [
      'Teaches praying first for peace and security in one’s homeland alongside lawful abundance.',
    ],
  },
  gtaf_253: {
    prophetId: 'ismail',
    prophetOrder: 1,
    pronunciationBn: 'রাব্বানা তাক্বাব্বাল মিন্না ইন্নাকা আনতাস সামী‘উল আলীম। রাব্বানা ওয়াজ‘আলনা মুসলিমাইনি লাকা ওয়া মিন যুররিয়্যাতিনা উম্মাতাম মুসলিমাতাল্লাকা ওয়া আরিনা মানাসিকানা ওয়া তুব আলাইনা ইন্নাকা আনতাত তাওয়াবুর রাহীম।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা বাকারা ২:১২৭–১২৮): পৃথিবীর ইতিহাসের অন্যতম শ্রেষ্ঠ ইবাদত—পবিত্র কাবাঘর নির্মাণ—করার মুহূর্তে পিতা ইবরাহিম (আ.) ও পুত্র ইসমাঈল (আ.) একসাথে পাথর গাঁথছিলেন আর কাঁদছিলেন: “হে আমাদের রব! আমাদের পক্ষ থেকে কবুল করে নিন!” একই সাথে তাঁরা ভবিষ্যৎ প্রজন্মকে তাওহীদে অটল রাখার, হজের নিয়ম শেখানোর এবং অবিরাম তাওবা কবুল করার দোয়া করেন। ২:১২৯ আয়াতে তাঁদের এ দোয়ার সূত্র ধরেই শেষনবী মুহাম্মাদ (ﷺ)-এর আগমন ঘটে।',
    extraVirtueEn:
      'Deep Context (2:127–128): Physically lifting the stones of the Sacred Kaaba together, father Ibrahim (AS) and son Ismail (AS) did not boast of their monumental service—they begged Allah with trembling humility to accept their deed, preserve future generations as Muslims, teach the rites of pilgrimage, and accept their repentance.',
    extraBenefitsBn: [
      'কোনো বড় নেক আমল (নামাজ, দান, মসজিদ নির্মাণ, হজ বা দ্বীনি খেদমত) শেষ করে ‘রাব্বানা তাক্বাব্বাল মিন্না’ বলা ইবরাহিম ও ইসমাঈল (আ.)-এর যৌথ সুন্নাত।',
      'পিতা-পুত্র ও পুরো পরিবারের একসাথে ইসলামের ওপর টিকে থাকার আন্তরিক প্রার্থনা।',
    ],
    extraBenefitsEn: [
      'Follow every act of worship or charity by begging Allah for acceptance rather than feeling proud.',
      'Models parents and children praying together for generational fidelity to Islam.',
    ],
  },
  gtaf_284: {
    prophetId: 'ibrahim',
    prophetOrder: 11,
    pronunciationBn: 'রাব্বিজ‘আলনী মুক্বীমাস স্বালাতি ওয়া মিন যুররিয়্যাতী; রাব্বানা ওয়া তাক্বাব্বাল দু‘আ। রাব্বানাগফির লী ওয়া লিওয়ালিদাইয়্যা ওয়া লিল-মু’মিনীনা ইয়াওমা ইয়াক্বূমুল হিসাব।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা ইবরাহীম ১৪:৪০–৪১): বৃদ্ধ বয়সে পৌঁছেও ইবরাহিম (আ.) নিজের ব্যাপারে আত্মবিশ্বাসী হয়ে বসে থাকেননি; বরং নিজের জন্য প্রথম চাইলেন যেন মৃত্যু অবধি সালাত কায়েমকারীরূপে থাকেন, এবং দ্বিতীয়ত তাঁর সন্তান ও পরবর্তী বংশধরেরাও যেন সালাতে অটল থাকে। এরপর নিজের পিতা-মাতা ও বিচার দিবসে সমস্ত মুমিন নর-নারীর জন্য ক্ষমা প্রার্থনা করেন।',
    extraVirtueEn:
      'Deep Context (14:40–41): Even in old age after lifelong sacrifice, Ibrahim (AS) never took his own prayer for granted—praying first to remain steadfast in establishing Salah himself, then for his descendants, then asking Allah to forgive him, his parents, and all believers on Judgment Day.',
    extraBenefitsBn: [
      'নামাজে আলস্য দূর করতে এবং সন্তান-সন্ততিকে নামাজী বানাতে প্রতিদিন তাশাহহুদ ও দোয়ার ভেতর নিয়মিত পাঠযোগ্য সর্বশ্রেষ্ঠ দোয়া।',
    ],
    extraBenefitsEn: [
      'Recited daily in Salah for constancy in prayer for oneself, children, parents, and the entire Ummah.',
    ],
  },
  gtaf_313: {
    prophetId: 'ibrahim',
    prophetOrder: 12,
    pronunciationBn: 'রাব্বি হাব লী মিনাস স্বালিহীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা ছাফফাত ৩৭:১০০): জন্মভূমি ও স্বজন ছেড়ে হিজরত করার পর নিঃসঙ্গ ও বৃদ্ধ বয়সে হযরত ইবরাহিম (আ.) কেবল ‘একটি ছেলে’ বা ‘ধনী সন্তান’ চাননি; বরং সংক্ষিপ্ত অথচ গভীরতম শব্দে চাইলেন—“হে রব, আমাকে সৎকর্মশীলদের (মিনাছ ছালিহীন) মধ্য থেকে সন্তান দান করুন!” আর এই দু‘আর উত্তর হিসেবেই আল্লাহ তাঁকে ধৈর্যশীল ও প্রজ্ঞাবান পুত্র ইসমাঈল (আ.)-এর সুসংবাদ দেন (৩৭:১০১)।',
    extraVirtueEn:
      'Deep Context (37:100): Leaving homeland and family behind in exile, Ibrahim (AS) did not ask merely for an heir of wealth or fame—he prayed simply for a righteous child (“minas-salihin”). Allah answered immediately with glad tidings of Prophet Ismail (AS) in 37:101.',
    extraBenefitsBn: [
      'সন্তান প্রত্যাশী দম্পতি এবং পিতা-মাতার জন্য নেককার ও চরিত্রবান সন্তান লাভের সবচেয়ে সংক্ষিপ্ত ও শক্তিশালী কুরআনিক দোয়া।',
    ],
    extraBenefitsEn: [
      'The most concise Quranic prayer for expecting parents seeking pious, righteous offspring.',
    ],
  },
  gtaf_322: {
    prophetId: 'ibrahim',
    prophetOrder: 13,
    pronunciationBn: 'রাব্বানা আলাইকা তাওয়াক্কালনা ওয়া ইলাইকা আনাবনা ওয়া ইলাইকাল মাসীর। রাব্বানা লা তাজ‘আলনা ফিতনাতাল লিল্লাযীনা কাফারূ ওয়াগফির লানা রাব্বানা ইন্নাকা আনতাল আযীযুল হাকীম।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা মুমতাহিনা ৬০:৪–৫): শিরক ও বাতিল আদর্শের সাথে সম্পর্ক ছিন্ন করার পর ইবরাহিম (আ.) ও তাঁর সাথী মুমিনরা আল্লাহর কাছে ৩টি অঙ্গীকার ও ২টি আবেদন পেশ করেন: “আপনারই ওপর ভরসা করলাম, আপনারই দিকে ফিরে এলাম এবং আপনারই কাছে প্রত্যাবর্তন।” অতঃপর এমন অসাধারণ দোয়া—“আমাদেরকে যেন কাফেরদের জন্য ফিতনা (পরীক্ষা বা উপহাসের পাত্র) না বানান!” অর্থাৎ যেন আমাদের দুর্বলতা বা পরাজয় দেখে কেউ মনে না করে যে সত্য পরাজিত হয়েছে।',
    extraVirtueEn:
      'Deep Context (60:4–5): Upon breaking completely from idolatry, Ibrahim (AS) and his companions anchored themselves in three pillars—Tawakkul, repentance, and returning to Allah—and begged not to become a “fitnah for disbelievers,” lest believers’ humiliation tempt others away from truth.',
    extraBenefitsBn: [
      'প্রতিকূল পরিবেশে অবিচল তাওয়াক্কুল, আত্মসমালোচনা ও ঈমানদারদের মর্যাদা অক্ষুণ্ণ রাখার অমূল্য দোয়া।',
    ],
    extraBenefitsEn: [
      'Teaches coupling total reliance on Allah with praying for believers’ dignity and steadfastness.',
    ],
  },

  // ---- LUT (AS) ----
  gtaf_306: {
    prophetId: 'lut',
    prophetOrder: 1,
    pronunciationBn: 'রাব্বি নাজ্জিনী ওয়া আহলী মিম্মা ইয়া‘মালূন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আশ-শু‘আরা ২৬:১৬৯): চারপাশের গোটা সমাজ যখন অশ্লীলতা ও বিকৃত পাপাচারে ডুবে গিয়ে লূত (আ.)-কে পাথর নিক্ষেপ বা বিতাড়নের হুমকি দিল, তখন তিনি অত্যন্ত ব্যথিত চিত্তে নিজের ও নিজের পবিত্র পরিবারের ঈমান ও সম্ভ্রম রক্ষার জন্য আল্লাহর কাছে এ নাজাতের দোয়া করেন—এবং আল্লাহ রাতেই তাঁকে ও তাঁর মুমিন পরিবারকে নিরাপদে উদ্ধার করেন।',
    extraVirtueEn:
      'Deep Context (26:169): Threatened with expulsion for condemning public indecency in Sodom, Prophet Lut (AS) pleaded for himself and his righteous household to be rescued from both the sin and the corruption of their surroundings—a plea answered the very night angels evacuated them.',
    extraBenefitsBn: [
      'অনলাইন বা অফলাইনের ফিতনা ও অশ্লীল পরিবেশ থেকে নিজ সন্তান ও পরিবারকে নিরাপদ রাখার কার্যকর কুরআনিক আশ্রয়।',
    ],
    extraBenefitsEn: [
      'Essential daily shield for guarding one’s family amidst modern cultural temptations.',
    ],
  },
  gtaf_312: {
    prophetId: 'lut',
    prophetOrder: 2,
    pronunciationBn: 'রাব্বিনসুরনী আলাল ক্বওমিল মুফসিদীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আনকাবূত ২৯:৩০): দীর্ঘ নসিহতের পরও যখন সাদূমবাসীরা উপহাস করে বলল “তুমি সত্যবাদী হলে আমাদের ওপর আল্লাহর আযাব নিয়ে এসো”, তখন লূত (আ.) ব্যক্তিগত শত্রুতা থেকে নয় বরং সমাজে বিপর্যয় সৃষ্টিকারীদের (‘আল-ক্বওমিল মুফসিদীন’) হাত থেকে নৈতিকতা রক্ষার জন্য আল্লাহর সাহায্য প্রার্থনা করেন।',
    extraVirtueEn:
      'Deep Context (29:30): When the people of Sodom mockingly challenged Lut (AS) to bring Allah’s punishment, he did not act out of personal vengeance—he invoked Allah’s aid specifically against “the corrupting people” whose crimes threatened human dignity.',
    extraBenefitsBn: [
      'সমাজবিধ্বংসী অন্যায়, দুর্নীতি ও ফাসাদ সৃষ্টিকারীদের বিপর্যয় থেকে সত্য ও ন্যায়ের পক্ষে আল্লাহর সাহায্য প্রার্থনা।',
    ],
    extraBenefitsEn: [
      'Seeking Allah’s help against corruption while keeping one’s motive anchored in moral justice.',
    ],
  },

  // ---- SHUAYB (AS) ----
  gtaf_270: {
    prophetId: 'shuayb',
    prophetOrder: 1,
    pronunciationBn: 'আলা আল্লাহি তাওয়াক্কালনা; রাব্বানাফতাহ বাইনানা ওয়া বাইনা ক্বওমিনা বিল-হাক্কি ওয়া আনতা খাইরুল ফাতিহীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আ‘রাফ ৭:৮৯): মাদইয়ানের প্রভাবশালী নেতারা যখন শুআইব (আ.) ও তাঁর গরিব অনুসারীদের সামনে দুটি শর্ত রাখল—হয় শহর ছাড়ো, নইলে আমাদের ভ্রান্ত ধর্মে ও অন্যায় ব্যবসায় ফিরে এসো—তখন তিনি নির্ভীকভাবে বলেন: “আমরা একমাত্র আল্লাহর ওপর ভরসা করেছি। হে আমাদের রব, আমাদের ও আমাদের জাতির মাঝে সত্যের ভিত্তিতে চূড়ান্ত ফয়সালা করে দিন; আপনিই সর্বোত্তম মীমাংসাকারী!”',
    extraVirtueEn:
      'Deep Context (7:89): Given an ultimatum by Madyan’s elite—either abandon truth or suffer exile—Prophet Shu‘ayb (AS) anchored his community in complete Tawakkul and prayed for Allah, the Best of Openers and Judges, to unveil truth decisively between them.',
    extraBenefitsBn: [
      'অন্যায় মামলা-মোকদ্দমা, কর্মক্ষেত্রে বঞ্চনা বা হক্ব-বাতিলের জটিল সংকটে ন্যায়বিচার ও সত্য প্রকাশের শক্তিশালী দোয়া।',
    ],
    extraBenefitsEn: [
      'Recite during unfair disputes or moral dilemmas to entrust the verdict to Allah.',
    ],
  },

  // ---- MUSA (AS) EXTRA DUAS ----
  gtaf_272: {
    prophetId: 'musa',
    prophetOrder: 3,
    pronunciationBn: 'রাব্বিগফির লী ওয়া লিআখী ওয়া আদখিলনা ফী রাহমাতিকা ওয়া আনতা আরহামুর রাহিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আ‘রাফ ৭:১৫১): তূর পাহাড়ে ৪০ দিন ইবাদত শেষে তাওরাত নিয়ে ফিরে এসে মূসা (আ.) যখন দেখেন বনী ইসরাঈল বাছুর পূজায় লিপ্ত হয়েছে, তখন সাময়িক ক্রোধ প্রশমিত হতেই তিনি ভ্রাতা হারূন (আ.)-এর ব্যাখ্যা শুনে বুঝতে পারেন এবং অত্যন্ত মমতায় নিজের ও ভাইয়ের ক্ষমা চেয়ে আল্লাহর রহমতে আশ্রয় চান। এটি ভাইদের মাঝে ভালোবাসা ও রাগ-পরবর্তী ক্ষমার অনন্য আদর্শ।',
    extraVirtueEn:
      'Deep Context (7:151): Returning from Mount Tur to discover the worship of the golden calf, Musa (AS) was overcome with grief and anger; once calmed and assured of brother Harun’s (AS) innocence, he lovingly prayed for Allah’s pardon and mercy upon both himself and his brother.',
    extraBenefitsBn: [
      'রাগ বা উত্তেজনা থামার পর নিজের ও প্রিয় ভাই-বোন/পরিবারের জন্য দ্রুত ক্ষমা ও রহমত চাওয়ার নবুওয়তি আদব।',
    ],
    extraBenefitsEn: [
      'Models turning swiftly from righteous anger to affectionate prayer for one’s siblings.',
    ],
  },
  gtaf_273: {
    prophetId: 'musa',
    prophetOrder: 4,
    pronunciationBn: 'আনতা ওয়ালিয়্যুনা ফাগফির লানা ওয়ারহামনা ওয়া আনতা খাইরুল গাফিরীন। ওয়াকতুব লানা ফী হাযিহিদ দুনইয়া হাসানাতাওঁ ওয়া ফিল আখিরাতি ইন্না হুদনা ইলাইক।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আ‘রাফ ৭:১৫৫–১৫৬): গো-বৎস পূজার তাওবার জন্য সত্তর জন প্রতিনিধি নিয়ে পাহাড়ে যাওয়ার পর ভূমিকম্পের ভয়াবহ পরীক্ষায় মূসা (আ.) জাতির পক্ষ হয়ে ক্ষমা ও উভয় জগতের কল্যাণ কামনা করেন। এই দু‘আর জবাবেই আল্লাহ তাঁর ঐতিহাসিক ঘোষণা দেন: “আমার রহমত সকল বস্তুকে পরিব্যাপ্ত করে রেখেছে” (৭:১৫৬) এবং তা লিখিত হয় শেষনবী (ﷺ)-এর উম্মতের তাকওয়াশীলদের জন্য।',
    extraVirtueEn:
      'Deep Context (7:155–156): Following the earthquake during Bani Israil’s repentance, Musa (AS) interceded humbly—acknowledging Allah as Guardian and Best of Forgivers, and asking for goodness in both this world and the Hereafter. Allah answered directly: “My Mercy encompasses all things” (7:156).',
    extraBenefitsBn: [
      'দুনিয়া ও আখিরাতের সার্বিক কল্যাণ এবং আল্লাহর সর্বব্যাপী রহমত লাভের কুরআনিক ওসীলা।',
    ],
    extraBenefitsEn: [
      'Connects sincere repentance directly to the promise that Allah’s mercy encompasses all things.',
    ],
  },

  // ---- DAWUD (AS) & TALUT'S ARMY ----
  gtaf_255: {
    prophetId: 'dawud',
    prophetOrder: 1,
    pronunciationBn: 'রাব্বানা আফরিগ আলাইনা ছাবরাওঁ ওয়া ছাব্বিত আক্বদামানা ওয়ানসুরনা আলাল ক্বওমিল কাফিরীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা বাকারা ২:২৫০): অত্যাচারী জালূতের সুবিশাল সামরিক বাহিনীর মুখোমুখি দাঁড়িয়ে তালূত ও তরুণ দাঊদ (আ.)-এর ক্ষুদ্র ঈমানদার দল অস্ত্র বা সংখ্যার বড়াই করেননি; বরং তিনটি জিনিস চেয়েছেন—প্রশান্ত ধৈর্য বর্ষণ, পায়ের অবিচলতা এবং আল্লাহর সাহায্য। এরই বরকতে তরুণ দাঊদ (আ.) জালূতকে পরাস্ত করে ন্যায়বিচার ও নবুওয়তের নতুন অধ্যায় সূচনা করেন।',
    extraVirtueEn:
      'Deep Context (2:250): Standing vastly outnumbered against Jalut’s legions, Talut’s faithful band and young Dawud (AS) prayed first for patience poured out from above, second for unwavering resolve under pressure, and third for victory—preceding Dawud’s historic triumph in 2:251.',
    extraBenefitsBn: [
      'বড় পরীক্ষা, কঠিন সংকট, প্রতিযোগিতা কিংবা অন্যায়ের বিরুদ্ধে অবিচল মানসিক শক্তি ও বিজয় লাভের দোয়া।',
    ],
    extraBenefitsEn: [
      'Strengthens inner calm, courage under pressure, and persistence when facing daunting odds.',
    ],
  },

  // ---- SULAIMAN (AS) EXTRA DUA ----
  gtaf_314: {
    prophetId: 'sulaiman',
    prophetOrder: 22,
    pronunciationBn: 'রাব্বিগফির লী ওয়া হাব লী মুলকাল লা ইয়ামবাগী লিআহাদিম মিম বা‘দী; ইন্নাকা আনতাল ওয়াহহাব।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা ছোয়াদ ৩৮:৩৫): প্রিয় অশ্বগুলোর পরিচর্যায় মগ্ন থেকে বিকেলের নফল বা ফরয যিকিরের সময় প্রায় পার হয়ে যাওয়ায় সুলাইমান (আ.) অনুতপ্ত হয়ে সব ঘোড়া আল্লাহর পথে উৎসর্গ করেন এবং প্রথমেই ক্ষমা চেয়ে (‘রাব্বিগফির লী’) এরপর আল্লাহর ‘আল-ওয়াহহাব’ (অতুলনীয় দাতা) নামের উসীলায় এমন এক অনন্য সাম্রাজ্য প্রার্থনা করেন—যা কিয়ামত পর্যন্ত তাঁর নবুওয়তের মু‘জিযা হয়ে থাকবে।',
    extraVirtueEn:
      'Deep Context (38:35): Realizing his admiration for fine steeds had nearly distracted him from afternoon remembrance, Sulaiman (AS) repented immediately and began with forgiveness (“My Lord, forgive me”) before invoking Allah as Al-Wahhab (Bestower) for an unprecedented dominion purely as a sign of prophethood.',
    extraBenefitsBn: [
      'যে কোনো চাওয়ার আগে প্রথমে ইস্তিগফার করা এবং আল্লাহর ‘আল-ওয়াহহাব’ (অফুরন্ত দাতা) নামে চাওয়ার কুরআনিক শিক্ষা।',
    ],
    extraBenefitsEn: [
      'Teaches putting forgiveness first before asking Allah, Al-Wahhab, for great blessings.',
    ],
  },

  // ---- AYYUB (AS) EXTRA DUA ----
  gtaf_315: {
    prophetId: 'ayyub',
    prophetOrder: 13,
    pronunciationBn: 'আন্নী মাসসানিয়াশ শাইত্বানু বিনুছবিওঁ ওয়া আযাব।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা ছোয়াদ ৩৮:৪১): আইয়ুব (আ.) অত্যন্ত আদব রক্ষা করে তাঁর রোগ-কষ্টকে আল্লাহর দিকে নয় বরং শয়তানের প্ররোচনা ও শারীরিক ক্লেশের দিকে সম্বন্ধ করেছেন—“শয়তান আমাকে কষ্ট ও যন্ত্রণায় স্পর্শ করেছে।” কারণ মানুষ যখন অসুস্থ বা বিপদগ্রস্ত হয়, তখন শয়তান মনে হতাশা, অভিযোগ ও কুধারণা ঢালতে চায়—তাই শারীরিক চিকিৎসার পাশাপাশি আত্মিক ও শয়তানি ওয়াসওয়াসা থেকেও মুক্তি চাওয়া জরুরি।',
    extraVirtueEn:
      'Deep Context (38:41): Maintaining exquisite courtesy with Allah, Ayyub (AS) never attributed harm to Allah; he recognized that alongside physical illness, Shaytan tries to exploit exhaustion to whisper despair—and asked Allah for relief that healed both body and soul.',
    extraBenefitsBn: [
      'রোগ-ব্যধি ও মানসিক যন্ত্রণার সময় শয়তানের হতাশার কুমন্ত্রণা থেকে বাঁচতে এবং দ্রুত শিফা লাভের জন্য অত্যন্ত উপকারী দোয়া।',
    ],
    extraBenefitsEn: [
      'Guards the heart against whispers of despair during chronic illness or exhaustion.',
    ],
  },

  // ---- YUNUS (AS) ----
  gtaf_293: {
    prophetId: 'yunus',
    prophetOrder: 1,
    pronunciationBn: 'লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নী কুনতু মিনায যোয়ালিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আম্বিয়া ২১:৮৭–৮৮): ‘আয়াত-ই-কারীমা’ নামে খ্যাত এ দু‘আটি মাছের পেটের তিনটি স্তরের অন্ধকারে বসে উচ্চারণ করেছিলেন হযরত ইউনুস (আ.)। এর ৩টি স্তর হলো—(১) একত্ববাদের ঘোষণা (‘লা ইলাহা ইল্লা আনতা’), (২) আল্লাহর ন্যায়বিচারের পবিত্রতা বর্ণনা (‘সুবহানাকা’), এবং (৩) নিজের ত্রুটির অকপট স্বীকারোক্তি (‘ইন্নী কুনতু মিনায যোয়ালিমীন’)। এর পরের আয়াতেই আল্লাহ শুধু ইউনুস (আ.) নন, বরং কিয়ামত পর্যন্ত সকল বিপদগ্রস্ত মুমিনের জন্য এ দোয়া কবুলের স্থায়ী ওয়াদা করেছেন: “এভাবেই আমি মুমিনদের উদ্ধার করে থাকি” (২১:৮৮)।',
    extraVirtueEn:
      'Deep Context (21:87–88): Called from three layers of darkness—night, ocean, and the whale’s belly—Dua Yunus pairs pure Tawhid (“none has the right to be worshipped except You”), praising Allah’s perfection (“Glory be to You”), and humble admission of fault (“Indeed, I have been among the wrongdoers”). Verse 21:88 guarantees this exact rescue pattern for every sincere believer.',
    extraBenefitsBn: [
      'যে কোনো অসম্ভব বিপদ, ঋণ, অসুস্থতা বা মানসিক অস্থিরতায় ৪১ বা ১০০ বার একাগ্রচিত্তে পাঠ করলে আল্লাহর প্রতিশ্রুত সাহায্য লাভ হয় (জামে তিরমিযী হা/৩৫০৫)।',
    ],
    extraBenefitsEn: [
      'A universal Quranic sanctuary in crises, sorrow, debt, or anxiety—confirmed by authentic Hadith (Tirmidhi 3505).',
    ],
  },

  // ---- ZAKARIYYA (AS) ----
  gtaf_260: {
    prophetId: 'zakariyya',
    prophetOrder: 1,
    pronunciationBn: 'রাব্বি হাব লী মিল্লাদুনকা যুররিয়্যাতান ত্বয়্যিবাহ; ইন্নাকা সামী‘উদ দু‘আ।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আলে ইমরান ৩:৩৮): হযরত মারইয়াম (আ.)-এর কক্ষে মৌসুমের বাইরের জান্নাতি ফল দেখে বৃদ্ধ হযরত যাকারিয়্যা (আ.)-এর মনে বিশ্বাস জন্মায় যে—যিনি অসময়ে ফল দেন, তিনি বার্ধক্যেও সন্তান দিতে সক্ষম! ‘তাইয়্যিবাহ’ শব্দে তিনি শুধু সন্তান নয়, বরং পবিত্র, সচ্চরিত্র ও দ্বীনদার সন্তান চেয়েছেন এবং আল্লাহর ‘সামী‘উদ দু‘আ’ (সর্বশ্রোতা) গুণের প্রতি পূর্ণ আস্থা রেখেছেন।',
    extraVirtueEn:
      'Deep Context (3:38): Inspired by witnessing out-of-season fruits in Maryam’s (AS) sanctuary, elderly Prophet Zakariyya (AS) immediately stood in prayer—asking not just for any child, but for “pure, virtuous offspring” (dhurriyyatan tayyibah) from Allah, Hearer of Prayer.',
    extraBenefitsBn: [
      'সন্তান লাভের প্রত্যাশী দম্পতি এবং সন্তানদের চরিত্র ও ঈমান পবিত্র রাখার জন্য সর্বশ্রেষ্ঠ কুরআনিক দোয়া।',
    ],
    extraBenefitsEn: [
      'Prayed for expecting or hoping parents and for nurturing wholesome, righteous children.',
    ],
  },
  gtaf_288: {
    prophetId: 'zakariyya',
    prophetOrder: 2,
    pronunciationBn: 'রাব্বি ইন্নী ওয়াহানাল আযমু মিন্নী ওয়াশতা‘আলার রা’সু শাইবাওঁ ওয়া লাম আকুম বিদু‘আইকা রাব্বি শাক্বিয়্যা... ফাহাব লী মিল্লাদুনকা ওয়ালিয়্যা... ওয়াজ‘আলহু রাব্বি রাদ্বিয়্যা।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা মারইয়াম ১৯:৪–৬): সূরা মারইয়ামের শুরুতে যাকারিয়্যা (আ.)-এর গোপন মুনাজাতের আবেগময় বিবরণ এসেছে। তিনি নিজের শারীরিক দুর্বলতা (‘হাড় ক্ষয়ে গেছে, মাথা শুভ্র হয়ে গেছে’) তুলে ধরেও এক গভীর আশাবাদ প্রকাশ করেন: “হে আমার রব! আপনাকে ডেকে আমি কখনো ব্যর্থ হইনি!” এরপর তিনি দ্বীনের উত্তরাধিকার ধরে রাখার জন্য এমন সন্তান চান, যাঁকে আল্লাহ ভালোবাসেন ও সন্তুষ্ট থাকেন।',
    extraVirtueEn:
      'Deep Context (19:4–6): Whispered privately inside his sanctuary, Zakariyya (AS) laid bare his fragile bones and silver hair before Allah, declaring: “I have never been unblessed in supplicating to You!” He sought an heir to carry the prophetic heritage and earn Allah’s good pleasure.',
    extraBenefitsBn: [
      'অসম্ভব মনে হওয়া যে কোনো হালাল চাহিদায় আল্লাহর পূর্ববর্তী অনুগ্রহগুলো স্মরণ করে আশাবাদী হয়ে দোয়া করার অনবদ্য শিক্ষা।',
    ],
    extraBenefitsEn: [
      'Builds unshakeable hope by recalling Allah’s past kindness whenever human odds appear impossible.',
    ],
  },
  gtaf_294: {
    prophetId: 'zakariyya',
    prophetOrder: 3,
    pronunciationBn: 'রাব্বি লা তাযারনী ফারদাওঁ ওয়া আনতা খাইরুল ওয়ারিছীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আম্বিয়া ২১:৮৯): সংক্ষিপ্ত ও হৃদয়স্পর্শী এ দোয়ায় যাকারিয়্যা (আ.) নিজের নিঃসঙ্গতা পেশ করার সাথে সাথে বিনয়ের চূড়ান্ত আদব বজায় রেখে বলেন—“আর আপনিই তো সর্বোত্তম উত্তরাধিকারী” (অর্থাৎ সন্তান না দিলেও আপনার ফয়সালাই চূড়ান্ত, তবে আমার একাকীত্ব দূর করে দ্বীনের সেবক দান করুন)। ২১:৯০ আয়াতে আল্লাহ জানান যে নেক কাজে দৌড়ে এগিয়ে যাওয়া ও আশা-ভয়ে ডাকার কারণেই তাঁর দোয়া কবুল হয়েছিল।',
    extraVirtueEn:
      'Deep Context (21:89): Balancing raw longing (“Leave me not alone”) with graceful surrender (“though You are the Best of Inheritors”), Zakariyya’s (AS) prayer earned an immediate blessing because his household raced toward good deeds and called on Allah in hope and awe (21:90).',
    extraBenefitsBn: [
      'নিঃসন্তান অবস্থায় ধৈর্য, একাকীত্ব দূর করা ও সৎ উত্তরসূরি লাভের সংক্ষিপ্ত ও পরীক্ষিত কুরআনিক দোয়া।',
    ],
    extraBenefitsEn: [
      'Comforts the lonely and strengthens certainty that racing to righteousness draws Allah’s swift response.',
    ],
  },

  // ---- ISA (AS) ----
  gtaf_267: {
    prophetId: 'isa',
    prophetOrder: 1,
    pronunciationBn: 'আল্লাহুম্মা রাব্বানা আনযিল আলাইনা মায়িদাতাম মিনাস সামায়ি তাকূনু লানা ঈদাল লি-আউওয়ালিনা ওয়া আখিরিনা ওয়া আয়াতাম মিনকা ওয়ারযুক্বনা ওয়া আনতা খাইরুর রাযিক্বীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আল-মায়েদাহ ৫:১১৪): হাওয়ারীগণ (সাহাবীগণ) যখন অন্তরের প্রশান্তি ও নিদর্শনের জন্য আকাশ থেকে খাদ্যের দস্তরখান (‘মায়েদাহ’) চেয়েছিলেন, তখন হযরত ঈসা (আ.) তাকওয়ার উপদেশ দিয়ে রিজিকের এই মহান দোয়া করেন। তিনি চান যেন সে রিজিক শুধু ক্ষুধা মেটানোর উপকরণ না হয়, বরং সমগ্র উম্মতের জন্য আনন্দ (‘ঈদ’) এবং আল্লাহর কুদরতের নিদর্শন হয়ে থাকে—আর শেষে ঘোষণা করেন: “আপনিই তো সর্বোত্তম রিজিকদাতা।”',
    extraVirtueEn:
      'Deep Context (5:114): When his disciples requested a celestial feast for reassurance, Prophet Isa (AS) lifted this luminous prayer—asking for provision that brings joyful gratitude (“Eid”) for generations present and future, stands as a sign of Allah’s grace, and honors Allah as the Best of Providers.',
    extraBenefitsBn: [
      'পরিবারে হালাল ও বরকতময় রিজিক বৃদ্ধি, অর্থনৈতিক সচ্ছলতা এবং ঘরের খাবারে শোকরিয়া ও আনন্দ বজায় রাখার অনন্য দোয়া।',
    ],
    extraBenefitsEn: [
      'Invokes lawful abundance, family gratitude, and blessing over daily sustenance.',
    ],
  },

  // ---- MUHAMMAD (SAW) ----
  gtaf_286: {
    prophetId: 'muhammad',
    prophetOrder: 1,
    pronunciationBn: 'রাব্বি আদখিলনী মুদখালা ছিদক্বিওঁ ওয়া আখরিজ্‌নী মুখরাজা ছিদক্বিওঁ ওয়াজ‘আল লী মিল্লাদুনকা সুলত্বানান নাছীরা।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আল-ইসরা ১৭:৮০): মক্কা থেকে মদীনায় হিজরতের প্রাক্কালে আল্লাহ তাআলা সরাসরি তাঁর প্রিয় রাসূল (ﷺ)-কে এই দোয়া শিক্ষা দেন। ‘মুদখালা ছিদক্ব’ (সত্য ও মর্যাদাপূর্ণ প্রবেশ) ও ‘মুখরাজা ছিদক্ব’ (সত্য ও মর্যাদাপূর্ণ প্রস্থান)—অর্থাৎ প্রতিটি নতুন কাজ, শহর, বাড়ি বা দায়িত্বে প্রবেশ যেন হয় আল্লাহর সন্তুষ্টি নিয়ে, আর বিদায়ও যেন হয় কলঙ্কমুক্ত ও সম্মানের সাথে, এবং সাথে থাকে সত্যকে প্রতিষ্ঠিত করার মতো সাহায্যকারী শক্তি (‘সুলত্বানান নাছীরা’)।',
    extraVirtueEn:
      'Deep Context (17:80): Revealed on the eve of the historic Hijrah from Makkah to Madinah, Allah taught Prophet Muhammad (SAW) to ask for honorable departures, blessed arrivals, and empowering divine support—making this the premier prayer for any new chapter in life.',
    extraBenefitsBn: [
      'নতুন চাকরি, ব্যবসা, পরীক্ষা, বাসা বদল বা সফরের শুরুতে সম্মানজনক সাফল্য ও নিরাপদ সমাপ্তির শ্রেষ্ঠ নবুওয়তি দোয়া।',
    ],
    extraBenefitsEn: [
      'Ideal supplication before starting a new job, move, exam, or major life transition.',
    ],
  },
  gtaf_291: {
    prophetId: 'muhammad',
    prophetOrder: 2,
    pronunciationBn: 'রাব্বি যিদনী ‘ইলমা।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা ত্বোয়াহা ২০:১১৪): সমগ্র পবিত্র কুরআনে আল্লাহ তাআলা তাঁর প্রিয় রাসূল (ﷺ)-কে সম্পদ, রাজ্য বা দীর্ঘায়ু বৃদ্ধির জন্য দোয়া করতে বলেননি—কেবল একটি জিনিসই বাড়িয়ে চাইতে বলেছেন: “বলুন, হে আমার রব! আমার জ্ঞান বৃদ্ধি করে দিন!” তাফসীরবিদগণ বলেন, এখানে সেই উপকারী ইলম (‘ইলম নাফি‘’) উদ্দেশ্য যা মানুষকে আল্লাহভীতি, কুরআনের বোধ ও উত্তম চরিত্রে বিকশিত করে।',
    extraVirtueEn:
      'Deep Context (20:114): Across the entire Quran, Allah never instructed Prophet Muhammad (SAW) to pray for more wealth, status, or possessions—the sole thing He commanded him to ask for more of was knowledge (“Rabbi zidni ‘ilma”), showing the supreme rank of beneficial knowledge in Islam.',
    extraBenefitsBn: [
      'শিক্ষার্থী, গবেষক, কুরআন-হাদীস অন্বেষণকারী ও প্রতিটি মুমিনের জন্য প্রতিদিন জ্ঞান, স্মৃতিশক্তি ও প্রজ্ঞা বাড়ানোর সবচেয়ে প্রিয় দোয়া।',
    ],
    extraBenefitsEn: [
      'Daily anchor for students, scholars, and seekers of wisdom and Quranic understanding.',
    ],
  },
  gtaf_295: {
    prophetId: 'muhammad',
    prophetOrder: 3,
    pronunciationBn: 'রাব্বিহকুম বিল-হাক্কি ওয়া রাব্বুনার রাহমানুল মুস্তা‘আনু আলা মা তাসিফূন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা আম্বিয়া ২১:১১২): সূরা আম্বিয়ার শেষ আয়াতে অবিশ্বাসীদের নানা অপবাদ ও মিথ্যাচারের জবাবে রাসূলুল্লাহ (ﷺ)-কে শেখানো হয়েছে যে, মানুষের সাথে তর্কে জড়িয়ে তিক্ততা বাড়ানোর চেয়ে পরম করুণাময় আল্লাহর কাছে ন্যায়বিচার ও সাহায্য প্রার্থনাই শ্রেয়—“আমাদের রব পরম দয়ালু; তোমরা যেসব অপবাদ রটাও, সে বিষয়ে তাঁরই কাছে সাহায্য চাওয়া হয়।”',
    extraVirtueEn:
      'Deep Context (21:112): Concluding Surah Al-Anbiya, Allah instructs His Messenger (SAW) to meet falsehood and slander with calm dignity: seeking Allah’s just decision and leaning on Ar-Rahman against unjust accusations.',
    extraBenefitsBn: [
      'মিথ্যা অপবাদ, গুজব বা অন্যায় সমালোচনার মুখে মানসিক শান্তি ধরে রেখে আল্লাহর ওপর বিষয়টি সোপর্দ করার কুরআনিক আদর্শ।',
    ],
    extraBenefitsEn: [
      'Responds to slander and hostility by trusting Ar-Rahman to bring truth to light.',
    ],
  },
  gtaf_298: {
    prophetId: 'muhammad',
    prophetOrder: 4,
    pronunciationBn: 'রাব্বি ফালা তাজ‘আলনী ফিল ক্বওমিয যোয়ালিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা মু’মিনূন ২৩:৯৪): যখন কোনো সমাজে অত্যাচার ও নাফরমানির কারণে সাধারণ শাস্তি বা বিশৃঙ্খলা নেমে আসার উপক্রম হয়, তখন রাসূল (ﷺ)-কে দোয়া করতে শেখানো হয়েছে যেন তিনি কখনোই যালিম গোষ্ঠীর অন্তর্ভুক্ত বা তাদের দুর্ভাগ্যের অংশীদার না হন—যা উম্মতকে অন্যায়কারীদের সঙ্গ ও আচরণ থেকে দূরে থাকার সতর্কবার্তা দেয়।',
    extraVirtueEn:
      'Deep Context (23:94): Taught to Prophet Muhammad (SAW) amidst growing persecution in Makkah, this prayer teaches believers never to align with—or share the fate of—persistent wrongdoers.',
    extraBenefitsBn: [
      'জালিমদের সঙ্গ, অন্যায়ের সহযোগিতা এবং সামাজিক শাস্তির কবল থেকে নিরাপদ থাকার কুরআনিক দোয়া।',
    ],
    extraBenefitsEn: [
      'Guards the believer from associating with oppression or suffering the consequences of wrongdoers.',
    ],
  },
  gtaf_299: {
    prophetId: 'muhammad',
    prophetOrder: 5,
    pronunciationBn: 'রাব্বি আ‘ঊযু বিকা মিন হামাযাতিশ শায়াত্বীনি ওয়া আ‘ঊযু বিকা রাব্বি আইঁ ইয়াহদ্বুরূন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা মু’মিনূন ২৩:৯৭–৯৮): ঠিক আগের আয়াতেই আল্লাহ শিখিয়েছেন—“মন্দকে ভালো দিয়ে প্রতিহত করো” (২৩:৯৬), আর তারপরই শেখালেন শয়তানের কুমন্ত্রণা ও উপস্থিতি থেকে আশ্রয় চাইতে! কারণ মানুষ মানুষের সাথে ভালো ব্যবহার করতে পারে, কিন্তু অদৃশ্য শয়তান রাগ, ঘৃণা ও সন্দেহের আগুন উসকে দিতে চায়—সেখানে একমাত্র চিকিৎসা হলো ২৩:৯৭–৯৮ দ্বারা শয়তানের প্রবেশদ্বারই বন্ধ করে দেওয়া।',
    extraVirtueEn:
      'Deep Context (23:97–98): Revealed right after instructing believers to repel evil with goodness (23:96), Allah taught His Messenger (SAW) to seek refuge both from devils’ incitements (hamazat)—like anger and whispers—and even their mere presence near daily life.',
    extraBenefitsBn: [
      'অহেতুক রাগ, দুঃস্বপ্ন, ওয়াসওয়াসা, পারিবারিক কলহ এবং নামাজে মনোযোগ নষ্ট হওয়া থেকে বাঁচতে অত্যন্ত কার্যকর দোয়া।',
    ],
    extraBenefitsEn: [
      'Shields against sudden anger, intrusive whispers, nightmares, and distraction in Salah.',
    ],
  },
  gtaf_301: {
    prophetId: 'muhammad',
    prophetOrder: 6,
    pronunciationBn: 'রাব্বিগফির ওয়ারহাম ওয়া আনতা খাইরুর রাহিমীন।',
    extraSecondaryCategories: ['prophets_dua'],
    extraVirtueBn:
      'গভীর ব্যাখ্যা (সূরা মু’মিনূন ২৩:১১৮): সমগ্র সূরা মু’মিনূনের শেষ আয়াতে নবুওয়তের চূড়ান্ত সারসংক্ষেপ হিসেবে রাসূলুল্লাহ (ﷺ)-কে আদেশ করা হয়েছে বলতে: “হে আমার রব! ক্ষমা করুন ও দয়া করুন, আর আপনিই তো দয়ালুদের মধ্যে সর্বোত্তম দয়ালু!” প্রতিটি ইবাদত, প্রচেষ্টা ও দাওয়াতের শেষে মুমিনের সম্বল হলো এই ছোট্ট দুটি চাওয়া—মাগফিরাত ও রহমত।',
    extraVirtueEn:
      'Deep Context (23:118): Sealing Surah Al-Mu’minun, Allah placed this crystal-clear closing prayer on the Prophet’s (SAW) tongue—gathering the essence of every human need into pardon (“ighfir”), mercy (“irham”), and affirming Allah as the Best of the Merciful.',
    extraBenefitsBn: [
      'নামাজ, যিকির ও যেকোনো আমলের শেষে নিয়মিত পাঠ করলে গুনাহ মাফ ও আল্লাহর বিশেষ রহমত লাভের আশা করা যায়।',
    ],
    extraBenefitsEn: [
      'A concise, comprehensive daily plea combining forgiveness and mercy after any act of worship.',
    ],
  },
};
