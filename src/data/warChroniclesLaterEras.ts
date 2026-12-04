import { WarChronicleBundle, buildWarBundle } from './warChroniclesTypes';

export const LATER_ERA_WAR_CHRONICLES: Record<string, WarChronicleBundle> = {
  // =========================================================================
  // 21. CONQUEST OF DEBAL & SINDH (৯৩ হিজরি / ৭১২ খ্রি.)
  // =========================================================================
  debal_sindh: buildWarBundle({
    warId: 'debal_sindh',
    datePlaceBn: '৯৩ হিজরি (৭১২ খ্রি.) · দেবল বন্দর ও আরোর, সিন্ধু (ভারতীয় উপমহাদেশ)',
    datePlaceEn: '93 AH (712 CE) · Port of Debal & Aror, Sindh (Indian Subcontinent)',
    battleShortBn: 'দেবল ও সিন্ধু বিজয়',
    battleShortEn: 'Conquest of Debal & Sindh',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'আরব জাহাজ লুণ্ঠন, নারীদের আর্তনাদ ও তরুণ সেনাপতি মুহাম্মদ বিন কাসিম',
        titleEn: 'Piracy Off Debal & Appointment of Muhammad ibn Qasim',
        events: [
          {
            titleBn: 'শ্রীলঙ্কা থেকে আগত মুসলিম এতিম ও বিধবা জাহাজ লুণ্ঠন',
            titleEn: 'Seizure of Muslim Orphans & Widows Ship Near Debal',
            subtitleBn: 'সরন্দীপ থেকে ফেরা মুসলিম নারীদের অপহরণ, ফরিয়াদ ও রাজা দাহিরের দায়মুক্তির অজুহাত',
            subtitleEn: 'Piracy Near Debal Captures Widows and Orphans Sailing from Sri Lanka as Raja Dahir Refuses Redress',
            pointsBn: [
              'ভারত মহাসাগরের শ্রীলঙ্কা (প্রাচীন আরব ইতিহাসে ‘সরন্দীপ’) দ্বীপে বাণিজ্যরত বেশ কয়েকজন মুসলিম আরব বণিকের মৃত্যু হলে সেখানকার সদ্ভাবাপন্ন রাজা ইসলামী খিলাফতের সাথে সুসম্পর্ক জোরদার করতে মৃত বণিকদের বিধবা স্ত্রী, কন্যা, এতিম শিশু এবং উমাইয়া খলিফা ওয়ালীদ ইবনে আবদুল মালিক ও ইরাকের গভর্নর হাজ্জাজ ইবনে ইউসুফের জন্য বহুমূল্য উপঢৌকনসহ আটটি জাহাজ বসরার উদ্দেশ্যে প্রেরণ করেন।',
              'সমুদ্রযাত্রার পথে বিরূপ আবহাওয়ায় জাহাজগুলো বর্তমান পাকিস্তানের করাচির নিকটবর্তী সিন্ধুর দেবল বন্দরের উপকূলে এসে ভেড়ে; ঠিক তখনই দেবলভিত্তিক ‘মিদ’ (বা নাকামরা) জলদস্যুরা জাহাজগুলোতে হামলা চালিয়ে সমস্ত মালামাল লুণ্ঠন করে এবং অসহায় মুসলিম নারী ও এতিম শিশুদের দেবল দুর্গে বন্দী করে ফেলে। বর্ণিত আছে, বন্দী হওয়ার মুহূর্তে বনু ইয়ারবু গোত্রের এক অসহায় মুসলিম নারী চিৎকার করে বলেছিলেন: “হায় হাজ্জাজ! আমাদের রক্ষা করো!”',
              'সংবাদ পাওয়ামাত্র ইরাকের গভর্নর হাজ্জাজ ইবনে ইউসুফ সাড়া দিয়ে বললেন, “লাব্বাইক! আমি হাজির!” প্রথমে তিনি কূটনৈতিক শিষ্টাচার অনুযায়ী সিন্ধুর শাসক রাজা দাহিরের কাছে চিঠি পাঠিয়ে জলদস্যুদের দমন ও বন্দী নারীদের সসম্মানে ফিরিয়ে দেওয়ার দাবি জানান; কিন্তু রাজা দাহির ঔদ্ধত্যের সাথে জানায় যে জলদস্যুরা তার নিয়ন্ত্রণের বাইরে—তার পক্ষে কিছুই করা সম্ভব নয়।',
            ],
            pointsEn: [
              'When several Arab Muslim merchants passed away in Sri Lanka (known to early Muslims as Serendib), its friendly ruler sought warm ties with the Umayyad Caliphate by sending eight vessels bearing the merchants’ widows, daughters, and orphan children—along with prized gifts for Caliph al-Walid and Governor al-Hajjaj.',
              'Stormy winds drove the convoy close to the port of Debal along the Sindh coast (near modern Karachi), where local pirates descended on the ships, looted their cargo, and hauled the helpless women and orphans into captivity inside Debal’s dungeons. Chroniclers record one captive woman crying out in anguish: “O Hajjaj, come to our rescue!”',
              'Hearing of her cry, al-Hajjaj replied “Here I am!” and first pursued diplomacy—writing to Sindh’s ruler Raja Dahir to punish the pirates and release the captives. When Dahir brushed the demand aside, claiming the raiders lay beyond his authority, armed rescue became inevitable.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী, পৃ. ৪৩৬; চাচনামা (তারীখে সিন্ধ)',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri, p. 436; Chachnama',
          },
          {
            titleBn: 'মাত্র ১৭ বছর বয়সী মুহাম্মদ ইবনে কাসিমের নেতৃত্বে সুসজ্জিত অভিযান',
            titleEn: '17-Year-Old Muhammad ibn Qasim Leads the Expedition',
            subtitleBn: 'প্রাথমিক দুটি ক্ষুদ্র অভিযানের ব্যর্থতার পর নিখুঁত পরিকল্পনাসহ তরুণ সমর-প্রতিভার সিন্ধুযাত্রা',
            subtitleEn: 'After Two Small Expeditions Fail, Brilliant Young Muhammad ibn Qasim Sets Out with Elite Logistics',
            pointsBn: [
              'রাজা দাহিরের প্রত্যাখ্যানের পর হাজ্জাজ ইবনে ইউসুফ প্রথমে উবায়দুল্লাহ ইবনে নাবহান এবং পরে বুদাইল ইবনে তাহফার নেতৃত্বে দুটি ছোট উদ্ধার-অভিযান দেবল অভিমুখে পাঠান; কিন্তু শক্তিশালী দেবল গ্যারিসনের প্রতিরোধে উভয় বীর সেনাপতিই রণাঙ্গনে শাহাদাত বরণ করেন এবং সিন্ধু জয়ের জন্য এক বৃহৎ, বিজ্ঞানসম্মত সামরিক প্রস্তুতির প্রয়োজনীয়তা স্পষ্ট হয়ে ওঠে।',
              'অতঃপর খলিফা ওয়ালীদ ইবনে আবদুল মালিকের অনুমতিক্রমে হাজ্জাজ ইবনে ইউসুফ তাঁর সৎ-ভাইয়ের পুত্র, মাত্র ১৭ বছর বয়সী কিন্তু অসাধারণ সমর-প্রতিভা, শৃঙ্খলা ও চরিত্রবলের অধিকারী মুহাম্মদ ইবনে কাসিম আস-সাকাফিকে প্রধান সেনাপতি নিয়োগ করেন।',
              'মুহাম্মদ ইবনে কাসিমের সাথে দেওয়া হয় সিরিয়ার ৬ হাজার অভিজ্ঞ ভারী অশ্বারোহী, ৬ হাজার মাকরান-বসরা উষ্ট্রারোহী ও ৩ হাজার রসদ-বাহক উট। এমনকি হাজ্জাজ এতটাই সূক্ষ্ম পরিকল্পনা করেছিলেন যে সৈন্যদের সুই-সুতা, তেল, ভিনেগার থেকে শুরু করে বিশাল ওজনদার মিনজানিক ‘আল-আরুস’ (নববধূ)—যা একাই ৫০০ দক্ষ ইঞ্জিনিয়ার মিলে পরিচালনা করত—সমুদ্রপথে দেবলে প্রেরণ করেন।',
            ],
            pointsEn: [
              'Following Dahir’s refusal, two small vanguard expeditions under Ubaydullah ibn Nabhan and Budayl ibn Tahfa were defeated outside Debal with both commanders falling in action—demonstrating that rescuing the captives required full imperial preparation.',
              'With Caliph al-Walid’s consent, al-Hajjaj entrusted the mission to his remarkably gifted seventeen-year-old nephew, Muhammad ibn Qasim al-Thaqafi—already respected for cool judgment, engineering foresight, and spotless integrity.',
              'Accompanied by 6,000 seasoned Syrian horsemen, 6,000 camel riders, and 3,000 baggage camels, Muhammad ibn Qasim marched overland through Makran while a fleet sailed to Debal carrying siege stores down to needles, vinegar-soaked cotton, and the colossal trebuchet “al-Arus” (The Bride), operated by 500 engineers.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ৪৩৭; আল-কামিল ফিত-তারীখ, খণ্ড ৪',
            sourceEn: 'Futuh al-Buldan, p. 437; Al-Kamil fit-Tarikh, Vol. 4',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'দেবল বন্দর অবরোধ, আল-আরুস মিনজানিক ও বন্দী উদ্ধার',
        titleEn: 'Siege of Debal, Al-Arus Siege Engine & Captive Liberation',
        events: [
          {
            titleBn: 'দেবল দুর্গের লাল পতাকা ও সুউচ্চ চূড়া ধ্বংস',
            titleEn: 'Toppling the Red Flag & Citadel Tower of Debal',
            subtitleBn: 'ইঞ্জিনিয়ার জাওয়াইদাহর অগ্নিপরীক্ষা ও ‘আল-আরুস’ মিনজানিকের নির্ভুল আঘাতে দুর্গবাসীর মনোবল ভেঙে পড়া',
            subtitleEn: 'Master Engineer Ja’waydah Strikes Debal’s Sacred Banner Tower with "al-Arus," Breaking Defender Morale',
            pointsBn: [
              'মাকরান অঞ্চলের আরমাবিল ও কিনাসপুর মুক্ত করে ৯৩ হিজরির শরতে (৭১১–৭১২ খ্রি.) মুহাম্মদ ইবনে কাসিম দেবল বন্দর নগরীর সুউচ্চ পাথুরে দুর্গের চারপাশে পরিখা খনন করে অবরোধ স্থাপন করেন। দেবল ছিল গভীর জল-পরিখা ও মজবুত প্রাচীর-ঘেরা এক দুর্ভেদ্য বন্দর।',
              'শহর অবরোধের মাঝেই স্থানীয় একটি গোপন সূত্র থেকে জানা যায় যে দেবল শহরের ভেতরের প্রধান প্রাসাদ ও উপাসনালয়ের সুউচ্চ মিনারের ওপরে উড্ডীয়মান বিশাল লাল পতাকাটি রক্ষা পাওয়া পর্যন্ত দুর্গের প্রতিরক্ষাকারীরা নিজেদের অজেয় ও দৈবসুরক্ষিত মনে করে এবং তা ভেঙে না পড়া পর্যন্ত আত্মসমর্পণ করবে না।',
              'তৎক্ষণাৎ মুহাম্মদ ইবনে কাসিম দক্ষ প্রকৌশলী জাওয়াইদাহ-কে ডেকে ‘আল-আরুস’ মিনজানিকের উচ্চতা ও কোণ হিসাব করে ওই চূড়ায় আঘাত হানতে নির্দেশ দেন। প্রথম দুটি পাথর লক্ষ্যভ্রষ্ট হওয়ার পর তৃতীয় দফায় পাল্লা দুটি কাঠামোর সমান করে বেঁধে নিক্ষেপ করলে বিশাল পাথর সরাসরি পতাকাস্তম্ভে আঘাত হানে এবং চূড়াসহ লাল পতাকা গুঁড়িয়ে মাটিতে ধসে পড়ে—যা দেখে দুর্গবাসীর সমস্ত ভ্রান্ত সাহস মুহূর্তে ভেঙে পড়ে।',
            ],
            pointsEn: [
              'Securing Makran along the overland route, Muhammad ibn Qasim reached Debal in late 711 CE (93 AH), digging deep defensive trenches around its formidable stone walls while the supply fleet anchored offshore.',
              'Intelligence soon revealed a vital psychological anchor: defenders believed the city could never fall so long as the towering central spire and its fluttering red standard remained intact.',
              'Turning to siege engineer Ja’waydah, the young commander directed “al-Arus” toward that pinnacle. After two ranging shots fell short, adjusting the counterweight sent a massive stone crashing straight into the flagstaff—shattering the spire and collapsing the defenders’ superstition and morale.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ৪৩৭–৪৩৮; চাচনামা',
            sourceEn: 'Futuh al-Buldan, pp. 437–438; Chachnama',
          },
          {
            titleBn: 'দেবল বিজয় ও বন্দী মুসলিম নারী-শিশুদের মুক্তি',
            titleEn: 'Capture of Debal & Freeing the Muslim Captives',
            subtitleBn: 'অবরোধের পর দেবল দুর্গ জয়, বন্দী নারীদের সসম্মানে উদ্ধার এবং উপমহাদেশের প্রথম জামে মসজিদ নির্মাণ',
            subtitleEn: 'Scaling the Walls to Liberate Every Captive Woman and Erect the Subcontinent’s First Grand Mosque',
            pointsBn: [
              'চূড়া ধ্বংসের পর দেবলের গ্যারিসন মরিয়া হয়ে দুর্গের ফটক খুলে মুসলিম শিবিরে পাল্টা হামলা চালায়, কিন্তু মুসলিম যোদ্ধারা প্রচণ্ড বিক্রমে তাদের পরাভূত করে এবং লম্বা কাঠের মই লাগিয়ে প্রাচীর টপকে দেবল শহরের ভেতরে প্রবেশ করে (মদিনা-বংশোদ্ভূত হিযাম গোত্রের সাহসী বীরেরা প্রথম প্রাচীরে ওঠেন)।',
              'অভিযানের মূল মানবিক লক্ষ্য অবিলম্বে পূরণ হয়: দেবলের কারাগারে বন্দী থাকা সরন্দীপ থেকে আগত সেই অসহায় মুসলিম বিধবা নারী, কন্যা ও এতিম শিশুদের প্রত্যেককে সসম্মানে মুক্ত করে তাদের নিরাপত্তা ও ভরণপোষণের পূর্ণ ব্যবস্থা করা হয়।',
              'নিরীহ সাধারণ নাগরিকদের নিরাপত্তা দিয়ে মুহাম্মদ ইবনে কাসিম দেবল নগরীতেই ভারতীয় উপমহাদেশের প্রথম জামে মসজিদ নির্মাণ করেন, নগরীটি সুপরিকল্পিতভাবে পুনর্গঠন করেন এবং ৪ হাজার মুসলিম সৈন্য ও নাগরিকের স্থায়ী বসতি স্থাপন করেন।',
            ],
            pointsEn: [
              'As Debal’s shaken garrison launched a desperate sortie, Muslim troops drove them back, planted scaling ladders against the walls—led upward by warriors from Madinah’s Banu Hizam—and carried the citadel.',
              'The campaign’s defining moral mission was fulfilled at once: every captive woman, daughter, and orphan seized from the Sri Lankan convoy was freed from Debal’s prison and restored to dignity and care.',
              'Establishing civic order inside the port, Muhammad ibn Qasim built the Indian Subcontinent’s first grand mosque at Debal, laid out organized quarters, and settled a permanent garrison of 4,000 Muslims.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ৪৩৮; তারীখে ফেরেশতা',
            sourceEn: 'Futuh al-Buldan, p. 438; Tarikh-i-Firishta',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'নিরুন ও সেহওয়ানের শান্তিপূর্ণ আত্মসমর্পণ এবং সিন্ধু নদ পারাপার',
        titleEn: 'Peaceful Surrender of Nirun & Crossing the Indus',
        events: [
          {
            titleBn: 'নিরুন (হায়দরাবাদ) ও বৌদ্ধ সম্প্রদায়ের উষ্ণ স্বাগত',
            titleEn: 'Buddhist Communities Welcome Muslim Rule at Nirun',
            subtitleBn: 'দাহিরের বৈষম্যমূলক শাসনের বদলে নিরুন ও সেহওয়ানের শান্তিচুক্তি এবং মুসলিম বাহিনীর প্রতি স্থানীয় জাটদের সহায়তা',
            subtitleEn: 'Exhausted by Raja Dahir’s Discrimination, Buddhists of Nirun and Sehwan Forge Peaceful Covenants',
            pointsBn: [
              'দেবল বিজয়ের পর মুহাম্মদ ইবনে কাসিম উত্তর দিকে অগ্রসর হলে দেখা যায় সিন্ধুর সাধারণ মানুষ রাজা দাহিরের কঠোর ও জাতিভেদমূলক শাসনে চরম ক্ষুব্ধ। বিশেষ করে নিরুন (বর্তমান হায়দরাবাদ) এবং সিওয়িস্তান বা সেহওয়ানের বৌদ্ধ ধর্মাবলম্বী শাসক ও শ্রমজীবী জাট সম্প্রদায়ের ওপর দাহিরের দরবারের দমন-পীড়ন চরমে উঠেছিল।',
              'মুসলিম বাহিনীর চারিত্রিক সততা ও দেবলের ন্যায়বিচারের খবর ছড়িয়ে পড়ায় নিরুন ও সেহওয়ানের বৌদ্ধ পুরোহিত-শাসকরা স্বেচ্ছায় দূত পাঠিয়ে মুহাম্মদ ইবনে কাসিমের সাথে শান্তিচুক্তি সম্পাদন করেন এবং নগরীর ফটক খুলে মুসলিম বাহিনীকে রসদ ও খাদ্য দিয়ে উষ্ণ স্বাগত জানান।',
              'মুহাম্মদ ইবনে কাসিম চুক্তির শর্ত অক্ষরে অক্ষরে পালন করেন—তিনি বৌদ্ধ স্তূপ, বিহার ও উপাসনালয়, কৃষিজমি এবং ধর্মীয় স্বাধীনতার পূর্ণ সুরক্ষার লিখিত সনদ প্রদান করেন। এই ন্যায়নিষ্ঠ আচরণের ফলে স্থানীয় বহু অ-মুসলিম জনগোষ্ঠী ও ৪ হাজারেরও বেশি জাট যোদ্ধা মুসলিম শিবিরের নির্ভরযোগ্য মিত্র হয়ে দাঁড়ায়।',
            ],
            pointsEn: [
              'Advancing northward from Debal, Muhammad ibn Qasim encountered deep local alienation against Raja Dahir’s rigid caste policies and heavy taxation. Buddhist governors of Nirun (modern Hyderabad) and Siwistan (Sehwan), alongside oppressed Jat communities, secretly preferred Muslim fairness over Dahir’s court.',
              'Impressed by Muslim discipline at Debal, Buddhist leaders at Nirun and Sehwan sent envoys ahead, signed peace covenants without bloodshed, swung open city gates, and supplied provisions to the advancing army.',
              'Scrupulously honoring every treaty word, Muhammad ibn Qasim issued written charters guaranteeing their monasteries, farmlands, and religious autonomy—earning warm loyalty across Sindh and recruiting thousands of local Jat guides and auxiliaries.',
            ],
            sourceBn: 'চাচনামা; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Chachnama; Futuh al-Buldan — Al-Baladhuri',
          },
          {
            titleBn: 'সিন্ধু নদের ওপর নৌকা-সেতু নির্মাণ ও পারাপার',
            titleEn: 'Engineering a Pontoon Bridge Across the Indus',
            subtitleBn: 'প্রবল স্রোতস্বিনী সিন্ধু নদে ভাসমান নৌকা-সেতু ও তীরন্দাজদের নিখুঁত পাহারায় সফল নদী-পারাপার',
            subtitleEn: 'Engineers Lash Boats Into a Bridge Across the Mighty Indus Under Disciplined Archer Cover',
            pointsBn: [
              'নিরুন থেকে এগিয়ে এসে মুসলিম বাহিনী উপস্থিত হয় প্রমত্তা ও বিশাল প্রস্থের সিন্ধু নদের পশ্চিম তীরে; অন্যদিকে পূর্ব তীরে রাজা দাহির তার সুবিশাল সৈন্যসামন্ত ও সাজানো রণহস্তীর সারি নিয়ে ওত পেতে অপেক্ষা করছিল—তার বিশ্বাস ছিল সিন্ধু নদ পার হওয়ার সময়ই মুসলিম বাহিনীকে নদীর জলে ডুবিয়ে মারা সহজ হবে।',
              'দীর্ঘ ৫০ দিন দুই তীরে মুখোমুখি অবস্থানের পর খলিফা ও হাজ্জাজের প্রেরিত ২ হাজার বাড়তি অশ্ব এবং সিরকা-ভেজানো শুকনো রসদ এসে পৌঁছালে ১৭ বছর বয়সী সেনাপতি সমর-প্রকৌশলের এক বিস্ময়কর নজির স্থাপন করেন। তিনি মোককা ইবনে বাসায়ার প্রদত্ত এবং আশপাশ থেকে সংগৃহীত অসংখ্য মজবুত নৌকাকে বালিভর্তি ঝুড়ি ও ভারী নোঙরের সাহায্যে শক্ত রশি দিয়ে একটার সাথে আরেকটা জুড়ে বিশাল সিন্ধু নদের এক তীর থেকে অপর তীরে ভাসমান সেতু (Pontoon Bridge) তৈরি করেন।',
              'সেতুর মুখে শক্তিশালী তীরন্দাজ বাহিনী মোতায়েন করে—যাতে ওপারের শত্রু সৈন্যরা কাছাকাছি আসতে না পারে—মুহাম্মদ ইবনে কাসিম অত্যন্ত সুশৃঙ্খলভাবে সমগ্র মুসলিম অশ্বারোহী ও পদাতিক বাহিনীকে নিরাপদে সিন্ধু নদের পূর্ব তীরে পার করে নিয়ে আসেন। মুসলিম বাহিনীর এই অবিশ্বাস্য ইঞ্জিনিয়ারিং দেখে রাজা দাহিরের শিবিরে আতঙ্ক নেমে আসে।',
            ],
            pointsEn: [
              'Reaching the western bank of the mighty Indus River, Muhammad ibn Qasim faced Raja Dahir’s vast army and war elephants entrenched along the opposite shore—where Dahir hoped to slaughter the Muslims mid-crossing.',
              'After holding the banks for weeks until 2,000 fresh horses and preserved rations arrived, the teenage general unveiled a masterwork of military engineering. Lashing scores of sturdy riverboats side by side, weighted with sand-filled baskets and heavy planks, his engineers floated a continuous pontoon bridge across the rushing Indus.',
              'Covering the opposite bank with relentless volleys from his elite archers, Muhammad ibn Qasim marched horse, camel, and infantry smoothly onto the eastern shore, astonishing Dahir’s high command.',
            ],
            sourceBn: 'চাচনামা; আল-কামিল ফিত-তারীখ, খণ্ড ৪',
            sourceEn: 'Chachnama; Al-Kamil fit-Tarikh, Vol. 4',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'রাওয়ারের নির্ণায়ক যুদ্ধ ও রাজা দাহিরের পতন',
        titleEn: 'Decisive Battle of Raor & Fall of Raja Dahir',
        events: [
          {
            titleBn: 'রাওয়ারের ময়দানে চার দিনের রক্তক্ষয়ী সংঘর্ষ ও নাফতা তীর কৌশল',
            titleEn: 'Four-Day Battle of Raor & Incendiary Arrow Tactics',
            subtitleBn: 'রমজান ৯৩ হিজরিতে ৫০ হাজার সৈন্য ও রণহস্তীর বিরুদ্ধে মুসলিমদের লড়াই; আগুনের তীরে দাহিরের সাদা হাতি রণে ভঙ্গ',
            subtitleEn: 'In Ramadan 93 AH, Naphtha Arrows Ignite Dahir’s White War Elephant Amidst Four Days of Fierce Combat',
            pointsBn: [
              'রমজান ৯৩ হিজরির প্রথম দশকে (জুন ৭১২ খ্রি.) রাওয়ার (আরোর ও দেবলের মধ্যবর্তী প্রান্তর) নামক স্থানে উপমহাদেশের ইতিহাস বদলে দেওয়া নির্ণায়ক মহাযুদ্ধ শুরু হয়। রাজা দাহিরের সাথে ছিল প্রায় ৫০ হাজার পদাতিক-অশ্বারোহী ও লোহার বর্মপরা ভয়ংকর রণহস্তীর দল, আর মুহাম্মদ ইবনে কাসিমের সাথে প্রায় ২০ হাজার সিরীয় ও মিত্র বাহিনী।',
              'টানা চার দিন ধরে তীব্র লড়াই চলে; প্রথমদিকে বিশাল রণহস্তীর গর্জন আর পদভারে মুসলিম ঘোড়াগুলো ভীত হয়ে পেছনে সরে আসছিল। তখন মুহাম্মদ ইবনে কাসিম তাঁর তীরন্দাজ ও ‘নাফতা’ (আগুন-নিক্ষেপকারী) দলকে নির্দেশ দেন হাতিগুলোর চোখ এবং হাওদা লক্ষ্য করে দাহ্য আলকাতরা-মাখানো আগুনের তীর নিক্ষেপ করতে।',
              'চতুর্থ দিনে এক দক্ষ মুসলিম তীরন্দাজের নিক্ষিপ্ত জ্বলন্ত নাফতা-তীর সরাসরি সাদা রণহস্তীর পিঠে রাজা দাহিরের সোনালি হাওদায় গিয়ে আঘাত করে এবং দাউদাউ করে আগুন ধরে যায়। প্রচণ্ড তাপ ও আগুনের আতঙ্কে পাগলপ্রায় বিশাল সাদা হাতিটি মাহুতের সমস্ত নিয়ন্ত্রণ ছিন্ন করে দিগ্বিদিক ছুটে গিয়ে পার্শ্ববর্তী নদীর জলে ঝাঁপ দিয়ে বসে!',
            ],
            pointsEn: [
              'In Ramadan 93 AH (June 712 CE), the decisive battle joined on the plains of Raor. Raja Dahir fielded roughly 50,000 troops spear-headed by armored war elephants against Muhammad ibn Qasim’s ~20,000-strong force.',
              'For four grueling days, ferocious charges rattled both lines as towering elephants spooked Arab horses. To counter the beasts, Muhammad ibn Qasim ordered specialized archers to launch burning naphtha (incendiary) arrows at the elephants and their wooden howdahs.',
              'On the fourth day, a blazing bolt struck the canopy of Dahir’s prized white war elephant. Maddened by fire and smoke, the terrified giant broke from its mahout and bolted straight into the nearby waters of the river, carrying Dahir amidst plunging waves.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ৪৩৯; চাচনামা',
            sourceEn: 'Futuh al-Buldan, p. 439; Chachnama',
          },
          {
            titleBn: 'রাজা দাহিরের মৃত্যু ও ব্রাহ্মণাবাদ-মুলতান বিজয়',
            titleEn: 'Death of Dahir & Liberation of Brahmanabad and Multan',
            subtitleBn: 'দাহিরের পতনে প্রতিরোধ ভেঙে পড়া এবং রাজধানী আরোর, ব্রাহ্মণাবাদ ও স্বর্ণনগরী মুলতান জয়',
            subtitleEn: 'After Dahir Falls by the Riverbank, Brahmanabad, Royal Aror, and Rich Multan Open to Muslim Rule',
            pointsBn: [
              'আগুন-লাগা হাতি নদীর কাদায় নেমে পড়লে রাজা দাহির দ্রুত ঘোড়ায় চড়ে তীরে উঠে তলোয়ার হাতে পাল্টা লড়াই করার চেষ্টা করে; কিন্তু মুসলিম মুজাহিদদের একটি অগ্রগামী দল তাকে ঘিরে ফেলে এবং তীর ও তরবারির আঘাতে ১০ রমজান ৯৩ হিজরি (৭১২ খ্রি.) রাজা দাহির রণাঙ্গনে নিহত হয়। রাজার পতনের সাথে সাথেই তার সুবিশাল বাহিনীর সমস্ত প্রতিরোধ ভেঙে পড়ে।',
              'রাওয়ার দুর্গের অবশিষ্ট সৈন্যদের পরাজিত করার পর মুহাম্মদ ইবনে কাসিম সুশৃঙ্খলভাবে সমগ্র সিন্ধু ও নিম্ন পাঞ্জাবের দিকে অগ্রসর হন। দাহিরের পুত্র জয়সিংহ পালিয়ে গেলেও ঐতিহাসিক নগরী ব্রাহ্মণাবাদ এবং সিন্ধুর রাজকীয় রাজধানী আরোর (আলোর) দীর্ঘ অবরোধের পর সম্মানজনক চুক্তির মাধ্যমে মুসলিমদের হস্তগত হয়।',
              'অতঃপর ৯৪ হিজরিতে (৭১৩ খ্রি.) মুহাম্মদ ইবনে কাসিম পাঞ্জাবের সমৃদ্ধ নগরী মুলতান জয় করেন; সেখানকার প্রাচীন ভাণ্ডার থেকে এত বিপুল পরিমাণ স্বর্ণ উদ্ধার হয়েছিল যে পরবর্তীকালের আরব ঐতিহাসিকগণ মুলতানকে ‘ফারজ বাইতুজ-যাহাব’ (স্বর্ণমন্দিরের প্রদেশ) বলে অভিহিত করতেন এবং এই সম্পদ দিয়েই ইরাক-সিন্ধুর সমস্ত সামরিক ব্যয় শোধ হয়ে যায়।',
            ],
            pointsEn: [
              'Though Dahir climbed out of the river and remounted to rally his bodyguard, surging Arab horsemen closed in; struck down near the bank on 10 Ramadan 93 AH, the king perished and his immense army dissolved.',
              'Taking Raor fortress, Muhammad ibn Qasim marched steadily northward. Though Dahir’s son Jaysingh attempted resistance, historic Brahmanabad and the ancient Sindh capital Aror (Alor) soon capitulated on generous terms.',
              'In 94 AH (713 CE), the campaign reached Punjab’s wealthy city of Multan; the immense gold treasure discovered in its vaults famously earned Multan the Arabic epithet “House of Gold” (Bayt al-Dhahab) and more than repaid the entire imperial treasury outlay.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ৪৩৯–৪৪০; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Futuh al-Buldan, pp. 439–440; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'ন্যায়পরায়ণ শাসন, ধর্মীয় সহাবস্থান ও বাবুল ইসলাম সিন্ধু',
        titleEn: 'Just Governance & Sindh as "Bab al-Islam"',
        events: [
          {
            titleBn: 'হিন্দু ও বৌদ্ধদের পূর্ণ ধর্মীয় স্বাধীনতা ও “আহলে জিম্মা” মর্যাদা',
            titleEn: 'Religious Freedom & Civil Rights for Hindus and Buddhists',
            subtitleBn: '“মন্দিরগুলো আমাদের কাছে গির্জা ও সিনাগগের মতোই সুরক্ষিত”—বৈপ্লবিক ও মানবিক শাসননীতি',
            subtitleEn: 'The Historic Charter of Brahmanabad: Temples Protected Equally Alongside Churches and Synagogues',
            pointsBn: [
              'সিন্ধু জয়ের পর মাত্র আঠারো বছর বয়সী মুহাম্মদ ইবনে কাসিম কেবল একজন অসাধারণ সমরনায়ক হিসেবেই নয়, বরং ইতিহাসের অন্যতম প্রাজ্ঞ ও মানবিক রাষ্ট্রনায়ক হিসেবে নিজেকে প্রতিষ্ঠিত করেন। ব্রাহ্মণাবাদ ও আরোর জয়ের পর তিনি ইসলামী ফিকাহর ইতিহাসে এক যুগান্তকারী সাংবিধানিক ঘোষণা দেন যা ‘ব্রাহ্মণাবাদ সনদ’ নামে অমর হয়ে আছে।',
              'তিনি স্থানীয় জনগণের সামনে প্রকাশ্যে ঘোষণা করেন: “তোমাদের মন্দির ও উপাসনালয়গুলো আমাদের কাছে খ্রিস্টানদের গির্জা, ইহুদিদের সিনাগগ এবং পারসিক অগ্নি-উপাসকদের উপাসনালয়ের মতোই ‘আহলে জিম্মা’ হিসেবে সম্পূর্ণ সুরক্ষিত থাকবে। কাউকে জোরপূর্বক ধর্মান্তরিত করা হবে না।”',
              'শুধু ধর্মীয় স্বাধীনতাই নয়, তিনি সিন্ধুর রাজস্ব ও প্রশাসনে অভিজ্ঞ হিন্দু ব্রাহ্মণ, পণ্ডিত ও স্থানীয় প্রধানদের পুরোনো পদে বহাল রাখেন, বৈষম্যমূলক কর বাতিল করে ন্যায়সংগত ভূমিকর প্রবর্তন করেন এবং দরিদ্র, বৃদ্ধ ও বিধবাদের জন্য রাষ্ট্রীয় ভাতার ব্যবস্থা চালু করেন।',
            ],
            pointsEn: [
              'Barely eighteen years old after securing Sindh, Muhammad ibn Qasim proved as luminous a statesman as a general. In a landmark legal precedent known to history as the Brahmanabad Charter, he extended full protected-subject (Ahl al-Dhimmah) status to Hindus and Buddhists.',
              'He publicly proclaimed: “Your temples shall remain inviolate to us like the churches of the Christians, the synagogues of the Jews, and the fire-temples of the Magians; none shall coerce your faith or disrupt your worship.”',
              'Retaining experienced local Brahmins and village headmen in civil and revenue posts, he abolished punitive taxes, instituted fair agrarian assessment, and protected artisans and farmers—transforming conquest into trusted civic governance.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী, পৃ. ৪৪০; চাচনামা',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri, p. 440; Chachnama',
          },
          {
            titleBn: 'সিন্ধুবাসীর অশ্রুসিক্ত বিদায় ও উপমহাদেশে ইসলামের সূচনা',
            titleEn: 'Tearful Farewell & Birth of Islam in South Asia',
            subtitleBn: 'মর্মান্তিক প্রত্যাহারে অ-মুসলিম প্রজাদের ক্রন্দন এবং উপমহাদেশে ‘বাবুল ইসলাম’ সিন্ধুর ভিত্তি',
            subtitleEn: 'When Recalled Under Caliph Sulayman, Non-Muslim Citizens Weep for Their Beloved Young Governor',
            pointsBn: [
              'দামেস্কে খলিফা ওয়ালীদ ইবনে আবদুল মালিকের ইন্তেকালের পর ৯৬ হিজরিতে (৭১৫ খ্রি.) নতুন খলিফা সুলাইমান ইবনে আবদুল মালিকের শাসনামলে রাজনৈতিক পালাবদল ও প্রতিহিংসার কারণে নিরপরাধ তরুণ বীর মুহাম্মদ ইবনে কাসিমকে বন্দী করে ইরাকে ফিরিয়ে নেওয়া হয়, যেখানে কারাগারে নির্যাতনে মাত্র ২১ বছর বয়সে তাঁর মর্মান্তিক মৃত্যু ঘটে।',
              'মুহাম্মদ ইবনে কাসিমের বিদায়ের দিন ইতিহাসের এক বিরল ও হৃদয়স্পর্শী দৃশ্যের অবতারণা হয়েছিল। প্রখ্যাত ঐতিহাসিক বালাযুরী লিখেছেন: যে সিন্ধু তিনি জয় করেছিলেন, সেই সিন্ধুর হিন্দু, বৌদ্ধ ও স্থানীয় অ-মুসলিম প্রজারা রাস্তায় নেমে অঝোর ধারায় কেঁদেছিল; এমনকি কিরাজ অঞ্চলের মানুষ তাঁর ন্যায়বিচারের স্মৃতিতে তাঁর মূর্তি এঁকে আজীবন শ্রদ্ধা নিবেদন করেছিল!',
              'তলোয়ার দিয়ে তিনি দেবল ও আরোর জয় করেছিলেন, কিন্তু তাঁর অসীম চরিত্রমাধুর্য ও ইনসাফ দিয়ে তিনি জয় করেছিলেন কোটি মানুষের হৃদয়। তাঁর হাতেই সিন্ধু উপমহাদেশের ‘বাবুল ইসলাম’ (ইসলামের প্রবেশদ্বার) হিসেবে পরিচিতি পায়—যা থেকে আজকের বিশাল দক্ষিণ এশিয়ার মুসলিম সভ্যতা, সংস্কৃতি ও মসজিদের মিনারগুলোর গোড়াপত্তন হয়েছিল।',
            ],
            pointsEn: [
              'Following Caliph al-Walid’s death and political upheaval in 96 AH (715 CE), incoming Caliph Sulayman purged officials tied to al-Hajjaj; blameless Muhammad ibn Qasim was arrested, recalled in chains to Iraq, and tragically died in prison around age twenty-one.',
              'The day of his departure left one of history’s most moving tributes. As al-Baladhuri records, Hindu and Buddhist citizens of Sindh wept openly in the streets for their departed governor, and the people of al-Kiraj famously painted his likeness in mourning gratitude for his justice.',
              'If he entered Sindh with the sword, he conquered South Asia’s heart with mercy and equity. Through his legacy, Sindh became forever celebrated as “Bab al-Islam”—the Gateway of Islam—planting the enduring roots of Muslim civilization across the Subcontinent.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ৪৪১; আল-কামিল ফিত-তারীখ, খণ্ড ৪',
            sourceEn: 'Futuh al-Buldan, p. 441; Al-Kamil fit-Tarikh, Vol. 4',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 22. BATTLE OF GUADALETE / WADI BARBAT (রমজান ৯২ হিজরি / জুলাই ৭১১ খ্রি.)
  // =========================================================================
  guadalete: buildWarBundle({
    warId: 'guadalete',
    datePlaceBn: '২৮ রমজান ৯২ হিজরি (১৯ জুলাই ৭১১ খ্রি.) · ওয়াদি বারবাত (গুয়াদালেতে নদী), স্পেন',
    datePlaceEn: '28 Ramadan 92 AH (19 July 711 CE) · Wadi Barbat (Guadalete River), Spain',
    battleShortBn: 'ওয়াদি বারবাতের যুদ্ধ (গুয়াদালেতে)',
    battleShortEn: 'Battle of Guadalete (Wadi Barbat)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'আন্দালুসের অত্যাচারী ভিসিগথ শাসন ও তারিক বিন যিয়াদের যাত্রা',
        titleEn: 'Visigothic Oppression & Tariq ibn Ziyad’s Crossing',
        events: [
          {
            titleBn: 'মুসা ইবনে নুসাইরের পরিকল্পনা ও তারিফ ইবনে মালিকের প্রাথমিক জরিপ',
            titleEn: 'Musa ibn Nusayr’s Plan & Tarif’s Reconnaissance',
            subtitleBn: 'ভিসিগথ স্বৈরশাসনের আর্তনাদ, কাউন্ট জুলিয়ানের আহ্বান এবং ৯১ হিজরিতে দক্ষিণ স্পেনে সফল গোয়েন্দা অভিযান',
            subtitleEn: 'Groaning Under Visigothic Tyranny, Iberia Awaits Liberation as Tarif Probes the Coast in 91 AH',
            pointsBn: [
              'উমাইয়া যুগে উত্তর আফ্রিকার (ইফ্রিকিয়া) গভর্নর মুসা ইবনে নুসাইর আটলান্টিক তীর পর্যন্ত ইসলামের দাওয়াত ও শাসন সুসংহত করার পর জিব্রাল্টার প্রণালির ওপারে অবস্থিত ইউরোপের আইবেরীয় উপদ্বীপের (স্পেন ও পর্তুগাল) পরিস্থিতি গভীরভাবে পর্যবেক্ষণ করছিলেন। সে সময় ভিসিগথ রাজা রডারিকের স্বৈরশাসন ও অভিজাত শ্রেণির সীমাহীন অত্যাচারে স্পেনের সাধারণ কৃষক, দাস ও নির্যাতিত ইহুদি সম্প্রদায় চরম ত্রাহি-ত্রাহি করছিল।',
              'এদিকে প্রাক্তন রাজা উইটিজার আত্মীয় ও প্রণালির ওপারের সেউটা (সাবতা) বন্দরের খ্রিস্টান গভর্নর কাউন্ট জুলিয়ান ব্যক্তিগত ও রাজনৈতিক নিপীড়নের প্রতিশোধ নিতে এবং দেশবাসীকে রডারিকের জুলুম থেকে বাঁচাতে মুসা ইবনে নুসাইরের শরণাপন্ন হয়ে নৌযান দিয়ে পারাপারে সহায়তার প্রস্তাব দেয়।',
              'দামেশকের উমাইয়া খলিফা ওয়ালীদ ইবনে আবদুল মালিকের লিখিত অনুমতি নিয়ে—খলিফা শর্ত দিয়েছিলেন যেন বড় বাহিনী পাঠানোর আগে ছোট দল দিয়ে পরিস্থিতি যাচাই করা হয়—৯১ হিজরির রমজানে (৭১০ খ্রি.) মুসা ইবনে নুসাইর দক্ষ অফিসার তারিফ ইবনে মালিকের নেতৃত্বে ৪০০ পদাতিক ও ১০০ অশ্বারোহী পাঠান। সেই জরিপ সফল হওয়ায় তাৎক্ষণিকভাবেই চূড়ান্ত বিজয়াভিযানের পথ উন্মুক্ত হয় (দক্ষিণ স্পেনের ‘তারিফা’ বন্দর আজও তাঁর নাম বহন করছে)।',
            ],
            pointsEn: [
              'Having secured North Africa to the Atlantic shore, Umayyad governor Musa ibn Nusayr watched the troubled Iberian Peninsula across the narrow strait. Under usurper Visigothic King Roderic, peasants, serfs, and harshly persecuted Jewish communities groaned under crippling oppression.',
              'Meanwhile Count Julian, Christian governor of Ceuta (Sabtah) facing Roderic’s hostility and backing deposed King Wittiza’s faction, approached Musa offering ships and intelligence to cross into southern Spain.',
              'Seeking approval from Caliph al-Walid ibn Abd al-Malik—who wisely instructed Musa to test the coast with light scouts before risking a full host—Musa dispatched Tarif ibn Malik in Ramadan 91 AH (710 CE) with 400 foot and 100 horse. Tarif’s flawless reconnaissance across the strait at modern Tarifa proved Iberia ripe for deliverance.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৪; নাফহুত তীব — মাক্কারী',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 4; Nafh al-Tib — Al-Maqqari',
          },
          {
            titleBn: 'জাবালুত-তারিক (জিব্রাল্টার)-এ অবতরণ ও ৭ হাজার সৈন্যের শিবির',
            titleEn: 'Landing at Jabal Tariq (Gibraltar) with 7,000 Warriors',
            subtitleBn: 'ইউরোপের মাটিতে প্রথম ঘাঁটি ও বিশ্বখ্যাত ‘জিব্রাল্টার’ নামকরণ এবং অতিরিক্ত ৫ হাজার সৈন্যের যোগদান',
            subtitleEn: 'Tariq Lands Beneath the Mighty Rock Forever Bearing His Name and Welcomes 5,000 Reinforcements',
            pointsBn: [
              'সফল জরিপের পর মুসা ইবনে নুসাইর তাঞ্জিয়ার শাসক, ইসলামের প্রতি গভীর নিষ্ঠাবান ও অদম্য সাহসী বার্বার সেনাপতি তারিক ইবনে যিয়াদকে ইউরোপ অভিযানের নেতৃত্ব প্রদান করেন। রজব ৯২ হিজরিতে (এপ্রিল ৭১১ খ্রি.) তারিক ৭ হাজার বাছাই করা মুজাহিদ—যাদের অধিকাংশই ছিল নওমুসলিম বার্বার ও আরব অভিজ্ঞ যোদ্ধা—নিয়ে জিব্রাল্টার প্রণালি পাড়ি দেন।',
              'সমুদ্র পেরিয়ে তিনি দক্ষিণ স্পেনের এক বিশাল সুউচ্চ পাথুরে পর্বতের পাদদেশে অবতরণ করে প্রথম সামরিক ঘাঁটি স্থাপন করেন। ইতিহাসের পাতায় এই অদম্য সেনাপতির নাম অমর করে রাখতে সেই পাহাড়ের নাম হয়ে যায় ‘জাবালুত-তারিক’ (তারিকের পর্বত)—যার অপভ্রংশই আজকের বিশ্বপরিচিত ‘জিব্রাল্টার’।',
              'অচিরেই তারিক আলজেসিরাস ও কার্তেয়া দখল করে নেন এবং রাজা রডারিকের বিশাল সমরাভিযানের খবর পেয়ে মুসা ইবনে নুসাইরের কাছে জরুরি বার্তা পাঠালে তাৎক্ষণিকভাবে তারিফ ইবনে মালিকের অধীনে আরও ৫ হাজার অভিজ্ঞ সৈন্য এসে যোগ দেয়; ফলে মুসলিম বাহিনীর মোট শক্তি দাঁড়ায় ১২ হাজারে।',
            ],
            pointsEn: [
              'Musa entrusted the historic crossing to Tariq ibn Ziyad, his upright and fearless governor of Tangier. In Rajab 92 AH (April 711 CE), Tariq ferried 7,000 devoted fighters—mostly freshly committed Berber horsemen alongside Arab veterans—across the strait in swift waves.',
              'They landed beneath a towering limestone headland on Europe’s southern tip and fortified it as their base; forever linked with his memory, that mountain took the name Jabal Tariq—the Rock of Gibraltar.',
              'Quickly securing Algeciras and learning that Roderic was rushing south with a royal host, Tariq sent word to Africa; Musa promptly dispatched 5,000 more troops under Tarif, raising Tariq’s total army to 12,000.',
            ],
            sourceBn: 'নাফহুত তীব, খণ্ড ১; আল-বয়ানুল মুগরিব — ইবনে ইযারী',
            sourceEn: 'Nafh al-Tib, Vol. 1; Al-Bayan al-Mughrib — Ibn Idhari',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'রাজা রডারিকের ১ লক্ষ সৈন্য ও তারিকের কালজয়ী ভাষণ',
        titleEn: 'King Roderic’s Vast Army & Tariq’s Immortal Address',
        events: [
          {
            titleBn: 'হাতির দাঁতের রথে রডারিকের আগমন ও বিশাল শক্তির বৈষম্য',
            titleEn: 'Roderic Arrives in an Ivory Chariot with Vast Forces',
            subtitleBn: 'স্বর্ণমুকুট ও দুই সাদা খচ্চরচালিত রথে ১ লক্ষ সৈন্যের সমারোহ—বনাম ১২ হাজার মুজাহিদ',
            subtitleEn: 'Beneath Jeweled Regalia on an Ivory Wagon, Roderic Marshals Up to 100,000 Against 12,000',
            pointsBn: [
              'স্পেনের উত্তরাঞ্চলে পাম্পলোনা এলাকায় বাস্ক বিদ্রোহ দমনে ব্যস্ত থাকা অবস্থায় রাজা রডারিক দক্ষিণে মুসলিম অবতরণের খবর পেয়ে স্তম্ভিত হয়ে যায়। দ্রুত অভিযান গুটিয়ে সে রাজধানী তোলেদো হয়ে সমগ্র ভিসিগথ সাম্রাজ্যের সমস্ত সামন্ত রাজপুত্র, বিশপ ও নাইটদের একত্র করে প্রায় ৭০ হাজার থেকে ১ লক্ষ সৈন্যের এক বিশাল মহাবাহিনী নিয়ে দক্ষিণে ছুটে আসে।',
              'রডারিকের এই বিশাল বাহিনী কেবল সংখ্যায় ৮ গুণেরও বেশি ছিল না, বরং তারা ছিল ভারী বর্ম ও উন্নত অস্ত্রশস্ত্রে সজ্জিত; আর খোদ রডারিক দাম্ভিকতার প্রতীক হিসেবে মণিমুক্তাখচিত সোনার মুকুট ও রত্নালংকার পরে দুটি ধবধবে সাদা খচ্চরে টানা হাতির দাঁতের সুসজ্জিত রথে চড়ে শামিয়ানার নিচে বসে রণাঙ্গনে উপস্থিত হয়।',
              '২৮ রমজান ৯২ হিজরির (১৯ জুলাই ৭১১ খ্রি.) প্রাক্কালে সিদোনিয়া প্রদেশের অন্তর্গত ওয়াদি লাক্কাহ বা ওয়াদি বারবাত (গুয়াদালেতে নদী)-এর তীরে বিশাল স্রোতের মতো ভিসিগথ সেনা ও ঈমানদীপ্ত ১২ হাজার মুসলিম মুজাহিদ পরস্পরের মুখোমুখি দাঁড়িয়ে যায়।',
            ],
            pointsEn: [
              'Campaigning in northern Spain near Pamplona, King Roderic was stunned by news of the southern landing. He raced back through Toledo, summoning dukes, bishops, and armored noblemen from every corner of the Visigothic kingdom until his royal host swelled to chronicles’ accounts of 70,000 to 100,000 men.',
              'Superior not just eightfold in numbers but gleaming in heavy mail and iron helmets, the king entered the field seated beneath a jeweled canopy in an ivory chariot drawn by two white mules, wearing his golden crown and royal robes.',
              'Beside the winding waters of Wadi Barbat (Guadalete) near Medina-Sidonia on the eve of 28 Ramadan 92 AH (19 July 711 CE), Iberia’s vast imperial host arrayed before Tariq’s 12,000 lightly armed riders.',
            ],
            sourceBn: 'নাফহুত তীব, খণ্ড ১, পৃ. ২৩৯; আখবার মাজমুআহ',
            sourceEn: 'Nafh al-Tib, Vol. 1, p. 239; Akhbar Majmu’ah',
          },
          {
            titleBn: '“পেছনে সাগর, সামনে শত্রু”—তারিক বিন যিয়াদের অগ্নিঝরা ভাষণ',
            titleEn: '"The Sea Is Behind You, the Enemy Before You"',
            subtitleBn: 'নিরুপায় অবস্থায় কেবল আল্লাহর ওপর ভরসা ও অবিচল ধৈর্যের কালজয়ী বাণী',
            subtitleEn: 'Tariq Ignites Hearts with Immortal Resolve: Steadfastness Under God Is the Sole Path Forward',
            pointsBn: [
              'চোখের সামনে দিগন্তবিস্তৃত ভিসিগথ সৈন্যের সমুদ্র দেখে কোনো দুর্বল হৃদয়ের মানুষ হয়তো হতবুদ্ধি হয়ে যেত, কিন্তু তারিক বিন যিয়াদ আল্লাহর প্রশংসা ও দরূদ পাঠের পর এক উচ্চ টিলায় দাঁড়িয়ে ইতিহাসখ্যাত সেই বজ্রকণ্ঠ ভাষণ প্রদান করেন, যা শতাব্দীর পর শতাব্দী মানবজাতির রক্তে শিহরণ জাগিয়েছে।',
              'তিনি গর্জে উঠে বলেন: “হে মানুষ! আজ কোথায় পালাবে? তোমাদের পেছনে উত্তাল সাগর, আর সামনে বিশাল শত্রু বাহিনী! আল্লাহর শপথ—আজ ধৈর্য ও সততা ছাড়া তোমাদের বাঁচানোর আর কিছু নেই। জেনে রাখো, এই উপত্যকায় তোমরা কসাইয়ের টেবিলে আটকে পড়া এতিমদের মতো; শত্রুর সামনে তোমাদের ঢাল শুধু নিজেদের তরবারি!” অতঃপর তিনি নিজে সবার সামনে লড়াইয়ের শপথ নিয়ে জান্নাতের পুরস্কার স্মরণ করিয়ে দেন।',
              '(প্রসঙ্গত, তারিক বিন যিয়াদ নিজের সমস্ত নৌকা পুড়িয়ে দিয়েছিলেন বলে যে লোককাহিনী পরবর্তীকালের কিছু বইয়ে প্রচলিত আছে, প্রাচীন ও নির্ভরযোগ্য ঐতিহাসিক সূত্রগুলোতে তার প্রামাণ্য ভিত্তি পাওয়া যায় না; বরং তাঁর এই অগ্নিঝরা ভাষণ ও অদম্য ঈমানি সংকল্পই ১২ হাজার সৈন্যকে অজেয় শক্তিতে রূপান্তরিত করেছিল।)',
            ],
            pointsEn: [
              'Beholding a horizon choked with Visigothic banners, Tariq climbed an eminence, praised Allah, and delivered one of history’s most stirring battlefield addresses—words that still echo across centuries.',
              '“O people!” he cried out. “Whither can you flee? Behind you rolls the sea, and before you waits the enemy! By Allah, nothing remains for you now save steadfast endurance and sincere devotion. You stand in this land more exposed than orphans at a miser’s feast; only the swords in your hands will open tomorrow!”',
              '(While later tales claim Tariq burned his own fleet upon landing, earliest authoritative Arabic chronicles do not substantiate ship-burning; rather, it was this electrifying sermon and unwavering reliance on Allah that forged 12,000 outnumbered men into an unbreakable blade.)',
            ],
            sourceBn: 'নাফহুত তীব, খণ্ড ১, পৃ. ২৪০; ওয়াফায়াতুল আ’য়ান — ইবনে খাল্লিকান',
            sourceEn: 'Nafh al-Tib, Vol. 1, p. 240; Wafayat al-A’yan — Ibn Khallikan',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'আট দিনব্যাপী রক্তক্ষয়ী সংঘর্ষ ও মুসলিমদের অটল প্রতিরোধ',
        titleEn: 'Eight-Day Struggle & Unyielding Muslim Stand',
        events: [
          {
            titleBn: 'রমজানের শেষ দশকে টানা আট দিনের প্রচণ্ড লড়াই',
            titleEn: 'Eight Consecutive Days of Combat in Late Ramadan',
            subtitleBn: '২৮ রমজান থেকে ৫ শাওয়াল—সাঁজোয়া ভিসিগথ বাহিনীর বিরুদ্ধে মুসলিম মুজাহিদদের অসম সাহসিকতা',
            subtitleEn: 'From Late Ramadan Into Shawwal, Outnumbered Riders Withstand Heavy Visigothic Charges',
            pointsBn: [
              '২৮ রমজান ৯২ হিজরি রবিবার (১৯ জুলাই ৭১১ খ্রি.) ভোরবেলা ওয়াদি বারবাতের তীরে শুরু হয় ইউরোপের ইতিহাসের দিক-নির্দেশকারী মহাযুদ্ধ। পবিত্র রমজানের শেষ দশকের রোজা ও ইবাদতের চেতনা বুকে নিয়ে শুরু হয়ে টানা আট দিন অর্থাৎ ৫ শাওয়াল পর্যন্ত অবিরাম তলোয়ারের ঝনঝনানি চলতে থাকে।',
              'সংখ্যায় বহুগুণ বড় ভিসিগথ অশ্বারোহী ও ভারী লৌহবর্মধারী পদাতিকরা প্রথম কয়েক দিন পাহাড়ি ঢেউয়ের মতো মুসলিম ব্যূহের ওপর আছড়ে পড়ে; তীব্র আক্রমণে মুসলিম বাহিনীর অনেক যোদ্ধা শহীদ ও গুরুতর আহত হন এবং একসময় পুরো সারি চরম পরীক্ষার মুখোমুখি হয়।',
              'কিন্তু তারিক বিন যিয়াদের অসাধারণ রণনেতৃত্ব এবং বার্বার-আরব মুজাহিদদের দুর্ভেদ্য শৃঙ্খলার কারণে মুসলিম ব্যূহ এক ইঞ্চিও ভেঙে পড়েনি। দিনের বেলায় লড়াই আর রাতে আহতদের সেবা ও মহান আল্লাহর দরবারে কাতর দোয়া—এই অভূতপূর্ব ত্যাগের ফলে বিশাল রডারিক বাহিনী আট দিনেও মুসলিমদের দমাতে পারল না।',
            ],
            pointsEn: [
              'On Sunday 28 Ramadan 92 AH (19 July 711 CE), battle erupted in full fury beside the Wadi Barbat and raged unbroken for eight consecutive days into early Shawwal (26 July).',
              'Time after time, heavily mailed Visigothic knights and dense infantry waves crashed into the Muslim center. The outnumbered defenders endured heavy losses and grueling physical strain beneath the July heat.',
              'Yet Tariq’s calm command and fierce Berber-Arab cohesion held every seam intact. By day they met steel with steel; by night they tended the wounded and stood in prayer—exhausting Roderic’s bloated host over a week of stalemate.',
            ],
            sourceBn: 'আখবার মাজমুআহ; আল-বয়ানুল মুগরিব — ইবনে ইযারী',
            sourceEn: 'Akhbar Majmu’ah; Al-Bayan al-Mughrib — Ibn Idhari',
          },
          {
            titleBn: 'রডারিকের দুই পার্শ্বে অসন্তোষ ও ভিসিগথ ঐক্যে ফাটল',
            titleEn: 'Fracture Within the Visigothic Flanks',
            subtitleBn: 'সাবেক রাজা উইটিজার পুত্রদের পক্ষত্যাগ ও অন্যায়ের ভিত্তির ওপর গড়া সাম্রাজ্যের অন্তঃসারশূন্যতা',
            subtitleEn: 'Oppressed Allies and Sons of Deposed King Wittiza Withdraw, Exposing Roderic’s Center',
            pointsBn: [
              'আট দিনের দীর্ঘ যুদ্ধে যখন ভিসিগথ সৈন্যরা ক্লান্ত ও হতাশ হয়ে পড়ছিল, ঠিক তখনই রডারিকের স্বৈরশাসনের ভেতরের পচন প্রকাশ্যে বেরিয়ে আসে। রডারিক পূর্ববর্তী বৈধ রাজা উইটিজাকে সিংহাসনচ্যুত করে ক্ষমতা দখল করেছিল; আর অদ্ভুতভাবে এই মহাযুদ্ধে তার বাহিনীর ডান ও বাম পার্শ্বের নেতৃত্বেই ছিল উইটিজার দুই পুত্র ও বিশপ অপ্পাস।',
              'আগে থেকেই রডারিকের জুলুমে ক্ষুব্ধ ও মুসলিমদের ন্যায়পরায়ণতার খবর শোনা এই দুই পার্শ্ব-বাহিনীর সেনাপতি গোপনে সিদ্ধান্ত নেয় যে তারা স্বৈরাচারী রডারিকের জন্য প্রাণ দেবে না—তারা ভেবেছিল মুসলিমরা কেবল গনিমত নিয়ে চলে যাবে আর সিংহাসন ফিরে পাবে তারাই।',
              'ফলে চূড়ান্ত সংঘর্ষের আগের মুহূর্তেই ভিসিগথ বাহিনীর দুই শক্তিশালী পার্শ্ব-ব্যূহ যুদ্ধক্ষেত্রে নিষ্ক্রিয় হয়ে সরে দাঁড়ায়। এর ফলে রডারিকের মধ্যবর্তী মূল রাজকীয় বাহিনী দু-দিক থেকেই অরক্ষিত হয়ে মুসলিম অশ্বারোহীদের সরাসরি লক্ষ্যবস্তুতে পরিণত হয়।',
            ],
            pointsEn: [
              'As the eighth day dawned on weary Visigothic troops, deep fractures inside Roderic’s tyrannical realm burst open. Having seized the throne from late King Wittiza, Roderic had been forced to entrust his right and left army wings to Wittiza’s own resentful sons and Bishop Oppas.',
              'Hearing of Muslim fairness and bitter toward Roderic’s rule, the wing commanders quietly resolved not to shed blood to preserve a usurper—assuming the Arabs would soon withdraw after spoils and leave them the crown.',
              'At the decisive hour, both Visigothic flanks disengaged and melted back, leaving Roderic’s royal center completely naked and exposed on either side.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৪; নাফহুত তীব',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 4; Nafh al-Tib',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'তারিকের কেন্দ্রভেদী চার্জ ও রাজা রডারিকের পতন',
        titleEn: 'Tariq’s Center Charge & Fall of King Roderic',
        events: [
          {
            titleBn: 'রডারিকের সিংহাসনের দিকে তারিকের সরাসরি ঝাঁপিয়ে পড়া',
            titleEn: 'Tariq Drives Straight for the Royal Chariot',
            subtitleBn: '“আমি সরাসরি তাদের রাজার দিকে আঘাত হানছি”—বজ্রপাতের মতো আক্রমণে স্বর্ণরথ ও রডারিকের অন্তর্ধান',
            subtitleEn: '“I Strike Straight for Their King!”—Tariq Breaches the Guard and Roderic Vanishes Into the River',
            pointsBn: [
              'শত্রু ব্যূহের দুই ডানায় ভাঙন ও মূল কেন্দ্র অরক্ষিত হতে দেখেই দূরদর্শী সেনাপতি তারিক বিন যিয়াদ বুঝতে পারেন, এই মাহেন্দ্রক্ষণ আর হাতছাড়া করা যাবে না। তিনি তাঁর সেরা অশ্বারোহীদের সমবেত করে তরবারি উঁচিয়ে বজ্রকণ্ঠে ঘোষণা দেন: “আমি সরাসরি তাদের তাগুত রাজার দিকে আঘাত হানতে যাচ্ছি; তোমরা আমার সাথে ঝাঁপিয়ে পড়ো এবং যেখানে আমি তলোয়ার চালাই, তোমরাও সেখানেই আঘাত করো!”',
              'অতুলনীয় বিক্রমে মুসলিম মুজাহিদরা ‘আল্লাহু আকবার’ তাকবির ধ্বনি তুলে সরাসরি রডারিকের সাদা খচ্চরবাহিত হাতির দাঁতের রথ ও রাজকীয় দেহরক্ষী ব্যূহ লক্ষ্য করে তীরবেগে ঝাঁপিয়ে পড়ে। স্বল্প সময়ের রক্তক্ষয়ী লড়াইয়ে ভিসিগথ রাজকীয় রক্ষীবাহিনী ছত্রভঙ্গ হয়ে যায় এবং তারিকের তরবারির আঘাতে শামিয়ানা ভেঙে পড়ে।',
              'তীব্র কোলাহল ও ছোটাছুটির মধ্যে রাজা রডারিক নিহত অথবা ঘোড়ায় চড়ে পালাতে গিয়ে ওয়াদি বারবাত নদীর চোরাবালি ও গভীর কাদায় তলিয়ে চিরতরে নিখোঁজ হয়ে যায়; পরে নদীর তীর থেকে কেবল তার দামি সাদা ঘোড়া আর রত্নখচিত একটি স্বর্ণের জুতা উদ্ধার করা হয়েছিল।',
            ],
            pointsEn: [
              'Spotting the crumbling flanks immediately, Tariq rallied his finest cavalry, raised his blade, and thundered: “Behold, I charge straight at their king—protect my back and strike wherever I strike!”',
              'Roaring “Allahu Akbar,” the Muslim vanguard punched like an iron wedge directly through the royal shield-wall surrounding Roderic’s ivory chariot. In ferocious close combat, the royal canopy collapsed and the elite guard dissolved.',
              'King Roderic perished in the melee or fled headlong into the swirling mud of the Guadalete River and drowned—leaving behind on the marshy bank only his white steed and a single pearl-studded golden boot.',
            ],
            sourceBn: 'নাফহুত তীব, খণ্ড ১; আল-কামিল ফিত-তারীখ, খণ্ড ৪',
            sourceEn: 'Nafh al-Tib, Vol. 1; Al-Kamil fit-Tarikh, Vol. 4',
          },
          {
            titleBn: 'ভিসিগথ সাম্রাজ্যের সম্পূর্ণ পতন ও দ্রুত নগরীসমূহ জয়',
            titleEn: 'Collapse of Visigothic Power & Swift Advance',
            subtitleBn: 'অত্যাচারী রাজার পতনে নির্যাতিত প্রজাদের ফটক উন্মুক্ত করা ও তোলেদো-কর্ডোভা বিজয়',
            subtitleEn: 'Oppressed Cities Open Their Gates as Tariq Swiftly Liberates Cordoba, Malaga, Granada, and Toledo',
            pointsBn: [
              'রাজা রডারিকের অন্তর্ধান ও রাজকীয় ব্যূহের ধ্বংসের সাথে সাথেই শতাব্দী প্রাচীন শক্তিশালী ভিসিগথ সাম্রাজ্যের কেন্দ্রীয় মেরুদণ্ড চিরতরে ভেঙে যায়। ছত্রভঙ্গ সৈন্যরা আশপাশের পাহাড়ে ও দুর্গে পালিয়ে যায়, আর আর কোনো একক সেনাপতি মুসলিমদের পথ রোধ করে দাঁড়াতে পারেনি।',
              'ওয়াদি বারবাতের প্রান্তরে বিজয়ের পর খলিফা ও মুসা ইবনে নুসাইরের পরবর্তী নির্দেশের আগে স্বর্ণসুযোগ কাজে লাগিয়ে তারিক বিন যিয়াদ নিজের বাহিনীকে কয়েকটি দ্রুতগামী দলে ভাগ করে স্পেনের অভ্যন্তরে পাঠান।',
              'মুগীস আর-রূমী (রা.)-এর দল কর্ডোভা, জায়েদ ইবনে কেসাদির দল মালাগা ও ইলবিরা (গ্রানাডা) এবং স্বয়ং তারিক বিন যিয়াদ বিজয়ীর বেশে ভিসিগথ রাজধানী তোলেদো (তুলাইতুলা) জয় করেন। চমকপ্রদ ঘটনা হলো—ভিসিগথ অত্যাচারে অতিষ্ঠ সাধারণ জনগণ ও নির্যাতিত ইহুদি অধিবাসীরা অধিকাংশ শহরে যুদ্ধ ছাড়াই স্বেচ্ছায় শহরের ফটক খুলে মুসলিম মুজাহিদদের স্বাগত জানিয়েছিল।',
            ],
            pointsEn: [
              'With Roderic gone, the centuries-old Visigothic state disintegrated overnight. Disordered remnants scattered into mountain strongholds, leaving no central army to contest southern or central Spain.',
              'Seizing the momentum immediately after victory, Tariq split his army into fast columns to secure the kingdom’s vital hubs before resistance could regroup.',
              'Mughith al-Rumi captured Cordoba, other detachments secured Malaga and Granada, and Tariq himself rode triumphantly into the Visigothic capital of Toledo. In city after city, downtrodden serfs and persecuted Jewish citizens willingly swung open the gates to welcome Muslim liberators.',
            ],
            sourceBn: 'আখবার মাজমুআহ; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৯',
            sourceEn: 'Akhbar Majmu’ah; Al-Bidayah wan-Nihayah, Vol. 9',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'মুসা ইবনে নুসাইরের আগমন ও ৮০০ বছরের সোনালি আন্দালুস সভ্যতা',
        titleEn: 'Arrival of Musa ibn Nusayr & 800 Years of Al-Andalus',
        events: [
          {
            titleBn: 'মুসা ইবনে নুসাইরের ১৮ হাজার সৈন্যসহ সেভিল-মেরিদা বিজয় ও তোলেদোয় মিলন',
            titleEn: 'Musa Conquers Seville & Merida and Joins Tariq',
            subtitleBn: 'উভয় সেনাপতির সম্মিলনে মাত্র তিন বছরে পিরেনিজ পর্যন্ত সমগ্র আইবেরীয় উপদ্বীপ বিজয়',
            subtitleEn: 'Combining Forces Near Toledo, Musa and Tariq Bring Virtually All Iberia Under Peaceful Rule in Three Years',
            pointsBn: [
              'তারিক বিন যিয়াদের অভাবনীয় সাফল্যের সংবাদ পেয়ে ৯৩ হিজরির রমজানে (জুন ৭১২ খ্রি.) স্বয়ং মহাবীর গভর্নর মুসা ইবনে নুসাইর ১৮ হাজার সুসজ্জিত আরব ও সাহাবি-তাবেয়ী বংশোদ্ভূত সৈন্য নিয়ে স্পেনে অবতরণ করেন। যেসব গুরুত্বপূর্ণ দুর্গ ও নগরী তারিকের পথে বাকি ছিল, মুসা সেগুলোর দিকে অগ্রসর হন।',
              'তিনি দৃঢ়প্রাচীরের মেদিনা-সিদোনিয়া, কারমোনা, প্রাচীন রোমান নগরী সেভিল (ইশবিলিয়া) এবং এক বছরব্যাপী বীরত্বপূর্ণ অবরোধের পর দুর্ভেদ্য মেরিদা জয় করেন। পরবর্তীতে ৯৪ হিজরিতে তোলেদোর কাছে আলাল্লায় মুসা ইবনে নুসাইর ও তারিক বিন যিয়াদের ঐতিহাসিক মিলন ঘটে এবং উভয়ের যৌথ বাহিনী জারাগোসা ও উত্তরের পিরেনিজ পর্বতমালা পর্যন্ত বিজয় সম্পন্ন করে।',
              'ইতিহাসের এক বিস্ময়কর অধ্যায় রচনা করে মাত্র সাড়ে তিন বছরের মধ্যে (৯২–৯৫ হিজরি) সমগ্র আইবেরীয় উপদ্বীপ—বর্তমান স্পেন ও পর্তুগাল—অত্যাচারী ভিসিগথ শাসনের বদলে ইসলামের শান্তিময় ও ন্যায়নিষ্ঠ শাসনের আওতায় চলে আসে এবং অধিকাংশ শহর ওরিহুয়েলার থিওডোমির চুক্তির মতো সম্মানজনক শান্তিচুক্তির মাধ্যমে অন্তর্ভুক্ত হয়।',
            ],
            pointsEn: [
              'Thrilled by Tariq’s sweeping breakthrough, Governor Musa ibn Nusayr personally crossed into Spain in Ramadan 93 AH (June 712 CE) with 18,000 seasoned Arab troops—including prominent Tabi’un scholars—taking a western route to reduce remaining strongholds.',
              'Musa swiftly won Carmona and historic Seville, endured a grueling siege to take mighty Roman Merida, and finally united with Tariq near Toledo in 94 AH before sweeping north to Zaragoza and the Pyrenees frontier.',
              'Within barely three and a half years, nearly the entire Iberian Peninsula (Spain and Portugal) came peacefully under Umayyad rule—largely through generous protection treaties like the famous Pact of Tudmir, guaranteeing property, churches, and civil autonomy.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৪; ফুতূহুল বুলদান',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 4; Futuh al-Buldan',
          },
          {
            titleBn: 'ইউরোপে জ্ঞান-বিজ্ঞান ও ধর্মীয় সহিষ্ণুতার আলোকবর্তিকা আল-আন্দালুস',
            titleEn: 'Al-Andalus — Europe’s Beacon of Knowledge & Coexistence',
            subtitleBn: 'অন্ধকারাচ্ছন্ন ইউরোপের বুকে ৮০০ বছরের সোনালি আল-আন্দালুস, কর্ডোভার গ্রন্থাগার ও ইউরোপীয় রেনেসাঁসের জন্ম',
            subtitleEn: 'Guadalete Unlocks 800 Years of Scholarly Splendor, Interfaith Harmony, and Europe’s Awakening',
            pointsBn: [
              'ওয়াদি বারবাত বা গুয়াদালেতের যুদ্ধ কেবল একটি সামরিক বিজয় ছিল না, এটি ছিল পশ্চিম ইউরোপের বুকে মানবসভ্যতার অন্যতম উজ্জ্বলতম সূর্যোদয়। এই বিজয়ের মধ্য দিয়েই ইউরোপের মাটিতে জন্ম নেয় আল-আন্দালুস—যেখানে মুসলমানরা ৭১১ থেকে ১৪৯২ খ্রিস্টাব্দ পর্যন্ত প্রায় আট শতাব্দী ধরে গড়ে তুলেছিল অদ্বিতীয় সোনালি সভ্যতা।',
              'সেই সময়ে ইউরোপের বাকি অংশ যখন অজ্ঞতা, কুসংস্কার ও ধর্মীয় অসহিষ্ণুতার অন্ধকার যুগে নিমজ্জিত ছিল, তখন মুসলিম স্পেনের কর্ডোভা, তোলেদো, সেভিল ও গ্রানাডা হয়ে উঠেছিল বিশ্বের শ্রেষ্ঠ জ্ঞানকেন্দ্র। রাস্তায় ল্যাম্পপোস্ট, পয়ঃনিষ্কাশন, জনসাধারণের চিকিৎসালয়, ৪ লক্ষ বইয়ের গ্রন্থাগার এবং মুসলিম-খ্রিস্টান-ইহুদির শান্তিপূর্ণ সহাবস্থান (‘লা কনভিভেনসিয়া’) পৃথিবীকে বিস্মিত করেছিল।',
              'ইবনে রুশদ (অ্যাভেরোস), ইবনে জুহর, আল-যাহরাভি (শল্যচিকিৎসার জনক), আব্বাস ইবনে ফিরনাস ও ইবনে আরাবির মতো মনীষীদের রচনা আরব-স্পেনের তোলেদো অনুবাদ কেন্দ্র হয়ে ল্যাটিন ইউরোপে প্রবেশ করে—যা সরাসরি সূচনা করেছিল ইউরোপীয় রেনেসাঁস ও আধুনিক বিজ্ঞানের।',
            ],
            pointsEn: [
              'Guadalete was far more than a triumph of arms; it kindled one of humanity’s brightest cultural renaissances on European soil. From 711 to 1492 CE, nearly 800 years of Islamic Al-Andalus transformed Iberia into Europe’s jewel of learning.',
              'While much of medieval Europe struggled through feudal darkness, Cordoba boasted paved illuminated streets, public hospitals, running water, vast libraries holding hundreds of thousands of volumes, and historic coexistence where Muslims, Jews, and Christians translated and learned together.',
              'Through Andalusian giants like Averroes (Ibn Rushd), al-Zahrawi (father of modern surgery), Ibn Tufayl, and Toledo’s famed translation circles, recovered Greek science and original Islamic scholarship flowed north—igniting Europe’s universities and the Renaissance itself.',
            ],
            sourceBn: 'নাফহুত তীব — মাক্কারী; ইসলামী সভ্যতার ইতিহাস',
            sourceEn: 'Nafh al-Tib — Al-Maqqari; Islamic Civilization Chronicles',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 23. BATTLE OF TOURS / BALAT AL-SHUHADA (রমজান ১১৪ হিজরি / অক্টোবর ৭৩২ খ্রি.)
  // =========================================================================
  tours_poitiers: buildWarBundle({
    warId: 'tours_poitiers',
    datePlaceBn: 'রমজান ১১৪ হিজরি (১০ অক্টোবর ৭৩২ খ্রি.) · ট্যুরস ও পয়েটিয়ার্সের মধ্যবর্তী প্রান্তর, ফ্রান্স',
    datePlaceEn: 'Ramadan 114 AH (10 Oct 732 CE) · Between Tours and Poitiers, France',
    battleShortBn: 'ট্যুরসের যুদ্ধ (বালাত আশ-শুহাদা)',
    battleShortEn: 'Battle of Tours (Balat al-Shuhada)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'আবদুর রহমান আল-গাফিকীর নেতৃত্ব ও দক্ষিণ ফ্রান্স অভিযান',
        titleEn: 'Abd al-Rahman al-Ghafiqi’s Leadership & Aquitaine Campaign',
        events: [
          {
            titleBn: 'ন্যায়পরায়ণ গভর্নর আবদুর রহমান আল-গাফিকীর পিরেনিজ অতিক্রম',
            titleEn: 'Crossing the Pyrenees Under Abd al-Rahman al-Ghafiqi',
            subtitleBn: 'সীমান্ত বিদ্রোহ দমন করে পিরেনিজের ওপারে গ্যারন নদীর যুদ্ধে ডিউক ওডোর পরাজয়',
            subtitleEn: 'After Securing the Pyrenees Frontier, Al-Ghafiqi Sweeps Past Bordeaux on the Garonne River',
            pointsBn: [
              'আল-আন্দালুসের তাবেয়ী যুগের অত্যন্ত সৎ, ন্যায়পরায়ণ ও সৈনিক-প্রিয় গভর্নর ছিলেন আবদুর রহমান ইবনে আবদুল্লাহ আল-গাফিকী (রহ.)। ১১২ হিজরিতে দ্বিতীয়বার গভর্নরের দায়িত্ব গ্রহণের পর তিনি অভ্যন্তরীণ গোত্রীয় বিবাদ শান্ত করেন এবং কাতালোনিয়া সীমান্তে বিদ্রোহী বার্বার নেতা মুনুজার ষড়যন্ত্র নস্যাৎ করেন—যে মুনুজা দক্ষিণ ফ্রান্সের অ্যাকুইটেইনের শাসক ডিউক ওডোর সাথে গোপন আঁতাত গড়েছিল।',
              'উত্তর সীমান্ত সুরক্ষিত করে ১১৪ হিজরির বসন্তে (৭৩২ খ্রি.) আবদুর রহমান আল-গাফিকী (রহ.) সুবিশাল অশ্বারোহী বাহিনী নিয়ে পিরেনিজ পর্বতমালার দুর্গম গিরিপথ অতিক্রম করে দক্ষিণ ফ্রান্সে (গল) প্রবেশ করেন। মুসলিম বাহিনী দ্রুত গতিতে আর্ক, বর্দো ও পেরিগোর অতিক্রম করে অ্যাকুইটেইনের প্রাণকেন্দ্রে পৌঁছে যায়।',
              'গ্যারন ও দরদইন নদীর সঙ্গমস্থলে ডিউক ওডো তার বিশাল সেনাবাহিনী নিয়ে মুসলিম অগ্রযাত্রা রুখতে দাঁড়ালে ভয়াবহ সংঘর্ষ ঘটে; মুসলিম অশ্বারোহীদের প্রবল আঘাতে ওডোর বাহিনী ছিন্নভিন্ন হয়ে যায় এবং বিপুল গনিমতসহ মুসলিমরা পয়েটিয়ার্স ও লোয়ার উপত্যকার দিকে এগিয়ে চলে।',
            ],
            pointsEn: [
              'Renowned across Al-Andalus for piety, justice, and soldierly integrity, Governor Abd al-Rahman ibn Abdullah al-Ghafiqi restored internal harmony and crushed the frontier rebellion of Munuza—who had forged an alliance with Duke Odo of Aquitaine.',
              'With the northern flank secure, al-Ghafiqi crossed the snowy Pyrenees passes in spring 114 AH (732 CE) at the head of a formidable expeditionary cavalry army, marching swiftly into southern Gaul.',
              'Storming Bordeaux and routing Duke Odo’s host along the Garonne River, the Andalusian columns seized immense spoils and pushed northward through Aquitaine toward Poitiers and the Loire valley.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৫; নাফহুত তীব — মাক্কারী',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 5; Nafh al-Tib — Al-Maqqari',
          },
          {
            titleBn: 'ডিউক ওডোর শরণাগতি ও চার্লস মার্টেলের ফ্রাঙ্কিশ সেনা-সমাবেশ',
            titleEn: 'Odo Appeals to Charles Martel of the Franks',
            subtitleBn: 'পুরোনো শত্রুতার অবসান ঘটিয়ে ফ্রাঙ্কিশ নেতা চার্লস মার্টেলের ভারী পদাতিক সমাবেশ',
            subtitleEn: 'Defeated Odo Turns to His Rival Charles Martel, Who Mass-Mobilizes Heavy Frankish Infantry',
            pointsBn: [
              'গ্যারন নদীর যুদ্ধে নিজের সম্পূর্ণ সৈন্যবাহিনী ও রাজধানী বর্দো হারিয়ে অ্যাকুইটেইনের শাসক ডিউক ওডো (যিনি ১১ বছর আগে তুলুযের যুদ্ধে মুসলিমদের থামিয়েছিলেন) চরম অসহায় হয়ে পড়েন। উপায়ান্তর না দেখে তিনি তার দীর্ঘদিনের রাজনৈতিক প্রতিদ্বন্দ্বী, উত্তর ফ্রান্সের অস্ট্রাসিয়া ও নেউস্ট্রিয়ার প্রবল পরাক্রমশালী ফ্রাঙ্কিশ ‘মেয়র অব দ্য প্যালেস’ চার্লস মার্টেলের কাছে ছুটে গিয়ে জরুরি সামরিক সাহায্য প্রার্থনা করেন।',
              'চার্লস মার্টেল নিজেও দক্ষিণ থেকে আগত অপ্রতিরোধ্য মুসলিম অশ্বারোহীদের শক্তি সম্পর্কে অবগত ছিলেন এবং সমগ্র ফ্রাঙ্কিশ রাজত্ব রক্ষার সুযোগ হাতছাড়া করেননি। তিনি নিজের তহবিল ও গির্জার সম্পদ ব্যবহার করে অস্ট্রাসিয়া, নেউস্ট্রিয়া ও রাইন-তীরবর্তী জার্মানিক গোত্রগুলো থেকে ৩০ হাজারেরও বেশি সুপ্রশিক্ষিত ভারী পদাতিক যোদ্ধা একত্র করেন।',
              'অত্যন্ত চতুর কৌশল হিসেবে চার্লস মার্টেল রোমান সড়ক ধরে খোলা মাঠে না এসে বনজঙ্গল ও অখ্যাত পাহাড়ি পথ দিয়ে নিঃশব্দে অগ্রসর হন এবং ট্যুরস ও পয়েটিয়ার্সের মধ্যবর্তী ঘন বৃক্ষশোভিত উঁচু টিলার ওপর এমনভাবে ঘাঁটি গাড়েন, যা মুসলিমদের খোলা মাঠের ঘোড়সওয়ার আক্রমণকে অকার্যকর করে দেয়।',
            ],
            pointsEn: [
              'Shattered after the Garonne and stripped of Bordeaux, Duke Odo—who had repelled an earlier Muslim raid at Toulouse eleven years prior—swallowed his pride and rode north to beg urgent relief from his lifelong rival, Charles Martel.',
              'Recognizing the existential stakes and seizing a chance to cement Frankish supremacy, Charles mobilized a massive, battle-hardened host of over 30,000 heavy Frankish and Rhineland Germanic foot soldiers.',
              'Avoiding open cavalry roads, Charles marched secretly along forest ridges and anchored his army on dense, wooded high ground between Poitiers and Tours—terrain expertly chosen to blunt Andalusian horse charges.',
            ],
            sourceBn: 'মোযারাবিক ক্রনিকল (৭৫৪ খ্রি.); আল-বয়ানুল মুগরিব',
            sourceEn: 'Mozarabic Chronicle of 754; Al-Bayan al-Mughrib',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'বিপুল গনিমতের বোঝা, শীতল আবহাওয়া ও সাত দিনের অপেক্ষা',
        titleEn: 'Heavy Baggage Train, Autumn Cold & Seven-Day Standoff',
        events: [
          {
            titleBn: 'গনিমতের ভারী বোঝা ও সেনাবাহিনীর গতিশীলতা হ্রাস',
            titleEn: 'Baggage Train Slows Muslim Cavalry Mobility',
            subtitleBn: 'দক্ষিণ ফ্রান্সের সম্পদ-সম্ভারে ভারী মুসলিম শিবির ও অক্টোবর মাসের হাড়কাঁপানো শীতের প্রভাব',
            subtitleEn: 'Oversized Aquitanian Spoils Burden Mobility as Bitterness of Northern Autumn Sets In',
            pointsBn: [
              'পয়েটিয়ার্স অতিক্রম করে ট্যুরসের দিকে যাওয়ার পথে সেনাপতি আবদুর রহমান আল-গাফিকী (রহ.)-এর সামনে এক গভীর কৌশলগত সংকট দেখা দেয়। বর্দো ও দক্ষিণ ফ্রান্সের বিভিন্ন শহর ও মঠ থেকে সংগৃহীত বিপুল স্বর্ণ-রৌপ্য, রেশম, ঘোড়া ও অন্যান্য গনিমতের বিশাল বহর মুসলিম বাহিনীর গতিশীলতা মারাত্মকভাবে মন্থর করে দিয়েছিল।',
              'বিচক্ষণ আবদুর রহমান আল-গাফিকী (রহ.) বুঝতে পেরেছিলেন যে এত ভারী রসদ-বহর সাথে নিয়ে দ্রুতগামী শত্রুর মোকাবিলা করা বিপজ্জনক। কিন্তু তিনি এই ভয়ে সৈন্যদের গনিমত ত্যাগ করার বা পুড়িয়ে দেওয়ার কঠোর নির্দেশ দিতে পারেননি যে এতে আরব ও বার্বার সৈন্যদের মধ্যে তীব্র অসন্তোষ ও বিদ্রোহ দানা বাঁধতে পারে।',
              'এর সাথে যুক্ত হয়েছিল প্রকৃতির বিরূপতা। অক্টোবরের মাঝামাঝি সময়ে উত্তর ফ্রান্সের হিমশীতল বৃষ্টি ও হাড়কাঁপানো শরতের বাতাস মরুভূমি ও আন্দালুসের নাতিশীতোষ্ণ জলবায়ুতে অভ্যস্ত, হালকা পোশাক পরিহিত মুসলিম যোদ্ধাদের শরীর অবশ করে দিচ্ছিল; অন্যদিকে ভারী পশম ও পুরু চামড়ার বর্ম পরা ফ্রাঙ্কিশরা শীতের মোকাবিলায় ছিল সম্পূর্ণ অভ্যস্ত।',
            ],
            pointsEn: [
              'Between Poitiers and Tours, Abd al-Rahman al-Ghafiqi confronted a quiet operational crisis. Miles of carts and pack animals laden with gold, silks, and spoils from Aquitaine weighed heavily upon a cavalry army whose greatest asset had always been speed.',
              'Though al-Ghafiqi sensed the peril of fighting beside an enormous baggage camp, he feared that ordering troops to abandon hard-won plunder would fracture fragile unity between Arab and Berber contingents.',
              'Adding to the strain, October’s biting northern chill and damp autumn winds soaked lightly clad Andalusian horsemen, whereas thick-cloaked, iron-clad Franks stood hardened to the northern climate.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৫; আল-বয়ানুল মুগরিব',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 5; Al-Bayan al-Mughrib',
          },
          {
            titleBn: 'উঁচু টিলায় ফ্রাঙ্কিশদের “বরফ-দেয়াল” ব্যূহ ও সাত দিনের খণ্ডযুদ্ধ',
            titleEn: 'Frankish "Wall of Ice" & Seven Days of Skirmishing',
            subtitleBn: 'সমতলে নামতে অস্বীকার করা ফ্রাঙ্কিশ ঢাল-বর্শার দুর্গ ও শীতের চাপে চূড়ান্ত আক্রমণের সিদ্ধান্ত',
            subtitleEn: 'Charles Locks a Forest Shield-Wall on the Slope as Seven Skirmish Days Press Al-Ghafiqi to Attack',
            pointsBn: [
              'ট্যুরসের প্রান্তরে পৌঁছে উভয় বাহিনী পরস্পরের মুখোমুখি অবস্থান নেয়। মুসলিম বাহিনীর মূল শক্তি ছিল উন্মুক্ত ময়দানে ক্ষিপ্র অশ্বারোহী আক্রমণ, কিন্তু চার্লস মার্টেল নিচু সমতলে নামতে সম্পূর্ণ অস্বীকৃতি জানায়। সে উঁচু টিলার গায়ে ঘন গাছপালার মাঝে তার বিশাল পদাতিক সৈন্যদের বর্গাকার ঘন ঢাল-বর্শার প্রাচীরে (Phalanx) সাজিয়ে রাখে।',
              'সেই যুগের প্রত্যক্ষদর্শী মোযারাবিক ক্রনিকলের বর্ণনাকারী লিখেছেন—উত্তরের যোদ্ধারা ঢাল কাঁধে কাঁধ লাগিয়ে হিমালয়ের অটল শিলা বা ‘বরফের এক অবিচল দেয়াল’-এর (Wall of Ice) মতো স্থির দাঁড়িয়ে ছিল, যাতে ঘোড়সওয়াররা সহজে ভেতরে ঢুকতে না পারে।',
              'টানা সাত দিন ধরে মুসলিম অশ্বারোহীরা বারবার উসকানি দিয়ে খণ্ডযুদ্ধ চালালেও ফ্রাঙ্কিশদের সমতলে টেনে নামানো সম্ভব হলো না। এদিকে রসদের ঘাটতি বাড়ছে, শীত আরও তীব্র হচ্ছে এবং চার্লস মার্টেল অতিরিক্ত সৈন্যের সাহায্য পাচ্ছে—এই পরিস্থিতি বিবেচনা করে অষ্টম দিনে (শনিবার, ১০ অক্টোবর ৭৩২) আবদুর রহমান আল-গাফিকী (রহ.) টিলার ওপরেই সর্বাত্মক চূড়ান্ত আক্রমণের সিদ্ধান্ত গ্রহণ করেন।',
            ],
            pointsEn: [
              'Deploying across the open plain below, Muslim commanders saw Charles Martel refuse every invitation to descend. Instead, he welded his heavy infantry between dense woods atop the slope into a tightly interlocking square of broad shields and long spears.',
              'As the contemporary Mozarabic Chronicler famously described them, the northern men stood shoulder to shoulder “like a wall of ice” anchored by forest trunks that broke mounted momentum.',
              'For seven tense days, cavalry probing failed to lure the Franks off the ridge. With autumn growing colder, provisions tightening, and Frankish numbers swelling, Abd al-Rahman al-Ghafiqi resolved on Saturday 10 October 732 CE (Sha’ban/Ramadan 114 AH) to break the deadlock by direct uphill assault.',
            ],
            sourceBn: 'মোযারাবিক ক্রনিকল (৭৫৪ খ্রি.); নাফহুত তীব',
            sourceEn: 'Mozarabic Chronicle of 754; Nafh al-Tib',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'অশ্বারোহী চার্জ, গনিমত-শিবিরে গুজব ও ব্যূহে বিশৃঙ্খলা',
        titleEn: 'Cavalry Charges, Baggage Camp Raid & Broken Ranks',
        events: [
          {
            titleBn: 'মুসলিম অশ্বারোহীদের বারবার চার্জ ও ফ্রাঙ্কিশ প্রাচীরে ফাটল',
            titleEn: 'Relentless Cavalry Assaults Nearly Break the Frankish Square',
            subtitleBn: 'দশই অক্টোবরের তীব্র লড়াইয়ে ফ্রাঙ্কিশ লৌহপ্রাচীর ভেদ করে চার্লস মার্টেলের দ্বারপ্রান্তে মুসলিম বীরেরা',
            subtitleEn: 'Waves of Andalusian Horsemen Punch Through Outer Frankish Ranks to Reach Martel’s Guard',
            pointsBn: [
              'শনিবার ভোরের আলো ফোটার পরপরই আবদুর রহমান আল-গাফিকী (রহ.)-এর নেতৃত্বে মুসলিম অশ্বারোহীরা পাহাড়ি ঢালু জমি ও গাছপালার বাধা উপেক্ষা করে ঝড়ের বেগে ফ্রাঙ্কিশ ঢাল-বর্শার দুর্গের ওপর আছড়ে পড়ে। সমগ্র প্রান্তরে তলোয়ারের ঝনঝনানি ও তাকবির ধ্বনিতে আকাশ-বাতাস কেঁপে ওঠে।',
              'উঁচু ভূমির সুবিধা থাকা সত্ত্বেও আন্দালুসীয় অশ্বারোহীদের অদম্য ঈমানি তেজ ও বারবার আক্রমণের সামনে ফ্রাঙ্কিশ ‘বরফ-দেয়ালে’ ফাটল ধরতে শুরু করে। পরপর কয়েকটি দুর্ধর্ষ চার্জের মাধ্যমে মুসলিম বীরদের একটি দল ফ্রাঙ্কিশ বর্গাকার ব্যূহের বাইরের সারি ভেঙে ভেতরে ঢুকে পড়ে এবং সরাসরি চার্লস মার্টেলের ব্যক্তিগত দেহরক্ষী বাহিনীর মুখোমুখি পৌঁছে যায়।',
              'দুপুর গড়িয়ে বিকেল হতে হতে যুদ্ধের পাল্লা মুসলিমদের দিকে হেলে পড়েছিল; চার্লস মার্টেল ও তার ফ্রাঙ্কিশ বাহিনীর ভেতরে তখন ভাঙনের আতঙ্ক শুরু হয়ে গিয়েছিল এবং ইতিহাসের গতিপথ প্রায় বদলে যাওয়ার উপক্রম হয়েছিল।',
            ],
            pointsEn: [
              'At dawn on Saturday, Abd al-Rahman al-Ghafiqi led his horsemen uphill through scattered trees straight against the armored Frankish rampart. Wave after wave of shock cavalry slammed against locked shields beneath ringing war cries.',
              'Despite the uphill disadvantage, relentless Andalusian tenacity began cracking the northern iron wall. Several fierce penetrations carved straight through the outer pike line, bringing Muslim swordsmen within striking distance of Charles Martel’s own banner.',
              'By afternoon, the Franks stood visibly strained on the brink of rupture, and Europe’s fate seemed poised on a razor’s edge.',
            ],
            sourceBn: 'মোযারাবিক ক্রনিকল (৭৫৪ খ্রি.); ইসলামী ইউরোপের ইতিহাস',
            sourceEn: 'Mozarabic Chronicle of 754; Chronicles of Al-Andalus',
          },
          {
            titleBn: 'পেছনের শিবিরে ডিউক ওডোর হামলা ও গনিমত রক্ষায় অশ্বারোহীদের পিছু ফেরা',
            titleEn: 'Flank Raid on the Baggage Camp Triggers Disorder',
            subtitleBn: '‘শিবির লুট হয়ে যাচ্ছে!’—গুজবে যুদ্ধরত ঘোড়সওয়ারদের পিছু ফেরা ও উহুদের স্মৃতির পুনরাবৃত্তি',
            subtitleEn: 'Cries of a Camp Raid Pull Victory-Bound Riders Rearward, Turning Advance Into Chaos',
            pointsBn: [
              'ঠিক যখন ফ্রাঙ্কিশ মূল ব্যূহ ভেঙে পড়ার উপক্রম, তখনই যুদ্ধের ভাগ্য বদলে দেওয়া অপ্রত্যাশিত ঘটনাটি ঘটে। চার্লস মার্টেলের নির্দেশে ডিউক ওডোর নেতৃত্বাধীন একটি সশস্ত্র অশ্বারোহী দল ঘন বনের আড়াল দিয়ে ঘুরে গিয়ে মুসলিম মূল রণাঙ্গনের অনেক পেছনে অবস্থিত অরক্ষিত গনিমত-শিবিরে অতর্কিতে হামলা চালায়।',
              'শিবিরের প্রহরীদের আর্তচিৎকার মুহূর্তের মধ্যেই সামনের যুদ্ধক্ষেত্র পর্যন্ত পৌঁছে যায়— “পেছনে শিবির ও গনিমতের মাল লুট হয়ে যাচ্ছে, পরিবার-পরিজন বিপদে!” এই আতঙ্কজনক সংবাদ কানে আসতেই ফ্রাঙ্কিশ ব্যূহ ভাঙতে উদ্যত অসংখ্য মুসলিম অশ্বারোহী সেনাপতির নির্দেশের অপেক্ষা না করেই পেছনে নিজেদের সম্পদ রক্ষা করতে ঘোড়া ঘুরিয়ে ছুটতে শুরু করে।',
              'পেছনের দিকে এই আকস্মিক ধাবমান ঘোড়সওয়ারদের দেখে সামনের সারির অন্যান্য সৈন্যরা মনে করে যে বোধহয় মুসলিম বাহিনী পরাজিত হয়ে পালিয়ে যাচ্ছে! নিমেষের মধ্যে শৃঙ্খলা ভেঙে বিশৃঙ্খলা ছড়িয়ে পড়ে এবং হাতে আসা বিজয় অদৃশ্য হতে শুরু করে।',
            ],
            pointsEn: [
              'At the exact crisis point, a decisive diversion struck behind the lines. Either by Charles Martel’s order or Odo’s initiative, a Frankish-Aquitanian detachment circled wide through the woods and raided the lightly guarded Muslim baggage camp.',
              'Alarm cries carried swiftly up to the fighting slope: the camp and families were being plundered! Rather than finishing the breakthrough ahead, large numbers of horsemen spun around and galloped back to defend their accumulated spoils.',
              'Seeing squadrons racing rearward, front-line units mistakenly feared a general collapse was underway. Disorder cascaded through the Andalusian ranks, snatching imminent victory away.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৫; নাফহুত তীব',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 5; Nafh al-Tib',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'সেনাপতি আবদুর রহমান আল-গাফিকীর শাহাদাত ও রাত্রিকালীন পশ্চাদপসরণ',
        titleEn: 'Martyrdom of Al-Ghafiqi & Orderly Night Withdrawal',
        events: [
          {
            titleBn: 'সৈন্যদের ফেরাতে গিয়ে সেনাপতির বীরত্বপূর্ণ শাহাদাত',
            titleEn: 'Heroic Martyrdom of Governor Abd al-Rahman al-Ghafiqi',
            subtitleBn: 'উম্মাহর শ্রেষ্ঠ মুজাহিদ, ফকীহ ও তাবেয়ী আলেমদের রক্তে রঞ্জিত ‘বালাত আশ-শুহাদা’',
            subtitleEn: 'Al-Ghafiqi Falls Rallying Broken Wings Beside Countless Scholars—Earning the Name "Pavement of the Martyrs"',
            pointsBn: [
              'বিশৃঙ্খল ও পিছু হটতে থাকা অশ্বারোহীদের থামিয়ে পুনরায় ব্যূহে ফিরিয়ে আনার জন্য বৃদ্ধ অথচ সিংহহৃদয় সেনাপতি আবদুর রহমান আল-গাফিকী (রহ.) নিজের জীবন তুচ্ছ করে সবার সামনে ছুটে যান। তিনি চিৎকার করে সৈন্যদের ধৈর্য ধরতে ও আল্লাহর রাস্তায় অবিচল থাকতে আহ্বান জানান।',
              'কিন্তু ছত্রভঙ্গ পরিস্থিতির সুযোগ নিয়ে একদল ফ্রাঙ্কিশ যোদ্ধা সামনে এগিয়ে এসে তাঁকে চতুর্দিক থেকে ঘিরে ফেলে। একাই লড়াই করতে করতে অসংখ্য বর্শা ও তীরের আঘাতে পিরেনিজ-বিজয়ী এই মহান তাবেয়ী সেনাপতি রণাঙ্গনের বুকে শাহাদাতের অমীয় সুধা পান করেন।',
              'তাঁর সাথে এই ময়দানে শাহাদাত বরণ করেন আন্দালুসের বহু সাহাবি-সন্তান, তাবেয়ী আলেম, কুরআনের হাফেজ ও নিবেদিতপ্রাণ মুজাহিদ। তাঁদের রক্তে রঞ্জিত সেই প্রশস্ত রোমান পাথুরে সড়কটির কারণেই মুসলিম ঐতিহাসিকগণ এই যুদ্ধকে ‘বালাত আশ-শুহাদা’ (শহীদদের বাঁধানো পথ) নামে চিরস্মরণীয় করে রেখেছেন।',
            ],
            pointsEn: [
              'Racing through the turmoil to halt retreating squadrons and rebuild the line, Abd al-Rahman al-Ghafiqi exposed himself recklessly at the forefront of battle, crying out for his men to stand fast.',
              'Seizing the chaos, surging Frankish warriors surrounded the aging commander; fighting to the last breath beneath spears and arrows, the beloved Tabi’i governor attained martyrdom on the field.',
              'Alongside him fell scores of scholars, Qur’an memorizers, and devoted warriors of Al-Andalus. Because their blood bathed the wide paved Roman highway nearby, Islamic history immortalized the battle as Balat al-Shuhada—the Pavement of the Martyrs.',
            ],
            sourceBn: 'আল-বয়ানুল মুগরিব — ইবনে ইযারী; নাফহুত তীব, খণ্ড ১',
            sourceEn: 'Al-Bayan al-Mughrib — Ibn Idhari; Nafh al-Tib, Vol. 1',
          },
          {
            titleBn: 'রাতে সুশৃঙ্খলভাবে শিবির ত্যাগ ও ফ্রাঙ্কিশদের বিস্ময়',
            titleEn: 'Orderly Nocturnal Withdrawal Leaves Franks Stunned',
            subtitleBn: 'তাঁবুগুলো অক্ষত রেখে নীরবে পিরেনিজ অভিমুখে প্রস্থান এবং চার্লস মার্টেলের ফাঁদ-ভীতি',
            subtitleEn: 'Leaving Standing Tents as a Silent Ruse, Muslims Slip Away South While Franks Fear to Pursue',
            pointsBn: [
              'আবদুর রহমান আল-গাফিকী (রহ.)-এর শাহাদাতের কিছুক্ষণের মধ্যেই সূর্য অস্তমিত হয়ে সন্ধ্যা নেমে আসে এবং উভয় পক্ষ নিজ নিজ শিবিরে ফিরে যায়। অন্ধকার রাতে মুসলিম বাহিনীর আরব ও বার্বার গোত্র-নেতারা জরুরি পরামর্শ সভায় মিলিত হন।',
              'প্রধান সেনাপতির আকস্মিক শাহাদাতে এবং গোত্রীয় মতপার্থক্যের কারণে তাঁরা রাতেই সর্বসম্মতিক্রমে নতুন কোনো একক সেনাপতি নির্বাচন করতে পারেননি। দূরবর্তী বিদেশের মাটিতে ও প্রবল শীতের মুখে বিভক্ত নেতৃত্ব নিয়ে লড়াই না করে তাঁরা কৌশলগত পশ্চাদপসরণের সিদ্ধান্ত নেন।',
              'সুতরাং তাঁবুগুলো যথাস্থানে দাঁড় করানো রেখেই মুসলিম বাহিনী আহতদের নিয়ে সুশৃঙ্খলভাবে, নীরবে দক্ষিণ দিকে আন্দালুসের পথে রওনা হয়ে যায়। পরদিন ভোরে চার্লস মার্টেল আবারও আক্রমণের আশঙ্কায় ভীত-সন্ত্রস্ত অবস্থায় ফাঁকা তাঁবুগুলো দেখে একে মুসলিমদের গোপন ফাঁদ মনে করে ধাওয়া করার সাহস পায়নি এবং নিজেও উত্তরে ফিরে যায়।',
            ],
            pointsEn: [
              'Nightfall brought a halt to the carnage as both armies fell back to their camps. Under darkness, Arab and Berber officers held an urgent council of war.',
              'Unable to elect a single successor to al-Ghafiqi amidst grief and tribal rivalries—and wary of deep winter far from Spain—they chose an orderly strategic withdrawal over fractured combat.',
              'Leaving their tents pitched and silent, the Muslim host carried their wounded smoothly southward toward the Pyrenees. At daybreak, fearing a clever ambush inside the silent camp, Charles Martel hesitated to pursue and soon marched back north.',
            ],
            sourceBn: 'মোযারাবিক ক্রনিকল (৭৫৪ খ্রি.); আল-কামিল ফিত-তারীখ',
            sourceEn: 'Mozarabic Chronicle of 754; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'ঐতিহাসিক তাৎপর্য ও দুনিয়াবী লোভের চিরন্তন শিক্ষা',
        titleEn: 'Historical Significance & Timeless Moral Lesson',
        events: [
          {
            titleBn: 'পশ্চিম ইউরোপে ইসলামের উত্তরমুখী বিস্তারের সীমারেখা',
            titleEn: 'High-Water Mark of Muslim Expansion in Western Europe',
            subtitleBn: 'ফ্রান্সের প্রাণকেন্দ্রে অগ্রযাত্রা স্থগিত হলেও নারবোন ও প্রোভঁসে মুসলিম উপস্থিতি এবং চার্লস মার্টেলের উত্থান',
            subtitleEn: 'Tours Checks Deep Northern Drives While Muslim Narbonne Persists and Martel’s Line Rises',
            pointsBn: [
              'বালাত আশ-শুহাদা বা ট্যুরসের যুদ্ধ পশ্চিম ইউরোপে ইসলামের উত্তরমুখী সামরিক সম্প্রসারণের সর্বোচ্চ সীমারেখা চিহ্নিত করে দেয়। যদিও এই যুদ্ধের পরও ফ্রান্সের দক্ষিণাঞ্চলে অবস্থিত নারবোন, আভিনন ও প্রোভঁসে মুসলিম শাসন আরও কয়েক দশক (প্রায় ৭৫৯ খ্রি. পর্যন্ত) টিকে ছিল, তবুও উত্তর ফ্রান্স জয়ের আর কোনো বৃহৎ অভিযান সফল হতে পারেনি।',
              'ইউরোপীয় ইতিহাসে এই ঘটনা চার্লস মার্টেলকে খ্রিস্টান ইউরোপের রক্ষক ও ‘হাতুড়ি’ (মার্টেল) উপাধিতে ভূষিত করে; যার ফলে তার পুত্র পেপিন ও নাতি সম্রাট শার্লমেনের অধীনে শক্তিশালী ক্যারোলিঞ্জীয় সাম্রাজ্যের ভিত্তি রচিত হয়।',
              'যদিও পরবর্তী যুগের কিছু ইউরোপীয় ঐতিহাসিক একে অতিরঞ্জিতভাবে খ্রিস্টান-মুসলিম চূড়ান্ত সংঘাত বলেন, আধুনিক ইতিহাসবিদগণ মনে করেন আবদুর রহমান আল-গাফিকীর অভিযান ছিল মূলত একটি বৃহৎ সীমান্ত ও সম্পদ-সুরক্ষা অভিযান—এবং এর পরেও ইসলামী স্পেনের গৌরবময় অগ্রযাত্রা অব্যাহত ছিল।',
            ],
            pointsEn: [
              'Balat al-Shuhada effectively marked the northern high-water line of Islamic military campaigns into Western Europe. Though Muslim garrisons continued governing Narbonne, Septimania, and parts of Provence for nearly three more decades, deep drives into northern Francia ceased.',
              'In European memory, the stand earned Charles the surname “Martel” (The Hammer) and laid the political foundation for his grandson Charlemagne’s Carolingian Empire.',
              'Modern scholarship nuances older dramatic legends, viewing the campaign alongside steady Mediterranean history: Andalusia itself remained intact and soon ascended to cultural brilliance.',
            ],
            sourceBn: 'নাফহুত তীব; আধুনিক ও ক্লাসিক্যাল ইউরোপীয় ইতিহাস',
            sourceEn: 'Nafh al-Tib; Classical & Medieval Chronicles',
          },
          {
            titleBn: 'উহুদের মতোই গনিমতের মোহ ও অনৈক্যের ঐতিহাসিক শিক্ষা',
            titleEn: 'A Lesson Echoing Uhud — Discipline Over Spoils',
            subtitleBn: 'হাতে আসা বিজয় গনিমতের লোভে হারানোর শিক্ষা ও পরবর্তীকালে কর্ডোভার সোনালি খিলাফতের উত্থান',
            subtitleEn: 'Echoing Mount Uhud, Attachment to Plunder Cost Victory—Yet Al-Andalus Rose to Its Golden Age',
            pointsBn: [
              'ইসলামী ইতিহাসের প্রাজ্ঞ ঐতিহাসিকগণ ট্যুরস বা বালাত আশ-শুহাদা যুদ্ধকে তৃতীয় হিজরির উহুদ যুদ্ধের এক জীবন্ত প্রতিচ্ছবি হিসেবে বিশ্লেষণ করেছেন। উহুদে যেমন তীরন্দাজরা গনিমতের মোহে নিজেদের কৌশলগত ঘাঁটি ছেড়ে দিয়ে বিজয়ের দ্বারপ্রান্ত থেকে বিপর্যয় ডেকে এনেছিলেন, বালাত আশ-শুহাদাতেও তেমনি অশ্বারোহীরা গনিমত রক্ষার তাড়নায় বিজয়োন্মুখ রণাঙ্গন ছেড়ে দিয়েছিলেন।',
              'অপরদিকে আরব ও বার্বার মুসলিমদের অভ্যন্তরীণ গোত্রীয় সংকীর্ণতা ও নেতৃত্বের অনৈক্যও এই বিপর্যয়ে বড় ভূমিকা রেখেছিল—যা মুসলিম উম্মাহর জন্য কিয়ামত পর্যন্ত এক কঠিন সতর্কবার্তা হয়ে আছে যে দুনিয়াবী লোভ ও অনৈক্য কখনোই আল্লাহর সাহায্য ধরে রাখতে পারে না।',
              'তবুও আন্দালুস ভেঙে পড়েনি; মাত্র দুই দশক পর ৭৫৬ খ্রিস্টাব্দে প্রথম আবদুর রহমান ‘আদ-দাখিল’ কর্ডোভায় এক মহান, ঐক্যবদ্ধ রাষ্ট্র প্রতিষ্ঠা করেন, যা বিশ্বকে উপহার দেয় ইউরোপের ইতিহাসের অন্যতম উজ্জ্বল জ্ঞান-বিজ্ঞানের সোনালি যুগ।',
            ],
            pointsEn: [
              'Classic Muslim historians read Tours as an echo of Mount Uhud: just as archers at Uhud left their post at the sight of spoils and turned victory to reversal, Andalusian riders turned back from the threshold of triumph to guard plundered wagons.',
              'Joined by Arab-Berber factional friction after al-Ghafiqi’s death, the battle leaves an enduring moral lesson for the Ummah—discipline, unity, and detachment from worldly loot are inseparable from divine help.',
              'Yet Al-Andalus endured unshaken; within a generation, Abd al-Rahman I established the Emirate of Cordoba, ushering in an astonishing Golden Age of scholarship, architecture, and coexistence.',
            ],
            sourceBn: 'আল-বয়ানুল মুগরিব; তারীখুল আন্দালুস',
            sourceEn: 'Al-Bayan al-Mughrib; History of Al-Andalus',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 24. BATTLE OF TALAS RIVER (জিলহজ ১৩৩ হিজরি / জুলাই ৭৫১ খ্রি.)
  // =========================================================================
  talas: buildWarBundle({
    warId: 'talas',
    datePlaceBn: 'জিলহজ ১৩৩ হিজরি (জুলাই ৭৫১ খ্রি.) · তালাস নদী উপত্যকা (কিরগিজস্তান-কাজাখস্তান সীমান্ত)',
    datePlaceEn: 'Dhu al-Hijjah 133 AH (July 751 CE) · Talas River Valley (Kyrgyzstan-Kazakhstan border)',
    battleShortBn: 'তালাস নদীর যুদ্ধ',
    battleShortEn: 'Battle of Talas River',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'আব্বাসীয় খিলাফত ও চীনের তাং সাম্রাজ্যের সিল্ক রোড সংঘাত',
        titleEn: 'Abbasid Caliphate Meets Tang China Along the Silk Road',
        events: [
          {
            titleBn: 'তাশখন্দের রাজার মৃত্যুদণ্ড ও মধ্য এশিয়ায় উত্তেজনা',
            titleEn: 'Execution of the King of Tashkent Sparks Regional Crisis',
            subtitleBn: 'চীনা জেনারেল গাও শিয়ানঝির বিশ্বাসঘাতকতা ও সদ্য প্রতিষ্ঠিত আব্বাসীয়দের কাছে মধ্য এশিয়ার ফরিয়াদ',
            subtitleEn: 'Tang Treachery in Tashkent Pushes Transoxiana’s Rulers to Seek Abbasid Intervention',
            pointsBn: [
              '৭৫০ খ্রিস্টাব্দে (১৩২ হিজরি) উমাইয়াদের পর আব্বাসীয় খিলাফত প্রতিষ্ঠিত হওয়ার সাথে সাথেই মধ্য এশিয়া বা মা ওয়ারাউন-নাহারের সমৃদ্ধ সিল্ক রোড বাণিজ্যপথের নিয়ন্ত্রণ নিয়ে চীনের শক্তিশালী তাং সাম্রাজ্যের সাথে প্রতিদ্বন্দ্বিতা চরম আকার ধারণ করে। পামির মালভূমির ওপার থেকে চীনা সম্রাট জুয়ানজং ক্রমাগত পশ্চিমে তার সাম্রাজ্যের সীমানা বাড়াতে চাচ্ছিলেন।',
              'ঠিক এই উত্তপ্ত সময়ে তাং সাম্রাজ্যের কোরীয় বংশোদ্ভূত উচ্চাভিলাষী জেনারেল গাও শিয়ানঝি এক চরম বিশ্বাসঘাতকতার জন্ম দেয়। সে তাশখন্দ বা চাচ রাজ্যের শাসককে নিরাপত্তার শান্তিচুক্তির আশ্বাস দিয়ে ডেকে নিয়ে বন্দী করে, পরে চুক্তি ভঙ্গ করে তার শিরশ্ছেদ করে ও সমগ্র তাশখন্দ নগরী নির্মমভাবে লুণ্ঠন করে।',
              'নৃশংস হত্যাকাণ্ডের হাত থেকে প্রাণ বাঁচিয়ে নিহত রাজার তরুণ পুত্র সমরকন্দে পালিয়ে আসে এবং খোরাসানের শক্তিশালী আব্বাসীয় গভর্নর আবু মুসলিম খোরাসানির দরবারে বিচার ও সামরিক সাহায্যের আবেদন জানায়। মধ্য এশিয়ার অন্যান্য স্থানীয় রাজা ও গোত্রপতিরাও চীনা আধিপত্যের বিরুদ্ধে মুসলিমদের হস্তক্ষেপ কামনা করে।',
            ],
            pointsEn: [
              'As the Abbasid Caliphate rose to power in 132 AH (750 CE), imperial rivalry boiled over with Tang China for supremacy along the lucrative Silk Road arteries of Transoxiana. Emperor Xuanzong’s western frontier commanders sought to tighten Chinese hegemony across the Pamirs.',
              'The flashpoint erupted through a brazen act of bad faith by Tang general Gao Xianzhi, a Korean-born commander serving China’s western protectorate. After concluding a truce with the King of Tashkent (Chach), Gao suddenly broke faith, captured the monarch, had him beheaded, and pillaged the city.',
              'Escaping the slaughter, the slain king’s son fled to Samarkand and implored Abbasid governor Abu Muslim al-Khurasani for justice and military intervention. Alarmed by Tang ruthlessness, neighboring Central Asian rulers rallied behind the black banners of the Abbasids.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ — ইবনুল আসীর, খণ্ড ৫; জিজি তংজিয়ান (চীনা ইতিহাস)',
            sourceEn: 'Al-Kamil fit-Tarikh — Ibn al-Athir, Vol. 5; Zizhi Tongjian (Tang Annals)',
          },
          {
            titleBn: 'সেনাপতি যিয়াদ ইবনে সালিহ-এর নেতৃত্বে আব্বাসীয় অভিযান',
            titleEn: 'Abbasid Commander Ziyad ibn Salih Marches East',
            subtitleBn: 'সমরকন্দ ও বুখারার বাহিনীসহ যিয়াদ ইবনে সালিহর পূর্বাভিযান ও তিয়েন-শান পাদদেশে মুখোমুখি অবস্থান',
            subtitleEn: 'Ziyad ibn Salih Mobilizes Khorasan and Transoxiana Forces to Meet Gao Xianzhi at Talas',
            pointsBn: [
              'মধ্য এশিয়ার মানুষের আহবানে সাড়া দিয়ে এবং সিল্ক রোডে ইসলামী শাসনের নিরাপত্তা নিশ্চিত করতে আবু মুসলিম খোরাসানি বুখারার অভিজ্ঞ ও রণকৌশলী সেনাপতি যিয়াদ ইবনে সালিহ-কে এই ঐতিহাসিক অভিযানের প্রধান সেনাপতি নিযুক্ত করেন। যিয়াদ দ্রুত বুখারা, সমরকন্দ ও খোরাসানের বাছাই করা মুসলিম অশ্বারোহী বাহিনী একত্র করেন।',
              'যিয়াদ ইবনে সালিহের বাহিনীর সাথে তোখারিস্তান, ফারগানা ও তিব্বতি মিত্রদের অশ্বারোহী দলও যোগ দেয়। তারা পামির ও তিয়েন-শান পর্বতমালার তুষারশীতল গিরিপথ পেরিয়ে কিরগিজস্তান-কাজাখস্তান সীমান্তের দিকে অগ্রসর হতে থাকে।',
              'অন্যদিকে আসন্ন বিপদ টের পেয়ে জেনারেল গাও শিয়ানঝি তাং সাম্রাজ্যের নিয়মিত সেনাদল, অত্যাধুনিক তীরন্দাজ ও কারলুক তুর্কি ভাড়াটে বাহিনীসহ প্রায় ৩০ হাজার (কোনো কোনো চীনা ও আরব বর্ণনায় মিত্রসহ ১ লক্ষ পর্যন্ত) সৈন্য নিয়ে পশ্চিম দিকে এসে তালাস নদীর (আতলাখ) উপত্যকায় বিশাল শিবির স্থাপন করে।',
            ],
            pointsEn: [
              'Responding to the appeal and determined to secure Transoxiana’s frontier, Abu Muslim appointed the seasoned commander Ziyad ibn Salih—governor of Bukhara—to lead the expedition eastward. Ziyad swiftly marshaled elite Arab and Khorasani cavalry from Samarkand and Bukhara.',
              'Joined by regional allies from Tokharistan and Tibetan contingents wary of Tang encroachment, the Abbasid host crossed rugged valleys toward the Tian Shan foothills.',
              'Anticipating the storm, General Gao Xianzhi marched westward with an imperial expeditionary force of Tang regulars and Karluk Turkic auxiliaries—numbered around 30,000 in Chinese records and far larger with allies in later chronicles—pitching camp along the Talas River near Atlakh.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৫; ওল্ড বুক অব তাং',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 5; Old Book of Tang',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'তালাস উপত্যকায় চার দিনের তীব্র অচলাবস্থা',
        titleEn: 'Four Days of Fierce Deadlock in the Talas Valley',
        events: [
          {
            titleBn: 'পৃথিবীর দুই বৃহত্তম সাম্রাজ্যের একমাত্র সরাসরি মুখোমুখি সংঘর্ষ',
            titleEn: 'The Sole Direct Clash of the Islamic & Chinese Empires',
            subtitleBn: 'দামেশক-বাগদাদ থেকে চাং’আন—দুই মহাশক্তির সভ্যতা ও সমরকলার বিরল সম্মুখসমর',
            subtitleEn: 'Abbasid Cavalry vs. Tang Crossbow Phalanxes in History’s Only Direct Caliphate-China Battle',
            pointsBn: [
              'মানবসভ্যতার সমগ্র ইতিহাসে তালাসের যুদ্ধ একটি অনন্য ও বিরলতম ঘটনা; কারণ এটিই একমাত্র বড় সম্মুখযুদ্ধ যেখানে একদিকে ইসলামী খিলাফতের মূল সেনাবাহিনী এবং অন্যদিকে চীনা সাম্রাজ্যের নিয়মিত রাজকীয় বাহিনী সরাসরি মুখোমুখি অবতীর্ণ হয়েছিল। তালাসের বিস্তীর্ণ নদী-উপত্যকা যেন পূর্ব ও পশ্চিম বিশ্বের দুই মহাদেশীয় শক্তির মিলনস্থলে পরিণত হয়।',
              'সামরিক কৌশলের দিক থেকে যুদ্ধটি ছিল অত্যন্ত বৈচিত্র্যময়। চীনের তাং বাহিনীর মূল শক্তি ছিল সুশৃঙ্খল পদাতিক দেয়াল, বর্শা ও যান্ত্রিক ক্রসবো (তীর-যন্ত্র) থেকে বৃষ্টির মতো তীর বর্ষণের ক্ষমতা; যা দূর থেকেই আক্রমণকারী ঘোড়সওয়ারদের ছত্রভঙ্গ করে দিতে পারত।',
              'বিপরীতে আব্বাসীয় বাহিনীর প্রধান অস্ত্র ছিল দ্রুতগামী, অদম্য ও রণদক্ষ আরব-খোরাসানি অশ্বারোহী বাহিনী এবং তলোয়ার-বর্শার সরাসরি হাতাহাতি যুদ্ধের অভিজ্ঞতা। উভয় সেনাপতিই জানতেন—এই যুদ্ধ কেবল একটি শহর নয়, আগামী কয়েক শতাব্দীর জন্য সমগ্র মধ্য এশিয়ার ভাগ্য নির্ধারণ করে দেবে।',
            ],
            pointsEn: [
              'Across more than a millennium of history, Talas stands as a singular event: the only major pitched battle fought directly between an Islamic Caliphate and Imperial China. Along the verdant banks of the Talas River, two continental superpowers tested each other’s steel and statecraft.',
              'Tactically, the clash pitted markedly different military traditions against one another. Tang infantry relied on disciplined pike walls and massed crossbow volleys engineered to shred cavalry charges from a distance.',
              'Against them rode Ziyad ibn Salih’s fiercely mobile Arab and Khorasani horsemen, masters of shock charges, feigned withdrawals, and relentless close combat. Both camps understood that mastery of Central Asia’s heartland hung in the balance.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৫; জিজি তংজিয়ান',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 5; Zizhi Tongjian',
          },
          {
            titleBn: 'টানা চার দিন ধরে অমীমাংসিত রক্তক্ষয়ী লড়াই',
            titleEn: 'Four Days of Unrelenting Combat',
            subtitleBn: 'আতলাখ প্রান্তরে কৌশল ও ধৈর্যের পরীক্ষা এবং কারলুক তুর্কিদের সাথে গোপন কূটনীতি',
            subtitleEn: 'Four Grueling Days Pin the Tang Center While Ziyad Cultivates Discontented Karluk Allies',
            pointsBn: [
              'জিলহজ ১৩৩ হিজরির প্রখর গ্রীষ্মে (জুলাই ৭৫১ খ্রি.) তালাস নদীর তীরে আতলাখ প্রান্তরে উভয় বাহিনীর মধ্যে প্রচণ্ড লড়াই শুরু হয়। সকাল থেকে সন্ধ্যা পর্যন্ত টানা চার দিন ধরে বর্শা, তলোয়ার ও ক্রসবোর তীরে উপত্যকা রঞ্জিত হয়ে ওঠে, কিন্তু কোনো পক্ষই শত্রুর মূল ব্যূহ ভাঙতে সক্ষম হয়নি।',
              'তাং বাহিনীর ঘন বর্শা-প্রাচীরের সামনে সরাসরি ধাক্কা দিয়ে সৈন্যক্ষয় না করে অভিজ্ঞ সেনাপতি যিয়াদ ইবনে সালিহ ধৈর্যের অসাধারণ পরিচয় দেন। তিনি পালাক্রমে ছোট ছোট অশ্বারোহী স্কোয়াড্রন পাঠিয়ে চীনা সেনাদলকে সারাদিন ব্যস্ত ও অবসাদগ্রস্ত করে রাখেন।',
              'একই সাথে রণক্ষেত্রের আড়ালে চলে নিখুঁত কূটনীতি। তাং বাহিনীর পেছনে মোতায়েন থাকা কারলুক তুর্কিরা জেনারেল গাও শিয়ানঝির উদ্ধত আচরণ ও বঞ্চনায় আগে থেকেই ক্ষুব্ধ ছিল; যিয়াদ ইবনে সালিহ গোপন দূতের মাধ্যমে কারলুক নেতাদের সাথে যোগাযোগ করে মুসলিমদের পক্ষাবলম্বনের মৈত্রী চূড়ান্ত করেন।',
            ],
            pointsEn: [
              'In the July heat of Dhu al-Hijjah 133 AH (751 CE), battle joined in earnest around Atlakh on the Talas plain. For four exhausting days, arrows darkened the skies and horsemen probed every seam, yet neither side broke the other’s main line.',
              'Refusing to waste his cavalry in reckless frontal slaughter against intact Tang pikes, Ziyad ibn Salih exercised iron patience—rotating fresh squadrons to harass and wear down the Chinese formations day after day.',
              'Behind the clash of arms ran decisive diplomacy. Knowing the Karluk Turks guarding Gao’s rear resented Tang arrogance and earlier broken promises, Ziyad’s envoys quietly coordinated a timed alliance with the Karluk chieftains.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ; নিউ বুক অব তাং',
            sourceEn: 'Al-Kamil fit-Tarikh; New Book of Tang',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'পঞ্চম দিনে কারলুক তুর্কিদের পক্ষত্যাগ ও তাং বাহিনীর ধ্বংস',
        titleEn: 'Day 5 — Karluk Defection & Shattering of the Tang Army',
        events: [
          {
            titleBn: 'কারলুক তুর্কিদের পেছন থেকে আক্রমণ ও সাঁড়াশি ফাঁদ',
            titleEn: 'Karluks Switch Sides & Strike the Tang Rear',
            subtitleBn: 'পঞ্চম দিনের অপ্রত্যাশিত বিদ্রোহ ও যিয়াদ ইবনে সালিহ-এর সম্মুখ চার্জে চীনা ব্যূহ অবরুদ্ধ',
            subtitleEn: 'A Coordinated Karluk Revolt in the Rear and Frontal Cavalry Charge Crush Tang Lines',
            pointsBn: [
              'যুদ্ধের পঞ্চম দিনে (জুলাই ৭৫১) নির্ধারিত মুহূর্তে ঘটে সেই নাটকীয় মোড়। তাং বাহিনীর পেছনে রক্ষীর দায়িত্বে থাকা কারলুক তুর্কি অশ্বারোহীরা চীনা আধিপত্যের বিরুদ্ধে প্রকাশ্যে বিদ্রোহ ঘোষণা করে আব্বাসীয় শিবিরের সাথে হাত মেলায় এবং আচমকা প্রবল বেগে তাং বাহিনীর অরক্ষিত পেছন দিক থেকে ঝাঁপিয়ে পড়ে।',
              'পেছন থেকে কারলুকদের হঠাৎ বজ্রাঘাতের সংকেত পাওয়ামাত্রই সেনাপতি যিয়াদ ইবনে সালিহ আর এক মুহূর্তও বিলম্ব করেননি। তিনি তাঁর সম্পূর্ণ ভারী ও হালকা মুসলিম অশ্বারোহী বাহিনী নিয়ে ‘আল্লাহু আকবার’ ধ্বনি তুলে সামনে থেকে সর্বশক্তিতে চূড়ান্ত চার্জ পরিচালনা করেন।',
              'চার দিন ধরে ক্লান্ত তাং বাহিনী সামনে আব্বাসীয় তলোয়ার আর পেছনে কারলুক বর্শার মধ্যবর্তী এক ভয়ংকর সাঁড়াশি ফাঁদে আটকা পড়ে যায়। নিজেদের পেছনের পথ রুদ্ধ হয়ে যাওয়ায় চীনা পদাতিকদের সুশৃঙ্খল ফর্মেশন মুহূর্তের মধ্যেই ভেঙে টুকরো টুকরো হয়ে যায়।',
            ],
            pointsEn: [
              'On the fifth day of battle came the thunderous turning point. Stationed behind the Tang lines, the Karluk Turkic horsemen threw off imperial service, declared for the Abbasids, and slammed violently into the exposed Chinese rear.',
              'Catching the signal immediately, Ziyad ibn Salih unleashed his full weight of Arab and Khorasani cavalry in a devastating frontal charge across the Talas valley.',
              'Exhausted after four days of relentless pressure, the Tang army found itself trapped in an inescapable vise between Abbasid lances ahead and Karluk sabers behind. Their famed shield-and-crossbow cohesion shattered on the spot.',
            ],
            sourceBn: 'জিজি তংজিয়ান; আল-কামিল ফিত-তারীখ, খণ্ড ৫',
            sourceEn: 'Zizhi Tongjian; Al-Kamil fit-Tarikh, Vol. 5',
          },
          {
            titleBn: 'তাং বাহিনীর সম্পূর্ণ বিপর্যয় ও গাও শিয়ানঝির পলায়ন',
            titleEn: 'Total Tang Rout & Flight of Gao Xianzhi',
            subtitleBn: '২০ হাজার সৈন্য ও কারিগর বন্দী এবং সেনাপতি গাও শিয়ানঝির রাতের আঁধারে পলায়ন',
            subtitleEn: 'With Nearly 20,000 Captured, General Gao Xianzhi Flees Nightward with Remnants',
            pointsBn: [
              'সাঁড়াশি ঘেরাওয়ের ভেতরে পড়ে তাং বাহিনীর প্রতিরোধ সম্পূর্ণরূপে ধসে পড়ে। আব্বাসীয় এবং চীনা উভয় ঐতিহাসিক সূত্রই স্বীকার করেছে—তালাস উপত্যকায় তাং সাম্রাজ্য তাদের ইতিহাসের অন্যতম শোচনীয় সামরিক বিপর্যয়ের সম্মুখীন হয়। হাজার হাজার চীনা সৈন্য রণাঙ্গনে ও তালাস নদীর তীরে নিহত হয়।',
              'ইবনে আসীরের বর্ণনামতে প্রায় ২০ হাজার তাং সৈন্য ও অসংখ্য দক্ষ কারিগর-শিল্পী মুসলিম বাহিনীর হাতে বন্দী হন এবং বিপুল সমরাস্ত্র, ঘোড়া ও রসদ আব্বাসীয়দের হস্তগত হয়।',
              'জেনারেল গাও শিয়ানঝি তার উপ-সেনাপতি লি সিইয়ে-কে নিয়ে পাহাড়ি সংকীর্ণ পথ ধরে নিজেদের সৈন্যদের ওপর দিয়েই পথ করে রাতের অন্ধকারে মাত্র এক-দুই হাজার সৈন্যসহ কোনোমতে প্রাণ নিয়ে পূর্বে পালিয়ে যেতে সক্ষম হয়।',
            ],
            pointsEn: [
              'Caught in the crossfire, Tang resistance collapsed completely. Both Arab chroniclers and Tang dynastic annals record a catastrophic defeat along the banks of the Talas, where thousands of imperial troops perished.',
              'According to Ibn al-Athir, roughly 20,000 Chinese soldiers and accompanying artisans fell captive into Abbasid hands alongside immense stores of arms and mounts.',
              'General Gao Xianzhi, aided by his lieutenant Li Siye carving a bloody path through narrow mountain passes at night, barely escaped eastward toward Kuqa with a tiny fraction of his once-proud army.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৫, পৃ. ৪৪৯; ওল্ড বুক অব তাং',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 5, p. 449; Old Book of Tang',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'সমরকন্দে কাগজ তৈরির বিপ্লব — মানবসভ্যতার মোড় পরিবর্তন',
        titleEn: 'The Papermaking Revolution in Samarkand',
        events: [
          {
            titleBn: 'চীনা কারিগরদের মাধ্যমে সমরকন্দে কাগজের কারখানা স্থাপন',
            titleEn: 'Chinese Papermakers Establish Mills in Samarkand',
            subtitleBn: 'যুদ্ধবন্দীদের সম্মানজনক কর্মসংস্থান ও চীন-বহির্ভূত বিশ্বে প্রথম কাগজ উৎপাদনের সূচনা',
            subtitleEn: 'Honorable Treatment of Captured Chinese Artisans Births Samarkand’s Paper Industry',
            pointsBn: [
              'তালাসের যুদ্ধ কেবল একটি সামরিক বিজয় ছিল না, এটি ছিল মানবসভ্যতার জ্ঞান-বিজ্ঞান ও সাংস্কৃতিক ইতিহাসের অন্যতম বড় মোড়-পরিবর্তনকারী ঘটনা। ইমাম সাআলাবী ও ইবনে নাদিমের বর্ণনামতে, তালাসে বন্দী হয়ে আসা চীনা নাগরিকদের মধ্যে বেশ কয়েকজন অত্যন্ত দক্ষ কারিগর ছিলেন, যাঁরা শতাব্দীর পর শতাব্দী ধরে চীনে অতি গোপনে সংরক্ষিত ‘কাগজ তৈরির কৌশল’ জানতেন।',
              'ইসলামী যুদ্ধনীতির উদারতা অনুযায়ী আব্বাসীয় শাসকেরা এই কারিগরদের দাস হিসেবে নির্যাতন না করে সমরকন্দে অত্যন্ত সম্মানজনক কর্মসংস্থান ও মর্যাদা প্রদান করেন। কৃতজ্ঞ চীনা কারিগরেরা সমরকন্দের প্রবহমান খাল ও শণ-তুলা ব্যবহার করে সেখানেই তৈরি করেন চীন-বহির্ভূত বিশ্বের প্রথম বৃহৎ কাগজ কল।',
              'তদানীন্তন কালে চামড়ার পার্চমেন্ট ছিল ভয়ংকর ব্যয়বহুল আর মিসরীয় প্যাপিরাস ছিল সহজেই ভেঙে যাওয়ার মতো ভঙ্গুর। সমরকন্দের নতুন কাগজ (‘কাগযে সমরকন্দি’) ছিল পাতলা, মসৃণ, টেকসই ও সুলভ—যা অচিরেই গোটা ইসলামী বিশ্বে জ্ঞানচর্চার নীরব বিপ্লব ঘটিয়ে দেয়।',
            ],
            pointsEn: [
              'Talas was far more than a frontier battle; it became a hinge of global intellectual history. As recorded by al-Tha’alibi and Ibn al-Nadim, among the captives brought back from Talas were master artisans skilled in papermaking—an invention Imperial China had guarded for centuries.',
              'Rather than condemning the craftsmen to harsh servitude, Abbasid administrators in Samarkand honored their expertise and established workshops along the city’s flowing canals using local linen and hemp fibers.',
              'Where parchment demanded costly animal skins and Egyptian papyrus cracked with age, smooth, durable Samarkand paper transformed the economics of writing and launched an unprecedented publishing revolution across the Islamic world.',
            ],
            sourceBn: 'লাতায়েফুল মাআরিফ — সাআলাবী; আল-ফিহরিস্ত — ইবনে নাদিম',
            sourceEn: 'Lata’if al-Ma’arif — Al-Tha’alibi; Al-Fihrist — Ibn al-Nadim',
          },
          {
            titleBn: 'বাগদাদ, কায়রো ও আন্দালুস হয়ে সমগ্র বিশ্বে জ্ঞান-বিপ্লব',
            titleEn: 'Igniting the Islamic Golden Age & Global Literacy',
            subtitleBn: 'বাইতুল হিকমাহ, হাদিস-তাফসীর সংকলন ও মুসলিম স্পেনের হাত ধরে ইউরোপে কাগজের যাত্রা',
            subtitleEn: 'From Baghdad’s House of Wisdom to Cordoba and Europe, Samarkand Paper Ignites a Learning Boom',
            pointsBn: [
              'সমরকন্দের কারখানা থেকে কাগজ তৈরির প্রযুক্তি ঝড়ের বেগে ছড়িয়ে পড়ে সমগ্র মুসলিম খিলাফতে। খলিফা হারুনুর রশীদের শাসনামলে উজির ফজল ইবনে ইয়াহিয়া ৭৯৪ খ্রিস্টাব্দে বাগদাদে রাষ্ট্রীয় কাগজের কল স্থাপন করেন এবং সরকারি দপ্তরে পার্চমেন্টের বদলে কেবল কাগজ ব্যবহারের নির্দেশ দেন।',
              'অতঃপর দামেস্ক, কায়রো, তিউনিসের কায়রাওয়ান, মরক্কোর ফেজ এবং সবশেষে আল-আন্দালুসের জাটিভা ও কর্ডোভায় শত শত কাগজ-কল গড়ে ওঠে। কাগজ সহজলভ্য হওয়াতেই বাগদাদের ‘বাইতুল হিকমাহ’-তে গ্রিক, সংস্কৃত ও ফারসি বিজ্ঞান গ্রন্থগুলো অনূদিত হয় এবং ইমাম বুখারী, মুসলিম, তাবারী ও ইবনে সীনার মতো মনীষীদের বিশাল গ্রন্থাবলি লেখা ও সংরক্ষণ করা সম্ভব হয়।',
              'মুসলিম স্পেন ও সিসিলির মাধ্যমেই একাদশ-দ্বাদশ শতাব্দীতে কাগজ সর্বপ্রথম খ্রিস্টান ইউরোপে প্রবেশ করে—যা ছাড়া পরবর্তীকালে গুটেনবার্গের ছাপাখানা ও ইউরোপীয় রেনেসাঁস কল্পনাই করা যেত না।',
            ],
            pointsEn: [
              'From Samarkand, papermaking swept west across the Caliphate at astonishing speed. Under Caliph Harun al-Rashid, Vizier al-Fadl ibn Yahya opened Baghdad’s state paper mill in 794 CE and mandated paper for imperial chanceries.',
              'Soon paper mills flourished in Damascus, Cairo, Kairouan, Fez, and Cordoba and Xativa in Al-Andalus. Affordable paper directly enabled Baghdad’s House of Wisdom, vast manuscript libraries, and the meticulous preservation of Hadith collections, Qur’anic exegesis, medicine, and algebra.',
              'Centuries later, paper passed from Muslim Spain and Sicily into Latin Europe—laying the indispensable material foundation for printing presses and the European Renaissance.',
            ],
            sourceBn: 'লাতায়েফুল মাআরিফ; ইতিহাসবিদ জোনাথন ব্লুম (Paper Before Print)',
            sourceEn: 'Lata’if al-Ma’arif; Classical & Cultural Histories',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'মধ্য এশিয়ায় ইসলামের স্থায়ী শিকড় ও তুর্কি জাতির ইসলাম গ্রহণ',
        titleEn: 'Permanent Islamization of Central Asia & Turkic Peoples',
        events: [
          {
            titleBn: 'চীনের পশ্চিমমুখী সম্প্রসারণের স্থায়ী অবসান',
            titleEn: 'Permanent Halt to Tang Westward Expansion',
            subtitleBn: 'আন লুশান বিদ্রোহ ও তাং সাম্রাজ্যের পশ্চাদপসরণ; সমরকন্দ-বুখারায় ইসলামী সভ্যতার স্থায়ী ভিত্তি',
            subtitleEn: 'After Talas and the An Lushan Rebellion, Tang Imperial Power Retreats Permanently from Transoxiana',
            pointsBn: [
              'তালাস নদীর যুদ্ধে শোচনীয় পরাজয় মধ্য এশিয়ায় চীনা সাম্রাজ্যের সামরিক মর্যাদা ও আধিপত্যে চূড়ান্ত আঘাত হানে। যদিও তাং সম্রাট প্রথমে আরেকটি অভিযানের কথা ভেবেছিলেন, কিন্তু এর মাত্র চার বছর পর ৭৫৫ খ্রিস্টাব্দে চীনে ‘আন লুশান বিদ্রোহ’ নামে এক ভয়াবহ গৃহযুদ্ধ শুরু হলে তাং সাম্রাজ্য ভেতর থেকে ভেঙে পড়ে এবং খোদ খলিফা আল-মানসূরের সাহায্য প্রার্থনা করতে বাধ্য হয়।',
              'ফলে মধ্য এশিয়ার ওপর চীনের পশ্চিমমুখী সম্প্রসারণ চিরতরে থেমে যায় এবং আর কোনো চীনা রাজবংশ আগামী হাজার বছরেও মা ওয়ারাউন-নাহার অঞ্চলে আরবদের মতো আধিপত্য বিস্তার করতে পারেনি।',
              'এর ফলে সমরকন্দ, বুখারা, ফারগানা, মারভ ও তাশখন্দের বিস্তীর্ণ ও উর্বর অঞ্চল চিরস্থায়ীভাবে ইসলামী খিলাফতের নিরাপদ অংশে পরিণত হয় এবং স্থানীয় জনগণ দলে দলে ইসলামের সুশীতল ছায়ায় আশ্রয় নিতে থাকে।',
            ],
            pointsEn: [
              'Defeat at Talas dealt a fatal blow to Tang prestige across Central Asia. Though imperial planners briefly considered a counterstrike, the devastating An Lushan Rebellion erupted inside China four years later (755 CE), shattering Tang power and even prompting the emperor to request Abbasid auxiliaries.',
              'Chinese military expansion west of the Tian Shan ended permanently; for over a millennium afterward, no Chinese dynasty projected imperial armies across Transoxiana.',
              'Secured from eastern threats, Samarkand, Bukhara, Fergana, Merv, and Tashkent became lasting pillars of the Islamic world, where Islam took deep, unshakable root.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ; তারীখে বুখারা — নারশাখী',
            sourceEn: 'Al-Kamil fit-Tarikh; Tarikh-i-Bukhara — Narshakhi',
          },
          {
            titleBn: 'ইমাম বুখারী, ইবনে সীনা ও আল-খারেজমীর জন্মভূমি ও তুর্কিদের ইসলাম গ্রহণ',
            titleEn: 'Cradle of Imam Bukhari, Ibn Sina & Conversion of Turks',
            subtitleBn: 'তালাসের তুর্কি মৈত্রী থেকে মুসলিম উম্মাহর শ্রেষ্ঠ হাদিস-বিজ্ঞানীদের উদ্ভব ও তুর্কি যুগের সূচনা',
            subtitleEn: 'From Karluk Turkic Conversion to Imam Bukhari, Ibn Sina, and al-Khwarizmi—Talas Shapes Islamic Civilization',
            pointsBn: [
              'তালাস প্রান্তরে মুসলিম বাহিনীর সাথে কাঁধে কাঁধ মিলিয়ে লড়াই করা কারলুক তুর্কিদের জন্য এই যুদ্ধ ছিল হেদায়েতের দরজা। মুসলিম চরিত্র, ইনসাফ ও ভ্রাতৃত্ববোধে মুগ্ধ হয়ে তারা ধীরে ধীরে ইসলামের প্রতি আকৃষ্ট হয় এবং পরবর্তী দুই শতাব্দীর মধ্যে কারলুক ও অন্যান্য তুর্কি গোত্রগুলো গণহারে ইসলাম গ্রহণ করে মধ্য এশিয়ার প্রথম বৃহৎ মুসলিম তুর্কি ‘কারাখানিদ’ রাষ্ট্র প্রতিষ্ঠা করে।',
              'তুর্কি জাতির এই ইসলাম গ্রহণ বিশ্ব-ইতিহাসের গতিপথ বদলে দেয়—যার ধারাবাহিকতায় পরবর্তীতে সেলজুক, গজনভি ও উসমানীয় খিলাফতের মতো মহাপ্রতাপশালী ইসলামী শক্তির আবির্ভাব ঘটে।',
              'আর তালাস বিজয়ে সুরক্ষিত এই মা ওয়ারাউন-নাহারের মাটি থেকেই জন্ম নেন হাদিস ও জ্ঞান-বিজ্ঞানের সর্বকালের শ্রেষ্ঠ নক্ষত্রেরা: ইমাম মুহাম্মদ ইবনে ইসমাইল আল-বুখারী, ইমাম তিরমিযী, ইমাম দারিমী, বীজগণিতের জনক আল-খারেজমী, মহাকাশবিজ্ঞানী আল-ফারগানী, বিশ্বকোষবিদ আল-বিরুনী এবং চিকিৎসাবিজ্ঞানের সম্রাট ইবনে সীনা।',
            ],
            pointsEn: [
              'For the Karluk Turks who fought alongside Ziyad ibn Salih at Talas, shared victory opened the door to faith. Drawn by Muslim justice, brotherhood, and scholarship, the Karluks and neighboring Turkic confederations gradually embraced Islam and later founded the great Karakhanid state—heralding centuries of Seljuk and Ottoman leadership.',
              'The long peace secured in Transoxiana after Talas blossomed into one of the most brilliant intellectual golden ages in human history.',
              'From these very cities of Bukhara, Samarkand, Tirmidh, and Khwarazm sprang timeless giants of faith and science: Imam al-Bukhari, Imam al-Tirmidhi, algebra pioneer al-Khwarizmi, polymath al-Biruni, and master physician Ibn Sina.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া; তারীখুল ইসলাম — ইমাম যাহাবী',
            sourceEn: 'Al-Bidayah wan-Nihayah; Tarikh al-Islam — Al-Dhahabi',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 25. CONQUEST OF AMORIUM (রমজান ২২৩ হিজরি / আগস্ট ৮৩৮ খ্রি.)
  // =========================================================================
  amorium: buildWarBundle({
    warId: 'amorium',
    datePlaceBn: 'রমজান ২২৩ হিজরি (আগস্ট ৮৩৮ খ্রি.) · আম্মুরিয়া (আমোরিয়াম), আনাতোলিয়া (তুরস্ক)',
    datePlaceEn: 'Ramadan 223 AH (Aug 838 CE) · Amorium, Anatolia (Modern Turkey)',
    battleShortBn: 'আম্মুরিয়ার যুদ্ধ',
    battleShortEn: 'Conquest of Amorium',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'যিবাট্রা ধ্বংস ও বন্দী মুসলিম নারীর “ওয়া মুতাসিমাহ!” আর্তনাদ',
        titleEn: 'Sack of Zibatra & the Famous Cry "Wa Mu’tasimah!"',
        events: [
          {
            titleBn: 'বাইজেন্টাইন সম্রাট থিওফিলাসের সীমান্ত শহর যিবাট্রায় নৃশংস হামলা',
            titleEn: 'Emperor Theophilos Destroys Zibatra',
            subtitleBn: 'খলিফার নানার শহরের পতন, নির্মম হত্যাযজ্ঞ ও নির্যাতিত হাশেমি মুসলিম নারীর মর্মস্পর্শী ফরিয়াদ',
            subtitleEn: 'Brutal Byzantine Raid on Zibatra Prompts a Captive Woman’s Historic Cry for Rescue',
            pointsBn: [
              '২২২ হিজরিতে (৮৩৭ খ্রি.) আব্বাসীয় বাহিনী যখন ইরানের বাবাক খুররামী বিদ্রোহ দমনে ব্যস্ত ছিল, সেই সুযোগে বাইজেন্টাইন সম্রাট থিওফিলাস প্রতারণামূলকভাবে আব্বাসীয় সীমান্তের অরক্ষিত শহর যিবাট্রার (যা ছিল খলিফা মু’তাসিমের মায়ের জন্মস্থান) ওপর বর্বরোচিত হামলা চালায়।',
              'সম্রাটের সৈন্যরা শহরটি সম্পূর্ণ ধ্বংসস্তূপে পরিণত করে, অগণিত নিরপরাধ পুরুষকে হত্যা করে এবং বহু মুসলিম নারী ও শিশুদের হাত-পা বেঁধে দাস হিসেবে আনাতোলিয়ায় ধরে নিয়ে যায়।',
              'বন্দিনী মুসলিম নারীদের মধ্যে এক সম্মানিতা হাশেমি বংশের নারী রোমান সৈন্যের হাতে লাঞ্ছিত ও প্রহৃত হয়ে অসহায় অবস্থায় আকাশের দিকে মুখ তুলে আর্তনাদ করে ওঠেন: “ওয়া মু’তাসিমাহ!”—অর্থাৎ “হে খলিফা মু’তাসিম, আমাকে উদ্ধার করো!”',
            ],
            pointsEn: [
              'While Abbasid armies were tied down crushing Babak’s rebellion in 222 AH (837 CE), Byzantine Emperor Theophilos treacherously raided the lightly defended frontier town of Zibatra—ancestral home of Caliph al-Mu’tasim’s mother.',
              'Imperial forces razed the town, massacred menfolk, and marched off countless Muslim women and children in chains into Anatolia.',
              'During the abuse of captives, a noble Hashimi woman struck in humiliation lifted her eyes skyward and cried out: "Wa Mu’tasimah!"—"O Caliph Mu’tasim, come rescue me!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৯, পৃ. ৫৫; আল-কামিল ফিত-তারীখ, খণ্ড ৬',
            sourceEn: 'Tarikh al-Tabari, Vol. 9, p. 55; Al-Kamil fit-Tarikh, Vol. 6',
          },
          {
            titleBn: 'খলিফা মু’তাসিমের “লাব্বাইক!” ঘোষণা ও আম্মুরিয়া লক্ষ্য নির্ধারণ',
            titleEn: 'Caliph al-Mu’tasim Responds "Labbaik!" & Targets Amorium',
            subtitleBn: 'এক নারীর আর্তনাদে সামাররার রাজদরবার ত্যাগ ও রোমান সাম্রাজ্যের প্রাণকেন্দ্র আম্মুরিয়া নির্বাচন',
            subtitleEn: 'Leaping From His Throne, the Caliph Answers "I Come!" and Aims at the Imperial Birthplace',
            pointsBn: [
              'কোনোভাবে মুক্তি পাওয়া এক ব্যক্তি সামাররায় গিয়ে যখন খলিফা মু’তাসিম বিল্লাহর দরবারে সেই বন্দী নারীর মর্মভেদী “ওয়া মু’তাসিমাহ!” ফরিয়াদের কথা জানালেন, তখন খলিফার মুখমণ্ডল ক্রোধ ও বেদনায় লাল হয়ে উঠল।',
              'তিনি মুহূর্তেই হাতের পানপাত্র রেখে সিংহাসন থেকে দাঁড়িয়ে গেলেন এবং সেই নির্যাতিতা নারীর উদ্দেশ্যে বজ্রকণ্ঠে সাড়া দিলেন: “লাব্বাইক, লাব্বাইক!” (বোন, আমি উপস্থিত হয়েছি, আমি তোমার ডাকে সাড়া দিলাম!)।',
              'তখন তিনি উপদেষ্টাদের ডেকে প্রশ্ন করেন: “রোমানদের কাছে সবচেয়ে সুরক্ষিত, অভিজাত ও মর্যাদাপূর্ণ নগরী কোনটি?” সবাই উত্তর দিল—‘আম্মুরিয়া’ (আমোরিয়াম), যা ছিল সম্রাট থিওফিলাসের নিজের পিতৃভূমি ও আমোরিয়ান রাজবংশের হৃৎপিণ্ড; খলিফা শপথ নিলেন যিবাট্রার জবাব আম্মুরিয়া জয়ের মাধ্যমেই দেওয়া হবে।',
            ],
            pointsEn: [
              'When a freed messenger reached Samarra and recounted the captive woman’s agonizing cry, Caliph al-Mu’tasim’s face flushed with righteous resolve.',
              'Setting down his cup immediately, he rose and shouted across the hall toward Anatolia: "Labbaik, Labbaik!"—"I am here! I answer your call!"',
              'Asking which Byzantine city stood highest in honor and strength, he was told Amorium—ancestral stronghold of Emperor Theophilos’s own dynasty—and vowed to strike directly at its gates.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৬, পৃ. ৪৮০; তারীখুল খুলাফা — সুয়ূতী',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 6, p. 480; Tarikh al-Khulafa — Al-Suyuti',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'তিন ধারার মহা-অভিযান ও আনযেনের যুদ্ধে সম্রাট থিওফিলাসের পরাজয়',
        titleEn: 'Three-Pronged Invasion & Victory at Battle of Anzen',
        events: [
          {
            titleBn: 'আব্বাসীয় বাহিনীর অভূতপূর্ব সুসজ্জিত অভিযান',
            titleEn: 'Massive, Meticulously Equipped Abbasid Expedition',
            subtitleBn: '৮০ হাজার সৈন্য, ৩০ হাজার ভারবাহী পশু ও আম্মুরিয়ার নাম-খোদাই ঢালসহ আনাতোলিয়া প্রবেশ',
            subtitleEn: '80,000 Regulars With Shields Stamped "Amorium" March Into Anatolia in Two Converging Pincers',
            pointsBn: [
              'খলিফা মু’তাসিম ইতিহাসের অন্যতম সুশৃঙ্খল ও সুসজ্জিত সামরিক বাহিনী প্রস্তুত করেন—প্রায় ৮০ হাজার (অনেক সূত্রে আরও বেশি) সৈন্য, ৩০ হাজার খচ্চর-উট, মিনজানিক (পাথর নিক্ষেপক), চলন্ত টাওয়ার, পানির মশক এবং পর্যাপ্ত চিকিৎসক দল নিয়ে ২২৩ হিজরিতে তিনি আনাতোলিয়ায় প্রবেশ করেন।',
              'অটুট সংকল্পের নিদর্শন হিসেবে খলিফা নির্দেশ দিয়েছিলেন প্রত্যেক সৈন্যের পতাকা ও ঢালের ওপর যেন “আম্মুরিয়া” নামটি খোদাই করে লেখা থাকে, যেন কেউ লক্ষ্য ভুলে না যায়।',
              'কৌশলগত কারণে তিনি বাহিনীকে দুই-তিনটি বিশাল ধারায় বিভক্ত করেন—উত্তর পথ দিয়ে অভিজ্ঞ সেনাপতি আফশিনের অধীনে ৩০ হাজার সৈন্য এবং দক্ষিণ দিক দিয়ে আশনাস ও খলিফা নিজে আঙ্কারার দিকে অগ্রসর হন, যাতে উভয়ে গিয়ে আম্মুরিয়ায় মিলিত হতে পারেন।',
            ],
            pointsEn: [
              'Al-Mu’tasim assembled one of the best-provisioned armies of the medieval era: ~80,000 troops, 30,000 pack beasts, siege engines, engineers, and medical corps.',
              'To seal their shared resolve, every regiment stamped the name "Amorium" onto its shields and banners as they crossed the Taurus Mountains in 223 AH.',
              'Dividing into coordinated pincers, General Afshin drove north via Armenia with 30,000 cavalry while Ashnas and the Caliph marched centrally through Ankara to converge on Amorium.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৯, পৃ. ৫৮–৬০; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 9, pp. 58–60; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'আনযেনের (দাযিমন) যুদ্ধে আফশিনের কাছে সম্রাট থিওফিলাসের শোচনীয় হার',
            titleEn: 'Afshin Defeats Emperor Theophilos at Anzen',
            subtitleBn: 'তুর্কি অশ্বারোহী ও তীরন্দাজদের পাল্টা আঘাতে সম্রাটের প্রাণভয়ে পলায়ন ও আঙ্কারা বিজয়',
            subtitleEn: 'Abbasid Horse-Archers Rout the Imperial Field Army at Anzen, Leaving Amorium Exposed',
            pointsBn: [
              'আব্বাসীয়দের দুই ধারার অগ্রযাত্রা রুখতে সম্রাট থিওফিলাস নিজেই বিশাল সাম্রাজ্যিক বাহিনী নিয়ে উত্তর দিকের আফশিনের অপেক্ষাকৃত ছোট সেনাদলকে আগে ধ্বংস করার জন্য আনযেনের (দাযিমন) প্রান্তরে ঝাঁপিয়ে পড়ে।',
              '২২ জুলাই ৮৩৮-এ ভোরের প্রবল আক্রমণে বাইজেন্টাইনরা আফশিনের বাহিনীর প্রথম সারিকে কিছুটা পেছনে ঠেলে দিলেও আফশিনের অধীনস্থ দুর্ধর্ষ তুর্কি অশ্বারোহী তীরন্দাজরা পাহাড়ের ঢালে ঘুরে দাঁড়িয়ে সম্রাটের বাহিনীর ওপর বৃষ্টির মতো তীর নিক্ষেপ শুরু করে।',
              'সম্মুখ-পশ্চাৎ তীরের আঘাতে বাইজেন্টাইনরা ছত্রভঙ্গ হয়ে পড়ে—খোদ সম্রাট থিওফিলাস মাত্র ২ হাজার রক্ষী নিয়ে একটি টিলায় অবরুদ্ধ হয়ে প্রচণ্ড বৃষ্টির রাতের আঁধারে কোনোমতে প্রাণ নিয়ে কনস্টান্টিনোপলে পালিয়ে যায়; এদিকে খলিফা আঙ্কারা জয় করে সব বাহিনী নিয়ে আম্মুরিয়া ঘিরে ধরেন।',
            ],
            pointsEn: [
              'Seeking to defeat the pincers separately, Emperor Theophilos hurled his imperial army against Afshin’s northern corps on the plain of Anzen (22 July 838).',
              'Initial Byzantine fury pushed Afshin’s vanguard back until his crack Turkic horse-archers rallied on high ground and unleashed deadly, unceasing volleys into the imperial ranks.',
              'Surrounded on a hilltop as night rain fell, Theophilos barely escaped captivity and fled toward Constantinople, allowing the united Abbasid corps to secure Ankara and march straight on Amorium.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৯, পৃ. ৬১–৬৩; বাইজেন্টাইন ক্রনিকলস',
            sourceEn: 'Tarikh al-Tabari, Vol. 9, pp. 61–63; Byzantine Chronicles',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'আম্মুরিয়ার দুর্ভেদ্য প্রাচীর অবরোধ ও দুর্বল অংশ শনাক্তকরণ',
        titleEn: 'Siege of Amorium’s 44 Towers & Finding the Weak Wall',
        events: [
          {
            titleBn: '৪৪টি বিশাল বুরুজ ও গভীর পরিখার বিরুদ্ধে অবরোধ শুরু',
            titleEn: 'Besieging 44 Towers and a Deep Water Moat',
            subtitleBn: 'জ্যোতিষীদের অশুভ ভবিষ্যদ্বাণী প্রত্যাখ্যান করে রমজানে আল্লাহর ওপর তাওয়াক্কুল রেখে অবরোধ',
            subtitleEn: 'Dismissing Astrologers’ Warnings, the Caliph Trusts Allah and Encircles 44 Towers',
            pointsBn: [
              '৬ রমজান ২২৩ হিজরি (১ আগস্ট ৮৩৮) খলিফা মু’তাসিম তিনটি সম্মিলিত বাহিনীসহ ৪৪টি বিশাল বুরুজ ও গভীর জল-পরিখা বেষ্টিত বাইজেন্টাইন সাম্রাজ্যের অন্যতম অজেয় দুর্গনগরী আম্মুরিয়া চারদিক থেকে অবরোধ করেন।',
              'অভিযানের শুরু থেকেই বাগদাদ ও বাইজেন্টাইন জ্যোতিষীরা নক্ষত্র গণনা করে ভবিষ্যদ্বাণী করেছিল যে “আঙুর ও ডুমুর পাকার মৌসুমের আগে আম্মুরিয়া জয় অসম্ভব, বরং আক্রমণকারীর ধ্বংস অনিবার্য।”',
              'কিন্তু ঈমানদীপ্ত খলিফা মু’তাসিম জ্যোতিষীদের সমস্ত কুসংস্কার পায়ে দলে দিয়ে বলেন, “জয়ের মালিক নক্ষত্র নয়, বরং মহান আল্লাহ!”—তিনি রমজানের রোজার কষ্ট সত্ত্বেও প্রতিরক্ষা-টাওয়ারগুলো সেনাপতিদের মধ্যে ভাগ করে দিয়ে অবরোধ প্রচণ্ড জোরদার করেন।',
            ],
            pointsEn: [
              'On 6 Ramadan 223 AH (1 Aug 838), the converged Abbasid divisions laid siege to Amorium’s legendary double walls, 44 massive towers, and wide water moat.',
              'Court astrologers had warned loudly that star alignments forbade success before harvest, prophesying ruin if the Caliph marched.',
              'Spurning superstition outright, al-Mu’tasim declared victory belonged to Allah alone, dividing the perimeter towers methodically among Ashnas, Afshin, and his own guards.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৯, পৃ. ৬৫; দিওয়ানে আবু তাম্মাম',
            sourceEn: 'Tarikh al-Tabari, Vol. 9, p. 65; Diwan of Abu Tammam',
          },
          {
            titleBn: 'বন্যার পানিতে দুর্বল প্রাচীর শনাক্ত ও ভেড়ার চামড়ার বস্তা দিয়ে পরিখা ভরাট',
            titleEn: 'Identifying the Flood-Weakened Section & Filling the Moat',
            subtitleBn: 'প্রাচীরের কাঁচা মেরামত-অংশ খুঁজে বের করে মিনজানিকের গোলাবর্ষণ ও পরিখা পার হওয়ার পথ তৈরি',
            subtitleEn: 'Inside Intelligence Pinpoints a Patched Wall as Earth-Filled Skins Bridge the Moat',
            pointsBn: [
              'আম্মুরিয়ার সুদৃঢ় ও প্রশস্ত পাথরের প্রাচীর ছিল অত্যন্ত মজবুত; সাধারণ মিনজানিকের পাথরে সহজে তার গায়ে আঁচড় লাগছিল না, তবে বুদ্ধিমত্তার এক ঘটনায় খেলার মোড় ঘুরে যায়।',
              'শহরের ভেতর থেকে পালিয়ে আসা একজন সাবেক মুসলিম বন্দী (যিনি স্থানীয়ভাবে বসবাস করে ইসলাম গ্রহণ করেছিলেন) খলিফাকে গোপনে দেখিয়ে দেন যে, শহরের এক অংশে প্রবল বন্যার ধসে পাথরের দেয়াল ভেঙে গিয়েছিল এবং সম্রাট আগমনের আগে কেবল সরু ইট দিয়ে তাড়াহুড়ো করে তা মেরামত করা হয়েছে।',
              'খলিফা তৎক্ষণাৎ সমস্ত ভারী মিনজানিক ওই একটি নির্দিষ্ট বিন্দুতে কেন্দ্রীভূত করার নির্দেশ দেন এবং সৈন্যদের খাবার জন্য জবাই করা হাজার হাজার ভেড়ার চামড়ায় মাটি ও বালি ভরে প্রশস্ত পরিখাটি ভরাট করে চলন্ত অবরোধ-টাওয়ার (দাব্বাবাহ) সরাসরি প্রাচীরের গোড়ায় এগিয়ে নেন।',
            ],
            pointsEn: [
              'Amorium’s thick masonry walls initially resisted scattered catapult bombardment until a decisive tip reached the Caliph’s tent.',
              'A former Muslim prisoner living inside slipped out and pointed to a wall section recently collapsed by heavy floods and hastily patched only with superficial facing stones.',
              'Al-Mu’tasim immediately concentrated every heavy trebuchet on that exact weak seam, ordered slaughtered-sheep skins stuffed with soil to bridge the moat, and rolled siege towers forward.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৯, পৃ. ৬৬–৬৮; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 9, pp. 66–68; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'প্রাচীর ভঙ্গ, ১২ দিন পর আম্মুরিয়া বিজয় ও মুসলিম নারীর মুক্তি',
        titleEn: 'Wall Breached, City Taken & Captives Freed',
        events: [
          {
            titleBn: 'দুই দিনের লাগাতার গোলাবর্ষণে প্রাচীর ধস ও চূড়ান্ত আক্রমণ',
            titleEn: 'Wall Collapses & Final Storming of the Breach',
            subtitleBn: '১৭ রমজান প্রাচীরের বিশাল ফাটল দিয়ে মুজাহিদদের প্রবেশ ও ১২ দিনের মাথায় আম্মুরিয়া পতন',
            subtitleEn: 'After 12 Days of Relentless Siege, the Patched Wall Crumbles and Amorium Falls',
            pointsBn: [
              'কেন্দ্রীভূত মিনজানিকের পাথরের একটানা প্রচণ্ড আঘাতে দু-দিনের মধ্যেই বন্যার দুর্বল অংশটি সশব্দে ধসে পড়ে এবং প্রাচীরে বিশাল এক ফাটল সৃষ্টি হয়।',
              'শহরের প্রতিরক্ষাকারী সেনাপতি আইতিউস প্রাচীরের ফাটল আটকাতে বড় বড় কাঠের গুঁড়ি বসিয়ে মরিয়া চেষ্টা চালায় এবং ভেতর থেকে সাহায্য চেয়ে সম্রাটের কাছে দূত পাঠায়, কিন্তু সেই দূত মুসলিম টহলের হাতে ধরা পড়ে।',
              'অবশেষে মাত্র ১২ দিনের অবরোধের পর ১৭ রমজান ২২৩ হিজরি (১২ আগস্ট ৮৩৮) খলিফার বাহিনী ধারাবাহিক তরঙ্গে ফাটলের মুখে প্রলয়ঙ্কর আক্রমণ চালালে বাইজেন্টাইন প্রতিরক্ষা ভেঙে পড়ে এবং অজেয় আম্মুরিয়া বিজিত হয়।',
            ],
            pointsEn: [
              'Under concentrated stone bombardment, the flood-weakened wall cracked wide open after just two days, creating a gaping breach.',
              'Garrison commander Aetios frantically wedged giant timbers into the gap and sent riders begging Theophilos for relief—who were captured cleanly by Muslim scouts.',
              'On 17 Ramadan 223 AH (12 Aug 838)—only twelve days into the siege—successive Abbasid storm waves broke through the defenders and took proud Amorium.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৯, পৃ. ৭০–৭৩',
            sourceEn: 'Tarikh al-Tabari, Vol. 9, pp. 70–73',
          },
          {
            titleBn: 'বন্দী মুসলিম নারী ও যিবাট্রার নাগরিকদের সসম্মানে উদ্ধার',
            titleEn: 'Liberating the Captive Woman & Prisoners of Zibatra',
            subtitleBn: '“তুমি সত্যিই ডেকেছিলে, আর আমি এসেছি”—কারাগার থেকে মুসলিম বোন ও বন্দীদের মুক্তি',
            subtitleEn: 'Rescuing the Captive Muslim Woman and Bearing Amorium’s Iron Gates Home to Samarra',
            pointsBn: [
              'আম্মুরিয়া নগরী সম্পূর্ণ দখলের সাথে সাথেই খলিফা মু’তাসিমের প্রথম নির্দেশ ছিল—সমস্ত কারাগার ও প্রাসাদ খুঁজে যিবাট্রা থেকে ধরে আনা সেই হাশেমি মুসলিম নারী এবং সকল বন্দী মুসলিম নারী-শিশুকে উদ্ধার করা।',
              'ইতিহাসের বর্ণনামতে, সেই মহীয়সী মুসলিম নারীকে উদ্ধার করে খলিফার সামনে আনা হলে খলিফা বিনয়ের সাথে আল্লাহর শুকরিয়া আদায় করে বলেন: “বোন, দেখো—তোমার ‘ওয়া মু’তাসিমাহ’ ডাক আল্লাহ কবুল করেছেন!”—এবং সকল বন্দীকে সসম্মানে নিরাপদে ফিরিয়ে নেওয়া হয়।',
              'বর্বর যিবাট্রা ধ্বংসের সমান প্রতিশোধ হিসেবে আম্মুরিয়ার বিশাল দুর্গপ্রাচীর ভেঙে গুঁড়িয়ে দেওয়া হয় এবং শহরের অভেদ্য বিশাল লোহার ফটকটি বিজয়ের স্মারক হিসেবে সুদূর সামাররায় নিয়ে আসা হয়।',
            ],
            pointsEn: [
              'The moment Amorium fell, al-Mu’tasim’s foremost command was to search every prison and keep until the wronged Hashimi woman and all Zibatra captives were freed.',
              'Restored with honor and dignity, the rescued families saw their Caliph’s sworn promise fulfilled to the letter.',
              'In stern reprisal for Zibatra’s sack, Amorium’s fortifications were dismantled and its famed iron city gates were transported all the way to Samarra.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৬; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ১০',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 6; Al-Bidayah wan-Nihayah, Vol. 10',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'কবি আবু তাম্মামের অমর কাসিদা ও মুসলিম মর্যাদার চিরন্তন দৃষ্টান্ত',
        titleEn: 'Abu Tammam’s Immortal Ode & Legacy of Muslim Honor',
        events: [
          {
            titleBn: '“আস-সাইফু আসদাকু আনবাআন মিনাল কুতুব”—আবু তাম্মামের কালজয়ী কবিতা',
            titleEn: '"The Sword Is Truer in Tidings Than Books" — Abu Tammam',
            subtitleBn: 'জ্যোতিষীদের মিথ্যা প্রমাণিত হওয়ার ওপর আরবি সাহিত্যের সর্বকালের অন্যতম শ্রেষ্ঠ মহাকবিতা রচনা',
            subtitleEn: 'Poet Abu Tammam Immortalizes the Fall of Astrologers’ Fears in Arabic Literature’s Greatest Ode',
            pointsBn: [
              'নক্ষত্র ও জ্যোতিষীদের অশুভ ভবিষ্যদ্বাণীকে ভুল প্রমাণ করে রমজানের মরু-উত্তাপেই আম্মুরিয়া বিজয় সম্পন্ন হওয়ায় আব্বাসীয় যুগের মহাকবি আবু তাম্মাম খলিফার দরবারে দাঁড়িয়ে আরবি সাহিত্যের সর্বকালের অন্যতম বিখ্যাত কাসিদা পাঠ করেন।',
              'তার অমর প্রথম পঙ্‌ক্তিটি আজও কোটি মানুষের মুখে মুখে উচ্চারিত হয়: “আস-সাইফু আসদাকু আনবাআন মিনাল কুতুবি / ফী হাদ্দিহিল হাদ্দু বাইনাল জাদ্দি ওয়াল লাআবি” — অর্থাৎ “সত্য সংবাদ প্রদানে জ্যোতিষীদের পুঁথি-পুস্তকের চেয়ে তলোয়ার অনেক বেশি সত্যবাদী; এর ধারালো ফলাতেই নিহিত আছে দৃঢ় কর্ম ও অলীক খেলার সীমারেখা!”',
              'কবিতায় কবি আরও স্মরণ করিয়ে দেন যে ইসলামের প্রকৃত বিজয় আসে কুসংস্কার ঝেড়ে ফেলে আল্লাহর ওপর ভরসা ও বীরত্বপূর্ণ প্রচেষ্টার মাধ্যমে।',
            ],
            pointsEn: [
              'Because the Caliph conquered Amorium straight through the summer heat despite astrologers’ grim predictions, master poet Abu Tammam composed one of classical Arabic poetry’s supreme odes.',
              'Its immortal opening couplet rings down the centuries: "The sword gives truer tidings than the books of stars; in its keen edge lies the divide between earnest truth and idle fancy!"',
              'The ode forever enshrined the triumph of faith, willpower, and action over fatalistic superstition.',
            ],
            sourceBn: 'দিওয়ানে আবু তাম্মাম; ওয়াফায়াতুল আ’য়ান',
            sourceEn: 'Diwan of Abu Tammam; Wafayat al-A’yan',
          },
          {
            titleBn: 'একজন মজলুম নারীর ডাকে গোটা খিলাফতের সাড়া দেওয়ার আদর্শ',
            titleEn: 'Timeless Symbol of Defending the Oppressed',
            subtitleBn: 'উম্মাহর একতা, নাগরিকের সম্মান রক্ষা ও বহু দশকব্যাপী বাইজেন্টাইন আগ্রাসন স্তব্ধ হওয়া',
            subtitleEn: 'Empire Mobilizes for One Woman’s Dignity, Deterring Frontier Aggression for Generations',
            pointsBn: [
              'শত শত মাইল দূরে বন্দী একজন মাত্র অসহায় ও মজলুম নারীর সম্মানের ডাকে সাড়া দিয়ে গোটা খিলাফতের সেনাবাহিনী নিয়ে খলিফার স্বয়ং অভিযানে বেরিয়ে পড়ার এই ঘটনা বিশ্ব-ইতিহাসে নাগরিক মর্যাদা ও ইসলামী ভ্রাতৃত্বের সর্বোচ্চ মানদণ্ড স্থাপন করে।',
              'আম্মুরিয়ার পতনে বাইজেন্টাইন সাম্রাজ্য এতটাই হতভম্ব ও ভীত হয়ে পড়ে যে সম্রাট থিওফিলাস ইউরোপ-আফ্রিকার বিভিন্ন রাজার কাছে চিঠি লিখে সাহায্য চেয়েও কোনো সুবিধা করতে পারেনি এবং দীর্ঘ বহু দশক মুসলিম সীমান্ত-শহরে হামলা চালানোর সাহস হারিয়ে ফেলে।',
              'আজও মুসলিম উম্মাহ যখন নির্যাতিত মানুষের আর্তনাদ শোনে, তখন খলিফা মু’তাসিমের “লাব্বাইক!” ও আম্মুরিয়া বিজয় মানবিক দায়িত্ববোধের এক জাগ্রত প্রেরণা হিসেবে উচ্চারিত হয়।',
            ],
            pointsEn: [
              'Mobilizing an entire imperial army to rescue a single wronged woman miles away established an unmatched Islamic benchmark for human dignity and collective responsibility.',
              'Shaken to its core, the Byzantine court scrambled desperately for western alliances and avoided large-scale border aggression for decades.',
              'Through the ages, "Wa Mu’tasimah!" and the Caliph’s swift "Labbaik!" remain eternal symbols of answering the cry of the oppressed.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ১০; তারীখুল খুলাফা',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 10; Tarikh al-Khulafa',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 26. EXPEDITION OF SOMNATH (৪১৬ হিজরি / ১০২৫–১০২৬ খ্রি.)
  // =========================================================================
  somnath: buildWarBundle({
    warId: 'somnath',
    datePlaceBn: 'জিলকদ ৪১৬ হিজরি (জানুয়ারি ১০২৬ খ্রি.) · সোমনাথ (প্রভাস পত্তন), গুজরাট উপকূল',
    datePlaceEn: 'Dhu al-Qa’dah 416 AH (Jan 1026 CE) · Somnath (Prabhas Patan), Gujarat Coast',
    battleShortBn: 'সোমনাথ অভিযান',
    battleShortEn: 'Expedition of Somnath',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'সুলতান মাহমুদ গজনভীর সংকল্প ও মরুভূমি পাড়ি দেওয়ার প্রস্তুতি',
        titleEn: 'Sultan Mahmud of Ghazni’s Preparation for the Thar Desert',
        events: [
          {
            titleBn: 'ভারতের সবচেয়ে সুরক্ষিত উপকূলীয় দুর্গনগরীর চ্যালেঞ্জ',
            titleEn: 'Challenge of the Fortified Coastal Citadel of Somnath',
            subtitleBn: 'দূরবর্তী সৌরাষ্ট্র উপকূলের দুর্ভেদ্য দুর্গ ও ভ্রান্ত অজেয়তার দাবি ভাঙার ঐতিহাসিক সিদ্ধান্ত',
            subtitleEn: 'Resolving to Cross Lethal Deserts to Confront Gujarat’s Famed Coastal Stronghold',
            pointsBn: [
              'গজনীর মহান সুলতান ইয়ামিনুদ-দাওলা মাহমুদ গজনভী (রহ.) ভারতের উত্তর-পশ্চিম সীমান্তে স্থিতিশীলতা প্রতিষ্ঠার পর ৪১৬ হিজরিতে (অক্টোবর ১০২৫ খ্রি.) হাজার মাইল দূরের গুজরাটের সৌরাষ্ট্র উপকূলে অবস্থিত সোমনাথ দুর্গনগরীতে অভিযানের ঐতিহাসিক সিদ্ধান্ত নেন।',
              'আরব সাগরের উত্তাল ঢেউয়ে ঘেরা এই সমৃদ্ধ বন্দর ও সুরক্ষিত দুর্গনগরীটির পুরোহিত ও স্থানীয় শাসকরা দম্ভ করে প্রচার করত যে অন্য সব রাজাকে তাঁদের দেবতা শাস্তি দিয়েছেন এবং সোমনাথ সম্পূর্ণ অজেয়—কেউ একে স্পর্শ করতে পারবে না।',
              'এই ভ্রান্ত প্রচারণা ভারতের বিভিন্ন শাসকদের আবার জোট বাঁধতে উৎসাহিত করছিল; তাই সুলতান মাহমুদ দূরত্ব, মরুভূমি ও সমুদ্রের সমস্ত বাধা উপেক্ষা করে সরাসরি সোমনাথের দুর্গে গিয়ে এই মিথ ভেঙে দেওয়ার সংকল্প করেন।',
            ],
            pointsEn: [
              'Having consolidated Ghaznavid authority across Punjab, Sultan Mahmud of Ghazni (RA) resolved in Shaban 416 AH (Oct 1025 CE) upon an audacious thousand-mile campaign to Somnath on Gujarat’s Arabian Sea coast.',
              'Rich, fortified, and washed by the ocean tides, Somnath’s priests and regional chiefs boasted their idol was invincible and had let other northern kingdoms fall only as punishment.',
              'Recognizing how this claim fueled regional defiance, Mahmud determined to cross hostile deserts and confront Somnath’s political and symbolic stronghold directly.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ — ইবনুল আসীর, খণ্ড ৮; তারীখে ইয়ামিনী',
            sourceEn: 'Al-Kamil fit-Tarikh — Ibn al-Athir, Vol. 8; Tarikh-i-Yamini',
          },
          {
            titleBn: '৩০ হাজার অশ্বারোহী ও ৩০ হাজার পানিবাহী উটের অভূতপূর্ব রসদ ব্যবস্থা',
            titleEn: '30,000 Cavalry & 30,000 Water-Carrying Camels',
            subtitleBn: 'প্রাণঘাতী থর মরুভূমি জয় করতে বিস্ময়কর সামরিক লজিস্টিক্স ও পানি সরবরাহ পরিকল্পনা',
            subtitleEn: 'Unprecedented Logistics Mastery Prepares 60,000+ Camels to Defeat the Thar Desert',
            pointsBn: [
              'মুলতান থেকে গুজরাট পর্যন্ত পথের সবচেয়ে বড় শত্রু কোনো সেনাবাহিনী ছিল না, বরং ছিল প্রচণ্ড উত্তপ্ত, পানিশূন্য ও মৃত্যুর ভয়ংকর থর মরুভূমি—যেখানে একটু পানির অভাবেই পুরো সেনাবাহিনী নিশ্চিহ্ন হয়ে যেতে পারে।',
              'সমর-পরিকল্পনায় অদ্বিতীয় সুলতান মাহমুদ ৩০ হাজার বাছাই করা স্বেচ্ছাসেবী ও নিয়মিত অশ্বারোহী সৈন্যের প্রত্যেকের জন্য নিজস্ব খাদ্য ও দুটি করে পানি-রসদবাহী উটের ব্যবস্থা বাধ্যতামূলক করেন।',
              'উপরন্তু মরুভূমির মাঝে যেন এক মুহূর্তও পানির সংকট না হয় সেজন্য তিনি নিজ রাজকীয় কোষাগার থেকে অতিরিক্ত ৩০ হাজার বিশালাকার পানিবাহী উটের কাফেলা সাথে নেন—সামরিক ইতিহাসে মরু-যাত্রার এ এক বিরল লজিস্টিক বিস্ময়।',
            ],
            pointsEn: [
              'The fiercest enemy between Multan and Gujarat was not steel, but the waterless, blistering expanse of the Thar Desert where a miscalculation meant annihilation.',
              'A master of logistics, Sultan Mahmud equipped 30,000 elite horsemen with ample rations plus two personal supply camels for every soldier.',
              'To guarantee uninterrupted hydration, he added 30,000 royal reserve camels laden strictly with water and supplies—an engineering feat rare in medieval warfare.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ১৪৪; তাবাকাতে নাসিরী',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 144; Tabaqat-i-Nasiri',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'থর মরুভূমি অতিক্রম ও আনহিলওয়াড়া অধিকার',
        titleEn: 'Crossing the Thar Desert & Securing Anhilwara',
        events: [
          {
            titleBn: 'নিরাপদে মরুভূমি পাড়ি দিয়ে গুজরাটের রাজধানী আনহিলওয়াড়ায় উপস্থিতি',
            titleEn: 'Swift Desert Crossing Shocks Gujarat’s Capital',
            subtitleBn: 'কল্পনাতীত গতিতে মরু-মহাসাগর পেরোনো দেখে গুজরাট রাজের রাজধানী ত্যাগ করে পলায়ন',
            subtitleEn: 'Astonished by the Desert Crossing, Chaulukya King Bhima I Evacuates Anhilwara',
            pointsBn: [
              'পানিশূন্য থর মরুভূমি পেরিয়ে আজমীর ও জয়সালমীরের কাছাকাছি পথ ধরে গজনভী সেনাবাহিনী যখন অবিশ্বাস্যভাবে সুশৃঙ্খল ও সতেজ অবস্থায় গুজরাটের সীমান্তে পৌঁছায়, তখন গোটা রাজপুতানা স্তম্ভিত হয়ে যায়।',
              'শীতকালের শুরুতে সুলতান মাহমুদ সরাসরি গুজরাটের চালুক্য রাজ্যের সমৃদ্ধ রাজধানী আনহিলওয়াড়ায় (পাটান) হাজির হলে রাজা প্রথম ভীমদেব যুদ্ধ করার সাহস হারিয়ে কচ্ছের জলাভূমিঘেরা কান্থকোট দুর্গে পালিয়ে যায়।',
              'সুলতান মাহমুদ আনহিলওয়াড়ায় শৃঙ্খলা বজায় রেখে সামনের দুর্গম অভিযানের জন্য তাজা খাদ্য, ঘোড়ার ঘাস ও পানি সংগ্রহ করে দ্রুত দক্ষিণে সোমনাথ অভিমুখে যাত্রা করেন।',
            ],
            pointsEn: [
              'When Mahmud’s 30,000 riders emerged swiftly and intact from the unforgiving Thar Desert onto Gujarat’s plains, local rulers were stunned.',
              'Caught completely off balance at his capital Anhilwara (Patan), Chaulukya King Bhima I abandoned the city without battle and fled to the remote marsh island fortress of Kanthkot.',
              'Maintaining firm order in Anhilwara, Mahmud replenished fresh water, fodder, and provisions before pushing southward toward the sea.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮; তারীখে ফেরেশতা',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8; Tarikh-i-Firishta',
          },
          {
            titleBn: 'সমুদ্রবেষ্টিত সোমনাথ দুর্গে অবরোধ স্থাপন',
            titleEn: 'Encircling the Sea-Girt Citadel of Somnath',
            subtitleBn: 'আরব সাগরের ঢেউ-ধোয়া উঁচু প্রাচীরের পাদদেশে মুসলিম বাহিনীর অবরোধ শুরু',
            subtitleEn: 'Walls Washed by Ocean Tides Meet Steadfast Ghaznavid Encirclement',
            pointsBn: [
              'জিলকদ ৪১৬ হিজরিতে (জানুয়ারি ১০২৬ খ্রি.) সুলতান মাহমুদ গজনভী প্রবল প্রতাপে আরব সাগরের তীরে দাঁড়ানো সুরক্ষিত ও সুউচ্চ পাথুরে দুর্গ সোমনাথের সামনে উপস্থিত হন।',
              'দুর্গটির তিন দিকে ছিল উত্তাল সাগরের ঢেউ আর স্থলভাগের দিকে ছিল গভীর পরিখা ও সুদৃঢ় দুর্গপ্রাচীর; ভেতরের বিপুল রক্ষীবাহিনী প্রাচীরের চূড়ায় দাঁড়িয়ে ঢোল-কাঁসি বাজিয়ে বিদ্রূপ করছিল।',
              'তারা নিশ্চিত ছিল যে সামান্য রসদ নিয়ে হাজার মাইল দূর থেকে আসা মুসলিমরা কখনোই সমুদ্রঘেরা এই দুর্ভেদ্য দুর্গ ভেদ করতে পারবে না; কিন্তু সুলতান মাহমুদ তৎক্ষণাৎ দুর্গের স্থলপথ সম্পূর্ণ ঘিরে অবরোধ স্থাপন করেন।',
            ],
            pointsEn: [
              'In Dhu al-Qa’dah 416 AH (Jan 1026 CE), Mahmud’s columns halted before Somnath’s massive stone walls towering above the roaring Arabian Sea.',
              'Shielded on three sides by ocean surf and backed by a deep ditch and towering battlements, thousands of garrison defenders jeered down from the ramparts.',
              'Confident no desert-worn army far from home could crack the citadel, they beat drums in defiance as Mahmud calmly tightened siege lines.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ১৪৫; যাইনুল আখবার — গারদিযী',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 145; Zayn al-Akhbar — Gardizi',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'তিন দিনের প্রচণ্ড অবরোধ যুদ্ধ ও রাজপুত জোটের পাল্টা হামলা',
        titleEn: 'Three Days of Intense Siege & Rajput Relief Battle',
        events: [
          {
            titleBn: 'প্রথম ও দ্বিতীয় দিনের মই-আক্রমণ ও দুর্গের ভেতর তীব্র প্রতিরোধ',
            titleEn: 'Escalades & Fierce Rampart Fighting',
            subtitleBn: 'প্রাচীরে উঠে জুমার আজান ধ্বনি তোলা ও রক্তক্ষয়ী সম্মুখযুদ্ধের পর সাময়িক পিছু হটা',
            subtitleEn: 'Scaling the Walls With the Call to Prayer Before Fierce Counterattacks Push Back',
            pointsBn: [
              'বৃহস্পতিবার প্রথম দিনের যুদ্ধে গজনভী তীরন্দাজরা প্রাচীরের ওপর এমন তীব্র তীরবৃষ্টি বর্ষণ করে যে রক্ষীরা মাথা তুলতে পারেনি; ঠিক তখনই মই লাগিয়ে দুর্ধর্ষ মুসলিম সৈন্যরা প্রাচীরে উঠে পড়ে এবং শুক্রবার জুমার নামাজের সময়ে প্রাচীর থেকে “আল্লাহু আকবার” ধ্বনি তোলে।',
              'কিন্তু দুর্গের ভেতরে অবস্থানরত হাজার হাজার মরিয়া রাজপুত যোদ্ধা ও রক্ষী প্রাণপণে পাল্টা আক্রমণ চালালে সূর্যাস্তের দিকে মুসলিম অগ্রবর্তী দলকে প্রাচীর থেকে নিচে নেমে আসতে হয়।',
              'দ্বিতীয় দিন (শনিবার) আবার ভয়ংকর লড়াইয়ে মুসলিমরা ভেতরে ঢুকে পড়লেও অগণিত শত্রুর চাপে তীব্র রক্তক্ষয়ী সংঘর্ষ চলে এবং বিজয় তখনও ঝুলন্ত অবস্থায় থাকে।',
            ],
            pointsEn: [
              'On the opening day, relentless Ghaznavid archery drove defenders from the parapets, letting stormers plant scaling ladders and raise the Takbir atop the wall by Friday midday.',
              'Crowded inside by desperate defenders fighting house-to-house, the garrison unleashed savage counterattacks that pushed the assault wave back down by dusk.',
              'Day two saw even bloodier fighting up and down the battlements as victory hung precariously in the balance.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ১৪৫; তারীখে ফেরেশতা',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 145; Tarikh-i-Firishta',
          },
          {
            titleBn: 'তৃতীয় দিনে সুলতানের কান্নাজড়িত দোয়া ও চূড়ান্ত বিজয়',
            titleEn: 'Day 3 — Sultan’s Tearful Prayer & Decisive Breakthrough',
            subtitleBn: 'পিছন থেকে রাজপুত সাহায্যকারী বাহিনীর হামলায় জীর্ণ জুব্বায় সেজদাহ ও চূড়ান্ত বিজয়',
            subtitleEn: 'Caught Between Citadel and Relief Army, Mahmud Prostrates in Tears Before Leading Victory',
            pointsBn: [
              'তৃতীয় দিনে এক মহাবিপদ নেমে আসে—পার্শ্ববর্তী একাধিক হিন্দু রাজার পাঠানো বিপুল সাহায্যকারী সেনাবাহিনী পেছন থেকে এসে মুসলিম অবরোধ বাহিনীর ওপর আক্রমণ চালায়, ফলে মুসলিমরা সামনে দুর্গ আর পেছনে বিশাল বাহিনীর মাঝখানে আটকা পড়ে।',
              'এই চরম সংকটে সুলতান মাহমুদ (রহ.) ঘোড়া থেকে নেমে নিজের জীর্ণ ও সরল পুরোনো জুব্বা গায়ে দিয়ে ধূলি-মাটির ওপর সেজদায় পড়ে অঝোরে কেঁদে আল্লাহর কাছে সাহায্য প্রার্থনা করেন: “হে আল্লাহ, আপনার দ্বীনের মর্যাদা রক্ষায় আমি এক অসহায় বান্দা, আপনি সাহায্য করুন!”',
              'দোয়া শেষে তিনি এক হাতে ঘোড়ার লাগাম ও অপর হাতে তলোয়ার নিয়ে সেনাবাহিনীকে ডাক দিয়ে সরাসরি সামনে ঝাঁপিয়ে পড়েন; তাঁর এই ঈমানী আবেগে মুসলিম বাহিনী বজ্রের মতো শত্রু-জোটকে ছত্রভঙ্গ করে দেয় এবং সেদিনই সোমনাথ দুর্গের চূড়ান্ত পতন ঘটে।',
            ],
            pointsEn: [
              'On day three, disaster loomed as a vast relief army gathered by neighboring rulers struck Mahmud’s exposed rear while the fortress held in front.',
              'Facing encirclement, Sultan Mahmud dismounted, put on an old tattered cloak, and fell prostrate in tears begging Allah for deliverance.',
              'Rising with blazing resolve, he gripped his sword and personally led a devastating countercharge that shattered the relief army—and by nightfall Somnath itself surrendered.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ১৪৬; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ১২',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 146; Al-Bidayah wan-Nihayah, Vol. 12',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: '“মূর্তিবিক্রেতা নই, মূর্তিভঙ্গকারী”—সুলতানের ঐতিহাসিক উত্তর',
        titleEn: '"Breaker of Idols, Not Seller of Idols"',
        events: [
          {
            titleBn: 'অফুরন্ত স্বর্ণের প্রস্তাব প্রত্যাখ্যান করে তাওহীদের ঘোষণা',
            titleEn: 'Rejecting Vast Ransom Gold for the Idol',
            subtitleBn: '“কিয়ামতের দিন আমি মূর্তিবিক্রেতা হয়ে দাঁড়াতে চাই না”—পৃথিবীর ধনসম্পদ তুচ্ছ করার অমর উক্তি',
            subtitleEn: 'Spurning Mountains of Gold to Proclaim Pure Tawhid Before Judgment Day',
            pointsBn: [
              'দুর্গ পতনের পর ঐতিহাসিক বর্ণনামতে, শহরের পুরোহিতরা ও ধনী নেতারা সুলতান মাহমুদের কাছে এসে মূল পাথরের মূর্তিটি অক্ষত রাখার বিনিময়ে অবিশ্বাস্য পরিমাণ স্বর্ণ, মণিমুক্তা ও রত্নরাজি দেওয়ার প্রস্তাব দেয়।',
              'দরবারের কিছু উপদেষ্টা এত বিপুল অর্থ গ্রহণ করে তা মুসলিম সেনাবাহিনী ও কল্যাণকাজে ব্যয় করার পরামর্শ দিলেও সুলতান মাহমুদ তা মুহূর্তেই প্রত্যাখ্যান করেন।',
              'তিনি ইতিহাসে চিরভাস্বর সেই উক্তি করেন: “কিয়ামতের দিন আমি আল্লাহর সামনে ‘মূর্তিবিক্রেতা মাহমুদ’ নয়, বরং ‘মূর্তিভঙ্গকারী মাহমুদ’ হিসেবে দাঁড়াতে চাই!”—এরপর তিনি গদার আঘাতে তা চূর্ণ করে তাওহীদের বিজয় ঘোষণা করেন।',
            ],
            pointsEn: [
              'According to renowned classical chronicles, priests approached Sultan Mahmud offering breathtaking piles of gold and gems if he would spare the main stone idol.',
              'Even when advisers urged accepting the immense ransom for state and charity, Mahmud’s conscience refused to compromise faith for silver.',
              '"On the Day of Resurrection," he declared immortally, "I wish to be called Mahmud the Idol-Breaker, never Mahmud the Idol-Seller!"—before shattering the idol.',
            ],
            sourceBn: 'তারীখে ফেরেশতা; আল-কামিল ফিত-তারীখ, খণ্ড ৮',
            sourceEn: 'Tarikh-i-Firishta; Al-Kamil fit-Tarikh, Vol. 8',
          },
          {
            titleBn: 'বিপুল সম্পদ উদ্ধার ও গজনীতে প্রত্যাবর্তনের কঠিন পথ',
            titleEn: 'Vast Treasury & Arduous Return Across Sindh',
            subtitleBn: 'প্রায় ২ কোটি দিনারের সম্পদ ও রাজা ভোজের ফাঁদ এড়িয়ে কচ্ছ-সিন্ধু পথে নিরাপদ প্রত্যাবর্তন',
            subtitleEn: 'Outmaneuvering King Bhoja’s Blockade Across the Salt Marshes Back to Ghazni',
            pointsBn: [
              'সোমনাথের বিশাল গুপ্ত ভাণ্ডার থেকে বিপুল পরিমাণ স্বর্ণ, রৌপ্য, জহরৎ ও দুই শ মণ ওজনের সোনার ঘণ্টা-শিকল গজনভী বাহিনীর হস্তগত হয়—ইবনুল আসীরের বর্ণনামতে এর মূল্য প্রায় ২ কোটি দিনার ছিল।',
              'এদিকে ফেরার পথে মালওয়ার শক্তিশালী পারমার রাজা ভোজ ও গুজরাটের রাজা ভীমদেব বিশাল বাহিনী নিয়ে আজমীরের নিয়মিত রাস্তা অবরোধ করে গজনভী বাহিনীকে ধ্বংস করার ফাঁদ পাতে।',
              'সতর্ক ও বিচক্ষণ সুলতান মাহমুদ অহেতুক সংঘাতে ক্লান্ত বাহিনীকে বিপদে না ফেলে কচ্ছের রণের বিপজ্জনক লবণাক্ত জলাভূমি ও সিন্ধুর দুর্গম মরু-পথ ধরে অসীম সাহসের সাথে নিরাপদে মুলতান ও গজনীতে ফিরে আসেন।',
            ],
            pointsEn: [
              'The temple vaults yielded staggering treasure—reported by Ibn al-Athir around twenty million dinars in gold, silver chainwork, and jewels.',
              'Hearing that Malwa’s powerful King Bhoja and Bhima I had blocked the direct return road to trap his heavily laden columns, Mahmud refused to walk into their ambush.',
              'Instead, displaying extraordinary grit, he led his army across the perilous salt flats of the Rann of Kutch and the harsh Sindh deserts safely back to Ghazni.',
            ],
            sourceBn: 'যাইনুল আখবার — গারদিযী; আল-কামিল ফিত-তারীখ, খণ্ড ৮',
            sourceEn: 'Zayn al-Akhbar — Gardizi; Al-Kamil fit-Tarikh, Vol. 8',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'খলিফা আল-কাদিরের সম্মাননা ও ঐতিহাসিক প্রভাব',
        titleEn: 'Abbasid Caliph’s Honors & Historical Impact',
        events: [
          {
            titleBn: 'বাগদাদের আব্বাসীয় খলিফার পক্ষ থেকে “কাহফুদ-দাওলা ওয়াল ইসলাম” উপাধি',
            titleEn: 'Abbasid Caliph Bestows High Honors',
            subtitleBn: 'মুসলিম বিশ্বে সুলতানের মর্যাদা বৃদ্ধি ও গজনীকে জ্ঞান-বিজ্ঞানের উজ্জ্বল কেন্দ্রে রূপান্তর',
            subtitleEn: 'Caliph al-Qadir Honors Mahmud While Ghazni Blossoms Into a Center of Learning',
            pointsBn: [
              'সোমনাথ অভিযানের অবিশ্বাস্য সাফল্যের সংবাদ যখন সুদূর বাগদাদে পৌঁছায়, তখন আব্বাসীয় খলিফা আল-কাদির বিল্লাহ আনন্দিত হয়ে সুলতান মাহমুদকে “কাহফুদ-দাওলা ওয়াল ইসলাম” (রাষ্ট্র ও ইসলামের নিরাপদ আশ্রয়স্থল) উপাধিতে ভূষিত করেন।',
              'সুলতানের পুত্র মাসউদ ও প্রখ্যাত পণ্ডিতদের জন্যও বাগদাদ থেকে রাজকীয় সম্মাননা ও খিলাত পাঠানো হয়।',
              'সুলতান মাহমুদ যুদ্ধলব্ধ অর্থে গজনীকে তৎকালীন বিশ্বের অন্যতম শ্রেষ্ঠ জামে মসজিদ, বিশ্ববিদ্যালয়, গ্রন্থাগার ও পণ্ডিতদের মিলনমেলায় পরিণত করেন—যেখানে শতাধিক বিশ্ববরেণ্য আলেম ও বিজ্ঞানী রাষ্ট্রীয় পৃষ্ঠপোষকতা পেতেন।',
            ],
            pointsEn: [
              'When tidings of the bold campaign reached Baghdad, Abbasid Caliph al-Qadir Billah jubilantly bestowed on Mahmud the honorific "Kahf al-Dawlah wal-Islam" (Refuge of the State and Islam).',
              'Diplomas of honor and robes also arrived for his sons and commanders across the empire.',
              'Channeling vast revenues into civic splendor, Mahmud turned Ghazni into a glittering capital boasting grand mosques, libraries, colleges, and royal patronage for hundreds of scholars.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ১২; তারীখুল ইসলাম — যাহাবী',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 12; Tarikh al-Islam — Al-Dhahabi',
          },
          {
            titleBn: 'আল-বিরুনীর ‘কিতাবুল হিন্দ’ ও উপমহাদেশে স্থায়ী মুসলিম উপস্থিতি',
            titleEn: 'Al-Biruni’s Kitab al-Hind & Enduring South Asian Presence',
            subtitleBn: 'সংস্কৃত ভাষা শিখে আল-বিরুনীর ঐতিহাসিক গবেষণা ও উপমহাদেশে দিল্লি সালতানাতের ভিত্তি',
            subtitleEn: 'Al-Biruni’s Monumental Research and the Dawn of Lasting Islamic Rule in Northern India',
            pointsBn: [
              'সুলতান মাহমুদ গজনভীর ভারত অভিযানের অন্যতম মহান বৌদ্ধিক সুফল হলো—তাঁর সাথে আগত মহাবিজ্ঞানী আবু রায়হান আল-বিরুনী দীর্ঘদিন ভারতে থেকে সংস্কৃত ভাষা আয়ত্ত করেন এবং ভারতের দর্শন, জ্যোতির্বিজ্ঞান, ধর্ম ও সমাজ নিয়ে “কিতাবুল হিন্দ” নামে এক কালজয়ী বিশ্বকোষীয় গ্রন্থ রচনা করেন।',
              'উল্লেখ্য, এই “কিতাবুল হিন্দ” গ্রন্থেই সমসাময়িক ও নিরপেক্ষ দৃষ্টিতে সোমনাথ মন্দিরের গঠন ও ঘটনাটির অন্যতম প্রাচীন ঐতিহাসিক বিবরণ সংরক্ষিত রয়েছে।',
              'পাশাপাশি পাঞ্জাব ও লাহোর স্থায়ীভাবে গজনভী সাম্রাজ্যের প্রদেশে পরিণত হওয়ায় লাহোর উপমহাদেশে ইসলামী দাওয়াত, সুফি-সাধক ও ইলমের প্রধান কেন্দ্রে রূপ নেয়—যা পরবর্তীতে দিল্লি সালতানাতের ভিত্তি গড়ে দেয়।',
            ],
            pointsEn: [
              'An enduring intellectual fruit of Mahmud’s Indian era came through polymath Abu Rayhan al-Biruni, who mastered Sanskrit and composed the monumental comparative study "Kitab al-Hind."',
              'Remarkably, al-Biruni’s masterpiece preserves one of the earliest sober, contemporary-era descriptions of Somnath and Indian scientific traditions.',
              'Meanwhile, permanently incorporating Lahore and Punjab into the Ghaznavid realm planted deep roots for Islamic scholarship and Sufism across northern India, paving the way for the Delhi Sultanate.',
            ],
            sourceBn: 'কিতাবুল হিন্দ — আল-বিরুনী; তাবাকাতে নাসিরী',
            sourceEn: 'Kitab al-Hind — Al-Biruni; Tabaqat-i-Nasiri',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 27. BATTLE OF MANZIKERT (জিলকদ ৪৬৩ হিজরি / ২৬ আগস্ট ১০৭১ খ্রি.)
  // =========================================================================
  manzikert: buildWarBundle({
    warId: 'manzikert',
    datePlaceBn: '২৭ জিলকদ ৪৬৩ হিজরি (২৬ আগস্ট ১০৭১ খ্রি.) · মানযিকার্ট (মালাযগির্দ), পূর্ব আনাতোলিয়া (তুরস্ক)',
    datePlaceEn: '27 Dhu al-Qa’dah 463 AH (26 Aug 1071 CE) · Manzikert (Malazgirt), Eastern Anatolia (Turkey)',
    battleShortBn: 'মানযিকার্টের মহাযুদ্ধ',
    battleShortEn: 'Battle of Manzikert',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'সম্রাট রোমানাস ডায়োজেনিসের ২ লক্ষ সৈন্য ও সুলতান আল্প আরসালানের দ্রুত প্রত্যাবর্তন',
        titleEn: 'Emperor Romanos IV’s Vast Army & Alp Arslan’s Rapid March',
        events: [
          {
            titleBn: 'বাইজেন্টাইন সম্রাটের বাগদাদ পর্যন্ত জয়ের দম্ভ ও মহা-সমাবেশ',
            titleEn: 'Byzantine Emperor Marches East Boasting of Taking Baghdad',
            subtitleBn: 'ইউরোপ ও এশিয়ার ভাড়াটে যোদ্ধা জড়ো করে সেলজুক রাষ্ট্র মুছে ফেলার বিশাল অভিযান',
            subtitleEn: 'Multi-Ethnic Imperial Host Mobilized to Crush the Seljuks All the Way to Iraq',
            pointsBn: [
              'বাইজেন্টাইন সাম্রাজ্যের সম্রাট চতুর্থ রোমানাস ডায়োজেনিস সেলজুক তুর্কিদের অগ্রযাত্রা চিরতরে ধ্বংস করে আনাতোলিয়া থেকে ইরান ও বাগদাদ পর্যন্ত জয়ের স্বপ্ন নিয়ে এক বিশাল সামরিক অভিযান শুরু করে।',
              'সম্রাট তার নিজের প্রদেশের গ্রিক সেনাদের পাশাপাশি দূরদূরান্তের ইউরোপ ও স্তেপ অঞ্চল থেকে নরম্যান নাইট, রুশ ভ্যারাঙ্গিয়ান, জর্জীয়, আর্মেনীয় ও পেচেনেগ-ওগুজ ভাড়াটে যোদ্ধাদের নিয়ে ১ থেকে ২ লক্ষ সৈন্যের এক ভয়ংকর বাহিনী গঠন করে পূর্ব আনাতোলিয়ায় প্রবেশ করে।',
              'ঠিক সেই সময়ে সেলজুক সুলতান আল্প আরসালান (রহ.) সিরিয়ার আলেপ্পো অঞ্চলে মিশরের ফাতেমী সীমান্তের কাজে ব্যস্ত ছিলেন এবং তাঁর সাথে তখন ছিল মাত্র ১৫ থেকে ২০ হাজার দ্রুতগামী অশ্বারোহী সৈন্য।',
            ],
            pointsEn: [
              'Determined to shatter Seljuk power forever and march even toward Iraq, Byzantine Emperor Romanos IV Diogenes launched a monumental imperial campaign east.',
              'Alongside core Greek regiments, he recruited Normans, Varangians, Georgians, Armenians, and Turkic Pecheneg mercenaries into a polyglot host chronicled at 100,000–200,000 troops.',
              'At that moment Seljuk Sultan Alp Arslan (RA) was far to the south near Aleppo with merely 15,000–20,000 swift horsemen.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ — ইবনুল আসীর, খণ্ড ৮; আখবারুদ্দাওলাতিস সালজুকিয়্যাহ',
            sourceEn: 'Al-Kamil fit-Tarikh — Ibn al-Athir, Vol. 8; Akhbar al-Dawlah al-Saljuqiyyah',
          },
          {
            titleBn: 'সুলতান আল্প আরসালানের শান্তি-প্রস্তাব ও রোমানাসের দম্ভোক্তি',
            titleEn: 'Alp Arslan’s Peace Offer Scorned by Romanos',
            subtitleBn: '“ইস্পাহানে শীত কাটাব”—অহংকারী সম্রাটের অশালীন জবাবে সুলতানের ঈমানী সংকল্প',
            subtitleEn: 'Romanos Rejects Peace Boasting He Will Winter in Isfahan, Leaving Battle Unavoidable',
            pointsBn: [
              'রোমান সম্রাটের অগ্রযাত্রার খবর পেয়ে সুলতান আল্প আরসালান (রহ.) ফোরাত নদী পাড়ি দিয়ে বিদ্যুৎগতিতে আজারবাইজান হয়ে পূর্ব আনাতোলিয়ার মানযিকার্টের কাছে পৌঁছে যান—তাঁর সাথে ছিলেন বিচক্ষণ উযির নিযামুল মুলক ও বাছাইকৃত মুজাহিদ দল।',
              'নিজেদের ক্ষুদ্র সংখ্যা এবং অহেতুক মুসলিম-খ্রিস্টান রক্তপাত এড়ানোর লক্ষ্যে আল্প আরসালান (রহ.) একজন দূত পাঠিয়ে সম্রাট রোমানাসকে সম্মানজনক শান্তিচুক্তির প্রস্তাব দেন।',
              'কিন্তু বিশাল বাহিনীর গর্বে অন্ধ সম্রাট রোমানাস তাচ্ছিল্যের হাসি হেসে জবাব দেয়: “আমি প্রচুর স্বর্ণ ব্যয় করে এত বড় বাহিনী জড়ো করেছি; তোমাদের শহর রায় দখল করে সমগ্র পারস্য ধ্বংস না করা পর্যন্ত কোনো শান্তি নয়—শীতকালে আমি তোমাদের রাজধানী ইস্পাহানে আর আমি তোমাদের ঘোড়াশালে বিশ্রাম নেব!”',
            ],
            pointsEn: [
              'Learning of the invasion, Alp Arslan forced-marched north through Azerbaijan to reach Manzikert alongside Vizier Nizam al-Mulk, picking up whatever elite troopers could keep pace.',
              'Outnumbered several-fold and wishing to spare needless bloodshed, the Sultan sent envoys offering an honorable peace treaty.',
              'Intoxicated by the size of his host, Romanos scoffed: "I spent fortunes gathering this army—no truce until I take Rayy and winter in your capital Isfahan!"',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ৩৯১; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ১২',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 391; Al-Bidayah wan-Nihayah, Vol. 12',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'জুমাবারে খতিবদের দোয়া ও সুলতান আল্প আরসালানের কাফনের সাদা পোশাক',
        titleEn: 'Friday Prayers Across the Ummah & Alp Arslan’s White Shroud',
        events: [
          {
            titleBn: 'ইমাম আবু নাসর বুখারীর উপদেশ ও বাগদাদসহ সমগ্র মুসলিম বিশ্বে দোয়া',
            titleEn: 'Scholar Abu Nasr al-Bukhari’s Counsel & Friday Supplications',
            subtitleBn: 'জুমার মিম্বরের সময় যুদ্ধ শুরুর প্রজ্ঞা ও সমগ্র উম্মাহর দোয়ার আধ্যাত্মিক সেতু',
            subtitleEn: 'Timed to Friday Noon Sermons, Prayers Across the Muslim World Rally Behind the Army',
            pointsBn: [
              'যুদ্ধের কৌশল ঠিক করার সময় সুলতানের ঘনিষ্ঠ পরামর্শদাতা ও প্রধান ফকিহ ইমাম আবু নাসর মুহাম্মদ আল-বুখারী (রহ.) তাঁকে এক অসাধারণ আধ্যাত্মিক পরামর্শ দেন।',
              'তিনি বললেন: “মহামান্য সুলতান, আপনি আল্লাহর দ্বীনের জন্য লড়ছেন—তাই শুক্রবার দুপুরের সেই পবিত্র মুহূর্তটির অপেক্ষা করুন যখন জুমার মিম্বরে দাঁড়িয়ে পূর্ব থেকে পশ্চিম পর্যন্ত সমগ্র মুসলিম বিশ্বের খতিবগণ মুজাহিদদের বিজয়ের জন্য আল্লাহর দরবারে দুই হাত তুলে দোয়া করবেন!”',
              'সেই সময় বাগদাদে আব্বাসীয় খলিফা আল-কায়েম বিআমরিল্লাহও একটি বিশেষ ফরমান জারি করে রাজধানী ও প্রদেশের প্রতিটি মসজিদে সুলতান আল্প আরসালান ও তাঁর ক্ষুদ্র বাহিনীর বিজয়ের জন্য কুনুত ও বিশেষ দোয়া পাঠের নির্দেশ দেন।',
            ],
            pointsEn: [
              'Seeking counsel before battle, the Sultan turned to his chief jurist, Imam Abu Nasr Muhammad al-Bukhari (RA).',
              'The scholar urged: "You fight for Allah’s religion—wait until Friday noon, when preachers from East to West stand upon the pulpits praying fervently for victory of the believers!"',
              'Simultaneously in Baghdad, Abbasid Caliph al-Qa’im commanded every mosque to recite special supplications for Alp Arslan’s small host.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ৩৯২; সিয়ারু আ’লামিন নুবালা',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 392; Siyar A’lam al-Nubala',
          },
          {
            titleBn: 'সাদা কাফন পরিধান, ঘোড়ার লেজ বাঁধা ও “আজ এখানে কোনো সুলতান নেই” ভাষণ',
            titleEn: 'Donning a White Shroud & "Today There Is No Sultan"',
            subtitleBn: '“যদি শহীদ হই তবে এই সাদা পোশাকই আমার কাফন”—সৈন্যদের অশ্রুভেজা মৃত্যুর শপথ',
            subtitleEn: 'Dressed in His Own Burial Shroud, the Sultan Tears Away Royal Rank Beside His Men',
            pointsBn: [
              '২৭ জিলকদ ৪৬৩ হিজরি (২৬ আগস্ট ১০৭১) শুক্রবার জুমার নামাজ আদায়ের পর সুলতান আল্প আরসালান এক অবিস্মরণীয় দৃশ্যের জন্ম দেন—তিনি গোসল করে দেহে সুগন্ধি মাখেন এবং রাজকীয় পোশাক খুলে একটি সাদা কাফনের পোশাক পরে নেন।',
              'যুদ্ধের রীতি অনুযায়ী তিনি নিজের হাতে ঘোড়ার লেজ বেঁধে নেন এবং দূরপাল্লার তীর-ধনুক ফেলে দিয়ে হাতের কাছে লড়াইয়ের তলোয়ার ও ভারী গদা হাতে তুলে নেন যেন কোনো সৈন্যই তাঁর থেকে সামনে না থাকে।',
              'এরপর অশ্রুসিক্ত চোখে সৈন্যদের সামনে দাঁড়িয়ে বললেন: “আজ এখানে আদেশ দেওয়ার কোনো সুলতান নেই আর কোনো প্রজা নেই—আমিও তোমাদের মতো একজন বান্দা! যে চলে যেতে চাও সে ফিরে যাও; আর আমি আল্লাহর রাস্তায় লড়ব—যদি শহীদ হই, তবে এই সাদা পোশাকই আমার কাফন!”—সমস্ত সেনাদল হাউমাউ করে কেঁদে মৃত্যুর শপথ নেয়।',
            ],
            pointsEn: [
              'After Friday prayers on 26 August 1071, Alp Arslan washed, applied musk perfume, removed royal robes, and dressed in a plain white burial shroud.',
              'Tying his horse’s tail in warrior custom, he set aside bow and arrows to clasp a heavy mace and sword for close-quarters combat.',
              'Facing his men, he cried: "Today there is no Sultan commanding subjects—I am one warrior beside you! Whoever wishes to leave may go; if I fall, bury me where I drop in this shroud!"—and the entire army wept and vowed death or victory.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ৩৯২; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 392; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'সেলজুকদের অর্ধচন্দ্রাকার তুরানি কৌশল ও পেচেনেগদের পক্ষত্যাগ',
        titleEn: 'Seljuk Crescent Tactic & Defection of Turkic Allies',
        events: [
          {
            titleBn: 'তীরবৃষ্টি ও ছদ্ম-পশ্চাদপসরণের ফাঁদে রোমানাসের বাহিনী',
            titleEn: 'Crescent Formation & Feigned Retreat Trap',
            subtitleBn: 'মাঝখানে ধীরে ধীরে পিছু হটা ও দুই বাহু দিয়ে ঘিরে অবিশ্রান্ত তীরবর্ষণে শত্রুকে ক্লান্ত করা',
            subtitleEn: 'Steppe Crescent Tactics Draw Heavy Byzantine Ranks Into Scorching Exhaustion',
            pointsBn: [
              'সংখ্যায় বহুগুণ কম হওয়ায় সুলতান আল্প আরসালান সরাসরি ভারী লৌহবর্মধারী গ্রিক-নরম্যান ব্যূহের মুখোমুখি না হয়ে স্তেপ অঞ্চলের কালজয়ী অর্ধচন্দ্রাকার (হেলালী ব্যূহ) ও ছদ্ম-পশ্চাদপসরণ কৌশল অবলম্বন করেন।',
              'কেন্দ্রের সেলজুক সৈন্যরা ধীরে ধীরে পিছু হটতে থাকলে রোমানাস বিজয়ের লোভে নিজের বিশাল বাহিনী নিয়ে সামনে এগিয়ে আসে, আর ঠিক তখনই অর্ধচন্দ্রের দুই ডানা সামনে বাঁক নিয়ে বাইজেন্টাইনদের দুই পাশ দিয়ে ঘিরে অবিরাম তীরবর্ষণ শুরু করে।',
              'আগস্টের প্রচণ্ড গরমে ভারী লোহার বর্ম পরে হালকা-ক্ষিপ্র তুর্কি অশ্বারোহীদের তাড়া করতে গিয়ে বাইজেন্টাইন সৈন্যরা তীব্র তৃষ্ণা, ক্লান্তি ও বিশৃঙ্খলায় জর্জরিত হয়ে পড়ে।',
            ],
            pointsEn: [
              'Far too small to win a head-on grinding match against heavy steel infantry, Alp Arslan arrayed his horsemen in a wide, agile steppe crescent.',
              'As the Muslim center steadily yielded ground, tempting Romanos deeper forward, the curved wings swung outward to hail unending arrow storms across his exposed flanks.',
              'Trudging in heavy iron under blazing August sun without catching the nimble horse archers, Byzantine regiments grew parched, scattered, and worn down.',
            ],
            sourceBn: 'মাইকেল আত্তালিয়াতেস (প্রত্যক্ষদর্শী বাইজেন্টাইন ইতিহাসবিদ); ইবনুল আসীর',
            sourceEn: 'Michael Attaleiates (Byzantine Eyewitness); Ibn al-Athir',
          },
          {
            titleBn: 'উয ও পেচেনেগ তুর্কিদের সুলতানের পক্ষে যোগদান',
            titleEn: 'Oghuz & Pecheneg Cavalry Join Their Seljuk Kin',
            subtitleBn: 'ঈমান ও ভ্রাতৃত্বের টানে রোমান শিবির ছেড়ে সেলজুক বাহিনীতে তুর্কি অশ্বারোহীদের যোগদান',
            subtitleEn: 'Shared Heritage Leads Mercenary Turkic Regiments to Abandon Romanos Mid-Battle',
            pointsBn: [
              'বাইজেন্টাইন সম্রাট রোমানাস ভাড়াটে হিসেবে অনেক ওগুজ (উয) এবং পেচেনেগ তুর্কি অশ্বারোহীকে নিজের সেনাবাহিনীর দুই পাশে মোতায়েন করেছিল।',
              'কিন্তু রণাঙ্গনে সেলজুক তুর্কিদের বীরত্ব, একই ভাষা ও আত্মীয়তার বন্ধন এবং অন্যদিকে গ্রিক বাহিনীর অহংকার দেখে এই তুর্কি দলগুলো যুদ্ধের মাঝপথেই রোমান শিবির ত্যাগ করে সুলতান আল্প আরসালানের পক্ষে যোগ দেয়।',
              'প্রত্যক্ষদর্শী বাইজেন্টাইন ঐতিহাসিক মাইকেল আত্তালিয়াতেসের বিবরণ অনুযায়ী, এই পক্ষত্যাগে বাইজেন্টাইন বাহিনীতে প্রচণ্ড সন্দেহ ও আতঙ্ক ছড়িয়ে পড়ে এবং দুই পাশের অশ্বারোহী সুরক্ষা ভেঙে যায়।',
            ],
            pointsEn: [
              'Romanos had hired large bodies of Oghuz and Pecheneg Turkic horse-archers to guard his vulnerable flanks against Seljuk riders.',
              'Bound by kinship, tongue, and mutual respect—and alienated by Byzantine arrogance—these Turkic units turned midway and joined Sultan Alp Arslan’s banner.',
              'Byzantine eyewitness chronicler Michael Attaleiates records how their defection sowed deep mistrust and stripped the imperial wings of light cavalry protection.',
            ],
            sourceBn: 'মাইকেল আত্তালিয়াতেস; আখবারুদ্দাওলাতিস সালজুকিয়্যাহ',
            sourceEn: 'Michael Attaleiates; Akhbar al-Dawlah al-Saljuqiyyah',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'আন্দ্রোনিকাস ডুকাসের বিশ্বাসঘাতকতা ও সম্রাট রোমানাস বন্দী',
        titleEn: 'Byzantine Rearguard Betrayal & Capture of the Emperor',
        events: [
          {
            titleBn: 'সন্ধ্যার পিছু হটা নির্দেশে বিশৃঙ্খলা ও সেলজুকদের সাঁড়াশি আঘাত',
            titleEn: 'Evening Recall Turns into Catastrophic Rout',
            subtitleBn: 'সম্রাটের মৃত্যুর গুজবে রিজার্ভ বাহিনীর পলায়ন ও চারদিক থেকে সেলজুকদের মরণকামড়',
            subtitleEn: 'Treachery From Romanos’s Own Reserve Triggers Total Encirclement by Dusk',
            pointsBn: [
              'সারা দিনের তীরযুদ্ধে কোনো স্পষ্ট সুরাহা না হওয়ায় সূর্যাস্তের আগে সম্রাট রোমানাস নিরাপদে শিবিরে ফেরার সংকেতস্বরূপ রাজকীয় পতাকা উল্টে পিছু হটার নির্দেশ দেন।',
              'এই সুযোগের অপেক্ষায় থাকা সম্রাটের প্রবল রাজনৈতিক শত্রু ও রিজার্ভ সেনাপতি আন্দ্রোনিকাস ডুকাস (যিনি ডুকাস রাজবংশের সিংহাসন ফেরত চাইছিলেন) গুজব ছড়িয়ে দেয় যে সম্রাট নিহত হয়েছেন এবং পুরো রিজার্ভ বাহিনী নিয়ে রণাঙ্গন ছেড়ে পালিয়ে যায়।',
              'বাইজেন্টাইন ব্যূহে ভয়াবহ ফাঁক ও বিশৃঙ্খলা দেখেই সুলতান আল্প আরসালান (রহ.) অর্ধচন্দ্রের দুই প্রান্ত বন্ধ করে দিয়ে সম্মিলিত সর্বাত্মক আক্রমণের নির্দেশ দেন—চারদিকের প্রবল চাপে রোমান কেন্দ্র ও ভ্যারাঙ্গিয়ান গার্ড ছিন্নভিন্ন হয়ে যায়।',
            ],
            pointsEn: [
              'With darkness approaching after fruitless pursuit, Romanos reversed the imperial standards to signal an orderly pullback to camp.',
              'Seizing his moment, Romanos’s political rival Andronikos Doukas—commanding the massive rear reserve—falsely shouted that the Emperor was dead and marched his entire corps off the field.',
              'Spotting the sudden collapse, Alp Arslan slammed the Seljuk crescent shut from all sides, crushing the abandoned imperial center and Varangian elite.',
            ],
            sourceBn: 'মাইকেল আত্তালিয়াতেস; আল-কামিল ফিত-তারীখ, খণ্ড ৮',
            sourceEn: 'Michael Attaleiates; Al-Kamil fit-Tarikh, Vol. 8',
          },
          {
            titleBn: 'বাইজেন্টাইন ইতিহাসে প্রথমবারের মতো জীবিত সম্রাটের বন্দিত্ব',
            titleEn: 'First Byzantine Emperor Ever Captured Alive in Battle',
            subtitleBn: 'দুর্বল ভেবে বাদ পড়তে বসা সাধারণ সৈন্য শাদির হাতে পরাক্রমশালী রোমান সম্রাট আটক',
            subtitleEn: 'A Humble Soldier Nearly Dismissed Before Battle Captures the Emperor Himself',
            pointsBn: [
              'অন্ধকারের ভেতর ঘেরাওয়ের মধ্যে তীব্র লড়াই করতে করতে ঘোড়া হারিয়ে আহত ও ক্লান্ত সম্রাট চতুর্থ রোমানাস ডায়োজেনিস মাটিতে পড়ে যান এবং শাদি নামের এক সাধারণ সেলজুক সৈন্যের হাতে জীবিত বন্দী হন।',
              'বিশ্ব ইতিহাসের এ এক বিরল ও বিস্ময়কর ঘটনা—প্রায় হাজার বছরের বাইজেন্টাইন সাম্রাজ্যের ইতিহাসে এই প্রথম কোনো ক্ষমতাসীন রোমান সম্রাট সরাসরি যুদ্ধক্ষেত্রে মুসলিমদের হাতে জীবিত বন্দী হলেন।',
              'ইবনুল আসীর এক আশ্চর্য ঘটনার কথা উল্লেখ করেছেন: অভিযানের আগে সেনাপতি ও উযির নিযামুল মুলক ওই সাধারণ সৈন্যটিকে দেখতে দুর্বল ও শীর্ণ বলে তালিকা থেকে বাদ দিতে চেয়েছিলেন, কিন্তু হঠাৎ বলে উঠেছিলেন—“থাক, বাদ দিয়ো না—কে জানে, হয়তো এই লোকই রোমান সম্রাটকে বন্দী করবে!”',
            ],
            pointsEn: [
              'Fighting desperately inside the closing ring until his horse fell slain beneath him, wounded Emperor Romanos IV was captured alive by a humble Seljuk soldier named Shadi.',
              'In over a millennium of Roman and Byzantine history, this marked the first time an emperor was ever taken prisoner alive on a battlefield.',
              'Ibn al-Athir preserves a stunning anecdote: before the campaign, a commander wished to dismiss that frail-looking soldier until Vizier Nizam al-Mulk checked him, remarking, "Leave him—who knows, perhaps he is the very one who will capture the Roman Emperor!"',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ৩৯৩; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 393; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'সুলতানের রাজকীয় উদারতা ও আনাতোলিয়ায় তুর্কি-ইসলামী ইতিহাসের সূচনা',
        titleEn: 'Alp Arslan’s Magnanimity & Birth of Muslim Anatolia',
        events: [
          {
            titleBn: 'বন্দী সম্রাটের সাথে আল্প আরসালানের ঐতিহাসিক সংলাপ ও ক্ষমা',
            titleEn: 'Famous Dialogue of Chivalry with Captive Romanos',
            subtitleBn: '“আমার শাস্তি আরও কঠিন—আমি তোমাকে ক্ষমা করলাম!”—ইসলামী শৌর্যের অমর দৃষ্টান্ত',
            subtitleEn: 'Outmatching Vengeance With Grace, Alp Arslan Honors and Releases His Fallen Foe',
            pointsBn: [
              'পরদিন সকালে শিকলবদ্ধ ও জীর্ণ পোশাক পরিহিত সম্রাট রোমানাসকে সুলতান আল্প আরসালানের তাঁবুতে হাজির করা হলে প্রথমে সুলতান প্রথানুযায়ী পরাজিত সম্রাটের ঘাড়ে পা রেখে বিজয়ের ঘোষণা দেন, কিন্তু পরক্ষণেই হাত ধরে তাঁকে সসম্মানে নিজের পাশে বসান।',
              'সুলতান প্রশ্ন করেন: “বলো তো, আজ যদি তুমি জয়ী হতে আর আমাকে তোমার সামনে এভাবে আনা হতো, তবে তুমি আমার সাথে কী করতে?” রোমানাস অকপটে বলল: “আমি তোমাকে হত্যা করতাম অথবা কনস্টান্টিনোপলের রাস্তায় শিকল বেঁধে ঘোরাতাম!”',
              'সুলতান তখন মৃদু হেসে বললেন: “আমার শাস্তি তোমার কল্পনার চেয়েও ভারী—আমি তোমাকে ক্ষমা করে দিলাম এবং মুক্তি দিলাম!”—আট দিন তাঁকে নিজ তাঁবুতে রাজকীয় অতিথির মর্যাদায় রেখে, ভাতাপত্র ও রক্ষীসহ ৫০ বছরের শান্তিচুক্তিতে তিনি সম্রাটকে সসম্মানে নিজ দেশে পাঠিয়ে দেন।',
            ],
            pointsEn: [
              'Brought in chains to the royal pavilion, Romanos heard Alp Arslan ask calmly: "What would you have done had you captured me instead?" "I would have killed you or paraded you in Constantinople," Romanos answered frankly.',
              'Smiling gently, the Sultan replied: "What do you think I shall do? My punishment is far heavier than yours—I forgive you and set you free!"',
              'Seating the captive beside him as an honored guest for eight days, Alp Arslan clothed him nobly, signed a 50-year treaty, and sent him home under Seljuk escort.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮, পৃ. ৩৯৪; সিয়ারু আ’লামিন নুবালা',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8, p. 394; Siyar A’lam al-Nubala',
          },
          {
            titleBn: 'আনাতোলিয়ার (আধুনিক তুরস্ক) দ্বার চিরতরে উন্মুক্ত হওয়া',
            titleEn: 'Anatolia Permanently Opens to Islam & Turkish Civilization',
            subtitleBn: 'বাইজেন্টাইন প্রতিরক্ষার অবসান, রুম সালতানাত ও পরবর্তীতে মহান উসমানীয় খিলাফতের সূচনা',
            subtitleEn: 'Opening the Anatolian Heartland to Centuries of Seljuk and Ottoman Civilization',
            pointsBn: [
              'মানযিকার্টের মহাযুদ্ধ ছিল সমগ্র বিশ্ব-ইতিহাসের গতিপথ বদলে দেওয়া মোড়-ঘোরানো সংগ্রামগুলোর অন্যতম—এই যুদ্ধে বাইজেন্টাইন সাম্রাজ্যের পূর্ব আনাতোলিয়ার সুদৃঢ় সীমান্ত ও সামরিক মেরুদণ্ড চিরতরে ভেঙে পড়ে।',
              'রোমানাসের অনুপস্থিতিতে কনস্টান্টিনোপলে আন্দ্রোনিকাস ডুকাসের পরিবার সিংহাসন দখল করে চুক্তি ভঙ্গ করলে তুর্কি গোত্রগুলো দলে দলে অবাধে আনাতোলিয়ার (এশিয়া মাইনর / বর্তমান তুরস্ক) উর্বর ভূমিতে বসতি স্থাপন করতে থাকে।',
              'মানযিকার্টের এই বিজয়েরই ধারাবাহিকতায় আনাতোলিয়ায় গড়ে ওঠে রুম সেলজুক সালতানাত, মহান উলামা ও সুফিদের কেন্দ্র (কোনিয়া, কায়সারি) এবং পরবর্তীতে সাড়ে ছয়শ বছরব্যাপী শাসনকারী মহান উসমানীয় খিলাফত (অটোমান সাম্রাজ্য)।',
            ],
            pointsEn: [
              'Manzikert ranks among the most decisive turning points in world history, permanently snapping Byzantium’s military backbone across the Anatolian plateau.',
              'When the Doukas faction usurped Constantinople and blinded Romanos—nullifying his peace pact—waves of Turkish settlers poured unhindered across Asia Minor.',
              'From that victory sprang the Seljuk Sultanate of Rum, luminous scholarly hubs like Konya, and eventually the mighty six-century Ottoman Caliphate.',
            ],
            sourceBn: 'আখবারুদ্দাওলাতিস সালজুকিয়্যাহ; আধুনিক তুরস্ক ও ইসলামী ইতিহাস',
            sourceEn: 'Akhbar al-Dawlah al-Saljuqiyyah; Islamic & Anatolian Histories',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 28. BATTLE OF ZALLAQA / SAGRAJAS (রজব ৪৭৯ হিজরি / ২৩ অক্টোবর ১০৮৬ খ্রি.)
  // =========================================================================
  zallaqa: buildWarBundle({
    warId: 'zallaqa',
    datePlaceBn: '১২ রজব ৪৭৯ হিজরি (২৩ অক্টোবর ১০৮৬ খ্রি.) · যাল্লাকা (সাগ্রাজাস), বাদাজোযের উত্তরে (স্পেন)',
    datePlaceEn: '12 Rajab 479 AH (23 Oct 1086 CE) · Zallaqa (Sagrajas), North of Badajoz (Spain)',
    battleShortBn: 'যাল্লাকার মহাযুদ্ধ (সাগ্রাজাস)',
    battleShortEn: 'Battle of Zallaqa (Sagrajas)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'তোলেদোর পতন ও আল-মুতামিদের “উট চরানো শ্রেয়” ঐতিহাসিক আহ্বান',
        titleEn: 'Fall of Toledo & Call to Yusuf ibn Tashfin',
        events: [
          {
            titleBn: 'তায়িফা রাজ্যগুলোর বিভাজন ও রাজা ষষ্ঠ আলফনসোর তোলেদো দখল',
            titleEn: 'Division of Taifa Kingdoms & Alfonso VI Captures Toledo',
            subtitleBn: 'অভ্যন্তরীণ অনৈক্যের চরম মূল্য ও আইবেরীয় উপদ্বীপে ইসলামের অস্তিত্বের সংকট',
            subtitleEn: 'Taifa Fracturing Costs Historic Toledo and Threatens Muslim Survival in Spain',
            pointsBn: [
              'একাদশ শতাব্দীতে কর্ডোভার মহান উমাইয়া খিলাফতের পতনের পর মুসলিম স্পেন বা আল-আন্দালুস কুড়িটিরও বেশি ক্ষুদ্র ও পরস্পরবিরোধী ‘তায়িফা’ রাজ্যে বিভক্ত হয়ে যায়; ক্ষমতার লোভে ভাই ভাইয়ের বিরুদ্ধে উত্তরের খ্রিস্টান রাজাদের সাহায্য নিতে থাকে।',
              'মুসলিম এই আত্মঘাতী অনৈক্যের সুযোগ পুরোপুরি কাজে লাগিয়ে ক্যাস্টিল ও লিওনের খ্রিস্টান রাজা ষষ্ঠ আলফনসো মুসলিম আমীরদের ওপর অপমানজনক কর চাপিয়ে দেয় এবং ১০৮৫ খ্রিস্টাব্দে (৪৭৮ হি.) ঐতিহাসিক ও মর্যাদাপূর্ণ মুসলিম নগরী তোলেদো দখল করে নেয়।',
              'তোলেদো পতনের পর আলফনসো আরও উদ্ধত হয়ে পুরো আন্দালুস থেকে ইসলামের নাম-নিশানা মুছে ফেলার প্রকাশ্য হুমকি দিলে স্পেনের আলেম-উলামা ও আমীরগণ অস্তিত্ব রক্ষার শেষ পথ খুঁজতে বাধ্য হন।',
            ],
            pointsEn: [
              'Following the collapse of the Cordoban Caliphate, Al-Andalus fragmented into over twenty bickering Taifa city-states, many recklessly paying tribute to northern Christian kings.',
              'Exploiting this division, Castile’s ambitious King Alfonso VI seized the ancient Muslim metropolis of Toledo in 1085 CE and began tightening the noose around Seville and Badajoz.',
              'Openly boasting he would expel Islam from the peninsula, Alfonso forced Andalusian scholars and rulers to face an existential choice between submission and unity.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮; আল-হুলালুল মাওশিয়্যাহ',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8; Al-Hulal al-Mawshiyyah',
          },
          {
            titleBn: '“শূকর চরানোর চেয়ে উট চরানো উত্তম”—ইউসুফ ইবনে তাশফীনের আগমন',
            titleEn: '"Better to Herd Camels Than Swine" — Yusuf ibn Tashfin Crosses',
            subtitleBn: 'সেভিলের আমীর আল-মুতামিদের ঈমানী ঘোষণা ও আশি বছর বয়সী মুজাহিদ আমীরের সাড়া',
            subtitleEn: 'Seville’s Al-Mu’tamid Sacrifices Pride to Summon the Pious Almoravid Emir',
            pointsBn: [
              'সেভিলের আমীর আল-মুতামিদ ইবনে আব্বাদ যখন উত্তর আফ্রিকার প্রবল পরহেযগার মুরাবিতুন (আলমোরাভিদ) আমীর ইউসুফ ইবনে তাশফীন (রহ.)-এর কাছে সাহায্য চাইতে উদ্যোগ নেন, তখন তাঁর রাজসভার কিছু উপদেষ্টা তাঁকে ভয় দেখায় যে ইবনে তাশফীন স্পেনে এলে তাঁর নিজের রাজত্বও হারিয়ে যেতে পারে।',
              'সেদিন কবি ও শাসক আল-মুতামিদ ইতিহাসের পাতায় সোনার অক্ষরে লেখা উত্তরটি দেন: “আলফনসোর গোলাম হয়ে শূকর চরানোর চেয়ে ইউসুফ ইবনে তাশফীনের গোলাম হয়ে উট চরানো আমার কাছে শতগুণে শ্রেয়!”',
              'প্রায় ৮০ বছর বয়সী বৃদ্ধ কিন্তু ইস্পাতকঠিন ঈমানদার আমীর ইউসুফ ইবনে তাশফীন (রহ.) ব্যক্তিগত কোনো রাজত্বের লোভে নয়, বরং নিছক আল্লাহর রাস্তায় মুসলিম উম্মাহকে বাঁচাতে ৪৭৯ হিজরিতে জিব্রাল্টার প্রণালি পাড়ি দিয়ে আলজেসিরাসে অবতরণ করেন।',
            ],
            pointsEn: [
              'When advisers warned Seville’s ruler al-Mu’tamid ibn Abbad that inviting North Africa’s Almoravid Emir Yusuf ibn Tashfin (RA) might cost him his own throne, the poet-prince stood firm in faith.',
              'Al-Mu’tamid uttered his immortal reply: "Better by far to herd Yusuf’s camels in Africa than herd Alfonso’s swine in humiliation—my people’s faith comes before my crown!"',
              'Nearly eighty years old yet ascetic and unbending in resolve, Yusuf ibn Tashfin crossed the Strait of Gibraltar in 479 AH solely to rescue Al-Andalus for Allah’s sake.',
            ],
            sourceBn: 'নাফহুত তীব — মাক্কারী; ওয়াফায়াতুল আ’য়ান — ইবনে খাল্লিকান',
            sourceEn: 'Nafh al-Tib — Al-Maqqari; Wafayat al-A’yan — Ibn Khallikan',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'আলফনসোর অহংকারী পত্র ও জুমাবার নিয়ে বিশ্বাসঘাতকতা',
        titleEn: 'Alfonso’s Arrogance & Friday Treachery',
        events: [
          {
            titleBn: 'ইউসুফ ইবনে তাশফীনের সংক্ষিপ্ত ঐতিহাসিক জবাব',
            titleEn: 'Yusuf ibn Tashfin’s Terse Reply to Alfonso',
            subtitleBn: '“উত্তর তা-ই হবে যা তুমি নিজের চোখে দেখতে পাবে”—অহংকারের জবাবে নির্বিকার দৃঢ়তা',
            subtitleEn: 'A One-Line Response Deflates Castilian Boasting Before Arms Meet at Zallaqa',
            pointsBn: [
              'আন্দালুসীয় তায়িফা বাহিনীগুলোর সাথে মিলিত হয়ে ইউসুফ ইবনে তাশফীন (রহ.) প্রথমেই ইসলামী রীতি অনুযায়ী রাজা ষষ্ঠ আলফনসোর কাছে ইসলাম গ্রহণ, ন্যায়সংগত জিজিয়া অথবা যুদ্ধের দাওয়াত পাঠান।',
              'জারাগোসা অবরোধ ছেড়ে বিশাল লৌহবর্মধারী খ্রিস্টান বাহিনী ও ইউরোপীয় নাইটদের সমারোহ নিয়ে আলফনসো বাদাজোযের উত্তরে যাল্লাকা (সাগ্রাজাস) প্রান্তরের দিকে আসে এবং দম্ভ ভরা এক দীর্ঘ হুমকি-পত্র লেখে।',
              'ইউসুফ ইবনে তাশফীন (রহ.) অহেতুক বাকবিতণ্ডা না করে আলফনসোর চিঠির পেছনেই মাত্র এক লাইনে জবাব লিখে ফেরত পাঠান: “উত্তর তা-ই হবে যা তুমি নিজের চোখে দেখতে পাবে!”',
            ],
            pointsEn: [
              'Uniting with Andalusian contingents, Yusuf ibn Tashfin (RA) followed classical Islamic protocol by dispatching a formal letter summoning Alfonso VI to Islam, fair peace tribute, or battle.',
              'Breaking off his siege of Zaragoza, Alfonso marched west to the plains of Zallaqa (Sagrajas) near Badajoz at the head of a proud Castilian and European knight host, firing back a boastful threat.',
              'Refusing empty boasts, Yusuf turned Alfonso’s own letter over and penned one chilling sentence: "What will happen is what you shall see with your own eyes."',
            ],
            sourceBn: 'আল-হুলালুল মাওশিয়্যাহ; আল-কামিল ফিত-তারীখ, খণ্ড ৮',
            sourceEn: 'Al-Hulal al-Mawshiyyah; Al-Kamil fit-Tarikh, Vol. 8',
          },
          {
            titleBn: 'সোমবার যুদ্ধের ওয়াদা ভঙ্গ করে শুক্রবার ভোরে আলফনসোর আকস্মিক হামলা',
            titleEn: 'Alfonso Breaks Truce Promise & Attacks at Friday Dawn',
            subtitleBn: 'ইবাদতের দিনগুলোর অজুহাতে প্রতারণা ও বিচক্ষণ মুসলিম সেনাপতিদের রাত্রিকালীন সতর্কতা',
            subtitleEn: 'Exploiting Sacred Days for a Surprise Dawn Assault That Meets Prepared Ranks',
            pointsBn: [
              'বৃহস্পতিবার সন্ধ্যায় আলফনসো কূটনৈতিক প্রতারণার আশ্রয় নিয়ে প্রস্তাব পাঠায়: “আগামীকাল শুক্রবার মুসলিমদের জুমার দিন, শনিবার ইহুদিদের এবং রবিবার আমাদের পবিত্র ইবাদতের দিন; তাই ধর্মীয় সম্মান রক্ষার্থে চলুন সোমবার যুদ্ধ শুরু করি।”',
              'কিন্তু অভিজ্ঞ ও দূরদর্শী আমীর আল-মুতামিদ এবং ইউসুফ ইবনে তাশফীন (রহ.) আলফনসোর ধূর্ততা আঁচ করে ফেলেছিলেন; তাই তাঁরা পুরো বাহিনীকে বর্ম ও অস্ত্রসহ সারারাত সম্পূর্ণ সজাগ অবস্থায় প্রস্তুত রাখেন।',
              'তাঁদের আশঙ্কাই সত্য হলো—শুক্রবার, ১২ রজব ৪৭৯ হিজরি (২৩ অক্টোবর ১০৮৬ খ্রি.) ফজরের ঠিক পরপরই প্রতারক আলফনসো সমস্ত ওয়াদা ভেঙে আকস্মিকভাবে মুসলিম অগ্রবর্তী শিবিরে প্রবল হামলা চালিয়ে বসে।',
            ],
            pointsEn: [
              'On Thursday Alfonso feigned chivalry, proposing to delay combat until Monday out of respect for Muslim Friday, Jewish Saturday, and Christian Sunday.',
              'Too seasoned to trust his word, al-Mu’tamid and Yusuf kept scouts active and troops sleeping in armor throughout the night.',
              'Their foresight proved lifesaving: at Friday dawn on 12 Rajab 479 AH (23 Oct 1086), Alfonso tore up his own truce and launched a ferocious surprise charge.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮; রওদুল কিরতাস — ইবনে আবি যার',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8; Rawd al-Qirtas — Ibn Abi Zar',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'আল-মুতামিদের বীরত্বপূর্ণ প্রতিরোধ ও মুরাবিতুনের দুর্দান্ত কৌশল',
        titleEn: 'Al-Mu’tamid’s Heroic Stand & Almoravid Trap',
        events: [
          {
            titleBn: 'তিনটি ঘোড়া নিহত হওয়া সত্ত্বেও আল-মুতামিদের পাহাড়সম দৃঢ়তা',
            titleEn: 'Al-Mu’tamid Holds the Vanguard Despite Three Horses Slain',
            subtitleBn: 'বুক চিতিয়ে শত্রুর প্রথম প্রবল ধাক্কা সহ্য করা আন্দালুসীয় বাহিনীর অতুলনীয় ধৈর্য',
            subtitleEn: 'Bloodied Yet Unbroken, Seville’s Emir Anchors the Line Beside Almoravid Auxiliaries',
            pointsBn: [
              'আলফনসোর ভারী লৌহবর্মধারী নাইটদের প্রথম প্রচণ্ড ও বর্বর আঘাতটি সরাসরি এসে পড়ে সম্মুখভাগে থাকা সেভিলের আমীর আল-মুতামিদের আন্দালুসীয় বাহিনীর ওপর।',
              'আকস্মিক চাপে অন্যান্য কয়েকটি তায়িফা দল পিছপা হলেও আল-মুতামিদ নিজেকে মৃত্যুঞ্জয়ী বীর প্রমাণ করেন—যুদ্ধে তাঁর নিচে একে একে তিনটি ঘোড়া নিহত হয় এবং তিনি নিজে মুখমণ্ডল ও হাতে গুরুতর আহত হন, তবু তিনি বর্শা ছাড়েননি।',
              'মুরাবিতুন সেনাপতি দাউদ ইবনে আয়েশার সাহসী সহায়তায় আল-মুতামিদ পাহাড়ের মতো অবিচল দাঁড়িয়ে শত্রুর সমস্ত আক্রমণ নিজের বুকে ধরে রাখেন, আর সেই ফাঁকে মূল কৌশল বাস্তবায়নের মূল্যবান সময় তৈরি হয়।',
            ],
            pointsEn: [
              'Alfonso’s thundering iron-clad vanguard slammed straight into the Andalusian front line commanded by al-Mu’tamid of Seville.',
              'While neighboring contingents cracked under the initial shock, al-Mu’tamid fought with astonishing fortitude—losing three horses beneath him and bleeding from multiple wounds without retreating a step.',
              'Reinforced by tough Almoravid detachment leader Dawud ibn Aisha, he pinned Alfonso’s main strength forward just long enough for the masterstroke to unfold.',
            ],
            sourceBn: 'রওদুল কিরতাস; আল-কামিল ফিত-তারীখ, খণ্ড ৮',
            sourceEn: 'Rawd al-Qirtas; Al-Kamil fit-Tarikh, Vol. 8',
          },
          {
            titleBn: 'ইউসুফ ইবনে তাশফীনের পাহাড় ঘুরে পেছনের শিবিরে অগ্নিসংযোগ',
            titleEn: 'Yusuf ibn Tashfin Flanks the Hills & Burns Alfonso’s Camp',
            subtitleBn: 'সতেজ মুরাবিতুন অশ্বারোহী ও যুদ্ধ-ঢাকের গর্জনে ক্যাস্টিলীয় শিবিরে মহাপ্রলয়',
            subtitleEn: 'Almoravid Reserves Sweep Behind the Hills to Torch the Christian Camp to Drum-Thunder',
            pointsBn: [
              'আলফনসো যখন ভাবছিল সে আন্দালুসীয়দের গুঁড়িয়ে দিয়ে বিজয় ছিনিয়ে এনেছে, ঠিক তখনই টিলার আড়ালে অপেক্ষমাণ বৃদ্ধ সিংহ ইউসুফ ইবনে তাশফীন (রহ.) তাঁর সতেজ লামতুনা ও সানহাজা অশ্বারোহীদের নিয়ে বিদ্যুৎগতিতে বেরিয়ে আসেন।',
              'তিনি কৌশলগতভাবে মূল সংঘর্ষ পাশ কাটিয়ে পাহাড়ের বাঁক ঘুরে সরাসরি অরক্ষিত অবস্থায় থাকা আলফনসোর পেছনের প্রধান শিবিরে ঝাঁপিয়ে পড়েন এবং রক্ষীদের হটিয়ে পুরো শিবিরে আগুন ধরিয়ে দেন।',
              'আকাশে কালো ধোঁয়ার কুণ্ডলী আর মুরাবিতুন বাহিনীর প্রথমবারের মতো ব্যবহৃত বিশাল যুদ্ধ-ঢাকের (তাবল) গগনবিদারী গর্জনে আলফনসোর সৈন্যদের বুক কেঁপে ওঠে ও তারা পেছনের শিবির বাঁচাতে দিশেহারা হয়ে ফিরে তাকায়।',
            ],
            pointsEn: [
              'Just as Alfonso believed his vanguard was tearing through to victory, 80-year-old Yusuf ibn Tashfin (RA) unleashed his fresh Almoravid reserves from behind an intervening ridge.',
              'Sweeping cleanly around Alfonso’s engaged flank, Yusuf struck straight into the lightly guarded Castilian main camp, scattering its garrison and setting the tents ablaze.',
              'Seeing towering smoke plumes behind them and hearing massive Almoravid war-drums boom across the valley, the Christian knights panicked and wheeled back.',
            ],
            sourceBn: 'আল-হুলালুল মাওশিয়্যাহ; নাফহুত তীব',
            sourceEn: 'Al-Hulal al-Mawshiyyah; Nafh al-Tib',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'সাঁড়াশি ঘেরাও, রক্তে পিচ্ছিল যাল্লাকা ও আলফনসোর পলায়ন',
        titleEn: 'Encirclement, Slippery Field of Zallaqa & Alfonso’s Flight',
        events: [
          {
            titleBn: 'সামনে আল-মুতামিদ ও পেছনে ইবনে তাশফীনের সাঁড়াশি আঘাত',
            titleEn: 'Caught Between Al-Mu’tamid and Yusuf ibn Tashfin',
            subtitleBn: 'রক্তের স্রোতে পিচ্ছিল প্রান্তর এবং দুই মুসলিম বাহিনীর মাঝে ক্যাস্টিলীয় শক্তির চূর্ণবিচূর্ণ পতন',
            subtitleEn: 'Pincer Shock Crushes Castilian Ranks Until the Bloodied Ground Turns Slippery',
            pointsBn: [
              'নিজেদের শিবির জ্বলতে দেখে আলফনসো যখন বাধ্য হয়ে সেনাবাহিনী নিয়ে পেছনে ঘুরতে যায়, ঠিক সেই মুহূর্তে সামনে থাকা রক্তাক্ত আল-মুতামিদও নবউদ্যমে পাল্টা আক্রমণে ঝাঁপিয়ে পড়েন।',
              'ফলে একদিকে ইউসুফ ইবনে তাশফীনের তাজা মুরাবিতুন সেনাবাহিনী আর অন্যদিকে আল-মুতামিদের আন্দালুসীয় যোদ্ধারা—এই দুই বিশাল পাহাড়ের মাঝখানে পড়ে ক্যাস্টিলীয় নাইট বাহিনী সম্পূর্ণ পিষ্ট হতে থাকে।',
              'দুপুরের পর থেকে সূর্যাস্ত পর্যন্ত প্রান্তর এতটাই রক্তে ভেসে গিয়েছিল যে সৈন্য ও ঘোড়াদের পা কাদামাটি আর রক্তে পিছলে যাচ্ছিল; এ কারণেই আরব ইতিহাসে এই যুদ্ধ “যাল্লাকা” (পিচ্ছিল ভূমি) নামে খ্যাতি লাভ করে।',
            ],
            pointsEn: [
              'As Alfonso reversed to save his burning camp, wounded al-Mu’tamid rallied his bloodied Andalusians and charged relentlessly into the Castilian rear.',
              'Pinned squarely between Yusuf’s fresh North African divisions and al-Mu’tamid’s vengeful vanguard, the proud knights were crushed in an unbreakable vise.',
              'So much blood soaked the valley floor that horses and men lost their footing on the slick earth—giving the engagement its Arabic name "Zallaqa" (Slippery Ground).',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮; রওদুল কিরতাস',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8; Rawd al-Qirtas',
          },
          {
            titleBn: 'হাঁটুতে ছুরিকাহত আলফনসোর মাত্র কয়েকশ সৈন্য নিয়ে রাতের আঁধারে পলায়ন',
            titleEn: 'Wounded Alfonso Escapes in Darkness with a Remnant',
            subtitleBn: 'আফ্রিকান দেহরক্ষীদের খঞ্জর আঘাতে চির-পঙ্গু হয়ে প্রাণ বাঁচানো দম্ভী রাজা',
            subtitleEn: 'Struck by a Guard’s Dagger, a Lame and Broken Alfonso Flees Under Nightfall',
            pointsBn: [
              'যুদ্ধের শেষ ধাপে যখন আলফনসো তার ব্যক্তিগত অভিজাত রক্ষী-বলয় নিয়ে এক টিলায় আত্মরক্ষার চেষ্টা করছিল, তখন ইবনে তাশফীন (রহ.) তাঁর ৪ হাজার কৃষ্ণাঙ্গ আফ্রিকান দেহরক্ষী (হাশাম) বাহিনীকে সরাসরি ঝাঁপিয়ে পড়ার নির্দেশ দেন।',
              'তাঁদের তলোয়ার ও বাঁকানো খঞ্জরের দুর্দমনীয় আঘাতে রাজকীয় রক্ষী-বলয় ভেঙে চুরমার হয়ে যায়; ওই সময় এক আফ্রিকান বীরের তীক্ষ্ণ খঞ্জর সরাসরি আলফনসোর হাঁটু ও উরু ভেদ করে—যার কারণে সে বাকি জীবন খোঁড়া হয়ে ছিল।',
              'যে বিশাল বাহিনী নিয়ে সে ইসলামকে নিশ্চিহ্ন করতে এসেছিল, তার প্রায় পুরোটা ধ্বংস হয়ে যায় এবং মাত্র ৩০০ থেকে ৫০০ জন আহত অনুচর নিয়ে রাতের অন্ধকারে পালিয়ে কোনোমতে কোরিয়া দুর্গে আশ্রয় নেয়।',
            ],
            pointsEn: [
              'When Alfonso made a last desperate stand on a low knoll, Yusuf ordered his 4,000-strong elite Black Guard (Hasham) into action with curved daggers and swords.',
              'Breaking through the royal escort, one guard drove his blade straight into Alfonso’s thigh, maiming the Castilian king with a limp for the rest of his life.',
              'With tens of thousands of his proud host slain or scattered, Alfonso escaped into darkness with barely 300–500 battered followers.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ৮; আল-হুলালুল মাওশিয়্যাহ',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 8; Al-Hulal al-Mawshiyyah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'ইউসুফ ইবনে তাশফীনের নির্লোভ মহত্ত্ব ও আন্দালুসের নবজীবন',
        titleEn: 'Yusuf’s Selfless Nobility & Four More Centuries of Al-Andalus',
        events: [
          {
            titleBn: 'সমস্ত গনিমত আন্দালুসীয়দের দান করে “আমীরুল মুসলিমীন” উপাধি',
            titleEn: 'Donating All Spoils to Andalusians & Title Amir al-Muslimin',
            subtitleBn: 'স্বর্ণ-রৌপ্যের প্রতি নির্মোহতা ও আব্বাসীয় খিলাফতের প্রতি বিনম্র আনুগত্য',
            subtitleEn: 'Refusing All War Spoils While Humbly Styling Himself Amir al-Muslimin',
            pointsBn: [
              'আলফনসোর বিশাল শিবির ও খ্রিস্টান বাহিনীর কাছ থেকে বিপুল স্বর্ণ, রৌপ্য, ঘোড়া ও রাজকীয় সামগ্রী গনিমত হিসেবে হস্তগত হলেও ইউসুফ ইবনে তাশফীন (রহ.) তার একটি দিরহামও নিজে কিংবা নিজের বাহিনীর জন্য রাখেননি।',
              'তিনি সমস্ত গনিমত আন্দালুসের ক্ষয়ক্ষতি পুষিয়ে নিতে স্থানীয় আমীরদের ও জনসাধারণের মাঝে দান করে দিয়ে বলেন: “আমরা কেবল জিহাদ ও আল্লাহর সন্তুষ্টির জন্য এসেছি, তোমাদের সম্পদের লোভে নয়।”',
              'বিজয়ের পর মর্যাদা বাড়লেও বাগদাদের আব্বাসীয় খিলাফতের প্রতি বিনম্র শ্রদ্ধা দেখিয়ে তিনি “আমীরুল মু’মিনীন” উপাধি না নিয়ে নিজের জন্য “আমীরুল মুসলিমীন” (মুসলিমদের সেনাপতি) উপাধি বেছে নেন।',
            ],
            pointsEn: [
              'Even though Alfonso’s abandoned camp yielded vast gold, horses, and treasure, Yusuf ibn Tashfin (RA) kept not a single coin for himself or his Maghribi troops.',
              'Handing all spoils to the Andalusian rulers and citizens to heal their war losses, he declared they had crossed the sea for Allah’s sake, not earthly plunder.',
              'Despite towering prestige, out of deference to the Abbasid Caliph in Baghdad he declined "Caliph" titles and humbly adopted "Amir al-Muslimin" (Commander of the Muslims).',
            ],
            sourceBn: 'রওদুল কিরতাস; নাফহুত তীব — মাক্কারী',
            sourceEn: 'Rawd al-Qirtas; Nafh al-Tib — Al-Maqqari',
          },
          {
            titleBn: 'আন্দালুসে ইসলামী শাসনের আয়ু ৪০০ বছর বৃদ্ধি',
            titleEn: 'Extending Muslim Al-Andalus by Four Centuries',
            subtitleBn: 'পতনোন্মুখ মুসলিম স্পেনকে একাদশ শতাব্দীর বিপদ থেকে রক্ষা ও সভ্যতার পুনর্জাগরণ',
            subtitleEn: 'Halting Christian Reconquista Momentum and Securing Four Centuries of Heritage',
            pointsBn: [
              'যাল্লাকার মহাবিজয় একাদশ শতাব্দীতেই সমগ্র আইবেরীয় উপদ্বীপ থেকে ইসলামী শাসন ও সংস্কৃতিকে উৎখাত করার খ্রিস্টান রাজাদের অগ্রযাত্রাকে সম্পূর্ণভাবে থামিয়ে দেয়।',
              'পরাজিত আলফনসো আন্দালুসীয় শহরগুলো থেকে কর আদায় ও আক্রমণ বন্ধ করতে বাধ্য হয় এবং মুরাবিতুন ও পরবর্তী মুওয়াহহিদুন শাসনের ঐক্যে আন্দালুসে নতুন প্রাণ সঞ্চার হয়।',
              'ঐতিহাসিকদের মতে, যাল্লাকায় ইউসুফ ইবনে তাশফীন (রহ.)-এর সেই নির্ভীক হস্তক্ষেপ না থাকলে ১০৯০-এর দশকেই স্পেনে ইসলামী সভ্যতার সমাপ্তি ঘটত—বরং এই বিজয় গ্রানাডাসহ আন্দালুসের আয়ু আরও প্রায় ৪০০ বছর (১৪৯২ সাল পর্যন্ত) বাড়িয়ে দিয়েছিল।',
            ],
            pointsEn: [
              'Zallaqa decisively halted the 11th-century Castilian surge that threatened to extinguish Islamic life across Iberia within a generation.',
              'Humbled and broken, Alfonso VI lost his tribute grip over Muslim cities while Almoravid unity breathed fresh vigor into Andalusian science, mosques, and law.',
              'Historians affirm that without Yusuf ibn Tashfin’s timely victory at Zallaqa, Muslim Spain might have fallen centuries earlier—instead, Islamic civilization endured until 1492.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ; তারীখুল আন্দালুস',
            sourceEn: 'Al-Kamil fit-Tarikh; History of Al-Andalus',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 29. BATTLE OF ALARCOS / AL-ARAK (শাবান ৫৯১ হিজরি / ১৯ জুলাই ১১৯৫ খ্রি.)
  // =========================================================================
  alarcos: buildWarBundle({
    warId: 'alarcos',
    datePlaceBn: '৯ শাবান ৫৯১ হিজরি (১৯ জুলাই ১১৯৫ খ্রি.) · আল-আরাক (আলারকোস), ক্যাস্টিল (স্পেন)',
    datePlaceEn: '9 Shaban 591 AH (19 July 1195 CE) · Al-Arak (Alarcos), Castile (Spain)',
    battleShortBn: 'আর্কের মহাযুদ্ধ (আল-আরাক)',
    battleShortEn: 'Battle of Alarcos (Al-Arak)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'রাজা অষ্টম আলফনসোর সন্ধিভঙ্গ ও খলিফা ইয়াকুব আল-মানসুরের সাড়া',
        titleEn: 'Alfonso VIII’s Provocation & Caliph Yaqub al-Mansur’s Mobilization',
        events: [
          {
            titleBn: 'ক্যাস্টিলের আগ্রাসন ও আলফনসোর ঔদ্ধত্যপূর্ণ চ্যালেঞ্জ পত্র',
            titleEn: 'Castilian Raids & Alfonso VIII’s Arrogant Challenge',
            subtitleBn: 'সেভিল লুণ্ঠনের পর দম্ভোক্তির জবাবে সূরা নামলের আয়াত লিখে খলিফার দৃঢ় ঘোষণা',
            subtitleEn: 'Responding to Castilian Taunts With Quran 27:37 and Righteous Resolve',
            pointsBn: [
              'আন্দালুস ও উত্তর আফ্রিকায় তখন শক্তিশালী মুওয়াহহিদুন (আলমোহাদ) খিলাফতের শাসন চলছিল; সে সুযোগে শান্তিচুক্তি ভঙ্গ করে ক্যাস্টিলের রাজা অষ্টম আলফনসো ১১৯৪ সালে সেভিল ও আশপাশের জনপদে বর্বর লুণ্ঠন ও হত্যাযজ্ঞ চালায়।',
              'মরক্কোয় অবস্থানরত মুওয়াহহিদুন খলিফা আবু ইউসুফ ইয়াকুব যখন অসুস্থ বলে গুজব ছড়ায়, তখন আলফনসো এক চরম ঔদ্ধত্যপূর্ণ চিঠিতে তাঁকে উপহাস করে লেখে: “তুমি সাগর পার হয়ে আসতে ভয় পেলে তোমার জন্য জাহাজ পাঠিয়ে দিচ্ছি—নইলে আমিই আফ্রিকায় এসে তোমাকে তোমার ঘর থেকে তাড়াব!”',
              'অহংকারের জবাবে খলিফা ইয়াকুব সেই চিঠির পেছনে পবিত্র কুরআনের আয়াত (সূরা নামল: ৩৭) লিখে পাঠান: “তুমি তাদের কাছে ফিরে যাও; আমরা তাদের বিরুদ্ধে এমন সৈন্যবাহিনী নিয়ে আসব যার মোকাবিলা করার শক্তি তাদের নেই, আর আমরা অবশ্যই তাদের লাঞ্ছিত ও অপমানিত অবস্থায় সেখান থেকে বের করে দেব!”',
            ],
            pointsEn: [
              'Breaking an existing truce in 1194 CE, King Alfonso VIII of Castile raided deep into Seville’s fertile countryside, burning crops and enslaving villagers.',
              'Believing Almohad Caliph Abu Yusuf Yaqub to be weak or distracted in Marrakesh, Alfonso sent an arrogant taunt offering ships to ferry the Caliph across—or threatening to invade Africa himself.',
              'Calmly turning the letter over, Caliph Yaqub inscribed Quran 27:37 in reply: "Return to them, for we will surely come to them with hosts they cannot resist and expel them in humiliation."',
            ],
            sourceBn: 'আল-মু’জিব ফী তালখীসি আখবারিল মাগরিব — মাররাকুশী; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'মাগরিব ও আন্দালুসের সম্মিলিত জিহাদ ও আল-আরাকের পথে যাত্রা',
            titleEn: 'Unified Maghrib & Andalusian Army Marches to Alarcos',
            subtitleBn: 'আফ্রিকা ও স্পেনের মুসলিমদের ঐক্য ও আলফনসোর অহংকারী তাড়াহুড়ো',
            subtitleEn: 'Uniting North African and Andalusian Forces as Impatient Alfonso Refuses Allied Aid',
            pointsBn: [
              '৫৯১ হিজরির রজব মাসে (জুন ১১৯৫) খলিফা আবু ইউসুফ ইয়াকুব (রহ.) বিশাল মুওয়াহহিদুন বাহিনী নিয়ে তারীফা বন্দরে অবতরণ করেন এবং সেভিল ও কর্ডোভা হয়ে সমগ্র আন্দালুসের বীর যোদ্ধাদের সাথে মিলিত হন।',
              'খলিফার সেনাদলে আরব, বার্বার, আন্দালুসীয় স্বেচ্ছাসেবক এবং অঘুজ তীরন্দাজসহ এক অপ্রতিরোধ্য সম্মিলিত শক্তি গড়ে ওঠে, যা শত্রুশিবিরে আতঙ্ক সৃষ্টি করে।',
              'এদিকে ক্যাস্টিলের অষ্টম আলফনসো লিওন ও নাভারের খ্রিস্টান রাজাদের সাহায্যকারী বাহিনী আসার আগেই একাই বিজয়ের গৌরব অর্জনের লোভে তাড়াহুড়ো করে ক্যাস্টিল সীমান্তের আল-আরাক (আলারকোস) দুর্গের সামনে অবস্থান নেয়।',
            ],
            pointsEn: [
              'In Rajab 591 AH (June 1195), Caliph Yaqub crossed Gibraltar with a vast Almohad host, swelling his ranks with eager Andalusian volunteers through Seville and Cordoba.',
              'Arab horsemen, Atlas tribesmen, Andalusian infantry, and Turkic horse-archers welded together into one formidable army.',
              'Eager to monopolize glory before his allies from Leon and Navarre arrived, impatient Alfonso VIII marched alone to fortify the plain below Alarcos Castle.',
            ],
            sourceBn: 'রওদুল কিরতাস; আল-বয়ানুল মুগরিব',
            sourceEn: 'Rawd al-Qirtas; Al-Bayan al-Mughrib',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'যুদ্ধের আগে খলিফার বিনয়, ক্ষমা প্রার্থনা ও চতুর রণবিন্যাস',
        titleEn: 'Caliph’s Humility Before Battle & Tactical Deployment',
        events: [
          {
            titleBn: 'আল-মানসুরের অশ্রুসিক্ত খুতবা ও সৈন্যদের কাছে ক্ষমা প্রার্থনা',
            titleEn: 'Al-Mansur Asks Forgiveness from His Soldiers',
            subtitleBn: '“আমি একজন সাধারণ বান্দা”—প্রবল প্রতাপশালী খলিফার বিনম্র আত্মসমর্পণ আল্লাহর দরবারে',
            subtitleEn: 'Weeping Before His Ranks, the Mighty Sovereign Seeks Pardon From Ordinary Soldiers',
            pointsBn: [
              'যুদ্ধের আগের রাতে খলিফা আবু ইউসুফ ইয়াকুব (রহ.) এক বিরল আধ্যাত্মিক দৃশ্যের অবতারণা করেন—তিনি তাঁর সমস্ত সেনাপতি, আলেম ও সাধারণ সৈন্যদের সমবেত করে অঝোরে কাঁদতে থাকেন।',
              'বিশাল সাম্রাজ্যের অধিপতি হয়েও তিনি বিনয়ে নত হয়ে বললেন: “হে মুসলিমগণ! আমি তোমাদেরই একজন সাধারণ বান্দা মাত্র; শাসনকার্যে যদি আমি তোমাদের কারও প্রতি অবিচার বা ত্রুটি করে থাকি, তবে আল্লাহর ওয়াস্তে আজ আমাকে ক্ষমা করো এবং একমাত্র আল্লাহর সন্তুষ্টির জন্য খাঁটি নিয়তে লড়াই করো!”',
              'খলিফার এই চরম বিনয় ও তাকওয়া দেখে সমস্ত মুজাহিদের চোখে পানি চলে আসে এবং পুরো বাহিনী যেন এক দেহ ও এক প্রাণে পরিণত হয়ে পরদিন আল্লাহর পথে জীবন উৎসর্গ করতে প্রস্তুত হয়।',
            ],
            pointsEn: [
              'On the eve of battle, Caliph Yaqub called together officers, scholars, and common soldiers in a scene of extraordinary humility.',
              'Weeping openly, the powerful ruler begged: "O Muslims, I am merely a weak servant like you—if I have wronged any of you, forgive me for Allah’s sake tonight and purify your hearts for battle!"',
              'Tears streamed across the camp as every soldier forgave his sovereign and renewed his vow to fight purely for God.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; রওদুল কিরতাস',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Rawd al-Qirtas',
          },
          {
            titleBn: 'আন্দালুসীয় বীর ইবনে সানাদীদের অগ্রবর্তী ফাঁদ ও খলিফার গোপন রিজার্ভ',
            titleEn: 'Vanguard Trap Under Ibn Sanadid & Concealed Imperial Reserve',
            subtitleBn: 'পাহাড়ি উপত্যকায় সাদা পতাকা গোপন রেখে ক্যাস্টিলীয় নাইটদের প্রথম ধাক্কা শুষে নেওয়ার পরিকল্পনা',
            subtitleEn: 'Hiding the Royal Almohad Guard Behind Ridges to Spring After Castilian Knights Tire',
            pointsBn: [
              'সমরকৌশলের ক্ষেত্রে খলিফা ইয়াকুব সেদিন অতুলনীয় দূরদর্শিতার পরিচয় দেন—তিনি আলফনসোর ভারী লৌহবর্মধারী নাইটদের প্রথম প্রচণ্ড ধাক্কা সামলানোর জন্য এক গভীর ফাঁদ পাতেন।',
              'সামনের প্রথম সারিতে তিনি মোতায়েন করেন সাহসী উযির আবু ইয়াহইয়া ইবনে আবি হাফসকে এবং ডান-বামে রাখেন আন্দালুসীয় স্বেচ্ছাসেবকদের দুর্ধর্ষ নেতা আবদুল্লাহ ইবনে সানাদীদ ও তীরন্দাজ বাহিনীকে।',
              'আর নিজের প্রকাণ্ড ও সতেজ মুওয়াহহিদুন রাজকীয় বাহিনী ও সাদা বিজয়-পতাকাকে তিনি পার্শ্ববর্তী এক পাহাড়ি উপত্যকার আড়ালে সম্পূর্ণ গোপন রাখেন—যাতে শত্রুরা ভেতরে ঢুকে ক্লান্ত ও বিচ্ছিন্ন হওয়ার পর মরণকামড় বসানো যায়।',
            ],
            pointsEn: [
              'Tactically, Caliph Yaqub designed a patient trap tailored to neutralize Castile’s devastating heavy knight charge.',
              'He stationed Vizier Abu Yahya ibn Abi Hafs in the forward vanguard flanked by fearless Andalusian volunteers under Abdullah ibn Sanadid and swift archers.',
              'Meanwhile, Yaqub hid his towering royal white banner and elite Almohad reserves behind adjacent hills to strike only after the knights spent their fury.',
            ],
            sourceBn: 'আল-বয়ানুল মুগরিব — ইবনে ইযারী; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Al-Bayan al-Mughrib — Ibn Idhari; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'ক্যাস্টিলীয় নাইটদের ত্রিমুখী আক্রমণ ও আবু ইয়াহইয়ার শাহাদাত',
        titleEn: 'Three Heavy Knight Charges & Martyrdom of Abu Yahya',
        events: [
          {
            titleBn: 'ভারী লৌহবর্মধারী নাইটদের ভয়ংকর আঘাত ও আন্দালুসীয়দের দৃঢ়তা',
            titleEn: 'Castilian Knights Batter the Vanguard Three Times',
            subtitleBn: 'দুই বার নাইটদের আক্রমণ ব্যর্থ করা এবং তৃতীয় ধাক্কায় আবু ইয়াহইয়ার বীরোচিত শাহাদাত',
            subtitleEn: 'Repelling Two Heavy Charges Before Abu Yahya Dies Heroically Breaking Enemy Momentum',
            pointsBn: [
              '৯ শাবান ৫৯১ হিজরি (১৯ জুলাই ১১৯৫ খ্রি.) প্রচণ্ড গরমের সকালে দিয়েগো লোপেজ দে হারোর নেতৃত্বে ক্যাস্টিলের ৮ হাজার ভারী লৌহবর্মধারী নাইট বজ্রগর্জনে মুসলিম অগ্রবর্তী সারির ওপর ঝাঁপিয়ে পড়ে।',
              'আন্দালুসীয় বীর ও বার্বার পদাতিকরা প্রাচীরের মতো দাঁড়িয়ে প্রথম দুটি ভয়ংকর চার্জ অবিশ্বাস্য দৃঢ়তায় রুখে দেয় এবং বহু নাইটকে ঘোড়া থেকে ফেলে দেয়।',
              'অবশেষে তৃতীয়বারের প্রবল আঘাতে ক্যাস্টিলীয় নাইটরা অগ্রবর্তী সারি ভেদ করতে সক্ষম হয়—সেখানেই বীরের মতো লড়াই করতে করতে উযির আবু ইয়াহইয়া (রহ.) শাহাদাত বরণ করেন, আর অহংকারী নাইটরা নিজেদের জয়ী ভেবে আরও গভীর ভেতরে ঢুকে পড়ে।',
            ],
            pointsEn: [
              'On 9 Shaban 591 AH (19 July 1195), Diego Lopez de Haro led roughly 8,000 iron-clad Castilian knights thundering down against the Muslim vanguard.',
              'Holding like stone, Andalusian infantry and Berber horsemen repelled the first two savage charges, unhorsing scores of knights.',
              'On the third shock, the vanguard finally parted as Vizier Abu Yahya (RA) fell a martyr, luring the jubilant knights deep into the valley pocket.',
            ],
            sourceBn: 'আল-বয়ানুল মুগরিব; স্প্যানিশ ক্রনিকল (De Rebus Hispaniae)',
            sourceEn: 'Al-Bayan al-Mughrib; De Rebus Hispaniae',
          },
          {
            titleBn: 'ক্লান্ত ও বিচ্ছিন্ন ক্যাস্টিলীয় বাহিনীর ওপর খলিফার আচমকা আবির্ভাব',
            titleEn: 'Caliph Yaqub Emerges from Behind the Hills',
            subtitleBn: 'জুলাইয়ের রোদে ক্লান্ত শত্রুর সামনে গগনবিদারী ঢাক ও সাদা পতাকার আকস্মিক বজ্রাঘাত',
            subtitleEn: 'Drums Thunder as Fresh Almohad Ranks Seal Off the Overextended Castilians',
            pointsBn: [
              'জুলাই মাসের তীব্র রোদে ভারী লোহার বর্মে ঢাকা ক্যাস্টিলীয় নাইটরা যখন জয়ের নেশায় ক্লান্ত, তৃষ্ণার্ত ও নিজেদের মূল পদাতিকদের থেকে বিচ্ছিন্ন হয়ে পড়েছিল—ঠিক তখনই খলিফা ইয়াকুবের ফাঁদ বন্ধ হয়।',
              'হঠাৎ পাহাড়ের আড়াল থেকে খলিফার সাদা রাজকীয় পতাকা আকাশে উড়ে ওঠে এবং গগনবিদারী মুওয়াহহিদুন ঢাকের শব্দের সাথে সতেজ হাজার হাজার অশ্বারোহী দিগন্ত কাঁপিয়ে বেরিয়ে আসে।',
              'একই সময়ে দুই পাশে অবস্থিত আন্দালুসীয় ও তুর্কি তীরন্দাজরা নাইটদের পালানোর পথ ঘিরে ফেলে ঘোড়া ও আরোহীদের ওপর তীরের বৃষ্টি ঝরাতে শুরু করে।',
            ],
            pointsEn: [
              'Exhausted beneath heavy steel in scorching July heat and separated from their own infantry, the knights suddenly saw their triumph turn to nightmare.',
              'Booming war-drums shook the ridges as Caliph Yaqub unfurled the white imperial banner and charged down with his untouched Almohad elite.',
              'Meanwhile, agile Andalusian and horse-archer wings swept round both flanks, raining deadly volleys into knights and steeds alike.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; রওদুল কিরতাস',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Rawd al-Qirtas',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'আলফনসোর বাহিনীর চরম পরাজয় ও আলারকোস দুর্গের পতন',
        titleEn: 'Crushing Castilian Defeat & Fall of Alarcos Castle',
        events: [
          {
            titleBn: 'রাজা অষ্টম আলফনসোর পালিয়ে তোলেদোয় আশ্রয় গ্রহণ',
            titleEn: 'King Alfonso VIII Flees to Toledo',
            subtitleBn: 'ত্রিশ হাজারের মতো খ্রিস্টান সৈন্যের পতন ও দম্ভী রাজার শোচনীয় পলায়ন',
            subtitleEn: 'Military Orders Decimated as Shattered Alfonso Flees Back to Toledo',
            pointsBn: [
              'চারদিক থেকে মুসলিমদের সাঁড়াশি আক্রমণে ক্যাস্টিলের অপরাজেয় বলে দাবি করা সেনাবাহিনী তাসের ঘরের মতো ভেঙে পড়ে; সেদিন প্রায় ২০ থেকে ৩০ হাজার খ্রিস্টান সৈন্য নিহত হয়।',
              'বিশেষত খ্রিস্টান বিশ্বের দুর্ধর্ষ ক্যালাত্রাভা ও সান্তিয়াগো নাইট অর্ডারের অধিকাংশ প্রবীণ ও অভিজাত যোদ্ধা এই রণাঙ্গনে প্রাণ হারায়।',
              'যে রাজা অষ্টম আলফনসো আফ্রিকায় ঢোকার হুমকি দিয়েছিল, সেই রাজা প্রাণ বাঁচাতে রণাঙ্গন, রাজকীয় পতাকা ও ভাণ্ডার ফেলে পালিয়ে তোলেদোয় ঢোকে এবং ক্ষোভে শপথ করে যে প্রতিশোধ না নেওয়া পর্যন্ত চুল কাটবে না।',
            ],
            pointsEn: [
              'Surrounded on every quarter, Castile’s famed field army shattered completely, leaving an estimated 20,000–30,000 Christian soldiers dead on the plain.',
              'The elite military Orders of Calatrava and Santiago were virtually annihilated in the fierce encirclement.',
              'Humiliated after boasting he would invade Africa, Alfonso VIII galloped in panic back to Toledo, leaving his standards and treasury on the field.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ১০; আল-বয়ানুল মুগরিব',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 10; Al-Bayan al-Mughrib',
          },
          {
            titleBn: 'আলারকোস দুর্গের পতন ও ২০ হাজারেরও বেশি বন্দীর মুক্তিদান',
            titleEn: 'Surrender of Alarcos Castle & Release of 20,000+ Captives',
            subtitleBn: 'প্রতিশোধের বদলে ইসলামী উদারতায় হাজার হাজার বন্দীকে অভাবনীয় ক্ষমা প্রদর্শন',
            subtitleEn: 'Unprecedented Clemency Frees Over 20,000 Christian Prisoners',
            pointsBn: [
              'যুদ্ধে পরাজিত হয়ে দিয়েগো লোপেজ দে হারো ও তাঁর অবশিষ্ট কয়েক হাজার সৈন্য পাহাড়ের চূড়ায় আলারকোস দুর্গের ভেতরে ঢুকে আশ্রয় নেয়, কিন্তু মুসলিম বাহিনী দুর্গটি ঘিরে ফেলায় তারা আত্মসমর্পণে বাধ্য হয়।',
              'বিজয়ের চূড়ায় দাঁড়িয়ে খলিফা ইয়াকুব (রহ.) এমন এক হৃদয়স্পর্শী ইসলামী উদারতা ও বদান্যতার পরিচয় দেন যা ইউরোপীয় ইতিহাসেও বিস্ময় জাগিয়েছিল।',
              'কোনো প্রতিশোধমূলক হত্যাকাণ্ড নয়—বরং মুসলিম বন্দীদের মুক্তির বিনিময়ে ও একান্ত দয়াবশত তিনি প্রায় ২০ থেকে ২৪ হাজার বন্দী খ্রিস্টান সৈন্যকে নিঃশর্ত ক্ষমা করে নিরাপদে নিজ দেশে ফেরত পাঠিয়ে দেন।',
            ],
            pointsEn: [
              'Diego Lopez and roughly five thousand survivors barricaded themselves inside Alarcos Castle, only to surrender shortly after encirclement.',
              'Standing at the pinnacle of victory, Caliph Yaqub displayed magnanimity that stunned medieval Europe.',
              'Refusing vengeful slaughter, he exchanged captives for Muslim prisoners and generously freed over 20,000 Christian soldiers without harm.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; রওদুল কিরতাস',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Rawd al-Qirtas',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: '“আল-মানসুর বিল্লাহ” উপাধি ও ইসলামী স্থাপত্যের স্বর্ণ-নিদর্শন',
        titleEn: 'Title "Al-Mansur Billah" & Architectural Legacy',
        events: [
          {
            titleBn: 'হিত্তিন ও আলারকোস—পূর্ব ও পশ্চিমে ইসলামের জোড়া বিজয়',
            titleEn: 'Hattin in the East, Alarcos in the West',
            subtitleBn: 'মুসলিম বিশ্বের দুই প্রান্তে বিজয়ের জোয়ার ও “আল-মানসুর বিল্লাহ” খ্যাতি লাভ',
            subtitleEn: 'Twin Triumphs Across Islam’s Frontiers Crown Yaqub as "Victorious by Allah"',
            pointsBn: [
              '১১৮৭ খ্রিস্টাব্দে পূর্বে সুলতান সালাহুদ্দিন আইয়ুবীর হিত্তিন বিজয় ও জেরুজালেম মুক্তির মাত্র আট বছর পর পশ্চিমে আলারকোসের এই মহাবিজয় সমগ্র মুসলিম বিশ্বে অভূতপূর্ব জাগরণ ও আনন্দের জোয়ার এনে দেয়।',
              'পূর্ব ও পশ্চিমে ইসলামের এই যুগল গৌরব মুসলিম উম্মাহর হৃত আত্মবিশ্বাস ফিরিয়ে আনে এবং খ্রিস্টান ইউরোপের ক্রুসেড ও রিকনকুইস্তা—দুটি অভিযানকেই সাময়িকভাবে স্তব্ধ করে দেয়।',
              'এই ঐতিহাসিক বিজয়ের পর থেকেই খলিফা আবু ইউসুফ ইয়াকুব ইতিহাসে “আল-মানসুর বিল্লাহ” (আল্লাহর সাহায্যে চিরবিজয়ী) উপাধিতে চিরস্মরণীয় হয়ে ওঠেন।',
            ],
            pointsEn: [
              'Coming merely eight years after Salahuddin’s triumph at Hattin and the liberation of Jerusalem in the East, Alarcos ignited celebration across the Muslim West.',
              'Together, these twin victories restored Islamic confidence and stalled offensive pressure across both Syria and Iberia.',
              'From that day forward, Caliph Abu Yusuf Yaqub entered history forever under the title "Al-Mansur Billah"—Victorious by Allah.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Al-Kamil fit-Tarikh; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'সেভিলের গিরালদা মিনার, মারাক্কেশের কুতুবিয়া ও রাবাতের হাসান মিনার',
            titleEn: 'Monumental Legacy — Giralda, Kutubiyya & Hassan Tower',
            subtitleBn: 'দশ বছরের শান্তি ও বিশ্বঐতিহ্যের তিন কালজয়ী ইসলামী স্থাপত্যের পূর্ণতা',
            subtitleEn: 'A Ten-Year Frontier Truce & Completing Three Masterpieces of Islamic Architecture',
            pointsBn: [
              'আলারকোসের মহাবিজয়ের পর খলিফা আল-মানসুর আশপাশের একাধিক দুর্গ মুক্ত করেন এবং ক্যাস্টিলকে ১০ বছরের জন্য শান্তিচুক্তিতে বাধ্য করে আন্দালুসের সীমান্ত সম্পূর্ণ নিরাপদ করেন।',
              'এই বিজয়ের পর মহান আল্লাহর প্রতি কৃতজ্ঞতা প্রকাশ ও গনিমতের অর্থে জনকল্যাণের নিদর্শন হিসেবে তিনি সেভিলের বিখ্যাত জামে মসজিদের মিনার (যা আজও গিরালদা নামে বিশ্বখ্যাত), মারাক্কেশের কুতুবিয়া মিনার ও রাবাতের হাসান মিনারসহ অসংখ্য হাসপাতাল নির্মাণ বা পূর্ণাঙ্গ রূপ দান করেন।',
              'এই স্থাপত্যকীর্তিগুলো আজও আন্দালুস ও মাগরিবের সোনালি ইসলামী যুগের নীরব ও গৌরবময় সাক্ষী হয়ে দাঁড়িয়ে আছে।',
            ],
            pointsEn: [
              'Following up the victory, al-Mansur reclaimed key frontier fortresses and compelled Castile to sign a ten-year truce safeguarding Al-Andalus.',
              'In gratitude to Allah and using campaign proceeds, he completed or patronized iconic landmarks including Seville’s Giralda minaret, Marrakesh’s Kutubiyya tower, Rabat’s Hassan Tower, and public hospitals.',
              'Even centuries later, those soaring towers stand as living monuments to the vigor and splendor of the Almohad golden age.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; নাফহুত তীব',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Nafh al-Tib',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 30. BATTLE OF LAS NAVAS DE TOLOSA / AL-UQAB (সফর ৬০৯ হিজরি / ১৬ জুলাই ১২১২ খ্রি.)
  // =========================================================================
  las_navas: buildWarBundle({
    warId: 'las_navas',
    datePlaceBn: '১৫ সফর ৬০৯ হিজরি (১৬ জুলাই ১২১২ খ্রি.) · হিসনুল উকাব (লাস নাভাস দে তোলোসা), স্পেন',
    datePlaceEn: '15 Safar 609 AH (16 July 1212 CE) · Hisn al-Uqab (Las Navas de Tolosa), Spain',
    battleShortBn: 'লাস নাভাস দে তোলোসা যুদ্ধ (আল-উকাব)',
    battleShortEn: 'Battle of Las Navas de Tolosa (Al-Uqab)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'পোপ তৃতীয় ইনোসেন্টের ক্রুসেড ঘোষণা ও ইউরোপীয় মহাজোট',
        titleEn: 'Pope Innocent III’s Crusade & Pan-European Coalition',
        events: [
          {
            titleBn: 'আলারকোসের প্রতিশোধে পোপের ডাকে স্পেন ও ইউরোপের সম্মিলিত ক্রুসেড',
            titleEn: 'Papal Crusade Unites Rival Christian Kingdoms',
            subtitleBn: 'প্রতিদ্বন্দ্বী খ্রিস্টান রাজাদের বিরল ঐক্য ও তোলেদোয় ইউরোপীয় ক্রুসেডার সমাগম',
            subtitleEn: 'Pan-European Crusaders Unite Under Papal Decree Against Al-Andalus',
            pointsBn: [
              'আলারকোসের অপমানজনক পরাজয় কিছুতেই ভুলতে না পেরে ক্যাস্টিলের রাজা অষ্টম আলফনসো রোমের পোপ তৃতীয় ইনোসেন্টের কাছে জরুরি আবেদন জানায়; পোপ সমগ্র ইউরোপ জুড়ে আন্দালুসের মুসলিমদের বিরুদ্ধে আনুষ্ঠানিক ক্রুসেড ঘোষণা করেন এবং অংশগ্রহণকারীদের পাপমোচনের ফরমান দেন।',
              'ফলে নিজেদের পুরোনো শত্রুতা ভুলে ক্যাস্টিলের রাজা অষ্টম আলফনসো, আরাগনের রাজা দ্বিতীয় পিটার ও নাভারের রাজা সপ্তম সানচো এক পতাকাতলে আসে।',
              'তাদের সাথে যোগ দেয় নাইটস টেম্পলার, নাইটস হসপিটালার, ক্যালাত্রাভা-সান্তিয়াগো অর্ডার এবং ফ্রান্স ও ইতালি থেকে আসা হাজার হাজার সশস্ত্র ক্রুসেডার নাইট—যা ইতিহাসের এক বিরল খ্রিস্টান মহাজোট।',
            ],
            pointsEn: [
              'Burned by the memory of Alarcos, Alfonso VIII appealed to Pope Innocent III, who proclaimed a formal pan-European crusade granting indulgences to all who marched against Al-Andalus.',
              'Laying aside bitter rivalries, Castile’s Alfonso VIII, Aragon’s Peter II, and Navarre’s Sancho VII forged a rare united front.',
              'Joined by Templars, Hospitallers, Iberian military orders, and thousands of French knights, a massive crusading coalition assembled at Toledo.',
            ],
            sourceBn: 'আল-বয়ানুল মুগরিব — ইবনে ইযারী; রওদুল কিরতাস',
            sourceEn: 'Al-Bayan al-Mughrib — Ibn Idhari; Rawd al-Qirtas',
          },
          {
            titleBn: 'খলিফা মুহাম্মদ আন-নাসিরের অভিযান ও অভ্যন্তরীণ অসন্তোষের বীজ',
            titleEn: 'Caliph Muhammad al-Nasir’s March & Growing Internal Rift',
            subtitleBn: 'সুবিশাল বাহিনীতে জুলুমের বিষ — অভিজ্ঞ আন্দালুসীয় সেনাপতির মৃত্যুদণ্ডের পরিণতি',
            subtitleEn: 'Executing a Respected Andalusian Commander Fractures Muslim Unity',
            pointsBn: [
              'খবর পেয়ে আল-মানসুরের পুত্র মুওয়াহহিদুন খলিফা মুহাম্মদ আন-নাসির বিশাল সেনাবাহিনী নিয়ে আফ্রিকা থেকে আন্দালুসে আসেন এবং পথিমধ্যে কৌশলগত সালভাতিয়েরা দুর্গ জয় করেন।',
              'কিন্তু দুর্গ অবরোধ ও রসদের দীর্ঘসূত্রতায় সেনাবাহিনীর মনোবল কমতে থাকে; এ সময় অনভিজ্ঞ ও ক্ষমতালোভী উযির ইবনে জামি-র প্ররোচনায় খলিফা দুর্গের পতনের জন্য নির্দোষ আন্দালুসীয় সেনাপতি আবু আবদুল্লাহ ইবনে কাদিসকে মৃত্যুদণ্ড দেন।',
              'নিজেদের প্রিয় ও দক্ষ নেতাকে অন্যায়ভাবে হত্যা করায় আন্দালুসীয় আমীর ও সৈন্যদের মনে তীব্র ক্ষোভ, অসন্তোষ ও ভীতির জন্ম হয়—যা মহাযুদ্ধের আগেই মুসলিম বাহিনীর অভ্যন্তরীণ ঐক্য ভেঙে দেয়।',
            ],
            pointsEn: [
              'Al-Mansur’s son, Almohad Caliph Muhammad al-Nasir, crossed into Iberia with a huge army and took Salvatierra Castle.',
              'However, lengthy siege delays strained morale, and under flawed advice from Vizier Ibn Jami, al-Nasir executed popular Andalusian commander Abu Abdullah ibn Qadis.',
              'This unjust execution deeply alienated Andalusian officers and soldiers, sowing fatal division right before the decisive clash.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; নাফহুত তীব — মাক্কারী',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Nafh al-Tib — Al-Maqqari',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'গোপন গিরিপথের বিশ্বাসঘাতকতা ও হিসনুল উকাবে মুখোমুখি অবস্থান',
        titleEn: 'Betrayal of the Mountain Pass & Facing at Al-Uqab',
        events: [
          {
            titleBn: 'দেসপেনাপেরোস গিরিপথ অবরোধ ও এক মেষপালকের দেখানো গোপন পথ',
            titleEn: 'Shepherd Guides Crusaders Around the Blocked Mountain Pass',
            subtitleBn: 'অবরুদ্ধ গিরিপথ এড়িয়ে দুর্গম চোরাই পথে ক্রুসেডারদের নিরাপদ অবতরণ',
            subtitleEn: 'A Local Guide Leads the Crusaders Past the Blocked Sierra Morena Gorge',
            pointsBn: [
              'খলিফা আন-নাসির ক্যাস্টিল ও আন্দালুসের মধ্যবর্তী সিয়েরা মোরেনা পর্বতমালার অত্যন্ত সংকীর্ণ “লোসা” (দেসপেনাপেরোস) গিরিপথে শক্ত প্রহরা বসিয়ে পথ বন্ধ করে রেখেছিলেন—যেখান দিয়ে ক্রুসেডারদের পার হওয়া প্রায় অসম্ভব ছিল এবং তারা রসদ সংকটে ফিরে যাওয়ার কথা ভাবছিল।',
              'ঠিক তখনই স্থানীয় এক খ্রিস্টান মেষপালক (মার্টিন আলহাজা) ক্রুসেডার রাজাদের কাছে এসে পাহাড়ের অজানা ও অরক্ষিত একটি সরু গোপন পথের সন্ধান দেয়।',
              'মেষপালকের দেখানো সেই গোপন পথ ধরেই ক্রুসেডার বাহিনী মুসলিম প্রহরী ব্যূহ এড়িয়ে নিরাপদে পর্বত পেরিয়ে হিসনুল উকাবের পাশেই “মেসা দেল রে” মালভূমিতে শিবির স্থাপন করতে সক্ষম হয়।',
            ],
            pointsEn: [
              'Al-Nasir carefully fortified the narrow Losa Pass in the Sierra Morena mountains, stalling the crusaders until they considered turning back.',
              'At that critical moment, a local shepherd appeared before the Christian kings offering to lead them along a forgotten, unguarded mountain path.',
              'Guided silently around the Muslim blockade, the crusading army emerged intact onto the plateau beside the Muslim camp at Hisn al-Uqab.',
            ],
            sourceBn: 'ক্রনিকল অব ল্যাটিন কিংস অব ক্যাস্টিল; রওদুল কিরতাস',
            sourceEn: 'Chronicle of the Latin Kings of Castile; Rawd al-Qirtas',
          },
          {
            titleBn: 'খলিফার তাঁবুর চারপাশে শিকলবদ্ধ রক্ষীবাহিনী ও ভুল বিন্যাস',
            titleEn: 'Chained Imperial Guard & Flawed Battle Order',
            subtitleBn: 'তলোয়ার চালানোর বদলে শিকলবন্দি রক্ষীব্যূহ ও সামনে অনভিজ্ঞ স্বেচ্ছাসেবকদের সারি',
            subtitleEn: 'Rigid Chained Palisade While Untrained Volunteers Face the First Shock',
            pointsBn: [
              '১৬ জুলাইয়ের যুদ্ধে খলিফা আন-নাসির পাহাড়ের চূড়ায় নিজের লাল রাজকীয় তাঁবুর ভেতর তলোয়ার না ধরে হাতে কুরআন ও বর্ম পরে বসে থাকেন; তাঁর চারপাশে লোহার বর্শা ও শক্ত লোহার শিকলে বেঁধে রাখা হয় ১০ হাজার অভিজাত কালো আফ্রিকান রক্ষীবাহিনী (ইমগারদ)।',
              'রণবিন্যাসেও মারাত্মক কৌশলগত ভুল করা হয়েছিল—সবার সামনে দেওয়া হয় হালকা অস্ত্রধারী অনভিজ্ঞ স্বেচ্ছাসেবকদের, মধ্যভাগে ক্ষুব্ধ আন্দালুসীয় দলগুলোকে এবং পেছনে মূল মাগরিবী মুওয়াহহিদুন সৈন্যদের।',
              'পূর্বের আলারকোসের মতো শৃঙ্খলা, আস্থা ও নমনীয় কৌশলের বদলে বাহিনীতে তখন চলছিল সন্দেহ ও সমন্বয়হীনতা।',
            ],
            pointsEn: [
              'For battle on 16 July, al-Nasir took post atop a knoll inside his crimson tent encircled by thousands of elite guards bound together behind iron chains and upright spears.',
              'His tactical array placed lightly armed volunteers out front, resentful Andalusian wings in the middle, and main Almohad regulars in the rear.',
              'Unlike the cohesion of Alarcos, suspicion and poor coordination plagued the camp.',
            ],
            sourceBn: 'রওদুল কিরতাস; আল-বয়ানুল মুগরিব',
            sourceEn: 'Rawd al-Qirtas; Al-Bayan al-Mughrib',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: '১৬ জুলাইয়ের ভয়াবহ সংঘর্ষ ও মুসলিমদের প্রাথমিক সাফল্য',
        titleEn: 'Fierce Combat of 16 July & Early Muslim Advantage',
        events: [
          {
            titleBn: 'অগ্রবর্তী স্বেচ্ছাসেবকদের শাহাদাত ও মুওয়াহহিদুনদের পাল্টা চাপে ক্রুসেডারদের পতনোন্মুখ অবস্থা',
            titleEn: 'Almohad Counter-Pressure Nearly Breaks the Crusaders',
            subtitleBn: '“এখানেই আমাদের মরতে হবে!”—মুসলিম তীরন্দাজ ও অশ্বারোহীর আঘাতে রাজা আলফনসোর আতঙ্ক',
            subtitleEn: 'Alfonso VIII Despairs of Death Under Relentless Almohad Counterattacks',
            pointsBn: [
              '১৫ সফর ৬০৯ হিজরি (১৬ জুলাই ১২১২) ভোরে ক্রুসেডারদের ভারী অশ্বারোহীরা সামনের স্বেচ্ছাসেবকদের ওপর ঝাঁপিয়ে পড়লে তারা প্রবল প্রতিরোধ গড়ে প্রায় সবাই শাহাদাত বরণ করেন।',
              'কিন্তু ক্রুসেডাররা এগিয়ে আসতেই অভিজ্ঞ মুওয়াহহিদুন কেন্দ্র ও হালকা জেনাতা তীরন্দাজরা দু’পাশ থেকে তীব্র পাল্টা আক্রমণ চালায় এবং ভয়ংকর তীরবর্ষণ শুরু করে।',
              'দুপুরের মধ্যে খ্রিস্টান বাহিনীর অগ্রভাগ ভেঙে ছত্রভঙ্গ হতে শুরু করে; খোদ রাজা অষ্টম আলফনসো মৃত্যুর প্রহর গুনতে গুনতে পাশে থাকা আর্চবিশপ রদ্রিগোকে বলে ওঠে: “আর্চবিশপ, আজ এখানে আমাদের আর বাঁচা নেই—চলো এখানেই মরি!”',
            ],
            pointsEn: [
              'At dawn on 16 July 1212, heavy crusader charges overwhelmed the courageous volunteers who held fiercely until most attained martyrdom.',
              'Advancing further, the crusaders walked into fierce counterattacks and deadly arrow volleys from the main Almohad center and nimble Zenata horsemen.',
              'By midday, Christian lines began buckling so badly that King Alfonso VIII turned in despair to Archbishop Rodrigo crying: "Archbishop, here you and I must die!"',
            ],
            sourceBn: 'ডি রেবাস হিস্পানিয়া — আর্চবিশপ রদ্রিগো হিমেনেজ (প্রত্যক্ষদর্শী); ইবনে ইযারী',
            sourceEn: 'De Rebus Hispaniae — Eyewitness Archbishop Rodrigo; Ibn Idhari',
          },
          {
            titleBn: 'তিন খ্রিস্টান রাজার সর্বশেষ সম্মিলিত রিজার্ভ চার্জ ও আন্দালুসীয়দের সরে যাওয়া',
            titleEn: 'Three Kings’ Final Reserve Charge & Andalusian Withdrawal',
            subtitleBn: 'ক্ষুব্ধ বাহিনীর রণাঙ্গন ত্যাগ ও খলিফার দুই পার্শ্ব অরক্ষিত হয়ে পড়া',
            subtitleEn: 'Alienated Contingents Depart at the Critical Hour, Exposing the Center',
            pointsBn: [
              'আর্চবিশপ রদ্রিগো রাজাকে সান্ত্বনা দিলে চরম মরিয়া হয়ে ক্যাস্টিল, আরাগন ও নাভারের তিন খ্রিস্টান রাজা নিজেদের সমস্ত রিজার্ভ বাহিনী নিয়ে শেষবারের মতো একযোগে আঘাত হানে।',
              'ঠিক সেই নাজুক মুহূর্তেই ইবনে কাদিসের মৃত্যুদণ্ডে ক্ষুব্ধ ও উযিরের দুর্ব্যবহারে অসন্তুষ্ট বেশ কয়েকটি আন্দালুসীয় দল যুদ্ধ না করেই ময়দান ছেড়ে সরে যায়।',
              'আন্দালুসীয় পার্শ্বভাগ হঠাৎ শূন্য হয়ে পড়ায় ক্রুসেডার নাইটরা অনায়াসেই মুসলিম কেন্দ্রের পাশে ঢুকে পড়ে এবং সরাসরি খলিফার পাহাড়ি শিবিরের দিকে উঠে যায়।',
            ],
            pointsEn: [
              'Urged on by the Archbishop, all three Christian kings committed their final royal reserves in a desperate, unified downhill charge.',
              'At that decisive instant, embittered by Ibn Qadis’s execution and court intrigue, several Andalusian wings withdrew from the field without engaging.',
              'Their sudden departure exposed the Almohad flanks, allowing crusader knights to punch straight through toward al-Nasir’s hill.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; আল-বয়ানুল মুগরিব',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Al-Bayan al-Mughrib',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'শিকল-প্রাচীর ভঙ্গ, খলিফার পলায়ন ও আল-উকাবের মহাবিপর্যয়',
        titleEn: 'Breaching the Chained Palissade & Calamity of Al-Uqab',
        events: [
          {
            titleBn: 'নাভারের রাজার নেতৃত্বে খলিফার শিকলবদ্ধ রক্ষীব্যূহ ভঙ্গ',
            titleEn: 'Navarrese Knights Break the Chained Palisade',
            subtitleBn: 'শেষ রক্তবিন্দু পর্যন্ত লড়া শিকলবন্দি প্রহরীদের শাহাদাত ও খলিফার জীবনরক্ষা',
            subtitleEn: 'King Sancho Breaks the Chained Guard as a Bedouin Saves the Caliph',
            pointsBn: [
              'নাভারের রাজা সপ্তম সানচোর বাহিনী সরাসরি পাহাড়ের চূড়ায় উঠে খলিফা আন-নাসিরের লাল তাঁবুর চারপাশের শিকলবদ্ধ আফ্রিকান রক্ষী-প্রাচীরের ওপর প্রবল বেগে আঘাত হানে।',
              'শিকলে বাঁধা রক্ষীরা এক কদমও না নড়ে শেষ নিঃশ্বাস পর্যন্ত লড়ে প্রায় সবাই শাহাদাত বরণ করেন; একজন সাহসী স্প্যানিশ নাইট (আলভার নুনেজ) ঘোড়া ছুটিয়ে লোহার শিকল টপকে ভেতরে ঢুকে পড়ে।',
              'শেষ মুহূর্তে খলিফা আন-নাসিরকে বন্দী হওয়ার হাত থেকে বাঁচাতে একজন মরু-আরব সৈন্য নিজে নিচে নেমে নিজের দ্রুতগামী ঘোটকী খলিফাকে দিয়ে বলে: “দ্রুত পালান আমীর, আল্লাহ আপনার বদলে মুসলিমদের রক্ষা করুন!”—খলিফা জান বাঁচিয়ে জায়েঁন অভিমুখে পালিয়ে যান।',
            ],
            pointsEn: [
              'King Sancho VII of Navarre charged straight up the slope into the chained guards surrounding al-Nasir’s crimson pavilion.',
              'Bound together, the elite guards stood immobile and fought to nearly the last man until heavy chargers vaulted the shattered chains.',
              'Moments before capture, an Arab trooper dismounted and gave his swift mare to the Caliph, enabling al-Nasir to flee toward Jaen.',
            ],
            sourceBn: 'রওদুল কিরতাস; আল-কামিল ফিত-তারীখ, খণ্ড ১০',
            sourceEn: 'Rawd al-Qirtas; Al-Kamil fit-Tarikh, Vol. 10',
          },
          {
            titleBn: 'বিপুল মুসলিম শাহাদাত ও মুওয়াহহিদুন শক্তির অবক্ষয়',
            titleEn: 'Heavy Casualties & Decline of Almohad Power',
            subtitleBn: '‘হিসনুল উকাব’-এর শোকাবহ বিপর্যয় ও খলিফার ভগ্নহৃদয়ে মৃত্যু',
            subtitleEn: 'Massive Martyrdom Seals the Fate of the Almohad Empire',
            pointsBn: [
              'পাহাড়ের চূড়ায় খলিফার পতাকা পড়ে যেতে দেখেই অবশিষ্ট মুসলিম বাহিনীর মনোবল ভেঙে যায় এবং ময়দানে ভয়াবহ বিপর্যয় নেমে আসে।',
              'আন্দালুস ও মাগরিবের হাজার হাজার সাহসী মুজাহিদ, হাফিযে কুরআন ও আলিম সেদিন হিসনুল উকাবের প্রান্তরে শাহাদাত বরণ করেন; এমনকি বহু পলায়নপর সৈন্যকে পিছু হটার পথে নির্মমভাবে হত্যা করা হয়।',
              'আফ্রিকার রাজধানী মারাক্কেশে ফিরে খলিফা মুহাম্মদ আন-নাসির এই মহাবিপর্যয়ের গভীর শোকে মানসিকভাবে ভেঙে পড়েন এবং এক বছরের মাথায় (১২১৩ খ্রি.) বিষণ্ণ অবস্থায় মৃত্যুবরণ করেন।',
            ],
            pointsEn: [
              'Seeing the imperial banner collapse atop the ridge shattered the remaining Muslim ranks into chaotic flight.',
              'Thousands of Andalusian and Maghribi warriors, Quran scholars, and devout citizens attained martyrdom across the field of Al-Uqab.',
              'Returning brokenhearted to Marrakesh, Caliph Muhammad al-Nasir died in deep grief barely a year later.',
            ],
            sourceBn: 'আল-মু’জিব — মাররাকুশী; নাফহুত তীব',
            sourceEn: 'Al-Mu’jib — Al-Marrakushi; Nafh al-Tib',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'আন্দালুসের ক্রমপতন, গ্রানাডার শেষ দীপশিখা ও অনৈক্যের চরম শিক্ষা',
        titleEn: 'Retreat of Al-Andalus, Emirate of Granada & Lesson of Disunity',
        events: [
          {
            titleBn: 'কর্ডোভা ও সেভিলের পতন এবং গ্রানাডার ২৫০ বছরের প্রতিরোধ',
            titleEn: 'Loss of Cordoba & Seville; Granada Holds 250 More Years',
            subtitleBn: 'মহানগরীগুলোর একে একে পতন ও আলহাম্বরার বুকে শেষ আযান',
            subtitleEn: 'Great Andalusian Cities Fall One by One as Granada Stands Until 1492',
            pointsBn: [
              'আল-উকাবের বিপর্যয়ের পর মুওয়াহহিদুন সাম্রাজ্য অভ্যন্তরীণ গৃহযুদ্ধে ভেঙে পড়লে আন্দালুস পুনরায় দুর্বল খণ্ডিত আমীরাতগুলোতে পরিণত হয় এবং ক্যাস্টিল-আরাগন দ্রুত আগ্রাসন শুরু করে।',
              'পরবর্তী কয়েক দশকের মধ্যেই ইসলামী জ্ঞান-বিজ্ঞানের প্রদীপ কর্ডোভা (১২৩৬), ভ্যালেন্সিয়া (১২৩৮), মার্সিয়া (১২৪৩) এবং ঐতিহাসিক সেভিল (১২৪৮) খ্রিস্টান রাজাদের দখলে চলে যায়।',
              'কেবল দক্ষিণের পর্বতঘেরা ‘গ্রানাডা’ (নাসরিদ আমীরাত) ইসলামী সভ্যতার শেষ আলোকবর্তিকা ও আলহাম্বরা প্রাসাদের সৌন্দর্য বুকে ধারণ করে আরও আড়াইশো বছর (১৪৯২ সাল পর্যন্ত) টিকে ছিল।',
            ],
            pointsEn: [
              'As the Almohad Empire tore itself apart in succession wars after Al-Uqab, Al-Andalus splintered once more before the advancing Reconquista.',
              'Within decades, jewels of learning—Cordoba (1236), Valencia (1238), and Seville (1248)—fell one after another.',
              'Only the mountain Emirate of Granada under the Nasrids kept the flame of Andalusian Islam alive for another 250 years until 1492.',
            ],
            sourceBn: 'নাফহুত তীব — মাক্কারী; ইবনে খালদুন (আল-ইবার)',
            sourceEn: 'Nafh al-Tib — Al-Maqqari; Ibn Khaldun (Kitab al-Ibar)',
          },
          {
            titleBn: 'অনৈক্য ও অবিচার যেকোনো বিশাল শক্তিকেও ধ্বংস করে—চিরন্তন শিক্ষা',
            titleEn: 'Timeless Lesson — Injustice & Disunity Undo Even Vast Armies',
            subtitleBn: 'আলারকোস ও লাস নাভাসের তুলনা — উম্মাহর জন্য ইতিহাসের জ্বলন্ত সতর্কবাণী',
            subtitleEn: 'Just Seventeen Years Separate Victory Through Humility from Ruin Through Division',
            pointsBn: [
              'ইতিহাসের এক বিরল তুলনা হলো আলারকোস (১১৯৫) ও লাস নাভাস দে তোলোসা (১২১২)—মাত্র ১৭ বছরের ব্যবধানে একই মুওয়াহহিদুন রাজবংশ দুই বিপরীত পরিণতির সাক্ষী হয়।',
              'আলারকোসে যে বাহিনী খলিফার অশ্রুসিক্ত বিনয়, ন্যায়বিচার ও অটুট ভ্রাতৃত্বের কারণে সংখ্যালঘু হয়েও জয়ী হয়েছিল, লাস নাভাসে জুলুম (ইবনে কাদিস হত্যা), বিলাসিতা, কৌশলগত গাফিলতি ও অভ্যন্তরীণ অনৈক্যের কারণে বিশাল বাহিনী থাকা সত্ত্বেও সেই বংশই ধ্বংস হয়।',
              'ইসলামী ইতিহাসের মহান সমাজবিজ্ঞানী ইবনে খালদুন এই ঘটনা থেকেই চিরন্তন সত্যটি তুলে ধরেছেন যে ন্যায়বিচার ও ঐক্য হারালে বিশালতম সাম্রাজ্যও ভেতর থেকে ভেঙে পড়ে।',
            ],
            pointsEn: [
              'History offers few sharper contrasts than Alarcos (1195) and Las Navas (1212)—separated by a mere seventeen years within the same dynasty.',
              'Where humility, justice, and brotherhood delivered triumph at Alarcos, arbitrary tyranny, complacency, and factional rift wrought calamity at Al-Uqab.',
              'Great historian Ibn Khaldun drew from this fall an enduring law: once justice and unity decay from within, no army’s size can save an empire.',
            ],
            sourceBn: 'ইবনে খালদুন (তারীখ); আল-বয়ানুল মুগরিব',
            sourceEn: 'Ibn Khaldun; Al-Bayan al-Mughrib',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 31. BATTLE FOR PALESTINE & AL-AQSA LIBERATION (১৯১৭–বর্তমান)
  // =========================================================================
  gaza_palestine_resistance: buildWarBundle({
    warId: 'gaza_palestine_resistance',
    datePlaceBn: '১৯১৭ খ্রি. – বর্তমান · ফিলিস্তিন, পবিত্র আল-কুদস (বাইতুল মুকাদ্দাস) ও গাজা উপত্যকা',
    datePlaceEn: '1917 CE – Present · Palestine, Sacred Al-Quds (Jerusalem) & Gaza Strip',
    battleShortBn: 'ফিলিস্তিন ও আল-আকসা মুক্তি সংগ্রাম',
    battleShortEn: 'Struggle for Palestine & Al-Aqsa',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'ইসলামে বাইতুল মুকাদ্দাসের মর্যাদা ও ১৯১৭ সালের বেলফোর ঘোষণা',
        titleEn: 'Sacred Status of Al-Aqsa & the 1917 Balfour Declaration',
        events: [
          {
            titleBn: 'প্রথম কিবলা, ইসরা-মি’রাজের ভূমি ও উমর-সালাহুদ্দিনের আমানত',
            titleEn: 'First Qiblah, Land of Isra & Trust of Umar and Salahuddin',
            subtitleBn: 'নবীদের স্মৃতিবিজড়িত বরকতময় ভূমি ও শতাব্দীব্যাপী শান্তিপূর্ণ সহাবস্থানের ইতিহাস',
            subtitleEn: 'A Blessed Sanctuary of Three Faiths Preserved Through Islamic Justice',
            pointsBn: [
              'মসজিদুল আকসা ও এর চতুষ্পার্শ্ব মুসলিমদের প্রথম কিবলা, মক্কা ও মদিনার পর তৃতীয় পবিত্রতম হারাম এবং রাসূলুল্লাহ (সা.)-এর পবিত্র ইসরা ও মি’রাজের বরকতময় ভূমি—যাকে পবিত্র কুরআনে (সূরা বনী ইসরাঈল: ১) ‘যার চারপাশ আমরা বরকতময় করেছি’ বলে অভিহিত করা হয়েছে।',
              '৬৩৭ খ্রিস্টাব্দে খলিফা হযরত উমর (রা.) রক্তপাতহীন শান্তিতে নগরীর চাবি গ্রহণ করে ঐতিহাসিক ‘উমরিয়া সনদ’ দান করেন এবং ১১৮৭ সালে হিত্তিনের পর সুলতান সালাহুদ্দিন আইয়ুবী ক্ষমা ও সহনশীলতার অনুপম দৃষ্টান্ত স্থাপন করেন।',
              'উমাইয়া থেকে শুরু করে উসমানীয় খিলাফতের শেষ দিন পর্যন্ত শত শত বছর এই পবিত্র ভূমিতে আরব মুসলিম, খ্রিস্টান ও ইহুদি অধিবাসীরা অসাধারণ ধর্মীয় নিরাপত্তা ও প্রতিবেশীসুলভ শান্তিতে বসবাস করত।',
            ],
            pointsEn: [
              'Masjid al-Aqsa is Islam’s first Qiblah, third holiest sanctuary after Makkah and Madinah, and the blessed land of the Prophet’s Isra and Mi’raj (Quran 17:1).',
              'From Caliph Umar’s peaceful Covenant (637 CE) to Salahuddin’s magnanimous liberation (1187 CE), Islamic governance safeguarded its sacred heritage.',
              'Through centuries up to the late Ottoman era, native Muslim, Christian, and Jewish Palestinians lived side by side in peaceful coexistence.',
            ],
            sourceBn: 'পবিত্র কুরআন (১৭:১); সহীহ আল-বুখারী ও মুসলিম; তারীখে তাবারী',
            sourceEn: 'Holy Quran (17:1); Sahih al-Bukhari & Muslim; Tarikh al-Tabari',
          },
          {
            titleBn: '১৯১৭ সালের উসমানীয় পতন, বেলফোর ঘোষণা ও ব্রিটিশ ম্যান্ডেট',
            titleEn: '1917 Ottoman Fall, Balfour Declaration & British Mandate',
            subtitleBn: 'ভূমির মূল অধিবাসীদের মতামত উপেক্ষা করে ঔপনিবেশিক হস্তান্তর ও প্রথম গণপ্রতিরোধ',
            subtitleEn: 'Colonial Promises Over Native Majority Rights Ignite Early Resistance',
            pointsBn: [
              'প্রথম বিশ্বযুদ্ধে উসমানীয় শাসনের পতন ও ব্রিটিশ দখলের মুখে ২ নভেম্বর ১৯১৭ সালে ব্রিটিশ পররাষ্ট্রমন্ত্রী আর্থার বেলফোর ইউরোপীয় জায়নবাদী আন্দোলনের নেতা লর্ড রথসচাইল্ডকে একটি চিঠি দেন—যেখানে ফিলিস্তিনের ৯০ শতাংশের বেশি স্থানীয় আরব জনগণের কোনো সম্মতি ছাড়াই সেখানে “ইহুদি জাতীয় আবাসভূমি” গড়ার প্রতিশ্রুতি দেওয়া হয়।',
              'ব্রিটিশ ম্যান্ডেট শাসনামলে (১৯২০–১৯৪৮) পরিকল্পিত ব্যাপক ইউরোপীয় অভিবাসন, ভূমি দখল ও সশস্ত্র জায়নবাদী মিলিশিয়া গঠনের ফলে ফিলিস্তিনি কৃষক ও সাধারণ মানুষ নিজেদের মাটিতে নিজস্ব অধিকার হারাতে থাকেন।',
              'এই ঔপনিবেশিক অবিচারের বিরুদ্ধে ১৯৩৫ সালে শায়খ ইজ্জুদ্দিন আল-কাসসামের শাহাদাত ও ১৯৩৬–১৯৩৯ সালের মহান ফিলিস্তিনি সাধারণ ধর্মঘট ও গণঅভ্যুত্থান জন্ম নেয়, যা ব্রিটিশ সামরিক দমন-পীড়নের শিকার হয়।',
            ],
            pointsEn: [
              'As Ottoman rule collapsed in World War I, Britain issued the Balfour Declaration on 2 Nov 1917 promising a "Jewish national home" in Palestine without consulting its >90% native Arab majority.',
              'During the 1920–1948 British Mandate, mass immigration, land transfers, and armed militias steadily displaced indigenous Palestinian communities.',
              'Colonial injustice ignited the martyrdom of Shaykh Izz al-Din al-Qassam (1935) and the 1936–1939 Great Palestinian Revolt.',
            ],
            sourceBn: 'ব্রিটিশ আর্কাইভ (বেলফোর ডিক্লারেশন ১৯১৭); জাতিসংঘের ঐতিহাসিক নথি',
            sourceEn: 'Balfour Declaration Archive (1917); UN Historical Records',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: '১৯৪৮ সালের আন-নাকবাহ (মহাবিপর্যয়) ও ১৯৬৭ সালের ছয় দিনের যুদ্ধ',
        titleEn: 'The 1948 Nakba & the 1967 Six-Day War',
        events: [
          {
            titleBn: '১৯৪৮ সালের আন-নাকবাহ — সাড়ে ৭ লক্ষ ফিলিস্তিনির বাস্তুচ্যুতি',
            titleEn: '1948 Nakba — Displacement of 750,000+ Palestinians',
            subtitleBn: 'শত শত গ্রাম উচ্ছেদ, গৃহের চাবি বুকে নিয়ে প্রজন্মের পর প্রজন্ম শরণার্থী জীবন',
            subtitleEn: 'Hundreds of Villages Depopulated as Three-Quarters of a Million Become Refugees',
            pointsBn: [
              '১৯৪৭ সালে স্থানীয় জনগণের তীব্র আপত্তি সত্ত্বেও জাতিসংঘের অন্যায় বিভাজন প্রস্তাব (রেজোলিউশন ১৮১)-এ সংখ্যালঘু নতুন বসতি স্থাপনকারীদের হাতে দেশের অর্ধেকের বেশি ভূমি তুলে দেওয়া হয়; ১৪ মে ১৯৪৮ ব্রিটিশ ম্যান্ডেট শেষ হতেই ইসরায়েল রাষ্ট্র ঘোষিত হয়।',
              'দেইর ইয়াসিন, তানতুরা ও আল-দাওয়াইমাহর মতো ভয়াবহ গণহত্যা ও ৪০০–৫০০টির বেশি ফিলিস্তিনি গ্রাম ধ্বংসের মুখে প্রায় ৭ লক্ষ ৫০ হাজারের বেশি নিরীহ ফিলিস্তিনি নিজ ভিটেমাটি থেকে বিতাড়িত হন।',
              'গৃহের পুরোনো লোহার চাবি ও জমির দলিল বুকে আগলে তাঁরা গাজা, পশ্চিম তীর, জর্ডান, লেবানন ও সিরিয়ার শরণার্থী শিবিরে আশ্রয় নেন—ইতিহাসে এই ট্র্যাজেডি “আন-নাকবাহ” (মহাবিপর্যয়) নামে চির-চিহ্নিত।',
            ],
            pointsEn: [
              'Following UN Partition Resolution 181 over native objections, Israel was declared on 14 May 1948 as British forces withdrew.',
              'Massacres like Deir Yassin and the destruction of 400–500 Palestinian villages drove over 750,000 indigenous Palestinians from their homes.',
              'Carrying iron house keys and land deeds into refugee camps in Gaza, the West Bank, Jordan, Lebanon, and Syria, Palestinians remember this catastrophe as "Al-Nakba."',
            ],
            sourceBn: 'জাতিসংঘ রেজোলিউশন ১৯৪ (১৯৪৮); ঐতিহাসিক নথি ও ওয়ালিদ খালিদীর গবেষণা',
            sourceEn: 'UN General Assembly Resolution 194 (1948); Historical Archives',
          },
          {
            titleBn: '১৯৬৭ সালের জুন যুদ্ধ (আন-নাকসাহ) ও পূর্ব জেরুজালেম-গাজা-পশ্চিম তীর দখল',
            titleEn: 'June 1967 War (Naksa) & Occupation of East Jerusalem, Gaza & West Bank',
            subtitleBn: 'পবিত্র আল-কুদস দখল ও দীর্ঘতম সামরিক দখলদারিত্বের সূচনা',
            subtitleEn: 'Occupation of East Jerusalem and the Remaining Historic Lands of Palestine',
            pointsBn: [
              '১৯৬৭ সালের ৫–১০ জুন ছয় দিনের যুদ্ধে ইসরায়েলি বাহিনী পূর্ব জেরুজালেম (পবিত্র মসজিদুল আকসাসহ), পশ্চিম তীর, গাজা উপত্যকা, মিসরের সিনাই উপদ্বীপ ও সিরিয়ার গোলান মালভূমি সামরিকভাবে দখল করে নেয়।',
              'প্রথমবারের মতো সমগ্র ঐতিহাসিক ফিলিস্তিন সরাসরি সামরিক দখলদারিত্বের অধীনে চলে যাওয়ায় আরও প্রায় ৩ লক্ষ ফিলিস্তিনি দ্বিতীয় দফায় শরণার্থী হন—ইতিহাসে যা “আন-নাকসাহ” নামে পরিচিত।',
              'জাতিসংঘ নিরাপত্তা পরিষদের ২৪২নং প্রস্তাব যুদ্ধের মাধ্যমে ভূমি দখলকে অবৈধ ঘোষণা করে সেনা প্রত্যাহারের দাবি জানালেও অবৈধ বসতি নির্মাণ, ভূমি বাজেয়াপ্ত ও সামরিক নিয়ন্ত্রণ ক্রমেই বিস্তৃত হতে থাকে।',
            ],
            pointsEn: [
              'During the June 1967 Six-Day War, Israel militarily occupied East Jerusalem (including Masjid al-Aqsa), the West Bank, Gaza Strip, Sinai, and the Golan Heights.',
              'Known as "Al-Naksa" (The Setback), it placed all remaining historic Palestine under military occupation and displaced ~300,000 more refugees.',
              'Despite UN Security Council Resolution 242 declaring territorial conquest inadmissible, illegal settlements and military rule steadily entrenched.',
            ],
            sourceBn: 'জাতিসংঘ নিরাপত্তা পরিষদ রেজোলিউশন ২৪২ (১৯৬৭); আন্তর্জাতিক আইন নথি',
            sourceEn: 'UN Security Council Resolution 242 (1967); International Law Records',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: '১৯৭৩-এর রমজান যুদ্ধ, প্রথম ও দ্বিতীয় ইন্তিফাদা (পাথর ও আল-আকসা গণঅভ্যুত্থান)',
        titleEn: '1973 Ramadan War, First & Second Intifadas',
        events: [
          {
            titleBn: '১৯৭৩-এর ১০ রমজান যুদ্ধ ও ১৯৮৭ সালের প্রথম ইন্তিফাদা',
            titleEn: '1973 Ramadan War & the 1987 Stone Intifada',
            subtitleBn: 'বার-লেভ লাইন জয় থেকে নিরস্ত্র কিশোরদের পাথর-হাতে গণজাগরণ',
            subtitleEn: 'From Breaching the Bar-Lev Line to Unarmed Youth Facing Tanks with Stones',
            pointsBn: [
              '১৯৭৩ সালের ৬ অক্টোবর (পবিত্র ১০ রমজান) রোজাদার মিসরীয় ও সিরীয় বাহিনী পানির পাইপের উদ্ভাবনী কৌশলে সুয়েজ খালের দুর্ভেদ্য ‘বার-লেভ লাইন’ ভেঙে ইসরায়েলের সামরিক অজেয়তার অহংকার চূর্ণ করে দেয়।',
              '১৯৮৭ সালের ডিসেম্বরে গাজার জাবালিয়া শরণার্থী শিবিরে এক ট্রাক দুর্ঘটনায় চার ফিলিস্তিনি শ্রমিক নিহত হলে দুই দশকের দখলদারিত্বের বিরুদ্ধে বিস্ফোরিত হয় “প্রথম ইন্তিফাদা” (পাথরের গণঅভ্যুত্থান)।',
              'ট্যাংক ও স্বয়ংক্রিয় অস্ত্রের সামনে নিরস্ত্র ফিলিস্তিনি কিশোর, মা ও বৃদ্ধরা কেবল পাথর ও ধর্মঘট নিয়ে দাঁড়িয়ে বিশ্ববিবেকের সামনে ফিলিস্তিনি আত্মনিয়ন্ত্রণের অধিকারকে অনিবার্য করে তোলেন।',
            ],
            pointsEn: [
              'On 10 Ramadan (6 Oct 1973), fasting Egyptian and Syrian troops breached Sinai’s formidable Bar-Lev Line, shattering the myth of Israeli military invincibility.',
              'In December 1987, the First Intifada erupted across Jabalia and the West Bank after decades of military occupation.',
              'Unarmed teenagers, mothers, and elders confronting armored columns with stones and civil resistance forced the Palestinian cause back onto the world conscience.',
            ],
            sourceBn: 'আন্তর্জাতিক সামরিক ও জাতিসংঘের প্রতিবেদন (১৯৭৩–১৯৯৩)',
            sourceEn: 'International Historical & UN Reports (1973–1993)',
          },
          {
            titleBn: '২০০০ সালের দ্বিতীয় (আল-আকসা) ইন্তিফাদা ও শিশু মুহাম্মদ আল-দুররার শাহাদাত',
            titleEn: '2000 Al-Aqsa Intifada & Iconic Resilience',
            subtitleBn: 'পবিত্র আল-আকসায় অনুপ্রবেশের প্রতিবাদ ও ১৭ বছরব্যাপী অবরুদ্ধ গাজার সূচনা',
            subtitleEn: 'Defending Haram al-Sharif and Enduring a Crippling Blockade Since 2007',
            pointsBn: [
              '২০০০ সালের ২৮ সেপ্টেম্বর এরিয়েল শ্যারন সহস্রাধিক সশস্ত্র প্রহরী নিয়ে পবিত্র মসজিদুল আকসা প্রাঙ্গণে উসকানিমূলক অনুপ্রবেশ করলে “দ্বিতীয় ইন্তিফাদা” বা আল-আকসা গণঅভ্যুত্থান শুরু হয়।',
              'গাজায় পিতার পেছনে লুকিয়ে থাকা ১২ বছরের শিশু মুহাম্মদ আল-দুররার গুলিতে শাহাদাতের মর্মান্তিক দৃশ্য সমগ্র বিশ্বের টেলিভিশনে ভেসে উঠে কোটি মানুষের হৃদয় কাঁপিয়ে দেয়।',
              'প্রবল প্রতিরোধের মুখে ২০০৫ সালে ইসরায়েল গাজার ভেতরের স্থল-বসতিগুলো সরিয়ে নিতে বাধ্য হলেও ২০০৭ সাল থেকে ছোট্ট উপকূলীয় গাজা উপত্যকার ওপর এক নজিরবিহীন স্থল, জল ও আকাশ অবরোধ (মুক্ত আকাশের কারাগার) চাপিয়ে দেয়।',
            ],
            pointsEn: [
              'In September 2000, Ariel Sharon’s heavily armed entry into Masjid al-Aqsa sparked the Second (Al-Aqsa) Intifada.',
              'Images of 12-year-old Muhammad al-Durrah martyred while clinging to his father shook consciences across the globe.',
              'Though forced to dismantle settlements inside Gaza in 2005, Israel imposed a suffocating land, sea, and air blockade on the Strip beginning in 2007.',
            ],
            sourceBn: 'জাতিসংঘ ও মানবাধিকার সংস্থার প্রামাণ্য নথি (২০০০–২০০৭)',
            sourceEn: 'UN & International Human Rights Documentation (2000–2007)',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'অবরুদ্ধ গাজার ধারাবাহিক যুদ্ধ (২০০৮–২০২১) ও ২০২৩–বর্তমানের অকল্পনীয় সংগ্রাম',
        titleEn: 'Blockaded Gaza Wars (2008–2021) & 2023–Present Crisis',
        events: [
          {
            titleBn: '২০০৮–২০০৯, ২০১২, ২০১৪ ও ২০২১ (সাইফুল কুদস)-এর যুদ্ধগুলোতে গাজার অটল ধৈর্য',
            titleEn: 'Successive Assaults on Gaza (2008, 2012, 2014, 2021)',
            subtitleBn: 'অবরোধের মাঝেও শেখ জাররাহ ও আল-আকসা রক্ষায় অটুট ‘সুমুদ’ বা দৃঢ়তা',
            subtitleEn: 'Enduring Repeated Military Assaults With Unbroken Steadfastness (Sumud)',
            pointsBn: [
              'নিশ্ছিদ্র অবরোধের ভেতরে বন্দী গাজা উপত্যকার ওপর ২০০৮–০৯, ২০১২ এবং ২০১৪ সালে ভয়াবহ বিমান ও স্থল হামলা চালানো হয়, যাতে হাজার হাজার বেসামরিক নাগরিক ও শিশু প্রাণ হারান এবং শত শত মসজিদ-হাসপাতাল ক্ষতিগ্রস্ত হয়।',
              '২০২১ সালের পবিত্র রমজানে জেরুজালেমের শেখ জাররাহ পরিবারগুলোর উচ্ছেদ ও আল-আকসায় মুসল্লিদের ওপর হামলার প্রতিবাদে আবারও ব্যাপক সংঘর্ষ ছড়িয়ে পড়ে।',
              'খাদ্য, বিদ্যুৎ ও ওষুধের চরম সংকট সত্ত্বেও গাজাবাসীর অটুট ‘সুমুদ’ (মাতৃভূমি আঁকড়ে অবিচল থাকা) ও হাফিযে কুরআনের প্রজন্ম গড়ে তোলার অদম্য স্পৃহা গোটা বিশ্বকে বিস্মিত করে।',
            ],
            pointsEn: [
              'Under tight blockade, Gaza endured devastating bombardments in 2008–09, 2012, and 2014 that claimed thousands of civilian lives and shattered vital infrastructure.',
              'In Ramadan 2021, forced evictions in Jerusalem’s Sheikh Jarrah and raids inside Al-Aqsa Mosque ignited fierce renewed confrontation.',
              'Even amid scarcity of medicine, water, and electricity, Gazans’ unbroken "Sumud" (steadfastness) and devotion to memorizing the Quran amazed observers worldwide.',
            ],
            sourceBn: 'জাতিসংঘ ওসিএইচএ (UN OCHA) ও আন্তর্জাতিক মানবাধিকার প্রতিবেদন',
            sourceEn: 'UN OCHA & International Human Rights Reports',
          },
          {
            titleBn: '৭ অক্টোবর ২০২৩ পরবর্তী ভয়াবহ মানবিক বিপর্যয় ও গাজাবাসীর কিংবদন্তিতুল্য সবর',
            titleEn: 'Post-Oct 2023 Humanitarian Catastrophe & Extraordinary Patience',
            subtitleBn: 'ধ্বংসস্তূপের নিচ থেকেও “হাসবুনাল্লাহু ওয়া নি’মাল ওয়াকীল” — বিশ্ববিবেক নাড়ানো ঈমান',
            subtitleEn: 'Unimaginable Suffering Answered With Extraordinary Faith and Endurance',
            pointsBn: [
              '৭ অক্টোবর ২০২৩-এর ঘটনার পর গাজা উপত্যকায় আধুনিক ইতিহাসের অন্যতম ধ্বংসাত্মক সামরিক অভিযান, নিরবচ্ছিন্ন বোমাবর্ষণ এবং খাদ্য-ওষুধ-পানি বন্ধ করে তীব্র মানবসৃষ্ট দুর্ভিক্ষ চাপিয়ে দেওয়া হয়।',
              'হাসপাতাল, বিদ্যালয়, বিশ্ববিদ্যালয় ও শত শত প্রাচীন মসজিদ-গির্জা মাটির সাথে মিশিয়ে দেওয়া হয়; অবুঝ শিশু, নারী, সাংবাদিক ও চিকিৎসকসহ অগণিত মানুষ হতাহত হন এবং প্রায় সমগ্র ২০ লক্ষাধিক গাজাবাসী বারবার বাস্তুচ্যুত হয়ে তাঁবুতে আশ্রয় নিতে বাধ্য হন।',
              'কিন্তু এই অবর্ণনীয় দুঃখ-কষ্টের ভেতরেও সন্তানহারা ফিলিস্তিনি মা ও পিতাদের কান্নাজড়িত কিন্তু প্রশান্ত কণ্ঠে “হাসবুনাল্লাহু ওয়া নি’মাল ওয়াকীল” ও “আলহামদুলিল্লাহ” উচ্চারণ পৃথিবীর কোটি কোটি অমুসলিম হৃদয়েও ইসলাম ও কুরআনের প্রতি গভীর বিস্ময় ও আগ্রহ সৃষ্টি করেছে।',
            ],
            pointsEn: [
              'After Oct 2023, Gaza endured one of modern history’s most destructive campaigns—unrelenting bombardment, siege-induced famine, and collapse of the healthcare system.',
              'Hospitals, universities, homes, and historic mosques were reduced to rubble, killing tens of thousands—heavily women, children, doctors, and journalists—and displacing ~2 million residents.',
              'Yet bereaved mothers and fathers pulling children from rubble while calmly saying "Hasbunallahu wa ni’mal Wakil" (Allah is Sufficient for us) inspired millions across faiths worldwide.',
            ],
            sourceBn: 'জাতিসংঘ (UN OCHA / UNRWA), আন্তর্জাতিক বিচার আদালত (ICJ ২০২৪ নথি)',
            sourceEn: 'UN OCHA / UNRWA; International Court of Justice (ICJ 2024 Proceedings)',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'বিশ্ববিবেকের জাগরণ, হাদিসের সুসংবাদ ও উম্মাহর দায়িত্ব',
        titleEn: 'Global Awakening, Prophetic Glad Tidings & Responsibility of the Ummah',
        events: [
          {
            titleBn: 'আন্তর্জাতিক বিচার আদালত (ICJ) ও বিশ্বজুড়ে ন্যায়বিচারের পক্ষে গণজাগরণ',
            titleEn: 'ICJ Rulings & Worldwide Solidarity Movement',
            subtitleBn: 'আন্তর্জাতিক আদালতের ঐতিহাসিক রায় ও প্রতিটি মহাদেশের রাজপথে মানবতার কণ্ঠস্বর',
            subtitleEn: 'World Court Condemns Unlawful Occupation as Global Youth Stand for Justice',
            pointsBn: [
              '২০২৪ সালে দক্ষিণ আফ্রিকার মামলার প্রেক্ষিতে জাতিসংঘের সর্বোচ্চ আদালত—আন্তর্জাতিক বিচার আদালত (ICJ)—গাজায় সম্ভাব্য গণহত্যা প্রতিরোধে জরুরি অন্তর্বর্তীকালীন নির্দেশ জারি করে।',
              'পাশাপাশি জুলাই ২০২৪-এ দেওয়া ঐতিহাসিক উপদেষ্টামূলক রায়ে ICJ স্পষ্টভাবে ঘোষণা করে যে ১৯৬৭ সাল থেকে পূর্ব জেরুজালেম, পশ্চিম তীর ও গাজায় ইসরায়েলের অব্যাহত দখলদারিত্ব ও বসতি স্থাপন আন্তর্জাতিক আইনে সম্পূর্ণ অবৈধ এবং তা অনতিবিলম্বে শেষ হওয়া উচিত।',
              'পৃথিবীর প্রতিটি মহাদেশের বিশ্ববিদ্যালয় ক্যাম্পাস ও জনপথে ধর্ম-বর্ণ নির্বিশেষে কোটি কোটি মানুষ আজ ফিলিস্তিনের স্বাধীনতা, মানবিক মর্যাদা ও ন্যায়বিচারের পক্ষে সোচ্চার হয়ে উঠেছে।',
            ],
            pointsEn: [
              'In 2024, acting on South Africa’s application, the International Court of Justice (ICJ) issued urgent provisional orders to prevent genocidal acts in Gaza.',
              'In its landmark July 2024 Advisory Opinion, the ICJ ruled Israel’s continued presence and settlements in East Jerusalem, the West Bank, and Gaza unlawful and demanding rapid end.',
              'Across universities and squares on every continent, millions of diverse students and citizens have risen together for Palestinian freedom and justice.',
            ],
            sourceBn: 'আন্তর্জাতিক বিচার আদালত (ICJ Advisory Opinion, জুলাই ২০২৪)',
            sourceEn: 'International Court of Justice (ICJ Advisory Opinion, July 2024)',
          },
          {
            titleBn: 'বাইতুল মুকাদ্দাসের অটল দলের ব্যাপারে রাসূলুল্লাহ (সা.)-এর অমর সুসংবাদ',
            titleEn: 'Prophetic Hadith on the Steadfast Group in Bayt al-Maqdis',
            subtitleBn: 'সত্যের ওপর বিজয়ী ও অটল ‘ত্বায়েফা মানসুরাহ’ এবং আমাদের ঈমানি আমানত',
            subtitleEn: 'Steadfast Champions in Jerusalem & the Lasting Trust Upon Every Believer',
            pointsBn: [
              'রাসূলুল্লাহ (সা.) চৌদ্দ শত বছর আগেই সুসংবাদ দিয়েছেন: “আমার উম্মতের একটি দল সর্বদা সত্যের ওপর স্পষ্টভাবে বিজয়ী ও অটল থাকবে; কোনো বিরোধিতাকারী বা পরিত্যাগকারী কিয়ামত পর্যন্ত তাদের ক্ষতি করতে পারবে না।” সাহাবিরা জিজ্ঞেস করলেন: “হে আল্লাহর রাসূল, তারা কোথায় থাকবে?” তিনি বললেন: “বাইতুল মুকাদ্দাস ও বাইতুল মুকাদ্দাসের আশেপাশে!”',
              'ইতিহাস সাক্ষী—ক্রুসেডের ৮৮ বছর পর সুলতান সালাহুদ্দিন আইয়ুবীর মতো নেতৃত্ব আসার আগে ইমাম গাযালী থেকে শুরু করে নুরুদ্দিন জঙ্গির যুগ পর্যন্ত মুসলিমরা আগে নিজেরা ঈমান, শিক্ষা, চরিত্র ও ভ্রাতৃত্ববোধে সংশোধিত হয়েছিলেন।',
              'তাই ফিলিস্তিন ও পবিত্র আল-আকসার মুক্তির পথ প্রশস্ত করতে প্রতিটি মুসলিমের অপরিহার্য দায়িত্ব হলো কুনুতে নাযিলা ও দোয়া অব্যাহত রাখা, মানবিক সহায়তা দেওয়া এবং ইলম, আমল ও উম্মাহর ঐক্য সুদৃঢ় করা।',
            ],
            pointsEn: [
              'The Prophet (PBUH) foretold: "A group of my Ummah will remain manifest upon the truth, unharmed by opponents or deserters until Allah’s decree arrives." Asked where, he answered: "In Bayt al-Maqdis and its surroundings!"',
              'History reminds us that before Salahuddin liberated Al-Quds after 88 years of Crusader rule, generations rebuilt faith, knowledge, justice, and unity from within.',
              'Supporting Palestine and Al-Aqsa today remains a sacred trust—through heartfelt supplication, humanitarian relief, truthful advocacy, and moral renewal across the Ummah.',
            ],
            sourceBn: 'মুসনাদে আহমাদ, হাদিস ২২৩২০; তাবারানী আল-কাবীর (বাইতুল মুকাদ্দাসের ফযীলত)',
            sourceEn: 'Musnad Ahmad, Hadith 22320; Al-Tabarani al-Kabir',
          },
        ],
      },
    ],
  }),
};
