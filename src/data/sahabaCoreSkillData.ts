export interface CoreSkillCompanionProfile {
  sahabaId: string;
  nameBn: string;
  nameEn: string;
  roleTitleBn: string;
  roleTitleEn: string;
  descriptionBn: string;
  descriptionEn: string;
}

export interface CoreSkillPillar {
  id: string;
  number: number;
  titleBn: string;
  titleEn: string;
  shortTitleBn: string;
  shortTitleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  categoryGroup: 'governance' | 'knowledge' | 'defense' | 'operations';
  workflowLabelBn: string;
  workflowLabelEn: string;
  workflowStepsBn: string[];
  workflowStepsEn: string[];
  companions: CoreSkillCompanionProfile[];
  modernTaglineBn: string;
  modernTaglineEn: string;
}

export interface EcosystemMetric {
  id: string;
  titleBn: string;
  titleEn: string;
  focusBn: string;
  focusEn: string;
  percentage: number;
  pillarNumber: number;
}

export interface ModernProfessionFramework {
  id: string;
  professionBn: string;
  professionEn: string;
  modernApplicationBn: string;
  modernApplicationEn: string;
  matchingPillarIds: string[];
  archetypeSahabaIds: { sahabaId: string; nameBn: string; nameEn: string }[];
  actionTipBn: string;
  actionTipEn: string;
}

export interface PersonalActionStep {
  stepNo: number;
  codeName: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  promptPlaceholderBn: string;
  promptPlaceholderEn: string;
}

export interface MisconceptionRefutation {
  no: number;
  mythTitleBn: string;
  mythTitleEn: string;
  mythQuoteBn: string;
  mythQuoteEn: string;
  realityTitleBn: string;
  realityTitleEn: string;
  realityTextBn: string;
  realityTextEn: string;
  highlightSahabaIds: { sahabaId: string; nameBn: string; nameEn: string }[];
}

export const CORE_SKILL_INTRO = {
  eyebrowBn: 'DISCOVER YOUR CORE SKILL · সীরাহভিত্তিক দক্ষতা ফ্রেমওয়ার্ক',
  eyebrowEn: 'DISCOVER YOUR CORE SKILL · SEERAH SKILL FRAMEWORK',
  headlineBn: 'সাহাবিদের অনন্য যোগ্যতা ও আধুনিক দ্বীন চর্চা',
  headlineEn: 'Unique Competencies of the Sahabah & Modern Contribution',
  thesisBn:
    'দ্বীনের সেবা মানে শুধু নির্দিষ্ট কিছু প্রথাগত কাজ নয়; আপনার ভেতর আল্লাহ যে বিশেষ যোগ্যতা ও পেশাগত মেধা দিয়েছেন, সেটাই ইসলামে আপনার আমানত।',
  thesisEn:
    'Serving Islam is never limited to a single rigid mold; the unique talent and professional skill Allah entrusted to you is your sacred amanah.',
  closingQuoteBn: 'আজ আপনার স্কিলই আপনার ময়দান — অন্য কারো ময়দানে গিয়ে খেলার দরকার নেই।',
  closingQuoteEn: 'Today your core skill is your battlefield — you do not need to play on someone else’s field.',
  researchNoteBn:
    '১০ বছরের সীরাহ গবেষণা থেকে সমকালীন কর্মজীবী ও যুবসমাজের জন্য সাহাবিদের জীবনভিত্তিক ১২টি প্রায়োগিক স্কিল মডেল ও অ্যাকশন রোডম্যাপ।',
  researchNoteEn:
    'Drawn from 10 years of Seerah research — a practical 12-pillar competency model and action roadmap inspired by the Companions.',
};

export const CORE_MINDSET_COMPARISON = {
  titleBn: 'মূল সংকট: দৃষ্টিভঙ্গির ভুল ও সঠিক পথ',
  titleEn: 'Core Challenge: Narrow Lens vs. Holistic Vision',
  narrowTitleBn: 'আজকের সংকীর্ণ দৃষ্টিভঙ্গি',
  narrowTitleEn: "Today's Narrow Perspective",
  narrowPointsBn: [
    'আমরা অনেকেই মনে করি দ্বীনের খেদমত মানেই শুধু প্রথাগত দান-সদকা কিংবা সোশ্যাল মিডিয়ায় ধর্মীয় পোস্ট শেয়ার করা।',
    'নিজের প্রাতিষ্ঠানিক মেধা, টেকনিক্যাল জ্ঞান বা কর্পোরেট অভিজ্ঞতাকে আমরা দ্বীন থেকে সম্পূর্ণ আলাদা ও নিছক জাগতিক বিষয় ভাবি।',
  ],
  narrowPointsEn: [
    'Many assume serving the Deen only means traditional charity or sharing religious posts on social media.',
    'Academic talent, technical skills, or corporate expertise are wrongly treated as separate, purely worldly affairs.',
  ],
  sahabaTitleBn: 'সাহাবিদের সামগ্রিক দৃষ্টিভঙ্গি',
  sahabaTitleEn: 'Holistic Vision of the Sahabah',
  sahabaPointsBn: [
    'সাহাবায়ে কিরাম যার যে কাজে বিশেষ পারদর্শিতা বা ন্যাচারাল ট্যালেন্ট ছিল, তিনি সেই স্কিলকেই সর্বোচ্চ নিখুঁতভাবে ইসলামের বিজয়ের জন্য উৎসর্গ করেছেন।',
    'কেউ অর্থনীতি দিয়ে, কেউ প্রশাসন ও বিচার দিয়ে, আবার কেউ ইন্টেলিজেন্স, প্রকৌশল ও কূটনীতি দিয়ে সম্পূর্ণ ইসলামী সভ্যতা নির্মাণ করেছেন।',
  ],
  sahabaPointsEn: [
    'Every Companion dedicated their natural talent and highest domain skill directly toward the victory of Islam.',
    'Some built finance and waqf, others administration and judiciary, and others intelligence, engineering, and diplomacy.',
  ],
  coreQuestionLabelBn: 'আজকের মৌলিক প্রশ্ন',
  coreQuestionLabelEn: 'The Core Question',
  coreQuestionBn:
    '“আমি বর্তমানে যে পেশায় কর্মরত আছি বা যে বিষয়ে প্রাতিষ্ঠানিক অধ্যয়ন করেছি, তা দিয়ে কি ইসলামের শ্রেষ্ঠ সেবা করা সম্ভব?”',
  coreQuestionEn:
    '“Can I offer my finest service to Islam through the exact profession I work in or the academic field I studied?”',
};

export const ECOSYSTEM_METRICS: EcosystemMetric[] = [
  {
    id: 'capital',
    titleBn: 'ক্যাপিটাল ও বিজনেস',
    titleEn: 'Capital & Business',
    focusBn: 'মার্কেট নিয়ন্ত্রণ ও মেগা ওয়াকফ ইকোসিস্টেম',
    focusEn: 'Market Freedom & Mega Waqf Ecosystem',
    percentage: 88,
    pillarNumber: 1,
  },
  {
    id: 'governance',
    titleBn: 'প্রশাসন ও সুশাসন',
    titleEn: 'Governance & Law',
    focusBn: 'রাষ্ট্রীয় ব্যুরোক্রেসি (দিওয়ান) ও জুডিশিয়াল কাঠামো',
    focusEn: 'State Bureaucracy (Diwan) & Judicial System',
    percentage: 94,
    pillarNumber: 2,
  },
  {
    id: 'strategy',
    titleBn: 'কৌশল ও সামরিক বিজ্ঞান',
    titleEn: 'Strategy & Defense',
    focusBn: 'মনস্তাত্ত্বিক যুদ্ধনীতি ও দ্রুত ফিল্ড কমান্ড',
    focusEn: 'Psychological Strategy & Field Command',
    percentage: 90,
    pillarNumber: 6,
  },
  {
    id: 'diplomacy',
    titleBn: 'ন্যারেটিভ ও কূটনীতি',
    titleEn: 'Narrative & Diplomacy',
    focusBn: 'কাউন্টার-প্রোপাগান্ডা, মিডিয়া ও ভাষাতত্ত্ব',
    focusEn: 'Counter-Propaganda, Media & Linguistics',
    percentage: 85,
    pillarNumber: 7,
  },
  {
    id: 'engineering',
    titleBn: 'প্রকৌশল ও ইনোভেশন',
    titleEn: 'Engineering & Innovation',
    focusBn: 'পরিখা খনন প্রযুক্তি, ভ্রাম্যমাণ ফিল্ড মেডিসিন ও তথ্য সুরক্ষা',
    focusEn: 'Trench Engineering, Field Medicine & Intel Security',
    percentage: 82,
    pillarNumber: 10,
  },
];

