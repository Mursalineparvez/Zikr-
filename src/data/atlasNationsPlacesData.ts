import { AtlasEntry } from './atlasTypes';
import { makeLoc, makeRoute } from './atlasGeoHelpers';

export const ATLAS_NATIONS_PLACES_ENTRIES: AtlasEntry[] = [
  {
    id: 'iram_dhatul_imad',
    order: 28,
    category: 'nations_landmarks',
    pdfPages: 'pp. 151–152',
    eraEn: 'Era of First ‘Ad',
    eraBn: 'প্রথম আদ জাতির যুগ',
    titleEn: "Iram of the Pillars (Iram Dhatul-'Imad)",
    titleBn: 'স্তম্ভসমূহ বিশিষ্ট ইরাম নগরী (ইরাম যাতুল ইমাদ)',
    titleAr: 'إرم ذات العماد',
    subtitleEn: 'City of Tall Pillars — Yemen/Hadramawt, Damascus, or Alexandria Traditions',
    subtitleBn: 'শাদ্দাদ বিন আদ কর্তৃক নির্মিত নগরী: ইয়েমেন/হাদরামাউত, দামেস্ক বা আলেকজান্দ্রিয়া অভিমত',
    summaryEn:
      'Described in Surah Al-Fajr (89:6–14) as "the like of which was never created in the lands." Classical historians attribute its monumental pillared construction to Shaddad ibn ‘Ad, mapping scholarly identifications across southern Arabia (east of Yemen / between San‘a and Hadramawt near ‘Adan), Damascus, and Alexandria.',
    summaryBn:
      'সূরা আল-ফাজর (৮৯:৬-১৪)-এ "যার সমতুল্য কোনো নগরী পৃথিবীতে সৃষ্ট হয়নি" বলে বর্ণিত ইরাম যাতুল ইমাদ। শাদ্দাদ বিন আদ কর্তৃক নির্মিত এ নগরীর সম্ভাব্য অবস্থান মানচিত্রে দক্ষিণ আরবের সানআ-হাদরামাউত (এডেন) অঞ্চল, দামেস্ক অথবা আলেকজান্দ্রিয়ায় চিহ্নিত করা হয়েছে।',
    historicalNotesEn: [
      'Mentioned alongside Thamud (who carved rocks in the valley) and Pharaoh of the Stakes.',
      'Modern remote sensing in southern Oman/Rub‘ al-Khali uncovered ancient Ubar ("Atlantis of the Sands").',
    ],
    historicalNotesBn: [
      'আদ, সামুদ ও ফেরাউনের অহংকারী শক্তির দৃষ্টান্ত হিসেবে সূরা ফাজরে উল্লেখিত।',
    ],
    regionFocus: 'yemen',
    locations: [
      makeLoc('iram_hadramawt', 'Iram Region (Between San‘a, Hadramawt & Ubar)', 'ইরাম (সানআ-হাদরামাউত-উবার অঞ্চল)', 17.20, 49.80, 'ancient_nation', { nameAr: 'إرم ذات العماد' }),
      makeLoc('damascus_iram', 'Damascus (Alternate Classical View)', 'দামেস্ক (বিকল্প অভিমত)', 33.51, 36.29, 'landmark'),
      makeLoc('alexandria_iram', 'Alexandria (Alternate Classical View)', 'আলেকজান্দ্রিয়া (বিকল্প অভিমত)', 31.20, 29.92, 'landmark'),
    ],
    verseOccurrences: [
      { surah: 89, surahNameEn: 'Al-Fajr', surahNameBn: 'আল-ফাজর', ayahs: '6–14' },
    ],
    linkedSurahs: [89],
    topicKeywords: ['ইরাম', 'আদ জাতি', 'iram'],
  },
  {
    id: 'dwellers_ar_rass',
    order: 29,
    category: 'nations_landmarks',
    pdfPages: 'pp. 153–154',
    eraEn: 'Ancient Punished Nations',
    eraBn: 'প্রাচীন ধ্বংসপ্রাপ্ত জাতি',
    titleEn: 'The Dwellers of Ar-Rass (Ashab Ar-Rass)',
    titleBn: 'আসহাবুর রাস (কুয়োর অধিবাসী জাতি)',
    titleAr: 'أصحاب الرس',
    subtitleEn: 'Al-Falaj (Al-Yamamah), Hadramawt, Azerbaijan (Ar-Ran Valley), or Thamud',
    subtitleBn: 'আল-ইয়ামামার ফালাজ, হাদরামাউত, আজারবাইজানের আর-রান উপত্যকা অথবা সামুদ অঞ্চল',
    summaryEn:
      'Mentioned twice in the Qur’an alongside ‘Ad and Thamud (25:38; 50:12). Literally meaning "the people of the unlined well/river," the Atlas maps four classical locations proposed by geographers and Mufassirun: Al-Falaj in Al-Yamamah (Najd), a village in Hadramawt, the Aras (Ar-Ran) river valley in Azerbaijan, and residual Thamud settlements.',
    summaryBn:
      'কুরআনে দুইবার (২৫:৩৮; ৫০:১২) আদ ও সামুদের সাথে আসহাবুর রাসের উল্লেখ আছে। "রাস" অর্থ খননকৃত কূপ বা নদী। মুফাসসির ও ঐতিহাসিকদের মতে এর সম্ভাব্য অবস্থান ৪টি: আল-ইয়ামামার ফালাজ, হাদরামাউতের এক জনপদ, আজারবাইজানের আর-রান (আরাস) নদী উপত্যকা এবং সামুদ অঞ্চল।',
    historicalNotesEn: [
      'Tradition holds they threw their Prophet into a deep well ("Rass") and worshipped a sacred tree or stars before facing destruction.',
    ],
    historicalNotesBn: [
      'বর্ণিত আছে তারা তাদের নবীকে গভীর কূপে নিক্ষেপ করে হত্যা করেছিল এবং বৃক্ষ ও নক্ষত্র পূজা করত।',
    ],
    regionFocus: 'middle_east',
    locations: [
      makeLoc('falaj_yamamah', 'Al-Falaj (Al-Yamamah, Najd)', 'আল-ফালাজ (আল-ইয়ামামা, নজদ)', 22.29, 46.73, 'ancient_nation'),
      makeLoc('ar_ran_azerbaijan', 'Ar-Ran / Aras River Valley (Azerbaijan)', 'আর-রান / আরাস উপত্যকা (আজারবাইজান)', 39.95, 48.05, 'ancient_nation'),
      makeLoc('rass_hadramawt', 'Hadramawt Village Tradition', 'হাদরামাউত (বিকল্প স্থান)', 15.85, 48.75, 'ancient_nation'),
    ],
    verseOccurrences: [
      { surah: 25, surahNameEn: 'Al-Furqan', surahNameBn: 'আল-ফুরকান', ayahs: '38' },
      { surah: 50, surahNameEn: 'Qaf', surahNameBn: 'ক্বাফ', ayahs: '12' },
    ],
    linkedSurahs: [25, 50],
    topicKeywords: ['আসহাবুর রাস', 'rass'],
  },
  {
    id: 'people_of_tubba',
    order: 30,
    category: 'nations_landmarks',
    pdfPages: 'pp. 155–156',
    eraEn: 'Himyarite Kingdom of Yemen',
    eraBn: 'ইয়েমেনের হিমিয়ারি শাসনামল',
    titleEn: "People of Tubba' (Himyarite Rulers of Yemen)",
    titleBn: 'তুব্বা জাতি (ইয়েমেনের হিমিয়ারি রাজবংশ)',
    titleAr: 'قوم تبع',
    subtitleEn: 'Yemen (Ma’rib & Zafar / San‘a) → Makkah (First Kiswah) → Iraq → Samarqand',
    subtitleBn: 'ইয়েমেন (মারিব-যফার-সানআ) → মক্কা (প্রথম কাবার গিলাফ পরান) → ইরাক → সমরকন্দ',
    summaryEn:
      'Mentioned in 44:37 and 50:14. "Tubba‘" was the royal title of the Himyarite kings who ruled Yemen, Hadramawt, Saba, and Himyar from Ma’rib, Zafar, and San‘a. Atlas traces King As‘ad Abu Karib’s epic expedition: from Yemen to Yathrib and Makkah—where he was the FIRST person in history to clothe the Ka‘bah with a full Kiswah—and campaigns extending through Iraq to Samarqand.',
    summaryBn:
      'সূরা দুখান (৪৪:৩৭) ও সূরা ক্বাফ (৫০:১৪)-এ তুব্বা জাতির উল্লেখ রয়েছে। সাবা, হিমিয়ার ও হাদরামাউতের শাসকদের উপাধি ছিল "তুব্বা"। মানচিত্রে মারিব, যফার ও সানআ থেকে তুব্বার ইয়াসরিব ও মক্কা অভিযান দেখানো হয়েছে—তিনিই ইতিহাসে প্রথম ব্যক্তি যিনি পবিত্র কাবা শরীফে সম্পূর্ণ গিলাফ (কিসওয়াহ) পরান! তাঁর অভিযান ইরাক থেকে সমরকন্দ পর্যন্ত বিস্তৃত ছিল।',
    historicalNotesEn: [
      'Prophet Muhammad ﷺ forbade reviling Tubba‘, noting that Tubba‘ (As‘ad Abu Karib) himself embraced true faith while his people rejected his call.',
      'First ruler recorded to drape the Holy Ka‘bah with woven Yemeni textiles (Kiswah).',
    ],
    historicalNotesBn: [
      'রাসূলুল্লাহ ﷺ তুব্বাকে গালি দিতে নিষেধ করেছেন, কারণ তুব্বা আসআদ আবু কারিব ঈমান এনেছিলেন যদিও তাঁর জাতি অবাধ্য ছিল।',
    ],
    regionFocus: 'all',
    locations: [
      makeLoc('zafar_yemen', 'Zafar (Himyarite Capital, Yemen)', 'যফার (হিমিয়ারি রাজধানী, ইয়েমেন)', 14.21, 44.40, 'ancient_nation', { nameAr: 'ظفار - حمير' }),
      makeLoc('marib_tubba', "Ma'rib & San'a", 'মারিব ও সানআ', 15.36, 44.20, 'ancient_nation'),
      makeLoc('makkah_kiswah', 'Makkah (First Draping of Ka‘bah Kiswah)', 'মক্কা (প্রথম কাবায় গিলাফ পরানো)', 21.42, 39.82, 'holy_city'),
      makeLoc('samarqand_tubba', 'Samarqand (Eastern Campaign Extent)', 'সমরকন্দ (পূর্বতম অভিযান)', 39.65, 66.96, 'landmark'),
    ],
    routes: [
      makeRoute('tubba_expedition', 'Tubba‘ Campaign: Yemen → Makkah/Madinah → Iraq → Samarqand', 'ইয়েমেন → মক্কা/মদিনা → ইরাক → সমরকন্দ', '#d97706', [
        [14.21, 44.40], [21.42, 39.82], [24.47, 39.61], [32.54, 44.42], [35.69, 51.39], [39.65, 66.96],
      ]),
    ],
    verseOccurrences: [
      { surah: 44, surahNameEn: 'Ad-Dukhan', surahNameBn: 'আদ-দুখান', ayahs: '37' },
      { surah: 50, surahNameEn: 'Qaf', surahNameBn: 'ক্বাফ', ayahs: '14' },
    ],
    linkedSurahs: [44, 50],
    topicKeywords: ['তুব্বা জাতি', 'tubba', 'ইয়েমেন'],
  },
  {
    id: 'yajuj_majuj',
    order: 31,
    category: 'nations_landmarks',
    pdfPages: 'pp. 157–159, 360',
    eraEn: 'Ancient Eurasian Frontier & End Times',
    eraBn: 'প্রাচীন ইউরেশীয় সীমান্ত ও কিয়ামতের পূর্বলক্ষণ',
    titleEn: "Ya'juj & Ma'juj (Gog & Magog) and As-Saddain",
    titleBn: 'ইয়াজূজ-মাজূজ ও আস-সাদ্দাইন (দুই পর্বতের প্রাচীর)',
    titleAr: 'يأجوج ومأجوج والسدّين',
    subtitleEn: 'Caucasus / Derbend Pass (As-Saddain) & Central Asian / Eurasian Steppes',
    subtitleBn: 'ককেশাস / দারবান্দ গিরিপথ এবং মধ্য এশিয়া ও মঙ্গোলীয় স্তেপ অঞ্চল',
    summaryEn:
      'Recounted in Surah Al-Kahf (18:93–98) and Al-Anbiya’ (21:96). Atlas maps the Eurasian/Central Asian belt of nomadic Turkic/Mongolic steppe peoples behind the Caucasus ("As-Saddain" — Between the Two Mountain Barriers), specifically highlighting the Derbend (Bab Al-Abwab) / Daryal pass between the Caspian and Black Seas where Dhul-Qarnain poured molten copper over iron blocks.',
    summaryBn:
      'সূরা আল-কাহফ (১৮:৯৩-৯৮) ও আম্বিয়া (২১:৯৬)-এ বর্ণিত ইয়াজূজ-মাজূজ এবং যুলকারনাইন নির্মিত লৌহ-তাম্র প্রাচীর (আস-সাদ্দাইন)। এটলাস (পৃ. ১৫৭-১৫৯ ও পরিশিষ্ট পৃ. ৩৬০) অনুযায়ী মধ্য এশিয়া ও ইউরেশীয় স্তেপ অঞ্চল এবং কাস্পিয়ান ও কৃষ্ণ সাগরের মধ্যবর্তী ককেশাসের দারবান্দ (বাবুল আবওয়াব) ও দারিয়াল গিরিপথে প্রাচীরটির অবস্থান চিহ্নিত হয়েছে।',
    historicalNotesEn: [
      'Dhul-Qarnain traveled west, east, and north to the mountain pass ("As-Saddain") to seal off Ya’juj & Ma’juj’s raids using iron ingots and molten copper/brass (Qitr).',
      'Appendix (p. 360) specifically examines Derbend (Bab Al-Abwab) on the Caspian-Caucasus defile.',
    ],
    historicalNotesBn: [
      'যুলকারনাইন লোহার পাত ও গলিত তামা (ক্বিতর) ঢেলে দুই পাহাড়ের মধ্যবর্তী গিরিপথ (আস-সাদ্দাইন) বন্ধ করে দেন।',
    ],
    regionFocus: 'eurasia',
    locations: [
      makeLoc('derbend_saddain', 'As-Saddain / Derbend Pass (Caucasus–Caspian)', 'আস-সাদ্দাইন / দারবান্দ গিরিপথ (ককেশাস)', 42.06, 48.29, 'landmark', { nameAr: 'السدّين / باب الأبواب' }),
      makeLoc('daryal_gorge', 'Daryal Pass (Central Caucasus)', 'দারিয়াল গিরিপথ', 42.74, 44.62, 'landmark'),
      makeLoc('eurasian_steppe', 'Eurasian Steppe / Altai–Mongolia Belt', 'ইউরেশীয় স্তেপ / মধ্য এশিয়া অঞ্চল', 47.0, 88.0, 'ancient_nation'),
    ],
    verseOccurrences: [
      { surah: 18, surahNameEn: 'Al-Kahf', surahNameBn: 'আল-কাহফ', ayahs: '93–98' },
      { surah: 21, surahNameEn: "Al-Anbiya'", surahNameBn: 'আল-আম্বিয়া', ayahs: '96' },
    ],
    linkedSurahs: [18, 21],
    topicKeywords: ['ইয়াজুজ মাজুজ', 'yajuj', 'majuj', 'ধর্মসমূহ', 'সাদ্দাইন'],
  },
  {
    id: 'harut_marut_babylon',
    order: 32,
    category: 'nations_landmarks',
    pdfPages: 'pp. 160–162',
    eraEn: 'Ancient Babylonian Era',
    eraBn: 'প্রাচীন বাবিল সভ্যতা',
    titleEn: 'Harut & Marut in Babylon (Babil)',
    titleBn: 'বাবিল শহরে হারূত ও মারূত',
    titleAr: 'هاروت وماروت في بابل',
    subtitleEn: 'Trial of Magic at Babylon Between the Tigris and Euphrates',
    subtitleBn: 'দজলা-ফোরাতের মধ্যবর্তী বাবিল (কারবালা-কুফার নিকট) নগরীতে জাদু পরীক্ষার বিবরণ',
    summaryEn:
      'Mentioned in Al-Baqarah 2:102. When sorcery spread and malicious rumours impugned Prophet Sulaiman (AS), Allah sent two angels, Harut and Marut, to Babylon (located on the Euphrates between Baghdad, Karbala, and Al-Kufah) explicitly warning every inquirer: "We are only a trial, so do not disbelieve."',
    summaryBn:
      'সূরা বাকারা (২:১০২)-এ উল্লেখিত জাদুবিদ্যার মহাপরীক্ষার কেন্দ্র ছিল দজলা-ফোরাতের মধ্যবর্তী বাবিল নগরী (ইরাকের কারবালা ও কুফার নিকটে)। হারূত ও মারূত ফেরেশতাদ্বয় সতর্ক করে বলতেন: "আমরা কেবল পরীক্ষা মাত্র, অতএব তোমরা কুফরি করো না।"',
    historicalNotesEn: [
      'Clarifies Sulaiman (AS) never practiced magic; rather devils fabricated sorcery after him.',
      'Atlas maps ancient Babylon ruins ~85 km south of Baghdad near Hillah/Karbala/Kufah.',
    ],
    historicalNotesBn: [
      'হযরত সুলাইমান (আ.) কখনো জাদু করেননি; শয়তানরাই কুফরি ও জাদু প্রচার করত (২:১০২)।',
    ],
    regionFocus: 'mesopotamia',
    locations: [
      makeLoc('babylon_harut', 'Babylon (Babil Ruins near Karbala / Hillah)', 'বাবিল (কারবালা ও কুফার নিকট)', 32.54, 44.42, 'ancient_nation', { nameAr: 'بابل' }),
    ],
    verseOccurrences: [
      { surah: 2, surahNameEn: 'Al-Baqarah', surahNameBn: 'আল-বাকারাহ', ayahs: '102' },
    ],
    linkedSurahs: [2],
    topicKeywords: ['হারুত মারুত', 'যাদু', 'বাবিল', 'harut', 'marut'],
  },
  {
    id: 'dwellers_antioch',
    order: 33,
    category: 'nations_landmarks',
    pdfPages: 'pp. 163–165',
    eraEn: 'Early Post-‘Isa Century',
    eraBn: 'ঈসা (আ.)-এর অব্যবহিত পরবর্তী শতক',
    titleEn: 'Dwellers of the Town — Antioch (Antakiyah)',
    titleBn: 'জনপদবাসী ও হাবীব আন-নাজ্জার — আনতাকিয়াহ (অ্যান্টিয়ক)',
    titleAr: 'أصحاب القرية (أنطاكية) وحبيب النجار',
    subtitleEn: 'Three Messengers (Sadiq, Masduq, Sham‘un) & Martyrdom of Habib An-Najjar (Surah Ya-Sin)',
    subtitleBn: 'আসী নদীর তীরে আনতাকিয়াহ: তিনজন রাসূল (সাদিক, মাসদুক ও শামউন) এবং হাবীব আন-নাজ্জারের শাহাদাত',
    summaryEn:
      'Narrated in Surah Ya-Sin (36:13–29). Located on the Orontes (Al-‘Asi) River, Antioch (Antakiyah) received two messengers—traditionally named Sadiq and Masduq—reinforced by a third, Sham‘un. As the townspeople threatened them, a believing carpenter from the farthest part of the city—Habib An-Najjar—ran to defend the truth, gained martyrdom, and entered Paradise.',
    summaryBn:
      'সূরা ইয়াসীন (৩৬:১৩-২৯)-এ বর্ণিত জনপদ হলো আসী নদীর তীরবর্তী ঐতিহাসিক আনতাকিয়াহ। সেখানে প্রথমে দুজন (বর্ণনামতে সাদিক ও মাসদুক) এবং পরে তৃতীয় রাসূল (শামউন) প্রেরিত হন। জনপদবাসী তাঁদের প্রত্যাখ্যান করলে শহরের দূরপ্রান্ত থেকে ছুটে আসেন এক ঈমানদার ব্যক্তি—হাবীব আন-নাজ্জার, যিনি সত্যের সাক্ষ্য দিয়ে শহীদ হন ও জান্নাতে প্রবেশ করেন।',
    historicalNotesEn: [
      'Built near Mount Habib An-Najjar by the Asi (Orontes) River in ancient northern Syria (modern Hatay, Turkey).',
      'His tomb and shrine remain renowned in Antioch.',
    ],
    historicalNotesBn: [
      'আনতাকিয়ায় হাবীব আন-নাজ্জারের কবর ও মসজিদ আজও ঐতিহাসিকভাবে সংরক্ষিত।',
    ],
    regionFocus: 'levant',
    locations: [
      makeLoc('antioch_antakiyah', 'Antakiyah (Antioch on Asi River)', 'আনতাকিয়াহ (আসী নদীর তীরে)', 36.202, 36.160, 'ancient_nation', { nameAr: 'أنطاكية' }),
    ],
    verseOccurrences: [
      { surah: 36, surahNameEn: 'Ya-Sin', surahNameBn: 'ইয়াসীন', ayahs: '13–29' },
    ],
    linkedSurahs: [36],
    topicKeywords: ['আসহাবে ইয়াসীন', 'হাবীব', 'antioch', 'যুল', 'ইতিহাস'],
  },
  {
    id: 'ashab_al_kahf',
    order: 34,
    category: 'nations_landmarks',
    pdfPages: 'pp. 166–170',
    eraEn: 'Era of Emperor Decius (Diqyanus, c. 250 CE)',
    eraBn: 'রোমান সম্রাট দিকিয়ানূসের যুগ (আনু. ২৫০ খ্রি.)',
    titleEn: 'People of the Cave (Ashab Al-Kahf & Ar-Raqim)',
    titleBn: 'আসহাবে কাহফ ও আর-রাকীম (গুহাবাসী যুবকগণ)',
    titleAr: 'أصحاب الكهف والرقيم',
    subtitleEn: 'Ephesus/Aphsos (Anatolia) vs. Ar-Raqim (Amman/Petra, Jordan) — 300 Solar / 309 Lunar Years',
    subtitleBn: 'আনাতোলিয়ার আফসোস (ইফেসাস) বনাম জর্ডানের আর-রাকীম — ৩০০ সৌর / ৩০৯ চান্দ্র বছর নিদ্রা',
    summaryEn:
      'Recounted in Surah Al-Kahf (18:9–26). Fleeing the idolatrous Roman Emperor Diqyanus (Decius), young monotheist believers and their dog (Qitmir) took shelter in a mountain cave where Allah kept them asleep for 300 solar years—exactly 309 lunar years! The Atlas maps the two foremost archaeological candidates: (1) Aphsos / Ephesus northwest of Tarsus in Anatolia, and (2) Ar-Raqim (Al-Kahf) near Amman / Petra in Jordan.',
    summaryBn:
      'সূরা আল-কাহফ (১৮:৯-২৬)-এ বর্ণিত একত্ববাদী যুবকদের বিস্ময়কর ঘটনা। মূর্তিপূজারি রাজা দিকিয়ানূস (ডেসিয়াস)-এর জুলুম থেকে বাঁচতে তাঁরা একটি গুহায় আশ্রয় নেন এবং ৩০০ সৌর বছর তথা হিজরি চান্দ্র হিসাবে ঠিক ৩০৯ বছর ঘুমিয়ে থাকেন! এটলাসে প্রধান দুটি প্রত্নতাত্ত্বিক স্থান মানচিত্রে দেখানো হয়েছে: (১) আনাতোলিয়ার তারসুসের উত্তর-পশ্চিমে আফসোস/ইফেসাস এবং (২) জর্ডানের আম্মান/পেত্রার নিকট আর-রাকীম (আল-কাহফ)।',
    historicalNotesEn: [
      'Mathematical harmony noted in 18:25: 300 solar years × 365.2422 days = 109,572.66 days ≈ 309 lunar years × 354.367 days = 109,499.4 days.',
      'Jordan’s Cave of Ar-Raqim (near Sahab/Amman) contains seven ancient rock tombs and ruins of an early mosque built above it matching 18:21.',
    ],
    historicalNotesBn: [
      'সৌর ৩০০ বছর এবং চান্দ্র ৩০৯ বছরের গাণিতিক সামঞ্জস্য (১৮:২৫) কুরআনের অন্যতম অনন্য বৈজ্ঞানিক নিদর্শন।',
      'জর্ডানের আম্মানের নিকট আর-রাকীম গুহায় ৭টি পাথুরে কবর ও তার ওপরে প্রাচীন মসজিদের ধ্বংসাবশেষ (১৮:২১) বিদ্যমান।',
    ],
    regionFocus: 'levant',
    locations: [
      makeLoc('ar_raqim_amman', 'Ar-Raqim Cave (Amman / Petra Region, Jordan)', 'আর-রাকীম গুহা (আম্মান/জর্ডান)', 31.898, 35.973, 'holy_city', { nameAr: 'كهف الرقيم - الأردن' }),
      makeLoc('ephesus_aphsos', 'Aphsos / Ephesus (NW of Tarsus, Anatolia)', 'আফসোস / ইফেসাস (আনাতোলিয়া)', 37.94, 27.36, 'ancient_nation', { nameAr: 'أفسس' }),
      makeLoc('tarsus_cave', 'Tarsus (Cilicia)', 'তারসুস (তুরস্ক)', 36.91, 34.89, 'landmark'),
    ],
    verseOccurrences: [
      { surah: 18, surahNameEn: 'Al-Kahf', surahNameBn: 'আল-কাহফ', ayahs: '9–26' },
    ],
    linkedSurahs: [18],
    topicKeywords: ['আসহাবে কাহফ', 'kahf', 'গুহা', 'দিকিয়ানূস'],
  },
  {
    id: 'sabians',
    order: 35,
    category: 'nations_landmarks',
    pdfPages: 'pp. 171–173',
    eraEn: 'Classical & Pre-Islamic Near East',
    eraBn: 'প্রাচীন নিকটপ্রাচ্য',
    mentionCount: 3,
    mentionLabelEn: 'Mentioned 3 times in the Qur’an',
    mentionLabelBn: 'কুরআনে ৩ বার উল্লেখিত',
    titleEn: 'The Sabians (As-Sabi’un)',
    titleBn: 'সাবেঈন সম্প্রদায় (আস-সাবিউন)',
    titleAr: 'الصابئون',
    subtitleEn: 'Harran (Diyar Mudar) & Southern/Northern Iraq Marshlands',
    subtitleBn: 'হাররান (দিয়ার মুদার) ও উত্তর-দক্ষিণ ইরাকের জলাভূমি অঞ্চল',
    summaryEn:
      'Mentioned alongside believers, Jews, and Christians in 2:62, 5:69, and 22:17. The Atlas maps their historical strongholds in Harran (Mudar, southern Anatolia/upper Euphrates) and Iraq (Baghdad and the southern Mesopotamian marshes / Mandaeans), detailing early monotheistic remnants vs. astral-venerating sects.',
    summaryBn:
      'সূরা বাকারা (২:৬২), মায়িদাহ (৫:৬৯) ও হজ্জ (২২:১৭)-এ উল্লেখিত সাবেঈন সম্প্রদায়। এটলাসের মানচিত্রে তাদের দুটি প্রধান কেন্দ্র চিহ্নিত হয়েছে: (১) হাররান (দিয়ার মুদার) এবং (২) বাগদাদ ও ইরাকের জলাভূমি অঞ্চল।',
    historicalNotesEn: [
      'Includes Mandaeans (who venerate Prophet Yahya AS in southern Iraq) and Harranian Sabians known for astronomy and philosophy.',
    ],
    historicalNotesBn: [
      'ইরাকে বসবাসকারী সাবেঈগণ হযরত ইয়াহইয়া (আ.)-এর প্রতি শ্রদ্ধাশীল ছিলেন এবং জ্যোতির্বিজ্ঞানে হাররানের সাবেঈরা খ্যাতি অর্জন করে।',
    ],
    regionFocus: 'mesopotamia',
    locations: [
      makeLoc('harran_sabians', 'Harran (Diyar Mudar — Major Center)', 'হাররান (দিয়ার মুদার)', 36.86, 39.03, 'ancient_nation'),
      makeLoc('baghdad_wasit_sabians', 'Baghdad & Southern Iraq Marshes', 'বাগদাদ ও দক্ষিণ ইরাক', 31.30, 46.80, 'landmark'),
    ],
    verseOccurrences: [
      { surah: 2, surahNameEn: 'Al-Baqarah', surahNameBn: 'আল-বাকারাহ', ayahs: '62' },
      { surah: 5, surahNameEn: "Al-Ma'idah", surahNameBn: 'আল-মায়িদাহ', ayahs: '69' },
      { surah: 22, surahNameEn: 'Al-Hajj', surahNameBn: 'আল-হজ্জ', ayahs: '17' },
    ],
    linkedSurahs: [2, 5, 22],
    topicKeywords: ['সাবেয়ীন', 'sabians', 'ধর্মসমূহ'],
  },
  {
    id: 'magians_majus',
    order: 36,
    category: 'nations_landmarks',
    pdfPages: 'pp. 174–177',
    eraEn: 'Zoroaster (c. 600 B.C.) through Sassanid Era',
    eraBn: 'জরথুস্ত্র (খ্রি.পূ. ৬০০) থেকে সাসানীয় যুগ',
    titleEn: 'The Magians (Al-Majus / Zoroastrians)',
    titleBn: 'মাজূস / অগ্নিপূজক সম্প্রদায় (জরথুস্ত্রবাদ)',
    titleAr: 'المجوس',
    subtitleEn: 'Baku Fire Temple (Azerbaijan), Isfahan, Yazd, Kirman, Yemen & Bombay',
    subtitleBn: 'বাকু অগ্নিমন্দির (আজারবাইজান), ইসফাহান, ইয়াজদ, কিরমান, ইয়েমেন ও বোম্বে (পারসি)',
    summaryEn:
      'Mentioned in Surah Al-Hajj (22:17). Founded by Zoroaster (c. 600 B.C.) with the Avesta scripture emphasizing dualism (Ahura Mazda / Light vs. Ahriman / Darkness) and sacred fire altars. The Atlas maps Baku (featuring the photo of Baku’s Ateshgah Fire Temple on p. 175), Iranian centers (Isfahan, Yazd, Kirman), Sassanid Yemen, and the later Parsee migration to Bombay (India).',
    summaryBn:
      'সূরা আল-হজ্জ (২২:১৭)-এ উল্লেখিত আল-মাজূস বা অগ্নিপূজক সম্প্রদায়। খ্রিস্টপূর্ব ৬০০ অব্দে জরথুস্ত্র (গ্রন্থ: আবেস্তা) কর্তৃক প্রবর্তিত আলো ও অন্ধকারের দ্বৈতবাদী ধর্ম। মানচিত্রে আজারবাইজানের বাকু অগ্নিমন্দির (পৃ. ১৭৫-এ ছবি), ইরানের ইসফাহান, ইয়াজদ, কিরমান, সাসানীয় প্রভাবিত ইয়েমেন এবং পরবর্তীতে ভারতের বোম্বে (পারসি সম্প্রদায়) পর্যন্ত বিস্তার দেখানো হয়েছে।',
    historicalNotesEn: [
      'Atlas page 175 showcases the Fire Temple of Baku (Azerbaijan) fueled by natural gas vents.',
      'After the Islamic conquest of Persia, communities preserved temples in Yazd and Kirman or migrated via Hormuz to Gujarat/Bombay as Parsees.',
    ],
    historicalNotesBn: [
      'এটলাস পৃ. ১৭৫-এ আজারবাইজানের বাকুতে অবস্থিত প্রাকৃতিক গ্যাস-জ্বালিত প্রাচীন অগ্নিমন্দিরের আলোকচিত্র রয়েছে।',
    ],
    regionFocus: 'eurasia',
    locations: [
      makeLoc('baku_fire_temple', 'Baku Fire Temple (Ateshgah, Azerbaijan)', 'বাকু অগ্নিমন্দির (আজারবাইজান)', 40.415, 50.008, 'ancient_nation', { nameAr: 'معبد النار - باكو' }),
      makeLoc('isfahan_majus', 'Isfahan', 'ইসফাহান (ইরান)', 32.65, 51.67, 'landmark'),
      makeLoc('yazd_majus', 'Yazd (Zoroastrian Center)', 'ইয়াজদ', 31.89, 54.35, 'landmark'),
      makeLoc('kirman_majus', 'Kirman', 'কিরমান', 30.28, 57.08, 'landmark'),
      makeLoc('bombay_parsis', 'Bombay / Mumbai (Parsee Migration)', 'বোম্বে / মুম্বাই (পারসি সম্প্রদায়)', 19.07, 72.87, 'port'),
    ],
    routes: [
      makeRoute('majus_dispersion', 'Persia (Yazd/Kirman) → Gulf → Bombay', 'ইরান (ইয়াজদ/কিরমান) → বোম্বে পারসি অভিবাসন', '#ea580c', [
        [40.41, 50.01], [32.65, 51.67], [31.89, 54.35], [30.28, 57.08], [26.0, 58.0], [19.07, 72.87],
      ], true),
    ],
    verseOccurrences: [
      { surah: 22, surahNameEn: 'Al-Hajj', surahNameBn: 'আল-হজ্জ', ayahs: '17' },
    ],
    linkedSurahs: [22],
    topicKeywords: ['অগ্নিপূজক', 'মাজূস', 'ধর্মসমূহ', 'magians', 'zoroastrian'],
  },
  {
    id: 'sailul_arim_marib',
    order: 37,
    category: 'nations_landmarks',
    pdfPages: 'pp. 178–180',
    eraEn: 'Collapse of Ma’rib Dam (Pre-Islamic Era)',
    eraBn: 'মারিব বাঁধ ভাঙন ও আরব গোত্রগুলোর দেশান্তর',
    titleEn: "Sailul-'Arim — Flood of the Ma'rib Dam (Saba')",
    titleBn: 'সাইলুল আরিম — সাবা রাজ্যের মারিব বাঁধ ধস ও আরব গোত্রের দেশান্তর',
    titleAr: 'سيل العرم (انهيار سد مأرب)',
    subtitleEn: 'Dispersion of Ghassan (Ash-Sham), Juzam (Tihamah), Al-Azd (Oman) & Aws/Khazraj (Yathrib)',
    subtitleBn: 'বন্যার পর গাসসান (শাম), জুযাম (তিহামাহ), আল-আযদ (ওমান) ও আউস-খাজরাজ (মদিনা)-এর অভিবাসন',
    summaryEn:
      'Recounted in Surah Saba’ (34:15–17). Once blessed with twin lush gardens on right and left, Saba’ grew ungrateful; Allah unleashed the great dam burst ("Sailul-‘Arim"), transforming their orchards into bitter fruit, tamarisk, and sparse lote-trees. The Atlas maps the historic tribal diaspora: Ghassan to southern Syria, Juzam to Tihamah, Al-Azd to Oman, and Aws & Khazraj to Yathrib (Madinah).',
    summaryBn:
      'সূরা সাবা (৩৪:১৫-১৭)-এ বর্ণিত সাবা জাতির মারিব বাঁধ ভাঙন (সাইলুল আরিম)। নিয়ামতের অকৃতজ্ঞতা করায় বাঁধ ভেঙে যায় এবং সবুজ উদ্যানের পরিবর্তে ঝাউগাছ ও কণ্টকময় বৃক্ষে পরিণত হয়। এটলাসের মানচিত্রে এই মহাবিপ্লবের পর ইয়েমেন থেকে বিভিন্ন গোত্রের স্থানান্তর দেখানো হয়েছে: গাসসান (দক্ষিণ শাম), জুযাম (তিহামাহ), আল-আযদ (ওমান) এবং আউস ও খাজরাজ (ইয়াসরিব/মদিনা — যারা পরবর্তীতে আনসার সাহাবি হন)।',
    historicalNotesEn: [
      'Aws and Khazraj, descendants of Yemeni Qahtani Arabs who settled Yathrib after Ma’rib, later became the Ansar of Prophet Muhammad ﷺ!',
    ],
    historicalNotesBn: [
      'মারিব বাঁধ ভাঙনের পর মদিনায় বসতি স্থাপনকারী আউস ও খাজরাজ গোত্রই পরবর্তীতে ইসলামের মহীয়ান "আনসার" সাহাবিতে পরিণত হন!',
    ],
    regionFocus: 'hijaz',
    locations: [
      makeLoc('marib_dam', "Ma'rib Dam Ruins (Saba', Yemen)", 'মারিব বাঁধ (সাবা, ইয়েমেন)', 15.402, 45.268, 'ancient_nation', { nameAr: 'سد مأرب' }),
      makeLoc('yathrib_aws_khazraj', 'Yathrib / Madinah (Aws & Khazraj)', 'ইয়াসরিব / মদিনা (আউস ও খাজরাজ)', 24.47, 39.61, 'holy_city'),
      makeLoc('oman_azd', 'Oman (Al-Azd)', 'ওমান (আল-আযদ)', 23.58, 58.38, 'landmark'),
      makeLoc('sham_ghassan', 'Southern Ash-Sham / Bosra (Ghassan)', 'দক্ষিণ শাম (গাসসান)', 32.51, 36.48, 'landmark'),
      makeLoc('tihamah_juzam', 'Tihamah Coast (Juzam / Khuza‘ah)', 'তিহামাহ অঞ্চল (জুযাম)', 20.5, 40.3, 'landmark'),
    ],
    routes: [
      makeRoute('marib_yathrib_sham', 'Migration to Yathrib (Aws/Khazraj) & Sham (Ghassan)', 'মারিব → মদিনা (আউস-খাজরাজ) → শাম (গাসসান)', '#059669', [
        [15.402, 45.268], [21.42, 39.82], [24.47, 39.61], [32.51, 36.48],
      ]),
      makeRoute('marib_oman', 'Migration of Al-Azd to Oman', 'মারিব → ওমান (আল-আযদ)', '#0284c7', [
        [15.402, 45.268], [17.0, 54.0], [23.58, 58.38],
      ], true),
    ],
    verseOccurrences: [
      { surah: 34, surahNameEn: "Saba'", surahNameBn: 'সাবা', ayahs: '15–17' },
    ],
    linkedSurahs: [34],
    topicKeywords: ['সাবা', 'মারিব', 'আনসার', 'saba', 'marib'],
  },
  {
    id: 'ashabul_ukhdud',
    order: 38,
    category: 'nations_landmarks',
    pdfPages: 'pp. 181–183',
    eraEn: '523–524 CE (Pre-Islamic Najran)',
    eraBn: '৫২৩–৫২৪ খ্রিস্টাব্দ (নাজরান গণহত্যা)',
    titleEn: 'The People of the Ditch (Ashabul-Ukhdud)',
    titleBn: 'আসহাবুল উখদূদ (অগ্নিকুণ্ড ও গর্তের অধিবাসী — নাজরান)',
    titleAr: 'أصحاب الأخدود (نجران)',
    subtitleEn: 'Yusuf Dhu-Nuwas vs. Christian Monotheists of Najran & Ethiopian Relief',
    subtitleBn: 'ইউসুফ যূ-নুওয়াস কর্তৃক নাজরানের মুমিনদের অগ্নিদগ্ধ করা ও নাজাশির অভিযান',
    summaryEn:
      'Immortalized in Surah Al-Buruj (85:1–9). In 523–524 CE, King Yusuf Dhu-Nuwas dug fiery trenches in Najran (southern Arabia / Yemen border) to burn steadfast monotheistic believers (~20,000 martyrs) who refused to abandon their faith. Abyssinia’s ruler An-Najashi dispatched Aryat and Abrahah across the Red Sea to end Dhu-Nuwas’s reign.',
    summaryBn:
      'সূরা আল-বুরুজ (৮৫:১-৯)-এ বর্ণিত আসহাবুল উখদূদের মর্মন্তুদ ঘটনা। ৫২৩-৫২৪ খ্রিস্টাব্দে রাজা ইউসুফ যূ-নুওয়াস নাজরানে গভীর খন্দক খনন করে আগুন জ্বালিয়ে ঈমানদারদের নিক্ষেপ করে। এর প্রতিক্রিয়ায় আবিসিনিয়ার (হাবাশা) রাজা নাজাশি আরইয়াত ও আবরাহাকে ইয়েমেনে প্রেরণ করেন।',
    historicalNotesEn: [
      'Hadith of the Boy and the King (Sahih Muslim) recounts the youth Al-Ghulam whose faith inspired the entire city to declare belief in the Lord of the Boy.',
    ],
    historicalNotesBn: [
      'সহীহ মুসলিমে বর্ণিত এক ঈমানদার কিশোরের শাহাদাতের মাধ্যমে নাজরানবাসী ঈমানের ওপর অটল থেকে অগ্নিকুণ্ডে প্রাণ উৎসর্গ করেন।',
    ],
    regionFocus: 'yemen',
    locations: [
      makeLoc('najran_ukhdud', 'Al-Ukhdud, Najran (Trench Ruins)', 'আল-উখদূদ, নাজরান', 17.479, 44.179, 'ancient_nation', { nameAr: 'الأخدود - نجران' }),
      makeLoc('aksum_ukhdud', 'Aksum (Abyssinian Intervention)', 'আকসুম (আবিসিনিয়া)', 14.13, 38.72, 'landmark'),
    ],
    routes: [
      makeRoute('najashi_yemen_relief', 'Abyssinian Campaign Against Dhu-Nuwas (525 CE)', 'যূ-নুওয়াসের বিরুদ্ধে নাজাশির বাহিনী', '#dc2626', [
        [14.13, 38.72], [13.3, 43.2], [15.36, 44.2], [17.48, 44.18],
      ], true),
    ],
    verseOccurrences: [
      { surah: 85, surahNameEn: 'Al-Buruj', surahNameBn: 'আল-বুরুজ', ayahs: '1–9' },
    ],
    linkedSurahs: [85],
    topicKeywords: ['আসহাবুল উখদূদ', 'নাজরান', 'ukhdud'],
  },
  {
    id: 'people_of_the_garden',
    order: 39,
    category: 'nations_landmarks',
    pdfPages: 'pp. 184–186',
    eraEn: 'Pre-Islamic Yemen',
    eraBn: 'প্রাক-ইসলামী ইয়েমেন',
    titleEn: 'The People of the Garden (Ashab Al-Jannah)',
    titleBn: 'বাগানের অধিবাসীগণ (দাওরান, ইয়েমেন)',
    titleAr: 'أصحاب الجنة (ضوران - اليمن)',
    subtitleEn: 'Dawran Fortress (6 Farsakhs South of San‘a — Bani Al-Harsh / Thaqif)',
    subtitleBn: 'সানআর দক্ষিণে দাওরান দুর্গ ও অভাবীদের বঞ্চিত করার শাস্তি (সূরা আল-কালাম)',
    summaryEn:
      'Narrated in Surah Al-Qalam (68:17–33). After their charitable father passed away, his sons swore to harvest their orchard at dawn without giving any share to the poor (Al-Miskeen). Overnight, a calamity consumed the garden, leaving it charred black (Ka’s-sarim). The Atlas locates this garden at Dawran, a fortified settlement two leagues/six farsakhs south of San‘a in Yemen.',
    summaryBn:
      'সূরা আল-কালাম (৬৮:১৭-৩৩)-এ বর্ণিত ঘটনা: দানশীল পিতার মৃত্যুর পর তাঁর সন্তানেরা গরিবদের বঞ্চিত করে গোপনে ফসল কেটে নেওয়ার শপথ করে। ফলে রাতেই আল্লাহর আযাবে সম্পূর্ণ বাগান পুড়ে কালো হয়ে যায়। এটলাস অনুযায়ী এ বাগানটি ইয়েমেনের সানআর দক্ষিণে দাওরান দুর্গ এলাকায় অবস্থিত ছিল।',
    historicalNotesEn: [
      'Their remorse led them to turn back in repentance: "Glory to our Lord! Truly we were wrongdoers" (68:29).',
    ],
    historicalNotesBn: [
      'বাগানের ধ্বংস দেখে তারা অনুতপ্ত হয়ে আল্লাহর কাছে ক্ষমা প্রার্থনা করে (৬৮:২৯-৩২)।',
    ],
    regionFocus: 'yemen',
    locations: [
      makeLoc('dawran_yemen', "Dawran (South of San'a, Yemen)", 'দাওরান (সানআর দক্ষিণে, ইয়েমেন)', 14.74, 44.21, 'ancient_nation', { nameAr: 'ضوران' }),
    ],
    verseOccurrences: [
      { surah: 68, surahNameEn: 'Al-Qalam', surahNameBn: 'আল-কালাম', ayahs: '17–33' },
    ],
    linkedSurahs: [68],
    topicKeywords: ['মিসকিন', 'দান', 'কৃপণতা', 'garden', 'qalam'],
  },
  {
    id: 'owners_of_elephant',
    order: 40,
    category: 'nations_landmarks',
    pdfPages: 'pp. 187–189',
    eraEn: 'Year of the Elephant (20 April 571 CE)',
    eraBn: 'হস্তী-বর্ষ (২০ এপ্রিল ৫৭১ খ্রিস্টাব্দ)',
    titleEn: 'The Owners of the Elephant (Ashabul-Fil)',
    titleBn: 'আসহাবুল ফীল (হস্তী বাহিনী ও আবরাহার ধ্বংস)',
    titleAr: 'أصحاب الفيل (عام الفيل ٥٧١م)',
    subtitleEn: 'Aksum → San‘a (Al-Qullais Cathedral) → Mughammus Near Makkah',
    subtitleBn: 'আকসুম → সানআ (আল-কুল্লাইস গির্জা) → মুগাম্মাস (মক্কা উপকণ্ঠ) ও আবাবীল পাখির আযাব',
    summaryEn:
      'Recorded in Surah Al-Fil (105:1–5). In the year of Prophet Muhammad’s ﷺ birth (dated in the Atlas to c. 20 April 571 CE), the Abyssinian viceroy Abrahah Al-Ashram built the cathedral Al-Qullais in San‘a to divert Arab pilgrims from the Ka‘bah, then marched north with war elephants. At Al-Mughammus outside Makkah, ‘Abdul-Muttalib famously told Abrahah: "I am the lord of the camels; the House has its own Lord who will protect it." Allah sent flocks of birds (Ababil) pelting baked clay stones (Sijjil).',
    summaryBn:
      'সূরা আল-ফীল (১০৫:১-৫)-এ বর্ণিত ৫৭১ খ্রিস্টাব্দের (রাসূলুল্লাহ ﷺ-এর জন্মবর্ষ) ঐতিহাসিক ঘটনা। ইয়েমেনের আবিসিনীয় শাসক আবরাহা সানআয় "আল-কুল্লাইস" নামক গির্জা নির্মাণ করে কাবার মর্যাদা ক্ষুণ্ন করতে হাতির বহর নিয়ে মক্কা অভিমুখে যাত্রা করে। পথপ্রদর্শক বিশ্বাসঘাতক আবু রিগালের কবর মুগাম্মাসে। আবদুল মুত্তালিব তাঁর ২০০ উট ফেরত চেয়ে কাবার রক্ষার ভার আল্লাহর ওপর ন্যস্ত করলে "আবাবীল" পাখি কংকর নিক্ষেপ করে আবরাহার বাহিনীকে চূর্ণ করে দেয়।',
    historicalNotesEn: [
      '‘Abdul-Muttalib demanded the return of his 200 seized camels, trusting Allah to guard the Sacred House.',
      'Traitors’ guide Abu Righal died and was buried at Al-Mughammus between Ta’if and Makkah, where Arabs pelted his grave.',
    ],
    historicalNotesBn: [
      'মক্কা ও তায়েফের মধ্যবর্তী মুগাম্মাস নামক স্থানে আবরাহার পথপ্রদর্শক আবু রিগালের কবর—যেখানে আরবরা পাথর নিক্ষেপ করত।',
    ],
    regionFocus: 'hijaz',
    locations: [
      makeLoc('sanaa_qullais', "San'a (Al-Qullais Cathedral)", 'সানআ (আল-কুল্লাইস গির্জা)', 15.355, 44.215, 'ancient_nation', { nameAr: 'صنعاء - القليس' }),
      makeLoc('mughammus', 'Wadi Muhassar / Al-Mughammus (Abu Righal Grave)', 'ওয়াদি মুহাসসার / আল-মুগাম্মাস', 21.40, 39.92, 'battle'),
      makeLoc('makkah_fil', 'Makkah Al-Mukarramah (Ka‘bah Protected)', 'মক্কা (কাবা শরীফ রক্ষিত)', 21.422, 39.826, 'holy_city'),
    ],
    routes: [
      makeRoute('abraha_march', 'Abrahah March: San‘a → Ta’if Corridor → Al-Mughammus (Makkah)', 'সানআ থেকে মক্কা অভিমুখে আবরাহার হস্তী অভিযান', '#dc2626', [
        [15.355, 44.215], [17.5, 44.2], [19.8, 41.9], [21.27, 40.41], [21.40, 39.92],
      ]),
    ],
    verseOccurrences: [
      { surah: 105, surahNameEn: 'Al-Fil', surahNameBn: 'আল-ফীল', ayahs: '1–5' },
    ],
    linkedSurahs: [105],
    topicKeywords: ['আসহাবুল ফিল', 'ফীল', 'abrahah', 'elephant', 'কুরাইশ'],
  },
  {
    id: 'winter_summer_journeys',
    order: 41,
    category: 'nations_landmarks',
    pdfPages: 'pp. 190–192',
    eraEn: '6th Century CE (Pre-Prophetic Quraish)',
    eraBn: '৬ষ্ঠ শতাব্দী (নবুওয়াত-পূর্ব কুরাইশ বাণিজ্য)',
    titleEn: 'Winter & Summer Caravan Journeys of Quraish',
    titleBn: 'কুরাইশের শীত ও গ্রীষ্মকালীন বাণিজ্য সফর (সূরা কুরাইশ)',
    titleAr: 'رحلتا الشتاء والصيف لقريش',
    subtitleEn: 'Hashim (Syria/Gaza) · Al-Muttalib (Yemen) · Naufal (Iraq) · ‘Abd Shams (Abyssinia)',
    subtitleBn: 'হাশিম (শাম/গাজা) · মুত্তালিব (ইয়েমেন) · নওফল (ইরাক) · আবদে শামস (আবিসিনিয়া)',
    summaryEn:
      'Revealed in Surah Quraish (106:1–4). The four sons of ‘Abd Manaf secured sacred safe-passage trade charters (Ilaf): Hashim negotiated routes north in Summer to Ash-Sham (dying and buried at Gaza Hashim — photo p. 191); Al-Muttalib secured Winter routes south to Yemen & Habashah (photo of Old San‘a); Naufal secured Iraq; and ‘Abd Shams secured Abyssinia.',
    summaryBn:
      'সূরা কুরাইশ (১০৬:১-৪)-এ বর্ণিত কুরাইশের দুটি মহাবাণিজ্য সফর (ঈলাফ)। আবদে মানাফের চার পুত্র চারটি আন্তর্জাতিক বাণিজ্য চুক্তি সম্পাদন করেন: (১) গ্রীষ্মকালে হাশিম শামের গাজায় (গাজ্জা হাশিম — পৃ. ১৯১-এ ছবি; যেখানে তাঁর কবর); (২) শীতকালে আল-মুত্তালিব ইয়েমেন ও হাবাশায় (পুরনো সানআর ছবি); (৩) নওফল ইরাকে এবং (৪) আবদে শামস আবিসিনিয়ায়।',
    historicalNotesEn: [
      'Gaza in Palestine is still historically called "Ghazzat Hashim" after Hashim ibn ‘Abd Manaf (great-grandfather of Prophet Muhammad ﷺ) buried there.',
    ],
    historicalNotesBn: [
      'ফিলিস্তিনের গাজা শহরকে রাসূলুল্লাহ ﷺ-এর প্রপিতামহ হাশিম ইবনে আবদে মানাফের সমাধির কারণে "গাজ্জাতু হাশিম" বলা হয়।',
    ],
    regionFocus: 'middle_east',
    locations: [
      makeLoc('makkah_ilaf', 'Makkah (Quraish Trade Hub)', 'মক্কা (বাণিজ্য কেন্দ্র)', 21.422, 39.826, 'holy_city'),
      makeLoc('gaza_hashim', 'Ghazzat Hashim / Gaza (Hashim Summer Route)', 'গাজ্জাতু হাশিম / গাজা (গ্রীষ্মকালীন)', 31.50, 34.46, 'port', { nameAr: 'غزة هاشم' }),
      makeLoc('bosra_damascus_ilaf', 'Bosra & Damascus (Ash-Sham)', 'বসরা ও দামেস্ক (শাম)', 32.51, 36.48, 'landmark'),
      makeLoc('sanaa_ilaf', "San'a / Aden (Winter Route — Yemen)", 'সানআ / এডেন (শীতকালীন — ইয়েমেন)', 15.36, 44.20, 'port'),
      makeLoc('iraq_naufal', 'Al-Hirah / Iraq (Naufal Route)', 'হীরাহ / ইরাক (নওফল)', 31.90, 44.48, 'landmark'),
      makeLoc('aksum_abd_shams', "Aksum / Habashah ('Abd Shams)", 'আকসুম / হাবাশা (আবদে শামস)', 14.13, 38.72, 'port'),
    ],
    routes: [
      makeRoute('summer_syria', 'Summer Caravan (Hashim): Makkah → Gaza / Damascus', 'গ্রীষ্মকালীন সফর (হাশিম): মক্কা → গাজা / শাম', '#d97706', [
        [21.422, 39.826], [24.47, 39.61], [28.38, 36.56], [31.50, 34.46], [32.51, 36.48],
      ]),
      makeRoute('winter_yemen', 'Winter Caravan (Al-Muttalib): Makkah → Yemen & Habashah', 'শীতকালীন সফর (মুত্তালিব): মক্কা → ইয়েমেন', '#0284c7', [
        [21.422, 39.826], [17.49, 44.13], [15.36, 44.20], [12.78, 45.01],
      ]),
      makeRoute('naufal_iraq', 'Iraq Caravan (Naufal): Makkah → Najd → Iraq', 'ইরাক সফর (নওফল): মক্কা → ইরাক', '#059669', [
        [21.422, 39.826], [26.33, 43.97], [31.90, 44.48],
      ], true),
    ],
    verseOccurrences: [
      { surah: 106, surahNameEn: 'Quraish', surahNameBn: 'কুরাইশ', ayahs: '1–4' },
    ],
    linkedSurahs: [106],
    topicKeywords: ['কুরাইশ', 'quraish'],
  },
  {
    id: 'idols_and_images_14',
    order: 42,
    category: 'nations_landmarks',
    pdfPages: 'pp. 193–196',
    eraEn: 'Pre-Islamic Jahiliyyah (Ended 8 H Conquest)',
    eraBn: 'জাহেলিয়া যুগ (৮ম হিজরিতে নির্মূল)',
    titleEn: 'Idols & Images of Ancient Arabia (Map of 14+ Idols)',
    titleBn: 'আরবের প্রধান মূর্তি ও উপাসনালয়সমূহ (১–১৪ নং মানচিত্র)',
    titleAr: 'الأصنام والأوثان في جزيرة العرب (خريطة ١-١٤)',
    subtitleEn: 'Wadd, Suwa‘, Yaghuth, Ya‘uq, Nasr, Al-Lat, Al-‘Uzza, Manat, Hubal & Regional Shrines',
    subtitleBn: 'ওয়াদ, সুওয়া‘, ইয়াগুস, ইয়াউক, নাসর, লাত, উজ্জা, মানাত, হুবাল ও ১৪টি আঞ্চলিক মূর্তির মানচিত্র',
    summaryEn:
      'Combines verses 71:23–24 (five idols of Nuh’s people revived in Arabia) and 53:19–23 (Al-Lat, Al-‘Uzza, Manat). Atlas pp. 193–196 provides a numbered map (1–14) pinpointing every major pre-Islamic idol across the Peninsula—introduced largely after ‘Amr ibn Luhai Al-Khuza‘i brought Hubal from Balqa/Syria—along with Al-Uqaisar, Al-Jalsad, Ad-Daizanan, and ‘A’im.',
    summaryBn:
      'সূরা নূহ (৭১:২৩-২৪) এবং সূরা নাজম (৫৩:১৯-২৩)-এ উল্লেখিত প্রাচীন মূর্তিসমূহের পূর্ণাঙ্গ মানচিত্র (এটলাস পৃ. ১৯৩-১৯৬)। আমর ইবনে লুহাই আল-খুজায়ী শামের বালকা থেকে হুবাল এনে কাবা প্রাঙ্গণে প্রথম মূর্তিপূজার প্রচলন করে। মানচিত্রে ১ থেকে ১৪ নম্বর দিয়ে প্রতিটি মূর্তির সঠিক ভৌগোলিক স্থান, গোত্র এবং ধ্বংসকারী সাহাবির নাম যুক্ত রয়েছে।',
    historicalNotesEn: [
      '‘Amr ibn Luhai Al-Khuza‘i originally corrupted the Abrahamic monotheism of Makkah by bringing Hubal from Al-Balqa (Syria) and distributing the five ancient idols of Nuh’s time found near Jeddah.',
      'All major shrines were demolished by order of the Prophet ﷺ after the Conquest of Makkah (8 H).',
    ],
    historicalNotesBn: [
      '৮ম হিজরিতে মক্কা বিজয়ের পর রাসূলুল্লাহ ﷺ-এর নির্দেশে খালিদ বিন ওয়ালিদ (উজ্জা), আমর বিন আল-আস (সুওয়া), সাদ বিন যায়েদ (মানাত), আবু সুফিয়ান ও মুগীরা (লাত) প্রমুখ সাহাবি এগুলো ধ্বংস করেন।',
    ],
    regionFocus: 'hijaz',
    diagramType: 'idols_14',
    locations: [
      makeLoc('idol_1_suwa', "(1) Suwa' — Ruhat (Yanbu'/Hudhail)", '(১) সুওয়া‘ — রুহাত (হুযাইল)', 24.08, 38.65, 'idol', { numberBadge: '1', nameAr: 'سواع' }),
      makeLoc('idol_2_uzza', "(2) Al-'Uzza — Nakhlah (Quraish/Kinanah)", '(২) আল-উজ্জা — নাখলাহ (মক্কা-তায়েফ পথ)', 21.62, 40.06, 'idol', { numberBadge: '2', nameAr: 'العزى' }),
      makeLoc('idol_3_lat', "(3) Al-Lat — At-Ta'if (Thaqif)", '(৩) আল-লাত — তায়েফ (সাকীফ)', 21.27, 40.41, 'idol', { numberBadge: '3', nameAr: 'اللات' }),
      makeLoc('idol_4_manat', '(4) Manat — Al-Mushallal / Qudaid (Aws & Khazraj)', '(৪) মানাত — কুদাইদ (লোহিত সাগর তীর)', 22.36, 39.20, 'idol', { numberBadge: '4', nameAr: 'مناة' }),
      makeLoc('idol_5_nasr', '(5) Nasr — Balkha‘ / Saba (Himyar, Yemen)', '(৫) নাসর — বালখা‘/সাবা (ইয়েমেন)', 14.55, 44.38, 'idol', { numberBadge: '5', nameAr: 'نسر' }),
      makeLoc('idol_6_wadd', '(6) Wadd — Dumatul-Jandal (Kalb)', '(৬) ওয়াদ — দুমাতুল জান্দাল (কালব)', 29.81, 39.87, 'idol', { numberBadge: '6', nameAr: 'ود' }),
      makeLoc('idol_7_yauq', "(7) Ya'uq — Khaywan (Hamdhan, Yemen)", '(৭) ইয়াউক — খাইওয়ান (হামদান, ইয়েমেন)', 16.58, 43.92, 'idol', { numberBadge: '7', nameAr: 'يعوق' }),
      makeLoc('idol_8_yaghuth', '(8) Yaghuth — Jurash / Mazhij (Yemen)', '(৮) ইয়াগুস — জুরাশ (ইয়েমেন)', 18.02, 42.83, 'idol', { numberBadge: '8', nameAr: 'يغوث' }),
      makeLoc('idol_9_isaf', "(9) Isaf & Na'ilah — Safa/Marwah (Makkah)", '(৯) ইসাফ ও নাইলাহ — মক্কা', 21.425, 39.828, 'idol', { numberBadge: '9', nameAr: 'إساف ونائلة' }),
      makeLoc('idol_10_khalasah', '(10) Dhul-Khalasah — Tabalah (Daws/Khath‘am)', '(১০) যুল-খালাসাহ — তাবালাহ', 20.02, 42.20, 'idol', { numberBadge: '10', nameAr: 'ذو الخلصة' }),
      makeLoc('idol_11_shara', '(11) Dhush-Shara — Petra / Daws Frontier', '(১১) যুশ-শারা — পেত্রা/দাউস', 30.32, 35.44, 'idol', { numberBadge: '11', nameAr: 'ذو الشرى' }),
      makeLoc('idol_12_kaffain', '(12) Dhul-Kaffain — Daws Tribe (Tihamah)', '(১২) যুল-কাফফাইন — দাউস (তিহামাহ)', 19.95, 41.25, 'idol', { numberBadge: '12', nameAr: 'ذو الكفين' }),
      makeLoc('idol_13_uqaisar', '(13) Al-Uqaisar / Sa‘d — North Ash-Sham Border', '(১৩) আল-উকাইসার — উত্তর শাম সীমান্ত', 32.00, 36.80, 'idol', { numberBadge: '13', nameAr: 'الأقيصر' }),
      makeLoc('idol_14_hubal', '(14) Hubal — Inside Holy Ka‘bah (Brought from Balqa)', '(১৪) হুবাল — কাবা অভ্যন্তরে', 21.422, 39.826, 'idol', { numberBadge: '14', nameAr: 'هبل' }),
    ],
    verseOccurrences: [
      { surah: 53, surahNameEn: 'An-Najm', surahNameBn: 'আন-নাজম', ayahs: '19–23 (Al-Lat, Al-Uzza, Manat)' },
      { surah: 71, surahNameEn: 'Nuh', surahNameBn: 'নূহ', ayahs: '23–24 (Wadd, Suwa, Yaghuth, Ya‘uq, Nasr)' },
    ],
    linkedSurahs: [53, 71],
    topicKeywords: ['মূর্তিপূজা', 'জাহেলি যুগের আরববাসী', 'শিরক', 'idols', 'hubal', 'lat', 'uzza', 'manat'],
    tables: [
      {
        id: 'idols_14_table',
        titleEn: 'Complete Atlas Table of Pre-Islamic Arabian Idols (pp. 193–196)',
        titleBn: 'আরবের মূর্তিসমূহের পূর্ণাঙ্গ তালিকা (পৃ. ১৯৩-১৯৬)',
        headersEn: ['#', 'Idol Name', 'Location', 'Worshipping Tribe / Notes'],
        headersBn: ['নং', 'মূর্তির নাম', 'অবস্থান', 'পূজারী গোত্র ও তথ্য'],
        rows: [
          { cellsEn: ['1', 'Suwa‘', 'Ruhat (Yanbu‘ region)', 'Hudhail tribe; demolished by ‘Amr ibn Al-‘As (RA).'], cellsBn: ['১', 'সুওয়া‘', 'রুহাত (ইয়ানবু অঞ্চল)', 'হুযাইল গোত্র; আমর ইবনুল আস (রা.) ধ্বংস করেন।'] },
          { cellsEn: ['2', 'Al-‘Uzza', 'Wadi Nakhlah (Makkah–Ta’if)', 'Quraish & Kinanah; demolished by Khalid ibn Al-Walid (RA).'], cellsBn: ['২', 'আল-উজ্জা', 'ওয়াদি নাখলাহ (মক্কা-তায়েফ)', 'কুরাইশ ও কিনানাহ; খালিদ বিন ওয়ালিদ (রা.) ধ্বংস করেন।'] },
          { cellsEn: ['3', 'Al-Lat', 'At-Ta’if', 'Thaqif tribe; demolished by Al-Mughirah ibn Shu‘bah & Abu Sufyan.'], cellsBn: ['৩', 'আল-লাত', 'তায়েফ', 'সাকীফ গোত্র; মুগীরাহ ও আবু সুফিয়ান ধ্বংস করেন।'] },
          { cellsEn: ['4', 'Manat', 'Al-Mushallal / Qudaid Coast', 'Aws & Khazraj (pre-Islam); demolished by Sa‘d ibn Zaid Al-Ashhali.'], cellsBn: ['৪', 'মানাত', 'আল-মুশাল্লাল / কুদাইদ', 'আউস ও খাজরাজ (ইসলাম-পূর্ব); সাদ বিন যায়েদ ধ্বংস করেন।'] },
          { cellsEn: ['5', 'Nasr', 'Balkha‘ / Saba (Yemen)', 'Dhu’l-Kala‘ & Himyar (ancient idol of Nuh’s era).'], cellsBn: ['৫', 'নাসর', 'বালখা‘ / সাবা (ইয়েমেন)', 'হিমিয়ার গোত্র; নূহ (আ.)-এর যুগের মূর্তি।'] },
          { cellsEn: ['6', 'Wadd', 'Dumatul-Jandal', 'Banu Kalb; demolished by Khalid ibn Al-Walid (RA).'], cellsBn: ['৬', 'ওয়াদ', 'দুমাতুল জান্দাল', 'বনু কালব; খালিদ বিন ওয়ালিদ (রা.) ধ্বংস করেন।'] },
          { cellsEn: ['7', 'Ya‘uq', 'Khaywan (Yemen)', 'Hamdan & Khawlan tribes.'], cellsBn: ['৭', 'ইয়াউক', 'খাইওয়ান (ইয়েমেন)', 'হামদান গোত্র।'] },
          { cellsEn: ['8', 'Yaghuth', 'Jurash (Yemen)', 'Madhhij & Murad tribes.'], cellsBn: ['৮', 'ইয়াগুস', 'জুরাশ (ইয়েমেন)', 'মাযহিজ ও মুরাদ গোত্র।'] },
          { cellsEn: ['9', 'Isaf & Na’ilah', 'Safa & Marwah / Zamzam (Makkah)', 'Quraish and pilgrims prior to Conquest of Makkah.'], cellsBn: ['৯', 'ইসাফ ও নাইলাহ', 'সাফা-মারওয়া / যমযম প্রাঙ্গণ', 'কুরাইশ।'] },
          { cellsEn: ['10', 'Dhul-Khalasah', 'Tabalah (Asir/Yemen route)', 'Khath‘am & Bajilah; called "Yemeni Ka‘bah", demolished by Jarir ibn ‘Abdullah (RA).'], cellsBn: ['১০', 'যুল-খালাসাহ', 'তাবালাহ', 'খাসআম ও বাজিলাহ; জারীর ইবনে আবদুল্লাহ (রা.) ধ্বংস করেন।'] },
          { cellsEn: ['11', 'Dhush-Shara', 'Petra & Daws Highlands', 'Nabataeans & Azd / Daws.'], cellsBn: ['১১', 'যুশ-শারা', 'পেত্রা ও দাউস অঞ্চল', 'নাবাতী ও দাউস গোত্র।'] },
          { cellsEn: ['12', 'Dhul-Kaffain', 'Daws Homeland (Tihamah)', 'Burnt by At-Tufail ibn ‘Amr Ad-Dawsi (RA).'], cellsBn: ['১২', 'যুল-কাফফাইন', 'তিহামাহ (দাউস গোত্র)', 'তুফাইল বিন আমর আদ-দাউসী (রা.) ভস্মীভূত করেন।'] },
          { cellsEn: ['13', 'Al-Uqaisar (+ Al-Jalsad, Ad-Daizanan, ‘A’im)', 'Northern Syria–Najd Borderlands', 'Quda‘ah, Lakhm, Judham, ‘Amilah & Ghatafan.'], cellsBn: ['১৩', 'আল-উকাইসার (ও আল-জালসাদ, আদ-দাইযানান, আয়েম)', 'উত্তর শাম সীমান্ত', 'কুদায়াহ, লাখম, জুযাম ও গাতাফান।'] },
          { cellsEn: ['14', 'Hubal', 'Inside Ka‘bah (Makkah)', 'Chief Quraish idol brought from Al-Balqa by ‘Amr ibn Luhai; shattered 8 H.'], cellsBn: ['১৪', 'হুবাল', 'কাবা অভ্যন্তরে (মক্কা)', 'আমর বিন লুহাই শামের বালকা থেকে আনে; মক্কা বিজয়ে ভূলুণ্ঠিত।'] },
        ],
      },
    ],
  },
  {
    id: 'adnal_ard_romans',
    order: 43,
    category: 'nations_landmarks',
    pdfPages: 'pp. 197–199',
    eraEn: '614–624 CE (Coinciding with Battle of Badr 2 H)',
    eraBn: '৬১৪–৬২৪ খ্রি. (বদর যুদ্ধ ২ হিজরির সাথে সমাপতন)',
    titleEn: 'Adnal-Ard — The Nearest / Lowest Land (30:1–5)',
    titleBn: 'আদনাল আরদ — নিকটতম ও পৃথিবীর সর্বনিম্ন ভূমি (সূরা রূম ৩০:১-৫)',
    titleAr: 'أدنى الأرض (انتصار الروم على الفرس)',
    subtitleEn: 'Dead Sea Basin (-392m Below Sea Level) & Byzantine Victory Over Sassanid Persia',
    subtitleBn: 'মৃত সাগর অববাহিকা (সমুদ্রপৃষ্ঠ থেকে -৩৯২ মিটার নিচু) ও পারস্যের বিরুদ্ধে রোমান বিজয় ভবিষ্যদ্বাণী',
    summaryEn:
      'Surah Ar-Rum (30:1–5) famously prophesied that after their crushing 614 CE defeat to Sassanid Persia in "Adnal-Ard" (both "the nearest land" to Arabia and astonishingly "the lowest land on Earth"—the Dead Sea / Jordan Rift depression at -392m below sea level!), the Byzantines would triumph within 3–9 years (bid‘i sinin). Indeed, Heraclius defeated Persia in 624 CE, coinciding joyfully with the Muslim victory at Badr (2 H).',
    summaryBn:
      'সূরা আর-রূম (৩০:১-৫)-এ ৬১৪ খ্রিস্টাব্দে পারস্যের কাছে রোমানদের পরাজয়ের পর কয়েক বছরের (৩-৯ বছর) মধ্যে রোমানদের নিশ্চিত বিজয়ের ভবিষ্যদ্বাণী করা হয়। কুরআন স্থানটিকে বলেছে "আদনাল আরদ"—যার দুটি অর্থই বিস্ময়করভাবে সত্য: (১) আরবের নিকটবর্তী শাম-ফিলিস্তিন ভূমি এবং (২) ভূপৃষ্ঠের সর্বনিম্ন স্থান (মৃত সাগর অববাহিকা, সমুদ্রপৃষ্ঠের -৩৯২ মিটার নিচে)! ৬২৪ খ্রিস্টাব্দে (২য় হিজরি, বদর বিজয়ের বছর) রোমান সম্রাট হেরাক্লিয়াস পারস্যের বিরুদ্ধে বিজয় লাভ করেন।',
    historicalNotesEn: [
      'Geological marvel: The Dead Sea shore (-392m to -430m) is the lowest exposed point on Earth’s continents, precisely where the Persian–Byzantine battle for Jerusalem/Syria occurred.',
      'Abu Bakr (RA) wagered Quraish leaders on the Qur’anic prophecy and won when news arrived alongside Badr’s triumph.',
    ],
    historicalNotesBn: [
      'ভূতাত্ত্বিক মুজিযা: মৃত সাগর ও জর্ডান উপত্যকা ভূপৃষ্ঠের সর্বনিম্ন স্থলভাগ (-৩৯২ মিটার)।',
      'হযরত আবু বকর (রা.) মক্কার মুশরিকদের সাথে কুরআনের এ ভবিষ্যদ্বাণীর ওপর বাজি ধরে বিজয়ী হয়েছিলেন।',
    ],
    regionFocus: 'middle_east',
    locations: [
      makeLoc('dead_sea_lowest', 'Adnal-Ard / Dead Sea Basin (-392m Lowest Land)', 'আদনাল আরদ / মৃত সাগর (-৩৯২মি. সর্বনিম্ন ভূমি)', 31.50, 35.50, 'landmark', { nameAr: 'أدنى الأرض (-٣٩٢ م)' }),
      makeLoc('constantinople_rome', 'Constantinople (Eastern Roman Capital)', 'কনস্টান্টিনোপল (রোমান রাজধানী)', 41.01, 28.97, 'landmark'),
      makeLoc('ctesiphon_persia', 'Al-Mada’in / Ctesiphon (Sassanid Capital)', 'আল-মাদায়েন (পারস্য রাজধানী)', 33.09, 44.58, 'ancient_nation'),
    ],
    verseOccurrences: [
      { surah: 30, surahNameEn: 'Ar-Rum', surahNameBn: 'আর-রূম', ayahs: '1–5' },
    ],
    linkedSurahs: [30],
    topicKeywords: ['রোম', 'আদনাল আরদ', 'বদর যুদ্ধ', 'adnal-ard'],
  },
  {
    id: 'fig_olive_sinai_makkah',
    order: 44,
    category: 'nations_landmarks',
    pdfPages: 'pp. 200–202',
    eraEn: 'Sacred Triad of Revelation',
    eraBn: 'ওহীর তিন পবিত্র ভূমি',
    titleEn: 'The Fig, The Olive, Mount Sinai & This City of Security',
    titleBn: 'ত্বীন (ডুমুর), যয়তুন (জলপাই), সিনাই পর্বত ও নিরাপদ নগরী মক্কা',
    titleAr: 'والتين والزيتون وطور سينين وهذا البلد الأمين',
    subtitleEn: 'Symbolic Sacred Axis: Ash-Sham (‘Isa AS) · Mount Tur (Musa AS) · Makkah (Muhammad ﷺ)',
    subtitleBn: 'নবুওয়াতের ত্রি-কেন্দ্র: শাম/জেরুজালেম (ঈসা আ.) · সিনাই তূর (মূসা আ.) · মক্কা (মুহাম্মাদ ﷺ)',
    summaryEn:
      'Surah At-Tin (95:1–8) swears by four sacred geographic emblems representing the great centers of divine revelation: At-Tin & Az-Zaitun (Ash-Sham / Jerusalem, land of ‘Isa AS), Tur Sinin (Mount Sinai, land of Musa AS), and Al-Balad Al-Amin (Makkah Al-Mukarramah, land of Ibrahim, Isma‘il, and Muhammad ﷺ — where the Din is perfected, 3:19).',
    summaryBn:
      'সূরা আত-ত্বীন (৯৫:১-৮)-এ আল্লাহ তাআলা ওহী অবতরণের ৩টি মহান ভূখণ্ডের শপথ করেছেন: (১) ত্বীন ও যয়তুন — শাম ও জেরুজালেম (হযরত ঈসা আ.-এর ক্ষেত্র); (২) তূরে সিনীন — সিনাই পর্বত (হযরত মূসা আ.-এর ওহী লাভের স্থান); এবং (৩) আল-বালাদুল আমীন — নিরাপদ নগরী মক্কা (রাসূলুল্লাহ ﷺ-এর ওহী ও ইসলামের পূর্ণতার কেন্দ্র, ৩:১৯)।',
    historicalNotesEn: [
      'Connects the three monotheistic revelations along one continuous Middle Eastern crescent.',
    ],
    historicalNotesBn: [
      'তিনজন মহান রাসূল (মূসা, ঈসা ও মুহাম্মাদ ﷺ)-এর নবুওয়াতী কেন্দ্রসমূহ একই মানচিত্রে প্রদর্শিত।',
    ],
    regionFocus: 'middle_east',
    locations: [
      makeLoc('jerusalem_fig_olive', 'Jerusalem / Ash-Sham (At-Tin & Az-Zaitun)', 'জেরুজালেম / শাম (ত্বীন ও যয়তুন)', 31.77, 35.23, 'holy_city'),
      makeLoc('sinai_tin', 'Tur Sinin (Mount Sinai)', 'তূরে সিনীন (সিনাই পর্বত)', 28.54, 33.97, 'holy_city'),
      makeLoc('makkah_amin', 'Al-Balad Al-Amin (Makkah)', 'আল-বালাদুল আমীন (মক্কা)', 21.422, 39.826, 'holy_city'),
    ],
    routes: [
      makeRoute('sacred_oath_axis', 'Jerusalem → Mount Sinai → Makkah Axis', 'জেরুজালেম → সিনাই → মক্কা নবুওয়াতী অক্ষরেখা', '#059669', [
        [31.77, 35.23], [28.54, 33.97], [24.47, 39.61], [21.422, 39.826],
      ]),
    ],
    verseOccurrences: [
      { surah: 95, surahNameEn: 'At-Tin', surahNameBn: 'আত-ত্বীন', ayahs: '1–8' },
      { surah: 3, surahNameEn: 'Aal-e-Imran', surahNameBn: 'আলে ইমরান', ayahs: '19' },
    ],
    linkedSurahs: [95, 3],
    topicKeywords: ['ত্বীন', 'তূর পাহাড়', 'মক্কা', 'ইসলাম'],
  },
  {
    id: 'makkah_mother_towns',
    order: 45,
    category: 'nations_landmarks',
    pdfPages: 'pp. 203–206',
    eraEn: 'Sanctuary From Creation (Map 1 & Names)',
    eraBn: 'সৃষ্টির আদিকাল থেকে চিরপবিত্র হারাম (মানচিত্র ১ ও নামসমূহ)',
    titleEn: 'Mother of Towns — Makkah Al-Mukarramah (Map 1 & 16 Classical Names)',
    titleBn: 'উম্মুল কুরা — মক্কা আল-মুকাররামা (মানচিত্র ১ ও ১৬+ ঐতিহাসিক নাম)',
    titleAr: 'أم القرى — مكة المكرمة (الخريطة الأولى والأسماء)',
    subtitleEn: 'Umm Al-Qura (6:92) · Bakkah (3:96) · Al-Hujun · Khadijah’s Grave · Prophet’s Birthplace · Safa & Marwah · Ajyad',
    subtitleBn: 'উম্মুল কুরা (৬:৯২) · বাক্কা (৩:৯৬) · আল-হুজুন · খাদিজা (রা.)-এর কবর · নবীজীর জন্মস্থান · সাফা-মারওয়া · আজইয়াদ',
    summaryEn:
      'Featuring the first detailed map of historic Makkah (p. 203) plotting Al-Hujun, Khadijah’s (RA) resting place, An-Nuq Mosque, Al-Mu‘allah, the Prophet’s ﷺ Birthplace, Safa & Marwah hills, Bilal Mosque, historic wells, Ajyad, and roads toward Arafat & Wadi Fatimah. Records over 16 classical names of Makkah cited from Yaqut Al-Hamawi’s Mo‘jam Al-Buldan (5/181) alongside Qur’anic titles (Umm Al-Qura, Bakkah, Al-Balad Al-Amin, Al-Bait Al-Haram, Al-Bait Al-‘Atiq).',
    summaryBn:
      'এটলাস পৃ. ২০৩-২০৬-এ মক্কা শরীফের ১ম বিস্তারিত মানচিত্র রয়েছে: আল-হুজুন, হযরত খাদিজা (রা.)-এর কবর, আন-নুক মসজিদ, আল-মুআল্লা, নবীজী ﷺ-এর জন্মস্থান, সাফা-মারওয়া, বিলাল মসজিদ, প্রাচীন কূপসমূহ, আজইয়াদ এবং আরাফাত ও ওয়াদি ফাতিমার পথ। এতে ইয়াকুত আল-হামাবীর "মুজামুল বুলদান (৫/১৮১)" থেকে মক্কার ১৬টিরও বেশি ঐতিহাসিক নাম ও কুরআনিক উপাধি সংকলিত হয়েছে।',
    historicalNotesEn: [
      'Qur’anic verses highlighted: 6:92 (Umm Al-Qura), 48:24 (Batn Makkah), 3:96 (Bakkah), 5:2 & 5:97 (Al-Bait Al-Haram), 22:29 & 22:33 (Al-Bait Al-‘Atiq), 95:3 (Al-Balad Al-Amin).',
      'Map 1 (p. 203) landmarks: Al-Hujun, Khadijah’s Grave, An-Nuq Mosque, Al-Mu‘allah, Prophet’s ﷺ Birthplace, Safa & Marwah, Bilal Mosque, Wells, Ajyad, Road to Arafat & Road to Wadi Fatimah.',
    ],
    historicalNotesBn: [
      'কুরআনের বিভিন্ন আয়াতে মক্কার ৫টি প্রধান উপাধি: উম্মুল কুরা (৬:৯২), বাক্কা (৩:৯৬), আল-বালাদুল আমীন (৯৫:৩), আল-বাইতুল হারাম (৫:৯৭) ও আল-বাইতুল আতীক (২২:২৯)।',
      'মানচিত্র ১ (পৃ. ২০৩): আল-হুজুন, খাদিজা (রা.)-এর কবর, আন-নুক মসজিদ, আল-মুআল্লা, নবী ﷺ-এর জন্মস্থান, সাফা-মারওয়া, বিলাল মসজিদ, আজইয়াদ ও আরাফাত-ওয়াদি ফাতিমার পথ।',
    ],
    regionFocus: 'makkah',
    diagramType: 'makkah_landmarks',
    locations: [
      makeLoc('masjid_haram', 'Al-Masjid Al-Haram & Ka‘bah', 'মসজিদুল হারাম ও কাবা শরীফ', 21.4225, 39.8262, 'holy_city', { nameAr: 'المسجد الحرام' }),
      makeLoc('prophet_birthplace', "Prophet's ﷺ Birthplace (Shi'b Banu Hashim)", 'রাসূলুল্লাহ ﷺ-এর জন্মস্থান', 21.4248, 39.8304, 'holy_city', { nameAr: 'مولد النبي ﷺ' }),
      makeLoc('safa_marwah_map1', 'As-Safa & Al-Marwah · Bilal Mosque', 'সাফা-মারওয়া ও বিলাল মসজিদ', 21.4235, 39.8276, 'holy_city'),
      makeLoc('al_hujun', 'Al-Hujun · Al-Mu‘allah · Khadijah’s (RA) Grave', 'আল-হুজুন · আল-মুআল্লা · খাদিজা (রা.)-এর কবর', 21.4340, 39.8290, 'landmark', { nameAr: 'الحجون والمعلّاة وقبر خديجة' }),
      makeLoc('ajyad', 'Ajyad Valley & An-Nuq Mosque', 'আজইয়াদ উপত্যকা ও আন-নুক মসজিদ', 21.4180, 39.8250, 'landmark'),
    ],
    verseOccurrences: [
      { surah: 3, surahNameEn: 'Aal-e-Imran', surahNameBn: 'আলে ইমরান', ayahs: '96 (Bakkah)' },
      { surah: 5, surahNameEn: "Al-Ma'idah", surahNameBn: 'আল-মায়িদাহ', ayahs: '2, 97 (Sacred House)' },
      { surah: 6, surahNameEn: "Al-An'am", surahNameBn: 'আল-আনআম', ayahs: '92 (Umm Al-Qura)' },
      { surah: 22, surahNameEn: 'Al-Hajj', surahNameBn: 'আল-হজ্জ', ayahs: '29, 33 (Ancient House)' },
      { surah: 48, surahNameEn: 'Al-Fath', surahNameBn: 'আল-ফাতহ', ayahs: '24 (Makkah by name)' },
      { surah: 95, surahNameEn: 'At-Tin', surahNameBn: 'আত-ত্বীন', ayahs: '3 (City of Security)' },
    ],
    linkedSurahs: [3, 5, 6, 22, 48, 95],
    topicKeywords: ['মক্কা', "কা'বা", 'মসজিদুল হারাম', 'সাফা-মারওয়া পাহাড়', 'makkah', 'kaaba'],
    tables: [
      {
        id: 'makkah_names_table',
        titleEn: "All 16+ Classical Names of Makkah (Mo'jam Al-Buldan 5/181 & Qur'an, pp. 206–207)",
        titleBn: 'মুজামুল বুলদান (৫/১৮১) ও কুরআনে মক্কার ১৬+ প্রসিদ্ধ নাম (পৃ. ২০৬-২০৭)',
        headersEn: ['Name (Arabic)', 'Transliteration', 'Meaning / Significance'],
        headersBn: ['নাম (আরবি)', 'উচ্চারণ', 'অর্থ ও তাৎপর্য'],
        rows: [
          { cellsEn: ['مكة', 'Makkah', 'Attracts people from all corners / destroys oppressors (48:24).'], cellsBn: ['مكة', 'মক্কা', 'চারদিক থেকে মানুষকে আকর্ষণকারী / জালিমদের দমনকারী (৪৮:২৪)।'] },
          { cellsEn: ['بكة', 'Bakkah', 'Crowded place of circumambulation around the Ka‘bah (3:96).'], cellsBn: ['بكة', 'বাক্কা', 'তাওয়াফের সময় যেখানে মানুষের ভিড় হয় (৩:৯৬)।'] },
          { cellsEn: ['أم القرى', 'Umm Al-Qura', 'Mother of all Cities & central axis of the Earth (6:92; 42:7).'], cellsBn: ['أم القرى', 'উম্মুল কুরা', 'সকল জনপদের জননী ও পৃথিবীর কেন্দ্রস্থল (৬:৯২)।'] },
          { cellsEn: ['البلد الأمين', 'Al-Balad Al-Amin', 'The City of Security & inviolable sanctuary (95:3).'], cellsBn: ['البلد الأمين', 'আল-বালাদুল আমীন', 'নিরাপদ ও পবিত্র নগরী (৯৫:৩)।'] },
          { cellsEn: ['البيت العتيق', 'Al-Bait Al-‘Atiq', 'The Ancient House freed from the grip of tyrants (22:29, 33).'], cellsBn: ['البيت العتيق', 'আল-বাইতুল আতীক', 'জালিমদের আধিপত্য থেকে মুক্ত চিরপ্রাচীন গৃহ (২২:২৯)।'] },
          { cellsEn: ['المسجد الحرام', 'Al-Masjid Al-Haram', 'The Inviolable Sacred Mosque & House (2:144; 5:97).'], cellsBn: ['المسجد الحرام', 'আল-মসজিদুল হারাম', 'সর্বশ্রেষ্ঠ পবিত্র মসজিদ (২:১৪৪)।'] },
          { cellsEn: ['الباسة / الحاطمة', 'Al-Basah / Al-Hatimah', 'Breaks/crumbles the pride of tyrants who intend evil in it.'], cellsBn: ['الباسة / الحاطمة', 'আল-বাসাহ / আল-হাতিমাহ', 'অত্যাচারীদের দর্প চূর্ণকারী নগরী।'] },
          { cellsEn: ['معاد / صلاح', 'Ma‘ad / Salah', 'Place of return for believers / Righteousness and peace.'], cellsBn: ['معاد / صلاح', 'মাআদ / সালাহ', 'মুমিনদের প্রত্যাবর্তনস্থল / কল্যাণ ও শান্তি।'] },
          { cellsEn: ['النّاسّة / النّساسة', 'An-Nasah / An-Nasasah', 'Expels unjust oppressors and severe drought/scarcity.'], cellsBn: ['النّاسّة / النّساسة', 'আন-নাসাহ / আন-নাসাসাহ', 'জালিমদের বহিষ্কারকারী।'] },
          { cellsEn: ['سبوحة / الرأس', 'Subuhah / Ar-Ra’s', 'Glorified sacred city & Head/Summit of all towns.'], cellsBn: ['سبوحة / الرأس', 'সুবুহা / আর-রাস', 'পবিত্র ও সমগ্র জনপদের মস্তকস্বরূপ।'] },
          { cellsEn: ['أم رحم / العرش / القادس / المقدسة / كوثى', 'Umm Ruhm, Al-Arsh, Al-Qadis, The Sacred (Al-Muqaddasah), Kutha', 'Additional classical epithets listed by Yaqut Al-Hamawi (Mo‘jam Al-Buldan 5/181, Atlas p. 207).'], cellsBn: ['أم رحم / العرش / القادس / المقدسة / كوثى', 'উম্মু রুহম, আল-আরশ, আল-কাদিস, আল-মুকাদ্দাসা, কুথা', 'ইয়াকুত আল-হামাবী বর্ণিত মক্কার অন্যান্য প্রাচীন ও সম্মানিত নাম (পৃ. ২০৭)।'] },
        ],
      },
    ],
  },
  {
    id: 'makkah_uncultivable_valley',
    order: 45.5,
    category: 'nations_landmarks',
    pdfPages: 'pp. 207–210',
    eraEn: 'Ibrahim (AS) Supplication to First Wahy (610 CE)',
    eraBn: 'ইবরাহীম (আ.)-এর দুআ থেকে প্রথম ওহী (৬১০ খ্রি.)',
    titleEn: 'Makkah Al-Mukarramah — An Uncultivable Valley (Map 2 & Cave of Hira)',
    titleBn: 'মক্কা আল-মুকাররামা — অনুর্বর উপত্যকা (মানচিত্র ২, জাবালে নূর ও হেরা গুহা)',
    titleAr: 'مكة المكرمة — بوادٍ غير ذي زرع (الخريطة الثانية وغار حراء)',
    subtitleEn: 'Ibrahim’s Prayer (14:35–37) · First Revelation (96:1–5) · Sheikh Mohd. Saeed Faris Detailed Map (p. 207)',
    subtitleBn: 'ইবরাহীম (আ.)-এর দুআ (১৪:৩৫-৩৭) · প্রথম ওহী (৯৬:১-৫) · আবু কুবাইস, কাইকান, জারওয়াল, দারুল আরকাম ও হেরা গুহা',
    summaryEn:
      'Dedicated sub-chapter (PDF pp. 207–210 / Book pp. 210–212) presenting the second cartographic map of Makkah prepared by Sheikh Mohd. Saeed Faris alongside full photographs of Al-Masjid Al-Haram and Jabal An-Nur (p. 209). Highlights Ibrahim’s (AS) prayer settling his family in an "uncultivable valley" (14:35–37) and the dawn of the Final Revelation in Cave Hira (96:1–5), plotting every surrounding mountain, pass, and quarter.',
    summaryBn:
      'এটলাসের দ্বিতীয় মক্কা উপ-অধ্যায় (পৃ. ২০৭-২১০): এতে শাইখ মুহাম্মাদ সাঈদ ফারিস প্রণীত মক্কার দ্বিতীয় মানচিত্র (পৃ. ২০৭) এবং মসজিদুল হারাম ও জাবালে নূরের আলোকচিত্র (পৃ. ২০৯) রয়েছে। ইবরাহীম (আ.) কর্তৃক পরিবারকে "ফসলহীন উপত্যকায়" রেখে যাওয়ার দুআ (১৪:৩৫-৩৭) এবং হেরা গুহায় প্রথম ওহী (৯৬:১-৫) নাযিলের বিবরণসহ মক্কার চতুর্দিকের পর্বত, গিরিপথ ও মহল্লা চিহ্নিত হয়েছে।',
    historicalNotesEn: [
      'Map 2 Landmarks (p. 207): Al-Jabal Al-Ahmar, Kada’, Graves, Bani Amer Mountain Passes, Abu Talib Mountain Paths, Qayqan Mountain, Omar Mountain, Jarwal, Al-Khandamah Mountain, Abu Qubais Mountain, Hira Cave, Dar Al-Arqam, Old Castle, Roads to Jeddah, Yemen, Mina, and Iraq.',
      'Photographic plates on p. 209: Aerial/courtyard view of Al-Masjid Al-Haram and Jabal An-Nur (Cave of Hira, elevated ~634m NE of the Ka‘bah where "Iqra’" 96:1–5 was revealed).',
    ],
    historicalNotesBn: [
      'মানচিত্র ২-এর নিদর্শন (পৃ. ২০৭): আল-জাবালুল আহমার, কাদা, বনী আমির ও আবু তালিবের গিরিপথ, কাইকান পর্বত, উমর পর্বত, জারওয়াল, আল-খানদামা পর্বত, আবু কুবাইস, হেরা গুহা, দারুল আরকাম, পুরনো দুর্গ এবং জেদ্দা, ইয়েমেন, মিনা ও ইরাকগামী পথ।',
      'পৃ. ২০৯-এর আলোকচিত্র: মসজিদুল হারাম প্রাঙ্গণ ও জাবালে নূর (হেরা গুহা, যেখানে প্রথম ওহী "ইকরা" ৯৬:১-৫ নাযিল হয়)।',
    ],
    archaeologicalNotesEn: [
      'Map 2 cartography credited to Sheikh Mohd. Saeed Faris (Atlas p. 207), contrasting ancient pre-urban Makkan mountain valleys with modern pilgrim axes.',
    ],
    archaeologicalNotesBn: [
      'মানচিত্র ২-এর মানচিত্রকার: শাইখ মুহাম্মাদ সাঈদ ফারিস (এটলাস পৃ. ২০৭)।',
    ],
    regionFocus: 'makkah',
    diagramType: 'makkah_landmarks',
    locations: [
      makeLoc('jabal_hira_map2', 'Jabal An-Nur / Cave of Hira (First Wahy — 96:1–5)', 'জাবালে নূর / হেরা গুহা (প্রথম ওহী)', 21.4575, 39.8592, 'holy_city', { nameAr: 'غار حراء - جبل النور' }),
      makeLoc('dar_al_arqam_map2', 'Dar Al-Arqam (Secret Call HQ by Safa)', 'দারুল আরকাম (সাফা পাহাড় সংলগ্ন)', 21.4232, 39.8278, 'landmark', { nameAr: 'دار الأرقم' }),
      makeLoc('abu_qubais_map2', 'Mt. Abu Qubais & Al-Khandamah', 'আবু কুবাইস ও আল-খানদামা পর্বত', 21.4210, 39.8295, 'landmark'),
      makeLoc('qayqan_omar_jarwal', 'Mt. Qayqan, Mt. Omar & Jarwal', 'কাইকান ও উমর পর্বত এবং জারওয়াল', 21.4265, 39.8145, 'landmark'),
      makeLoc('shiab_abi_talib', 'Shi‘b Abi Talib & Bani ‘Amir Passes', 'শিআবে আবী তালিব ও বনী আমির গিরিপথ', 21.4255, 39.8325, 'landmark'),
      makeLoc('kada_ahmar_map2', "Kada' & Al-Jabal Al-Ahmar (Northern Edge)", 'কাদা ও আল-জাবালুল আহমার', 21.4425, 39.8260, 'landmark'),
    ],
    verseOccurrences: [
      { surah: 14, surahNameEn: 'Ibrahim', surahNameBn: 'ইবরাহীম', ayahs: '35–37 (Uncultivable valley)' },
      { surah: 96, surahNameEn: "Al-'Alaq", surahNameBn: 'আল-আলাক', ayahs: '1–5 (First revelation at Cave of Hira)' },
    ],
    linkedSurahs: [14, 96],
    topicKeywords: ['হেরা গুহা', 'ওহী', 'মক্কা', 'ইবরাহীম', 'hira', 'uncultivable valley'],
  },
  {
    id: 'two_towns_makkah_taif',
    order: 46,
    category: 'nations_landmarks',
    pdfPages: 'pp. 211–213',
    eraEn: 'Makkan Period Revelation',
    eraBn: 'মাক্কী যুগ',
    titleEn: 'The Two Towns — Makkah & At-Ta’if (Al-Qaryatain)',
    titleBn: 'দুই বৃহৎ জনপদ — মক্কা ও তায়েফ (আল-কারইয়াতাইন, ৪৩:৩১)',
    titleAr: 'القريتان — مكة والطائف',
    subtitleEn: 'Modern & Historic Caravan Route: Makkah · Arafat · Muzdalifah · Wadi Muharram · Ta’if',
    subtitleBn: 'ঐতিহাসিক ও আধুনিক পথ: মক্কা · মুযদালিফা · আরাফাত · নামিরাহ · ওয়াদি মুহাররাম · তায়েফ',
    summaryEn:
      'Polytheists objected (43:31): "Why was this Qur’an not sent down upon a great man from either of the two towns?"—referring to Al-Walid ibn Al-Mughirah of Makkah and ‘Urwah ibn Mas‘ud Ath-Thaqafi of At-Ta’if. The Atlas maps the steep escarpment & caravan roads linking Makkah and Ta’if via Mina, Muzdalifah, Namirah, Arafat, Al-Khaif, and Wadi Muharram.',
    summaryBn:
      'সূরা যুখরুফ (৪৩:৩১)-এ মক্কার কাফিররা আপত্তি করেছিল: "কুরআন কেন দুই জনপদের (মক্কা ও তায়েফ) কোনো প্রভাবশালী ব্যক্তির (ওয়ালিদ ইবনে মুগীরাহ বা উরওয়াহ ইবনে মাসউদ) ওপর নাযিল হলো না?" এটলাসের মানচিত্রে মিনা, মুযদালিফা, নামিরাহ, আরাফাত, খাইফ ও ওয়াদি মুহাররাম হয়ে মক্কা ও তায়েফের ঐতিহাসিক ও আধুনিক পাহাড়ি সংযোগপথ প্রদর্শিত হয়েছে।',
    historicalNotesEn: [
      'Ta’if sits ~1,800m high in the Sarawat mountains, contrasting cool orchards with Makkah’s desert valley.',
    ],
    historicalNotesBn: [
      'তায়েফ সমুদ্রপৃষ্ঠ থেকে প্রায় ১,৮০০ মিটার উঁচু সারাওয়াত পর্বতমালায় অবস্থিত।',
    ],
    regionFocus: 'makkah',
    locations: [
      makeLoc('makkah_two_towns', 'Makkah (Al-Walid ibn Al-Mughirah)', 'মক্কা (প্রথম জনপদ)', 21.422, 39.826, 'holy_city'),
      makeLoc('wadi_muharram', 'Wadi Muharram & Al-Hada Pass', 'ওয়াদি মুহাররাম ও আল-হাদা গিরিপথ', 21.35, 40.28, 'landmark'),
      makeLoc('taif_two_towns', "At-Ta'if ('Urwah ibn Mas'ud)", 'তায়েফ (দ্বিতীয় জনপদ)', 21.270, 40.415, 'prophet_site', { nameAr: 'الطائف' }),
    ],
    routes: [
      makeRoute('makkah_taif_route', 'Makkah → Arafat → Wadi Muharram → At-Ta’if', 'মক্কা → আরাফাত → ওয়াদি মুহাররাম → তায়েফ', '#0d9488', [
        [21.422, 39.826], [21.355, 39.984], [21.35, 40.28], [21.270, 40.415],
      ]),
    ],
    verseOccurrences: [
      { surah: 43, surahNameEn: 'Az-Zukhruf', surahNameBn: 'আয-যুখরুফ', ayahs: '31' },
      { surah: 6, surahNameEn: "Al-An'am", surahNameBn: 'আল-আনআম', ayahs: '124' },
    ],
    linkedSurahs: [43, 6],
    topicKeywords: ['তায়েফ', 'মক্কা', 'taif', 'makkah'],
  },
  {
    id: 'emigrant_unto_allah',
    order: 47,
    category: 'nations_landmarks',
    pdfPages: 'pp. 214–216',
    eraEn: 'Early Makkan Migration & Hijrah (4:100)',
    eraBn: 'প্রারম্ভিক হিজরত ও মক্কা থেকে অভিবাসন',
    titleEn: 'Emigrant Unto Allah & His Messenger (4:100)',
    titleBn: 'আল্লাহ ও তাঁর রাসূলের পথে মুহাজির (৪:১০০) — খালিদ বিন হিযাম / দামরাহ (রা.)',
    titleAr: 'المهاجر إلى الله ورسوله (٤:١٠٠)',
    subtitleEn: 'Makkah → Ash-Shu‘aibah Port → Red Sea → Mesewa → Aksum (and Tan‘im / Madinah)',
    subtitleBn: 'মক্কা → শুআইবাহ বন্দর → লোহিত সাগর → মেসেওয়া → আকসুম (আবিসিনিয়া)',
    summaryEn:
      'Revealed regarding devout weak Muslims who perished mid-migration—such as Damrah ibn Jundub (heading to Madinah, passing away at At-Tan‘im) and Khalid ibn Hizam (bitten by a serpent en route to Abyssinia)—confirming Allah’s guarantee of full reward for anyone who leaves home migrating for Allah and His Messenger (4:100). Atlas maps the Abyssinian Sea crossing from Shu‘aibah Port to Mesewa (Massawa) and Aksum.',
    summaryBn:
      'সূরা আন-নিসা (৪:১০০) নাযিল হয় সেই সকল মুমিনের মর্যাদা ঘোষণা করে যাঁরা হিজরতের পথে বেরিয়েই ইন্তিকাল করেন—যেমন মদিনা অভিমুখে যাত্রাকালে তানঈমে ইন্তিকালকারী দামরাহ ইবনে জুনদুব (রা.) এবং হাবাশা যাওয়ার পথে সর্পাঘাতে শহীদ খালিদ ইবনে হিযাম (রা.)। এটলাসের মানচিত্রে মক্কা থেকে শুআইবাহ বন্দর ও লোহিত সাগর পাড়ি দিয়ে মেসেওয়া হয়ে আকসুমের পথ দেখানো হয়েছে।',
    historicalNotesEn: [
      'Ash-Shu‘aibah was Makkah’s historic Red Sea port prior to Caliph ‘Uthman’s development of Jeddah.',
    ],
    historicalNotesBn: [
      'হযরত উসমান (রা.)-এর আমলে জেদ্দা বন্দর প্রতিষ্ঠার আগে "আশ-শুআইবাহ" ছিল মক্কার প্রধান সামুদ্রিক বন্দর।',
    ],
    regionFocus: 'hijaz',
    locations: [
      makeLoc('makkah_emigrant', 'Makkah (Origin)', 'মক্কা (যাত্রা শুরু)', 21.422, 39.826, 'holy_city'),
      makeLoc('shuaibah_port', "Ash-Shu'aibah (Historic Port)", 'আশ-শুআইবাহ বন্দর', 20.69, 39.50, 'port', { nameAr: 'الشعيبة' }),
      makeLoc('massawa_port', 'Mesewa / Massawa (Eritrea Port)', 'মেসেওয়া বন্দর (ইরিত্রিয়া)', 15.61, 39.45, 'port'),
      makeLoc('aksum_emigrant', 'Aksum (Abyssinia Court)', 'আকসুম (হাবাশা)', 14.13, 38.72, 'landmark'),
    ],
    routes: [
      makeRoute('abyssinia_sea_migration', 'Makkah → Shu‘aibah → Red Sea → Mesewa → Aksum', 'মক্কা → শুআইবাহ → লোহিত সাগর → আকসুম হিজরত', '#0284c7', [
        [21.422, 39.826], [20.69, 39.50], [15.61, 39.45], [14.13, 38.72],
      ]),
    ],
    verseOccurrences: [
      { surah: 4, surahNameEn: "An-Nisa'", surahNameBn: 'আন-নিসা', ayahs: '100' },
    ],
    linkedSurahs: [4],
    topicKeywords: ['হিজরত', 'hijrah', 'শহীদ'],
  },
  {
    id: 'jinn_of_nasibain',
    order: 48,
    category: 'nations_landmarks',
    pdfPages: 'pp. 217–219',
    eraEn: 'c. 10th Year of Prophethood (Return from Ta’if)',
    eraBn: 'নবুওয়াতের ১০ম বছর (তায়েফ প্রত্যাবর্তন)',
    titleEn: 'The Jinn of Nasibain (Nisibis)',
    titleBn: 'নাসীবাইনের জ্বীন সম্প্রদায় (সুরা জ্বীন ও আহকাফ)',
    titleAr: 'جنّ نصيبين',
    subtitleEn: 'From Nasibain (Al-Jazirah near Mosul & Harran) to Batn Nakhlah near Makkah',
    subtitleBn: 'মুসেল ও হাররানের মধ্যবর্তী আল-জাযিরার নাসীবাইন থেকে মক্কার বাতন নাখলায় আগমন',
    summaryEn:
      'Recorded in Al-Ahqaf (46:29–32) and Surah Al-Jinn (72:1–2). On his sorrowful return from Ta’if, Prophet Muhammad ﷺ paused to pray Dawn (Fajr) at Batn Nakhlah near Makkah, where a group of believing jinn from Nasibain (Nisibis in Upper Mesopotamia / Al-Jazirah between Mosul and Harran) listened attentively to the Qur’an and returned as preachers to their people.',
    summaryBn:
      'সূরা আল-আহকাফ (৪৬:২৯-৩২) ও সূরা আল-জ্বীন (৭২:১-২)-এ বর্ণিত ঘটনা। তায়েফ থেকে ফেরার পথে মক্কার নিকটবর্তী বাতন নাখলায় রাসূলুল্লাহ ﷺ ফজরের সালাতে তিলাওয়াত করছিলেন। তখন উত্তর মেসোপটেমিয়ার (মুসেল ও হাররানের মধ্যবর্তী আল-জাযিরা অঞ্চলের) নাসীবাইন থেকে আগত একদল জ্বীন মনোযোগ সহকারে কুরআন শুনে ঈমান আনে এবং নিজ জাতির কাছে প্রচারক হয়ে ফিরে যায়।',
    historicalNotesEn: [
      'Nasibain (Nisibis, modern Nusaybin on the Turkish–Syrian frontier) lies along the ancient northern Jazirah caravan zone.',
    ],
    historicalNotesBn: [
      'নাসীবাইন (বর্তমান নুসাইবিন, তুরস্ক-সিরিয়া সীমান্তে) প্রাচীন আল-জাযিরা অঞ্চলের বিখ্যাত নগরী।',
    ],
    regionFocus: 'middle_east',
    locations: [
      makeLoc('nasibain_jinn', 'Nasibain / Nisibis (Al-Jazirah, Upper Iraq/Syria)', 'নাসীবাইন (আল-জাযিরা)', 37.07, 41.21, 'landmark', { nameAr: 'نصيبين' }),
      makeLoc('batn_nakhlah_jinn', 'Batn Nakhlah (Near Makkah)', 'বাতন নাখলাহ (মক্কার নিকট)', 21.62, 40.06, 'holy_city'),
    ],
    routes: [
      makeRoute('jinn_nasibain_route', 'Nasibain (Al-Jazirah) ↔ Batn Nakhlah (Makkah)', 'নাসীবাইন থেকে মক্কার বাতন নাখলাহ', '#8b5cf6', [
        [37.07, 41.21], [31.5, 38.0], [24.47, 39.61], [21.62, 40.06],
      ], true),
    ],
    verseOccurrences: [
      { surah: 46, surahNameEn: 'Al-Ahqaf', surahNameBn: 'আল-আহকাফ', ayahs: '29–32' },
      { surah: 72, surahNameEn: 'Al-Jinn', surahNameBn: 'আল-জ্বীন', ayahs: '1–2 (1–15)' },
    ],
    linkedSurahs: [46, 72],
    topicKeywords: ['জ্বীন', 'jinn'],
  },
  {
    id: 'al_isra_blessed_jerusalem',
    order: 49,
    category: 'nations_landmarks',
    pdfPages: 'pp. 220–225',
    eraEn: 'Pre-Hijrah (Al-Isra’ wal-Mi‘raj)',
    eraBn: 'হিজরত-পূর্ব মক্কা যুগ (ইসরা ও মিরাজ)',
    titleEn: "The Blessed Land Around Jerusalem (Al-Isra' & Al-Masjid Al-Aqsa)",
    titleBn: 'বরকতময় বায়তুল মাকদিস ও মসজিদুল আকসা (ইসরা ও মিরাজ)',
    titleAr: 'الأرض المباركة — الإسراء والمسجد الأقصى',
    subtitleEn: 'Miraculous Night Journey from Al-Masjid Al-Haram to Al-Masjid Al-Aqsa',
    subtitleBn: 'মসজিদুল হারাম (মক্কা) থেকে মসজিদুল আকসা (জেরুজালেম) রাতের আশ্চর্য ভ্রমণ (১৭:১)',
    summaryEn:
      'Revealed in Surah Al-Isra’ (17:1): "Glory to Him who took His servant by night from Al-Masjid Al-Haram to Al-Masjid Al-Aqsa, whose precincts We have blessed." The Atlas presents two detailed maps of the Night Journey & the Blessed Land of Ash-Sham/Palestine (7:137; 21:69–71, 81) alongside photographs of Al-Masjid Al-Aqsa and the Dome of the Rock.',
    summaryBn:
      'সূরা বানী ইসরাঈল / আল-ইসরা (১৭:১)-এ বর্ণিত: "পবিত্র মহিমাময় তিনি, যিনি তাঁর বান্দাকে রজনীতে ভ্রমণ করিয়েছেন মসজিদুল হারাম থেকে মসজিদুল আকসা পর্যন্ত, যার চারপাশ আমি বরকতময় করেছি।" এটলাসে মক্কা-জেরুজালেম নৈশ ভ্রমণের মানচিত্র, বরকতময় শাম-ফিলিস্তিনের মানচিত্র এবং মসজিদুল আকসা ও কুব্বাতুস সাখরার আলোকচিত্র সংকলিত হয়েছে।',
    historicalNotesEn: [
      'Prophet Muhammad ﷺ led all preceding Prophets in congregational prayer at Al-Masjid Al-Aqsa before ascending through the Heavens (Al-Mi‘raj).',
      'First Qiblah of Muslims prior to the 2nd Hijri year command turning toward the Ka‘bah.',
    ],
    historicalNotesBn: [
      'মসজিদুল আকসায় রাসূলুল্লাহ ﷺ সকল নবী-রাসূলের ইমামতি করে সালাত আদায় করেন এবং সেখান থেকেই মিরাজে গমন করেন।',
      'এটি ছিল মুসলিমদের প্রথম কিবলা।',
    ],
    regionFocus: 'middle_east',
    locations: [
      makeLoc('haram_isra', 'Al-Masjid Al-Haram (Makkah — Start of Isra’)', 'মসজিদুল হারাম, মক্কা', 21.4225, 39.8262, 'holy_city'),
      makeLoc('aqsa_jerusalem', 'Al-Masjid Al-Aqsa & Dome of the Rock (Jerusalem)', 'মসজিদুল আকসা ও জেরুজালেম', 31.7767, 35.2358, 'holy_city', { nameAr: 'المسجد الأقصى المبارك' }),
    ],
    routes: [
      makeRoute('isra_night_journey', "Al-Isra' Night Journey: Makkah → Jerusalem", 'আল-ইসরা নৈশ যাত্রা: মক্কা → বায়তুল মাকদিস', '#f59e0b', [
        [21.4225, 39.8262], [26.5, 37.5], [31.7767, 35.2358],
      ]),
    ],
    verseOccurrences: [
      { surah: 7, surahNameEn: "Al-A'raf", surahNameBn: 'আল-আরাফ', ayahs: '137 (Blessed land)' },
      { surah: 17, surahNameEn: "Al-Isra'", surahNameBn: 'আল-ইসরা', ayahs: '1 (Al-Isra to Al-Aqsa)' },
      { surah: 21, surahNameEn: "Al-Anbiya'", surahNameBn: 'আল-আম্বিয়া', ayahs: '69–71, 81' },
    ],
    linkedSurahs: [7, 17, 21],
    topicKeywords: ['মসজিদ', 'কিবলা', 'মুহাম্মাদ', 'ইসরা', 'আকসা', 'aqsa', 'jerusalem'],
  },
];
