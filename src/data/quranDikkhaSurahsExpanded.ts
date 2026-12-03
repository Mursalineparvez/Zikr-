import { SurahPracticeUnit } from './quranDikkhaTypes';

// পৃষ্ঠা ১২৪–১৪১: ১৬টি সূরা ও নির্বাচিত আয়াতের সম্পূর্ণ ২-সারি (মাখরাজ সতর্কতা + তাজউঈদ/৩SS) অনুশীলন ল্যাব
export const EXPANDED_SURAH_PRACTICE_UNITS: SurahPracticeUnit[] = [
  {
    id: 'surah_fatiha',
    order: 1,
    surahNameBn: 'সূরা আল-ফাতিহা',
    surahNameAr: 'سُورَةُ الْفَاتِحَةِ',
    surahRef: 'পৃষ্ঠা ১২৪–১২৫ · সূরা ১:১–৭',
    wordsCountBadge: '৭ আয়াত · ২৯ শব্দ',
    focusRuleBn: 'আল্লাহ শব্দের লাম (তারকীক), ৩SS (২/৪/৬ টান), ইয়্যাকা তাশদীদ, মোটা ص ض ط غ ق',
    ayahs: [
      {
        ayahNum: '১',
        arabicFull: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
        words: [
          { wordAr: 'بِسْمِ', makhrajLetters: 'ب س', makhrajNoteBn: 'যের স্পষ্ট ই-কার ("বেসমি" নয়)', tajweedRuleBn: 'কাসরাহ ও সীন পাতলা', ruleCategory: 'normal' },
          { wordAr: 'اللّٰهِ', makhrajLetters: 'ل', makhrajNoteBn: 'পূর্বে যের থাকায় লাম পাতলা', tajweedRuleBn: 'লাম তারকীক (পাতলা)', ruleCategory: 'normal' },
          { wordAr: 'الرَّحْمٰنِ', makhrajLetters: 'ر ح', makhrajNoteBn: 'ح গলার মাঝ থেকে গরম শ্বাস', tajweedRuleBn: 'শামসী মোটা রা + ২ টান', ruleCategory: 'madd' },
          { wordAr: 'الرَّحِيْمِ', makhrajLetters: 'ر ح', makhrajNoteBn: 'র মোটা + বড় হা পরিষ্কার', tajweedRuleBn: '৩SS (আরিদ লিস-সুকূন)', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '২',
        arabicFull: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ',
        words: [
          { wordAr: 'اَلْحَمْدُ', makhrajLetters: 'ح', makhrajNoteBn: 'اَل্ কামারী স্পষ্ট + বড় হা', tajweedRuleBn: 'কামারী লাম', ruleCategory: 'izhar' },
          { wordAr: 'لِلّٰهِ', makhrajLetters: 'ل', makhrajNoteBn: 'পূর্বে যের — পাতলা লাম', tajweedRuleBn: 'তারকীক', ruleCategory: 'normal' },
          { wordAr: 'رَبِّ', makhrajLetters: 'ر ب', makhrajNoteBn: 'র মোটা, বায়ে তাশদীদ চাপ', tajweedRuleBn: 'তাশদীদ + মোটা রা', ruleCategory: 'heavy' },
          { wordAr: 'الْعَالَمِيْنَ', makhrajLetters: 'ع', makhrajNoteBn: 'আইন গলার মাঝ থেকে স্পষ্ট', tajweedRuleBn: 'কামারী + ৩SS থামা', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৩–৪',
        arabicFull: 'الرَّحْمٰنِ الرَّحِيْمِ ۝ مٰلِكِ يَوْمِ الدِّيْنِ',
        words: [
          { wordAr: 'مٰلِكِ', makhrajLetters: 'ك', makhrajNoteBn: 'খাড়া যবর ২ হরকত', tajweedRuleBn: 'আসলি মাদ্দ ২', ruleCategory: 'madd' },
          { wordAr: 'يَوْمِ', makhrajLetters: 'و', makhrajNoteBn: 'ঠোঁট গোল করে নরম ওয়াও', tajweedRuleBn: 'ওয়াও লীন', ruleCategory: 'normal' },
          { wordAr: 'الدِّيْنِ', makhrajLetters: 'د', makhrajNoteBn: 'শামসী তাশদীদ (অল-দীন নয়)', tajweedRuleBn: 'শামসী + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৫',
        arabicFull: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ',
        words: [
          { wordAr: 'إِيَّاكَ', makhrajLetters: 'يّ', makhrajNoteBn: 'يّ তাশদীদ আবশ্যক ("ইয়াকা" ভুল!)', tajweedRuleBn: 'তাশদীদ + ২ হরকত', ruleCategory: 'madd' },
          { wordAr: 'نَعْبُدُ', makhrajLetters: 'ع', makhrajNoteBn: 'আইন সাকিন গলার মাঝে স্পষ্ট', tajweedRuleBn: 'আইন মাখরাজ', ruleCategory: 'normal' },
          { wordAr: 'نَسْتَعِيْنُ', makhrajLetters: 'س ع', makhrajNoteBn: 'স পাতলা শীষ, আইন স্পষ্ট', tajweedRuleBn: '৩SS (২/৪/৬ টান)', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৬',
        arabicFull: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ',
        words: [
          { wordAr: 'اِهْدِنَا', makhrajLetters: 'هـ', makhrajNoteBn: 'গোল হা বুক থেকে, ন-এ মাদ্দ বাদ', tajweedRuleBn: 'হামযাতুল ওয়াসল (ই)', ruleCategory: 'normal' },
          { wordAr: 'الصِّرَاطَ', makhrajLetters: 'ص ر ط', makhrajNoteBn: 'ص ও ط মোটা; মাঝের র পাতলা', tajweedRuleBn: 'শামসী সদ + ইত্ববাক্ব', ruleCategory: 'heavy' },
          { wordAr: 'الْمُسْتَقِيْمَ', makhrajLetters: 'س ق', makhrajNoteBn: 'س পাতলা, ق গলার গভীরে মোটা', tajweedRuleBn: 'কামারী + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৭',
        arabicFull: 'صِرَاطَ الَّذِيْنَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ',
        words: [
          { wordAr: 'الَّذِيْنَ', makhrajLetters: 'ذ', makhrajNoteBn: 'যাল নরম (দাঁতের আগায়)', tajweedRuleBn: 'তাশদীদ + ইয়া মাদ্দ ২', ruleCategory: 'madd' },
          { wordAr: 'أَنْعَمْتَ', makhrajLetters: 'ع ت', makhrajNoteBn: 'আইনের আগে নূন স্পষ্ট, তায়ে হামস', tajweedRuleBn: 'ইযহার + মীম ইযহার', ruleCategory: 'izhar' },
          { wordAr: 'عَلَيْهِمْ غَيْرِ', makhrajLetters: 'غ ر', makhrajNoteBn: 'গাইনের আগে মীম স্পষ্ট; غ মোটা, ر পাতলা', tajweedRuleBn: 'ইযহারে শাফাবী', ruleCategory: 'izhar' },
          { wordAr: 'الْمَغْضُوْبِ', makhrajLetters: 'غ ض', makhrajNoteBn: 'غ ↑ ও ض ↑ উভয়ই মোটা', tajweedRuleBn: 'কামারী + ইস্তিলা', ruleCategory: 'heavy' },
          { wordAr: 'وَلَا الضَّالِّيْنَ', makhrajLetters: 'ض', makhrajNoteBn: 'ض মোটা করে ৬ টান অতঃপর ল-এ মিলন', tajweedRuleBn: 'মাদ্দে লাযিম (৬ টান) + ৩SS', threeSSNote: '৬ + ৩SS', ruleCategory: 'madd' },
        ],
      },
    ],
  },
  {
    id: 'surah_asr',
    order: 2,
    surahNameBn: 'সূরা আল-আসর',
    surahNameAr: 'سُورَةُ الْعَصْرِ',
    surahRef: 'পৃষ্ঠা ১২৬ · সূরা ১০৩:১–৩',
    wordsCountBadge: '৩ আয়াত · ১৪ শব্দ',
    focusRuleBn: 'মোটা ص ও ওয়াকফে মোটা রা, ওয়াজিব গুন্নাহ, ইখফা ও মীম ইযহার',
    ayahs: [
      {
        ayahNum: '১',
        arabicFull: 'وَالْعَصْرِ',
        words: [
          { wordAr: 'وَالْعَصْرِ', makhrajLetters: 'ع ص ر', makhrajNoteBn: 'ع স্পষ্ট, ص মোটা, থামলে র মোটা', tajweedRuleBn: 'কামারী + ওয়াকফে মোটা রা', ruleCategory: 'heavy' },
        ],
      },
      {
        ayahNum: '২',
        arabicFull: 'إِنَّ الْإِنْسَانَ لَفِيْ خُسْرٍ',
        words: [
          { wordAr: 'إِنَّ', makhrajLetters: 'نّ', makhrajNoteBn: 'নূন তাশদীদে ২ হরকত নাসিকা গুন্নাহ', tajweedRuleBn: 'ওয়াজিব গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'الْإِنْسَانَ', makhrajLetters: 'س', makhrajNoteBn: 'নূন+স = ২ হরকত নাক দিয়ে গোপন গুন্নাহ', tajweedRuleBn: 'কামারী + ইখফা', ruleCategory: 'ikhfa' },
          { wordAr: 'خُسْرٍ', makhrajLetters: 'خ س ر', makhrajNoteBn: 'خ ↑ মোটা, س পাতলা, থামলে র মোটা', tajweedRuleBn: 'ওয়াকফে মোটা রা', ruleCategory: 'heavy' },
        ],
      },
      {
        ayahNum: '৩',
        arabicFull: 'إِلَّا الَّذِيْنَ اٰمَنُوْا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
        words: [
          { wordAr: 'وَعَمِلُوا الصَّالِحَاتِ', makhrajLetters: 'ع ص ح', makhrajNoteBn: 'শেষ ওয়াও আল-এ মিশবে, ص মোটা, ح বড় হা', tajweedRuleBn: 'শামসী সদ (মাদ্দ বাদ)', ruleCategory: 'heavy' },
          { wordAr: 'وَتَوَاصَوْا', makhrajLetters: 'ص و', makhrajNoteBn: 'ص মোটা + নরম ওয়াও লীন (শেষ আলিফ বাদ)', tajweedRuleBn: 'ওয়াও লীন', ruleCategory: 'normal' },
          { wordAr: 'بِالْحَقِّ', makhrajLetters: 'ح قّ', makhrajNoteBn: 'ح স্পষ্ট + ক্বফ তাশদীদ মোটা', tajweedRuleBn: 'কামারী + তাশদীদ', ruleCategory: 'heavy' },
          { wordAr: 'بِالصَّبْرِ', makhrajLetters: 'ص ب ر', makhrajNoteBn: 'بْ মধ্যম কলকলা + থামলে র মোটা', tajweedRuleBn: 'মাঝে কলকলা + মোটা রা', ruleCategory: 'qalqalah' },
        ],
      },
    ],
  },
  {
    id: 'surah_humazah',
    order: 3,
    surahNameBn: 'সূরা আল-হুমাযাহ',
    surahNameAr: 'سُورَةُ الْهُمَزَةِ',
    surahRef: 'পৃষ্ঠা ১২৭ · সূরা ১০৪:১–৯',
    wordsCountBadge: '৯ আয়াত · ৩৩ শব্দ',
    focusRuleBn: 'নূনে কুত্বনী (نِ), ইদগাম বিলা ও বি-গুন্নাহ, ইকলাব, আল্লাহ শব্দের মোটা লাম, গোল তা-ওয়াকফ',
    ayahs: [
      {
        ayahNum: '১–২',
        arabicFull: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ ۝ الَّذِيْ جَمَعَ مَالًا وَّعَدَّدَهُ',
        words: [
          { wordAr: 'وَيْلٌ لِّكُلِّ', makhrajLetters: 'لّ', makhrajNoteBn: 'তানউইন + ل -> গুন্নাহ ছাড়া পূর্ণ মিলন', tajweedRuleBn: 'ইদগাম বিলা গুন্নাহ', ruleCategory: 'idgham' },
          { wordAr: 'لُّمَزَةٍ ۝ الَّذِيْ', makhrajLetters: 'نِ ذ', makhrajNoteBn: 'না থেমে ১ থেকে ২ নং আয়াতে গেলে ছোট নুন (নিল্লাযী)', tajweedRuleBn: 'নূনে কুত্বনী (نِ)', ruleCategory: 'idgham' },
          { wordAr: 'مَالًا وَّعَدَّدَهُ', makhrajLetters: 'وّ ع دّ', makhrajNoteBn: 'তানউইন + ওয়াও গুন্নাহ; থামলে হ্ সাকিন', tajweedRuleBn: 'ইদগাম বি-গুন্নাহ', ruleCategory: 'ghunnah' },
        ],
      },
      {
        ayahNum: '৩–৫',
        arabicFull: 'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ ۝ كَلَّا لَيُنْبَذَنَّ فِي الْحُطَمَةِ',
        words: [
          { wordAr: 'يَحْسَبُ', makhrajLetters: 'ح س', makhrajNoteBn: 'ح বড় হা স্পষ্ট', tajweedRuleBn: 'স্বাভাবিক', ruleCategory: 'normal' },
          { wordAr: 'مَالَهُ أَخْلَدَهُ', makhrajLetters: 'خ', makhrajNoteBn: 'উল্টা পেশে হামজা থাকায় ৪-৫ টান', tajweedRuleBn: 'সিলা কুবরা (মুনফাসিল)', ruleCategory: 'madd' },
          { wordAr: 'لَيُنْبَذَنَّ', makhrajLetters: 'ن ب نّ', makhrajNoteBn: 'نْ+ب = ছোট মীমে ইকলাব; শেষে نّ গুন্নাহ', tajweedRuleBn: 'ইকলাব + ওয়াজিব গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'فِي الْحُطَمَةِ', makhrajLetters: 'ح ط ة', makhrajNoteBn: 'ইয়া মাদ্দ বাদ পড়ে লামে মিলবে; গোল তায়ে هْ ওয়াকফ', tajweedRuleBn: 'হামসা ওয়াকফ + ইত্ববাক্ব', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৬–৯',
        arabicFull: 'نَارُ اللّٰهِ الْمُوْقَدَةُ ۝ الَّتِيْ تَطَّلِعُ عَلَى الْأَفْئِدَةِ ۝ إِنَّهَا عَلَيْهِمْ مُّؤْصَدَةٌ ۝ فِيْ عَمَدٍ مُّمَدَّدَةٍ',
        words: [
          { wordAr: 'نَارُ اللّٰهِ', makhrajLetters: 'ر ل', makhrajNoteBn: 'র মোটা ও পেশের পর আল্লাহ -> মোটা লাম', tajweedRuleBn: 'লাম তাফখীম', ruleCategory: 'heavy' },
          { wordAr: 'تَطَّلِعُ', makhrajLetters: 'ت ط ع', makhrajNoteBn: 'পাতলা ت এরপর মোটা ط তাশদীদ', tajweedRuleBn: 'তাশদীদ + ইত্ববাক্ব', ruleCategory: 'heavy' },
          { wordAr: 'عَلَيْهِمْ مُّؤْصَدَةٌ', makhrajLetters: 'مْ مّ ءْ ص', makhrajNoteBn: 'مْ+م = ইদগামে শাফাবী; ءْ সাকিন ধাক্কা; ص মোটা', tajweedRuleBn: 'ইদগামে শাফাবী + ৩SS ওয়াকফ', ruleCategory: 'ghunnah' },
          { wordAr: 'عَمَدٍ مُّمَدَّدَةٍ', makhrajLetters: 'مّ دّ ة', makhrajNoteBn: 'তানউইন+ম গুন্নাহ; গোল তায়ে هْ সাকিন', tajweedRuleBn: 'ইদগাম বি-গুন্নাহ + হ্ ওয়াকফ', ruleCategory: 'waqf' },
        ],
      },
    ],
  },
  {
    id: 'surah_fil',
    order: 4,
    surahNameBn: 'সূরা আল-ফীল',
    surahNameAr: 'سُورَةُ الْفِيْلِ',
    surahRef: 'পৃষ্ঠা ১২৮ · সূরা ১০৫:১–৫',
    wordsCountBadge: '৫ আয়াত · ২৩ শব্দ',
    focusRuleBn: 'ইযহারে শাফাবী (أَلَمْ), মোটা সদ ও দোয়াদ, ইখফায়ে শাফাবী (بِحِجَارَةٍ), ইদগাম ও ইখফা',
    ayahs: [
      {
        ayahNum: '১–২',
        arabicFull: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيْلِ ۝ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِيْ تَضْلِيْلٍ',
        words: [
          { wordAr: 'أَلَمْ تَرَ', makhrajLetters: 'مْ ت', makhrajNoteBn: 'গুন্নাহ ছাড়া স্পষ্ট মীম-সাকিন', tajweedRuleBn: 'ইযহারে শাফাবী', ruleCategory: 'izhar' },
          { wordAr: 'بِأَصْحَابِ الْفِيْلِ', makhrajLetters: 'ص ح', makhrajNoteBn: 'ص মোটা + ح স্পষ্ট; শেষে ৩SS (২/৪/৬)', tajweedRuleBn: 'মোটা সদ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'heavy' },
          { wordAr: 'يَجْعَلْ', makhrajLetters: 'ج ع', makhrajNoteBn: 'ج কলকলা নয়? না! জীমের উপর সুকূন -> কলকলা!', tajweedRuleBn: 'মাঝে কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'تَضْلِيْلٍ', makhrajLetters: 'ض', makhrajNoteBn: 'ض মোটা (দাল/লামে মিশবে না!)', tajweedRuleBn: 'ইত্ববাক্ব + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'heavy' },
        ],
      },
      {
        ayahNum: '৩–৫',
        arabicFull: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيْلَ ۝ تَرْمِيْهِمْ بِحِجَارَةٍ مِّنْ سِجِّيْلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُوْلٍ',
        words: [
          { wordAr: 'طَيْرًا أَبَابِيْلَ', makhrajLetters: 'ط ر', makhrajNoteBn: 'ط মোটা; তানউইন+হামজা স্পষ্ট', tajweedRuleBn: 'ইযহার + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'izhar' },
          { wordAr: 'تَرْمِيْهِمْ بِحِجَارَةٍ', makhrajLetters: 'مْ ب ح', makhrajNoteBn: 'مْ+ب দুই ঠোঁটে হালকা ছোঁয়ায় ২ হরকত গুন্নাহ', tajweedRuleBn: 'ইখফায়ে শাফাবী', ruleCategory: 'ikhfa' },
          { wordAr: 'حِجَارَةٍ مِّنْ سِجِّيْلٍ', makhrajLetters: 'مّ س', makhrajNoteBn: 'তানউইন+ম ইদগাম; نْ+س ইখফা', tajweedRuleBn: 'ইদগাম + ইখফা + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'ikhfa' },
          { wordAr: 'كَعَصْفٍ مَّأْكُوْلٍ', makhrajLetters: 'ع ص ءْ', makhrajNoteBn: 'ص মোটা; তানউইন+ম গুন্নাহ; ءْ ধাক্কা', tajweedRuleBn: 'ইদগাম বি-গুন্নাহ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'ghunnah' },
        ],
      },
    ],
  },
  {
    id: 'surah_quraysh',
    order: 5,
    surahNameBn: 'সূরা আল-কুরাইশ',
    surahNameAr: 'سُورَةُ قُرَيْشٍ',
    surahRef: 'পৃষ্ঠা ১২৯ · সূরা ১০৬:১–৪',
    wordsCountBadge: '৪ আয়াত · ১৭ শব্দ',
    focusRuleBn: 'খাড়া যের ও খাড়া যবর (لِإِيْلٰفِ), নরম লীনে ৩SS ওয়াকফ (قُرَيْشْ · صَيْفْ · بَيْتْ · خَوْفْ), ط কলকলা',
    ayahs: [
      {
        ayahNum: '১–২',
        arabicFull: 'لِإِيْلٰفِ قُرَيْشٍ ۝ إٖلٰفِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
        words: [
          { wordAr: 'لِإِيْلٰفِ', makhrajLetters: 'ء', makhrajNoteBn: '২ হরকত ইয়া-মাদ্দ ও ২ হরকত খাড়া যবর', tajweedRuleBn: 'মাদ্দ ২ + ২', ruleCategory: 'madd' },
          { wordAr: 'قُرَيْشٍ', makhrajLetters: 'ق ر ش', makhrajNoteBn: 'ق র মোটা; শেষে থামলে লীন ৩SS', tajweedRuleBn: 'মাদ্দে লীন (৩SS)', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
          { wordAr: 'الشِّتَاءِ', makhrajLetters: 'ش', makhrajNoteBn: 'শামসী + একই শব্দে হামজা ৪-৫ টান', tajweedRuleBn: 'মাদ্দে মুত্তাসিল (৪-৫)', ruleCategory: 'madd' },
          { wordAr: 'وَالصَّيْفِ', makhrajLetters: 'ص', makhrajNoteBn: 'শামসী মোটা ص + ইয়া লীন ৩SS', tajweedRuleBn: 'শামসী সদ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৩–৪',
        arabicFull: 'فَلْيَعْبُدُوْا رَبَّ هٰذَا الْبَيْتِ ۝ الَّذِيْ أَطْعَمَهُمْ مِّنْ جُوْعٍ وَّءَامَنَهُمْ مِّنْ خَوْفٍ',
        words: [
          { wordAr: 'فَلْيَعْبُدُوْا', makhrajLetters: 'ع', makhrajNoteBn: 'আইন স্পষ্ট, শেষে অতিরিক্ত আলিফ বাদ', tajweedRuleBn: 'ওয়াও মাদ্দ ২', ruleCategory: 'normal' },
          { wordAr: 'الْبَيْتِ', makhrajLetters: 'تْ', makhrajNoteBn: 'শেষে থামলে লীন ৩SS + তা হামস', tajweedRuleBn: 'মাদ্দে লীন (৩SS)', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
          { wordAr: 'أَطْعَمَهُمْ مِّنْ جُوْعٍ', makhrajLetters: 'ط ع ج', makhrajNoteBn: 'ط কলকলা · মীম ইদগাম · জীম ইখফা', tajweedRuleBn: 'কলকলা + ইদগাম + ইখফা', ruleCategory: 'qalqalah' },
          { wordAr: 'وَّءَامَنَهُمْ مِّنْ خَوْفٍ', makhrajLetters: 'خ', makhrajNoteBn: 'নূন+خ ইযহার স্পষ্ট; ওয়াও লীন ৩SS', tajweedRuleBn: 'ইযহার + ৩SS লীন', threeSSNote: '২/৪/৬', ruleCategory: 'izhar' },
        ],
      },
    ],
  },
  {
    id: 'surah_maun',
    order: 6,
    surahNameBn: 'সূরা আল-মাঊন',
    surahNameAr: 'سُورَةُ الْمَاعُوْنِ',
    surahRef: 'পৃষ্ঠা ১৩০ · সূরা ১০৭:১–৭',
    wordsCountBadge: '৭ আয়াত · ২৫ শব্দ',
    focusRuleBn: 'ইদগাম বিলা গুন্নাহ (لِّلْمُصَلِّيْنَ), মোটা ইখফা (عَنْ صَلَاتِهِمْ), মুত্তাসিল (يُرَاءُوْنَ)',
    ayahs: [
      {
        ayahNum: '১–৩',
        arabicFull: 'أَرَأَيْتَ الَّذِيْ يُكَذِّبُ بِالدِّيْنِ ۝ فَذٰلِكَ الَّذِيْ يَدُعُّ الْيَتِيْمَ ۝ وَلَا يَحُضُّ عَلٰى طَعَامِ الْمِسْكِيْنِ',
        words: [
          { wordAr: 'يُكَذِّبُ', makhrajLetters: 'ذّ', makhrajNoteBn: 'যাল তাশদীদ দাঁতের আগায় নরম', tajweedRuleBn: 'তাশদীদ', ruleCategory: 'normal' },
          { wordAr: 'يَدُعُّ', makhrajLetters: 'عّ', makhrajNoteBn: 'আইন তাশদীদ গলা চিপে স্পষ্ট', tajweedRuleBn: 'তাশদীদ আইন', ruleCategory: 'normal' },
          { wordAr: 'يَحُضُّ', makhrajLetters: 'ح ضّ', makhrajNoteBn: 'ح স্পষ্ট, ض তাশদীদ মোটা মাড়ির চাপে', tajweedRuleBn: 'ইত্ববাক্ব তাশদীদ', ruleCategory: 'heavy' },
          { wordAr: 'الْمِسْكِيْنِ', makhrajLetters: 'س ك', makhrajNoteBn: 'স পাতলা, ক বাতাসযুক্ত', tajweedRuleBn: 'কামারী + ৩SS ওয়াকফ', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '৪–৭',
        arabicFull: 'فَوَيْلٌ لِّلْمُصَلِّيْنَ ۝ الَّذِيْنَ هُمْ عَنْ صَلَاتِهِمْ سَاهُوْنَ ۝ الَّذِيْنَ هُمْ يُرَاءُوْنَ ۝ وَيَمْنَعُوْنَ الْمَاعُوْنَ',
        words: [
          { wordAr: 'فَوَيْلٌ لِّلْمُصَلِّيْنَ', makhrajLetters: 'لّ ص', makhrajNoteBn: 'তানউইন+ل গুন্নাহ ছাড়া; ص মোটা, ل পাতলা', tajweedRuleBn: 'ইদগাম বিলা গুন্নাহ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'idgham' },
          { wordAr: 'هُمْ عَنْ صَلَاتِهِمْ', makhrajLetters: 'ع ص', makhrajNoteBn: 'মীম স্পষ্ট + নূন ও ص = মোটা ইখফা গুন্নাহ', tajweedRuleBn: 'ইযহার + মোটা ইখফা', ruleCategory: 'ikhfa' },
          { wordAr: 'سَاهُوْنَ', makhrajLetters: 'هـ', makhrajNoteBn: 'বুক থেকে হালকা গভীর হা', tajweedRuleBn: 'আসলি মাদ্দ + ৩SS ওয়াকফ', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
          { wordAr: 'يُرَاءُوْنَ', makhrajLetters: 'ر ء', makhrajNoteBn: 'একই শব্দে হামজা থাকায় ৪-৫ টান + ৩SS', tajweedRuleBn: 'মাদ্দে মুত্তাসিল (৪-৫)', threeSSNote: '৪-৫ + ৩SS', ruleCategory: 'madd' },
        ],
      },
    ],
  },
  {
    id: 'surah_kawthar',
    order: 7,
    surahNameBn: 'সূরা আল-কাউসার',
    surahNameAr: 'سُورَةُ الْكَوْثَرِ',
    surahRef: 'পৃষ্ঠা ১৩১ · সূরা ১০৮:১–৩',
    wordsCountBadge: '৩ আয়াত · ১০ শব্দ',
    focusRuleBn: 'ওয়াজিব গুন্নাহ + মুনফাসিল মাদ্দ, নূন+ح ইযহার, মাঝের কলকলা ও ওয়াকফে মোটা রা',
    ayahs: [
      {
        ayahNum: '১',
        arabicFull: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
        words: [
          { wordAr: 'إِنَّا أَعْطَيْنَاكَ', makhrajLetters: 'نّ ع ط', makhrajNoteBn: 'নূন গুন্নাহ + ৪-৫ টান; ط মোটা', tajweedRuleBn: 'গুন্নাহ + মাদ্দে মুনফাসিল', ruleCategory: 'madd' },
          { wordAr: 'الْكَوْثَرَ', makhrajLetters: 'ث ر', makhrajNoteBn: 'থ নরম (দাঁতের আগায়), থামলে র মোটা', tajweedRuleBn: 'কামারী + ওয়াকফে মোটা রা', ruleCategory: 'heavy' },
        ],
      },
      {
        ayahNum: '২–৩',
        arabicFull: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ ۝ إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
        words: [
          { wordAr: 'فَصَلِّ', makhrajLetters: 'ص ل', makhrajNoteBn: 'ص মোটা কিন্তু ل পাতলা', tajweedRuleBn: 'তাশদীদ', ruleCategory: 'heavy' },
          { wordAr: 'وَانْحَرْ', makhrajLetters: 'ح ر', makhrajNoteBn: 'নূনের পর বড় ح স্পষ্ট (গুন্নাহ নয়), র মোটা', tajweedRuleBn: 'ইযহার + মোটা রা', ruleCategory: 'izhar' },
          { wordAr: 'الْأَبْتَرُ', makhrajLetters: 'بْ ر', makhrajNoteBn: 'ব সাকিনে মধ্যম কলকলা + থামলে র মোটা', tajweedRuleBn: 'কলকলা + মোটা রা', ruleCategory: 'qalqalah' },
        ],
      },
    ],
  },
  {
    id: 'surah_kafirun',
    order: 8,
    surahNameBn: 'সূরা আল-কাফিরূন',
    surahNameAr: 'سُورَةُ الْكَافِرُوْنَ',
    surahRef: 'পৃষ্ঠা ১৩২ · সূরা ১০৯:১–৬',
    wordsCountBadge: '৬ আয়াত · ২৭ শব্দ',
    focusRuleBn: 'মাদ্দে মুনফাসিল, ইখফা, ছোট শূন্য বৃত্তের "আনা" (أَنَا) ব্যতিক্রম, ইদগাম মুতাজানিসাইন (عَبَدْتُّمْ)',
    ayahs: [
      {
        ayahNum: '১–৩',
        arabicFull: 'قُلْ يَا أَيُّهَا الْكَافِرُوْنَ ۝ لَا أَعْبُدُ مَا تَعْبُدُوْنَ ۝ وَلَا أَنْتُمْ عَابِدُوْنَ مَا أَعْبُدُ',
        words: [
          { wordAr: 'قُلْ', makhrajLetters: 'ق', makhrajNoteBn: 'ق মোটা, ল-এ ধাক্কা নয়', tajweedRuleBn: 'সুকূন স্পষ্ট', ruleCategory: 'heavy' },
          { wordAr: 'يَا أَيُّهَا', makhrajLetters: 'يّ هـ', makhrajNoteBn: 'আলাদা শব্দে হামজা ৪-৫ টান (শেষে আলিফ বাদ)', tajweedRuleBn: 'মুনফাসিল (৪-৫)', ruleCategory: 'madd' },
          { wordAr: 'لَا أَعْبُدُ', makhrajLetters: 'ع', makhrajNoteBn: '৪-৫ টান + গলার মাঝ থেকে আইন', tajweedRuleBn: 'মুনফাসিল', ruleCategory: 'madd' },
          { wordAr: 'أَنْتُمْ عَابِدُوْنَ', makhrajLetters: 'ت ع', makhrajNoteBn: 'নূন+ত ইখফা; আইন আগে মীম স্পষ্ট', tajweedRuleBn: 'ইখফা + ইযহার', ruleCategory: 'ikhfa' },
        ],
      },
      {
        ayahNum: '৪–৬',
        arabicFull: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدْتُّمْ ۝ وَلَا أَنْتُمْ عَابِدُوْنَ مَا أَعْبُدُ ۝ لَكُمْ دِيْنُكُمْ وَلِيَ دِيْنِ',
        words: [
          { wordAr: 'أَنَا', makhrajLetters: 'ن ا', makhrajNoteBn: 'না থেমে পড়লে ১ হরকত "আনা" (শেষ আলিফ বাদ!)', tajweedRuleBn: 'অনুচ্চারিত আলিফ নিয়ম ৩', ruleCategory: 'normal' },
          { wordAr: 'عَابِدٌ مَّا', makhrajLetters: 'مّ', makhrajNoteBn: 'তানউইন+ম ২ হরকত নাসিকা গুন্নাহ', tajweedRuleBn: 'ইদগাম বি-গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'عَبَدْتُّمْ', makhrajLetters: 'د تّ', makhrajNoteBn: 'দাল পুরোপুরি ত-এ মিশে যাবে (কলকলা হবে না!)', tajweedRuleBn: 'ইদগাম মুতাজানিসাইন', ruleCategory: 'idgham' },
          { wordAr: 'لَكُمْ دِيْنُكُمْ وَلِيَ دِيْنِ', makhrajLetters: 'مْ و', makhrajNoteBn: 'ওয়াও-এর আগে মীম স্পষ্ট; শেষে ৩SS', tajweedRuleBn: 'ইযহারে শাফাবী + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'izhar' },
        ],
      },
    ],
  },
  {
    id: 'surah_nasr',
    order: 9,
    surahNameBn: 'সূরা আন-নাসর',
    surahNameAr: 'سُورَةُ النَّصْرِ',
    surahRef: 'পৃষ্ঠা ১৩৩ · সূরা ১১০:১–৩',
    wordsCountBadge: '৩ আয়াত · ১৯ শব্দ',
    focusRuleBn: 'মুত্তাসিল (جَاءَ), মোটা নাসরুল্লহ vs পাতলা দীনিল্লাহ, তা-হামস (وَالْفَتْحُ), দুই যবর ওয়াকফ (تَوَّابَا)',
    ayahs: [
      {
        ayahNum: '১–২',
        arabicFull: 'إِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُوْنَ فِيْ دِيْنِ اللّٰهِ أَفْوَاجًا',
        words: [
          { wordAr: 'جَاءَ', makhrajLetters: 'ج ء', makhrajNoteBn: 'একই শব্দে হামজা থাকায় ৪-৫ টান', tajweedRuleBn: 'মাদ্দে মুত্তাসিল', ruleCategory: 'madd' },
          { wordAr: 'نَصْرُ اللّٰهِ', makhrajLetters: 'ص ر ل', makhrajNoteBn: 'পেশের পর আল্লাহ -> মোটা লাম ("ল্লহ")', tajweedRuleBn: 'লাম তাফখীম', ruleCategory: 'heavy' },
          { wordAr: 'فِيْ دِيْنِ اللّٰهِ', makhrajLetters: 'ل', makhrajNoteBn: 'যেরের পর আল্লাহ -> পাতলা লাম ("ল্লাহ")', tajweedRuleBn: 'লাম তারকীক', ruleCategory: 'normal' },
          { wordAr: 'يَدْخُلُوْنَ', makhrajLetters: 'دْ خ', makhrajNoteBn: 'দাল মাঝারি কলকলা + খ মোটা', tajweedRuleBn: 'কলকলা + ইস্তিলা', ruleCategory: 'qalqalah' },
        ],
      },
      {
        ayahNum: '৩',
        arabicFull: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا',
        words: [
          { wordAr: 'فَسَبِّحْ بِحَمْدِ', makhrajLetters: 'ح', makhrajNoteBn: 'বড় হা স্পষ্ট শ্বাস', tajweedRuleBn: 'হা মাখরাজ', ruleCategory: 'normal' },
          { wordAr: 'وَاسْتَغْفِرْهُ', makhrajLetters: 'غ رْ', makhrajNoteBn: 'আলিফ-মাদ্দ বাদ; غ মোটা; যেরের পর র পাতলা', tajweedRuleBn: 'পাতলা রা', ruleCategory: 'heavy' },
          { wordAr: 'إِنَّهُ كَانَ تَوَّابًا', makhrajLetters: 'نّ', makhrajNoteBn: 'نّ গুন্নাহ; থামলে দুই যবর -> ২ টান আলিফ মাদ্দ', tajweedRuleBn: 'গুন্নাহ + মাদ্দে ইওয়াদ', ruleCategory: 'waqf' },
        ],
      },
    ],
  },
  {
    id: 'surah_lahab',
    order: 10,
    surahNameBn: 'সূরা আল-লাহাব',
    surahNameAr: 'سُورَةُ الْمَسَدِ',
    surahRef: 'পৃষ্ঠা ১৩৪ · সূরা ১১১:১–৫',
    wordsCountBadge: '৫ আয়াত · ২৩ শব্দ',
    focusRuleBn: 'তা-তে হামস (تَبَّتْ), তাশদীদসহ বড় কলকলা (وَتَبّْ), ইদগাম, ইখফা (عَنْهُ, ذَاتَ, حَبْلٌ)',
    ayahs: [
      {
        ayahNum: '১–২',
        arabicFull: 'تَبَّتْ يَدَا أَبِيْ لَهَبٍ وَّتَبَّ ۝ مَا أَغْنٰى عَنْهُ مَالُهُ وَمَا كَسَبَ',
        words: [
          { wordAr: 'تَبَّتْ', makhrajLetters: 'تْ', makhrajNoteBn: 'শেষে ত-সাকিনে মৃদু বাতাস (হামস)', tajweedRuleBn: 'হামস', ruleCategory: 'normal' },
          { wordAr: 'يَدَا أَبِيْ', makhrajLetters: 'ء', makhrajNoteBn: 'আলাদা শব্দে হামজা ৪-৫ টান', tajweedRuleBn: 'মুনফাসিল', ruleCategory: 'madd' },
          { wordAr: 'لَهَبٍ وَّتَبَّ', makhrajLetters: 'وّ بّ', makhrajNoteBn: 'তানউইন+ওয়াও গুন্নাহ; থামলে بّ-এ বড়/দৃঢ় কলকলা', tajweedRuleBn: 'গুন্নাহ + বড় কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'عَنْهُ ... كَسَبَ', makhrajLetters: 'ه بْ', makhrajNoteBn: 'عَنْهُ স্পষ্ট ইযহার; কাসাব্ বড় কলকলা', tajweedRuleBn: 'ইযহার + বড় কলকলা', ruleCategory: 'qalqalah' },
        ],
      },
      {
        ayahNum: '৩–৫',
        arabicFull: 'سَيَصْلٰى نَارًا ذَاتَ لَهَبٍ ۝ وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ ۝ فِيْ جِيْدِهَا حَبْلٌ مِّنْ مَّسَدٍ',
        words: [
          { wordAr: 'سَيَصْلٰى نَارًا ذَاتَ', makhrajLetters: 'ص ذ', makhrajNoteBn: 'ص মোটা + নূন+ذ ইখফা গুন্নাহ', tajweedRuleBn: 'ইস্তিলা + ইখফা', ruleCategory: 'ikhfa' },
          { wordAr: 'الْحَطَبِ', makhrajLetters: 'ح ط ب', makhrajNoteBn: 'ح স্পষ্ট + ط মোটা + শেষে ب কলকলা', tajweedRuleBn: 'বড় কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'حَمَّالَةَ', makhrajLetters: 'مّ', makhrajNoteBn: 'মীম তাশদীদে ২ হরকত নাসিকা গুন্নাহ', tajweedRuleBn: 'ওয়াজিব গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'حَبْلٌ مِّنْ مَّسَدٍ', makhrajLetters: 'بْ مّ دْ', makhrajNoteBn: 'ب কলকলা · তানউইন ও নূনে ইদগাম · শেষে د কলকলা', tajweedRuleBn: 'কলকলা + দ্বি-ইদগাম', ruleCategory: 'qalqalah' },
        ],
      },
    ],
  },
  {
    id: 'surah_ikhlas',
    order: 11,
    surahNameBn: 'সূরা আল-ইখলাস',
    surahNameAr: 'سُورَةُ الْإِخْلَاصِ',
    surahRef: 'পৃষ্ঠা ১৩৫ · সূরা ১১২:১–৪',
    wordsCountBadge: '৪ আয়াত · ১৫ শব্দ',
    focusRuleBn: 'সব ৪ আয়াতের শেষে দাল বড় কলকলা (أَحَدْ, الصَّمَدْ, يَلِدْ, يُوْلَدْ), মোটা লাম, ইদগাম বিলা গুন্নাহ ও ইযহার',
    ayahs: [
      {
        ayahNum: '১–২',
        arabicFull: 'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ',
        words: [
          { wordAr: 'قُلْ', makhrajLetters: 'ق', makhrajNoteBn: 'ক্বফ মোটা + পাতলা লাম', tajweedRuleBn: 'ইস্তিলা ক্বফ', ruleCategory: 'heavy' },
          { wordAr: 'هُوَ اللّٰهُ', makhrajLetters: 'ل', makhrajNoteBn: 'যবরের পর আল্লাহ -> মোটা লাম', tajweedRuleBn: 'লাম তাফখীম', ruleCategory: 'heavy' },
          { wordAr: 'أَحَدٌ ۝', makhrajLetters: 'ح دْ', makhrajNoteBn: 'বড় হা স্পষ্ট + থামলে দাল জোরালো কলকলা', tajweedRuleBn: 'বড় কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'الصَّمَدُ ۝', makhrajLetters: 'ص دْ', makhrajNoteBn: 'শামসী মোটা ص + শেষে বড় কলকলা', tajweedRuleBn: 'ইত্ববাক্ব + কলকলা', ruleCategory: 'qalqalah' },
        ],
      },
      {
        ayahNum: '৩–৪',
        arabicFull: 'لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ',
        words: [
          { wordAr: 'يَلِدْ ۝ يُوْلَدْ', makhrajLetters: 'دْ', makhrajNoteBn: 'মাঝে ও শেষে দাল কলকলা', tajweedRuleBn: 'কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'يَكُنْ لَّهُ', makhrajLetters: 'ن لّ', makhrajNoteBn: 'নূন+ل = গুন্নাহ ছাড়া পূর্ণ মিলন', tajweedRuleBn: 'ইদগাম বিলা গুন্নাহ', ruleCategory: 'idgham' },
          { wordAr: 'كُفُوًا أَحَدٌ', makhrajLetters: 'ف ء دْ', makhrajNoteBn: 'তানউইন+হামজা একদম স্পষ্ট (গুন্নাহ নয়); শেষে কলকলা', tajweedRuleBn: 'ইযহার + বড় কলকলা', ruleCategory: 'izhar' },
        ],
      },
    ],
  },
  {
    id: 'surah_falaq',
    order: 12,
    surahNameBn: 'সূরা আল-ফালাক',
    surahNameAr: 'سُورَةُ الْفَلَقِ',
    surahRef: 'পৃষ্ঠা ১৩৬ · সূরা ১১৩:১–৫',
    wordsCountBadge: '৫ আয়াত · ২৩ শব্দ',
    focusRuleBn: 'বারবার ইখফা (مِنْ شَرِّ) · প্রতি আয়াতে বড় কলকলা (فَلَقْ, خَلَقْ, وَقَبْ, عُقَدْ, حَسَدْ) · ইযহার',
    ayahs: [
      {
        ayahNum: '১–৩',
        arabicFull: 'قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ',
        words: [
          { wordAr: 'أَعُوْذُ', makhrajLetters: 'ع ذ', makhrajNoteBn: 'আইন ও নরম যাল স্পষ্ট', tajweedRuleBn: 'ওয়াও মাদ্দ ২', ruleCategory: 'normal' },
          { wordAr: 'الْفَلَقِ ۝', makhrajLetters: 'قْ', makhrajNoteBn: 'থামলে ক্বফ মোটা ও বড় কলকলা', tajweedRuleBn: 'বড় কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'مِنْ شَرِّ ... خَلَقَ', makhrajLetters: 'ش خ قْ', makhrajNoteBn: 'نْ+ش ইখফা গুন্নাহ; خ ও ق মোটা + বড় কলকলা', tajweedRuleBn: 'ইখফা + কলকলা', ruleCategory: 'ikhfa' },
          { wordAr: 'غَاسِقٍ إِذَا وَقَبَ', makhrajLetters: 'غ ء بْ', makhrajNoteBn: 'তানউইন+হামজা স্পষ্ট (ইযহার) + বা বড় কলকলা', tajweedRuleBn: 'ইযহার + বড় কলকলা', ruleCategory: 'izhar' },
        ],
      },
      {
        ayahNum: '৪–৫',
        arabicFull: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
        words: [
          { wordAr: 'النَّفَّاثَاتِ', makhrajLetters: 'نّ ث', makhrajNoteBn: 'نّ ২ হরকত গুন্নাহ + পাতলা ث', tajweedRuleBn: 'ওয়াজিব গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'الْعُقَدِ', makhrajLetters: 'ع ق دْ', makhrajNoteBn: 'ع স্পষ্ট, ق মোটা, শেষে د বড় কলকলা', tajweedRuleBn: 'বড় কলকলা', ruleCategory: 'qalqalah' },
          { wordAr: 'حَاسِدٍ إِذَا حَسَدَ', makhrajLetters: 'ح دْ', makhrajNoteBn: 'তানউইন+হামজা স্পষ্ট + শেষে د বড় কলকলা', tajweedRuleBn: 'ইযহার + বড় কলকলা', ruleCategory: 'qalqalah' },
        ],
      },
    ],
  },
  {
    id: 'surah_nas',
    order: 13,
    surahNameBn: 'সূরা আন-নাস',
    surahNameAr: 'سُورَةُ النَّاسِ',
    surahRef: 'পৃষ্ঠা ১৩৭ · সূরা ১১৪:১–৬',
    wordsCountBadge: '৬ আয়াত · ২০ শব্দ',
    focusRuleBn: '৬ বার ওয়াজিব নূন গুন্নাহ (النَّاسِ, الْخَنَّاسِ, الْجِنَّةِ) · ইখফা · সীন শীষ · ৩SS',
    ayahs: [
      {
        ayahNum: '১–৪',
        arabicFull: 'قُلْ أَعُوْذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
        words: [
          { wordAr: 'النَّاسِ', makhrajLetters: 'نّ س', makhrajNoteBn: 'নূন তাশদীদে ২ হরকত নাসিকা গুন্নাহ', tajweedRuleBn: 'ওয়াজিব গুন্নাহ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'ghunnah' },
          { wordAr: 'مِنْ شَرِّ', makhrajLetters: 'ش رّ', makhrajNoteBn: 'نْ+ش ২ হরকত ইখফা গুন্নাহ', tajweedRuleBn: 'ইখফা', ruleCategory: 'ikhfa' },
          { wordAr: 'الْوَسْوَاسِ', makhrajLetters: 'س', makhrajNoteBn: 'দুটি পাতলা সীন শীষ', tajweedRuleBn: 'কামারী', ruleCategory: 'normal' },
          { wordAr: 'الْخَنَّاسِ', makhrajLetters: 'خ نّ', makhrajNoteBn: 'خ ↑ মোটা + نّ ২ হরকত গুন্নাহ', tajweedRuleBn: 'ইস্তিলা + গুন্নাহ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'ghunnah' },
        ],
      },
      {
        ayahNum: '৫–৬',
        arabicFull: 'الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
        words: [
          { wordAr: 'صُدُوْرِ', makhrajLetters: 'ص ر', makhrajNoteBn: 'ص মোটা, যেরের পর র পাতলা', tajweedRuleBn: 'ইত্ববাক্ব', ruleCategory: 'heavy' },
          { wordAr: 'الْجِنَّةِ', makhrajLetters: 'ج نّ', makhrajNoteBn: 'نّ ২ হরকত নাসিকা সুর', tajweedRuleBn: 'ওয়াজিব গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'وَالنَّاسِ', makhrajLetters: 'نّ', makhrajNoteBn: 'শামসী নূনে গুন্নাহ ও ৩SS', tajweedRuleBn: 'গুন্নাহ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'ghunnah' },
        ],
      },
    ],
  },
  {
    id: 'ayatul_kursi_rabbana',
    order: 14,
    surahNameBn: 'রব্বানা দোয়া ও আয়াতুল কুরসী',
    surahNameAr: 'رَبَّنَا وَآيَةُ الْكُرْسِيِّ',
    surahRef: 'পৃষ্ঠা ১৩৮ · ২:২০১ ও ২:২৫৫',
    wordsCountBadge: 'পূর্ণ দোয়া ও কুরসী আয়াত',
    focusRuleBn: 'রব্বানা আতিনা + আয়াতুল কুরসীর বিরতি (জিম ওয়াকফ), মুনফাসিল, শামসী-কামারী ও হামজা সাকিন',
    ayahs: [
      {
        ayahNum: '২:২০১',
        arabicFull: 'رَبَّنَا اٰتِنَا فِي الدُّنْيَا حَسَنَةً وَّفِي الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ',
        words: [
          { wordAr: 'فِي الدُّنْيَا', makhrajLetters: 'د ن', makhrajNoteBn: 'দুনইয়া (৪ ব্যতিক্রমের ১টি — ইদগাম নয়, স্পষ্ট!)', tajweedRuleBn: 'ইযহার-ই-মুতলাক', ruleCategory: 'izhar' },
          { wordAr: 'حَسَنَةً وَّ', makhrajLetters: 'ح وّ', makhrajNoteBn: 'তানউইন+ওয়াও ২ হরকত গুন্নাহ', tajweedRuleBn: 'ইদগাম বি-গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'النَّارِ', makhrajLetters: 'نّ ر', makhrajNoteBn: 'نّ গুন্নাহ + ৩SS + মোটা রা', tajweedRuleBn: 'গুন্নাহ + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
        ],
      },
      {
        ayahNum: '২:২৫৫ (১ম)',
        arabicFull: 'اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَّلَا نَوْمٌ',
        words: [
          { wordAr: 'اللّٰهُ لَا إِلٰهَ', makhrajLetters: 'ل', makhrajNoteBn: 'শুরুতে মোটা লাম + ৪-৫ টান মুনফাসিল', tajweedRuleBn: 'তাফখীম + মুনফাসিল', ruleCategory: 'madd' },
          { wordAr: 'الْقَيُّوْمُ ۚ', makhrajLetters: 'ق', makhrajNoteBn: 'ক্বফ মোটা + ج বিরতি চিহ্নে ৩SS ওয়াকফ', tajweedRuleBn: 'ওয়াকফে জায়িয (৩SS)', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
          { wordAr: 'تَأْخُذُهُ', makhrajLetters: 'ءْ خ ذ', makhrajNoteBn: 'হামজা সাকিন হালকা ধাক্কা + خ মোটা + উল্টা পেশ', tajweedRuleBn: 'হামজা সাকিন', ruleCategory: 'normal' },
          { wordAr: 'سِنَةٌ وَّلَا نَوْمٌ', makhrajLetters: 'وّ وْ', makhrajNoteBn: 'তানউইন+ওয়াও গুন্নাহ; থামলে নওম (লীন ৩SS)', tajweedRuleBn: 'ইদগাম + ৩SS লীন', threeSSNote: '২/৪/৬', ruleCategory: 'ghunnah' },
        ],
      },
      {
        ayahNum: '২:২৫৫ (২য়)',
        arabicFull: 'مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيْهِمْ وَمَا خَلْفَهُمْ',
        words: [
          { wordAr: 'مَنْ ذَا الَّذِيْ', makhrajLetters: 'ذ', makhrajNoteBn: 'نْ+ذ ইখফা গুন্নাহ', tajweedRuleBn: 'ইখফা', ruleCategory: 'ikhfa' },
          { wordAr: 'عِنْدَهُ إِلَّا', makhrajLetters: 'ع د', makhrajNoteBn: 'نْ+দ ইখফা + সিলা কুবরা ৪-৫ টান', tajweedRuleBn: 'ইখফা + মুনফাসিল', ruleCategory: 'madd' },
          { wordAr: 'بِإِذْنِهِ ۚ ... مَا بَيْنَ', makhrajLetters: 'ذ', makhrajNoteBn: 'খাড়া যের ২ টান + বয়না নরম লীন', tajweedRuleBn: 'সগিরা + লীন', ruleCategory: 'normal' },
        ],
      },
    ],
  },
  {
    id: 'baqarah_last_3',
    order: 15,
    surahNameBn: 'সূরা আল-বাকারাহ (শেষ ২–৩ আয়াত)',
    surahNameAr: 'خَوَاتِيْمُ الْبَقَرَةِ (٢:٢٨٤–٢٨٦)',
    surahRef: 'পৃষ্ঠা ১৩৯ · সূরা ২:২৮৪–২৮৬',
    wordsCountBadge: 'রব্বানা লা তুআখিযনা · দীর্ঘ দোয়া',
    focusRuleBn: 'আমেনার রাসূলু ও দীর্ঘ শ্বাসে বিরতি নিয়ম (মুনফাসিল, মুত্তাসিল, ইদগাম বিলা গুন্নাহ)',
    ayahs: [
      {
        ayahNum: '২:২৮৫',
        arabicFull: 'اٰمَنَ الرَّسُوْلُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَّبِّهِ وَالْمُؤْمِنُوْنَ ۚ كُلٌّ اٰمَنَ بِاللّٰهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ',
        words: [
          { wordAr: 'بِمَا أُنْزِلَ', makhrajLetters: 'ز', makhrajNoteBn: '৪-৫ টান মুনফাসিল + نْ+ز ইখফা', tajweedRuleBn: 'মুনফাসিল + ইখফা', ruleCategory: 'ikhfa' },
          { wordAr: 'مِنْ رَّبِّهِ', makhrajLetters: 'رّ', makhrajNoteBn: 'নূন+রা গুন্নাহ ছাড়া পূর্ণ ইদগাম', tajweedRuleBn: 'ইদগাম বিলা গুন্নাহ', ruleCategory: 'idgham' },
          { wordAr: 'وَالْمُؤْمِنُوْنَ', makhrajLetters: 'ءْ', makhrajNoteBn: 'হামজা সাকিন (টান নয়, ধাক্কা!)', tajweedRuleBn: 'হামজা সাকিন', ruleCategory: 'normal' },
          { wordAr: 'كُلٌّ اٰمَنَ ... وَمَلَائِكَتِهِ', makhrajLetters: 'ء', makhrajNoteBn: 'তানউইন+হামজা স্পষ্ট; মালাইকাতিহী মুত্তাসিল ৪-৫', tajweedRuleBn: 'ইযহার + মুত্তাসিল', ruleCategory: 'madd' },
        ],
      },
      {
        ayahNum: '২:২৮৬',
        arabicFull: 'لَا يُكَلِّفُ اللّٰهُ نَفْسًا إِلَّا وُسْعَهَا ... رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۚ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا',
        words: [
          { wordAr: 'نَفْسًا إِلَّا', makhrajLetters: 'ع', makhrajNoteBn: 'তানউইন+হামজা স্পষ্ট (ইযহার)', tajweedRuleBn: 'ইযহার', ruleCategory: 'izhar' },
          { wordAr: 'طَاقَةَ', makhrajLetters: 'ط ق', makhrajNoteBn: 'ط ও ق উভয়ই মোটা ইস্তিলা', tajweedRuleBn: 'দ্বি-ইস্তিলা', ruleCategory: 'heavy' },
          { wordAr: 'وَاعْفُ عَنَّا', makhrajLetters: 'ع نّ', makhrajNoteBn: 'আইন সাকিন স্পষ্ট + نّ ২ হরকত গুন্নাহ', tajweedRuleBn: 'ওয়াজিব গুন্নাহ', ruleCategory: 'ghunnah' },
          { wordAr: 'وَاغْفِرْ لَنَا وَارْحَمْنَا', makhrajLetters: 'غ ر ح', makhrajNoteBn: 'غ মোটা + যেরের পর র পাতলা + ح স্পষ্ট', tajweedRuleBn: 'পাতলা রা', ruleCategory: 'heavy' },
        ],
      },
    ],
  },
  {
    id: 'hashr_imran_nisa_ahzab',
    order: 16,
    surahNameBn: 'হাশর (২২–২৪) · আলে ইমরান (১০২) · নিসা (১) · আহযাব (৭০–৭১)',
    surahNameAr: 'آيَاتٌ مُخْتَارَةٌ وَالْخُطْبَةُ',
    surahRef: 'পৃষ্ঠা ১৪০–১৪১',
    wordsCountBadge: 'খুতবাহ ও দোয়ার বিশেষ আয়াতসমূহ',
    focusRuleBn: 'খুতবাহ ও দৈনন্দিন দোয়ায় সর্বাধিক পঠিত আসমাউল হুসনা ও তাকওয়ার আয়াতসমূহ',
    ayahs: [
      {
        ayahNum: '৫৯:২২–২৩ (হাশর)',
        arabicFull: 'هُوَ اللّٰهُ الَّذِيْ لَا إِلٰهَ إِلَّا هُوَ ۖ عَالِمُ الْغَيْبِ وَالشَّهَادَةِ ... اَلْمَلِكُ الْقُدُّوْسُ السَّلَامُ الْمُؤْمِنُ',
        words: [
          { wordAr: 'عَالِمُ الْغَيْبِ', makhrajLetters: 'ع غ', makhrajNoteBn: 'আইন ও গাইন উভয়ের সঠিক মাখরাজ', tajweedRuleBn: 'কামারী', ruleCategory: 'normal' },
          { wordAr: 'الْقُدُّوْسُ السَّلَامُ', makhrajLetters: 'ق دّ س', makhrajNoteBn: 'ق মোটা, د তাশদীদ; থামলে ৩SS', tajweedRuleBn: 'কামারী ও শামসী + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'waqf' },
          { wordAr: 'الْعَزِيْزُ الْجَبَّارُ الْمُتَكَبِّرُ', makhrajLetters: 'ز ج ر', makhrajNoteBn: 'থামলে রা মোটা, শেষে হামস', tajweedRuleBn: 'ইস্তিলা রা', ruleCategory: 'heavy' },
        ],
      },
      {
        ayahNum: '৩:১০২ ও ৪:১ ও ৩৩:৭০–৭১',
        arabicFull: 'يَا أَيُّهَا الَّذِيْنَ اٰمَنُوا اتَّقُوا اللّٰهَ حَقَّ تُقَاتِهِ ... وَقُوْلُوْا قَوْلًا سَدِيْدًا',
        words: [
          { wordAr: 'اتَّقُوا اللّٰهَ', makhrajLetters: 'ق ل', makhrajNoteBn: 'শুরুতে হামযাতুল ওয়াসল যের ("ইত্তাকুল্লহ") + মোটা লাম', tajweedRuleBn: 'হামযাতুল ওয়াসল + তাফখীম', ruleCategory: 'heavy' },
          { wordAr: 'اَلْأَرْحَامَ', makhrajLetters: 'ر ح', makhrajNoteBn: 'র মোটা + বড় হা পরিষ্কার', tajweedRuleBn: 'কামারী + ৩SS', threeSSNote: '২/৪/৬', ruleCategory: 'heavy' },
          { wordAr: 'قَوْلًا سَدِيْدًا', makhrajLetters: 'ق س', makhrajNoteBn: 'تানউইন+স ইখফা গুন্নাহ; থামলে ২ টান আলিফ মাদ্দ', tajweedRuleBn: 'ইখফা + মাদ্দে ইওয়াদ', ruleCategory: 'ikhfa' },
        ],
      },
    ],
  },
];