export const CORE_SKILL_PILLARS: CoreSkillPillar[] = [
  {
    id: 'pillar-1-economy',
    number: 1,
    titleBn: 'অর্থনৈতিক শক্তি, ক্যাপিটাল ও আতিথেয়তা',
    titleEn: 'Economic Power, Capital & Hospitality',
    shortTitleBn: 'অর্থনীতি ও ওয়াকফ',
    shortTitleEn: 'Economy & Waqf',
    subtitleBn: 'স্বাধীন বাজার তৈরি, মেগা ওয়াকফ অর্থায়ন এবং উম্মাহর আর্থ-সামাজিক সুরক্ষা',
    subtitleEn: 'Building independent markets, mega waqf endowments, and community welfare',
    categoryGroup: 'governance',
    workflowLabelBn: 'অর্থনৈতিক সার্বভৌমত্বের প্রক্রিয়া',
    workflowLabelEn: 'Economic Sovereignty Flow',
    workflowStepsBn: [
      'স্বাধীন বাণিজ্য প্রতিষ্ঠা',
      'নৈতিক মুনাফা অর্জন',
      'মেগা ওয়াকফ ও জনকল্যাণ',
      'অর্থনৈতিক সার্বভৌমত্ব',
    ],
    workflowStepsEn: [
      'Independent Commerce',
      'Ethical Profit',
      'Mega Waqf & Welfare',
      'Economic Sovereignty',
    ],
    modernTaglineBn: 'ফিনটেক, হালাল উদ্যোক্তা, ওয়াকফ ফান্ড ও সামাজিক কল্যাণ উদ্যোগ',
    modernTaglineEn: 'Halal entrepreneurship, ethical finance, waqf funds & social enterprise',
    companions: [
      {
        sahabaId: 'khadijah-bint-khuwaylid',
        nameBn: 'হযরত খাদিজা (রা.)',
        nameEn: 'Khadijah bint Khuwaylid (RA)',
        roleTitleBn: 'সম্পদ ও সামাজিক নেটওয়ার্ক',
        roleTitleEn: 'Wealth & Social Capital',
        descriptionBn:
          'তাঁর সুবৃহৎ আন্তর্জাতিক ব্যবসায়িক সম্পদ ও মক্কার অভিজাত পরিচিতি ইসলামের বৈশ্বিক মিশন শুরুর প্রথম দিনেই উৎসর্গ করেছিলেন।',
        descriptionEn:
          'Dedicated her vast international mercantile wealth and noble social network from day one of the prophetic mission.',
      },
      {
        sahabaId: 'uthman-ibn-affan',
        nameBn: 'হযরত উসমান (রা.)',
        nameEn: 'Uthman ibn Affan (RA)',
        roleTitleBn: 'মেগা ওয়াকফ ও অর্থায়ন',
        roleTitleEn: 'Mega Waqf & Financing',
        descriptionBn:
          'মদীনায় ‘বীরে রুমা’ পানির কূপ কিনে সর্বজনীন ওয়াকফ করেন এবং তাবুক যুদ্ধের বিশাল বাহিনীর সাপ্লাই ও অর্থায়ন একাই নিশ্চিত করেন।',
        descriptionEn:
          'Purchased the Well of Rumah as a perpetual public waqf and single-handedly financed the army of Tabuk.',
      },
      {
        sahabaId: 'abdur-rahman-ibn-awf',
        nameBn: 'হযরত আব্দুর রহমান বিন আউফ (রা.)',
        nameEn: 'Abdur Rahman ibn Awf (RA)',
        roleTitleBn: 'মুক্তবাজার অর্থনীতি',
        roleTitleEn: 'Free Market Architecture',
        descriptionBn:
          'হিজরতের পর শূন্য হাতে ব্যবসা শুরু করে ইহুদি সিন্ডিকেট ভেঙে মদীনায় স্বাধীন মুসলিম বাজার প্রতিষ্ঠা করেন এবং অসংখ্য সাহাবিকে ঋণমুক্ত করেন।',
        descriptionEn:
          'Started from zero in Madinah, broke monopolistic syndicates, established an independent market, and cleared companions’ debts.',
      },
      {
        sahabaId: 'sad-ibn-ubadah',
        nameBn: 'হযরত সাদ ইবনে উবাদাহ (রা.)',
        nameEn: "Sa'd ibn Ubadah (RA)",
        roleTitleBn: 'সামাজিক আতিথেয়তা',
        roleTitleEn: 'Social Hospitality',
        descriptionBn:
          'মসজিদে নববীর আসহাবে সুফফা, অতিথি ও যুদ্ধাহত শত শত সাহাবির নিয়মিত নৈশভোজ ও রাজকীয় আতিথেয়তার স্থায়ী ব্যবস্থা গ্রহণ করেন।',
        descriptionEn:
          'Hosted regular nightly banquets and institutional hospitality for Ahl al-Suffah, guests, and wounded companions.',
      },
    ],
  },
  {
    id: 'pillar-2-governance',
    number: 2,
    titleBn: 'পলিটিক্যাল লিডারশিপ, সুশাসন ও রাষ্ট্রনীতি',
    titleEn: 'Political Leadership, Governance & Statecraft',
    shortTitleBn: 'রাষ্ট্রনীতি ও সুশাসন',
    shortTitleEn: 'Statecraft & Governance',
    subtitleBn: 'প্রাতিষ্ঠানিক ব্যুরোক্রেসি, অভ্যন্তরীণ নিরাপত্তা, সামাজিক সুরক্ষা ও ইনসাফভিত্তিক রাষ্ট্র',
    subtitleEn: 'Institutional bureaucracy, civil security, social pensions, and sovereign justice',
    categoryGroup: 'governance',
    workflowLabelBn: 'সুশাসনের ৪টি স্তম্ভ',
    workflowLabelEn: 'Four Pillars of Good Governance',
    workflowStepsBn: [
      'প্রশাসনিক বিভাগ (দিওয়ান)',
      'অভ্যন্তরীণ নিরাপত্তা (শুরতাহ)',
      'সামাজিক সুরক্ষা ও পেনশন',
      'সার্বভৌম সংবিধান ও ইনসাফ',
    ],
    workflowStepsEn: [
      'Departments (Diwan)',
      'Internal Police (Shurtah)',
      'Civil Pension & Welfare',
      'Constitutional Justice',
    ],
    modernTaglineBn: 'পাবলিক পলিসি, সিভিল সার্ভিস, সিটি ম্যানেজমেন্ট ও প্রাতিষ্ঠানিক নেতৃত্ব',
    modernTaglineEn: 'Public policy, civil service, urban administration & institutional leadership',
    companions: [
      {
        sahabaId: 'umar-ibn-khattab',
        nameBn: 'হযরত উমর ইবনুল খাত্তাব (রা.)',
        nameEn: 'Umar ibn al-Khattab (RA)',
        roleTitleBn: 'প্রাতিষ্ঠানিক রাষ্ট্রনায়ক',
        roleTitleEn: 'Institutional Statesman',
        descriptionBn:
          'বিশ্বকে উপহার দেন আধুনিক ডিপার্টমেন্টাল ব্যুরোক্রেসি (দিওয়ান), নিয়মিত পুলিশ বাহিনী (শুরতাহ), জমি রেজিস্ট্রি, বেসামরিক পেনশন ও কেন্দ্রীয় বায়তুল মাল।',
        descriptionEn:
          'Pioneered ministerial bureaus (Diwan), regular policing (Shurtah), land registries, civilian stipends, and a central treasury.',
      },
      {
        sahabaId: 'sad-ibn-muadh',
        nameBn: 'হযরত সাদ বিন মুআজ (রা.)',
        nameEn: "Sa'd ibn Mu'adh (RA)",
        roleTitleBn: 'রাজনৈতিক দূরদর্শিতা',
        roleTitleEn: 'Political Foresight',
        descriptionBn:
          'আওস গোত্রের প্রধান হিসেবে নিজের একচ্ছত্র রাজনৈতিক নেতৃত্ব ব্যবহার করে পুরো গোত্রকে ইসলামের ছায়াতলে নিয়ে আসেন—যা হিজরতের ভিত্তি গড়ে দেয়।',
        descriptionEn:
          'Leveraged his decisive tribal authority as chief of Aws to bring his entire clan into Islam, securing Madinah for the Hijrah.',
      },
    ],
  },
  {
    id: 'pillar-3-judiciary',
    number: 3,
    titleBn: 'জুডিশিয়াল এক্সপার্টিজ, আইনি প্রজ্ঞা ও ফিকহ',
    titleEn: 'Judicial Expertise, Legal Wisdom & Fiqh',
    shortTitleBn: 'বিচার ও আইনশাস্ত্র',
    shortTitleEn: 'Judiciary & Law',
    subtitleBn: 'সাক্ষ্য-প্রমাণ বিশ্লেষণ, মাকাসিদ ও বাস্তবসম্মত ইজতিহাদের মাধ্যমে ন্যায়বিচার প্রতিষ্ঠা',
    subtitleEn: 'Evidence forensics, maqasid analysis, and principled ijtihad in justice',
    categoryGroup: 'governance',
    workflowLabelBn: 'বিচারপ্রক্রিয়ার ধাপ',
    workflowLabelEn: 'Judicial Reasoning Flow',
    workflowStepsBn: [
      'কোরআন ও সুন্নাহর মূল টেক্সট',
      'প্রেক্ষাপট ও মাকাসিদ বিশ্লেষণ',
      'সাক্ষ্য-প্রমাণ ও ফরেনসিক যাচাই',
      'বাস্তবসম্মত ইজতিহাদ প্রয়োগ',
    ],
    workflowStepsEn: [
      'Quran & Sunnah Text',
      'Context & Maqasid Analysis',
      'Evidence & Witness Review',
      'Applied Judicial Ijtihad',
    ],
    modernTaglineBn: 'আইন ও বিচার, এথিক্যাল কমপ্লায়েন্স, মিডিয়েশন ও শরিয়াহ বোর্ড',
    modernTaglineEn: 'Law, human rights advocacy, ethical compliance & arbitration',
    companions: [
      {
        sahabaId: 'ali-ibn-abi-talib',
        nameBn: 'হযরত আলী ইবনে আবি তালিব (রা.)',
        nameEn: 'Ali ibn Abi Talib (RA)',
        roleTitleBn: 'বিচারিক প্রজ্ঞা',
        roleTitleEn: 'Judicial Acumen',
        descriptionBn:
          'মদীনা রাষ্ট্রের জটিলতম বিচারিক সমস্যার প্রধান মীমাংসাকারী। ইয়ামানের কাজী হিসেবে আইনি সাক্ষ্য-প্রমাণ ও ফৌজদারি ইনসাফের বিশ্বমানের মূলনীতি তৈরি করেন।',
        descriptionEn:
          'Chief solver of complex legal disputes in Madinah; established landmark standards for criminal evidence and forensic inquiry in Yemen.',
      },
      {
        sahabaId: 'muadh-ibn-jabal',
        nameBn: 'হযরত মুআজ বিন জাবাল (রা.)',
        nameEn: "Mu'adh ibn Jabal (RA)",
        roleTitleBn: 'শরীআহ মূলনীতিবিদ',
        roleTitleEn: 'Shariah Jurist',
        descriptionBn:
          'হালাল-হারামের চুলচেরা বিশ্লেষণে শীর্ষস্থানীয় আইনজ্ঞ। ইয়ামানের গভর্নর হিসেবে কোরআন-সুন্নাহর আলোকে ‘ইজতিহাদ’ ও মূলনীতিভিত্তিক বিচারপদ্ধতির আদর্শ গড়েন।',
        descriptionEn:
          'Foremost authority on halal and haram jurisprudence; modeled principled ijtihad while governing and judging in Yemen.',
      },
    ],
  },
  {
    id: 'pillar-4-scholarship',
    number: 4,
    titleBn: 'উইমেন স্কলারশিপ, একাডেমিয়া ও সংকট ব্যবস্থাপনা',
    titleEn: 'Women Scholarship, Academia & Crisis Management',
    shortTitleBn: 'একাডেমিয়া ও সংকট সামাল',
    shortTitleEn: 'Academia & Crisis Care',
    subtitleBn: 'শাস্ত্রীয় উচ্চশিক্ষা, চিকিৎসা-সাহিত্য ও মনস্তাত্ত্বিক সংকট নিরসনে নারীর প্রজ্ঞাবান নেতৃত্ব',
    subtitleEn: 'Higher scholarship, prophetic medicine & calm strategic counsel in crisis',
    categoryGroup: 'knowledge',
    workflowLabelBn: 'মূল অবদান ক্ষেত্র',
    workflowLabelEn: 'Key Domains of Impact',
    workflowStepsBn: [
      'শাস্ত্রীয় উচ্চশিক্ষা ও হাদিস বর্ণনা',
      'রাজনৈতিক ও মনস্তাত্ত্বিক পরামর্শদান',
      'পারিবারিক ও সামাজিক কাউন্সিলিং',
    ],
    workflowStepsEn: [
      'Classical Academia & Hadith',
      'Strategic & Psychological Counsel',
      'Family & Social Counseling',
    ],
    modernTaglineBn: 'গবেষণা, উচ্চশিক্ষা, পারিবারিক ও মানসিক স্বাস্থ্য কাউন্সিলিং, ক্রাইসিস লিডারশিপ',
    modernTaglineEn: 'Academic research, counseling, mental health & strategic advisory',
    companions: [
      {
        sahabaId: 'aisha-siddiqah',
        nameBn: 'হযরত আয়েশা বিনতু আবি বকর (রা.)',
        nameEn: 'Aisha bint Abi Bakr (RA)',
        roleTitleBn: 'উম্মাহর প্রধান শিক্ষিকা',
        roleTitleEn: 'Master Educator of the Ummah',
        descriptionBn:
          'ইসলামের এক-চতুর্থাংশ বিধান, চিকিৎসা বিজ্ঞান, আরবি সাহিত্য এবং পারিবারিক সুন্নাহর প্রধান শিক্ষিকা। জটিল হাদিসের ঐতিহাসিক ও তাত্ত্বিক বিশ্লেষণ করতেন।',
        descriptionEn:
          'Taught a quarter of Islamic law, medicine, poetry, and family sunnah, critically verifying historical and legal traditions.',
      },
      {
        sahabaId: 'umm-salama-hind',
        nameBn: 'হযরত উম্মে সালামাহ (রা.)',
        nameEn: 'Umm Salamah (RA)',
        roleTitleBn: 'স্ট্র্যাটেজিক ক্রাইসিস ম্যানেজার',
        roleTitleEn: 'Strategic Crisis Manager',
        descriptionBn:
          'হুদায়বিয়ার সন্ধির চরম মানসিক সংকটে রাসূলুল্লাহ ﷺ-কে গভীর মনস্তাত্ত্বিক ও দূরদর্শী পরামর্শ দিয়ে সমগ্র উম্মাহকে বড় ধরনের দ্বিধাদ্বন্দ্ব থেকে রক্ষা করেন।',
        descriptionEn:
          'Provided calm, psychologically astute counsel to the Prophet ﷺ during the Hudaybiyyah crisis, uniting the companions.',
      },
    ],
  },
  {
    id: 'pillar-5-networking',
    number: 5,
    titleBn: 'সোশ্যাল নেটওয়ার্কিং ও পাবলিক ইনফ্লুয়েন্স',
    titleEn: 'Social Networking & Public Influence',
    shortTitleBn: 'নেটওয়ার্ক ও ইনফ্লুয়েন্স',
    shortTitleEn: 'Influence & Networks',
    subtitleBn: 'বিশ্বাসযোগ্য পেশাদার ও সামাজিক সম্পর্ককে সত্যের দাওয়াত ও রূপান্তরে রূপান্তর করা',
    subtitleEn: 'Channeling personal credibility and social capital into collective transformation',
    categoryGroup: 'knowledge',
    workflowLabelBn: 'ইনফ্লুয়েন্স প্রক্রিয়া',
    workflowLabelEn: 'Influence Pipeline',
    workflowStepsBn: [
      'ব্যক্তিগত বিশ্বাসযোগ্যতা অর্জন',
      'প্রফেশনাল সার্কেলে দাওয়াত',
      'সামাজিক রূপান্তর ও নেতৃত্বের সমাবেশ',
    ],
    workflowStepsEn: [
      'Personal Integrity & Trust',
      'Professional Circle Outreach',
      'Community Leadership Mobilization',
    ],
    modernTaglineBn: 'কমিউনিটি বিল্ডিং, পাবলিক রিলেশনস, লিডারশিপ ডেভেলপমেন্ট ও নেটওয়ার্ক',
    modernTaglineEn: 'Community building, public relations, mentorship & civic networks',
    companions: [
      {
        sahabaId: 'abu-bakr-siddiq',
        nameBn: 'হযরত আবু বকর সিদ্দিক (রা.)',
        nameEn: 'Abu Bakr as-Siddiq (RA)',
        roleTitleBn: 'এথিক্যাল বিজনেস নেটওয়ার্ক',
        roleTitleEn: 'Ethical Business Network',
        descriptionBn:
          'মক্কার অভিজাত সমাজে নিজের অসাধারণ গ্রহণযোগ্যতা ও বাণিজ্যিক সম্পর্ক কাজে লাগিয়ে প্রথম দিনেই উসমান, তালহা, যুবাইর ও আব্দুর রহমান (রা.)সহ ৫ শীর্ষ সাহাবিকে ইসলামে আনেন।',
        descriptionEn:
          'Used his unmatched mercantile trust in Makkah to bring Uthman, Talhah, Zubayr, and Abdur Rahman ibn Awf into Islam on day one.',
      },
      {
        sahabaId: 'tufayl-ibn-amr',
        nameBn: 'হযরত তুফায়েল বিন আমর আদ-দৌসী (রা.)',
        nameEn: 'Tufayl ibn Amr ad-Dawsi (RA)',
        roleTitleBn: 'গোত্রীয় নেতৃত্ব ও রূপান্তর',
        roleTitleEn: 'Tribal Influence & Transformation',
        descriptionBn:
          'আরবের সুখ্যাত কবি ও গোত্রপতি হিসেবে তাঁর জনসমর্থন কাজে লাগিয়ে পুরো দৌস গোত্রকে ইসলামের আলোয় এনে মদীনায় যোগদান করেন।',
        descriptionEn:
          'Channeled his prestige as poet and tribal chieftain to guide the entire Daws tribe to Islam and bring them to Madinah.',
      },
    ],
  },
  {
    id: 'pillar-6-military',
    number: 6,
    titleBn: 'মিলিটারি জিনিয়াস ও ফিল্ড অপারেশনস',
    titleEn: 'Military Genius & Field Operations',
    shortTitleBn: 'রণকৌশল ও অপারেশনস',
    shortTitleEn: 'Strategy & Ops',
    subtitleBn: 'দ্রুতগতির সিদ্ধান্ত, শৃঙ্খলাবদ্ধ টিম ম্যানেজমেন্ট ও মনস্তাত্ত্বিক কৌশলে বিজয় অর্জন',
    subtitleEn: 'Rapid tactical decisions, cohesive troop discipline, and psychological leverage',
    categoryGroup: 'defense',
    workflowLabelBn: 'কমান্ড ও অপারেশনস বৈশিষ্ট্য',
    workflowLabelEn: 'Command & Operations Traits',
    workflowStepsBn: [
      'দ্রুত ও নির্ভুল ফিল্ড সিদ্ধান্ত',
      'মনস্তাত্ত্বিক ও কৌশলগত প্রভাব',
      'অটুট আনুগত্য ও টিম ভ্রাতৃত্ববোধ',
    ],
    workflowStepsEn: [
      'Rapid Field Decisiveness',
      'Psychological Leverage',
      'Unified Loyalty & Team Brotherhood',
    ],
    modernTaglineBn: 'অপারেশনস ম্যানেজমেন্ট, লজিস্টিকস, দুর্যোগ ব্যবস্থাপনা ও টিম কো-অর্ডিনেশন',
    modernTaglineEn: 'Operations management, logistics, disaster response & executive teamwork',
    companions: [
      {
        sahabaId: 'khalid-ibn-al-walid',
        nameBn: 'হযরত খালিদ বিন আল-ওয়ালিদ (রা.)',
        nameEn: 'Khalid ibn al-Walid (RA)',
        roleTitleBn: 'সাইফুল্লাহ: ট্যাকটিক্যাল কমান্ডার',
        roleTitleEn: 'Sayfullah: Tactical Commander',
        descriptionBn:
          'অদম্য গতিবেগ, মনস্তাত্ত্বিক যুদ্ধকৌশল এবং মোতা ও ইয়ারমুকের মতো রণক্ষেত্রে অকল্পনীয় রণকৌশল প্রয়োগ করে রোমান ও পারস্য পরাশক্তিকে পরাস্ত করেন।',
        descriptionEn:
          'Combined lightning maneuverability and tactical brilliance at Mu’tah and Yarmuk to defeat superpower armies.',
      },
      {
        sahabaId: 'abu-ubaidah-ibn-jarrah',
        nameBn: 'হযরত আবু উবাইদাহ ইবনুল জাররাহ (রা.)',
        nameEn: 'Abu Ubaydah ibn al-Jarrah (RA)',
        roleTitleBn: 'আমীনুল উম্মাহ: ট্রুপ ম্যানেজার',
        roleTitleEn: 'Aminul Ummah: Troop Manager',
        descriptionBn:
          'সিরিয়া বিজয়ে বিশাল মুসলিম বাহিনী সুশৃঙ্খলভাবে পরিচালনা করেন এবং কমান্ডার পরিবর্তনের সংবেদনশীল মুহূর্তে কোনো ব্যক্তিত্বের সংঘাত ছাড়াই একতা বজায় রাখেন।',
        descriptionEn:
          'Managed vast forces across Syria with serenity, preserving seamless unity even during sensitive command transitions.',
      },
    ],
  },
  {
    id: 'pillar-7-diplomacy',
    number: 7,
    titleBn: 'বহুভাষাবিদ, ফরেন অ্যাফেয়ার্স ও কূটনীতি',
    titleEn: 'Polyglot, Foreign Affairs & Diplomacy',
    shortTitleBn: 'ভাষা ও কূটনীতি',
    shortTitleEn: 'Languages & Diplomacy',
    subtitleBn: 'বহুভাষিক দক্ষতা, আন্তর্জাতিক চিঠিপত্র এবং মার্জিত সংলাপে হৃদয় জয়',
    subtitleEn: 'Multilingual agility, state correspondence, and persuasive civic diplomacy',
    categoryGroup: 'knowledge',
    workflowLabelBn: 'কূটনৈতিক দক্ষতার ক্ষেত্র',
    workflowLabelEn: 'Diplomatic Competencies',
    workflowStepsBn: [
      'দ্রুত বহুভাষা আয়ত্তকরণ',
      'রাষ্ট্রীয় চিঠিপত্র ও অনুবাদ',
      'পরিশীলিত ডায়ালগ ও আন্তর্জাতিক যোগাযোগ',
    ],
    workflowStepsEn: [
      'Rapid Language Acquisition',
      'Diplomatic Correspondence',
      'Refined Dialogue & Outreach',
    ],
    modernTaglineBn: 'আন্তর্জাতিক সম্পর্ক, ইসলামিক কন্টেন্ট ট্রান্সলেশন, ডায়ালগ ও গ্লোবাল আউটরিচ',
    modernTaglineEn: 'International relations, translation & localization, interfaith & civic dialogue',
    companions: [
      {
        sahabaId: 'zayd-ibn-thabit',
        nameBn: 'হযরত যায়েদ বিন সাবিত (রা.)',
        nameEn: 'Zayd ibn Thabit (RA)',
        roleTitleBn: 'ফরেন অ্যাফেয়ার্স সচিব',
        roleTitleEn: 'Secretary of Foreign Affairs',
        descriptionBn:
          'রাসূলুল্লাহ ﷺ-এর নির্দেশে মাত্র ১৫ দিনে ইবরানি ও সুরিয়ানি ভাষা শিখে নেন। তিনি ছিলেন পররাষ্ট্র সচিব এবং পবিত্র কোরআন সংকলন বোর্ডের প্রধান সমন্বয়কারী।',
        descriptionEn:
          'Mastered Hebrew and Syriac in 15 days at the Prophet’s ﷺ command; served as foreign scribe and chief Quran compiler.',
      },
      {
        sahabaId: 'musab-ibn-umair',
        nameBn: 'হযরত মুসআব বিন উমাইর (রা.)',
        nameEn: "Mus'ab ibn Umayr (RA)",
        roleTitleBn: 'মদীনার প্রথম রাষ্ট্রদূত',
        roleTitleEn: 'First Ambassador to Madinah',
        descriptionBn:
          'অত্যন্ত সুসংগঠিত ব্যক্তিত্ব, মার্জিত আচরণ ও শালীন কূটনীতির মাধ্যমে রক্তপাতহীনভাবে মদীনার প্রভাবশালী নেতৃস্থানীয়দের মাঝে নীরব বিপ্লব ঘটিয়ে দেন।',
        descriptionEn:
          'Spearheaded a peaceful spiritual transformation in Madinah through poise, tact, and persuasive leadership.',
      },
    ],
  },
  {
    id: 'pillar-8-media',
    number: 8,
    titleBn: 'মিডিয়া, ক্রিয়েটিভ আর্টস ও কাউন্টার-প্রোপাগান্ডা',
    titleEn: 'Media, Creative Arts & Counter-Propaganda',
    shortTitleBn: 'মিডিয়া ও স্টোরিটেলিং',
    shortTitleEn: 'Media & Arts',
    subtitleBn: 'শিল্প-সাহিত্য ও সৃজনশীল বার্তায় সত্যের ন্যারেটিভ প্রতিষ্ঠা এবং অপপ্রচার প্রতিহত করা',
    subtitleEn: 'Shaping public narrative through creative expression and countering misinformation',
    categoryGroup: 'knowledge',
    workflowLabelBn: 'মিডিয়া ও ন্যারেটিভ ভূমিকা',
    workflowLabelEn: 'Media & Narrative Roles',
    workflowStepsBn: [
      'পাবলিক ন্যারেটিভ নিয়ন্ত্রণ',
      'শৈল্পিক ও সাহিত্যিক সৃজনশীলতা',
      'ফেক নিউজ ও নেতিবাচক ইমেজ প্রতিরোধ',
    ],
    workflowStepsEn: [
      'Public Narrative Framing',
      'Creative & Literary Excellence',
      'Countering Fake News & Bias',
    ],
    modernTaglineBn: 'ডিজিটাল মিডিয়া, গ্রাফিক ডিজাইন, ভিডিও স্টোরিটেলিং ও কনটেন্ট ক্রিয়েশন',
    modernTaglineEn: 'Digital media, visual storytelling, journalism & positive content creation',
    companions: [
      {
        sahabaId: 'hassan-ibn-thabit',
        nameBn: 'হযরত হাসসান বিন সাবিত (রা.)',
        nameEn: 'Hassan ibn Thabit (RA)',
        roleTitleBn: 'কাউন্টার-প্রোপাগান্ডা',
        roleTitleEn: 'Counter-Propaganda Poet',
        descriptionBn:
          'মসজিদে নববীর বিশেষ মিম্বারে বসে ইসলামবিরোধী কবিদের অপপ্রচারের কাব্যিক জবাব দিতেন। রাসূলুল্লাহ ﷺ উৎসাহ দিয়ে বলতেন: “জিবরাঈল (আ.) তোমার সাথে আছেন।”',
        descriptionEn:
          'Refuted hostile poets from a special pulpit in Masjid an-Nabawi; the Prophet ﷺ encouraged him: “Jibril is with you.”',
      },
      {
        sahabaId: 'abdullah-ibn-rawahah',
        nameBn: 'হযরত আবদুল্লাহ ইবনে রাওয়াহা (রা.)',
        nameEn: 'Abdullah ibn Rawahah (RA)',
        roleTitleBn: 'মনোবল বৃদ্ধি ও ছন্দ',
        roleTitleEn: 'Morale & Poetic Rhythm',
        descriptionBn:
          'রণাঙ্গনে সৈনিকদের মানসিক শক্তি ও সত্যের প্রতি অদম্য আবেগ জাগাতে শব্দশৈলীকে তলোয়ারের চেয়েও শক্তিশালী প্রতিরক্ষা হিসেবে ব্যবহার করতেন।',
        descriptionEn:
          'Composed uplifting verses that strengthened soldiers’ resolve, turning eloquence into a moral shield.',
      },
      {
        sahabaId: 'kab-ibn-malik',
        nameBn: "হযরত কা'ব বিন মালিক (রা.)",
        nameEn: "Ka'b ibn Malik (RA)",
        roleTitleBn: 'বয়কট ও অপপ্রচার প্রতিরোধ',
        roleTitleEn: 'Narrative Resilience',
        descriptionBn:
          'কুরাইশদের সামাজিক অপপ্রচার ও ইসলামভীতি তৈরির বিপরীতে তাঁর সৃজনশীল কাব্যধারা আরব সমাজে মুসলিমদের ইতিবাচক জনমত ধরে রাখতে অমূল্য ভূমিকা রাখে।',
        descriptionEn:
          'Wrote compelling verse that dismantled Qurayshi slander and preserved public goodwill toward the Muslim community.',
      },
    ],
  },
  {
    id: 'pillar-9-intel',
    number: 9,
    titleBn: 'সাইবার/ইন্টেলিজেন্স ও ডাটা সিকিউরিটি',
    titleEn: 'Cyber Intelligence & Data Security',
    shortTitleBn: 'ইন্টেলিজেন্স ও ডাটা নিরাপত্তা',
    shortTitleEn: 'Intel & Data Security',
    subtitleBn: 'স্পর্শকাতর তথ্যের গোপনীয়তা রক্ষা, অভ্যন্তরীণ ষড়যন্ত্র শনাক্তকরণ ও তথ্যযুদ্ধ জয়',
    subtitleEn: 'Protecting sensitive intelligence, neutralizing espionage & psychological info-ops',
    categoryGroup: 'defense',
    workflowLabelBn: 'তথ্য নিরাপত্তা ও ইন্টেলিজেন্স',
    workflowLabelEn: 'Security & Intelligence Ops',
    workflowStepsBn: [
      'তথ্য এনক্রিপশন ও গোপনীয়তা রক্ষা',
      'কাউন্টার-ইন্টেলিজেন্স ও গুপ্তচরবৃত্তি দমন',
      'সাইকোলজিক্যাল ইনফরমেশন ওয়ারফেয়ার',
    ],
    workflowStepsEn: [
      'Information Secrecy & Access Control',
      'Counter-Intelligence & Vetting',
      'Strategic Information Operations',
    ],
    modernTaglineBn: 'সাইবার সিকিউরিটি, প্রাইভেসি ইঞ্জিনিয়ারিং, থ্রেট ইন্টেলিজেন্স ও ডিজিটাল সেফটি',
    modernTaglineEn: 'Cybersecurity, privacy architecture, OSINT verification & digital safety',
    companions: [
      {
        sahabaId: 'hudhayfah-ibn-al-yaman',
        nameBn: 'হযরত হুযাইফাহ ইবনুল ইয়ামান (রা.)',
        nameEn: 'Hudhayfah ibn al-Yaman (RA)',
        roleTitleBn: 'রাসূলুল্লাহর রাযদার: গোপন তথ্য রক্ষক',
        roleTitleEn: 'Keeper of the Prophet’s Secrets',
        descriptionBn:
          'মদীনায় মুনাফিক চক্রের গোপন তালিকা ও রাষ্ট্রবিরোধী চক্রান্তের স্পর্শকাতর ডাটা ছিল তাঁর কাছে সুরক্ষিত; এমনকি খলিফা উমর (রা.)-ও জানাযায় তাঁর উপস্থিতি যাচাই করতেন।',
        descriptionEn:
          'Entrusted with the confidential register of internal threats; even Caliph Umar (RA) watched his attendance to verify loyalty.',
      },
      {
        sahabaId: 'nuaym-ibn-masud',
        nameBn: 'হযরত নুআইম বিন মাসুদ (রা.)',
        nameEn: "Nu'aym ibn Mas'ud (RA)",
        roleTitleBn: 'সাইকোলজিক্যাল ইনফরমেশন মিশন',
        roleTitleEn: 'Strategic Information Mission',
        descriptionBn:
          'খন্দকের যুদ্ধে সদ্য ইসলাম গ্রহণের পরিচয় গোপন রেখে সূক্ষ্ম মনস্তাত্ত্বিক তথ্য-কৌশলের মাধ্যমে কুরাইশ ও বনু কুরাইজার অটুট জোট ভেঙে যুদ্ধের মোড় ঘুরিয়ে দেন।',
        descriptionEn:
          'During the Battle of the Trench, kept his conversion confidential and executed an information maneuver that fractured the enemy coalition.',
      },
    ],
  },
  {
    id: 'pillar-10-engineering',
    number: 10,
    titleBn: 'ইনফ্রাস্ট্রাকচার প্রকৌশল ও টেকটিক্যাল পরামর্শ',
    titleEn: 'Infrastructure Engineering & Tactical Counsel',
    shortTitleBn: 'প্রকৌশল ও অবকাঠামো',
    shortTitleEn: 'Engineering & Infra',
    subtitleBn: 'বৈশ্বিক প্রযুক্তি গ্রহণ, ভৌগোলিক কৌশল ও নেতৃত্বে গঠনমূলক পেশাদার পরামর্শদান',
    subtitleEn: 'Cross-cultural tech adoption, terrain engineering & constructive expert counsel',
    categoryGroup: 'operations',
    workflowLabelBn: 'প্রকৌশল ও স্ট্র্যাটেজিক পদ্ধতি',
    workflowLabelEn: 'Engineering & Strategy Method',
    workflowStepsBn: [
      'ক্রস-কালচারাল প্রযুক্তি গ্রহণ',
      'প্রাকৃতিক ভূগোল ও সম্পদের নিয়ন্ত্রণ',
      'নেতৃত্বে গঠনমূলক পেশাদার মতামত',
    ],
    workflowStepsEn: [
      'Cross-Cultural Tech Transfer',
      'Geographic & Resource Control',
      'Constructive Professional Advisory',
    ],
    modernTaglineBn: 'সিভিল/সফটওয়্যার আর্কিটেকচার, সিস্টেম ডিজাইন, আরবান প্ল্যানিং ও টেক ইনোভেশন',
    modernTaglineEn: 'Civil & software architecture, systems engineering, GIS & civic innovation',
    companions: [
      {
        sahabaId: 'salman-al-farsi',
        nameBn: 'হযরত সালমান আল-ফারসি (রা.)',
        nameEn: 'Salman al-Farsi (RA)',
        roleTitleBn: 'প্রযুক্তিগত ইনোভেশন',
        roleTitleEn: 'Technological Innovation',
        descriptionBn:
          'আরবদের কাছে সম্পূর্ণ অপরিচিত ফারসি পরিখা খনন প্রযুক্তি উদ্ভাবন ও মদীনার প্রাকৃতিক ভূগোল সমন্বয় করে ১০,০০০ সৈন্যের সম্মিলিত জোটের আক্রমণ অকেজো করে দেন।',
        descriptionEn:
          'Introduced Persian trench engineering to Arabia, integrating Madinah’s natural terrain to halt a 10,000-strong coalition.',
      },
      {
        sahabaId: 'hubab-ibn-al-mundhir',
        nameBn: 'হযরত হুবাব ইবনে মুনযির (রা.)',
        nameEn: 'Hubab ibn al-Mundhir (RA)',
        roleTitleBn: 'জিওগ্রাফিকাল স্ট্র্যাটেজিস্ট',
        roleTitleEn: 'Geographical Strategist',
        descriptionBn:
          'বদরের ময়দানে বিনয়ের সাথে প্রশ্ন করে (“এটা কি ওহী নাকি সামরিক কৌশল?”) পানির কূপ নিয়ন্ত্রণের বাস্তবসম্মত ভৌগোলিক ও সেনাবিন্যাস পরামর্শ দিয়েছিলেন।',
        descriptionEn:
          'Politely verified tactical freedom at Badr and proposed the terrain-and-water positioning that transformed the battle.',
      },
    ],
  },
  {
    id: 'pillar-11-medicine',
    number: 11,
    titleBn: 'ফিল্ড মেডিসিন ও সরাসরি আত্মরক্ষা',
    titleEn: 'Field Medicine & Frontline Defense',
    shortTitleBn: 'চিকিৎসা ও আত্মরক্ষা',
    shortTitleEn: 'Medicine & Defense',
    subtitleBn: 'জরুরি মেডিকেল ট্রায়াজ ক্যাম্প স্থাপন, ফ্রন্টলাইন নার্সিং এবং অকুতোভয় প্রতিরোধ',
    subtitleEn: 'Mobile triage hospitals, frontline nursing care & courageous defense under crisis',
    categoryGroup: 'operations',
    workflowLabelBn: 'ফ্রন্টলাইন দায়িত্ব কাঠামো',
    workflowLabelEn: 'Frontline Care Framework',
    workflowStepsBn: [
      'জরুরি মেডিকেল ট্রায়াজ ক্যাম্প',
      'ফ্রন্টলাইন সেবা ও নার্সিং',
      'সংকটময় মুহূর্তে অকুতোভয় প্রতিরোধ',
    ],
    workflowStepsEn: [
      'Emergency Medical Triage',
      'Frontline Healthcare & Nursing',
      'Fearless Protection in Crisis',
    ],
    modernTaglineBn: 'চিকিৎসাবিজ্ঞান, ইমার্জেন্সি ট্রায়াজ, মেডিকেল ক্যাম্প, পাবলিক হেলথ ও ডিজাস্টার রিলিফ',
    modernTaglineEn: 'Healthcare, emergency triage, charity medical camps & disaster relief',
    companions: [
      {
        sahabaId: 'rufaydah-al-aslamiyyah',
        nameBn: 'হযরত রুফাইদা আল-আসলামিয়াহ (রা.)',
        nameEn: 'Rufaydah al-Aslamiyyah (RA)',
        roleTitleBn: 'ইতিহাসের ১ম মোবাইল ফিল্ড হাসপাতাল',
        roleTitleEn: 'History’s First Mobile Field Hospital',
        descriptionBn:
          'যুদ্ধক্ষেত্রে ভ্রাম্যমাণ মেডিকেল ক্যাম্প ও জরুরি ট্রায়াজ ব্যবস্থা প্রবর্তন করেন। মসজিদে নববীর প্রাঙ্গণে তাঁর চিকিৎসা তাঁবুতে সাদ বিন মুয়াজ (রা.)-এর মতো আহতদের সেবা দেয়া হতো।',
        descriptionEn:
          'Founded mobile field clinics and triage protocols; treated severely wounded companions such as Sa’d ibn Mu’adh in her clinic beside Masjid an-Nabawi.',
      },
      {
        sahabaId: 'nusaybah-bint-kab',
        nameBn: "হযরত নুসাইবা বিনতে কা'ব (রা.)",
        nameEn: "Nusaybah bint Ka'b (RA)",
        roleTitleBn: 'বীরোচিত কমব্যাট ডিফেন্স',
        roleTitleEn: 'Heroic Frontline Defense',
        descriptionBn:
          'উহুদের কঠিন বিপর্যয়ের মুহূর্তে নিজের জীবন তুচ্ছ করে তলোয়ার ও ঢাল হাতে সরাসরি রাসূলুল্লাহ ﷺ-এর দেহরক্ষা করেন এবং শরীরে বহু আঘাত ধারণ করেন।',
        descriptionEn:
          'During the chaos of Uhud, fought directly beside the Prophet ﷺ with sword and shield, sustaining multiple wounds in his defense.',
      },
    ],
  },
  {
    id: 'pillar-12-preservation',
    number: 12,
    titleBn: 'ডাটা সংরক্ষণ, নলেজ প্রিজারভেশন ও অডিও আর্ট',
    titleEn: 'Knowledge Preservation, Archiving & Audio Art',
    shortTitleBn: 'ডাটা ও নলেজ প্রিজারভেশন',
    shortTitleEn: 'Archiving & Audio Art',
    subtitleBn: 'মেধাভিত্তিক তথ্য সংরক্ষণ, নির্ভীক প্রকাশ্য বাচনভঙ্গি এবং নান্দনিক অডিও উপস্থাপনা',
    subtitleEn: 'High-integrity knowledge archiving, fearless public speaking & soulful recitation',
    categoryGroup: 'operations',
    workflowLabelBn: 'নলেজ প্রিজারভেশন প্রক্রিয়া',
    workflowLabelEn: 'Preservation & Expression',
    workflowStepsBn: [
      'মেমোরি ও কন্টেন্ট প্রিজারভেশন',
      'বলিষ্ঠ প্রকাশ্য বাচনভঙ্গি',
      'নান্দনিক আবৃত্তি ও ইমোশনাল ইমপ্যাক্ট',
    ],
    workflowStepsEn: [
      'Memory & Content Archiving',
      'Fearless Public Elocution',
      'Acoustic Beauty & Heart Impact',
    ],
    modernTaglineBn: 'ডিজিটাল আর্কাইভ, ডাটাবেজ ইঞ্জিনিয়ারিং, পডকাস্ট/অডিও আর্ট ও ইসলামিক লাইব্রেরি',
    modernTaglineEn: 'Digital archiving, knowledge databases, podcasts, audio engineering & public speaking',
    companions: [
      {
        sahabaId: 'abu-hurairah',
        nameBn: 'হযরত আবু হুরায়রা (রা.)',
        nameEn: 'Abu Hurairah (RA)',
        roleTitleBn: 'নলেজ আর্কাইভিস্ট',
        roleTitleEn: 'Master Knowledge Archivist',
        descriptionBn:
          'অনন্য স্মৃতিশক্তি ও অবিচল একনিষ্ঠতার মাধ্যমে ৫,০০০+ সহিহ হাদিস অক্ষরে অক্ষরে মুখস্থ ও নির্ভুলভাবে সংরক্ষণ করে পরবর্তী প্রজন্মের জন্য বিশাল ডাটাবেজ রেখে গেছেন।',
        descriptionEn:
          'Preserved over 5,000 prophetic traditions with total devotion, creating an enduring living archive for every generation.',
      },
      {
        sahabaId: 'abdullah-ibn-masud',
        nameBn: 'হযরত আবদুল্লাহ বিন মাসউদ (রা.)',
        nameEn: 'Abdullah ibn Mas’ud (RA)',
        roleTitleBn: 'নির্ভীক পাবলিক স্পিকার',
        roleTitleEn: 'Fearless Public Voice',
        descriptionBn:
          'মক্কায় কুরাইশ নেতাদের রক্তচক্ষু উপেক্ষা করে কাবা শরিফের উন্মুক্ত চত্বরে সর্বপ্রথম বলিষ্ঠ কণ্ঠে প্রকাশ্যে পবিত্র কোরআন তিলাওয়াত করেন।',
        descriptionEn:
          'Braved Makkah’s fiercest opposition to recite the Noble Quran aloud publicly in the courtyard of the Ka’bah for the first time.',
      },
      {
        sahabaId: 'abu-musa-al-ashari',
        nameBn: 'হযরত আবু মুসা আল-আশআরি (রা.)',
        nameEn: 'Abu Musa al-Ash’ari (RA)',
        roleTitleBn: 'মননশীল অডিও আর্ট',
        roleTitleEn: 'Soulful Audio Art',
        descriptionBn:
          'নিজের কণ্ঠের অসাধারণ নান্দনিকতা ও সুরের লালিত্য কাজে লাগিয়ে মানুষের অন্তরে কোরআনের গভীর ভালোবাসা ও আধ্যাত্মিক প্রশান্তি তৈরি করতেন।',
        descriptionEn:
          'Channeled God-given vocal beauty and cadence to awaken deep love and tranquility for the Quran in listeners’ hearts.',
      },
    ],
  },
];

export const MODERN_PROFESSION_MATRIX: ModernProfessionFramework[] = [
  {
    id: 'prof-it',
    professionBn: 'সফটওয়্যার ইঞ্জিনিয়ার / IT ও ডেটা প্রফেশনাল',
    professionEn: 'Software Engineer / IT & Data Professional',
    modernApplicationBn:
      'হালাল অ্যাপস ও ডিজিটাল ইসলামিক এডুকেশন প্ল্যাটফর্ম নির্মাণ, প্রামাণ্য জ্ঞান-ডাটাবেজ তৈরি এবং ডেটা সিকিউরিটি বা সাইবার স্পেসে ইসলামবিরোধী কনটেন্ট ও প্রাইভেসি সুরক্ষা নিশ্চিত করা।',
    modernApplicationEn:
      'Build halal apps, verified Islamic knowledge platforms, secure digital archives, and privacy-first tools defending against harmful online content.',
    matchingPillarIds: ['pillar-9-intel', 'pillar-10-engineering', 'pillar-12-preservation'],
    archetypeSahabaIds: [
      { sahabaId: 'hudhayfah-ibn-al-yaman', nameBn: 'হযরত হুযাইফাহ (রা.)', nameEn: 'Hudhayfah (RA)' },
      { sahabaId: 'salman-al-farsi', nameBn: 'হযরত সালমান ফারসি (রা.)', nameEn: 'Salman al-Farsi (RA)' },
      { sahabaId: 'abu-hurairah', nameBn: 'হযরত আবু হুরায়রা (রা.)', nameEn: 'Abu Hurairah (RA)' },
    ],
    actionTipBn: 'এই সপ্তাহে একটি ওপেন-সোর্স বা কমিউনিটি-উপকারী ইসলামিক টুল/টুলকিট বা নিরাপদ শিক্ষা মডিউল পরিকল্পনা করুন।',
    actionTipEn: 'Scope a small, high-utility Islamic digital utility or verified knowledge dataset this week.',
  },
  {
    id: 'prof-doctor',
    professionBn: 'ডাক্তার, নার্স ও হেলথকেয়ার প্রফেশনাল',
    professionEn: 'Doctor, Nurse & Healthcare Professional',
    modernApplicationBn:
      'দরিদ্র ও প্রান্তিক মানুষের জন্য ফ্রি ফ্রন্টলাইন মেডিকেল ক্যাম্প, হালাল নিউট্রিশন গবেষণা এবং ইসলামি মূল্যবোধের আলোকে মানসিক স্বাস্থ্য (Mental Health) ও ট্রমা কাউন্সেলিং সেবা গড়ে তোলা।',
    modernApplicationEn:
      'Organize free charity triage camps, research halal nutrition, and offer faith-grounded mental health and trauma counseling.',
    matchingPillarIds: ['pillar-11-medicine', 'pillar-4-scholarship'],
    archetypeSahabaIds: [
      { sahabaId: 'rufaydah-al-aslamiyyah', nameBn: 'হযরত রুফাইদা (রা.)', nameEn: 'Rufaydah (RA)' },
      { sahabaId: 'aisha-siddiqah', nameBn: 'হযরত আয়েশা (রা.)', nameEn: 'Aisha (RA)' },
    ],
    actionTipBn: 'মাসে অন্তত ১ দিন স্থানীয় মসজিদ বা কমিউনিটি সেন্টারে ফ্রি হেলথ স্ক্রিনিং বা সচেতনতা সেশন শুরু করুন।',
    actionTipEn: 'Start a monthly free health-screening or mental-wellness clinic at your local community space.',
  },
  {
    id: 'prof-creator',
    professionBn: 'মার্কেটার, ডিজাইনার ও কনটেন্ট ক্রিয়েটর',
    professionEn: 'Marketer, Designer & Content Creator',
    modernApplicationBn:
      'উন্নত মানের ভিজ্যুয়াল ডিজাইন ও ক্রিয়েটিভ স্টোরিটেলিং দিয়ে বিশ্বমানের ইসলামি আদর্শ ছড়িয়ে দেয়া এবং সোশ্যাল মিডিয়ার ফেক নিউজ ও অপপ্রচার বুদ্ধিমত্তার সাথে কাউন্টার করা।',
    modernApplicationEn:
      'Use crisp visual design and creative storytelling to elevate authentic Islamic values and gracefully counter online misinformation.',
    matchingPillarIds: ['pillar-8-media', 'pillar-12-preservation', 'pillar-5-networking'],
    archetypeSahabaIds: [
      { sahabaId: 'hassan-ibn-thabit', nameBn: 'হযরত হাসসান বিন সাবিত (রা.)', nameEn: 'Hassan ibn Thabit (RA)' },
      { sahabaId: 'kab-ibn-malik', nameBn: "হযরত কা'ব বিন মালিক (রা.)", nameEn: "Ka'b ibn Malik (RA)" },
      { sahabaId: 'abu-musa-al-ashari', nameBn: 'হযরত আবু মুসা আল-আশআরি (রা.)', nameEn: 'Abu Musa (RA)' },
    ],
    actionTipBn: 'যেকোনো একটি প্রচলিত ভুল ধারণা ভাঙতে ৩ মিনিটের তথ্যনির্ভর, রুচিশীল ভিজ্যুয়াল বা অডিও সিরিজ তৈরি করুন।',
    actionTipEn: 'Produce a clean, well-researched visual or audio explainer addressing one common public misconception.',
  },
  {
    id: 'prof-business',
    professionBn: 'ব্যবসায়ী, ফাইন্যান্স ও উদ্যোক্তা',
    professionEn: 'Business Owner, Finance & Entrepreneur',
    modernApplicationBn:
      'সুদমুক্ত হালাল ব্যবসায়িক ইকোসিস্টেম তৈরি করা, সুসংগঠিত জাকাত ও ওয়েলথ ডিস্ট্রিবিউশন প্রজেক্ট পরিচালনা করা এবং দ্বীনি শিক্ষা ও গবেষণায় দীর্ঘমেয়াদী ওয়াকফ ইনভেস্টমেন্ট করা।',
    modernApplicationEn:
      'Build interest-free halal supply chains, transparent zakat & wealth-distribution funds, and perpetual waqf endowments for education.',
    matchingPillarIds: ['pillar-1-economy', 'pillar-5-networking'],
    archetypeSahabaIds: [
      { sahabaId: 'khadijah-bint-khuwaylid', nameBn: 'হযরত খাদিজা (রা.)', nameEn: 'Khadijah (RA)' },
      { sahabaId: 'uthman-ibn-affan', nameBn: 'হযরত উসমান (রা.)', nameEn: 'Uthman (RA)' },
      { sahabaId: 'abdur-rahman-ibn-awf', nameBn: 'হযরত আব্দুর রহমান বিন আউফ (রা.)', nameEn: 'Abdur Rahman (RA)' },
    ],
    actionTipBn: 'ব্যবসার মুনাফার একটি নির্দিষ্ট ক্ষুদ্র অংশ স্থায়ী ওয়াকফ বা কর্মসংস্থানমুখী কারজে হাসানা ফান্ডে বরাদ্দ করুন।',
    actionTipEn: 'Ring-fence a small recurring margin of business profit for a community waqf or zero-interest micro-seed fund.',
  },
  {
    id: 'prof-teacher',
    professionBn: 'শিক্ষক, একাডেমিশিয়ান ও রিসার্চার',
    professionEn: 'Teacher, Academic & Researcher',
    modernApplicationBn:
      'আধুনিক সায়েন্স ও স্কলারশিপের সাথে ইসলামের যুক্তিসঙ্গত ও প্রামাণিক উপস্থাপন তুলে ধরা এবং স্কুল-বিশ্ববিদ্যালয়ের নতুন প্রজন্মকে নৈতিক ও এথিক্যাল লিডার হিসেবে গড়ে তোলা।',
    modernApplicationEn:
      'Bridge modern science and scholarship with rational, authentic Islamic thought, mentoring the next generation of ethical leaders.',
    matchingPillarIds: ['pillar-4-scholarship', 'pillar-7-diplomacy', 'pillar-12-preservation'],
    archetypeSahabaIds: [
      { sahabaId: 'aisha-siddiqah', nameBn: 'হযরত আয়েশা (রা.)', nameEn: 'Aisha (RA)' },
      { sahabaId: 'zayd-ibn-thabit', nameBn: 'হযরত যায়েদ বিন সাবিত (রা.)', nameEn: 'Zayd ibn Thabit (RA)' },
      { sahabaId: 'muadh-ibn-jabal', nameBn: 'হযরত মুআজ বিন জাবাল (রা.)', nameEn: 'Muadh ibn Jabal (RA)' },
    ],
    actionTipBn: 'শিক্ষার্থীদের জন্য সপ্তাহে একটি ১ ঘণ্টার এথিক্যাল লিডারশিপ বা ক্যারিয়ার-ও-সীরাহ স্টাডি সার্কেল চালু করুন।',
    actionTipEn: 'Host a weekly 60-minute Seerah & Ethics career circle for students or young researchers.',
  },
  {
    id: 'prof-law',
    professionBn: 'আইনজীবী, প্রশাসক ও সিভিল সার্ভিস',
    professionEn: 'Lawyer, Administrator & Civil Servant',
    modernApplicationBn:
      'মজলুম ও অসহায় মানুষের জন্য বিনামূল্যে বা স্বল্পমূল্যে আইনি সহায়তা দেয়া, নৈতিক পলিসি মেকিংয়ে অবদান রাখা এবং সমাজে ও রাষ্ট্রীয় প্রতিষ্ঠানে ন্যায়বিচার ও স্বচ্ছতা প্রতিষ্ঠা করা।',
    modernApplicationEn:
      'Provide pro-bono legal aid for the vulnerable, champion ethical policy design, and uphold institutional fairness and accountability.',
    matchingPillarIds: ['pillar-2-governance', 'pillar-3-judiciary', 'pillar-6-military'],
    archetypeSahabaIds: [
      { sahabaId: 'umar-ibn-khattab', nameBn: 'হযরত উমর (রা.)', nameEn: 'Umar (RA)' },
      { sahabaId: 'ali-ibn-abi-talib', nameBn: 'হযরত আলী (রা.)', nameEn: 'Ali (RA)' },
      { sahabaId: 'abu-ubaidah-ibn-jarrah', nameBn: 'হযরত আবু উবাইদাহ (রা.)', nameEn: 'Abu Ubaydah (RA)' },
    ],
    actionTipBn: 'অসহায় পরিবারের জমি, শ্রম বা নাগরিক অধিকারের একটি আইনি পরামর্শ ক্লিনিক বা প্রো-বোনো ফাইল গ্রহণ করুন।',
    actionTipEn: 'Adopt one pro-bono legal aid case or draft a community-rights awareness brief this month.',
  },
];

export const PERSONAL_ACTION_PLAN: PersonalActionStep[] = [
  {
    stepNo: 1,
    codeName: 'Self Skill Audit',
    titleBn: '০১. নিজের স্কিল চিহ্নিতকরণ',
    titleEn: '01. Self Skill Audit',
    descriptionBn:
      'আপনার প্রাতিষ্ঠানিক শিক্ষা, পেশা বা সহজাত প্রাকৃতিক প্রতিভার মধ্যে সেরা ২–৩টি বিশেষ পারদর্শিতা ডায়েরিতে স্পষ্টভাবে চিহ্নিত করুন।',
    descriptionEn:
      'Clearly write down your top 2–3 strongest skills across your education, profession, or natural aptitudes.',
    promptPlaceholderBn: 'যেমন: সফটওয়্যার ডেভেলপমেন্ট, চিকিৎসা, ভিডিও এডিটিং, টিচিং বা ব্যবসা...',
    promptPlaceholderEn: 'e.g., Software engineering, clinical care, visual editing, teaching, finance...',
  },
  {
    stepNo: 2,
    codeName: 'Identify the Niche Gap',
    titleBn: '০২. শূন্যস্থান ও প্রয়োজন অনুসন্ধান',
    titleEn: '02. Identify the Niche Gap',
    descriptionBn:
      'আপনার এই সুনির্দিষ্ট মেধা দিয়ে বর্তমান উম্মাহ ও দ্বীনি কাজের ঠিক কোন জায়গায় মানসম্মত সেবার অভাব (Gap) রয়েছে তা খুঁজে বের করুন।',
    descriptionEn:
      'Spot the exact underserved gap in your community or Ummah initiatives where this specific skill is urgently needed.',
    promptPlaceholderBn: 'যেমন: বিশুদ্ধ বাংলায় সীরাহভিত্তিক কার্টুন/অডিও, কিশোরদের মানসিক স্বাস্থ্য, প্রো-বোনো লিগ্যাল হেল্প...',
    promptPlaceholderEn: 'e.g., Youth mental health support, verified Arabic/Quran tools, transparent zakat audit...',
  },
  {
    stepNo: 3,
    codeName: 'Launch a Micro-Project',
    titleBn: '০৩. ক্ষুদ্র প্রজেক্ট শুরু করা',
    titleEn: '03. Launch a Micro-Project',
    descriptionBn:
      'কোনো অলৌকিক সুযোগের অপেক্ষা না করে আগামী ৭ দিনের মধ্যে আপনার বর্তমান মেধা ও সীমিত রিসোর্স কাজে লাগিয়ে একটি ক্ষুদ্র কাজ শুরু করে দিন।',
    descriptionEn:
      'Wait for no grand miracle — launch a concrete micro-project within the next 7 days using your current resources.',
    promptPlaceholderBn: 'আগামী ৭ দিনে আমার প্রথম পদক্ষেপ: ...',
    promptPlaceholderEn: 'My concrete 7-day micro-launch step: ...',
  },
];

export const COMMON_MISCONCEPTIONS: MisconceptionRefutation[] = [
  {
    no: 1,
    mythTitleBn: 'ভুল ধারণা ০১ · একমুখী যোগ্যতা-ভ্রান্তি',
    mythTitleEn: 'Myth 01 · The Degree Fallacy',
    mythQuoteBn: '“আরবি ভাষা না জানলে বা প্রাতিষ্ঠানিক আলেম না হলে দ্বীনের কোনো বড় কাজ করা সম্ভব নয়।”',
    mythQuoteEn: '“Without knowing Arabic or holding a traditional clerical title, no major service to Islam is possible.”',
    realityTitleBn: 'সীরাতের বাস্তবতা',
    realityTitleEn: 'Reality of the Seerah',
    realityTextBn:
      'হযরত সালমান ফারসি (রা.) বা হযরত রুফাইদা (রা.) প্রাতিষ্ঠানিক ফকিহ বা আলেম ছিলেন না; কিন্তু তাঁরা তাঁদের নিজস্ব টেকনিক্যাল, প্রকৌশল ও চিকিৎসা স্কিল দিয়েই ইসলামের ইতিহাসের অন্যতম শ্রেষ্ঠ বিজয় নিশ্চিত করেছিলেন।',
    realityTextEn:
      'Salman al-Farsi and Rufaydah al-Aslamiyyah (RA) were not formal jurists — yet their engineering and medical mastery secured pivotal historic triumphs for the Ummah.',
    highlightSahabaIds: [
      { sahabaId: 'salman-al-farsi', nameBn: 'হযরত সালমান ফারসি (রা.)', nameEn: 'Salman al-Farsi (RA)' },
      { sahabaId: 'rufaydah-al-aslamiyyah', nameBn: 'হযরত রুফাইদা (রা.)', nameEn: 'Rufaydah (RA)' },
    ],
  },
  {
    no: 2,
    mythTitleBn: 'ভুল ধারণা ০২ · অভিন্ন পদ্ধতির ভ্রান্তি',
    mythTitleEn: 'Myth 02 · Uniformity Fallacy',
    mythQuoteBn: '“সবাইকে একই স্টাইলে মসজিদে বা সরাসরি মাঠে নেমে একই ধরনের দাওয়াতি কাজ করতে হবে।”',
    mythQuoteEn: '“Everyone must serve the Deen in the exact same style, pulpit, or street-dawah format.”',
    realityTitleBn: 'সীরাতের বাস্তবতা',
    realityTitleEn: 'Reality of the Seerah',
    realityTextBn:
      'হযরত হাসসান বিন সাবিত (রা.) কখনো সশস্ত্র যুদ্ধে অংশ নেননি, আবার হযরত খালিদ বিন ওয়ালিদ (রা.) কখনো কবিতা লেখেননি। রাসূলুল্লাহ ﷺ প্রত্যেকের স্বতন্ত্র ময়দান ও মেধাকে পূর্ণ মর্যাদা ও স্বীকৃতি দিয়েছিলেন।',
    realityTextEn:
      'Hassan ibn Thabit (RA) never fought on the battlefield, and Khalid ibn al-Walid (RA) never composed poetry. The Prophet ﷺ honored and elevated every Companion’s distinct lane.',
    highlightSahabaIds: [
      { sahabaId: 'hassan-ibn-thabit', nameBn: 'হযরত হাসসান বিন সাবিত (রা.)', nameEn: 'Hassan ibn Thabit (RA)' },
      { sahabaId: 'khalid-ibn-al-walid', nameBn: 'হযরত খালিদ বিন ওয়ালিদ (রা.)', nameEn: 'Khalid ibn al-Walid (RA)' },
    ],
  },
];
