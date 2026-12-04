import { WarChronicleBundle, buildWarBundle } from './warChroniclesTypes';

export const RASHIDUN_WAR_CHRONICLES: Record<string, WarChronicleBundle> = {
  // =========================================================================
  // 10. DHAT AL-SALASIL / BATTLE OF CHAINS (১২ হিজরি / ৬৩৩ খ্রি.)
  // =========================================================================
  dhat_salasil: buildWarBundle({
    warId: 'dhat_salasil',
    datePlaceBn: 'মুহাররম ১২ হিজরি · কাযিমা (বর্তমান কুয়েত সীমান্ত, দক্ষিণ ইরাক)',
    datePlaceEn: 'Muharram 12 AH · Kazima (Southern Iraq / Kuwait border)',
    battleShortBn: 'যাতুস সালাসিল (শিকলের যুদ্ধ)',
    battleShortEn: 'Battle of Chains (Dhat al-Salasil)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'খলিফা আবু বকর (রা.)-এর ফরমান ও ইরাক অভিযান',
        titleEn: 'Caliph Abu Bakr’s Directive & Iraq Campaign',
        events: [
          {
            titleBn: 'মুসান্না ইবনে হারিসার আবেদন ও খালিদ (রা.)-এর নিয়োগ',
            titleEn: 'Al-Muthanna’s Report & Appointment of Khalid (RA)',
            subtitleBn: 'রিদ্দার ঝড় থামার পর পরাধীন আরবদের মুক্ত করতে সাসানীয় সাম্রাজ্যের বিরুদ্ধে প্রথম অভিযান',
            subtitleEn: 'Following the Ridda Wars, Madinah Mobilizes to Free Iraq’s Arab Tribes from Sassanid Rule',
            pointsBn: [
              '১১ হিজরির শেষভাগে ইয়ামামার ভয়াবহ রিদ্দা যুদ্ধ শেষ হওয়ার পরপরই বকর ইবনে ওয়াইল গোত্রের দূরদর্শী নেতা মুসান্না ইবনে হারিসা (রা.) মদিনায় এসে খলিফা আবু বকর সিদ্দীক (রা.)-এর দরবারে উপস্থিত হন। তিনি জানান, ফোরাত-দজলা অববাহিকার অত্যাচারিত আরব গোত্রগুলো সাসানীয় পারস্য সাম্রাজ্যের করভার ও নির্যাতনে অতিষ্ঠ এবং ইসলামী খিলাফতের সাহায্য পেলে তারা জুলুমের শৃঙ্খল ছিন্ন করতে প্রস্তুত।',
              'মদিনায় তখন সবেমাত্র অভ্যন্তরীণ বিদ্রোহ শান্ত হয়েছে; তবুও মুসান্না (রা.)-এর আবেদনে সাড়া দিয়ে আবু বকর (রা.) ইরাক সীমান্তে পূর্ণাঙ্গ সামরিক অভিযান পাঠানোর ঐতিহাসিক সিদ্ধান্ত নেন। তিনি মুসান্নাকে অবিলম্বে ফিরে গিয়ে প্রস্তুতি নিতে বলেন এবং ইয়ামামায় অবস্থানরত অজেয় সেনাপতি খালিদ ইবনে ওয়ালিদ (রা.)-কে ১০ হাজার (পরবর্তীতে মুসান্নাসহ ১৮ হাজার) সৈন্য নিয়ে উবুল্লা বন্দরের দিকে কুচকাওয়াজ করার ফরমান জারি করেন।',
              'উদ্বোধনী বার্তায় খলিফা কঠোর নির্দেশ দেন—কেউ জোরপূর্বক অভিযানে যেতে বাধ্য নয়, যেন কেবল নিবেদিতপ্রাণ মুজাহিদরাই যোগ দেয় এবং পথিমধ্যে সাধারণ কৃষক ও অহিংস নাগরিকদের বিন্দুমাত্র ক্ষতি না হয়। এটিই ছিল বিশ্ব-ইতিহাসের অন্যতম বৃহৎ পরাশক্তি সাসানীয় সাম্রাজ্যের বিরুদ্ধে ইসলামী খিলাফতের সুশৃঙ্খল, ন্যায়নিষ্ঠ ও নৈতিক অভিযাত্রার সূচনা।',
            ],
            pointsEn: [
              'Shortly after the fierce Ridda campaign in Yamamah concluded, al-Muthanna ibn Haritha (RA) of Bakr ibn Wa’il traveled to Madinah to brief Caliph Abu Bakr (RA). He reported that Arab tribes along the lower Euphrates groaned under crushing Sassanid taxes and frontier oppression and awaited support from Madinah.',
              'Though Madinah had only just recovered from internal upheaval, Caliph Abu Bakr (RA) made the bold strategic decision to secure the Iraqi frontier. He dispatched al-Muthanna ahead to mobilize local horsemen and ordered the undefeated Khalid ibn al-Walid (RA) to march from Yamamah toward Ubullah, building an army of 18,000.',
              'Abu Bakr strictly commanded that no reluctant soldier be conscripted and that local peasants and non-combatants remain completely unharmed. Thus opened the Rashidun Caliphate’s disciplined, principled confrontation with the Sassanid superpower.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৪৩; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 343; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'হরমুযের কাছে ইসলামের ঐতিহাসিক দাওয়াতি পত্র',
            titleEn: 'Historic Letter of Invitation to Hormuz',
            subtitleBn: '‘ইসলাম, জিজিয়া অথবা তরবারি’—পৃথিবীর বুকে অদম্য ঈমানের কালজয়ী ঘোষণা',
            subtitleEn: 'Khalid’s Iconic Ultimatum to Governor Hormuz Before Opening Hostilities',
            pointsBn: [
              'ইরাকের প্রবেশদ্বার উবুল্লা বন্দরের নিষ্ঠুর ও অহংকারী সাসানীয় গভর্নর ছিল হরমুয, যে আরব বেদুঈনদের ওপর চরম নিপীড়ন চালাত বলে প্রজাদের মুখে মুখে প্রবাদ হয়ে গিয়েছিল ‘হরমুযের চেয়েও নিকৃষ্ট অবিশ্বাসী’। ইয়ামামা থেকে যাত্রা শুরু করেই খালিদ (রা.) যুদ্ধ শুরু করার আগে রাসূলুল্লাহ (সা.)-এর সুন্নাহ অনুসারে তার কাছে এক ঐতিহাসিক দাওয়াতি পত্র পাঠান।',
              'পত্রে তিনি সুস্পষ্ট তিনটি পথ প্রস্তাব করেন: প্রথমত, ইসলাম গ্রহণ করে নিরাপত্তা লাভ করো; দ্বিতীয়ত, জিজিয়া বা সুরক্ষাকর দিয়ে ন্যায়বিচারের অধীনে শান্তিতে বসবাস করো; নতুবা তৃতীয়ত, যুদ্ধের জন্য প্রস্তুত হও। চিঠির শেষে খালিদ (রা.) সেই কালজয়ী বাক্যটি লিখে দেন— “তবে জেনে রেখো, আমি এমন এক জাতিকে সাথে নিয়ে এসেছি যারা মৃত্যুকে তেমনই ভালোবাসে, যেমন তোমরা জীবন ও মদকে ভালোবাসো।”',
              'অদম্য ক্ষমতার দম্ভে অন্ধ হরমুয শান্তির দুটি প্রস্তাবই ঘৃণাভরে প্রত্যাখ্যান করে এবং পারস্য সম্রাটকে জরুরি পত্র লিখে বিশাল রাজকীয় বাহিনী সমবেত করে মুসলিমদের গতিরোধ করতে বেরিয়ে পড়ে। খালিদের এই পত্র কেবল রণকৌশল ছিল না, বরং যুগে যুগে সত্যের সৈনিকদের আদর্শ ও মৃত্যুঞ্জয়ী চেতনার এক অমর দলিল হয়ে আছে।',
            ],
            pointsEn: [
              'Guarding Ubullah was Hormuz, a notorious Sassanid frontier satrap whose cruelty toward frontier Arabs had become proverbial. Following Prophetic military ethics before striking, Khalid (RA) dispatched an unmistakable diplomatic ultimatum from Yamamah.',
              'The letter offered three clear choices: embrace Islam and live as brothers, accept the peaceful protection covenant of Jizyah, or face trial by sword. Khalid ended with immortal words: “If you refuse, know that I bring against you men who love death as passionately as you love life and wine.”',
              'Blinded by imperial arrogance, Hormuz spurned peace, sent urgent dispatches to Ctesiphon, and mobilized a massive Persian host to intercept the desert columns. Khalid’s ultimatum remains one of history’s sharpest contrasts between worldly luxury and fearless conviction.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৪৯; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 349; Futuh al-Buldan — Al-Baladhuri',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'খালিদ (রা.)-এর মরু-কৌশল ও ক্লান্তিকর গতিপথ',
        titleEn: 'Khalid’s Desert Maneuver & Exhaustion Strategy',
        events: [
          {
            titleBn: 'তিন ভাগে বিভক্ত মুসলিম বাহিনীর কুচকাওয়াজ',
            titleEn: 'Three-Column Advance into Kazima',
            subtitleBn: 'পানি সংকট এড়াতে ও পারস্য গুপ্তচরদের ধোঁকা দিতে ১৮ হাজার সৈন্যের তিন দিনের পৃথক যাত্রা',
            subtitleEn: 'Staggered Three-Column March Preserves Desert Wells and Confounds Sassanid Intelligence',
            pointsBn: [
              'ইয়ামামা থেকে নিম্ন ইরাকের দিকে যাত্রাপথ ছিল শুষ্ক, কঠিন মরুপ্রান্তর ও সীমিত কূপ-বেষ্টিত; একসাথে ১৮ হাজার সৈন্য ও ঘোড়া-উট নিয়ে চললে পানির কূপগুলো দ্রুত শুকিয়ে যাওয়ার এবং শত্রুর কাছে চলাচলের সংবাদ ফাঁস হওয়ার প্রবল আশঙ্কা ছিল। খালিদ ইবনে ওয়ালিদ (রা.) তাই রণকৌশলের এক চমৎকার দৃষ্টান্ত স্থাপন করেন।',
              'তিনি বাহিনীকে তিন ভাগে বিভক্ত করেন: অগ্রগামী দলের দায়িত্ব দেন হযরত মুসান্না ইবনে হারিসা (রা.)-কে, মধ্যম দলের নেতৃত্বে থাকেন আদি ইবনে হাতিম তাই (রা.) এবং পেছনের মূল দলটি নিয়ে নিজে যাত্রা করেন। প্রতিটি দল একদিনের ব্যবধানে রওনা হয়, যাতে প্রতি রাতে মরুভূমির ঝরনা ও কূপগুলো পুনরায় পানি ভরে ওঠার সুযোগ পায়।',
              'এই বিস্ময়কর সময়ানুবর্তিতার ফলে কোনো তৃষ্ণা বা বিশৃঙ্খলা ছাড়াই তিনটি বাহিনী নির্ধারিত দিনে হাফিরের অদূরে একসাথে এসে মিলিত হয়। অপরদিকে পারস্য গুপ্তচরেরা পরপর তিন দিন পৃথক বাহিনী আসতে দেখে প্রকৃত সৈন্যসংখ্যা ও মূল আক্রমণের লক্ষ্যস্থল নির্ণয় করতে গিয়ে চরম বিভ্রান্তিতে পড়ে যায়।',
            ],
            pointsEn: [
              'The desert road from Yamamah toward lower Iraq ran past sparse waterholes unable to sustain 18,000 men and mounts drinking simultaneously. Khalid ibn al-Walid (RA) solved both logistics and secrecy through a textbook staggered advance.',
              'He split the host into three independent divisions marching one day apart: al-Muthanna (RA) led the vanguard, Adi ibn Hatim (RA) commanded the center, and Khalid brought up the rear. Each night allowed desert springs to replenish naturally before the next column arrived.',
              'By precise timing, all three divisions converged in full strength near Hafir without thirst or disorder, while Sassanid scouts reported conflicting numbers and struggled to anticipate Khalid’s true axis of attack.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৪৮; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 348; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'হাফির থেকে কাযিমায় দ্রুত গতিপথ পরিবর্তন',
            titleEn: 'Sudden Redirection from Hafir to Kazima',
            subtitleBn: 'শত্রুকে ভারী বর্মে দৌড় করিয়ে ক্লান্ত করার পর তাজা অবস্থায় কাযিমার পানি দখল',
            subtitleEn: 'Outmaneuvering Hormuz at Hafir to Claim Kazima’s Fresh Springs First',
            pointsBn: [
              'খালিদ (রা.)-কে প্রতিহত করার জন্য হরমুয আগেভাগেই হাফিরের সমস্ত পানির কূপ দখল করে ওয়েলড-ডিফেন্স বা সুরক্ষিত ব্যূহ গড়ে অপেক্ষা করছিল। কিন্তু হাফিরের কাছে পৌঁছে খালিদ (রা.) শত্রুর সুবিধাজনক অবস্থানে যুদ্ধ না করে আচমকা মরুভূমির ভেতর দিয়ে উবুল্লার প্রবেশপথ কাযিমার দিকে গতিপথ ঘুরিয়ে দেন।',
              'খবর শুনে হরমুযের মাথায় আকাশ ভেঙে পড়ে—কারণ কাযিমা হারানো মানেই উবুল্লার সরবরাহ ও পলায়নের পথ বন্ধ হয়ে যাওয়া। বাধ্য হয়ে ভারী লোহার শিরস্ত্রাণ, বর্ম ও তামার ঢাল পরিহিত পারস্য বাহিনী তীব্র রোদে দীর্ঘ ৫০ মাইল পথ ছুটে কাযিমায় পৌঁছায়, কিন্তু ততক্ষণে মুসলিমরা তাদের হালকা-সাজের বাহন নিয়ে আগেই পৌঁছে গিয়েছিল।',
              'মুসলিম বাহিনী কাযিমার শীতল পানির ঝরনাগুলো দখল করে অনায়াসে বিশ্রাম নেয় ও তৃষ্ণা মেটায়, আর হরমুযের বাহিনী প্রচণ্ড ঘর্মাক্ত, তৃষ্ণার্ত ও ক্লান্ত অবস্থায় মরুভূমির বালির ওপর কোনোমতে ব্যূহ সাজাতে বাধ্য হয়। যুদ্ধের তলোয়ার কোষমুক্ত করার আগেই খালিদ (রা.) কৌশলগত বিজয় অর্ধেক সম্পন্ন করে ফেলেছিলেন।',
            ],
            pointsEn: [
              'Hormuz initially seized the wells at Hafir, expecting the Muslims to exhaust themselves attacking across arid ground. Upon nearing Hafir, however, Khalid (RA) abruptly pivoted his light, swift columns across the desert toward Kazima, threatening Hormuz’s supply base at Ubullah.',
              'Panicked by the threat to his rear, Hormuz abandoned his prepared camp and forced his heavily armored infantry through a grueling forced march to intercept Khalid. Every extra pound of iron mail drained Persian stamina under the desert sun.',
              'The Muslims reached Kazima first, secured every water spring, watered their horses, and rested comfortably while Hormuz’s parched troops stumbled onto the dusty plain and scrambled into line. Half the victory was won by maneuver before a sword was drawn.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৬; তারীখে তাবারী',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 6; Tarikh al-Tabari',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'শিকলবদ্ধ সৈন্য ও হরমুযের বিশ্বাসঘাতকতা',
        titleEn: 'Chained Ranks & Hormuz’s Treachery',
        events: [
          {
            titleBn: 'যাতুস সালাসিল বা শিকলের যুদ্ধ নামকরণের কারণ',
            titleEn: 'Origin of the Name "Battle of Chains"',
            subtitleBn: 'পলায়ন ঠেকাতে নিজেদের কোমরে লোহার শিকল পরা অভিজাত পারস্য পদাতিকের করুণ পরিণতি',
            subtitleEn: 'Elite Persian Infantry Link Together in Iron Chains That Turn Into a Fatal Trap',
            pointsBn: [
              'সাসানীয় বাহিনীর সামনের সারির অভিজাত পদাতিক সৈন্যদের মধ্যে প্রচলিত ছিল এক অদ্ভুত অথচ মরিয়া প্রথা—তারা নিজেদের পা বা কোমর পাঁচ থেকে দশজন করে ভারী লোহার শিকল দিয়ে একে অপরের সাথে বেঁধে নিত। এর ফলে যুদ্ধক্ষেত্রে কারও একার পক্ষে পিছু হটে পালিয়ে যাওয়া অসম্ভব হয়ে পড়ত এবং শত্রুকে তারা অটল প্রাচীরের মতো মনে করত।',
              'ইরাক রণাঙ্গনের প্রথম এই মহাযুদ্ধে পারস্য সৈন্যদের গায়ে ঝনঝন করে ওঠা সেই লোহার শিকলের কারণেই ইতিহাসে যুদ্ধটি ‘যাতুস সালাসিল’ বা ‘শিকলের যুদ্ধ’ নামে অমর হয়ে আছে। হরমুযের ডান বাহুতে সেনাপতি ছিল কুবাদ এবং বাম বাহুতে আনুশজান—যারা ভেবেছিল এই লৌহশৃঙ্খল মুসলিমদের প্রথম ধাক্কা রুখে দেবে।',
              'কিন্তু ইতিহাস প্রমাণ করে দিয়েছে, লোহার শিকল দিয়ে শরীর বাঁধা যায়, ভীত হৃদয়ে সাহস সঞ্চার করা যায় না। যখন আল্লাহর রাস্তায় স্বাধীন ও মৃত্যুঞ্জয়ী মুসলিম যোদ্ধাদের আঘাতে পারস্য ব্যূহ টলতে শুরু করল, তখন এই শিকলই পালাতে উদ্যত সৈন্যদের জন্য চলন্ত মৃত্যুফাঁদে পরিণত হয়েছিল।',
            ],
            pointsEn: [
              'Among elite Sassanid frontline divisions stood a grim tradition: soldiers shackled themselves in groups of five to ten by the waist or ankles with heavy iron chains so none could desert the line. Flanked by wing commanders Qubadh and Anushjan, Hormuz trusted these iron links to break the Arab charge.',
              'Those clanking fetters gave the engagement its unforgettable Arabic name, Dhat al-Salasil—the Battle of Chains. Yet iron forged to compel obedience cannot instill true courage in weary hearts.',
              'Facing free warriors fighting out of conviction rather than compulsion, the chained Persian ranks soon learned that the very shackles meant to enforce steadfastness became an inescapable death trap the moment their line cracked.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫১; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 351; Futuh al-Buldan',
          },
          {
            titleBn: 'দ্বন্দ্বযুদ্ধে হরমুযের ষড়যন্ত্র ও কা’কা (রা.)-এর বীরত্ব',
            titleEn: 'Hormuz’s Duel Ambush & Al-Qa’qa’s Rescue',
            subtitleBn: 'খালিদ (রা.)-কে দ্বন্দ্বযুদ্ধে ডেকে গোপনে ঘাতক লেলিয়ে দেওয়া ও বীর কা’কা (রা.)-এর তাৎক্ষণিক প্রতিশোধ',
            subtitleEn: 'Hormuz Signals Secret Assassins Mid-Duel, Only for Al-Qa’qa (RA) to Cut Them Down',
            pointsBn: [
              'উভয় বাহিনী মুখোমুখি দাঁড়ালে অহংকারী হরমুয নিজের শ্রেষ্ঠত্ব প্রমাণের জন্য মধ্যমাঠে বেরিয়ে এসে খালিদ ইবনে ওয়ালিদ (রা.)-কে দ্বন্দ্বযুদ্ধে আহ্বান জানায়। তবে তার মনে লুকিয়ে ছিল এক জঘন্য বিশ্বাসঘাতকতা: সে আগেই নিজের বাছাই করা ঘাতকদের নির্দেশ দিয়ে রেখেছিল—খালিদ কাছে এলে আমার ইঙ্গিত পাওয়ামাত্রই চারদিক থেকে ঝাঁপিয়ে পড়ে তাঁকে হত্যা করবে।',
              'নির্ভীক খালিদ (রা.) একাই ঘোড়া থেকে নেমে পায়ে হেঁটে এগিয়ে যান। তলোয়ারের ঝনঝনানির পর প্রচণ্ড শক্তিতে তিনি হরমুযকে গলা টিপে মাটিতে চেপে ধরেন; ঠিক তখনই পূর্বপরিকল্পনামতো পারস্য ঘাতকরা তরবারি উঁচিয়ে খালিদের ওপর ঝাঁপিয়ে পড়ে। কিন্তু খালিদের দৃষ্টি ছিল যেমন তীক্ষ্ণ, তেমনি পেছনে সতর্ক প্রহরায় ছিলেন ‘একাই এক হাজার সৈন্যের সমতুল্য’ বীর সাহাবি কা’কা ইবনে আমর (রা.)।',
              'কা’কা (রা.) বিদ্যুৎবেগে ঘোড়া ছুটিয়ে ঘাতকদের মাঝখানে ঢুকে একের পর এক তাদের খণ্ড-বিখণ্ড করে ফেলেন, আর এক হাতে হরমুযকে ধরে রেখেই খালিদ (রা.) সেই বিশ্বাসঘাতক গভর্নরের মস্তক দ্বিখণ্ডিত করে দেন। চোখের সামনে সেনাপতির এই শোচনীয় পরিণতি দেখে পারস্য বাহিনীর বুক কেঁপে ওঠে।',
            ],
            pointsEn: [
              'As the armies arrayed, Hormuz rode forward to challenge Khalid ibn al-Walid (RA) to single combat—concealing a cowardly plot. Before stepping out, he instructed picked royal assassins to rush Khalid on a covert signal and cut him down.',
              'Fearless as ever, Khalid dismounted and met Hormuz on foot. After exchanging fierce blows, Khalid closed in, seized the governor, and pinned him down; instantly, the concealed Persian guards lunged forward with raised blades. Yet Khalid’s vigilant lieutenant, al-Qa’qa ibn Amr (RA)—famed as worth a thousand riders—spotted the treachery in a flash.',
              'Charging like lightning into the ambushers, al-Qa’qa (RA) struck down the assassins one by one while Khalid calmly slew Hormuz with his blade. Watching their proud satrap fall in disgrace shattered Persian morale before the main clash even peaked.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫০–৩৫১; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 350–351; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'সর্বাত্মক আক্রমণ ও পারস্য ব্যূহের পতন',
        titleEn: 'General Assault & Collapse of Persian Lines',
        events: [
          {
            titleBn: 'ক্লান্ত পারস্য বাহিনীর ওপর মুসলিমদের প্রবল ধাক্কা',
            titleEn: 'Muslim Charge Breaks the Exhausted Persian Front',
            subtitleBn: 'আল্লাহু আকবার ধ্বনিতে মুসলিম অশ্বারোহীদের আঘাত ও দুই পারস্য সেনাপতির পলায়ন',
            subtitleEn: 'With Hormuz Dead, Khalid Launches a Decisive All-Out Charge That Breaks Both Persian Wings',
            pointsBn: [
              'বিশ্বাসঘাতক হরমুযের পতনের পর মুহূর্তমাত্র বিলম্ব না করে খালিদ ইবনে ওয়ালিদ (রা.) তাঁর পুরো বাহিনীর প্রতি সর্বাত্মক আক্রমণের নির্দেশ দেন। চারদিক থেকে ‘আল্লাহু আকবার’ তাকবির ধ্বনিতে কাযিমার প্রান্তর প্রকম্পিত হয়ে ওঠে এবং মুসলিম অশ্বারোহী ও পদাতিকরা বজ্রগতিতে পারস্য ব্যূহের ওপর ঝাঁপিয়ে পড়ে।',
              'পানির তৃষ্ণায় কাতর, ৫০ মাইলের ক্লান্তিকর পথচলায় বিধ্বস্ত এবং ভারী লোহার বর্মে জড়সড় পারস্য সৈন্যরা হালকা বর্মধারী, সতেজ ও ক্ষিপ্রগতি মুসলিম যোদ্ধাদের প্রচণ্ড ধাক্কা সামলাতে পারল না। তাদের তীর ও বর্শার প্রতিরক্ষা প্রথম প্রহরেই ভেঙে পড়তে শুরু করে।',
              'সেনাপতিহীন পারস্য কেন্দ্র টুকরো টুকরো হয়ে গেলে ডান ও বাম পার্শ্বের প্রধান দুই সেনাপতি কুবাদ ও আনুশজান প্রাণ বাঁচাতে রণক্ষেত্র থেকে পালিয়ে যায়। তাদের পলায়নের সাথে সাথেই সাসানীয় সৈন্যদের মাঝে চরম বিশৃঙ্খলা ও ছত্রভঙ্গ অবস্থা নেমে আসে।',
            ],
            pointsEn: [
              'The instant Hormuz fell, Khalid (RA) signaled an all-out advance across the entire battle line. Deafening cries of “Allahu Akbar” thundered across Kazima as fresh Muslim horsemen and foot soldiers crashed into the Persian front.',
              'Parched by thirst, drained by their fifty-mile forced march, and weighed down by heavy mail, the Sassanid soldiers buckled swiftly before the agile, determined Muslims.',
              'Once their center ruptured, Persian wing commanders Qubadh and Anushjan abandoned the field to save their lives, unleashing total panic across the remaining imperial ranks.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫১; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 351; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'শিকলবদ্ধ সৈন্যদের বিপর্যয় ও পানি অধিকার',
            titleEn: 'Disaster of the Chained Ranks & Securing Water',
            subtitleBn: 'পিছু হটার সময় শিকলে জড়িয়ে হাজারো সৈন্যের পতন এবং ইরাকি কৃষকদের পূর্ণ নিরাপত্তা ঘোষণা',
            subtitleEn: 'Fleeing Troops Entangle in Their Own Chains While Local Peasants Receive Full Protection',
            pointsBn: [
              'দুই পার্শ্বসেনাপতি পালিয়ে যাওয়ার পর শিকলবদ্ধ পারস্য পদাতিকদের অবস্থা হয় সবচেয়ে শোচনীয়। একজন পড়ে গেলে শিকলের টানে তার পাশের নয়জনও মাটিতে লুটিয়ে পড়ে, আর দিশেহারা হয়ে পালাতে গিয়ে তারা নিজেরাই নিজেদের পায়ে জড়িয়ে মুসলিম তলোয়ারের সহজ শিকারে পরিণত হয়। এভাবে অসংখ্য পারস্য সৈন্য রণাঙ্গনে প্রাণ হারায়।',
              'যুদ্ধ শেষে মুসলিম বাহিনী পুরো কাযিমা প্রান্তর, পারস্য বাহিনীর সুবিশাল রসদভাণ্ডার, উট-ঘোড়া ও অগণিত সমরাস্ত্র অধিকার করে এবং আল-মুসান্না (রা.)-কে পলাতক অবশিষ্টাংশের পেছনে ধাওয়া করার দায়িত্ব দেওয়া হয়।',
              'খলিফা আবু বকর (রা.)-এর কঠোর নির্দেশ অনুযায়ী খালিদ (রা.) তৎক্ষণাৎ ঘোষণা দেন—কাযিমা ও আশপাশের অঞ্চলের কোনো সাধারণ কৃষক, কারিগর বা নিরীহ প্রজাকে বন্দী করা যাবে না; তারা নিরাপদে নিজ নিজ ভূমিতে বসবাস করবে। ইসলামী বিজয়ের এই মানবিক নীতি ইরাকের সাধারণ মানুষকে সাসানীয়দের পরিবর্তে মুসলিম শাসনের প্রতি আকৃষ্ট করেছিল।',
            ],
            pointsEn: [
              'For the chained Persian infantry, retreat became catastrophe. Whenever one soldier stumbled or fell, the iron fetters dragged his comrades down beside him, leaving tangled knots of men helpless before advancing horsemen.',
              'Muslims secured Kazima’s vital springs along with vast weapon stores and pack animals, while Khalid dispatched al-Muthanna ibn Haritha (RA) to pursue the retreating remnants.',
              'Honoring Caliph Abu Bakr’s strict mandate, Khalid proclaimed total safety for all local farmers and non-combatants, leaving them undisturbed on their lands—a moral contrast that quickly won Iraqi villagers’ goodwill over harsh Sassanid rule.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী; তারীখে তাবারী, খণ্ড ৩',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri; Tarikh al-Tabari, Vol. 3',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'বিজয়ের ফল ও খলিফার কাছে গনিমত প্রেরণ',
        titleEn: 'Aftermath & Tribute to Madinah',
        events: [
          {
            titleBn: 'হরমুযের বহুমূল্য মুকুট ও মদিনায় বিজয়-বার্তা',
            titleEn: 'Hormuz’s Jeweled Crown & Dispatch to Madinah',
            subtitleBn: '১ লক্ষ দিরহামের রত্নখচিত মুকুট খালিদকে পুরস্কার ও মদিনাবাসীর জীবনে প্রথম হাতি দর্শন',
            subtitleEn: 'Abu Bakr Awards Hormuz’s 100,000-Dirham Crown to Khalid as Madinah Sees Its First Elephant',
            pointsBn: [
              'বিজয়ের পর যুদ্ধক্ষেত্র থেকে সংগৃহীত বিপুল গনিমতের এক-পঞ্চমাংশ (খুমুস) এবং পারস্য গভর্নর হরমুযের মাথার বহুমূল্য রত্নখচিত রাজমুকুটসহ একটি জীবন্ত রণহস্তী বিজয়ের সুসংবাদবাহী দূতের মাধ্যমে মদিনায় পাঠানো হয়।',
              'পারস্য প্রথা অনুযায়ী গভর্নরের বংশমর্যাদা যত উচ্চ হতো, তার মুকুটের মূল্যও তত বেশি হতো; হরমুয ছিল সম্রাটের নিকটাত্মীয়, তাই তার সেই মুকুটের মূল্য ছিল তখনকার হিসেবে প্রায় এক লক্ষ দিরহাম! ন্যায়পরায়ণ খলিফা আবু বকর (রা.) আইন ও ইনসাফের পূর্ণ মর্যাদা রেখে সেই দুর্লভ মুকুটটি ‘সালাব’ (দ্বন্দ্বযুদ্ধে নিহত শত্রুর ব্যক্তিগত সম্পত্তি) হিসেবে খালিদ বিন ওয়ালিদ (রা.)-কেই প্রদান করেন।',
              'অন্যদিকে মদিনার মসজিদে নববির আঙিনায় যখন সুসজ্জিত পারস্য হাতিটি প্রবেশ করানো হলো, মদিনাবাসী নারী-পুরুষ ও শিশুরা বিস্ময়ে হতবাক হয়ে তা দেখতে ছুটে এসেছিল—ইসলামের রাজধানী সেদিনই বিশ্ব-সাম্রাজ্যের নতুন যুগের পদধ্বনি অনুভব করেছিল।',
            ],
            pointsEn: [
              'Following the victory, Khalid sent the state fifth (khums) of the spoils to Madinah alongside Hormuz’s jeweled diadem and a captured Sassanid war elephant.',
              'Under Persian noble custom, crown value signified rank; as a royal kinsman, Hormuz wore a diadem worth 100,000 dirhams. Caliph Abu Bakr (RA) faithfully upheld Prophetic precedent and awarded the crown directly to Khalid as personal duel spoils (salab).',
              'Meanwhile, as the towering war elephant was paraded through Madinah, astonished citizens marveled at a creature few had ever seen—a vivid emblem that Islam had crossed from Arabia onto the imperial stage.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫২; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 352; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'ইরাকের প্রবেশদ্বার উন্মুক্ত হওয়া',
            titleEn: 'Opening the Gateway to Iraq',
            subtitleBn: 'সাসানীয় অহংকারের প্রথম ফাটল এবং উবুল্লাহ বন্দর ও নিম্ন ইরাক জয়ের সূচনা',
            subtitleEn: 'First Decisive Victory Over Persia Unlocks Ubullah and Lower Mesopotamia',
            pointsBn: [
              'যাতুস সালাসিল বা শিকলের যুদ্ধ ছিল বিশ্বের অন্যতম পরাশক্তি সাসানীয় পারস্য সাম্রাজ্যের বিরুদ্ধে ইসলামী খিলাফতের প্রথম আনুষ্ঠানিক, সুসংগঠিত ও নির্ণায়ক রণাঙ্গনের বিজয়। শতাব্দীর পর শতাব্দী ধরে পারস্য যে সামরিক অজেয়তার মিথ তৈরি করেছিল, কাযিমার বালুপ্রান্তরে খালিদ (রা.)-এর ১৮ হাজার সৈন্য তা চূর্ণবিচূর্ণ করে দেয়।',
              'এই বিজয়ের সাথে সাথেই পারস্য উপসাগরের কৌশলগত গুরুত্বপূর্ণ বাণিজ্যবন্দর উবুল্লা এবং নিম্ন ইরাকের উর্বর ফোরাত উপত্যকার প্রবেশদ্বার মুসলিম বাহিনীর জন্য অবারিত হয়ে যায়।',
              'এখান থেকেই খালিদ ইবনে ওয়ালিদ (রা.) একের পর এক মাজার, ওয়ালাজা, উল্লাইস ও হীরা জয় করে পুরো মেসোপটেমিয়ায় জুলুমের অবসান ঘটিয়ে ন্যায় ও ইসলামের আলো ছড়িয়ে দেওয়ার অপ্রতিরোধ্য বিজয়াভিযান অব্যাহত রাখেন।',
            ],
            pointsEn: [
              'Dhat al-Salasil marked the Rashidun Caliphate’s first formal, decisive triumph against the Sassanid Empire, shattering centuries of Persian military mystique along the desert border of Iraq.',
              'Victory unlocked the vital Gulf port of Ubullah and threw open the fertile plains of lower Mesopotamia to Muslim advancement.',
              'From Kazima, Khalid ibn al-Walid (RA) launched an unbroken campaign through Mazar, Walaja, Ullais, and al-Hirah, dismantling imperial tyranny and ushering in the Islamic era of Iraq.',
            ],
            sourceBn: 'আল-কামিল ফিত-তারীখ, খণ্ড ২; ফুতূহুল বুলদান',
            sourceEn: 'Al-Kamil fit-Tarikh, Vol. 2; Futuh al-Buldan',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 11. BATTLE OF WALAJA (সফর ১২ হিজরি / মে ৬৩৩ খ্রি.)
  // =========================================================================
  walaja: buildWarBundle({
    warId: 'walaja',
    datePlaceBn: 'সফর ১২ হিজরি (মে ৬৩৩ খ্রি.) · ওয়ালাজা, ফোরাত-দজলা অববাহিকা (ইরাক)',
    datePlaceEn: 'Safar 12 AH (May 633 CE) · Walaja, Euphrates-Tigris Basin (Iraq)',
    battleShortBn: 'ওয়ালাজার যুদ্ধ',
    battleShortEn: 'Battle of Walaja',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'পারস্য সম্রাটের পাল্টা সমারোহ ও আন্দরযগরের বাহিনী',
        titleEn: 'Sassanid Counter-Mobilization under Andarzaghar',
        events: [
          {
            titleBn: 'মাজারের পরাজয়ের পর সাসানীয়দের বৃহৎ সমাবেশ',
            titleEn: 'Grand Sassanid Rally after Battle of the River',
            subtitleBn: 'পরপর দুই পরাজয়ের প্রতিশোধ নিতে খোরাসান ও খ্রিস্টান-আরব মিত্রদের ৬০ হাজার সৈন্যের জোট',
            subtitleEn: 'After Two Defeats, Persia Marshals 50,000–60,000 Regulars and Allied Tribes at Walaja',
            pointsBn: [
              'কাযিমার যাতুস সালাসিল এবং এরপর মাজারের (নদীর যুদ্ধ) প্রান্তরে পরপর দুইটি শোচনীয় পরাজয় ও প্রধান সেনাপতিদের মৃত্যুতে মাদায়েনের সাসানীয় রাজদরবারে চরম আতঙ্ক ও ক্ষোভ ছড়িয়ে পড়ে।',
              'মুসলিম অগ্রযাত্রা চিরতরে গুঁড়িয়ে দিতে পারস্য সম্রাট ইরান ও খোরাসানের প্রবীণ ও অভিজ্ঞ সেনাপতি আন্দরযগরকে বিশাল রাজকীয় বাহিনী দিয়ে প্রেরণ করে এবং ইরাকের বকর ইবনে ওয়াইলসহ স্থানীয় খ্রিস্টান আরব গোত্রগুলোকে সাথে যুক্ত করে।',
              'ফোরাত ও দজলা নদীর মধ্যবর্তী ওয়ালাজা প্রান্তরে এই দুই শক্তি মিলে প্রায় ৫০ থেকে ৬০ হাজার সৈন্যের এক সুবিশাল ও সুসজ্জিত মহাজোট গড়ে তোলে।',
            ],
            pointsEn: [
              'Stung by consecutive defeats at Chains and the Battle of the River, the Sassanid court in Ctesiphon mobilized a massive counteroffensive.',
              'Veteran Persian general Andarzaghar led seasoned troops raised from Khorasan and central Persia, bolstered by allied Christian Arab tribes from the Iraqi frontier.',
              'Converging at Walaja along the Euphrates-Tigris basin, this combined host reached an imposing 50,000–60,000 warriors.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৫; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 355; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'বাহমান জাযুয়াইহের দ্বিতীয় বাহিনী পৌঁছানোর আগেই আক্রমণ সিদ্ধান্ত',
            titleEn: 'Decision to Strike Before Bahman’s Reinforcements Arrive',
            subtitleBn: 'দুই বৃহৎ পারস্য বাহিনী একত্র হওয়ার পূর্বেই ঝড়ের গতিতে ওয়ালাজায় হাজির হওয়া',
            subtitleEn: 'Lightning Intelligence and Rapid March Catch Andarzaghar Before Bahman Joins Him',
            pointsBn: [
              'শুধু আন্দরযগর নয়, পারস্য রাজদরবার থেকে আরেক দুর্ধর্ষ সেনাপতি বাহমান জাযুয়াইহ আরেকটি বিশাল নিয়মিত বাহিনী নিয়ে ওয়ালাজায় এসে আন্দরযগরের সাথে মিলিত হওয়ার জন্য রওনা দিয়েছিল।',
              'যদি এই দুই মহাসেনা ওয়ালাজায় একত্রিত হতে পারত, তবে প্রায় ১ লক্ষ সৈন্যের মোকাবিলা করা মুসলিমদের ক্ষুদ্র বাহিনীর জন্য প্রায় অসম্ভব হয়ে পড়ত।',
              'চৌকস গোয়েন্দা ব্যবস্থার মাধ্যমে এই খবর পাওয়ামাত্রই খালিদ বিন ওয়ালিদ (রা.) এক মুহূর্ত অপেক্ষা না করে দ্রুতগামী কুচকাওয়াজের মাধ্যমে বাহমান পৌঁছানোর আগেই সফর ১২ হিজরিতে (মে ৬৩৩ খ্রি.) ওয়ালাজার প্রান্তরে গিয়ে আন্দরযগরের মুখোমুখি দাঁড়ান।',
            ],
            pointsEn: [
              'Worse still, another formidable Persian general, Bahman Jadhuyih, was marching rapidly with a second imperial army to merge with Andarzaghar at Walaja.',
              'If those two mighty armies combined, the outnumbered Muslim force of around 15,000–18,000 would face catastrophic odds.',
              'Alerted early by his scout network, Khalid executed a blistering forced march in Safar 12 AH (May 633 CE), striking Walaja before Bahman could arrive.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৬; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 356; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'রাতের আঁধারে দুই পাহাড়ের পেছনে অশ্বারোহী অ্যাম্বুশ',
        titleEn: 'Nocturnal Double-Envelopment Cavalry Ambush',
        events: [
          {
            titleBn: 'বিস্ময়কর ‘ডাবল এনভেলপমেন্ট’ বা সাঁড়াশি পরিকল্পনা',
            titleEn: 'Masterpiece Double-Envelopment Battle Plan',
            subtitleBn: 'টিলা ও নালার আড়ালে ৪ হাজার সওয়ারি লুকিয়ে রেখে সংখ্যালঘু বাহিনীর জয়ের নীলনকশা',
            subtitleEn: 'Concealing Twin 2,000-Man Cavalry Forces Behind Ridges to Trap a Larger Army',
            pointsBn: [
              'ওয়ালাজার রণাঙ্গনটি ছিল দুটি নিচু বালুকাময় পাহাড় বা টিলা ও শুষ্ক নালার মধ্যবর্তী এক প্রশস্ত উপত্যকা সমতল; খালিদ (রা.) আগের দিনেই পুরো ভূ-প্রকৃতি নিখুঁতভাবে জরিপ করে নেন।',
              'সংখ্যায় প্রায় চারগুণ বড় শত্রু বাহিনীকে সম্পূর্ণ ধ্বংস করার জন্য তিনি বিশ্ব-সামরিক ইতিহাসের সবচেয়ে দুর্লভ “ডাবল এনভেলপমেন্ট” বা দুই-মুখী সাঁড়াশি ফাঁদের পরিকল্পনা সাজান।',
              'রাতের ঘন অন্ধকারে তিনি বসর ইবনে আবি রুহম (রা.) ও সাঈদ ইবনে মাররা (রা.)-এর নেতৃত্বে দুটি ২ হাজার (মোট ৪ হাজার) অশ্বারোহী দলকে অতি সন্তর্পণে পারস্য শিবিরের পেছনের দুটি পাহাড়ের আড়ালে লুকিয়ে রাখেন এবং নির্দেশ দেন—সকালের যুদ্ধ চরমে পৌঁছালে খালিদের সংকেত পাওয়ামাত্র যেন উভয় দল পেছন ও দুই পাশ থেকে ঝাঁপিয়ে পড়ে।',
            ],
            pointsEn: [
              'The plain of Walaja stretched between two low sandy ridges and dry drainage channels—terrain Khalid surveyed minutely the day before battle.',
              'Facing an army nearly four times larger, he crafted one of military history’s boldest plans: a full double envelopment achieved by the smaller force.',
              'Under cover of darkness, Khalid hid two 2,000-man cavalry squadrons under Busr ibn Abi Ruhm and Sa’id ibn Marra (RA) behind ridges flanking the Persian rear, ordered to charge on his daytime signal.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৭; সামরিক ইতিহাস ও আল-বিদায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 357; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'ইচ্ছাকৃত কেন্দ্র-পশ্চাদপসরণের ফাঁদ',
            titleEn: 'Calculated Center Yield to Draw the Enemy In',
            subtitleBn: 'দুর্বলতার ভান করে পারস্য মূল বাহিনীকে গভীর উপত্যকার ভেতরে টেনে আনার নিখুঁত কৌশল',
            subtitleEn: 'Feigning Weakness at the Center to Pull Andarzaghar’s Reserves Deep Into the Pocket',
            pointsBn: [
              'দুই বাহু পেছনে লুকানোর ফলে মূল সম্মুখভাগে খালিদ (রা.)-এর হাতে সৈন্য সংখ্যা আরও কমে প্রায় ১০–১২ হাজারের মতো দাঁড়িয়েছিল, কিন্তু সেটিই ছিল তাঁর পরিকল্পনার প্রাণ।',
              'তিনি নিজ বাহিনীর কেন্দ্রভাগকে এমনভাবে হালকা ও নিয়ন্ত্রিত রাখেন যেন অহংকারী আন্দরযগর মনে করে মুসলিমদের কেন্দ্র দুর্বল এবং একটু চাপ দিলেই ভেঙে যাবে।',
              'উদ্দেশ্য ছিল সুস্পষ্ট: আন্দরযগর যেন নিজের সমস্ত রিজার্ভ সৈন্য নিয়ে সামনের দিকে তেড়ে এসে খালিদের লুকানো দুই অশ্বারোহী বাহিনীর মধ্যবর্তী গভীর ফাঁদে পুরোপুরি ঢুকে পড়ে।',
            ],
            pointsEn: [
              'Detaching those flanking squadrons left Khalid’s frontal main body visibly thin, which perfectly served his psychological design.',
              'He arrayed his center lightly so overconfident Andarzaghar would believe the Muslim line could be punched right through by brute mass.',
              'The goal was to lure Andarzaghar into throwing forward his reserves deep into the pocket directly between the hidden ridges.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৭; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 357; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'প্রচণ্ড সম্মুখসমর ও দৈত্যাকার পারস্য যোদ্ধার সাথে দ্বন্দ্বযুদ্ধ',
        titleEn: 'Fierce Frontal Clash & Duel with the Persian Giant',
        events: [
          {
            titleBn: 'এক হাজার সৈন্যের সমতুল্য পারস্য মল্লবীরের সাথে খালিদের লড়াই',
            titleEn: 'Khalid’s Single Combat with the "Thousand-Man" Champion',
            subtitleBn: '“হাজার মর্দ” খ্যাত দানবীয় পারস্য বীরকে দ্বন্দ্বযুদ্ধে পরাজিত করে মনোবল জয়',
            subtitleEn: 'Slaying Persia’s Towering "Equal-to-a-Thousand" Champion Electrifies Muslim Ranks',
            pointsBn: [
              'যখন দুই বাহিনীর মধ্যে তুমুল লড়াই শুরু হয়ে গেছে এবং তীর ও বর্শার আঘাতে প্রান্তর প্রকম্পিত হচ্ছে, ঠিক তখনই পারস্য ব্যূহ থেকে “হাজার মর্দ” (এক হাজার পুরুষের সমতুল্য বীর) খ্যাত এক অতিকায় লৌহবর্মধারী পারস্য মল্লবীর বেরিয়ে এসে গর্জন করে খালিদ (রা.)-কে দ্বন্দ্বযুদ্ধে আহ্বান করে।',
              'সৈন্যদের মনোবল অটুট রাখতে সেনাপতি খালিদ (রা.) নিজেই অগ্রসর হন; প্রকাণ্ডদেহী সেই যোদ্ধার সাথে তীব্র ও দীর্ঘ লড়াই শেষে খালিদ (রা.) নিজের অসামান্য ক্ষিপ্রতা ও ঈমানী শক্তিতে তাকে মাটিতে ফেলে হত্যা করেন।',
              'তারীখে তাবারীর বর্ণনা অনুযায়ী, ওই দৈত্যাকার বীরকে হত্যা করেই খালিদ (রা.) এতটাই নির্বিকার ও প্রশান্ত ছিলেন যে তারই রক্তমাখা পাশে বসে দুপুরের বিরতিতে আহার সেরেছিলেন—যা দেখে মুসলিমদের সাহস আকাশচুম্বী হয়।',
            ],
            pointsEn: [
              'Amidst escalating combat, a colossal Sassanid champion nicknamed "Hazar Mard" (One Equal to a Thousand Men) strode out bellowing a duel challenge to Khalid (RA).',
              'Refusing to yield moral initiative, Khalid stepped forward personally and, after a bruising exchange of steel, cut the towering champion down.',
              'Al-Tabari records how Khalid calmly took light refreshment beside the fallen giant to inspire his men—sending Muslim morale soaring skyward.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৮; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 358; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'দীর্ঘস্থায়ী সম্মুখ লড়াই ও পারস্যের সর্বশক্তি প্রয়োগ',
            titleEn: 'Prolonged Frontal Struggle Drawing Out Persian Reserves',
            subtitleBn: 'আন্দরযগরের রিজার্ভ বাহিনীর অগ্রগতি ও সুপরিকল্পিতভাবে ফাঁদের ভেতরে প্রবেশ',
            subtitleEn: 'Step-by-Step Fighting Tempts Every Persian Reserve Deeper Between the Ambush Hills',
            pointsBn: [
              'নিজেদের সেরা চ্যাম্পিয়নের মৃত্যুতে ক্ষুব্ধ হয়ে আন্দরযগর সর্বশক্তি দিয়ে মুসলিমদের কেন্দ্র ভেদ করতে তার শেষ রিজার্ভ বাহিনীগুলোকেও সম্মুখযুদ্ধে নামিয়ে দেয়।',
              'মুসলিম পদাতিক ও অশ্বারোহীরা কয়েক ঘণ্টা ধরে অসাধারণ ধৈর্য ও শৃঙ্খলায় লড়াই চালিয়ে যায়—তারা শত্রুকে ভয়াবহ ক্ষয়ক্ষতি দিয়ে অতি ধীর ও হিসেবি গতিতে সামান্য সামান্য পিছু হটতে থাকে।',
              'মুসলিমদের এই নিয়ন্ত্রিত পিছু হটা দেখে আন্দরযগর ও তার সেনারা ভেবে নেয় যে খালিদের ব্যূহ শেষ হয়ে গেছে; জয়ের নেশায় পারস্যের গোটা মূল বাহিনী সামনের দিকে ঝাঁপিয়ে পড়তেই ফাঁদ সম্পূর্ণ পরিপক্ব হয়ে ওঠে।',
            ],
            pointsEn: [
              'Furious at losing their champion, Andarzaghar hurled his elite reserves into the fray to crush the seemingly bending Muslim line.',
              'With iron discipline, the Muslim infantry held together for hours, giving ground inch by slow inch while exacting a heavy toll.',
              'Convinced the Muslim center was finally breaking, the entire Persian army surged eagerly forward—walking straight past the ridges where hidden cavalry awaited.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৭–৩৫৮',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 357–358',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'দুই দিকের সাঁড়াশি আক্রমণ ও সম্পূর্ণ ঘেরাও',
        titleEn: 'Twin Flank Spring & Complete Encirclement',
        events: [
          {
            titleBn: 'খালিদ (রা.)-এর সংকেত ও পেছন থেকে বজ্রাঘাত',
            titleEn: 'Khalid’s Signal & Thunderous Rear Charge',
            subtitleBn: 'পাহাড়ের আড়াল থেকে ৪ হাজার সতেজ অশ্বারোহীর তাকবীর ধ্বনিতে সাঁড়াশি আঘাত',
            subtitleEn: 'Hidden Wings Erupt in Thunderous Takbir From Behind, Sealing Every Escape Route',
            pointsBn: [
              'ঠিক যখন পারস্য সৈন্যরা বিশৃঙ্খল উল্লাসে সামনে এগিয়ে এসে নিজ শিবিরের প্রান্তে থাকা পাহাড় দুটিকে পেছনে ফেলে গিয়েছিল, তখনই সমরনায়ক খালিদ (রা.) তাঁর বহুল প্রতীক্ষিত গোপন সংকেত দেন।',
              'মুহূর্তের মধ্যে দুই পাহাড়ের আড়াল থেকে বসর ও সাঈদ (রা.)-এর ৪ হাজার সতেজ ও ক্ষুধার্ত বাঘের মতো মুসলিম অশ্বারোহী গগনবিদারী “আল্লাহু আকবার” ধ্বনি তুলে পারস্য বাহিনীর পেছন ও দুই পার্শ্বে প্রবল বেগে ঝাঁপিয়ে পড়ে।',
              'একই সেকেন্ডে খালিদ (রা.) সামনে থেকেও পিছু হটা থামিয়ে প্রবল পাল্টা আক্রমণ শুরু করেন—সকালের সেই বিশাল সাসানীয় বাহিনী নিজেদের অজান্তে চারদিক থেকে ইস্পাতকঠিন বৃত্তে সম্পূর্ণ অবরুদ্ধ হয়ে পড়ে।',
            ],
            pointsEn: [
              'The instant Persia’s main body pushed past the flanking ridges in chaotic triumph, Khalid gave the long-awaited signal.',
              'Bursting from behind both ridges with deafening cries of "Allahu Akbar," the 4,000 fresh Muslim horsemen crashed straight into the unprotected Persian flanks and rear.',
              'At that very moment Khalid halted his center’s pullback and surged forward—locking the giant Sassanid host inside a lethal ring of steel.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৮; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 358; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'হ্যানিবলের ক্যানি যুদ্ধের সমতুল্য রণকৌশল ও আন্দরযগরের মৃত্যু',
            titleEn: 'A Classic Double Envelopment & Andarzaghar’s Demise',
            subtitleBn: 'সংখ্যালঘু বাহিনীর হাতে সংখ্যাগুরু শক্তির সম্পূর্ণ ধ্বংস ও তৃষ্ণায় পারস্য সেনাপতির পরিণতি',
            subtitleEn: 'A Masterwork Parallel to Cannae Destroys the Army as Andarzaghar Perishes of Thirst',
            pointsBn: [
              'বিশ্ব সামরিক ইতিহাসের খ্যাতনামা সমর-বিশ্লেষকরা ওয়ালাজার যুদ্ধকে কার্থেজের হ্যানিবলের ‘ক্যানি’ যুদ্ধের সমতুল্য বিরল রণকৌশল হিসেবে স্বীকৃতি দিয়েছেন—কেননা সামরিক ইতিহাসে খুব কম সেনাপতিই শত্রুর চেয়ে সংখ্যায় বহু কম হয়েও শত্রুকে পুরোপুরি দুই দিক থেকে ঘিরে (Double Envelopment) ধ্বংস করতে পেরেছেন।',
              'চারদিক থেকে মুসলিমদের তলোয়ার ও বর্শার ঘেরাওয়ের মধ্যে পড়ে ৫০ হাজার পারস্য ও খ্রিস্টান-আরব বাহিনীর সিংহভাগ রণাঙ্গনে ধ্বংস হয় এবং প্রবল ভয়ে তাদের ঐক্য চুরমার হয়ে যায়।',
              'কোনোমতে অল্পসংখ্যক সৈন্য নিয়ে ঘেরাও ভেঙে পালাতে সক্ষম হলেও পরাজিত সর্বাধিনায়ক আন্দরযগর প্রাণভয়ে দিগ্বিদিক ছুটে জনশূন্য মরুভূমিতে পথ হারিয়ে ফেলে এবং তীব্র তৃষ্ণায় কাতর হয়ে নির্মমভাবে মৃত্যুবরণ করে।',
            ],
            pointsEn: [
              'Modern military historians rank Walaja right alongside Hannibal’s legendary victory at Cannae as a textbook double envelopment achieved by a numerically inferior army.',
              'Trapped on all four sides inside the closing cauldron, the bulk of the 50,000-strong Sassanid-allied army was cut to pieces or scattered beyond recovery.',
              'Managing to slip through a gap with a few riders, defeated supreme commander Andarzaghar fled blindly into the arid waste, lost his way, and perished alone of raging thirst.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৯; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 359; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'যুদ্ধোত্তর মানবিক নীতি ও হীরা অভিমুখে যাত্রা',
        titleEn: 'Post-Battle Clemency & Advance Toward Hira',
        events: [
          {
            titleBn: 'কৃষক ও বেসামরিক নাগরিকদের নিরাপত্তা ঘোষণা',
            titleEn: 'Amnesty & Protection for Non-Combatants',
            subtitleBn: 'যোদ্ধাদের পরিবার ও খেটে খাওয়া সাধারণ কৃষকদের প্রতি ইসলামী ইনসাফ ও অভয় দান',
            subtitleEn: 'Strictly Shielding Peasants and Non-Combatant Families Wins Local Hearts',
            pointsBn: [
              'যুদ্ধের রক্তক্ষয়ী সংঘর্ষ থেমে যাওয়ার সাথে সাথে খালিদ বিন ওয়ালিদ (রা.) এমন এক মানবিক ফরমান জারি করেন যা পারস্যের শাসনাধীন সাধারণ মানুষ কখনো দেখেনি বা কল্পনাও করেনি।',
              'তিনি ঘোষণা করেন: কেবল সশস্ত্র যোদ্ধারাই শত্রু ছিল; যারা অস্ত্রে হাত তোলেনি সেই খেটে খাওয়া কৃষক, কারিগর এবং নিহত যোদ্ধাদের অসহায় পরিবার-পরিজনদের জান, মাল, ফসল ও সম্মান সম্পূর্ণ নিরাপদ—কেউ তাদের ওপর হাত তুলতে পারবে না।',
              'সাসানীয় সামন্তদের দীর্ঘ শোষণের বিপরীতে মুসলিমদের এই ন্যায়পরায়ণ ও মমতাময় আচরণে মুগ্ধ হয়ে ওয়ালাজা ও আশপাশের বহু গ্রামীণ জনপদ ও গোত্র স্বেচ্ছায় খিলাফতের নিরাপত্তা চুক্তি (জিম্মা) গ্রহণ করে।',
            ],
            pointsEn: [
              'As soon as combat ceased, Khalid (RA) issued a sweeping decree of mercy that astonished populations long exploited by Sassanid feudal lords.',
              'Only armed combatants had been fought; farmers, laborers, and the non-combatant families of slain fighters were guaranteed full safety of life, harvests, and property.',
              'Deeply moved by Islamic justice, communities across the river basin willingly entered peace treaties, stabilizing the countryside behind Muslim lines.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৫৯; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 359; Futuh al-Buldan',
          },
          {
            titleBn: 'উল্লাইস ও হীরা বিজয়ের পথ সুগম হওয়া',
            titleEn: 'Paving the Road to Ullais and Al-Hira',
            subtitleBn: 'নিম্ন মেসোপটেমিয়ায় পারস্য প্রতিরক্ষা ভেঙে প্রাচীন লাখমী রাজধানী আল-হীরার দিকে অগ্রযাত্রা',
            subtitleEn: 'Crushing Resistance Opens the Direct Highway Through Ullais to Capital Al-Hira',
            pointsBn: [
              'ওয়ালাজার এই অনন্যসাধারণ বিজয়ের ফলে দজলা-ফোরাত অববাহিকার নিম্ন অঞ্চলে সাসানীয় সাম্রাজ্যের মূল প্রতিরক্ষা-বলয় সম্পূর্ণ ছিন্নভিন্ন হয়ে যায়।',
              'এতে মুসলিম সেনাবাহিনীর মনোবল ও খালিদ (রা.)-এর সমর-খ্যাতি এমন উচ্চতায় পৌঁছে যায় যে আরব ও পারস্য উভয় মহলেই আতঙ্ক ছড়িয়ে পড়ে যে এই বাহিনীকে থামানো প্রায় অসম্ভব।',
              'এই বিজয়ের রেশ ধরেই মুসলিম বাহিনী কিছুদিন পর উল্লাইসের রক্তক্ষয়ী যুদ্ধ জয় করে সরাসরি আরব-ইরাকের ঐতিহ্যবাহী ও সমৃদ্ধ লাখমী রাজধানী আল-হীরা বিজয়ের গৌরব অর্জন করে।',
            ],
            pointsEn: [
              'Decisive victory at Walaja shattered the last cohesive Persian defensive shield covering lower Mesopotamia.',
              'Khalid’s unmatched tactical reputation echoed from the Euphrates marshes all the way to Ctesiphon, shaking imperial confidence.',
              'Soon after, following triumph at nearby Ullais, Muslim banners marched unopposed into the ancient and wealthy Arab-Iraqi metropolis of Al-Hira.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৬; তারীখে তাবারী',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 6; Tarikh al-Tabari',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 12. BATTLE OF AYN AL-TAMR (রজব ১২ হিজরি / ৬৩৩ খ্রি.)
  // =========================================================================
  ayn_tamr: buildWarBundle({
    warId: 'ayn_tamr',
    datePlaceBn: 'রজব ১২ হিজরি (৬৩৩ খ্রি.) · আইনুত-তামর, আনবার প্রদেশের পশ্চিমে (ইরাক)',
    datePlaceEn: 'Rajab 12 AH (633 CE) · Ayn al-Tamr, West of Anbar (Iraq)',
    battleShortBn: 'আইনুত-তামর যুদ্ধ',
    battleShortEn: 'Battle of Ayn al-Tamr',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'আনবার বিজয়ের পর কৌশলগত মরূদ্যান অভিযান',
        titleEn: 'Strategic Oasis Campaign After Anbar',
        events: [
          {
            titleBn: 'আইনুত-তামরের সামরিক গুরুত্ব',
            titleEn: 'Military Significance of Ayn al-Tamr',
            subtitleBn: 'ইরাক ও সিরিয়ার মরু-বাণিজ্য পথের সন্ধিস্থলে সাসানীয় সাম্রাজ্যের পশ্চিমাঞ্চলীয় শক্ত ঘাঁটি',
            subtitleEn: 'Oasis Crossroads Guarding the Caravan Artery Between Iraq and Syria',
            pointsBn: [
              'আল-হীরা ও আনবার (যাতুল উয়ূন) জয়ের পর খালিদ বিন ওয়ালিদ (রা.) ইরাকের পশ্চিমাঞ্চলে মরুভূমির কিনারা ঘেঁষে অবস্থিত সুপ্রাচীন ও সমৃদ্ধ খেজুর-মরূদ্যান আইনুত-তামরের দিকে অগ্রসর হন।',
              'ভৌগোলিক ও সামরিক দিক থেকে এই শহরটির গুরুত্ব ছিল অপরিসীম—এটি ছিল ফোরাত অববাহিকা থেকে সিরিয়া ও উত্তর আরবে যাতায়াতের প্রধান মরু-বাণিজ্য পথের সংযোগস্থল এবং পারস্যের পশ্চিম সীমান্ত প্রহরার অন্যতম মজবুত ঘাঁটি।',
              'এই ঘাঁটিতে বিপুল সাসানীয় গ্যারিসনের পাশাপাশি ইসলাম-বিদ্বেষী খ্রিস্টান আরব গোত্রগুলো (বকর ইবনে ওয়াইল, তাগলিব, নামির প্রমুখ) জড়ো হয়ে মুসলিম বাহিনীর পশ্চাদ্‌ভাগ আক্রমণের সুযোগ খুঁজছিল।',
            ],
            pointsEn: [
              'Fresh from securing Al-Hira and Anbar, Khalid ibn al-Walid (RA) marched westward to Ayn al-Tamr, a lush date-palm oasis guarding Iraq’s desert approaches.',
              'Strategically, Ayn al-Tamr anchored the primary caravan link between the Euphrates valley and Syria, housing a heavily fortified Sassanid frontier garrison.',
              'Here Persian regulars joined hostile Christian Arab tribes—including factions of Taghlib and Namir—poised to threaten the Muslim flank along the Euphrates.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৫; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 375; Futuh al-Buldan',
          },
          {
            titleBn: 'মেহরান ও আক্কাহ ইবনে আবি আক্কাহর জোট',
            titleEn: 'Alliance of Mihran and Aqqa ibn Abi Aqqa',
            subtitleBn: '“আরবদের সাথে লড়াই আমরাই ভালো জানি”—আক্কাহর দম্ভোক্তি ও পারস্য দুর্গ-প্রতিরক্ষা',
            subtitleEn: 'Boastful Tribal Chief Aqqa Claims He Needs No Persian Help in Open Battle',
            pointsBn: [
              'আইনুত-তামরের শক্তিশালী দুর্গের ভেতরে প্রবীণ পারস্য সেনাপতি মেহরান ইবনে বাহরাম চুবিন বিপুল নিয়মিত সাসানীয় সৈন্য নিয়ে অবস্থান করছিল।',
              'বাইরে সমবেত খ্রিস্টান আরব গোত্রগুলোর দাম্ভিক নেতা আক্কাহ ইবনে আবি আক্কাহ মেহরানের সাথে দেখা করে গর্ব ভরে বলল: “আরবদের সাথে কীভাবে লড়াই করতে হয় তা আমরাই সবচেয়ে ভালো জানি; তুমি পারস্য বাহিনী নিয়ে দুর্গের ভেতরে শান্ত থাকো, মুসলিমদের থামাতে আমরাই যথেষ্ট!”',
              'পারস্য সেনাপতি মেহরানও মনে মনে খুশি হয়ে রাজি হলো, কারণ সে ভাবল—“আরবরা আরবদের সাথে লড়ুক; ওরা জিতলে লাভ আমাদের, আর হারলে তো আমার দুর্গের পারস্য গ্যারিসন অক্ষতই থাকবে!”',
            ],
            pointsEn: [
              'Inside Ayn al-Tamr’s citadel waited Persian commander Mihran ibn Bahram Chubin with seasoned Sassanid troops.',
              'Arrogant Christian Arab chief Aqqa ibn Abi Aqqa boasted to Mihran: "Stay safely inside the walls—no one knows how to fight Arabs like fellow Arabs; leave Khalid to us!"',
              'Shrewdly calculating, Mihran readily agreed, content to let the Arab auxiliaries absorb the first Muslim blow while his Persians held the fortress untouched.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৬; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 376; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'বিদ্যুৎগতির অশ্বারোহী আক্রমণ ও আক্কাহ বন্দী',
        titleEn: 'Lightning Cavalry Strike & Capture of Aqqa',
        events: [
          {
            titleBn: 'খালিদ (রা.)-এর অপ্রত্যাশিত দেহরক্ষী স্কোয়াড্রনের ঝটিকা হামলা',
            titleEn: 'Khalid’s Personal Guard Blitz',
            subtitleBn: 'শত্রু ব্যূহ সাজানোর আগেই বজ্রপাতের মতো কেন্দ্রে আঘাত ও আক্কাহকে জীবন্ত বন্দী',
            subtitleEn: 'Striking Before Enemy Ranks Form, Khalid Plucks Aqqa Alive From His Command Post',
            pointsBn: [
              'আক্কাহ ইবনে আবি আক্কাহ যখন দুর্গের বাইরে উন্মুক্ত প্রান্তরে নিজের আরব যোদ্ধাদের ব্যূহ সাজাতে ব্যস্ত ছিল, ঠিক তখনই খালিদ বিন ওয়ালিদ (রা.) এক নজিরবিহীন রণকৌশল অবলম্বন করেন।',
              'সাধারণ নিয়মে উভয় বাহিনী সারি বাঁধা ও দ্বন্দ্বযুদ্ধের অপেক্ষা না করে খালিদ (রা.) নিজেই তাঁর বাছাই করা দ্রুতগামী দেহরক্ষী অশ্বারোহী স্কোয়াড্রন নিয়ে সরাসরি ধূলি উড়িয়ে আক্কাহর কমান্ড-কেন্দ্রের ওপর বজ্রপাতের মতো ঝাঁপিয়ে পড়েন।',
              'শত্রু বাহিনী তরবারি খাপমুক্ত করে কিছু বুঝে ওঠার আগেই ক্ষিপ্রগতির মুসলিম বীরেরা রক্ষী-বলয় ভেদ করে সেনাপতি আক্কাহকে অক্ষত ও জীবিত অবস্থায় ঘোড়া থেকে নামিয়ে বন্দী করে ফেলেন।',
            ],
            pointsEn: [
              'While Aqqa was still marshaling his tribal ranks outside the citadel, Khalid (RA) chose shock over convention.',
              'Instead of pausing for formal preliminaries, Khalid spurred his elite personal cavalry guard straight into the unformed center like a desert whirlwind.',
              'Before enemy horsemen could even level their spears, Muslim riders shattered the command escort and plucked Aqqa alive right from his saddle.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৬–৩৭৭; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 376–377; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'আরব মিত্র বাহিনীর বিনা যুদ্ধে ছত্রভঙ্গ হওয়া',
            titleEn: 'Collapse of the Allied Force Without Heavy Bloodshed',
            subtitleBn: 'চোখের পলকে সেনাপতির পতন দেখে আতঙ্কিত বাহিনীর পলায়ন ও ন্যূনতম রক্তপাত',
            subtitleEn: 'Headless Tribal Coalition Dissolves in Panic, Sparing Thousands From Needless Slaughter',
            pointsBn: [
              'নিজেদের অহংকারী প্রধান সেনাপতি আক্কাহকে চোখের পলকে জীবিত বন্দী হতে দেখে মিত্র বাহিনীর হাজার হাজার যোদ্ধার মনোবল মুহূর্তেই ধূলিসাৎ হয়ে যায়।',
              'নেতৃত্বহীন ও আতঙ্কগ্রস্ত সেই বিশাল দলটি এক মুহূর্তও আর সম্মুখযুদ্ধে দাঁড়ানোর সাহস পায়নি, বরং অস্ত্র ফেলে যে যেদিকে পারে দিগ্বিদিক ছত্রভঙ্গ হয়ে পালাতে শুরু করে।',
              'খালিদ (রা.)-এর এই ঝটিকা কৌশলের কল্যাণে মুসলিম বাহিনী অত্যন্ত সামান্য ক্ষয়ক্ষতির মাধ্যমে বিশাল এক বাহিনীকে পরাস্ত করে সরাসরি দুর্গের দ্বারপ্রান্তে পৌঁছে যায়।',
            ],
            pointsEn: [
              'Seeing their boastful commander hauled away captive in mere moments shattered the coalition’s will to fight.',
              'Without waiting for the Muslim main infantry to engage, the panicked tribal warriors broke formation and fled in every direction.',
              'Thanks to Khalid’s decisive decapitation strike, the field was won with minimal bloodshed on either side.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 377',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'মেহরানের পলায়ন ও দুর্গ অবরোধ',
        titleEn: 'Mihran’s Flight & Siege of the Fortress',
        events: [
          {
            titleBn: 'পারস্য সেনাপতি মেহরানের রাতের আঁধারে পলায়ন',
            titleEn: 'Mihran Abandons the Fortress',
            subtitleBn: 'আরব মিত্রদের আকস্মিক পরাজয় দেখে দুর্গ ফেলে সাসানীয় রাজধানী মাদায়েনের পথে পলায়ন',
            subtitleEn: 'Shocked by the Sudden Rout Outside, Persian General Mihran Flees Toward Ctesiphon',
            pointsBn: [
              'দুর্গের সুউচ্চ প্রাচীরের ওপর দাঁড়িয়ে পারস্য সেনাপতি মেহরান যখন দেখল খালিদের বাহিনী চোখের নিমিষে আক্কাহকে বন্দী করে গোটা বাহিনী তাড়িয়ে দিয়েছে, তখন তার বুক ভয়ে কেঁপে উঠল।',
              'সে বুঝে গেল খালিদ বিন ওয়ালিদের মতো বিদ্যুৎগতি সেনাপতির সামনে এই দূরবর্তী মরু-দুর্গে টিকে থাকা অসম্ভব এবং বাইরের কোনো সাহায্যও সময়মতো পৌঁছাবে না।',
              'ফলে পলায়নপর আরব মিত্রদের দুর্গের ভেতরে আশ্রয় নেওয়ার সুযোগ দিয়েই মেহরান নিজের পারস্য সৈন্যদের নিয়ে দুর্গ ত্যাগ করে রাজধানী মাদায়েনের (টেসিফন) দিকে পালিয়ে যায়।',
            ],
            pointsEn: [
              'Watching from the high battlements as Khalid’s horsemen swept Aqqa’s host from the plain in minutes, Persian general Mihran lost all nerve.',
              'Realizing no Sassanid relief column could reach the remote desert post in time, he concluded the fortress was doomed.',
              'Leaving fleeing Arab fighters to bar themselves inside, Mihran quietly evacuated his Persian garrison and retreated east toward Ctesiphon.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৭; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 377; Futuh al-Buldan',
          },
          {
            titleBn: 'নিঃশর্ত আত্মসমর্পণ',
            titleEn: 'Unconditional Surrender of the Citadel',
            subtitleBn: 'চারদিক থেকে অবরুদ্ধ দুর্গের রুদ্ধ ফটক খোলা ও সমগ্র মরূদ্যানের বিজয়',
            subtitleEn: 'Sealed Gates Yield Under Tight Encirclement as the Oasis Falls to Islam',
            pointsBn: [
              'পারস্য সৈন্যরা পালিয়ে যাওয়ার পর ভেতরে আশ্রয় নেওয়া আরব সৈন্যরা দুর্গের ভারী ফটক বন্ধ করে প্রতিরোধের শেষ চেষ্টা চালায়।',
              'খালিদ (রা.) পুরো দুর্গটিকে চারদিক থেকে নিশ্ছিদ্রভাবে অবরোধ করেন এবং রসদ ও পানির সমস্ত বহির্মুখী যোগাযোগ বিচ্ছিন্ন করে দেন।',
              'কোনো দিক থেকেই সাহায্যের আশা না দেখে ভেতরের অবরুদ্ধ গ্যারিসন খালিদ (রা.)-এর বিচারের ওপর নিঃশর্ত আত্মসমর্পণ করে এবং আইনুত-তামর সমৃদ্ধ মরূদ্যানটি ইসলামী খিলাফতের অন্তর্ভুক্ত হয়।',
            ],
            pointsEn: [
              'Inside the abandoned fortress, remaining Arab garrison forces bolted the timber gates in a last bid to hold out.',
              'Khalid immediately sealed every approach around the walls, cutting off food, reinforcement, and escape routes.',
              'With zero prospect of relief, the defenders soon threw open the gates in unconditional surrender, bringing the prized oasis under Caliphate authority.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৭–৩৭৮',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 377–378',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'গির্জায় বন্দী ৪০ কিশোর ও ইসলামী ইতিহাসের মহান প্রজন্ম',
        titleEn: 'The Forty Youths in the Monastery & Future Luminaries',
        events: [
          {
            titleBn: 'দুর্গের গির্জায় পাওয়া ৪০ জন ছাত্রের মুক্তি ও মদিনায় গমন',
            titleEn: 'Discovery of Forty Young Scholars in the Fortress Church',
            subtitleBn: 'পারস্যের জামিনদার হিসেবে আটকে থাকা কিশোরদের উদ্ধার ও ইলমের নগরী মদিনায় প্রেরণ',
            subtitleEn: 'Forty Youth Held as Imperial Hostages Are Freed and Sent to Madinah’s Care',
            pointsBn: [
              'আইনুত-তামর দুর্গ জয়ের পর ভেতরে তল্লাশি চালানোর সময় একটি গির্জার ভেতরে খালিদ (রা.) ৪০ জন কিশোর ও তরুণ ছাত্রকে তালাবদ্ধ অবস্থায় খুঁজে পান, যারা তখন খ্রিস্টান ধর্মগ্রন্থ ও বিদ্যা অধ্যয়ন করছিল।',
              'তদন্তে জানা যায়, পারস্য সাম্রাজ্য তাদের আনুগত্য নিশ্চিত করতে বিভিন্ন গোত্র ও পরিবার থেকে জামিনদার বা জিম্মি হিসেবে ওই কিশোরদের ধরে এনে এখানে আটকে রেখেছিল।',
              'খালিদ (রা.) তাদের প্রতি অপার মমতা দেখিয়ে কারামুক্ত করেন এবং সসম্মানে মদিনায় খলিফা আবু বকর সিদ্দীক (রা.)-এর দরবারে পাঠিয়ে দেন, যেখানে তারা সাহাবিদের স্নেহছায়ায় মুক্ত মানুষ ও জ্ঞানের পরিবেশে বড় হয়ে ওঠেন।',
            ],
            pointsEn: [
              'Searching the captured citadel, Khalid’s men found forty young students locked inside a fortified monastery chapel where they had been studying.',
              'Questioning revealed they were noble youths held as Sassanid political hostages to guarantee their communities’ obedience.',
              'Deeply compassionate, Khalid liberated the youths and sent them safely to Madinah under Caliph Abu Bakr (RA), where they grew up amidst Islam’s noblest scholars.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৮; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 378; Futuh al-Buldan — Al-Baladhuri',
          },
          {
            titleBn: 'সীরীন, নুসাইর ও ইয়াসার—ইসলামী সভ্যতার উজ্জ্বল নক্ষত্রদের পূর্বপুরুষ',
            titleEn: 'Fathers of Ibn Sirin, Musa ibn Nusayr, and Ibn Ishaq',
            subtitleBn: 'আইনুত-তামরের সেই ৪০ মুক্ত তরুণের বংশে ইমাম ইবনে সীরীন, মুসা ইবনে নুসাইর ও ইবনে ইসহাক',
            subtitleEn: 'From These Freed Hostages Sprang Fathers of Islam’s Greatest Scholars and Conquerors',
            pointsBn: [
              'ইতিহাসের কী বিস্ময়কর মহান পরিকল্পনা—আইনুত-তামরের ওই একটি গির্জা থেকে মুক্ত হওয়া ৪০ জন কিশোরের বংশ থেকেই পরবর্তীতে ইসলামী সভ্যতার এমন সব মহান স্তম্ভের জন্ম হয় যাঁরা সারা বিশ্ব আলোকিত করেছেন।',
              'তাঁদের মধ্যে ছিলেন সীরীন—যাঁর পুত্র হলেন জগদ্বিখ্যাত তাবেয়ী মুহাদ্দিস ও স্বপ্নের ব্যাখ্যাকার ইমাম মুহাম্মদ ইবনে সীরীন (রহ.); ছিলেন নুসাইর—যাঁর পুত্র হলেন সমগ্র উত্তর আফ্রিকা ও আন্দালুস বিজয়ের মহানায়ক মুসা ইবনে নুসাইর (রহ.)।',
              'আরও ছিলেন ইয়াসার—যাঁর পৌত্র হলেন রাসূলুল্লাহ (সা.)-এর সর্বপ্রাচীন ও প্রামাণ্য সীরাত-সংকলক ইমাম মুহাম্মদ ইবনে ইসহাক (রহ.); ইসলামের সেই এক মানবিক উদ্ধার অভিযান শতাব্দীকাল ধরে জ্ঞান ও বিজয়ের ফসল ফলিয়েছে।',
            ],
            pointsEn: [
              'Through Allah’s remarkable providence, those forty rescued youths became ancestors to towering pillars of Islamic scholarship and history.',
              'Among them was Sirin, father of the legendary Tabi’i jurist Muhammad ibn Sirin (RA), and Nusayr, father of Musa ibn Nusayr, liberator of North Africa and Al-Andalus.',
              'Another was Yasar, grandfather of Ibn Ishaq, author of the Prophet’s earliest surviving Sirah—showing how one act of mercy enriched centuries of civilization.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৬; সিয়ারু আ’লামিন নুবালা',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 6; Siyar A’lam al-Nubala',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'উত্তর আরব ও সিরিয়া সীমান্তে কৌশলগত সংযোগ',
        titleEn: 'Strategic Link to Northern Arabia & Syria',
        events: [
          {
            titleBn: 'ইয়াদ ইবনে গানামের সাহায্যের আবেদন',
            titleEn: 'Appeal for Help from Iyad ibn Ghanm',
            subtitleBn: 'আইনুত-তামর জয়ের সাথে সাথেই দাওমাতুল জান্দাল থেকে সাহাবির জরুরি বার্তা',
            subtitleEn: 'Immediate Call for Relief Draws Khalid Northward to Aid Iyad',
            pointsBn: [
              'আইনুত-তামর বিজয়ের আনুষ্ঠানিকতা ও প্রশাসনিক শৃঙ্খলা স্থাপনের কাজ শেষ হতে না হতেই খালিদ (রা.)-এর কাছে উত্তর আরবের দাওমাতুল জান্দাল থেকে সাহাবি ইয়াদ ইবনে গানাম (রা.)-এর জরুরি সাহায্যের চিঠি এসে পৌঁছায়।',
              'শত্রু-জোটের প্রবল প্রতিরোধে ইয়াদ (রা.) সেখানে দীর্ঘ অবরোধে আটকা পড়েছিলেন; খবর পেয়েই খালিদ (রা.) এক মুহূর্ত দ্বিধা করেননি।',
              'তিনি বিশ্বস্ত সাহাবি উওয়াইম ইবনে কাহিল (রা.)-কে আইনুত-তামরের নিরাপত্তার দায়িত্বে রেখে দ্রুতগামী অশ্বারোহী বাহিনী নিয়ে সরাসরি উত্তর আরবে সহকর্মীকে উদ্ধারের অভিযানে বেরিয়ে পড়েন।',
            ],
            pointsEn: [
              'Hardly had administrative order been restored in Ayn al-Tamr than an urgent dispatch arrived from Iyad ibn Ghanm (RA), pinned down at Dumat al-Jandal.',
              'Seeing a fellow commander trapped by a large tribal coalition, Khalid responded with characteristic loyalty and zero delay.',
              'Entrusting Ayn al-Tamr’s defense to Uwaym ibn Kahil (RA), he rode immediately north to lift the deadlock.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৮–৩৭৯',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 378–379',
          },
          {
            titleBn: 'ফোরাত অববাহিকায় নিরাপদ ঘাঁটি প্রতিষ্ঠা',
            titleEn: 'Securing the Western Euphrates Anchor',
            subtitleBn: 'সিরিয়ার ঐতিহাসিক মরু-অভিযানের ভবিষ্যৎ সূচনা-কেন্দ্র হিসেবে আইনুত-তামরের ভূমিকা',
            subtitleEn: 'Western Frontier Secured as Launchpad for the Epic Syrian Desert March',
            pointsBn: [
              'আইনুত-তামর বিজয়ের মধ্য দিয়ে ইরাকে পারস্য সাম্রাজ্যের পশ্চিমাঞ্চলীয় প্রতিরক্ষা-বলয়ের চূড়ান্ত পতন ঘটে এবং মুসলিম বাহিনীর পেছন দিক সম্পূর্ণ নিরাপদ হয়।',
              'এখানকার প্রচুর খেজুর-বাগান, স্বচ্ছ পানির ঝরনা ও বাণিজ্যিক মজুত মুসলিম সেনাবাহিনীর জন্য নির্ভরযোগ্য সরবরাহ কেন্দ্র হিসেবে কাজ করে।',
              'অল্প কিছুদিন পরেই যখন খলিফা আবু বকর (রা.) খালিদ (রা.)-কে সিরিয়ায় যাওয়ার নির্দেশ দেবেন, তখন সামাওয়া মরুভূমি পাড়ি দেওয়ার সেই বিশ্বখ্যাত ঐতিহাসিক যাত্রার সূচনা হয়েছিল এই আইনুত-তামর ও তার সংলগ্ন মরু-সীমান্ত থেকেই।',
            ],
            pointsEn: [
              'Taking Ayn al-Tamr dismantled Persia’s last western defensive anchor in Iraq and shielded the Caliphate’s exposed desert flank.',
              'Its abundant fresh springs, groves, and supply depots turned it into a vital logistics hub for desert campaigns.',
              'Soon afterward, when Caliph Abu Bakr ordered Khalid into Syria, it was from this very western frontier that the legendary Samawah Desert march launched.',
            ],
            sourceBn: 'ফুতূহুল বুলদান; আল-কামিল ফিত-তারীখ, খণ্ড ২',
            sourceEn: 'Futuh al-Buldan; Al-Kamil fit-Tarikh, Vol. 2',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 13. BATTLE OF DUMAT AL-JANDAL (রজব-শাবান ১২ হিজরি / ৬৩৩ খ্রি.)
  // =========================================================================
  dumat_jandal: buildWarBundle({
    warId: 'dumat_jandal',
    datePlaceBn: 'রজব–শাবান ১২ হিজরি (আগস্ট ৬৩৩ খ্রি.) · দাওমাতুল জান্দাল (উত্তর আরব / আল-জাওফ)',
    datePlaceEn: 'Rajab–Shaban 12 AH (Aug 633 CE) · Dumat al-Jandal (Al-Jawf, Northern Arabia)',
    battleShortBn: 'দাওমাতুল জান্দাল যুদ্ধ',
    battleShortEn: 'Battle of Dumat al-Jandal',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'ইয়াদ ইবনে গানাম (রা.)-এর অবরোধ ও শত্রু-জোটের সমাবেশ',
        titleEn: 'Iyad’s Stalemate & Tribal Coalition',
        events: [
          {
            titleBn: 'উত্তর আরবের দুর্ভেদ্য দুর্গে অচলাবস্থা',
            titleEn: 'Deadlock at the Strategic Northern Fortress',
            subtitleBn: 'এক বছরব্যাপী অবরোধ ও আরব-খ্রিস্টান গোত্রীয় জোটের শক্ত প্রতিরোধ',
            subtitleEn: 'A Year-Long Siege Stalled Before Allied Tribal Garrisons in the North',
            pointsBn: [
              'খলিফা আবু বকর সিদ্দীক (রা.) ইরাক বিজয়ের প্রাথমিক মহাপরিকল্পনায় দুটি পৃথক রাস্তা দিয়ে অগ্রযাত্রার নির্দেশ দিয়েছিলেন—খালিদ বিন ওয়ালিদ (রা.)-কে নিম্ন ফোরাত দিয়ে এবং ইয়াদ ইবনে গানাম (রা.)-কে উত্তর আরবের দুর্ভেদ্য দাওমাতুল জান্দাল দুর্গ জয় করে উপর দিক থেকে ইরাকে প্রবেশের জন্য।',
              'কিন্তু উত্তর আরব ও সিরীয় মরু-সীমান্তের প্রবেশদ্বারে অবস্থিত দাওমাতুল জান্দাল ছিল প্রকাণ্ড পাথুরে প্রাচীরে ঘেরা এক ভয়ংকর ঘাঁটি; সেখানে ইয়াদ (রা.)-কে থামাতে কালব, বাহরা, গাসসান ও তানুখের মতো একাধিক শক্তিশালী খ্রিস্টান আরব গোত্র সম্মিলিত বাহিনী নিয়ে ভেতর-বাইরে অবস্থান নেয়।',
              'ফলে দীর্ঘ এক বছর ধরে অবরোধ চালিয়েও ইয়াদ (রা.)-এর ক্ষুদ্র বাহিনী দুর্গটি ভাঙতে পারেননি, বরং শত্রু জোট উল্টো মুসলিম শিবিরকে ঘিরে ফেলার উপক্রম করলে তিনি জরুরি সাহায্যের আবেদন পাঠাতে বাধ্য হন।',
            ],
            pointsEn: [
              'Caliph Abu Bakr (RA) had launched a two-pronged Iraq strategy, sending Khalid ibn al-Walid (RA) up from the south while Iyad ibn Ghanm (RA) marched through northern Arabia via Dumat al-Jandal.',
              'Commanding the oasis crossroads between Iraq and Syria, Dumat al-Jandal boasted towering stone defenses bolstered by an allied coalition of Kalb, Bahra, Ghassan, and Tanukh warriors.',
              'For nearly a year, Iyad’s smaller force remained deadlocked outside the stronghold until growing coalition reinforcements threatened to trap his besiegers, prompting an urgent call for help.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৯; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 379; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'খালিদ (রা.)-এর বিখ্যাত কাব্যিক উত্তর ও মরু-অভিযান',
            titleEn: 'Khalid’s Iconic Reply & Rapid Desert March',
            subtitleBn: '“অল্প অপেক্ষা করো ইয়াদ”—দুর্গম ৩০০ মাইল মরুভূমিতে মাত্র দশ দিনের ঝটিকা যাত্রা',
            subtitleEn: 'Poetic Promise of Relief Followed by a Blistering 300-Mile Desert March',
            pointsBn: [
              'আইনুত-তামর বিজয়ের পরপরই ইয়াদ ইবনে গানাম (রা.)-এর সাহায্যের বার্তা খালিদ বিন ওয়ালিদ (রা.)-এর হাতে পৌঁছালে তিনি এক মুহূর্তও বিলম্ব করেননি, কারণ বিপদগ্রস্ত ভাইয়ের ডাকে সাড়া দেওয়াকে তিনি ঈমানী দায়িত্ব মনে করতেন।',
              'আবেগ ও উদ্দীপনা জাগাতে খালিদ (রা.) তৎক্ষণাৎ এক সংক্ষিপ্ত পদ্যে চিঠির জবাব পাঠান: “অল্প অপেক্ষা করো ইয়াদ, সিংহসদৃশ অশ্বারোহী বাহিনী একের পর এক তরঙ্গের মতো ঝড়ের গতিতে তোমার কাছে পৌঁছাচ্ছে!”',
              'কথা অনুযায়ী তিনি প্রায় ৬ হাজার সওয়ারি নিয়ে উষ্ণ, পানিশূন্য ও পথহীন প্রায় ৩০০ মাইল মরুভূমি মাত্র ১০ দিনের মধ্যে অতিক্রম করে দাওমাতুল জান্দালের দিগন্তে অপ্রত্যাশিত ঝড়ের মতো আবির্ভূত হন।',
            ],
            pointsEn: [
              'Receiving Iyad’s urgent dispatch right after taking Ayn al-Tamr, Khalid ibn al-Walid (RA) wasted not a single hour in marching to rescue his fellow commander.',
              'To steel Iyad’s camp, Khalid sent back stirring lines of verse: "Wait just a moment, Iyad—lion-hearted horsemen are racing toward you wave after relentless wave!"',
              'True to his word, Khalid led roughly 6,000 riders across 300 miles of scorching, trackless desert in just ten days, stunning allies and foes alike with his sudden arrival.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৭৯–৩৮০; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 379–380; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'উকাইদির ও জুদির মতবিরোধ ও শত্রু-জোটের ফাটল',
        titleEn: 'Rift Between Ukaydir & Judi Inside the Coalition',
        events: [
          {
            titleBn: 'উকাইদিরের সতর্কবাণী ও প্রত্যাহার',
            titleEn: 'Ukaydir’s Warning and Withdrawal',
            subtitleBn: 'অতীতের অভিজ্ঞতা থেকে উকাইদিরের সন্ধি পরামর্শ ও পালানোর পথে বন্দিত্ব',
            subtitleEn: 'Drawing on Tabuk Memories, Ukaydir Counsels Peace Before Being Captured Fleeing',
            pointsBn: [
              'দাওমাতুল জান্দালের প্রাক্তন শাসক উকাইদির ইবনে আবদুল মালিক পূর্বে নবী করীম (সা.)-এর তাবুক অভিযানের সময় খালিদ বিন ওয়ালিদ (রা.)-এর অবিশ্বাস্য ক্ষিপ্রতা ও যুদ্ধদক্ষতা নিজের চোখে দেখেছিল।',
              'তাই খালিদের আগমনের খবর শুনেই সে আতঙ্কিত হয়ে জোটের অপর প্রধান নেতা জুদি ইবনে রাবিয়াকে সাবধান করে বলল: “খালিদের চেয়ে সৌভাগ্যবান ও অপ্রতিরোধ্য সেনাপতি আমি জীবনে দেখিনি; কোনো জাতিই তার সামনে দাঁড়াতে পারে না—তোমরা এখনই তার সাথে সন্ধি করো।”',
              'কিন্তু অহংকারী জুদি যখন এই অভিজ্ঞ পরামর্শ প্রত্যাখ্যান করে, তখন উকাইদির নিশ্চিত ধ্বংস আঁচ করে দলবলসহ রাতের দিকে সটকে পড়ে; তবে খালিদের সতর্ক টহল বাহিনী পথেই তাকে বন্দী করে ফেলে।',
            ],
            pointsEn: [
              'Ukaydir ibn Abd al-Malik, former ruler of Dumat al-Jandal, had witnessed Khalid’s terrifying speed firsthand back during the Prophet’s Tabuk campaign.',
              'Hearing Khalid was approaching, Ukaydir warned coalition co-chief Judi ibn Rabi’ah: "I know no commander more unstoppable than Khalid; no tribe stands against him—make peace now!"',
              'When Judi scorned the warning, Ukaydir slipped out to save himself rather than share their doom, only to be intercepted cleanly by Khalid’s alert outriders.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮০; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 380; Futuh al-Buldan',
          },
          {
            titleBn: 'বিশাল মিত্র বাহিনীর দুর্গের বাইরে শিবির স্থাপন',
            titleEn: 'Coalition Army Camps Outside the Overcrowded Citadel',
            subtitleBn: 'সৈন্য-সমাবেশে দুর্গ ভরে যাওয়ায় উন্মুক্ত ময়দানে সাঁড়াশি ফাঁদের সামনে অবস্থান',
            subtitleEn: 'Overcrowded Allies Spill Outside the Walls Right Into a Two-Front Trap',
            pointsBn: [
              'বিভিন্ন মিত্র গোত্র থেকে বিপুল সংখ্যক যোদ্ধা সমবেত হওয়ায় দাওমাতুল জান্দাল দুর্গের ভেতরের প্রাঙ্গণ পুরোপুরি ভরে গিয়েছিল, ফলে নতুন ও মূল বাহিনীগুলোর জন্য ভেতরে আর কোনো জায়গা অবশিষ্ট ছিল না।',
              'বাধ্য হয়ে জুদি ইবনে রাবিয়া ও ওয়াদিয়াহ দুর্গের প্রাচীরের বাইরের খোলা ময়দানে বিশাল শিবির স্থাপন করে এবং ইয়াদ ও খালিদের দুই আলাদা বাহিনীকে বিভক্ত অবস্থায় গুঁড়িয়ে দেওয়ার ফন্দি আঁটে।',
              'তারা কল্পনাও করেনি যে বাইরে শিবির স্থাপন করে তারা নিজেরাই খালিদ (রা.)-এর কৌশলী দুই-মুখী সাঁড়াশি আক্রমণের জন্য আদর্শ ক্ষেত্র তৈরি করে দিয়েছে।',
            ],
            pointsEn: [
              'Because contingents from so many northern tribes had poured into the oasis, the walled citadel could no longer hold everyone inside.',
              'Judi and fellow leader Wadi’ah therefore pitched vast camps across the open ground outside the ramparts, intending to crush Khalid and Iyad separately.',
              'Little did they realize that camping outside cramped gates left their forces fatally exposed between two converging Muslim wings.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮০',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 380',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'দুই দিক থেকে সাঁড়াশি আক্রমণ ও জুদির বন্দিত্ব',
        titleEn: 'Two-Front Pincer Assault & Capture of Judi',
        events: [
          {
            titleBn: 'ইয়াদ (রা.) ও খালিদ (রা.)-এর সমন্বিত আক্রমণ',
            titleEn: 'Coordinated Strike by Khalid and Iyad',
            subtitleBn: 'বিপরীত দুই প্রান্ত থেকে ঘিরে শত্রু শিবিরকে মাঝখানে চেপে ধরা',
            subtitleEn: 'Pinning the Coalition Army From Opposite Sides in Synchronized Fury',
            pointsBn: [
              'খালিদ বিন ওয়ালিদ (রা.) রণাঙ্গনে পৌঁছেই দম না নিয়ে কৌশল ঠিক করেন—দুর্গের এক প্রান্ত দিয়ে তিনি নিজে এবং বিপরীত প্রান্ত দিয়ে ইয়াদ ইবনে গানাম (রা.) অবস্থান নিয়ে বাইরের শত্রু শিবিরকে মাঝখানে ঘিরে ফেলেন।',
              'সকালে দুই মুসলিম বাহিনী যখন প্রবল তাকবীর ধ্বনি তুলে আক্রমণ শুরু করে, তখন জুদি ছুটে যায় খালিদের দিকে এবং ওয়াদিয়াহ এগিয়ে আসে ইয়াদের মোকাবিলায়।',
              'কিন্তু দীর্ঘ মরু-অভিযানের পরও মুসলিম অশ্বারোহী ও পদাতিকদের প্রচণ্ড তেজের সামনে উভয় শত্রু-ফ্রন্টই অল্প সময়ের মধ্যে টালমাটাল হয়ে পিছু হটতে শুরু করে।',
            ],
            pointsEn: [
              'Arriving without delay, Khalid positioned his corps on one side of the coalition camp while Iyad deployed on the opposite flank, catching the enemy in a tight vise.',
              'As morning battle erupted to thunderous Takbir, Judi charged Khalid’s wing while Wadi’ah struck Iyad’s lines in hopes of breaking free.',
              'Fresh with resolve despite the grueling march, both Muslim wings absorbed the shock and drove back their assailants simultaneously.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮১; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 381; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'জুদির বন্দিত্ব ও আত্মরক্ষার্থে দুর্গের ফটক বন্ধ',
            titleEn: 'Capture of Judi & Sealed Fortress Gates',
            subtitleBn: 'ভেতরের সৈন্যদের ভয়ে ফটক আটকে দেওয়া ও নিজ মিত্রদের বাইরে আটকে পড়া',
            subtitleEn: 'Garrison Slams Gates Shut in Panic, Abandoning Their Own Allies Outside',
            pointsBn: [
              'সম্মুখ লড়াইয়ে খালিদ (রা.) নিজেই ঝাঁপিয়ে পড়ে জোটনেতা জুদি ইবনে রাবিয়াকে পরাজিত করে জীবিত অবস্থায় বন্দী করেন এবং অপর দিকে আকরা ইবনে হাবিস (রা.) ওয়াদিয়াহর বাহিনীকে ছিন্নভিন্ন করে দেন।',
              'প্রধান সেনাপতিদের পতন দেখে বাইরের হাজার হাজার মিত্র সৈন্য প্রাণ বাঁচাতে দুর্গের দরজার দিকে হুড়োহুড়ি করে দৌড়ে যায়।',
              'কিন্তু মুসলিম সৈন্যরাও পাছে তাদের পিছু পিছু ভেতরে ঢুকে পড়ে, এই আতঙ্কে দুর্গের ভেতরের রক্ষীরা নিজেরাই ভারী ফটক ভেতর থেকে বন্ধ করে দেয়—ফলে বাইরের নিজ মিত্ররাই প্রাচীরের নিচে আটকা পড়ে শোচনীয়ভাবে পরাস্ত হয়।',
            ],
            pointsEn: [
              'Khalid (RA) personally overwhelmed Judi’s center and captured Judi alive, while Aqra ibn Habis (RA) shattered Wadi’ah’s contingent.',
              'Seeing their leaders fall, thousands of outer defenders bolted desperately toward the fortress gates for shelter.',
              'Terrified that pursuing Muslims would storm in behind them, defenders on the walls slammed the heavy gates shut, trapping their own allies outside.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮১',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 381',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'দুর্গ ফটক ভাঙা ও চূড়ান্ত বিজয়',
        titleEn: 'Breaching the Gate & Final Victory',
        events: [
          {
            titleBn: 'খালিদের নেতৃত্বে ফটক ভঙ্গ ও দুর্গ দখল',
            titleEn: 'Storming the Citadel Gate',
            subtitleBn: 'দুর্গের মূল কাঠের ফটক চূর্ণ করে ভেতরের শেষ প্রতিরোধ গুঁড়িয়ে দেওয়া',
            subtitleEn: 'Smashing the Main Timber Gate and Subduing the Inner Keep',
            pointsBn: [
              'বাইরের ময়দান পরিষ্কার হওয়ার পর খালিদ (রা.) এক মুহূর্ত বিলম্ব না করে দুর্গের মূল কাঠের ফটকের দিকে এগিয়ে যান এবং ভারী আঘাত ও কৌশলের মাধ্যমে ফটকটি ভেঙে ফেলতে নির্দেশ দেন।',
              'প্রচণ্ড আঘাতে দরজা খুলে যেতেই বীর মুজাহিদগণ ঝাঁকে ঝাঁকে দুর্গের ভেতরে প্রবেশ করেন এবং অভ্যন্তরীণ প্রতিরক্ষার সমস্ত কেন্দ্র নিয়ন্ত্রণে নিয়ে নেন।',
              'কোনো আশা অবশিষ্ট না দেখে ভেতরের গ্যারিসন অস্ত্র নামিয়ে আত্মসমর্পণ করে এবং এক বছরের দীর্ঘ অচলাবস্থার চূড়ান্ত অবসান ঘটে।',
            ],
            pointsEn: [
              'Once the outer camp collapsed, Khalid wasted no time bringing his troops straight against the citadel’s massive timber gate.',
              'Under relentless battering, the gate splintered inward, allowing Muslim stormers to surge through and seize every courtyard.',
              'With resistance hopeless, the inner garrison laid down weapons, ending a year-long stalemate in swift triumph.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮১–৩৮২; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 381–382; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'বনু কালব গোত্রের নিরাপত্তা ও উদারতা',
            titleEn: 'Clemency Granted to Banu Kalb',
            subtitleBn: 'আসিম ইবনে আমর (রা.)-এর সুপারিশে আত্মসমর্পণকারী গোত্রের প্রতি ক্ষমা ও শান্তি স্থাপন',
            subtitleEn: 'Asim ibn Amr’s Intercession Secures Mercy and Lasting Peace for Banu Kalb',
            pointsBn: [
              'দুর্গ পতনের পর বন্দী হওয়া বিভিন্ন গোত্রের সাধারণ সৈন্য ও পরিবারগুলো চরম ভয়ের মধ্যে থাকলেও ইসলামী যুদ্ধনীতির উদারতা সেদিন আরেকবার প্রকাশিত হয়।',
              'সাহাবি আসিম ইবনে আমর (রা.) বনু কালব গোত্রের জন্য মধ্যস্থতা ও নিরাপত্তা প্রার্থনা করলে খালিদ (রা.) অত্যন্ত উদারতার সাথে তাদের বহু মানুষকে ক্ষমা ও অভয় দান করেন।',
              'বিজয়োত্তর এই ন্যায়পরায়ণ ও মমতাময় আচরণের ফলে উত্তর আরবের দীর্ঘদিনের বিদ্রোহী ও অশান্ত এলাকাটি স্থায়ী শান্তির ছায়ায় চলে আসে।',
            ],
            pointsEn: [
              'Though defeated tribal prisoners feared harsh reprisal after the citadel fell, Islamic rules of mercy once again transformed the aftermath.',
              'When noble Companion Asim ibn Amr (RA) interceded for members of Banu Kalb, Khalid (RA) honored his pledge and pardoned them generously.',
              'This magnanimous settlement turned a volatile frontier into a peaceful, loyal zone of the northern Caliphate.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮২',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 382',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'কৌশলগত প্রভাব ও হীরায় প্রত্যাবর্তন',
        titleEn: 'Strategic Impact & Return to Hira',
        events: [
          {
            titleBn: 'ইরাক ও সিরিয়ার মধ্যবর্তী মরু-পথ সম্পূর্ণ নিরাপদ হওয়া',
            titleEn: 'Securing the Desert Corridor Between Iraq and Syria',
            subtitleBn: 'মদিনা, ইরাক ও সিরিয়ার ত্রিভুজ সামরিক সংযোগ ও দুই বাহিনীর ঐক্য',
            subtitleEn: 'Uniting Northern Armies and Guaranteeing Supply Lines Across Arabia',
            pointsBn: [
              'দাওমাতুল জান্দাল বিজয়ের সুদূরপ্রসারী কৌশলগত প্রভাব ছিল—এর ফলে মদিনা থেকে সরাসরি ইরাক ও শামের (সিরিয়া) দিকে সৈন্য, দূত ও রসদ পাঠানোর উত্তর মরু-করিডোর সম্পূর্ণ শত্রুমুক্ত ও নিরাপদ হয়।',
              'এতদিন আলাদা হয়ে থাকা খালিদ (রা.) ও ইয়াদ (রা.)-এর দুটি সেনাবাহিনী একত্রিত হয়ে খিলাফতের পূর্বাঞ্চলীয় সামরিক শক্তিকে বহুগুণ বাড়িয়ে দেয়।',
              'ব্যক্তিগত কৃতিত্বের চেয়ে সহকর্মীর বিপদে দ্রুত ছুটে আসার এই ভ্রাতৃত্ববোধ ইসলামী সমর-নেতৃত্বের এক অনন্য আদর্শ হিসেবে ইতিহাসে উজ্জ্বল হয়ে আছে।',
            ],
            pointsEn: [
              'Securing Dumat al-Jandal yielded immediate strategic dividends: the vital desert highway linking Madinah to both Iraq and Syria was now completely safe.',
              'Uniting Khalid’s and Iyad’s forces multiplied Caliphate strength across the entire northern desert belt.',
              'Equally inspiring was the selfless brotherhood shown when one commander raced across burning sands purely to rescue another.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৬; ফুতূহুল বুলদান',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 6; Futuh al-Buldan',
          },
          {
            titleBn: 'হীরায় ফিরে পারস্যের নতুন ষড়যন্ত্র নস্যাৎ',
            titleEn: 'Returning to Hira to Crush Persian Counter-Plots',
            subtitleBn: 'অনুপস্থিতির সুযোগ নিতে চাওয়া সাসানীয় বাহিনীকে হুসায়িদ ও খানফিসে পরাজিত করা',
            subtitleEn: 'Swift Return Crushes Opportunistic Sassanid Advances at Husayd and Khanafis',
            pointsBn: [
              'খালিদ (রা.) দাওমাতুল জান্দালে ব্যস্ত থাকার সুযোগে পারস্যের সেনাপতিরা ও বিদ্রোহী কিছু গোত্র মিলে আল-হীরার দিকে অগ্রসর হয়ে মুসলিমদের ইরাক-নিয়ন্ত্রণ নড়বড়ে করার ফন্দি এঁটেছিল।',
              'কিন্তু বিজয়ের পর এক মুহূর্তও বিশ্রাম না নিয়ে খালিদ (রা.) ঝড়ের গতিতে হীরায় ফিরে আসেন এবং কাকা ইবনে আমর (রা.)-সহ বাহিনীকে দ্রুত ভাগ করে হুসায়িদ ও খানফিসের ময়দানে শত্রুদের শোচনীয়ভাবে পরাজিত করেন।',
              'এরপর মুসাযযাহ ও সানিয়্যুতে রাতের অভিযানের মাধ্যমে তিনি সমগ্র নিম্ন ফোরাত অঞ্চলে এমন শান্তি ও নিরাপত্তা প্রতিষ্ঠা করেন যে পারস্য দরবার স্তম্ভিত হয়ে যায়।',
            ],
            pointsEn: [
              'While Khalid was far north in Dumat al-Jandal, Sassanid forces and hostile tribes plotted an advance to threaten Al-Hira.',
              'Without pausing to rest, Khalid sped back to Iraq, dispatched columns, and crushed the emerging enemy threats at Husayd and Khanafis.',
              'Following up with daring night raids at Musayyakh and Thaniyyah, he secured the entire Euphrates frontier.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৮২–৩৮৪',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 382–384',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 14. BATTLE OF AJNADAYN (জমাদিউল আউয়াল ১৩ হিজরি / জুলাই ৬৩৪ খ্রি.)
  // =========================================================================
  ajnadayn: buildWarBundle({
    warId: 'ajnadayn',
    datePlaceBn: '২৮ জমাদিউল আউয়াল ১৩ হিজরি (৩০ জুলাই ৬৩৪ খ্রি.) · আজনাদাইন, ফিলিস্তিন',
    datePlaceEn: '28 Jumada al-Ula 13 AH (30 July 634 CE) · Ajnadayn, Palestine',
    battleShortBn: 'আজনাদাইন যুদ্ধ',
    battleShortEn: 'Battle of Ajnadayn',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'শাম অভিযানে বাইজেন্টাইন মহা-সমাবেশ ও মুসলিম বাহিনীর ঐক্য',
        titleEn: 'Byzantine Mass Mobilization & Muslim Unification',
        events: [
          {
            titleBn: 'সম্রাট হেরাক্লিয়াসের বিশাল বাহিনী ও আজনাদাইনে সমাবেশ',
            titleEn: 'Heraclius Assembles a Massive Field Army',
            subtitleBn: 'বিভক্ত মুসলিম সেনাদলগুলোকে আলাদাভাবে নিশ্চিহ্ন করতে হেরাক্লিয়াসের এক লক্ষ সৈন্যের সমারোহ',
            subtitleEn: 'Emperor Heraclius Gathers Up to 100,000 Men to Crush Scattered Muslim Corps',
            pointsBn: [
              'খলিফা আবু বকর সিদ্দীক (রা.) শাম (সিরিয়া-ফিলিস্তিন) অঞ্চলে ইসলামের পয়গাম পৌঁছাতে চার জন প্রখ্যাত সেনাপতির নেতৃত্বে চারটি পৃথক সেনাদল পাঠিয়েছিলেন—আবু উবাইদা, ইয়াযীদ ইবনে আবি সুফিয়ান, শুরাহবীল ইবনে হাসানাহ ও আমর ইবনুল আস (রা.)।',
              'কিন্তু পূর্ব রোমান বা বাইজেন্টাইন সম্রাট হেরাক্লিয়াস এই চার ক্ষুদ্র মুসলিম বাহিনীকে একত্র হওয়ার আগেই একে একে গুঁড়িয়ে দেওয়ার কৌশল নেয় এবং নিজের ভাই থিওডোর ও অভিজ্ঞ সেনাপতি ওয়ারদানকে বিপুল রাজকোষসহ পাঠায়।',
              'ফলে জেরুজালেম ও গাজার মধ্যবর্তী আজনাদাইনের উন্মুক্ত প্রান্তরে প্রায় ৯০ হাজার থেকে ১ লক্ষ বাইজেন্টাইন সৈন্যের এক বিশাল সাম্রাজ্যিক বাহিনী সমবেত হয়ে ফিলিস্তিনে মুসলিম অগ্রযাত্রা চিরতরে থামাতে প্রস্তুত হয়।',
            ],
            pointsEn: [
              'Caliph Abu Bakr (RA) dispatched four separate Muslim corps into Syria-Palestine under Abu Ubaydah, Yazid ibn Abi Sufyan, Shurahbil ibn Hasanah, and Amr ibn al-As (RA).',
              'Determined to crush each small corps separately before they could unite, Emperor Heraclius sent his brother Theodore and general Vardan with massive imperial resources.',
              'Up to 90,000–100,000 Byzantine soldiers assembled on the plain of Ajnadayn in Palestine to extinguish the Muslim presence in a single stroke.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪১৬; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 416; Futuh al-Buldan — Al-Baladhuri',
          },
          {
            titleBn: 'খালিদ (রা.)-এর ইরাক থেকে মরু-অভিযান ও চার বাহিনীর একত্রীকরণ',
            titleEn: 'Khalid’s Desert March & Unification at Ajnadayn',
            subtitleBn: 'দুর্গম সামাওয়া মরুভূমি পাড়ি দিয়ে সিরিয়ায় পৌঁছে বিচ্ছিন্ন মুসলিম দলকে এক পতাকায় আনা',
            subtitleEn: 'Crossing the Deadly Samawah Desert to Forge One United Muslim Army',
            pointsBn: [
              'রোমানদের বিশাল সমাবেশের খবর মদিনায় পৌঁছালে খলিফা আবু বকর (রা.) ইরাকে অবস্থানরত মহাবীর খালিদ বিন ওয়ালিদ (রা.)-কে জরুরি ফরমান পাঠিয়ে অবিলম্বে সিরিয়ায় গিয়ে সকল মুসলিম বাহিনীর সর্বাধিনায়কত্ব গ্রহণের নির্দেশ দেন।',
              'সময় বাঁচাতে খালিদ (রা.) ৯ হাজার নির্বাচিত বীর নিয়ে পানিশূন্য ও মৃত্যুর ভয়ংকর পথ বলে খ্যাত সামাওয়া মরুভূমি মাত্র পাঁচ-ছয় দিনে অবিশ্বাস্যভাবে অতিক্রম করে সিরিয়ার পেছন দিক দিয়ে বেরিয়ে আসেন—বাইজেন্টাইনরা স্তম্ভিত হয়ে যায়।',
              'বুসরা জয় করার পর তিনি দ্রুত দক্ষিণ ফিলিস্তিনের আজনাদাইনের দিকে ছুটে গিয়ে আবু উবাইদা, আমর ও অন্য সেনাপতিদের নিয়ে মোট ২৪–৩২ হাজার সৈন্যের এক ঐক্যবদ্ধ বাহিনী গড়ে তোলেন।',
            ],
            pointsEn: [
              'Alerted to the looming Byzantine giant, Caliph Abu Bakr (RA) ordered Khalid ibn al-Walid (RA) to speed from Iraq and assume supreme command in Syria.',
              'Taking 9,000 veterans, Khalid braved the waterless Samawah Desert—forced-marching across lethal wastes in days to bypass Roman frontier forts completely.',
              'After taking Bosra, he converged all four scattered corps at Ajnadayn into one disciplined, united host of ~24,000–32,000 warriors.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭; তারীখে তাবারী, খণ্ড ৩',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7; Tarikh al-Tabari, Vol. 3',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'খ্রিস্টান গুপ্তচরের ঐতিহাসিক সাক্ষ্য ও রণবিন্যাস',
        titleEn: 'The Spy’s Famous Testimony & Battle Array',
        events: [
          {
            titleBn: '“রাতের দরবেশ, দিনের অশ্বারোহী”—শত্রু গুপ্তচরের বিস্ময়',
            titleEn: '"Monks by Night, Horsemen by Day"',
            subtitleBn: 'মুসলিম শিবিরের ইবাদত, ন্যায়বিচার ও শৃঙ্খলা দেখে বাইজেন্টাইন সেনাপতির আতঙ্ক',
            subtitleEn: 'An Arab Scout’s Report on Muslim Devotion & Justice Terrifies General Vardan',
            pointsBn: [
              'যুদ্ধের আগে মুসলিমদের দুর্বলতা, সংখ্যা ও মনোবল যাচাই করার জন্য বাইজেন্টাইন সেনাপতি ওয়ারদান একজন খ্রিস্টান আরব গুপ্তচরকে ছদ্মবেশে মুসলিম শিবিরের ভেতরে পাঠায়।',
              'সারা দিন ও রাত শিবিরে কাটিয়ে ফিরে এসে সেই গুপ্তচর বিস্ময়ে স্তব্ধ হয়ে ওয়ারদানকে বলল: “আমি এমন এক অদ্ভুত জাতির কাছ থেকে এসেছি যারা রাতে তাহাজ্জুদ ও কুরআন তিলাওয়াতে দরবেশ, আর দিনে ঘোড়ার পিঠে ভয়ংকর বীর অশ্বারোহী; তাদের মধ্যে ন্যায়বিচার এতটাই প্রবল যে তাদের আমীরের ছেলেও যদি চুরি করে তবে তার হাত কাটা হয়!”',
              'শত্রুর মুখ থেকে মুসলিম চরিত্রের এই অমর প্রশংসা শুনেই ওয়ারদানের অন্তর কেঁপে ওঠে এবং সে অস্ফুটে বলে: “যদি তুমি সত্য বলে থাকো, তবে এদের সাথে যুদ্ধ করার চেয়ে মাটির নিচে কবরস্থ থাকা আমাদের জন্য উত্তম!”',
            ],
            pointsEn: [
              'Before engaging, Byzantine general Vardan sent a Christian Arab scout inside the Muslim camp to gauge numbers and morale.',
              'Returning awe-struck, the spy testified: "They are monks in devotion by night and lions on horseback by day; so strict is their justice that even their commander’s own son would have his hand cut off if he stole!"',
              'Deeply shaken by that portrait of spiritual discipline, Vardan muttered: "If you speak the truth, better to lie beneath the earth than fight such men!"',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭, পৃ. ১৪; ফুতূহুশ শাম',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7, p. 14; Futuh al-Sham',
          },
          {
            titleBn: 'মুসলিম বাহিনীর সুশৃঙ্খল বিন্যাস ও নারীদের পেছনে অবস্থান',
            titleEn: 'Disciplined Muslim Deployment & Camp Protection',
            subtitleBn: 'যোগ্য সাহাবিদের হাতে বিভিন্ন প্রান্তের দায়িত্ব অর্পণ ও শিবির সুরক্ষা ব্যবস্থা',
            subtitleEn: 'Assigning Elite Commanders Across Wings with Camp Morale Shielded Behind',
            pointsBn: [
              'বিশাল বাইজেন্টাইন বাহিনীর মোকাবিলায় খালিদ বিন ওয়ালিদ (রা.) এক অনবদ্য শৃঙ্খলাবদ্ধ রণব্যূহ সাজান: কেন্দ্রের দায়িত্ব দেন উম্মাহর আমীন আবু উবাইদা ইবনুল জাররাহ (রা.)-এর হাতে।',
              'ডান পার্শ্বে বিচক্ষণ সাহাবি মুয়ায ইবনে জাবাল (রা.), বাম পার্শ্বে সাঈদ ইবনে আমির (রা.) এবং পদাতিক বাহিনীর নেতৃত্বে আশারায়ে মুবাশশারার অন্যতম সাঈদ ইবনে যায়িদ (রা.)-কে নিযুক্ত করেন।',
              'শিবিরের পেছনের সারিতে সম্মানিতা মুসলিম নারীদের রাখা হয় যাতে তাঁরা আহতদের সেবা করেন এবং কোনো সৈন্য ভয়ে পিছু হটতে চাইলে তাঁকে সাহস ও উদ্দীপনা দিয়ে সম্মুখ সমরে ফিরিয়ে দেন।',
            ],
            pointsEn: [
              'Facing vast numerical odds, Khalid (RA) arranged a rock-solid battle array: entrusting the center to Abu Ubaydah ibn al-Jarrah (RA).',
              'Mu’adh ibn Jabal (RA) took the right wing, Sa’id ibn Amir (RA) the left, and Paradise-promised Sa’id ibn Zayd (RA) commanded the infantry.',
              'Behind the camp stood brave Muslim women ready to nurse the wounded and sternly rally any soldier tempted to fall back.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪১৭; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 417; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'দিরার (রা.)-এর বীরত্ব ও ওয়ারদানের ষড়যন্ত্র নস্যাৎ',
        titleEn: 'Dhirar’s Valor & Foiling Vardan’s Ambush',
        events: [
          {
            titleBn: 'বর্মহীন অশ্বারোহী দিরার (রা.)-এর বীরত্ব ও প্রথম দিনের লড়াই',
            titleEn: 'Dhirar’s Reconnaissance & First Day’s Battle',
            subtitleBn: 'খালি গায়ে রোমান স্কোয়াড্রনের মাঝে ঝাঁপ ও প্রথম দিনে তীব্র অচলাবস্থা',
            subtitleEn: 'Fearless Unarmored Heroism Before a Brutal Opening Clash of Arrows and Steel',
            pointsBn: [
              'যুদ্ধের প্রাক্কালে অকুতোভয় সাহাবি দিরার ইবনুল আযওয়ার (রা.) বর্ম খুলে হালকা হয়ে একাই রোমান ব্যূহের কাছাকাছি রেকি করতে যান; তাঁকে একা ভেবে ত্রিশজন রোমান অশ্বারোহী ঘিরে ফেললে তিনি অবিশ্বাস্য দক্ষতায় তাদের একাধিক জনকে ঘায়েল করে নিরাপদে ফিরে আসেন।',
              'অন্যদিকে যুদ্ধ শুরু হওয়ার আগেই ওয়ারদানের প্ররোচনায় এক বিশপ মুসলিমদের সাথে কথা বলে তাদের অর্থের লোভ দেখিয়ে ফিরে যাওয়ার প্রস্তাব দিলে খালিদ (রা.) স্পষ্ট জানান যে আল্লাহর পথ ও দ্বীনের মর্যাদা কোনো সম্পদের বিনিময়ে বিক্রি হয় না।',
              'এরপর প্রচণ্ড তীরবর্ষণ ও রক্তক্ষয়ী সম্মুখযুদ্ধের মধ্য দিয়ে প্রথম দিন অতিবাহিত হয়—রোমানদের বিপুল সংখ্যা সত্ত্বেও মুসলিম ব্যূহের এক ইঞ্চিও নড়ানো যায়নি।',
            ],
            pointsEn: [
              'Before battle, fearless champion Dhirar ibn al-Azwar (RA) stripped off heavy armor to scout Roman lines solo and fought his way clear of thirty pursuing horsemen.',
              'When an imperial envoy tried bribing the Muslims to withdraw peacefully, Khalid (RA) firmly rejected material offers in favor of faith and honor.',
              'Day one unfolded in fierce archery volleys and brutal close combat, with Muslim lines standing immovable against overwhelming Roman numbers.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭; তারীখে দিমাশক — ইবনে আসাকির',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7; Tarikh Dimashq — Ibn Asakir',
          },
          {
            titleBn: 'ওয়ারদানের বিশ্বাসঘাতক আলোচনার ফাঁদ ও খালিদের পাল্টা কৌশল',
            titleEn: 'Vardan’s Treacherous Parley & Khalid’s Counter-Trap',
            subtitleBn: 'গুপ্তহত্যার চক্রান্ত ভেদ করে রোমান ঘাতকদের বদলে মুসলিম বীরদের গোপন অবস্থান',
            subtitleEn: 'Turning the Byzantine Trap Around as Dhirar’s Team Replaces the Hidden Assassins',
            pointsBn: [
              'প্রথম দিনের লড়াইয়ে মুসলিমদের অটল অবস্থান দেখে ভীত হয়ে ওয়ারদান এক হীন ষড়যন্ত্র আঁটে—সে শান্তি আলোচনার নাম করে খালিদ (রা.)-কে একাকী সাক্ষাতের আমন্ত্রণ জানায়, আর গোপনে ঝোপের আড়ালে ১০ জন সশস্ত্র রোমান ঘাতক লুকিয়ে রাখে।',
              'কিন্তু ওয়ারদানের পাঠানো খ্রিস্টান আরব দূতই মুসলিমদের সত্যবাদিতা ও খালিদের প্রতি আকৃষ্ট হয়ে গোপনে এই ঘাতক-ষড়যন্ত্রের কথা খালিদ (রা.)-কে ফাঁস করে দেয়।',
              'চতুর সমরনায়ক খালিদ (রা.) এক মুহূর্তে পাল্টা চাল চালেন: রাতেই দিরার ইবনুল আযওয়ার (রা.)-এর নেতৃত্বে ১০ জন অসাধারণ বীর গোপনে ঝোপের কাছে গিয়ে রোমান ঘাতকদের নিঃশব্দে সরিয়ে দেন এবং তাদের স্থানে নিজেরা ওৎ পেতে বসে থাকেন।',
            ],
            pointsEn: [
              'Unable to break Muslim lines fairly, Vardan invited Khalid (RA) to a lone peace parley while secretly hiding ten Roman assassins in nearby thickets.',
              'Remarkably, Vardan’s own messenger was so moved by Khalid’s integrity that he quietly leaked the entire ambush plot.',
              'Without hesitation, Khalid sent Dhirar (RA) and nine elite warriors under cover of night to eliminate the Roman ambushers and take their exact hiding spots.',
            ],
            sourceBn: 'তারীখে দিমাশক — ইবনে আসাকির; ফুতূহুশ শাম',
            sourceEn: 'Tarikh Dimashq — Ibn Asakir; Futuh al-Sham',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'দ্বিতীয় দিনের নির্ণায়ক আক্রমণ ও রোমান বাহিনীর মহাপতন',
        titleEn: 'Day Two Decisive Breakthrough & Roman Collapse',
        events: [
          {
            titleBn: 'ওয়ারদানের মৃত্যু ও মুসলিমদের সর্বাত্মক ঝটিকা',
            titleEn: 'Fall of Vardan & All-Out Muslim Charge',
            subtitleBn: '“আহ্বান করো তোমার ঘাতকদের!”—নিজের ফাঁদেই সেনাপতি ওয়ারদানের চূড়ান্ত পতন',
            subtitleEn: 'Trapped in His Own Snare, Vardan Falls and Leaves the Roman Host Leaderless',
            pointsBn: [
              'পরদিন সকালে নির্ধারিত স্থানে আলোচনা শুরু হলে ওয়ারদান দম্ভ করে খালিদ (রা.)-কে অপমান করে এবং নিজের লুকানো ঘাতকদের উদ্দেশ্যে সংকেত দেয়: “হে যোদ্ধারা, বেরিয়ে এসে একে শেষ করো!”',
              'কিন্তু ঝোপ থেকে রোমানদের বদলে নগ্ন-বর্ম দিরার ইবনুল আযওয়ার (রা.) ও মুসলিম বীরেরা তাকবীর দিয়ে বেরিয়ে আসতেই ওয়ারদানের মুখ শুকিয়ে যায়—ক্ষিপ্রগতির লড়াইয়ে প্রধান সেনাপতি ওয়ারদান সেখানেই নিহত হয়।',
              'শত্রু সেনাপতির পতনের সাথে সাথে খালিদ (রা.) শঙ্খ-সংকেত না দিয়ে গগনবিদারী তাকবীরের আওয়াজে সমগ্র মুসলিম বাহিনীকে সর্বাত্মক আক্রমণের নির্দেশ দেন।',
            ],
            pointsEn: [
              'At dawn’s parley, Vardan grew arrogant, seized Khalid’s tunic, and shouted for his hidden assassins to spring forward and strike.',
              'To Vardan’s horror, out stepped Dhirar (RA) and his Muslim champions instead—within moments the Byzantine commander lay slain in his own ambush.',
              'Immediately Khalid ordered a general, full-throttle advance along the entire front against the stunned imperial army.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭; ফুতূহুল বুলদান',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7; Futuh al-Buldan',
          },
          {
            titleBn: 'বাইজেন্টাইন ব্যূহ ছিন্নভিন্ন ও বিশাল ক্ষয়ক্ষতি',
            titleEn: 'Shattering of the Byzantine Line',
            subtitleBn: 'দিশেহারা রোমান বাহিনীর গাজা-দামেশকে পলায়ন ও ৪৫০–৫০০ সাহাবির শাহাদাত',
            subtitleEn: 'Imperial Ranks Collapse Toward Gaza and Damascus Amid Heavy Roman Losses',
            pointsBn: [
              'নিজেদের সর্বাধিনায়কের মৃত্যুর সংবাদ ছড়িয়ে পড়তেই বিশাল বাইজেন্টাইন বাহিনীর অভ্যন্তরে ভয়াবহ আতঙ্ক দেখা দেয়; মুসলিম অশ্বারোহী ও পদাতিকদের প্রবল ধাক্কায় রোমান ব্যূহ সম্পূর্ণ ভেঙে পড়ে।',
              'এক লক্ষের কাছাকাছি সৈন্যের সেই সাম্রাজ্যিক বাহিনী ছত্রভঙ্গ হয়ে কেউ গাজা, কেউ জেরুজালেম আবার কেউ বা দামেশকের প্রাচীরের আড়ালে পালিয়ে প্রাণ বাঁচায়; সম্রাট হেরাক্লিয়াসের ভাই থিওডোরও রণাঙ্গন ছেড়ে সরে যায়।',
              'যুদ্ধে বাইজেন্টাইনদের বিপুল সংখ্যক সৈন্য ও অভিজাত সেনাপতি নিহত হয়; অন্যদিকে মুসলিমদের পক্ষ থেকে প্রায় ৪৫০–৫০০ বীর মুজাহিদ শাহাদাত বরণ করেন, যাঁদের মধ্যে বহু নিবেদিতপ্রাণ সাহাবি ছিলেন।',
            ],
            pointsEn: [
              'Word of Vardan’s death spread panic through the Byzantine ranks just as the united Muslim wings slammed into their line.',
              'The vast imperial army shattered into routed columns fleeing toward Gaza, Jerusalem, and Damascus, with Theodore himself pulling back.',
              'Byzantine casualties ran into tens of thousands while roughly 450–500 Muslims attained noble martyrdom.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪১৮; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 418; Futuh al-Buldan — Al-Baladhuri',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'মদিনায় বিজয়-সুসংবাদ ও খলিফা আবু বকর (রা.)-এর প্রশান্তি',
        titleEn: 'Glad Tidings Reach Caliph Abu Bakr (RA)',
        events: [
          {
            titleBn: 'মৃত্যুশয্যায় খলিফা আবু বকর (রা.)-এর কৃতজ্ঞতা',
            titleEn: 'Caliph Abu Bakr’s Gratitude on His Deathbed',
            subtitleBn: 'ইন্তেকালের প্রাক্কালে আজনাদাইনের সুসংবাদ শুনে ইসলামের প্রথম খলিফার প্রশান্ত হৃদয়',
            subtitleEn: 'Dying in Madinah, Abu Bakr Receives Victory News with Deep Peace',
            pointsBn: [
              'আজনাদাইনের এই মহাবিজয়ের বার্তা নিয়ে দূত যখন মরুভূমি পাড়ি দিয়ে মদিনায় পৌঁছায়, তখন ইসলামের প্রথম খলিফা হযরত আবু বকর সিদ্দীক (রা.) ভীষণ অসুস্থ অবস্থায় জীবনের অন্তিম শয্যায় শায়িত ছিলেন।',
              'মুসলিম বাহিনী যে রোমান সাম্রাজ্যের এত বড় বাহিনীকে পরাজিত করে শামের দ্বার খুলে দিয়েছে—তা শুনে খলিফার অসুস্থ ও ক্লান্ত চেহারায় স্বর্গীয় প্রশান্তির হাসি ফুটে ওঠে এবং তিনি দুই হাত তুলে মহান আল্লাহর শুকরিয়া আদায় করেন।',
              'এর মাত্র অল্প সময় পরেই (জমাদিউস সানি ১৩ হিজরিতে) তিনি হযরত উমর (রা.)-কে পরবর্তী খলিফা হিসেবে অসিয়ত করে প্রশান্ত চিত্তে ইন্তেকাল করেন।',
            ],
            pointsEn: [
              'When riders finally galloped into Madinah bearing news of Ajnadayn, Islam’s first Caliph Abu Bakr al-Siddiq (RA) lay gravely ill on his deathbed.',
              'Hearing that God had granted Muslims triumph over Byzantium’s massive host, his weary face shone with quiet serenity as he offered heartfelt praise to Allah.',
              'Shortly afterward in Jumada al-Thani 13 AH, confident that Syria’s future stood in capable hands under Umar (RA), he passed peacefully to his Lord.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭, পৃ. ১৬; তারীখে তাবারী',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7, p. 16; Tarikh al-Tabari',
          },
          {
            titleBn: 'ফিলিস্তিন ও দামেশক বিজয়ের দ্বার উন্মোচন',
            titleEn: 'Opening Palestine and Damascus',
            subtitleBn: 'বাইজেন্টাইন শক্তির প্রথম বড় পতন এবং সিরিয়ার নগরীগুলোর দিকে বিজয়ের অগ্রযাত্রা',
            subtitleEn: 'First Major Pitched Triumph Unlocks the Road Across Palestine and Damascus',
            pointsBn: [
              'আজনাদাইন ছিল বাইজেন্টাইন সাম্রাজ্যের বিরুদ্ধে মুসলিম বাহিনীর প্রথম বৃহৎ, সম্মুখ-ময়দানের (pitched battle) নির্ণায়ক বিজয়, যা পূর্ব ভূমধ্যসাগরের ক্ষমতার ভারসাম্য চিরতরে বদলে দেয়।',
              'এই পরাজয়ের ভয়াবহ ধাক্কায় সম্রাট হেরাক্লিয়াস হিমস ছেড়ে আরও উত্তরে এন্টিওকে সরে যেতে বাধ্য হয় এবং সিরিয়ার ভেতরের নগরীগুলোতে রোমান প্রতিরোধ ভেঙে পড়তে থাকে।',
              'এর ঠিক পরপরই মুসলিম বাহিনী আত্মবিশ্বাসের সাথে মারজুস সাফার ও পরবর্তীতে প্রাচীন ও ঐতিহ্যবাহী দামেশক নগরী অবরোধ করে ইসলামের আলোকবর্তিকা ছড়িয়ে দেয়।',
            ],
            pointsEn: [
              'Ajnadayn stood as Islam’s first major pitched-battle triumph over the Byzantine Empire, permanently shifting the balance of the Levant.',
              'Reeling from the shock, Emperor Heraclius pulled back north from Homs toward Antioch while imperial prestige across Syria crumbled.',
              'Immediately the united Muslim army pressed forward to Marj al-Saffar and laid siege to the ancient jewel of Damascus.',
            ],
            sourceBn: 'ফুতূহুল বুলদান; আল-কামিল ফিত-তারীখ, খণ্ড ২',
            sourceEn: 'Futuh al-Buldan; Al-Kamil fit-Tarikh, Vol. 2',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 15. BATTLE OF THE BRIDGE / MARAKATUL JISR (শাবান ১৩ হিজরি / অক্টোবর ৬৩৪ খ্রি.)
  // =========================================================================
  bridge_battle: buildWarBundle({
    warId: 'bridge_battle',
    datePlaceBn: 'শাবান ১৩ হিজরি (অক্টোবর ৬৩৪ খ্রি.) · ফোরাত নদীর তীর, কুফার নিকটে (ইরাক)',
    datePlaceEn: 'Shaban 13 AH (Oct 634 CE) · Banks of the Euphrates near Kufa (Iraq)',
    battleShortBn: 'সেতুর যুদ্ধ (মারাকাতুল জিসর)',
    battleShortEn: 'Battle of the Bridge',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'খলিফা উমর (রা.)-এর দায়িত্ব গ্রহণ ও আবু উবাইদ সাকাফী (রা.)-এর নিয়োগ',
        titleEn: 'Caliph Umar’s Accession & Abu Ubayd’s Appointment',
        events: [
          {
            titleBn: 'খালিদ (রা.) সিরিয়ায় যাওয়ার পর ইরাকে পারস্যদের পাল্টা আক্রমণ',
            titleEn: 'Persian Counteroffensive After Khalid’s Departure',
            subtitleBn: 'সাসানীয় রাজদরবারের পুনর্গঠন ও মুসান্না (রা.)-এর জরুরি মদিনা যাত্রা',
            subtitleEn: 'Sassanid Court Reorganizes as Al-Muthanna Rides to Madinah for Aid',
            pointsBn: [
              'খলিফা আবু বকর সিদ্দীক (রা.)-এর নির্দেশে মহাবীর খালিদ বিন ওয়ালিদ (রা.) যখন অর্ধেক বাহিনী নিয়ে সিরিয়া অভিযানে রওনা হন, তখন ইরাক সীমান্তে মুসলিমদের শক্তি সাময়িকভাবে কমে আসে।',
              'এই সুযোগে মাদায়েনের সাসানীয় দরবারে ক্ষমতার পালাবদল ঘটে এবং অভিজ্ঞ সেনাপতি রুস্তম ইরাক থেকে মুসলিমদের বিতাড়িত করতে বিপুল শক্তি নিয়ে পাল্টা আক্রমণ সংগঠিত করে।',
              'উপায়ান্তর না দেখে ইরাক রণাঙ্গনের সেনাপতি মুসান্না ইবনে হারিসা (রা.) নিজেই হীরা থেকে দ্রুত মদিনায় ছুটে আসেন—তখন মাত্রই সদ্য-দায়িত্বপ্রাপ্ত খলিফা হযরত উমর (রা.) মুসলিমদের উদ্দেশ্যে জরুরি সৈন্য-সংগ্রহের ভাষণ দিচ্ছিলেন।',
            ],
            pointsEn: [
              'When Khalid ibn al-Walid (RA) marched with half his army into Syria, Muslim troop strength along the Iraqi Euphrates frontier temporarily shrank.',
              'Seizing the opportunity after court changes in Ctesiphon, veteran Persian commander Rustam organized a sweeping counteroffensive to reclaim Mesopotamia.',
              'Recognizing the gravity of the threat, Iraq commander al-Muthanna ibn Haritha (RA) rode straight to Madinah just as newly acceded Caliph Umar (RA) rallied reinforcements.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৪৪; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 444; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'আবু উবাইদ ইবনে মাসউদ সাকাফী (রা.)-এর সেনাপতিত্ব ও প্রাথমিক সাফল্য',
            titleEn: 'Leadership of Abu Ubayd al-Thaqafi & Early Wins',
            subtitleBn: 'তায়েফের নির্ভীক সাকাফী নেতার অগ্রযাত্রা ও নামারিক-কাসকারে জোড়া বিজয়',
            subtitleEn: 'First Volunteer Named Commander Wins Early Victories at Namariq and Kaskar',
            pointsBn: [
              'খলিফা উমর (রা.)-এর ডাকে মদিনায় যখন অনেকেই পারস্যের ভয়ে নীরব ছিলেন, তখন সবার আগে দাঁড়িয়ে সাড়া দেন সাকীফ গোত্রের সাহসী নেতা আবু উবাইদ ইবনে মাসউদ সাকাফী (রা.)।',
              'খলিফা উমর (রা.) বড় বড় সাহাবির সামনে স্পষ্ট জানিয়ে দেন: যে সবার আগে এগিয়ে এসেছে, নেতৃত্বের হকদার সে-ই; তবে তিনি আবু উবাইদ (রা.)-কে মদিনার প্রবীণ সাহাবিদের (যেমন সালীত ইবনে কায়িস) পরামর্শ নিয়ে চলার উপদেশ দেন।',
              'ইরাকে পৌঁছেই আবু উবাইদ (রা.) দুরন্ত গতিতে নামারিক ও কাসকারের প্রান্তরে সাসানীয় বাহিনীকে শোচনীয়ভাবে পরাজিত করে গনিমতসহ ফোরাত নদীর পশ্চিম তীরে এসে শিবির গাড়েন।',
            ],
            pointsEn: [
              'When many hesitated at Umar’s urgent call to face Persia, Abu Ubayd ibn Mas’ud al-Thaqafi (RA) stood up first to volunteer.',
              'Declaring that the first to step forward earned the banner, Caliph Umar (RA) appointed him commander while advising him to heed senior Companions in camp.',
              'Reaching Iraq, Abu Ubayd swiftly routed Sassanid detachments at Namariq and Kaskar before reaching the western bank of the Euphrates.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৪৭–৪৫২; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 447–452; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'বাহমানের রণহস্তী বাহিনী ও সেতু পার হওয়ার সিদ্ধান্ত',
        titleEn: 'Bahman’s War Elephants & Fatal River Crossing',
        events: [
          {
            titleBn: 'পারস্য সেনাপতি বাহমান জাযুয়াইহের পবিত্র পতাকা ও হস্তীবাহিনী',
            titleEn: 'Bahman Arrives with the Royal Banner & War Elephants',
            subtitleBn: 'হাজার বছরের রাজকীয় পতাকা ‘দিরাফশে কাভিয়ানি’ ও ফোরাতের দুই তীরে মুখোমুখি ব্যূহ',
            subtitleEn: 'Sassanid Imperial Banner & Armored Elephants Assemble Across the Pontoon Bridge',
            pointsBn: [
              'নামারিক ও কাসকারের পরাজয়ে ক্ষুব্ধ হয়ে রুস্তম পারস্যের শ্রেষ্ঠ ও অভিজ্ঞ সেনাপতি বাহমান জাযুয়াইহকে বিশাল বাহিনী, প্রশিক্ষিত রণহস্তী এবং সাসানীয় সাম্রাজ্যের পবিত্র রাজপতাকা “দিরাফশে কাভিয়ানি” (বাঘের চামড়ার তৈরি রত্নখচিত প্রাচীন পতাকা) দিয়ে পাঠায়।',
              'ফোরাত নদীর পূর্ব তীরে (বর্তমান কুফার কাছে আল-কাসসুন নাতিফ) বাহমান বিশাল সৈন্য ও হাতি নিয়ে অবস্থান নেয়, আর পশ্চিম তীরে ছিল আবু উবাইদ ও মুসান্না (রা.)-এর প্রায় ৯–১০ হাজার মুসলিম বাহিনী।',
              'উত্তাল ফোরাত নদীর ওপর দুই শিবিরকে যুক্ত করেছিল কেবল একটি সংকীর্ণ নৌকা-সেতু (জিসর), যা পারাপারের সময় সৈন্যদের চলাচলের জায়গা অত্যন্ত সীমিত ছিল।',
            ],
            pointsEn: [
              'Stung by early setbacks, Rustam dispatched veteran general Bahman Jadhuyih with a massive army, armored war elephants, and Persia’s ancient imperial banner (Derafsh Kaviani).',
              'Bahman entrenched on the eastern bank of the Euphrates opposite the ~9,000–10,000 Muslims camped along the western shore.',
              'Spanning the swift river between both armies stood only a single narrow pontoon bridge of lashed boats.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৫৫; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 455; Futuh al-Buldan',
          },
          {
            titleBn: 'প্রবীণদের পরামর্শ অগ্রাহ্য করে সংকীর্ণ পূর্ব তীরে অবতরণ',
            titleEn: 'Overruling Counsel to Cross the Narrow Bridge',
            subtitleBn: 'সতর্ক সমর-পরামর্শের বিপরীতে অতিরিক্ত সাহসিকতার ঝুঁকিপূর্ণ সিদ্ধান্ত',
            subtitleEn: 'Pushing Across onto Cramped Ground Against Veteran Warnings',
            pointsBn: [
              'নদীর এপার থেকে বাহমান দূত পাঠিয়ে জিজ্ঞেস করে: “তোমরা কি নদী পার হয়ে আমাদের কাছে আসবে, নাকি আমরা পার হয়ে তোমাদের কাছে আসব?”',
              'অভিজ্ঞ সেনাপতি মুসান্না (রা.) ও প্রবীণ বদরী সাহাবি সালীত ইবনে কায়িস (রা.) বারবার সতর্ক করে বললেন: “পারস্যদেরই নদী পার হতে দিন; কারণ আমরা পশ্চিম তীরে থাকলে আমাদের পেছনে থাকবে প্রশস্ত উন্মুক্ত মরুভূমি, আর তাদের পেছনে থাকবে নদী!”',
              'কিন্তু অতিরিক্ত আবেগ ও বীরত্বের উচ্ছ্বাসে আবু উবাইদ (রা.) বললেন: “ওরা মৃত্যুর ব্যাপারে আমাদের চেয়ে বেশি সাহসী হতে পারে না!”—এই বলে তিনি সেতু পার হয়ে পূর্ব তীরের অত্যন্ত সংকীর্ণ ও বদ্ধ ভূমিতে বাহিনী নামিয়ে আনেন।',
            ],
            pointsEn: [
              'Bahman sent a herald asking whether the Muslims would cross the bridge or let the Persians cross over.',
              'Al-Muthanna and Badr veteran Salit ibn Qays (RA) pleaded earnestly: stay on the west bank with open desert behind and let the Persians cross with the river at their backs.',
              'Driven by fearless zeal, Abu Ubayd (RA) replied they could not outmatch Muslims in courage toward death, and marched across onto the cramped eastern riverbank.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৫৬; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 456; Al-Bidayah wan-Nihayah, Vol. 7',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'রণহস্তীর তাণ্ডব ও আবু উবাইদ (রা.)-এর অতুলনীয় শাহাদাত',
        titleEn: 'War Elephant Onslaught & Abu Ubayd’s Martyrdom',
        events: [
          {
            titleBn: 'সজ্জিত হাতি ও ঘণ্টার শব্দে আরব ঘোড়াগুলোর আতঙ্ক',
            titleEn: 'Arab Cavalry Panic Before Armored Elephants',
            subtitleBn: 'দৈত্যাকার প্রাণীর গর্জন ও পেছনে নদী থাকায় অশ্বারোহীদের অসহায় পরিস্থিতি',
            subtitleEn: 'Unfamiliar Arab Mounts Bolt From Clanging War Elephants on Narrow Ground',
            pointsBn: [
              'পূর্ব তীরের সংকীর্ণ ময়দানে মুসলিম বাহিনী সারিবদ্ধ হওয়ার সাথেই বাহমান ঘণ্টার মালা ও লোহার বর্ম পরা প্রকাণ্ড রণহস্তীগুলোর দল সামনে এগিয়ে দেয় এবং তাদের পিঠে থাকা তীরন্দাজরা তীর ছোড়ে।',
              'জীবনে প্রথমবার এমন বিশালাকার বর্মাবৃত প্রাণী আর তীব্র ঘণ্টার আওয়াজ শুনে মুসলিমদের আরব ঘোড়াগুলো ভয়ে ছত্রভঙ্গ হয়ে পেছনে ছুটতে থাকে—অথচ পেছনে কোনো খোলা জায়গা না থাকায় ঘোড়াগুলো কেবল সেতু ও পানির কিনারায় জট পাকিয়ে যায়।',
              'পরিস্থিতি নিয়ন্ত্রণে আনতে আবু উবাইদ (রা.) তৎক্ষণাৎ নিজেই ঘোড়া থেকে লাফ দিয়ে নামেন এবং পদব্রজে তলোয়ার নিয়ে এগিয়ে যাওয়ার নির্দেশ দিয়ে সৈন্যদের উদ্দেশ্যে বললেন: “ওদের ঘোড়া ভয় পেয়েছে, তোমরা পায়ে হেঁটে এই পশুগুলোর ঘেরাও ভাঙো!”',
            ],
            pointsEn: [
              'On the tight eastern bank, Bahman drove armored war elephants hung with booming bronze bells straight at the Muslim lines.',
              'Terrified by the giant beasts and unfamiliar din, Arab horses reared and bolted backward with no room to maneuver.',
              'Taking immediate action, Abu Ubayd (RA) leapt from his saddle and led his men on foot with drawn swords against the towering beasts.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৫৭; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 457; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'সাদা হাতির শুঁড় কর্তন ও সাত সেনাপতির ধারাবাহিক শাহাদাত',
            titleEn: 'Severing the Elephant’s Trunk & Seven Fallen Commanders',
            subtitleBn: 'নেতৃত্বের পতাকা মাটিতে পড়তে না দেওয়া সাকাফী বীরদের অবিস্মরণীয় ত্যাগ',
            subtitleEn: 'Felling the Lead White Elephant & Passing the Banner Across Seven Martyrs',
            pointsBn: [
              'দলের সবার আগে থাকা বিশাল এক সাদা হাতির সামনে ছুটে গিয়ে আবু উবাইদ (রা.) জিজ্ঞেস করেন এর দুর্বল স্থান কোথায়; লোকেরা বলে—শুঁড় ও চোখ; সাথে সাথেই তিনি লাফ দিয়ে সাদা হাতিটির বিশাল শুঁড়ে প্রবল তলোয়ারের কোপ বসিয়ে তা কেটে ফেলেন।',
              'যন্ত্রণায় পাগলপ্রায় হাতিটি ঝাঁপিয়ে পড়লে আবু উবাইদ (রা.) এর ভারী পায়ের নিচে পিষ্ট হয়ে শাহাদাত বরণ করেন; পতাকা তুলে নেন তাঁর ভাই হাকাম (রা.), তিনিও শহীদ হন—এরপর তাঁর পুত্র জাবর, আমর, ওয়াহাবসহ পরিবারের একে একে সাতজন সেনাপতি পতাকা ধরে ময়দানে লড়াই করে শাহাদাত বরণ করেন।',
              'সাতজন সেনাপতির এই ধারাবাহিক আত্মত্যাগ দেখে অবশিষ্ট মুসলিমরা বুঝতে পারেন যে সংকীর্ণ তীরে বিজয় অসম্ভব হয়ে পড়েছে এবং তখন অষ্টম ও শেষ সেনাপতি হিসেবে পতাকা কাঁধে তুলে নেন অভিজ্ঞ মুসান্না ইবনে হারিসা (রা.)।',
            ],
            pointsEn: [
              'Asking where the giant white lead elephant was vulnerable, Abu Ubayd (RA) charged and severed its trunk with a mighty sword stroke.',
              'Maddened with pain, the beast trampled Abu Ubayd to martyrdom; following his succession order, seven commanders from his own kin raised the standard one after another until all seven fell.',
              'At last, command passed to the eighth designated leader, al-Muthanna ibn Haritha (RA), amidst mounting peril.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৫৭–৪৫৮; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 457–458; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'সেতু কেটে দেওয়ার বিপর্যয় ও মুসান্না (রা.)-এর বীরত্বপূর্ণ উদ্ধার',
        titleEn: 'Bridge Cut Crisis & Al-Muthanna’s Heroic Rearguard',
        events: [
          {
            titleBn: 'আবদুল্লাহ ইবনে মারসাদের ভুলে সেতু বিচ্ছিন্ন হওয়া',
            titleEn: 'Cutting of the Pontoon Bridge',
            subtitleBn: '“সেতু কেটে দিয়েছি, মরণ ছাড়া গতি নেই”—অপরিণামদর্শী আবেগে চরম ট্র্যাজেডি',
            subtitleEn: 'A Reckless Act Severs Retreat, Trapping Thousands Against the River',
            pointsBn: [
              'সেনাপতিদের ধারাবাহিক শাহাদাতে আতঙ্কিত হয়ে যখন মুসলিম সৈন্যরা সেতুর দিকে পিছু হটতে থাকে, তখন আবদুল্লাহ ইবনে মারসাদ সাকাফী নামের এক আবেগী যোদ্ধা চিৎকার করে ওঠে: “হে মানুষ! তোমাদের নেতারা যেখানে শহীদ হয়েছেন সেখানে ফিরে গিয়ে মরো—আমি সেতু কেটে দিলাম!”',
              'এই বলে সে আসলেই সেতুর নৌকাগুলোর বাঁধন ও দড়ি কেটে দেয়; মুহূর্তে নৌকাগুলো ফোরাতের তীব্র স্রোতে ভেসে বিচ্ছিন্ন হয়ে যায়।',
              'পিছনে প্রমত্ত ফোরাত আর সামনে বাহমানের বর্মাবৃত হস্তীবাহিনী—এই দুয়ের মাঝে আটকা পড়ে বহু মুসলিম সৈন্য নদীতে ডুবে এবং তলোয়ারের আঘাতে শাহাদাত বরণ করেন; সব মিলিয়ে সেদিন প্রায় ৪ হাজার বীর মুসলিম শহীদ হন।',
            ],
            pointsEn: [
              'Seeing men fall back toward the crossing, a zealous soldier named Abdullah ibn Marthad slashed the pontoon bridge ropes crying: "Die where your leaders died!"',
              'Severed from their moorings, the boats drifted apart in the swift current, destroying the sole escape route.',
              'Pinned between raging waters and Bahman’s elephants, ~4,000 Muslims either drowned in the Euphrates or fell fighting on the bank.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৫৮–৪৫৯; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 458–459; Futuh al-Buldan',
          },
          {
            titleBn: 'মুসান্না ইবনে হারিসা (রা.)-এর সেতু মেরামত ও শেষ সৈন্যের সুরক্ষা',
            titleEn: 'Al-Muthanna Repairs the Bridge & Guards the Retreat',
            subtitleBn: 'আবদুল্লাহর হাত থামিয়ে সেতু জুড়ে দেওয়া ও বুক চিতিয়ে ৩ হাজার সৈন্যের প্রাণরক্ষা',
            subtitleEn: 'Standing Like a Rock at the Bridgehead Until All Survivors Cross Safely',
            pointsBn: [
              'বিপর্যয় দেখে মুসান্না (রা.) ছুটে গিয়ে ইবনে মারসাদকে বর্শার বাঁটে আঘাত করে থামান এবং চিৎকার করে বলেন: “নিজেদের হাতে নিজেদের ধ্বংস কোরো না! শান্ত হয়ে সেতুটি বাঁধো—আমরা তোমাদের রক্ষা করছি!”',
              'তাঁর নির্দেশে কারিগররা দ্রুত নৌকা টেনে সেতুটি আবার জুড়ে দেয়; আর ততক্ষণ পর্যন্ত মুসান্না (রা.) অল্প কয়েকজন সাহসী অশ্বারোহীকে নিয়ে সেতুর মুখে মানবঢাল হয়ে বিশাল পারস্য বাহিনীর সামনে পাহাড়ের মতো দাঁড়িয়ে থাকেন।',
              'শরীরে গভীর ও মারাত্মক আঘাত সহ্য করেও তিনি এক ইঞ্চি সরেননি যতক্ষণ না জীবিত প্রায় ৩ হাজার মুসলিম সৈন্য নিরাপদে পশ্চিম তীরে পার হন; তিনি নিজেই সবার শেষে সেতু পার হয়ে তা ভেঙে দেন—পরবর্তীতে বাহমান পারস্যের অভ্যন্তরীণ বিদ্রোহের কারণে নদী পার হয়ে ধাওয়া করেনি।',
            ],
            pointsEn: [
              'Striking Abdullah with the butt of his spear to halt the madness, al-Muthanna shouted: "Do not destroy yourselves—rebind the bridge steadily while we shield you!"',
              'While troops lashed the boats back together, al-Muthanna and a small band of heroes held the bridgehead like stone against the entire Persian host.',
              'Enduring severe wounds, al-Muthanna stood until all ~3,000 survivors crossed safely, stepping across last before dismantling the bridge.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৫৯; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 459; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'খলিফা উমর (রা.)-এর প্রজ্ঞাময় সান্ত্বনা ও সামরিক শিক্ষা',
        titleEn: 'Caliph Umar’s Wise Compassion & Tactical Lesson',
        events: [
          {
            titleBn: '“হে আল্লাহ, প্রত্যেক মুসলিম আমার নিরাপত্তায়”—উমর (রা.)-এর সান্ত্বনা',
            titleEn: 'Umar’s Compassionate Reception of Returning Soldiers',
            subtitleBn: 'পরাজয়ের গ্লানিতে কাতর যোদ্ধাদের প্রতি খলিফার মমতাময় আলিঙ্গন ও নেতৃত্বের মহত্ত্ব',
            subtitleEn: 'Welcoming Broken Survivors With Tenderness Instead of Blame',
            pointsBn: [
              'সেতুর যুদ্ধে বিপর্যয়ের পর অনেক মুজাহিদ লজ্জা ও অনুশোচনায় মদিনায় ফিরে এসে মানুষের সামনে মুখ দেখাতে সংকোচ বোধ করছিলেন এবং ঘরে লুকিয়ে ছিলেন।',
              'কঠোর প্রকৃতির বলে পরিচিত হলেও খলিফা হযরত উমর (রা.) সেদিন ব্যথিত সৈন্যদের ওপর বিন্দুমাত্র রাগ না করে পরম স্নেহ ও পিতৃসুলভ মমতায় তাঁদের বুকে জড়িয়ে সান্ত্বনা দেন।',
              'তিনি ঘোষণা করেন: “হে আল্লাহ, প্রত্যেক মুসলিম আমার নিরাপত্তায়! তোমরা পালিয়ে আসোনি—বরং তোমরা তোমাদের মূল আশ্রয়স্থল ও কেন্দ্রীয় সেনাদলের (অর্থাৎ আমার) কাছে ফিরে এসেছ!”—এই মহৎ আচরণে ভেঙে যাওয়া বাহিনী নতুন উদ্যমে ঘুরে দাঁড়ায়।',
            ],
            pointsEn: [
              'Returning to Madinah bowed with grief and shame, many surviving fighters feared disgrace and stayed indoors.',
              'Far from reprimanding them, Caliph Umar (RA) embraced the heartbroken men with extraordinary gentleness and wisdom.',
              'He comforted them aloud: "O Allah, every Muslim is under my shield! You have not fled from battle—you merely fell back to me, your reserve!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬০; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 460; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'ভবিষ্যৎ যুদ্ধগুলোর জন্য নদী-কৌশল ও হস্তী-মোকাবিলার শিক্ষা',
            titleEn: 'Doctrinal Lesson on Rivers & War Elephants',
            subtitleBn: 'একটি তিক্ত পরাজয় থেকে নেওয়া স্থায়ী সমরনীতি যা বুওয়াইব ও কাদিসিয়ার বিজয় এনে দেয়',
            subtitleEn: 'Turning Bitterness Into Permanent Military Doctrine for Buwayb and Qadisiyyah',
            pointsBn: [
              'সেতুর যুদ্ধের রক্তক্ষয়ী অভিজ্ঞতা থেকে খলিফা উমর (রা.) মুসলিম সেনাবাহিনীর জন্য একটি স্থায়ী ও অলঙ্ঘনীয় সামরিক নির্দেশনা জারি করেন—কখনোই মুসলিমদের পেছনে নদী বা জলাশয় রেখে যুদ্ধ করা যাবে না, বরং পেছনে থাকবে খোলা মরুভূমি।',
              'দ্বিতীয়ত, পারস্যের বর্মাবৃত রণহস্তীগুলোর ভয়ে ঘোড়া কেন আতঙ্কিত হয় এবং কীভাবে পায়ে হেঁটে কিংবা হাতির চোখ-শুঁড়ে আঘাত করে সেগুলোকে ঘায়েল করতে হয়—তার প্রথম বাস্তব পাঠ এখান থেকেই অর্জিত হয়।',
              'এই দুটি অমূল্য শিক্ষাই মাত্র এক মাস পর বুওয়াইবের প্রতিশোধমূলক বিজয় এবং পরবর্তী বছর কাদিসিয়ার মহাবিজয়ের চাবিকাঠি হিসেবে কাজ করেছিল।',
            ],
            pointsEn: [
              'From this bitter ordeal, Caliph Umar (RA) instituted a strict military rule: never deploy with a river blocking the Muslim rear—always keep open desert behind.',
              'Just as crucially, Muslim veterans learned firsthand how war elephants frightened cavalry and how foot soldiers could neutralize them by targeting trunks and eyes.',
              'Those hard-earned lessons directly forged decisive triumphs weeks later at Buwayb and on the plains of al-Qadisiyyah.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬০–৪৬১; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 460–461; Al-Kamil fit-Tarikh',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 16. BATTLE OF BUWAYB (রমজান ১৩ হিজরি / নভেম্বর ৬৩৪ খ্রি.)
  // =========================================================================
  buwayb: buildWarBundle({
    warId: 'buwayb',
    datePlaceBn: 'রমজান ১৩ হিজরি (নভেম্বর ৬৩৪ খ্রি.) · বুওয়াইব, ফোরাতের পশ্চিম তীর (ইরাক)',
    datePlaceEn: 'Ramadan 13 AH (Nov 634 CE) · Buwayb, West Bank of the Euphrates (Iraq)',
    battleShortBn: 'বুওয়াইবের যুদ্ধ',
    battleShortEn: 'Battle of Buwayb',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'সেতুর যুদ্ধের প্রতিশোধে পুনর্গঠন ও আরব গোত্রগুলোর যোগদান',
        titleEn: 'Regrouping After the Bridge & Tribal Reinforcements',
        events: [
          {
            titleBn: 'খলিফা উমর (রা.)-এর ডাকে আরব উপদ্বীপের সাড়া',
            titleEn: 'Arabian Peninsula Answers Caliph Umar’s Call',
            subtitleBn: 'ঈমানি জাগরণে আরব-মুসলিম ও খ্রিস্টান আরব গোত্রগুলোর একত্রে ইরাক অভিমুখে যাত্রা',
            subtitleEn: 'Madinah Rallies Tribal Contingents Including Christian Arab Cavalry to Foil Persia',
            pointsBn: [
              'সেতুর যুদ্ধের ক্ষত মুছতে ও মুসান্না (রা.)-কে বাঁচাতে খলিফা উমর (রা.) হজ ও সমগ্র আরব উপদ্বীপে জরুরি বার্তাবাহক পাঠিয়ে সৈন্য সংগ্রহের আহ্বান জানান।',
              'অচিরেই বাজিলা গোত্রের নেতা জারীর ইবনে আবদুল্লাহ (রা.)-এর নেতৃত্বে শক্তিশালী বাহিনী মদিনা থেকে ইরাক রওনা হয়, এবং পথিমধ্যে নামির, তাগলিব ও আল-আযদ গোত্রগুলোও এসে যোগ দেয়।',
              'উল্লেখযোগ্যভাবে, আনাস ইবনে হিলালের নেতৃত্বে খ্রিস্টান আরব তাগলিব ও নামির গোত্রের অশ্বারোহীরাও স্বেচ্ছায় এসে মুসান্না (রা.)-কে বলে: “আমরা আমাদের আরব ভাইদের পাশে দাঁড়িয়ে বিদেশি পারস্যদের বিরুদ্ধে লড়ব!”',
            ],
            pointsEn: [
              'Determined to erase the setback of the Bridge, Caliph Umar (RA) sent urgent calls across the Arabian Peninsula for fresh defenders.',
              'Jarir ibn Abdullah al-Bajali (RA) soon marched east with strong tribal forces from Bajila, al-Azd, and Khath’am.',
              'Remarkably, even Christian Arab warriors from Taghlib and Namir joined al-Muthanna (RA) to defend their homeland alongside Muslim kinsmen.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৩; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 463; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'পারস্য সেনাপতি মেহরানের অগ্রযাত্রা ও নদী-কৌশলের পরিবর্তন',
            titleEn: 'Mihran’s Advance & Reversing the River Trap',
            subtitleBn: '“তোমরাই পার হয়ে এসো!”—মুসান্না (রা.)-এর বুদ্ধিদীপ্ত উত্তর ও পারস্যদের নদীর কিনারায় আনা',
            subtitleEn: 'Applying the Lesson of the Bridge to Force the Persians Over First',
            pointsBn: [
              'সেতুর জয়ে আত্মবিশ্বাসী হয়ে পারস্যের দরবার প্রবীণ সেনাপতি মেহরান ইবনে বাহরাম হামাদানির নেতৃত্বে বিশাল বাহিনী পাঠায় যেন তারা মুসান্নার অবশিষ্ট দলকে নিশ্চিহ্ন করে দেয়।',
              'ফোরাত নদীর পূর্ব তীরে এসে মেহরান দম্ভভরে দূত পাঠায়: “হয় তোমরা নদী পার হয়ে এসো, নতুবা আমরা পার হয়ে আসি!”',
              'গত মাসের তিক্ত শিক্ষা কাজে লাগিয়ে বিচক্ষণ মুসান্না (রা.) সেতুর ভুলের সম্পূর্ণ বিপরীত সিদ্ধান্ত দেন—তিনি সাফ জানিয়ে দেন: “আমরাই আসব না, বরং তোমরাই পার হয়ে এসো!” ফলে মেহরান বাধ্য হয়ে বিশাল বাহিনী নিয়ে পশ্চিম তীরে পার হয়, যেখানে নদীর পানি ছিল পারস্যদের পেছনে।',
            ],
            pointsEn: [
              'Emboldened by the Bridge, Persia sent general Mihran ibn Bahram Hamadani with a large army to finish off the remaining defenders.',
              'Reaching the eastern shore, Mihran arrogantly asked who should cross the river.',
              'Applying the hard lesson of the previous month, al-Muthanna (RA) answered squarely: "You cross over to us!"—trapping the Persians on the western bank with the river behind them.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৫; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 465; Futuh al-Buldan',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'রমজানের ইফতার ও মুসান্না (রা.)-এর তিন তাকবীরের শৃঙ্খলা',
        titleEn: 'Breaking the Fast & Al-Muthanna’s Three-Takbir Discipline',
        events: [
          {
            titleBn: 'রমজান মাসে যুদ্ধের শক্তিবৃদ্ধির জন্য রোজা ভাঙার অনুমতি',
            titleEn: 'Dispensation to Break the Ramadan Fast for Strength',
            subtitleBn: 'শরীয়তের প্রজ্ঞা, রণাঙ্গনে আহার ও সেনাপতির প্রেরণাদায়ী ঘোড়দৌড়',
            subtitleEn: 'Invoking Prophetic Ease in Ramadan So Warriors Might Strike at Full Strength',
            pointsBn: [
              'বুওয়াইবের যুদ্ধ অনুষ্ঠিত হয় পবিত্র রমজান মাসে; মরুভূমির প্রচণ্ড তৃষ্ণা ও ক্ষুধায় রোজাদার সৈন্যরা যাতে দুর্বল না হয়ে পড়ে, সেজন্য মুসান্না (রা.) ইসলামী শরীয়তের সফর-কালীন ও যুদ্ধকালীন রুখসত (ছাড়) স্মরণ করিয়ে দেন।',
              'তিনি ঘোষণা করেন যে এখন শক্তি সঞ্চয়ের জন্য রোজা ভেঙে আহার করা অধিক ফযীলতের—তিনি নিজে সবার আগে পানি ও খাবার মুখে দিয়ে সৈন্যদের ইফতার করান এবং পরে কাযা আদায় করার নির্দেশ দেন।',
              'শরীর ও মন সতেজ হলে মুসান্না (রা.) তাঁর যুদ্ধাশ্ব ‘শামুস’-এ চড়ে প্রতিটি গোত্রের পতাকার সামনে গিয়ে দাঁড়িয়ে বীরত্ব, তাকওয়া ও শাহাদাতের মর্যাদা নিয়ে জ্বালাময়ী বক্তৃতা দেন।',
            ],
            pointsEn: [
              'As battle loomed in the heat of Ramadan, al-Muthanna (RA) reminded his troops of the Islamic legal dispensation easing the fast during travel and combat.',
              'Setting the example himself, he broke the fast and urged every soldier to eat and drink so they could confront the heavily armed enemy at peak strength.',
              'Mounted on his warhorse Shamus, he then rode past every tribal banner delivering stirring words of steadfastness and reliance on Allah.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৬; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 466; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'তিন তাকবীরের সংকেত ও বনু ইজলের দ্রুত আক্রমণ',
            titleEn: 'The Three-Takbir Signal & Premature Charge',
            subtitleBn: '“ওদের চিৎকার নিছক দুর্বলতা”—অটল নীরবতায় শৃঙ্খলা বজায় রাখার নির্দেশ',
            subtitleEn: 'Holding Silence Against Persian Battle Cries Until the Third Takbir',
            pointsBn: [
              'সম্মুখসমরের আগে মুসান্না (রা.) সুস্পষ্ট নির্দেশ দিয়ে বলেন: “আমি পরপর তিনবার তাকবীর দেব—প্রথম তাকবীরে অস্ত্র ধরবে ও প্রস্তুত হবে, দ্বিতীয় তাকবীরে ঘোড়ায় চড়ে অবস্থান নেবে, আর তৃতীয় তাকবীরে একযোগে ঝাঁপিয়ে পড়বে!”',
              'কিন্তু তিনি প্রথম তাকবীর দেওয়ার সাথেই বিশাল পারস্য বাহিনী তিনটি স্তম্ভে বিভক্ত হয়ে বজ্রগর্জনে চিৎকার করতে করতে এগিয়ে আসতে থাকে এবং বনু ইজল গোত্রের কিছু বীর উত্তেজনায় আগেই ঝাঁপিয়ে পড়ে।',
              'তখন মুসান্না (রা.) শান্ত কিন্তু দৃঢ় কণ্ঠে বাহিনীকে স্থির রেখে বলেন: “তোমাদের শত্রুদের এই গগণবিদারী চিৎকার কেবল ভয়ের আওয়াজ ও অন্তরের দুর্বলতা—তোমরা সম্পূর্ণ নীরব ও অটল থাকো, জয় কেবল ধৈর্যশীলদেরই!”',
            ],
            pointsEn: [
              'Al-Muthanna instructed cleanly: "At my first Takbir make ready, at the second take formation, and at the third strike together."',
              'At the first Takbir, the Persians surged forward in three dense columns roaring battle cries, prompting Banu Ijl to surge prematurely.',
              'Keeping his army calm, al-Muthanna reassured them: "Their shouting is mere weakness; stay silent, keep ranks tight, and strike together!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৬–৪৬৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 466–467',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'তীব্র লড়াই, মাসউদ (রা.)-এর শাহাদাত ও মুসান্নার দাড়ি-কামড়ানো সংকল্প',
        titleEn: 'Fierce Struggle & Al-Muthanna’s Unyielding Resolve',
        events: [
          {
            titleBn: 'ভাই মাসউদ ইবনে হারিসা (রা.)-এর বীরত্বপূর্ণ শাহাদাত',
            titleEn: 'Heroic Martyrdom of Mas’ud ibn Haritha',
            subtitleBn: 'শেষ নিঃশ্বাসেও পতাকা উঁচু রাখার অসিয়ত ও ভাইয়ের শোক শক্তিতে রূপান্তর',
            subtitleEn: 'A Dying Brother’s Command to Keep the Banner Aloft Amid Heavy Combat',
            pointsBn: [
              'মধ্যদুপুরের লড়াই এতটাই রক্তক্ষয়ী ছিল যে এক পর্যায়ে বনু ইজল গোত্রের ব্যূহে সামান্য ফাঁক তৈরি হলে মুসান্না (রা.) হাসিমুখে দ্রুত ছুটে গিয়ে যোদ্ধাদের সাহস দিয়ে সে ব্যূহ জোড়া লাগান।',
              'অব্যাহত সংঘর্ষের এক পর্যায়ে মুসান্না (রা.)-এর সহোদর ভাই ও সাহসী কমান্ডার মাসউদ ইবনে হারিসা (রা.) বর্শার আঘাতে মারাত্মকভাবে জখম হয়ে ঘোড়া থেকে মাটিতে পড়ে যান।',
              'মৃত্যুযন্ত্রণার মাঝেও অসীম ধৈর্যের পরিচয় দিয়ে তিনি কাতর কণ্ঠে নিজ গোত্রকে শেষ অসিয়ত করেন: “হে বকর ইবনে ওয়ায়েলের সন্তানেরা! আমার মৃত্যু দেখে তোমরা একটুও ঘাবড়াবে না—পতাকা উঁচু রাখো এবং লড়াই চালিয়ে যাও!”',
            ],
            pointsEn: [
              'Combat grew so intense that when Banu Ijl’s line frayed slightly, al-Muthanna rode in smiling to mend the gap personally.',
              'Amid brutal hand-to-hand blows, al-Muthanna’s own brother and trusted deputy, Mas’ud ibn Haritha (RA), fell mortally wounded.',
              'With his dying breath, Mas’ud rallied his kinsmen: "O sons of Bakr ibn Wa’il, let not my fall shake you—raise the banner high and press forward!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৭–৪৬৮; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 467–468; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'কেন্দ্রের গভীর ভেদ ও সেনাপতি মেহরানের পতন',
            titleEn: 'Piercing the Center & Death of Mihran',
            subtitleBn: 'দাড়ি কামড়ে ক্রোধ সংবরণ করে পারস্য কেন্দ্রে বজ্র-হানা ও মেহরানের মৃত্যু',
            subtitleEn: 'Al-Muthanna and Jarir Pierce the Core as a Youth Slays Mihran',
            pointsBn: [
              'দুপুর গড়িয়ে গেলেও যুদ্ধ অমীমাংসিত দেখে মুসান্না (রা.) চরম দৃঢ়তায় নিজের দাঁত দিয়ে নিজের দাড়ি কামড়ে ধরে প্রতিজ্ঞা করেন এবং জারীর ইবনে আবদুল্লাহ (রা.)-কে বলেন: “আমি শত্রুদের মাঝখানে আঘাত করছি, তুমি আমার সাথী হও!”',
              'মুসলিম ও খ্রিস্টান-আরব মিত্ররা মিলিতভাবে পারস্য বাহিনীর একেবারে কেন্দ্রে (যেখানে মেহরান অবস্থিত ছিল) এক প্রচণ্ড, বজ্রসদৃশ ভেদ-আক্রমণ পরিচালনা করেন।',
              'প্রবল তলোয়ারের লড়াইয়ের মাঝে তাগলিব গোত্রের এক তরুণ বীর মেহরানের দেহরক্ষীদের সরিয়ে তলোয়ারের আঘাতে সেনাপতি মেহরানকে হত্যা করে এবং মেহরানের রাজকীয় ঘোড়ায় চড়ে গগণবিদারী ঘোষণা দেয়: “আমি তাগলিবের সন্তান, আমি মেহরানকে হত্যা করেছি!”',
            ],
            pointsEn: [
              'With afternoon combat deadlocked, al-Muthanna clenched his beard between his teeth in fierce resolve and called Jarir ibn Abdullah (RA) to strike straight at the Persian core.',
              'Driving like a wedge into the center, the combined Muslim and allied tribesmen cracked the royal guard protecting Mihran.',
              'A nimble young Taghlibi warrior struck down commander Mihran, leapt onto his richly caparisoned horse, and shouted news of his death across the plain.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৮; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 468; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'সেতু দখল ও পারস্য বাহিনীর সম্পূর্ণ বিপর্যয়',
        titleEn: 'Seizing the Bridge & Total Sassanid Rout',
        events: [
          {
            titleBn: 'পলায়নের পথ রুদ্ধ করতে মুসান্নার সেতু অবরোধ',
            titleEn: 'Al-Muthanna Cuts Off the Bridge Escape',
            subtitleBn: '“সেতুর কৌশল” এবার পারস্যদের ওপর — পালাবার পথ বন্ধ করে সম্পূর্ণ অবরোধ',
            subtitleEn: 'Turning the River Trap Completely Against the Retreating Sassanid Host',
            pointsBn: [
              'সেনাপতি মেহরান নিহত হওয়ার সংবাদ ছড়িয়ে পড়ার সাথেই বিশাল পারস্য বাহিনীর মনস্তত্ত্ব ও ব্যূহ তাসের ঘরের মতো ভেঙে পড়ে এবং হাজার হাজার সৈন্য প্রাণে বাঁচতে পেছনের ফোরাত সেতুর দিকে ছুটতে থাকে।',
              'কিন্তু মুসান্না ইবনে হারিসা (রা.) আগেই ঠিক করে রেখেছিলেন—তিনি তীরবেগে একদল অশ্বারোহী নিয়ে পলায়নপর পারস্য সৈন্যদের আগেই সেতুর মুখ দখল করে পথ সম্পূর্ণ রুদ্ধ করে দেন।',
              'গত মাসের সেতুর যুদ্ধের দৃশ্য ঠিক উল্টে যায়—এবার পেছনে প্রমত্ত ফোরাত নদী আর সামনে ক্রুদ্ধ মুসলিম বাহিনীর তলোয়ারের মাঝে পড়ে পারস্য বাহিনী চরম ধ্বংসের শিকার হয়।',
            ],
            pointsEn: [
              'As word of Mihran’s fall rippled through the lines, the vast Persian army shattered and stampeded backward toward the Euphrates bridge.',
              'Anticipating the collapse, al-Muthanna (RA) raced ahead with cavalry to seize and block the bridgehead before the retreating mass arrived.',
              'In a total reversal of the Bridge disaster, the Sassanid host found itself trapped between the deep Euphrates waters and advancing Muslim steel.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৬৯; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 469; Futuh al-Buldan',
          },
          {
            titleBn: 'ইয়াওমুল আ’শার—সেতুর যুদ্ধের পূর্ণ প্রতিশোধ',
            titleEn: 'Day of the Tens — Avenging the Bridge',
            subtitleBn: 'শত শত বীরের দশ-দশজন শত্রু মোকাবিলা ও সেতুর যুদ্ধের সমস্ত গ্লানি মোচন',
            subtitleEn: 'A Complete Victory That Erased the Sorrow of the Bridge Disaster',
            pointsBn: [
              'বুওয়াইবের রক্তক্ষয়ী সংঘর্ষে মুসলিমদের বহু বীর—যাঁদের সংখ্যা ছিল একশরও বেশি—একাই অন্তত দশজন করে পারস্য সৈন্যকে পরাস্ত বা হত্যা করেছিলেন বলে ইতিহাসে যুদ্ধটি “ইয়াওমুল আ’শার” (দশ-জনের দিন) নামে অমর হয়ে আছে।',
              'পরাজিত পারস্য বাহিনীর বিপুল সংখ্যক সৈন্য নিহত ও নদীতে ডুবে ধ্বংস হয় এবং প্রচুর যুদ্ধাস্ত্র, রসদ ও সাসানীয় কোষাগার মুসলিমদের হস্তগত হয়।',
              'যদিও মুসলিমরা সেদিন একশোর বেশি প্রিয় সাথি হারান (এবং মাসউদসহ বিশিষ্ট বীরদের নামাজে জানাযা মুসান্না (রা.) নিজে পড়ান), তবে এই মহাবিজয় সেতুর যুদ্ধের সমস্ত গ্লানি ধুয়ে মুছে দেয়।',
            ],
            pointsEn: [
              'Because more than a hundred Muslim champions were attested to have fought ten foes apiece, the battle earned the proud name "Yawm al-A’shar" (Day of the Tens).',
              'Sassanid losses were catastrophic in battle and the river, yielding vast arms, mounts, and supplies to the Caliphate.',
              'Conducting funeral prayers for Mas’ud and the fallen martyrs, al-Muthanna completely erased the sting of the Bridge.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৭০; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 470; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'ফোরাত অববাহিকা পুনরুদ্ধার ও মুসান্না (রা.)-এর অমূল্য ওসীয়ত',
        titleEn: 'Reclaiming the Euphrates & Al-Muthanna’s Final Testament',
        events: [
          {
            titleBn: 'বাগদাদ-বাজার ও ফোরাত-তীরবর্তী এলাকায় মুসলিম আধিপত্য',
            titleEn: 'Restored Control Across Western Iraq',
            subtitleBn: 'হীরা ও আনবার পুনর্দখল করে মাদায়েনের উপকণ্ঠে অশ্বারোহী অভিযান',
            subtitleEn: 'Liberating Western Euphrates Towns & Raiding to Ctesiphon’s Outskirts',
            pointsBn: [
              'বুওয়াইবের অবিশ্বাস্য বিজয়ের ফলে ইরাকের সমস্ত পশ্চিম তীরবর্তী এলাকা—আল-হীরা, আনবার ও ফোরাত অববাহিকার জনপদগুলোতে মুসলিমদের পূর্ণ ও অপ্রতিদ্বন্দ্বী কর্তৃত্ব প্রতিষ্ঠিত হয়।',
              'মুসান্না (রা.)-এর প্রেরিত দ্রুতগামী অশ্বারোহী দলগুলো ফোরাত ও দজলার মধ্যবর্তী সমভূমি (খানাফিস, বাগদাদের তৎকালীন বাজার ‘সুক বাগদাদ’ ও সাবাত) পর্যন্ত পৌঁছে পারস্য রসদ ভাণ্ডারগুলো নিয়ন্ত্রণে নেয়।',
              'ইসলামী ইতিহাসে এই বিজয় ইয়ারমুকের সমপর্যায়ের এক নির্ণায়ক সন্ধিক্ষণ হিসেবে গণ্য হয়—যা পারস্যের ওপর মানসিক আধিপত্য স্থায়ী করে দিয়েছিল।',
            ],
            pointsEn: [
              'Victory at Buwayb immediately restored firm Muslim control over Al-Hira, Anbar, and all western Euphrates townships.',
              'Muslim cavalry raids swept freely across the Sawad—reaching Khanafis and the markets near future Baghdad—deep into Sassanid territory.',
              'Early Muslim chronicles equated Buwayb’s psychological importance in Iraq with that of Yarmouk in Syria.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৭১; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 471; Futuh al-Buldan',
          },
          {
            titleBn: 'কাদিসিয়ার কৌশলগত ওসীয়ত রেখে মুসান্না (রা.)-এর ইন্তেকাল',
            titleEn: 'Al-Muthanna’s Strategic Testament Before Qadisiyyah',
            subtitleBn: 'রক্তক্ষয়ী ক্ষতের যন্ত্রণা নিয়েও জাতিকে দিয়ে যাওয়া অমর সমর-নির্দেশনা',
            subtitleEn: 'Dying of Old Wounds After Leaving Sa’d the Winning Formula for Qadisiyyah',
            pointsBn: [
              'বুওয়াইবের বিজয়ের পর পারস্য সম্রাট ইয়াযদগির্দের মহা-অভিযানের প্রস্তুতি চলাকালেই সেতুর যুদ্ধে পাওয়া সেই পুরোনো মারাত্মক ক্ষতটি আবার বিগড়ে যায় এবং মহাবীর মুসান্না ইবনে হারিসা (রা.) শাহাদাতসম ইন্তেকাল করেন।',
              'ইন্তেকালের আগে তিনি খলিফা উমর (রা.)-এর নিযুক্ত নতুন সেনাপতি সা’দ ইবনে আবি ওয়াক্কাস (রা.)-এর জন্য ঐতিহাসিক সমর-ওসীয়ত রেখে যান: “পারস্যদের সাথে যুদ্ধ করবে মরুভূমি ও তাদের আবাদি জমির সীমান্তে—কখনোই নদী-নালার ভেতর গভীর ভূখণ্ডে ঢুকে পড়বে না; কারণ এতে জিতলে আমরা পুরো পারস্য পাব, আর চাপ এলে মরুভূমিতে নিরাপদে সরে আসতে পারব।”',
              'তাঁর এই অমূল্য প্রজ্ঞাময় ওসীয়ত অক্ষরে অক্ষরে অনুসরণ করেই সা’দ (রা.) কাদিসিয়ার প্রান্তরে অবস্থান নেন এবং সাসানীয় সাম্রাজ্যের মেরুদণ্ড ভেঙে দেন।',
            ],
            pointsEn: [
              'Shortly before Qadisiyyah, old wounds sustained at the Battle of the Bridge reopened and claimed the life of fearless pioneer al-Muthanna (RA).',
              'Before passing, he dictated an unforgettable strategic testament for incoming commander Sa’d ibn Abi Waqqas (RA): fight the Persians only on the border between the desert and the riverlands, never deep in the canals.',
              'Following that golden blueprint to the letter enabled Sa’d (RA) to position his army safely and shatter the Sassanid Empire at Qadisiyyah.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৯৪; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 494; Al-Bidayah wan-Nihayah, Vol. 7',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 17. BATTLE OF AL-QADISIYYAH (শাবান ১৪/১৫ হিজরি / নভেম্বর ৬৩৬ খ্রি.)
  // =========================================================================
  qadisiyyah: buildWarBundle({
    warId: 'qadisiyyah',
    datePlaceBn: 'শাবান ১৫ হিজরি (১৬–১৯ নভেম্বর ৬৩৬ খ্রি.) · কাদিসিয়া প্রান্তর, দক্ষিণ ইরাক',
    datePlaceEn: 'Shaban 15 AH (16–19 Nov 636 CE) · Plains of al-Qadisiyyah, Southern Iraq',
    battleShortBn: 'কাদিসিয়ার মহাযুদ্ধ',
    battleShortEn: 'Battle of al-Qadisiyyah',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'খলিফা উমর (রা.)-এর সর্বাত্মক প্রস্তুতি ও সা’দ ইবনে আবি ওয়াক্কাস (রা.)-এর নিয়োগ',
        titleEn: 'Caliph Umar’s Grand Mobilization & Sa’d’s Command',
        events: [
          {
            titleBn: 'খলিফার নিজে যুদ্ধে যাওয়ার ইচ্ছা ও শূরার সিদ্ধান্তে সা’দ (রা.)-এর নির্বাচন',
            titleEn: 'Shura Selects Sa’d ibn Abi Waqqas (RA)',
            subtitleBn: 'ইসলামের অস্তিত্ব রক্ষার লড়াইয়ে শূরার পরামর্শ ও আশারায়ে মুবাশ্বারার বীরের নিয়োগ',
            subtitleEn: 'State Consultation Places the Lion of Early Islam Over the Grand Campaign',
            pointsBn: [
              'তরুণ ও উচ্চাভিলাষী সাসানীয় সম্রাট তৃতীয় ইয়াযদগির্দ সিংহাসনে বসেই সমগ্র পারস্যের সব সেনাপতি ও প্রাদেশিক বাহিনীকে একত্র করে ইরাক পুনরুদ্ধারের সর্বাত্মক ঘোষণা দেয়।',
              'সংকটের গুরুত্ব বুঝে খলিফা হযরত উমর (রা.) নিজেই রণাঙ্গনের নেতৃত্ব দিতে মদিনার বাইরে ‘সিরার’ নামক স্থানে সৈন্য নিয়ে শিবির স্থাপন করেন; কিন্তু আবদুর রহমান ইবনে আউফ, আলী ও উসমান (রা.)-সহ জ্যেষ্ঠ সাহাবিদের শূরা তাঁকে বোঝায় যে খলিফার রণাঙ্গনে যাওয়া ইসলামী রাষ্ট্রের জন্য বড় ঝুঁকি হবে।',
              'শূরার ঐকমত্যে “সিংহসদৃশ বীর” আবদুর রহমান ইবনে আউফ (রা.)-এর প্রস্তাবে খলিফা উমর (রা.) আশারায়ে মুবাশ্বারার অন্যতম মহান সাহাবি ও আল্লাহর পথে সর্বপ্রথম তীর নিক্ষেপকারী সা’দ ইবনে আবি ওয়াক্কাস (রা.)-কে ইরাকের সর্বাধিনায়ক নিযুক্ত করেন।',
            ],
            pointsEn: [
              'Ascending the throne, young Emperor Yazdegerd III mobilized Persia’s vast military resources to expel Muslim forces permanently from Mesopotamia.',
              'Grasping the existential stakes, Caliph Umar (RA) initially camped outside Madinah intending to command personally, until the senior Shura warned against exposing the Caliphate’s head.',
              'On Abd al-Rahman ibn Awf’s proposal, the council selected Sa’d ibn Abi Waqqas (RA)—one of the Ten Promised Paradise and the first Companion ever to loose an arrow in Allah’s cause.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৭৮–৪৮১; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 478–481; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'বদরী ও বাইয়াতে রিদওয়ানের সাহাবিদের সমাবেশ ও কাদিসিয়ায় শিবির',
            titleEn: 'Gathering of Badr Veterans & Camp at Qadisiyyah',
            subtitleBn: 'সাহাবায়ে কিরাম ও কবি খানসা (রা.)-সহ ৩০ হাজার মুজাহিদের আদর্শিক সমারোহ',
            subtitleEn: 'Companions of Badr and Hudaybiyah Anchor the Army on the Desert’s Edge',
            pointsBn: [
              'খলিফা উমর (রা.) সমগ্র আরব থেকে যোগ্য যোদ্ধা, ক্বারী ও কূটনীতিকদের পাঠান—সা’দ (রা.)-এর প্রায় ৩০ হাজার বাহিনীতে ছিলেন ৭০ জনের বেশি বদরী সাহাবি, ৩০০-এর বেশি বাইয়াতে রিদওয়ানের সাহাবি, ৭০০-র বেশি সাহাবির সন্তান এবং কবি খানসা (রা.)-সহ অসংখ্য নিবেদিতপ্রাণ নারী।',
              'মদিনা থেকে রওনার আগে উমর (রা.) সা’দ (রা.)-কে নসীহত করেন: “পাপের ভয় শত্রুর ভয়ের চেয়ে বেশি করবে; আমরা যদি গুনাহ করি তবে শত্রুরা সংখ্যার জোরে আমাদের ওপর বিজয়ী হয়ে যাবে!”',
              'মুসান্না (রা.)-এর ওসীয়ত অনুযায়ী সা’দ (রা.) কাদিসিয়ায় শিবির স্থাপন করেন—যার পেছনে ছিল উন্মুক্ত ও নিরাপদ আরব মরুভূমি আর সামনে আতিক খাল ও ইরাকের আবাদি প্রান্তর।',
            ],
            pointsEn: [
              'Sa’d’s ~30,000-man host gathered an extraordinary spiritual core: 70+ Badr veterans, 300+ Companions of Bay’at al-Ridwan, 700 sons of Companions, and courageous women like poetess al-Khansa (RA).',
              'Before departure, Umar (RA) warned Sa’d deeply: "Fear your own sins more than the enemy; if our sins equal theirs, their numbers will overpower us!"',
              'Honoring al-Muthanna’s counsel, Sa’d deployed at al-Qadisiyyah—backed by open desert trails to Madinah and facing the Atiq canal.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৯৬; আল-কামিল ফিত-তারীখ, খণ্ড ২',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 496; Al-Kamil fit-Tarikh, Vol. 2',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'রিবঈ ইবনে আমির (রা.)-এর ঐতিহাসিক দূতিয়ালি ও ইয়াযদগির্দের দরবার',
        titleEn: 'Historic Diplomacy — Rib’i ibn Amir Before Rustam',
        events: [
          {
            titleBn: 'ইয়াযদগির্দের দরবারে নু’মান ইবনে মুকাররিন (রা.)-এর দাওয়াত',
            titleEn: 'Muslim Envoys at Yazdegerd’s Imperial Court',
            subtitleBn: 'সম্রাটের উপহাসের ঝুড়ি-মাটি — ইসলামের বিজয়ের সুভলক্ষণ হিসেবে গ্রহণ',
            subtitleEn: 'Turning the Emperor’s Mocking Basket of Soil Into an Omen of Victory',
            pointsBn: [
              'খলিফা উমর (রা.)-এর নির্দেশে যুদ্ধের আগে শান্তিপূর্ণ দাওয়াত পৌঁছাতে সা’দ (রা.) নু’মান ইবনে মুকাররিন (রা.)-এর নেতৃত্বে ১৪ জন মর্যাদাবান ও বাগ্মী সাহাবিকে মাদায়েনে সম্রাট ইয়াযদগির্দের রাজদরবারে পাঠান।',
              'মুসলিমদের সাধারণ পোশাক দেখে এবং ইসলাম গ্রহণের দাওয়াত শুনে ক্রুদ্ধ ইয়াযদগির্দ আরবদের অতীত দারিদ্র্য ও গিরগিটি খাওয়া নিয়ে উপহাস করে বলে: “তোমাদের মতো তুচ্ছ জাতি কীভাবে পারস্য সাম্রাজ্য জয়ের স্বপ্ন দেখে?”—এরপর সে অপমানের চিহ্ন হিসেবে এক ঝুড়ি মাটি আনিয়ে সবচেয়ে মর্যাদাবান দূত আসিম ইবনে আমরের (বা আমরের) মাথায় চাপিয়ে দিয়ে বের করে দিতে বলে।',
              'কিন্তু দূতদল একটুও বিচলিত না হয়ে সেই মাটির ঝুড়ি সানন্দে সা’দ (রা.)-এর কাছে নিয়ে এসে ঘোষণা করেন: “সুসংবাদ গ্রহণ করুন আমীর! শত্রু সম্রাট নিজের হাতেই তার দেশের মাটি আমাদের হাতে তুলে দিয়েছে!”',
            ],
            pointsEn: [
              'Before hostilities, Sa’d (RA) sent 14 eloquent Companions led by Nu’man ibn Muqarrin (RA) to Yazdegerd’s grand palace in Ctesiphon.',
              'Enraged by their simple attire and invitation to Islam, the Emperor mocked ancient Arabian poverty and ordered a basket of Persian soil placed upon a delegate’s head in humiliation.',
              'Undeterred, the envoys carried the soil joyfully back to Sa’d announcing: "Rejoice! Their king has literally handed us the soil of his realm with his own hands!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫০০–৫০৫; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 500–505; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: '“মানুষকে মানুষের দাসত্ব থেকে এক আল্লাহর দাসত্বে মুক্ত করতে এসেছি”—রিবঈ (রা.)',
            titleEn: 'Rib’i ibn Amir’s Immortal Declaration to Rustam',
            subtitleBn: 'সোনার গালিচা বিদীর্ণ করা এক মরু-সাহাবির মুখে ইসলামের চিরন্তন বিশ্বজনীন ইশতেহার',
            subtitleEn: 'A Humble Envoy Pierces Royal Silk With Timeless Truth Before 120,000',
            pointsBn: [
              'মাদায়েন থেকে ১ লক্ষ ২০ হাজার সৈন্য ও ৩৩টি যুদ্ধহস্তী নিয়ে কাদিসিয়ার অপর পাড়ে শিবির গাড়ে সাসানীয় প্রধান সেনাপতি রুস্তম ফাররোখযাদ; চূড়ান্ত সংলাপের জন্য সে দূত পাঠাতে বললে সা’দ (রা.) একাই পাঠান সাধারণ পোশাক পরা সাহাবি রিবঈ ইবনে আমির (রা.)-কে।',
              'রুস্তম রেশম, স্বর্ণখচিত গালিচা, মুক্তার বালিশ ও রাজকীয় মুকুট পরে বসেছিল প্রভাব ফেলার জন্য; কিন্তু রিবঈ (রা.) নিজের বেঁটে ঘোড়া নিয়ে গালিচার ওপর দিয়েই এগিয়ে আসেন, বর্শার ফলা দিয়ে গালিচার বালিশ ছিদ্র করে ঘোড়া বাঁধেন এবং মোটা পোশাক আর সাধারণ তলোয়ার নিয়ে সোজা বসে পড়েন।',
              'রুস্তম প্রশ্ন করলে—তোমরা এখানে কেন এসেছ?—রিবঈ (রা.) বিশ্ব-ইতিহাসের অন্যতম অমর ঘোষণা দেন: “আল্লাহ আমাদের প্রেরণ করেছেন যেন আমরা তাঁর ইচ্ছানুযায়ী মানুষকে মানুষের দাসত্ব থেকে বের করে এক আল্লাহর দাসত্বে, দুনিয়ার সংকীর্ণতা থেকে দুনিয়া ও আখিরাতের প্রশস্ততায় এবং অন্যান্য মতবাদের জুলুম থেকে ইসলামের ন্যায়বিচারে নিয়ে আসি!”',
            ],
            pointsEn: [
              'Camped across the canal with ~120,000 men and 33 war elephants, Sassanid marshal Rustam asked for an envoy; Sa’d sent lone Companion Rib’i ibn Amir (RA).',
              'To awe him, Rustam adorned his pavilion with gold-threaded carpets and silk cushions—yet Rib’i rode straight onto the rugs, tethered his steed with his spearhead, and refused to bow.',
              'Asked why they had come, Rib’i spoke words that shook the Persian court: "Allah sent us to deliver whomever He wills from servitude to men into the worship of Allah alone, from the narrowness of this world to its vastness, and from the injustice of religions to the justice of Islam."',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫২০; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 520; Al-Bidayah wan-Nihayah, Vol. 7',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'প্রথম দিন (ইয়াওমে আরমাস) — রণহস্তীর তাণ্ডব ও আবু মিহজানের বীরত্ব',
        titleEn: 'Day 1 (Yawm al-Armas) — War Elephants & Heroic Resistance',
        events: [
          {
            titleBn: 'অসুস্থ সা’দ (রা.)-এর প্রাসাদ থেকে নেতৃত্ব ও সূরা আনফাল তিলাওয়াত',
            titleEn: 'Sa’d Directs Battle from Qudays & Surah al-Anfal Recited',
            subtitleBn: 'শরীরজুড়ে ক্ষত নিয়েও কমান্ডার-ইন-চিফের নিখুঁত নেতৃত্ব ও কুরআনের আবহে রণযাত্রা',
            subtitleEn: 'Commanding Via Written Dispatches From the Terrace Amid Quranic Recitation',
            pointsBn: [
              'যুদ্ধ শুরুর ঠিক আগেই প্রধান সেনাপতি সা’দ ইবনে আবি ওয়াক্কাস (রা.) সারা শরীরে বেদনাদায়ক ফোঁড়া ও তীব্র সায়াটিকায় আক্রান্ত হয়ে ঘোড়ায় চড়া তো দূরের কথা, বসতেও অক্ষম হয়ে পড়েন।',
              'কিন্তু শারীরিক অসুস্থতা সত্ত্বেও তিনি নেতৃত্ব ত্যাগ করেননি—কুদাইস দুর্গের ছাদে বালিশে ভর দিয়ে উপুড় হয়ে শুয়ে পুরো রণাঙ্গন পর্যবেক্ষণ করেন এবং লিখিত কাগজের টুকরোয় (চিঠিতে) মাঠের ডেপুটি খালিদ ইবনে উরফুতা (রা.)-কে প্রতিটি মুহূর্তের নির্দেশ দিতে থাকেন।',
              'যুদ্ধ আরম্ভ হওয়ার প্রাক্কালে ক্বারীগণ সেনাদলের সামনে সূরা আল-আনফাল (যুদ্ধ ও আল্লাহর সাহায্যের সূরা) সুললিত কণ্ঠে তিলাওয়াত করেন; এরপর সা’দ (রা.)-এর চার তাকবীরের তৃতীয় ও চতুর্থ তাকবীরে প্রথম দিন ‘ইয়াওমে আরমাস’-এর প্রচণ্ড লড়াই শুরু হয়।',
            ],
            pointsEn: [
              'Days before battle, Sa’d (RA) fell severely ill with painful boils and sciatica, unable to ride or even sit upright.',
              'Propped on cushions atop the terrace of Qudays overlooking the plain, he brilliantly commanded every wing through written dispatches relayed by deputy Khalid ibn Urfutah (RA).',
              'Quran reciters chanted Surah al-Anfal aloud before the ranks until Sa’d’s four Takbirs launched Day 1 (Yawm al-Armas).',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫২৯–৫৩২; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 529–532; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'হাতির আক্রমণে বাজিলা ও বনু আসাদের দৃঢ়তা এবং হাওদার রশি কর্তন',
            titleEn: 'Standing Against War Elephants & Severing Howdah Straps',
            subtitleBn: 'হাতির পায়ের নিচে পিষ্ট হয়েও ৫০০ শহীদের পাহাড়সম প্রতিরোধ ও সাহসীদের অবিশ্বাস্য অভিযান',
            subtitleEn: 'Banu Asad Sacrifices 500 Martyrs to Hold the Line Until Archers Strip the Elephants',
            pointsBn: [
              'রুস্তম তার বর্মাবৃত ৩৩টি যুদ্ধহস্তীর ভয়ংকর বাহিনী বাজিলা গোত্রের ওপর লেলিয়ে দিলে হাতির গন্ধ ও ঘণ্টার শব্দে মুসলিম অশ্বারোহীদের ঘোড়াগুলো বেসামাল হয়ে পড়ে।',
              'বাজিলা গোত্র বিপন্ন দেখে সা’দ (রা.) বনু আসাদ গোত্রকে সাহায্যে পাঠান—বনু আসাদ আসরের নামাজ থেকে গভীর রাত পর্যন্ত মরিয়া লড়াই করে ৫০০ শহীদ দান করেও ব্যূহ ধরে রাখে (যেখানে তুলাইহা (রা.) একাই বীরত্বের নতুন ইতিহাস গড়েন)।',
              'শেষে সা’দ (রা.)-এর নির্দেশে আসিম ইবনে আমর (রা.) ও তামিম গোত্রের সাহসী তীরন্দাজ ও অসিযোদ্ধারা হাতির পিঠে থাকা মাহুতদের তীরবিদ্ধ করেন এবং হাতির পেছনে ঘুরে এসে তলোয়ার দিয়ে পিঠের বড় বড় হাওদার দড়ি কেটে দেন—ফলে হাতিগুলোর প্রতিরক্ষার কাঠামো ভেঙে পড়ে এবং সন্ধ্যায় পারস্যরা হাতি ফিরিয়ে নেয়।',
            ],
            pointsEn: [
              'Rustam unleashed his 33 armored elephants against Bajila, panicking Arab mounts.',
              'Responding to Sa’d’s urgent dispatch, Banu Asad rushed in and held the line till nightfall, paying a heavy price of 500 martyrs.',
              'Next, Asim ibn Amr (RA) and Tamim’s archers picked off the elephant drivers while daring warriors crept behind the beasts to slash their howdah girth ropes, driving the crippled elephants back.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৩৪–৫৩৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 534–537',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'দ্বিতীয় দিন (ইয়াওমে আগওয়াস) — কা’কা (রা.)-এর আগমন ও উট-কৌশল',
        titleEn: 'Day 2 (Yawm al-Aghwas) — Al-Qa’qa Arrives & Camouflaged Camels',
        events: [
          {
            titleBn: 'সিরিয়া থেকে কা’কা ইবনে আমর (রা.)-এর নাটকীয় আগমন',
            titleEn: 'Dramatic Arrival of Al-Qa’qa ibn Amr from Syria',
            subtitleBn: '“একাই হাজার সৈন্যের সমান” বীরের দশ-দশ জনের ঢেউ ও বাহমানের পতন',
            subtitleEn: 'Psychological Cavalry Waves & Slaying the Victor of the Bridge',
            pointsBn: [
              'দ্বিতীয় দিন (ইয়াওমে আগওয়াস — সাহায্যের দিন) ভোরে খলিফা উমর (রা.)-এর নির্দেশে সিরিয়া রণাঙ্গন থেকে ৬ হাজার বাহিনীর অগ্রবর্তী দল হিসেবে মহাবীর কা’কা ইবনে আমর (রা.) ১ হাজার অশ্বারোহী নিয়ে কাদিসিয়ায় এসে পৌঁছেন।',
              'নিজেদের ১ হাজার সৈন্যকে ১০ জন করে ১০০টি ক্ষুদ্র দলে ভাগ করে কা’কা (রা.) নির্দেশ দেন: একটি দল গগণবিদারী তাকবীর তুলে ময়দানে প্রবেশ করবে, তারপর দূর থেকে আরেকটি দল—এভাবে সূর্য ওঠা থেকে দুপুর পর্যন্ত অবিরাম ঢেউ দেখে পারস্য বাহিনী ধরে নেয় মুসলিমদের অগণিত নতুন সৈন্য এসে পৌঁছেছে।',
              'ময়দানে নেমেই কা’কা (রা.) দ্বন্দ্বযুদ্ধ আহ্বান করেন; পারস্যের প্রখ্যাত সেনাপতি বাহমান জাযুয়াইহ (যিনি সেতুর যুদ্ধে বিজয়ী ছিলেন) ও সেনাপতি বীরুযান এগিয়ে এলে কা’কা (রা.) উভয়কেই হত্যা করে সেতুর যুদ্ধের প্রতিশোধ সম্পন্ন করেন।',
            ],
            pointsEn: [
              'At dawn on Day 2 (Yawm al-Aghwas, Day of Relief), famed hero al-Qa’qa ibn Amr (RA) arrived ahead of the Syrian vanguard with 1,000 horsemen.',
              'Splitting them into squadrons of ten that entered one after another shouting Takbir, he created the overwhelming illusion of endless arriving armies.',
              'In immediate single combat, al-Qa’qa slew both Bahman Jadhuyih (victor of the Bridge) and Persian commander Biruzan.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৩৯–৫৪১; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 539–541; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'ভীতিকর ছদ্মবেশী উট ও বন্দী কবি আবু মিহজান (রা.)-এর গোপন বীরত্ব',
            titleEn: 'Armored Camels & Abu Mihjan’s Secret Heroism',
            subtitleBn: 'শিকল ভেঙে লড়ে আবার নিজেই শিকল পরা কবি — ঈমান, অনুশোচনা ও বীরত্বের অনন্য উপাখ্যান',
            subtitleEn: 'Disguised Camels Panic Persian Horse as Chained Poet-Warrior Fights Anonymously',
            pointsBn: [
              'দ্বিতীয় দিনে পারস্যের ভাঙা হাওদাগুলো মেরামত হচ্ছিল বলে হাতি মাঠে ছিল না; এই সুযোগে কা’কা (রা.) মুসলিমদের উটগুলোকে ভয়ংকর কালো চাদর ও মুখোশ দিয়ে ঢেকে অদ্ভুত দানবাকৃতি রূপ দেন—এই ছদ্মবেশী উটগুলো দেখেই পারস্যের হাজার হাজার ঘোড়া আতঙ্কিত হয়ে ছত্রভঙ্গ হয়ে পড়ে।',
              'একই দিন দুর্গের নিচে শৃঙ্খলাভঙ্গের অপরাধে বন্দী ছিলেন খ্যাতনামা কবি ও বীর আবু মিহজান সাকাফী (রা.); যুদ্ধের শব্দ শুনে অস্থির হয়ে তিনি সা’দের স্ত্রী সালমা (রা.)-এর কাছে শপথ করে শুধু যুদ্ধের জন্য শিকল খুলে সা’দের সাদা ঘোড়া ‘বালকা’ নিয়ে ময়দানে ঝাঁপিয়ে পড়েন এবং মুখ ঢাকা অবস্থায় একাই পুরো পারস্য ব্যূহ তছনছ করে দেন।',
              'ছাদ থেকে অজ্ঞাত এই সাদা ঘোড়সওয়ারের অতিমানবীয় বীরত্ব দেখে সা’দ (রা.) বিস্ময়ে বলেন: “ঘোড়াটি তো আমার ‘বালকা’র মতো, আর আঘাতগুলো আবু মিহজানের মতো—অথচ সে তো শিকলবন্দি!” সন্ধ্যায় আবু মিহজান নিজেই এসে পায়ে শিকল পরলে সালমা (রা.) সব ঘটনা জানান এবং সা’দ (রা.) তাঁকে মুক্ত করে চিরতরে ক্ষমা করে দেন।',
            ],
            pointsEn: [
              'With Persian howdahs under repair, al-Qa’qa camouflaged camels in dark menacing drapes, stampeding Persian cavalry mounts in sheer terror.',
              'Meanwhile, imprisoned poet-warrior Abu Mihjan (RA) begged Sa’d’s wife Salma to release him briefly on a vow to return, rode Sa’d’s horse Balqa masked, and tore through Persian wings like a whirlwind.',
              'Watching from the roof, Sa’d marveled at the unknown rider’s strikes; learning that evening that Abu Mihjan had voluntarily placed himself back in chains, Sa’d wept and set him free permanently.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৪৩–৫৪৮; আল-ইসাবাহ — ইবনে হাজার',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 543–548; Al-Isabah — Ibn Hajar',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'তৃতীয় দিন ও লাইলাতুল হারীর — সাদা হাতির পতন ও রাতভর সংগ্রাম',
        titleEn: 'Day 3 & Night of Clamor (Laylat al-Harir)',
        events: [
          {
            titleBn: 'সাদা দলনেতা হাতির চোখ ও শুঁড়ে আঘাত করে হস্তীবাহিনী নিষ্ক্রিয় করা',
            titleEn: 'Blinding the Lead White Elephant',
            subtitleBn: 'ইসলামের পতাকাতলে আসা পারস্য বীরদের পরামর্শে হস্তী-আতঙ্কের চিরতরে অবসান',
            subtitleEn: 'Blinding the Two Lead Beasts Turns Persia’s Mightiest Weapon Against Itself',
            pointsBn: [
              'তৃতীয় দিন (ইয়াওমে ইমাস) সকালে রুস্তম নতুন করে মেরামত করা সমস্ত রণহস্তীকে পদাতিক রক্ষীসহ মাঠে নামায়; আবারও মুসলিম ব্যূহে প্রবল চাপ সৃষ্টি হলে সা’দ (রা.) সদ্য ইসলাম গ্রহণকারী কয়েকজন পারস্য-আরব স্থানীয় নেতার পরামর্শ চান।',
              'তাঁরা জানান: “হাতির গায়ে তলোয়ার কাজ করবে না—কিন্তু ওই বিশাল সাদা ও কালো দলনেতা হাতি দুটির চোখ ও শুঁড়ে আঘাত করতে পারলে পুরো হাতির পাল পালিয়ে যাবে।”',
              'দায়িত্ব নিলেন দুই সহোদর বীর কা’কা ও আসিম ইবনে আমর (রা.)—দুই দিক থেকে ঝাঁপিয়ে পড়ে তাঁরা দীর্ঘ বর্শা দিয়ে সাদা হাতিটির দুই চোখ বিদ্ধ করেন এবং তলোয়ারের প্রবল আঘাতে শুঁড় কেটে দেন; বিকট চিৎকার দিয়ে সাদা হাতিটি পেছনে ঘুরে নিজের পারস্য সৈন্যদের মাড়িয়ে আতিক খাল পেরিয়ে পালিয়ে যায়, আর তার পেছন পেছন সব হাতিও রণাঙ্গন ছাড়ে।',
            ],
            pointsEn: [
              'When Rustam redeployed the repaired war elephants on Day 3 (Yawm al-Imas), local Persian converts advised Sa’d (RA) to strike only the two giant lead elephants in their eyes and trunks.',
              'Brothers al-Qa’qa and Asim ibn Amr (RA) bravely closed in from opposite sides, thrusting twin spears into the giant white elephant’s eyes and slashing its trunk.',
              'Screaming in agony, the lead beast spun around and stampeded straight through Persian infantry across the river, leading every other elephant off the field forever.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৫২–৫৫৪; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 552–554; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: '“লাইলাতুল হারীর” (গর্জনের রাত) ও কবি খানসা (রা.)-এর চার শহীদের ত্যাগ',
            titleEn: 'Night of Clamor & Al-Khansa’s Four Martyrs',
            subtitleBn: 'বিশ্রামহীন সারারাতের রণগর্জন ও চার সন্তান হারিয়েও এক মায়ের শোকর-সেজদা',
            subtitleEn: 'Unbroken All-Night Combat & A Mother Praising Allah for Four Fallen Sons',
            pointsBn: [
              'তৃতীয় দিনের সূর্য ডুবে গেলেও যুদ্ধ থামেনি—মরণপণ দু’পক্ষ অন্ধকারের মধ্যেই সারারাত লড়াই চালিয়ে যায়; অন্ধকারে কোনো কথা না থাকায় শুধু লোহার তলোয়ারের ঝনঝনানি ও বীরদের চাপা গর্জন শোনা যাচ্ছিল বলে ইতিহাসে সেই রাতের নাম হয় “লাইলাতুল হারীর” (গর্জনের রাত)।',
              'সেই রাতে মদিনায় খবর পৌঁছানোর সুযোগ না থাকায় সা’দ (রা.)-ও দুশ্চিন্তায় নির্ঘুম রাত কাটান; ওদিকে কা’কা (রা.) নির্দেশ ছাড়াই সাহসের সাথে গভীর রাতে আক্রমণ চালিয়ে যাওয়ায় শত্রু আর সামলে ওঠার সময় পায়নি।',
              'এই মহাযুদ্ধে প্রবীণ সাহাবীয়া কবি খানসা (রা.) আগের রাতে তাঁর চার পুত্রকে সাহস ও শাহাদাতের উপদেশ দিয়ে ময়দানে পাঠিয়েছিলেন; চার ছেলেই যুদ্ধে শাহাদাত বরণ করলে সংবাদ শুনে একবিন্দুও হাহাকার না করে তিনি বলেন: “আলহামদুলিল্লাহ, যিনি তাঁদের শাহাদাতে আমাকে সম্মানিত করেছেন—আমি আশা করি জান্নাতে আল্লাহ আমাকে তাঁদের সাথেই একত্রিত করবেন!”',
            ],
            pointsEn: [
              'Dusk brought no halt; locked in hand-to-hand exhaustion under pitch-black sky, neither army spoke save the clang of steel and low groans—forever known as "Laylat al-Harir" (Night of Clamor).',
              'Initiating fresh nocturnal pushes, al-Qa’qa kept relentless pressure so Sassanid commanders never reorganized.',
              'Renowned poetess al-Khansa (RA), who had urged her four sons to stand steadfast, lost all four in battle and praised Allah for honoring her with their martyrdom.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৫৬; উসদুল গাবাহ — ইবনুল আসীর',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 556; Usd al-Ghabah — Ibn al-Athir',
          },
        ],
      },
      {
        phaseNo: 6,
        titleBn: 'চতুর্থ দিন — প্রবল ধূলিঝড়, রুস্তমের পতন ও সাসানীয় সাম্রাজ্যের ভাগ্যনির্ধারণ',
        titleEn: 'Day 4 — Desert Gale, Fall of Rustam & Empire Shattered',
        events: [
          {
            titleBn: 'আল্লাহর সাহায্য হিসেবে পশ্চিম দিকের প্রবল ধূলিঝড় ও রুস্তমের মৃত্যু',
            titleEn: 'Divine Sandstorm & Death of Rustam',
            subtitleBn: 'সাসানীয় সেনাপতির রাজকীয় শামিয়ানা উড়ে যাওয়া ও হিলাল (রা.)-এর ঐতিহাসিক ঘোষণা',
            subtitleEn: 'A Fierce Sandstorm Blinds Persia’s Ranks as Hilal ibn Ullafah Slays Rustam',
            pointsBn: [
              'সারারাত যুদ্ধ করে ক্লান্ত-পরিশ্রান্ত উভয় বাহিনী চতুর্থ দিন ভোর থেকে আবার লড়াইয়ে নামে; দুপুরের দিকে আল্লাহ তাআলার বিশেষ সাহায্য হিসেবে পশ্চিম (মুসলিমদের পেছন) দিক থেকে প্রচণ্ড ধূলিঝড় (দা’বুর) উঠে পারস্য বাহিনীর মুখ ও চোখের ওপর আছড়ে পড়ে।',
              'ঝড়ের বেগে সাসানীয় প্রধান সেনাপতি রুস্তমের রাজকীয় শামিয়ানা ও সিংহাসনের ছাউনি উপড়ে গিয়ে আতিক খালে পড়ে যায় এবং ধূলির আড়ালে কা’কা ও হিলাল ইবনে উল্লাফা (রা.)-এর দল কেন্দ্রে ঢুকে পড়ে।',
              'ছাউনির পাশে মালবাহী খচ্চরের আড়ালে আশ্রয় নেওয়া রুস্তম পালানোর চেষ্টা করলে একটি বস্তা তার পিঠে পড়ে এবং হিলাল ইবনে উল্লাফা (রা.) তলোয়ারের আঘাতে তাকে হত্যা করে রুস্তমের সিংহাসনে দাঁড়িয়ে ঘোষণা দেন: “কাবার রবের শপথ, আমি রুস্তমকে হত্যা করেছি—আমার কাছে চলে এসো!”',
            ],
            pointsEn: [
              'Exhausted from all-night fighting, both armies clashed into Day 4 noon when a sudden violent westerly sandstorm struck straight into Persian faces.',
              'The gale tore away Rustam’s royal canopy into the canal, blinding Persian defenders as al-Qa’qa and Hilal ibn Ullafah (RA) pierced the command post.',
              'Spotting Rustam trying to swim the canal after a falling baggage pack injured his spine, Hilal ibn Ullafah slew him, leapt atop the empty royal throne, and cried: "By the Lord of the Ka’bah, I have killed Rustam!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৬২–৫৬৪; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 562–564; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'দিরাফশে কাভিয়ানি দখল, উমর (রা.)-এর অপেক্ষা ও মাদায়েনের পথ উন্মোচন',
            titleEn: 'Capture of Royal Banner & Road to Ctesiphon',
            subtitleBn: 'খলিফার মদিনার পথে ছুটে চলা ও সাসানীয় রাজধানী বিজয়ের সোনালি প্রহর',
            subtitleEn: 'Umar Runs Beside the Courier’s Camel as Persia’s Imperial Capital Falls Open',
            pointsBn: [
              'রুস্তমের পতনের সাথেই পারস্যদের হাজার বছরের পবিত্র রাজপতাকা “দিরাফশে কাভিয়ানি” জিরার ইবনে খাত্তাব (রা.)-এর হাতে আসে (যার রত্নমূল্য ছিল লক্ষ লক্ষ দিরহাম); এই চার দিনের মহাযুদ্ধে প্রায় ৮,৫০০ মুসলিম বীর শাহাদাত বরণ করেন এবং পারস্যের অন্তত ৩০–৪০ হাজার সৈন্য নিহত হয়।',
              'ওদিকে মদিনায় প্রতিদিন ভোরবেলা খলিফা হযরত উমর (রা.) পায়ে হেঁটে নগরের বাইরে এসে কাদিসিয়ার দূতের অপেক্ষায় দাঁড়িয়ে থাকতেন; অবশেষে এক দ্রুতগামী উটসওয়ার ‘সা’দের জয়ের’ খবর নিয়ে এলে আনন্দে উমর (রা.) উটের পাশে পায়ে হেঁটে দৌড়াতে দৌড়াতে সংবাদ শুনছিলেন—অন্যান্য লোকেরা তাঁকে ‘আমীরুল মু’মিনীন’ বলে সম্বোধন করতেই লজ্জিত দূত জানতে পারেন তিনিই খলিফা!',
              'কাদিসিয়ার মহাবিজয় সাসানীয় সাম্রাজ্যের মেরুদণ্ড চিরতরে ভেঙে দেয়—এর কিছুদিনের মধ্যেই মুসলিম বাহিনী দজলা নদী পার হয়ে শ্বেতপ্রাসাদের রাজধানী মাদায়েন (তেসিফোন) বিনা বাধায় জয় করে নেয়।',
            ],
            pointsEn: [
              'Dirar ibn al-Khattab (RA) captured Persia’s ancient jeweled imperial standard (Derafsh Kaviani); ~8,500 Muslims attained martyrdom while tens of thousands of Persian troops fell.',
              'Meanwhile, Caliph Umar (RA) walked daily outside Madinah awaiting word; when a courier shouted victory from his camel, Umar ran alongside it questioning eagerly until the startled rider realized he was addressing the Caliph himself.',
              'Qadisiyyah broke Sassanid imperial dominance forever, opening the gates of Ctesiphon (al-Mada’in) and Iraq to the Caliphate.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৫৬৫–৫৭২; ফুতূহুল বুলদান',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 565–572; Futuh al-Buldan',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 18. CONQUEST OF DAMASCUS (রজব ১৪ হিজরি / সেপ্টেম্বর ৬৩৫ খ্রি.)
  // =========================================================================
  damascus_conquest: buildWarBundle({
    warId: 'damascus_conquest',
    datePlaceBn: 'রজব ১৪ হিজরি (সেপ্টেম্বর ৬৩৫ খ্রি.) · দামেশক, সিরিয়া',
    datePlaceEn: 'Rajab 14 AH (Sept 635 CE) · Damascus, Syria',
    battleShortBn: 'দামেশক বিজয়',
    battleShortEn: 'Conquest of Damascus',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'পৃথিবীর প্রাচীনতম সুরক্ষিত নগরী ও ছয় ফটকে অবরোধ',
        titleEn: 'Encircling the Ancient Walled Metropolis',
        events: [
          {
            titleBn: 'মারজুস সুফফার ও ফাহলের পর দামেশক অবরোধ',
            titleEn: 'March on Damascus After Ajnadayn and Fahl',
            subtitleBn: 'শামের হৃদপিণ্ডে সুউচ্চ পাথুরে দুর্গ ও কঠিন প্রতিরক্ষা ব্যূহ',
            subtitleEn: 'A Walled Imperial Bastion Surrounded by Water and Stone',
            pointsBn: [
              'আজনাদাইন ও ফাহলের প্রান্তরে বাইজেন্টাইন বাহিনীকে পরাস্ত করার পর মুসলিম সেনাবাহিনী সমগ্র শামের রাজনৈতিক, বাণিজ্যিক ও আধ্যাত্মিক প্রাণকেন্দ্র দামেশকের দিকে অগ্রসর হয়—যা ছিল পৃথিবীর প্রাচীনতম সুরক্ষিত মহানগরীগুলোর একটি।',
              'নগরীটি ঘিরে ছিল ৪০ ফুট উঁচু মজবুত পাথরের প্রাচীর, সুউচ্চ পাহারাদার বুরুজ এবং বারাদা নদীর পানি দিয়ে পূর্ণ প্রশস্ত পরিখা; ভেতরে সম্রাট হেরাক্লিয়াসের জামাতা গভর্নর টমাস প্রচুর রসদ ও ভারী অস্ত্রশস্ত্র মজুদ করে দীর্ঘ অবরোধের প্রস্তুতি নিয়েছিল।',
              'ভেতরের সৈন্য ও খ্রিস্টান প্রজারা বিশ্বাস করত মদিনার হালকা অশ্বারোহী বাহিনী কখনোই এমন দুর্ভেদ্য রোমান পাথুরে দুর্গ ভেদ করতে পারবে না, কিন্তু মুসলিম সেনাপতিরা ধৈর্য ও শৃঙ্খলার সাথে অবরোধের ছক কষেন।',
            ],
            pointsEn: [
              'Following decisive victories at Ajnadayn and Fahl, the Muslim army converged on Damascus—political and commercial heart of Byzantine Syria.',
              'Protected by 40-foot stone ramparts, towering turrets, and a wide moat fed by the Barada River, the metropolis was commanded by Emperor Heraclius’s son-in-law Thomas with ample provisions.',
              'Garrisoned troops trusted their massive stone walls to outlast desert horsemen, yet the Muslims settled in with patient, methodical siege discipline.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৩৮; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 438; Futuh al-Buldan — Al-Baladhuri',
          },
          {
            titleBn: 'দামেশকের প্রধান ফটকগুলোতে মুসলিম সেনাপতিদের বিন্যাস',
            titleEn: 'Deployment Across All Major City Gates',
            subtitleBn: 'প্রতিটি প্রবেশপথে শীর্ষ সাহাবিদের নিশ্ছিদ্র পাহারা ও উত্তর সড়কে অশ্বারোহী ব্যূহ',
            subtitleEn: 'Sealing Every Gate While Screening the Northern Relief Road',
            pointsBn: [
              'দামেশকের ছয়টি প্রধান ফটক ও রসদ পথ সম্পূর্ণ বন্ধ করে দিতে মুসলিম কমান্ডাররা সুনির্দিষ্টভাবে অবস্থান ভাগ করে নেন—যাতে ভেতর থেকে কেউ পালাতে বা বাইরে থেকে রসদ ঢুকতে না পারে।',
              'প্রধান সেনাপতি আবু উবাইদা ইবনুল জাররাহ (রা.) পশ্চিমের জাবিয়া ফটকে, খালিদ বিন ওয়ালিদ (রা.) পূর্ব ফটকে (বাবুশ শারকী), আমর ইবনুল আস (রা.) টমাস ফটকে, শুরাহবীল ইবনে হাসানা (রা.) ফারাদীস ফটকে এবং ইয়াযীদ ইবনে আবি সুফিয়ান (রা.) ছোট ফটকে শিবির স্থাপন করেন।',
              'একইসাথে উত্তরের হিমস সড়ক দিয়ে সম্রাট হেরাক্লিয়াসের সম্ভাব্য উদ্ধারকারী বাহিনী ঠেকাতে দিরার ও রাফে ইবনে উমাইরের নেতৃত্বে দ্রুতগামী অশ্বারোহী প্রহরা মোতায়েন রাখা হয়।',
            ],
            pointsEn: [
              'To seal Damascus completely, Muslim commanders assigned dedicated corps to every major city gate so neither supplies nor couriers could pass.',
              'Abu Ubaydah (RA) held the western Jabiyah Gate, Khalid (RA) the East Gate, Amr ibn al-As (RA) Thomas Gate, Shurahbil (RA) Faradis Gate, and Yazid (RA) the Little Gate.',
              'Meanwhile, swift cavalry outposts guarded the northern road toward Homs to intercept any imperial relief column sent by Heraclius.',
            ],
            sourceBn: 'ফুতূহুল বুলদান, পৃ. ১২১; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Futuh al-Buldan, p. 121; Al-Bidayah wan-Nihayah, Vol. 7',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'সাহায্যকারী রোমান বাহিনী প্রতিহত ও টমাসের ব্যর্থ পাল্টা আক্রমণ',
        titleEn: 'Blocking Relief Forces & Repelling Thomas’s Sorties',
        events: [
          {
            titleBn: 'সানিয়্যাতুল উকাবে হেরাক্লিয়াসের সাহায্যকারী দল পরাস্ত',
            titleEn: 'Byzantine Relief Column Defeated at Sanita al-Uqab',
            subtitleBn: 'দামেশকের শেষ আশার প্রদীপ নিভিয়ে দেওয়া দ্রুত অশ্বারোহী প্রতিরোধ',
            subtitleEn: 'Intercepting the Imperial Rescue Before It Reached the Walls',
            pointsBn: [
              'অবরোধ দীর্ঘায়িত হতে থাকায় দামেশকের ভেতর থেকে গোপন দূতেরা সম্রাট হেরাক্লিয়াসের কাছে জরুরি সাহায্য চেয়ে পাঠায়; জবাবে সম্রাট হিমস থেকে ১২ হাজার বাছাই করা বাইজেন্টাইন অশ্বারোহী প্রেরণ করে।',
              'সানিয়্যাতুল উকাব গিরিপথে মুসলিম গোয়েন্দা প্রহরী বাহিনী আগে থেকেই প্রস্তুত ছিল—তীব্র সংঘর্ষে রাফে ইবনে উমাইরের দল তাদের আটকে রাখে এবং খবর পেয়ে খালিদ (রা.) নিজে ছুটে গিয়ে রোমান সাহায্যকারী দলটিকে সম্পূর্ণ পরাস্ত করে হিমসের দিকে তাড়িয়ে দেন।',
              'উদ্ধারকারী বাহিনীর পরাজয়ের খবর প্রাচীরের ভেতরে পৌঁছামাত্রই অবরুদ্ধ দামেশকবাসীর বাইরের সাহায্যের শেষ ভরসা ভেঙে যায় এবং শহর জুড়ে চরম হতাশা নেমে আসে।',
            ],
            pointsEn: [
              'When urgent messages from besieged Damascus reached Homs, Emperor Heraclius dispatched 12,000 armored horsemen southward to break the siege.',
              'Alert Muslim patrols engaged the relief force at Sanita al-Uqab pass, and Khalid (RA) raced up with cavalry reserves to rout them back toward Homs.',
              'Word of the rescue force’s defeat extinguished hope inside the walls, plunging the Damascus garrison into deep despair.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭, পৃ. ২২; তারীখে তাবারী',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7, p. 22; Tarikh al-Tabari',
          },
          {
            titleBn: 'গভর্নর টমাসের দুই দফা আকস্মিক বেরিয়ে আসা ও পরাজয়',
            titleEn: 'Thomas’s Two Desperate Sorties Repulsed',
            subtitleBn: 'অবরোধ ভাঙতে রোমান সেনাপতির মরিয়া অভিযান ও মোবাইল গার্ডের পাল্টা আঘাত',
            subtitleEn: 'Desperate Breakouts Shattered by Khalid’s Mobile Reserve',
            pointsBn: [
              'সাহায্য আসার পথ বন্ধ দেখে সাহসী রোমান গভর্নর টমাস নিজেই অবরোধ ভাঙার জন্য দুই দফা ফটক খুলে মুসলিম শিবিরের ওপর ঝটিকা আক্রমণ চালানোর সিদ্ধান্ত নেয়।',
              'প্রথম দফায় টমাস ফটকের সামনে আমর ও শুরাহবীল (রা.)-এর বাহিনীর ওপর তীব্র তীরবৃষ্টি বর্ষণ করে; কিন্তু মুসলিম নারী-পুরুষের দৃঢ় প্রতিরোধের মাঝে একটি তীর এসে সরাসরি টমাসের চোখে বিদ্ধ হলে সে আহত হয়ে পিছু হটে।',
              'দ্বিতীয়বার রাতের আঁধারে একযোগে চার ফটক দিয়ে বেরিয়ে সে খালিদের পূর্ব ফটকেও প্রবল চাপ সৃষ্টি করে, কিন্তু খালিদ (রা.) তাঁর ৪০০-জনের বিশেষ মোবাইল গার্ড নিয়ে পাল্টা ঝাঁপিয়ে পড়লে রোমান বাহিনী ব্যাপক ক্ষয়ক্ষতি নিয়ে প্রাচীরের ভেতর পালাতে বাধ্য হয়।',
            ],
            pointsEn: [
              'Seeing no rescue coming, Roman commander Thomas organized two fierce sorties from the city gates to break the tightening Muslim encirclement.',
              'In the first clash at Thomas Gate, intense archery failed to dislodge the Muslims, and an arrow struck Thomas directly in the eye.',
              'In a second four-gate nocturnal breakout, Thomas pushed hard until Khalid’s elite Mobile Guard countercharged, driving the Romans back behind their walls with heavy losses.',
            ],
            sourceBn: 'তারীখে দিমাশক — ইবনে আসাকির; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh Dimashq — Ibn Asakir; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'উৎসবের রাত ও খালিদ (রা.)-এর দড়ির সিঁড়ি অভিযান',
        titleEn: 'Festival Night & Khalid’s Rope-Ladder Escalade',
        events: [
          {
            titleBn: 'নগরীর উৎসবের রাতে খালিদ (রা.)-এর গোপন প্রাচীর-আরোহণ',
            titleEn: 'Secret Wall Escalade During a City Feast',
            subtitleBn: 'দড়ির সিঁড়ি, চামড়ার মশক আর বাছাই করা বীরদের দুঃসাহসিক নৈশ অভিযান',
            subtitleEn: 'Swimming the Moat & Scaling Forty-Foot Ramparts at Night',
            pointsBn: [
              'ছয় মাসের দীর্ঘ অবরোধের পর খালিদ (রা.) পূর্ব ফটকের বিপরীতে একজন স্থানীয় তথ্যদাতার মাধ্যমে খবর পান যে সে রাতে নগরীতে এক ধর্মীয় ও পারিবারিক উৎসব উপলক্ষে প্রহরীরা পানাহারে মত্ত ও অসতর্ক রয়েছে।',
              'সুযোগ হাতছাড়া না করে খালিদ (রা.) তৎক্ষণাৎ দড়ির সিঁড়ি (কামন্দ) ও পানি পার হওয়ার জন্য ফোলানো চামড়ার মশক প্রস্তুত করেন এবং কা’কা ইবনে আমর ও মাজূর ইবনে আদী (রা.)-সহ বাছাই করা কমান্ডো বীরদের নিয়ে অগ্রসর হন।',
              'অন্ধকার নিস্তব্ধ রাতে তাঁরা বুকের তলায় মশক বেঁধে নিঃশব্দে গভীর পরিখা সাঁতরে পার হন এবং বুরুজের খাঁজে দড়ির আঁকশি আটকে ৪০ ফুট উঁচু পাথরের প্রাচীরের চূড়ায় উঠে যান।',
            ],
            pointsEn: [
              'After months of siege, an informant near the East Gate tipped Khalid (RA) that the city’s watchmen were feasting carelessly that night.',
              'Acting instantly, Khalid had rope ladders prepared alongside inflated waterskins and assembled an elite storming team led by al-Qa’qa and Mazur ibn Adi (RA).',
              'Swimming silently across the dark moat, they hooked grapples onto the battlements and scaled the 40-foot stone wall undetected.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৪০; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 440; Futuh al-Buldan — Al-Baladhuri',
          },
          {
            titleBn: '“আল্লাহু আকবর” ধ্বনিতে পূর্ব ফটক উন্মুক্ত',
            titleEn: 'Opening the East Gate to the Cry of Takbir',
            subtitleBn: 'রাতের নিস্তব্ধতা চিরে নগরীর ভেতর তাকবীর ধ্বনি ও ভারী লৌহফটক ভঙ্গ',
            subtitleEn: 'Cutting the Gate Chains to Pour Muslim Cavalry Inside',
            pointsBn: [
              'প্রাচীরের চূড়ায় পৌঁছেই খালিদ (রা.) কয়েকজন বীরকে ওপরের পাহারা নিশ্চিত করতে রেখে কা’কা ও মাজূর (রা.)-কে নিয়ে নিচে বাবুশ শারকী (পূর্ব ফটক)-এর প্রহরীকক্ষে নেমে আসেন।',
              'অসতর্ক প্রহরীদের মুহূর্তেই পরাস্ত করে তাঁরা তলোয়ারের আঘাতে ভারী লোহার শেকল ও তালা ভেঙে বিশাল কাঠের ফটক দুটি বাইরের দিকে উন্মুক্ত করে দেন।',
              'ফটকের বাইরে অপেক্ষমাণ খালিদ (রা.)-এর মূল সেনাদল গগনবিদারী “আল্লাহু আকবর” তাকবীর ধ্বনি তুলে পূর্ব দিক দিয়ে প্রবল বেগে দামেশক নগরীর ভেতর প্রবেশ করে।',
            ],
            pointsEn: [
              'Securing the parapet, Khalid (RA), al-Qa’qa, and Mazur descended inside the East Gate tower and swiftly overpowered the startled gate guards.',
              'With sword blows they shattered the heavy iron locks and chains, swinging the massive timber doors wide open.',
              'Waiting outside in battle order, Khalid’s East Gate division surged into Damascus amid thunderous cries of "Allahu Akbar."',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪৪০; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 440; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'পশ্চিম ফটকে শান্তিচুক্তি ও নগরীর মাঝখানে দুই বাহিনীর সাক্ষাৎ',
        titleEn: 'Peace Treaty at Jabiyah Gate & Meeting at City Center',
        events: [
          {
            titleBn: 'টমাসের তড়িঘড়ি আবু উবাইদা (রা.)-এর কাছে শান্তি-আত্মসমর্পণ',
            titleEn: 'Thomas Swiftly Surrenders Peacefully to Abu Ubaydah',
            subtitleBn: 'পূর্ব দিক থেকে তাকবীর শুনে পশ্চিম ফটকে শান্তিচুক্তির দৌড়',
            subtitleEn: 'Racing to Seek Abu Ubaydah’s Peaceful Covenant Before Dawn',
            pointsBn: [
              'পূর্ব দিক থেকে খালিদ (রা.)-এর বাহিনীর গগনবিদারী তাকবীর ও রণাভিযানের শব্দ শুনে গভর্নর টমাস ও নগরীর প্রধান বিশপ বুঝতে পারেন যে আর কোনো প্রতিরোধ সম্ভব নয়।',
              'তাঁরা তৎক্ষণাৎ ছুটে যান পশ্চিম প্রান্তের জাবিয়া ফটকে—কারণ তাঁরা জানতেন সেখানকার সেনাপতি আবু উবাইদা ইবনুল জাররাহ (রা.) কোমলহৃদয় ও শান্তিপ্রিয় এবং পূর্বেই তিনি সম্মানজনক সন্ধির প্রস্তাব দিয়েছিলেন।',
              'টমাসের আবেদনে সাড়া দিয়ে আবু উবাইদা (রা.) রক্তপাত এড়াতে সন্ধিপত্র মঞ্জুর করেন; ফলে পূর্ব প্রান্তের ঘটনা না জেনেই জাবিয়া ফটক খুলে মুসলিম বাহিনীকে শান্তিপূর্ণভাবে নগরীতে স্বাগত জানানো হয়।',
            ],
            pointsEn: [
              'Hearing Takbir echoing from the eastern quarter, Thomas and Damascus’s chief bishop realized resistance had collapsed.',
              'They raced to the western Jabiyah Gate, knowing Abu Ubaydah (RA) was gentle and had previously offered honorable peace terms.',
              'Unaware of Khalid’s breach in the east, Abu Ubaydah accepted their surrender to spare civilian bloodshed, and the western gates opened peacefully.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী, পৃ. ১২১; তারীখে তাবারী, খণ্ড ৩',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri, p. 121; Tarikh al-Tabari, Vol. 3',
          },
          {
            titleBn: 'মাকসালাত বা গির্জা চত্বরে ঐতিহাসিক মিলন ও আবু উবাইদার মানবিক সিদ্ধান্ত',
            titleEn: 'Historic Meeting at City Center & Mercy Prevails',
            subtitleBn: 'তলোয়ারের চেয়ে আমানতের জয় — শান্তিচুক্তিতেই অটল মুসলিম নেতৃত্ব',
            subtitleEn: 'Honoring the Covenant of Peace Across the Entire City',
            pointsBn: [
              'ভোরের আলোয় নগরীর কেন্দ্রস্থল ‘মাকসালাত’ বা সেন্ট জন ক্যাথিড্রাল চত্বরে এক অবিস্মরণীয় দৃশ্য রচিত হয়—একদিক থেকে তলোয়ার কোষমুক্ত করে খালিদ (রা.)-এর সশস্ত্র বাহিনী, আর বিপরীত দিক থেকে শান্তির পতাকা হাতে আবু উবাইদা (রা.)-এর বাহিনী পরস্পরের মুখোমুখি হয়।',
              'খালিদ (রা.) যুক্তি দেন নগরীর পূর্বাংশ বলপ্রয়োগে (অনওয়াতান) বিজিত হয়েছে, কিন্তু আবু উবাইদা (রা.) দৃঢ়ভাবে বলেন: “আমি আমার মুসলিম ভাইদের পক্ষ থেকে তাদের জান-মালের নিরাপত্তা (আমান) দিয়ে ফেলেছি—মুসলিমদের দেওয়া ওয়াদা কখনো ভঙ্গ হতে পারে না।”',
              'সংক্ষিপ্ত পরামর্শের পর খালিদ (রা.) সাদরে প্রধান সেনাপতির সিদ্ধান্ত মেনে নেন এবং সমগ্র দামেশকের ওপর শান্তিচুক্তিই কার্যকর করা হয়—ফলে একটি নাগরিকেরও ক্ষতি হয়নি।',
            ],
            pointsEn: [
              'At the central square (Maqsalat), Khalid’s storming column met Abu Ubaydah’s peaceful column coming from opposite ends of Damascus.',
              'While Khalid noted he had entered by force, Abu Ubaydah stood firm: "I have granted them a covenant of safety, and a Muslim’s pledge must never be broken."',
              'Following brief consultation, Khalid graciously deferred to the supreme commander’s treaty, sparing the entire city and sealing a landmark victory of mercy.',
            ],
            sourceBn: 'ফুতূহুল বুলদান; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭, পৃ. ২৩',
            sourceEn: 'Futuh al-Buldan; Al-Bidayah wan-Nihayah, Vol. 7, p. 23',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'দামেশকের নিরাপত্তা সনদ ও বিশ্ব-সভ্যতায় উজ্জ্বল অধ্যায়',
        titleEn: 'The Charter of Damascus & Historical Legacy',
        events: [
          {
            titleBn: 'ধর্মীয় স্বাধীনতা ও তিন দিনের নিরাপদ প্রস্থানের ওয়াদা রক্ষা',
            titleEn: 'Religious Freedom & Honoring the Three-Day Safe Passage',
            subtitleBn: 'গির্জা সংরক্ষণ ও শত্রু সৈন্যদেরও নির্বিঘ্নে বিদায়ের নৈতিক উৎকর্ষ',
            subtitleEn: 'Protecting Places of Worship and Honoring Safe Conduct',
            pointsBn: [
              'চুক্তিপত্রে স্পষ্ট লিখিত নিরাপত্তা দেওয়া হয় যে দামেশকবাসীর জীবন, পরিবার, বাসগৃহ ও ধর্মীয় উপাসনালয়সমূহ অক্ষত থাকবে এবং কোনো গির্জা ধ্বংস বা দখল করা হবে না।',
              'গভর্নর টমাস ও যেসব বাইজেন্টাইন সৈন্য মুসলিম শাসনের অধীনে থাকতে অনিচ্ছুক ছিল, চুক্তির শর্ত অনুযায়ী তাদের নিজেদের অস্থাবর সম্পদ নিয়ে উত্তরে যাওয়ার জন্য তিন দিনের পূর্ণ নিরাপদ প্রস্থানের সময় (আমান) মঞ্জুর করা হয়।',
              'মুসলিম বাহিনী অক্ষরে অক্ষরে সেই অঙ্গীকার পালন করে; ফলে শামের বিভিন্ন খ্রিস্টান জনপদ নিজেরাই মুসলিম শাসনের ন্যায়বিচারের প্রতি আস্থাশীল হয়ে ওঠে।',
            ],
            pointsEn: [
              'The written charter guaranteed every resident security of life, property, homes, and churches, with full religious liberty.',
              'Thomas and departing Byzantine troops were strictly granted three full days of safe passage northward with their movable belongings.',
              'Faithful adherence to this treaty won the trust of Syrian towns across the Levant.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী, পৃ. ১২১–১২২; তারীখে দিমাশক',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri, pp. 121–122; Tarikh Dimashq',
          },
          {
            titleBn: 'শামের রাজধানী হিসেবে ইসলামী সভ্যতার নতুন প্রাণকেন্দ্র',
            titleEn: 'Birth of a Great Center of Islamic Civilization',
            subtitleBn: 'এক প্রাচীন নগরীর ইসলামী নবজাগরণ ও উমাইয়া সভ্যতার সূচনা',
            subtitleEn: 'From Byzantine Provincial Capital to Heart of the Caliphate',
            pointsBn: [
              'দামেশক বিজয় ছিল বাইজেন্টাইন সাম্রাজ্যের প্রথম কোনো বৃহৎ প্রাচীরঘেরা রাজধানীর পতন, যা সমগ্র শাম (সিরিয়া, লেবানন, জর্ডান ও ফিলিস্তিন) বিজয়ের মেরুদণ্ড হিসেবে কাজ করে।',
              'নগরীতে হযরত আবু উবাইদা, মুয়ায ইবনে জাবাল ও আবু দারদা (রা.)-এর মতো ফকিহ সাহাবিদের তত্ত্বাবধানে মসজিদ, কুরআন ও হাদিস শিক্ষার বিশাল কেন্দ্র গড়ে ওঠে।',
              'মাত্র কয়েক দশকের মধ্যেই এই দামেশক উমাইয়া খিলাফতের রাজধানী হয়ে আটলান্টিক থেকে সিন্ধু নদ পর্যন্ত বিস্তৃত ইসলামী সভ্যতা, স্থাপত্য ও জ্ঞান-বিজ্ঞানের প্রাণকেন্দ্রে পরিণত হয়।',
            ],
            pointsEn: [
              'Capturing Damascus marked the fall of Byzantium’s first major Syrian metropolis, anchoring the liberation of the entire Levant.',
              'Companions like Mu’adh ibn Jabal and Abu al-Darda (RA) immediately nurtured vibrant circles of Quranic and legal scholarship there.',
              'Within decades, Damascus rose as capital of the Umayyad Caliphate, radiating learning and architecture from the Atlantic to the Indus.',
            ],
            sourceBn: 'আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Al-Bidayah wan-Nihayah, Vol. 7; Al-Kamil fit-Tarikh',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 19. BATTLE OF YARMOUK (রজব ১৫ হিজরি / ১৫–২০ আগস্ট ৬৩৬ খ্রি.)
  // =========================================================================
  yarmouk: buildWarBundle({
    warId: 'yarmouk',
    datePlaceBn: 'রজব ১৫ হিজরি (১৫–২০ আগস্ট ৬৩৬ খ্রি.) · ইয়ারমুক নদী উপত্যকা, সিরিয়া-জর্ডান সীমান্ত',
    datePlaceEn: 'Rajab 15 AH (15–20 Aug 636 CE) · Yarmouk River Valley, Syria-Jordan Border',
    battleShortBn: 'ইয়ারমুকের মহাযুদ্ধ',
    battleShortEn: 'Battle of Yarmouk',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'হেরাক্লিয়াসের মহা-অভিযান, জিজিয়া ফেরত ও ইয়ারমুকে একত্রীকরণ',
        titleEn: 'Heraclius’s Grand Armada, Returning Jizyah & Regrouping',
        events: [
          {
            titleBn: 'বাইজেন্টাইন সম্রাটের ৫ বাহিনীর মহা-সমাবেশ (প্রায় ২ লক্ষ সৈন্য)',
            titleEn: 'Byzantine Multi-Ethnic Coalition Marches South',
            subtitleBn: 'শাম রক্ষায় সম্রাট হেরাক্লিয়াসের সর্বশেষ ও বৃহত্তম সাম্রাজ্যিক সমারোহ',
            subtitleEn: 'Byzantium’s Largest Imperial Host Mobilized to Reclaim Syria',
            pointsBn: [
              'দামেশক, হিমস ও ফাহলের পতনে স্তম্ভিত বাইজেন্টাইন সম্রাট হেরাক্লিয়াস ঘোষণা করে যে ইসলামী বাহিনীকে আরব মরুভূমিতে ফিরিয়ে না দেওয়া পর্যন্ত সে শান্ত হবে না; কনস্টান্টিনোপল ও এন্টিওকে সর্বাত্মক যুদ্ধের দামামা বাজানো হয়।',
              'আর্মেনীয় অভিজ্ঞ সেনাপতি মাহান (ভাহান)-এর সর্বাধিনায়কত্বে গ্রিক, রোমান, স্লাভ, ফ্রাঙ্ক, আর্মেনীয়, জর্জীয় ও গাসসানী খ্রিস্টান আরবদের (জাবালাহ ইবনুল আইহামের নেতৃত্বে) নিয়ে পাঁচটি বিশাল সেনাবাহিনী দক্ষিণে পাঠানো হয়।',
              'ধ্রুপদী ইতিহাসবিদদের বর্ণনামতে এই বিশাল জোটের সংখ্যা ছিল ১.৫ থেকে ২.৪ লক্ষ (অস্ত্রশস্ত্র ও শিকলে সজ্জিত), আর এর বিপরীতে সমস্ত শামের মুসলিম বাহিনীর মোট শক্তি ছিল মাত্র ২৪ থেকে ৪০ হাজার।',
            ],
            pointsEn: [
              'Stung by the loss of Damascus and Homs, Emperor Heraclius launched an empire-wide mobilization to drive the Muslims back into Arabia.',
              'Under Armenian marshal Vahan (Mahan), five massive armies—comprising Greeks, Armenians, Slavs, Georgians, and Christian Ghassanids—marched south.',
              'Classical chronicles place Byzantine numbers between 150,000 and 240,000 against a combined Muslim force of 24,000–40,000.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৯৩; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 393; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'ইতিহাসের বিরল ন্যায়বিচার — হিমসবাসীদের জিজিয়া ফেরত দান',
            titleEn: 'Unprecedented Justice — Returning Jizyah to Homs Citizens',
            subtitleBn: 'সুরক্ষা দিতে না পারায় রাষ্ট্রীয় কোষাগার থেকে নাগরিকদের কর ফিরিয়ে দেওয়ার বিরল নজির',
            subtitleEn: 'Refunding Collected Taxes Because Protection Could Not Be Guaranteed',
            pointsBn: [
              'বিচ্ছিন্নভাবে চারটি মুসলিম বাহিনী ধ্বংস হওয়ার ঝুঁকি এড়াতে খালিদ বিন ওয়ালিদ (রা.) যুদ্ধ-পরিষদে প্রস্তাব দেন হিমস ও দামেশক সাময়িকভাবে খালি করে ইয়ারমুকের উন্মুক্ত প্রান্তরে সব বাহিনী একত্র করতে—যেখান থেকে মদিনার যোগাযোগও সচল থাকবে।',
              'হিমস ত্যাগের আগে প্রধান সেনাপতি আবু উবাইদা (রা.) হিমসের খ্রিস্টান ও ইহুদি নাগরিকদের ডেকে আদায়কৃত সমস্ত জিজিয়া (নিরাপত্তা কর) একটি দিরহামও না রেখে ফিরিয়ে দেন এবং বলেন: “আমাদের ওপর তোমাদের নিরাপত্তা ও প্রতিরোধের দায়িত্ব ছিল; এখন বৃহত্তর অভিযানে সরে যাওয়ায় তা পালন করা অসম্ভব—তাই এ অর্থ রাখার কোনো অধিকার আমাদের নেই।”',
              'ইসলামের এই অবিশ্বাস্য ন্যায়নীতি দেখে হিমসের খ্রিস্টান প্রজারা অশ্রুসিক্ত হয়ে বাইবেল তুলে শপথ করে ও দোয়া জানায়: “রোমানদের জুলুমের চেয়ে তোমাদের ন্যায়বিচার আমাদের কাছে হাজার গুণ প্রিয়; আল্লাহ যেন তোমাদের বিজয় দিয়ে আবার ফিরিয়ে আনেন!”',
            ],
            pointsEn: [
              'On Khalid’s strategic counsel, Abu Ubaydah (RA) evacuated Homs and Damascus temporarily to unite all Muslim corps on the open plain of Yarmouk.',
              'Before departing Homs, Abu Ubaydah assembled Christian and Jewish citizens and refunded every coin of collected Jizyah, declaring: "This tax was for your protection; since we cannot defend you right now, we have no right to keep it."',
              'Moved to tears, the citizens of Homs prayed fervently for the Muslims’ victory and swift return over oppressive Byzantine rule.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী, পৃ. ১৩৭; কিতাবুল খারাজ — ইমাম আবু ইউসুফ',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri, p. 137; Kitab al-Kharaj — Abu Yusuf',
          },
          {
            titleBn: 'আবু উবাইদা (রা.)-এর নিঃস্বার্থ ত্যাগ ও খালিদ (রা.)-এর ৩৬ কারাদিস বিন্যাস',
            titleEn: 'Abu Ubaydah Hands Field Command to Khalid’s 36 Regiments',
            subtitleBn: 'নিরহংকার নেতৃত্ব ও প্রাচীন সমরকৌশলে ৩৬ রেজিমেন্টের যুগান্তকারী উদ্ভাবন',
            subtitleEn: 'Selfless Delegation and the Groundbreaking 36-Regiment Battle Order',
            pointsBn: [
              'খলিফা হযরত উমর (রা.) আবু উবাইদা (রা.)-কে শামের প্রধান সেনাপতি নিযুক্ত করলেও মহাময়দানে এসে আবু উবাইদা (রা.) কোনো পদমর্যাদার অহংকার না রেখে সমরবিদ খালিদ বিন ওয়ালিদ (রা.)-এর হাতে পূর্ণ যুদ্ধ-পরিচালনার দায়িত্ব অর্পণ করেন।',
              'খালিদ (রা.) বুঝেছিলেন ২ লক্ষ শত্রুর সামনে পুরোনো কাতারবদ্ধ বিন্যাসে কাজ হবে না; তাই তিনি ইতিহাস-সৃষ্টিকারী এক সামরিক সংস্কার করেন—মুসলিম বাহিনীকে ৩৬টি কম্প্যাক্ট ও গতিশীল পদাতিক রেজিমেন্টে (কারাদিস) বিভক্ত করে ডান, বাম ও কেন্দ্রে সাজান।',
              'কেন্দ্রে আবু উবাইদা, ডানে আমর ইবনুল আস ও শুরাহবীল, বামে ইয়াযীদ ইবনে আবি সুফিয়ান (রা.) এবং সবার পেছনে খালিদ (রা.) নিজেই বাছাই করা মোবাইল গার্ড অশ্বারোহী রিজার্ভ নিয়ে থাকেন যাতে যেকোনো সংকটে মুহূর্তে ছুটে যেতে পারেন।',
            ],
            pointsEn: [
              'Though named supreme commander by Caliph Umar (RA), Abu Ubaydah selflessly handed tactical battlefield command to military genius Khalid ibn al-Walid (RA).',
              'Innovating for battle against a colossal foe, Khalid reorganized the army into 36 compact, mutually supporting infantry regiments (karadis) across center, right, and left.',
              'With Abu Ubaydah at center, Amr and Shurahbil on the right, and Yazid on the left, Khalid kept an elite Mobile Guard behind the line to plug breaches anywhere.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৩৯৫–৩৯৭; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 395–397; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'প্রথম ও দ্বিতীয় দিন — রোমানদের আক্রমণ ও মুসলিম নারীদের প্রতিরোধ',
        titleEn: 'Days 1 & 2 — Roman Assaults & Heroism of Muslim Women',
        events: [
          {
            titleBn: 'দ্বন্দ্বযুদ্ধ ও রোমান সেনাপতি জর্জ (জুরজাহ)-এর ইসলাম গ্রহণ ও শাহাদাত',
            titleEn: 'Conversion & Martyrdom of Byzantine General George (Jurjah)',
            subtitleBn: 'রণাঙ্গনের মাঝখানে সত্যের সন্ধান ও একদিনের ঈমানদার সেনাপতির শাহাদাত',
            subtitleEn: 'Seeking Truth Between Battle Lines & Dying a Muslim the Same Day',
            pointsBn: [
              'প্রথম দিনের প্রাথমিক দ্বন্দ্বযুদ্ধ ও তীরবর্ষণ শেষে রোমান বাহিনীর অন্যতম শীর্ষ সেনাপতি জর্জ (জুরজাহ ইবনে তুদুরা) দুই কাতারের মাঝখানে ঘোড়া ছুটিয়ে খালিদ (রা.)-কে একান্ত আলাপের আহ্বান জানান।',
              'তিনি প্রশ্ন করেন: “হে খালিদ, সত্য বলো—আল্লাহ কি তোমাদের নবীর ওপর আকাশ থেকে বিশেষ কোনো তলোয়ার পাঠিয়েছেন? আর আজ আমি ইসলাম গ্রহণ করলে কি তোমাদের সমান মর্যাদা পাব?” খালিদ (রা.) নির্মল সত্যতায় ইসলামের তাওহীদ, ন্যায় ও জান্নাতের প্রতিশ্রুতি তুলে ধরেন।',
              'সত্যের আলোয় হৃদয় আলোকিত হলে জর্জ তৎক্ষণাৎ খালিদের তাঁবুতে গিয়ে কালিমা পড়ে ইসলাম গ্রহণ করেন, গোসল করে দু’রাকাত নামাজ পড়েন এবং মুসলিমদের কাতারে দাঁড়িয়ে শত্রুর বিরুদ্ধে বীরত্বের সাথে লড়াই করে সেদিনই শাহাদাত বরণ করেন।',
            ],
            pointsEn: [
              'Following Day 1 duels, senior Byzantine commander George (Jurjah) rode between the lines calling out to Khalid (RA) for an honest conversation.',
              'Asking whether God had sent Khalid a magical sword and whether a late convert would share equal honor, George listened attentively as Khalid explained pure monotheism and divine mercy.',
              'Moved to the core, George entered Khalid’s tent, embraced Islam, prayed two rak’ahs—his only prayers ever—and fought bravely in Muslim ranks, attaining martyrdom before sunset.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪০০–৪০১; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 400–401; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'দ্বিতীয় দিনের ভোরের আকস্মিক হামলা ও সাহাবিনীদের তাঁবুর খুঁটি হাতে প্রতিরোধ',
            titleEn: 'Day 2 Dawn Attack & Muslim Women Rallying the Flanks',
            subtitleBn: 'ফজরের নামাজের সময় রোমান ঝটিকা আক্রমণ ও মুসলিম নারীদের সিংহীসম সাহস',
            subtitleEn: 'Women Guarding the Rear Camp Shame Retreating Soldiers Back Into Battle',
            pointsBn: [
              'দ্বিতীয় দিন (১৬ আগস্ট) ফজরের নামাজ শেষ হতেই রোমান সেনাপতি মাহান বিশাল শক্তি নিয়ে অতর্কিতে আক্রমণ চালায়—প্রচণ্ড চাপে মুসলিমদের ডান (আমর ইবনুল আস) ও বাম (ইয়াযীদ) অংশ পেছনে শিবিরের কাছাকাছি সরে আসতে বাধ্য হয়।',
              'পেছনের শিবিরে অবস্থানরত সাহাবিনীরা—আসমা বিনতে আবি বকর, হিন্দ বিনতে উতবাহ, খাওলাহ বিনতে আযওয়ার ও জুওয়াইরিয়া (রা.)—তাঁবুর শক্ত কাঠের খুঁটি ও পাথর হাতে রাস্তায় দাঁড়িয়ে পিছু হটা যোদ্ধাদের তীব্র ধিক্কার দিয়ে আবার রণাঙ্গনে ফিরিয়ে দেন।',
              'ঠিক সেই মুহূর্তে খালিদ (রা.) তাঁর মোবাইল গার্ড নিয়ে বিদ্যুতের গতিতে প্রথমে ডান ও পরে বাম পার্শ্বে পাল্টা আঘাত হেনে রোমান অগ্রযাত্রা ভেঙে দেন এবং সন্ধ্যার আগেই সমস্ত মূল অবস্থান পুনরুদ্ধার করেন।',
            ],
            pointsEn: [
              'At dawn on Day 2 (16 Aug), Vahan launched a massive surprise assault right after Fajr prayers, driving both Muslim wings back toward their tents.',
              'Muslim women behind the lines—including Asma bint Abi Bakr, Hind bint Utbah, and Khawlah—seized tent poles and stones, rebuking retreating warriors and pushing them back into line.',
              'Khalid immediately hurled his Mobile Guard against the advancing Roman flanks in turn, halting their breakthrough and reclaiming all lost ground by dusk.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪০৩–৪০৪; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 403–404; Futuh al-Buldan — Al-Baladhuri',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'তৃতীয় ও চতুর্থ দিন — ‘চক্ষু হারানোর দিন’ ও ইকরিমা (রা.)-এর মৃত্যুর বাইয়াত',
        titleEn: 'Days 3 & 4 — Day of Lost Eyes & Ikrimah’s Pledge unto Death',
        events: [
          {
            titleBn: 'চতুর্থ দিনে আর্মেনীয় তীরবৃষ্টি — “ইয়াওমুল মুকাওয়াআহ” (৭০০ সাহাবির চক্ষুদান)',
            titleEn: 'Day of Lost Eyes — 700 Muslims Lose Sight to Archery',
            subtitleBn: 'অবিরাম তীরের ঝড়েও বিন্দুমাত্র না নড়া অন্ধ-প্রায় বীরদের অটল অবস্থান',
            subtitleEn: 'Enduring Relentless Armenian Arrow Volleys Without Yielding an Inch',
            pointsBn: [
              'তৃতীয় দিনেও রোমানদের আক্রমণ ব্যর্থ হলে চতুর্থ দিনে মাহান আবার সর্বশক্তি দিয়ে আঘাত হানে; বিশেষ করে রোমান ও আর্মেনীয় তীরন্দাজদের ঘন তীরবৃষ্টিতে মুসলিমদের ডান ও কেন্দ্র অংশ আকাশ কালো-করা বিপদের মুখে পড়ে।',
              'প্রায় ৭০০ জন সাহাবি ও মুজাহিদ—যাঁদের মধ্যে বয়োবৃদ্ধ আবু সুফিয়ান (রা.), আশআস ইবনে কায়িস ও আবু উসমান আন-নাহদী (রা.)-ও ছিলেন—সরাসরি চোখে তীরবিদ্ধ হয়ে এক বা উভয় চোখের দৃষ্টিশক্তি হারান।',
              'তবুও একজন মুজাহিদও রণক্ষেত্র ত্যাগ করেননি; রক্তাক্ত মুখে পাগড়ি দিয়ে চোখ বেঁধেই তাঁরা তলোয়ার চালিয়ে যান—যার ফলে ইসলামী ইতিহাসে এই দিনটি “ইয়াওমুল মুকাওয়াআহ” (চক্ষু হারানোর দিন) হিসেবে অমর হয়ে আছে।',
            ],
            pointsEn: [
              'After Day 3 failures, Vahan mounted his fiercest push on Day 4 as thick clouds of Byzantine and Armenian arrows darkened the sky over the Muslim right and center.',
              'Around 700 Muslims—including elderly Abu Sufyan (RA) and Ash’ath ibn Qays—were struck in the eyes by incoming arrows, losing sight permanently.',
              'Yet not one abandoned his post; binding their bleeding eyes with turban cloths, they fought on blindly, immortalizing the day as "Yawm al-Muqawwa’ah" (Day of Lost Eyes).',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪০৫; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 405; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'ইকরিমা ইবনে আবি জাহল (রা.)-এর ৪০০ জনের মৃত্যুর বাইয়াত ও অমর ঈসার (আত্মত্যাগ)',
            titleEn: 'Ikrimah’s Pledge of 400 & The Immortal Selflessness of Thirst',
            subtitleBn: 'মৃত্যুশয্যায় পিপাসার্ত তিন ভাইয়ের পানি না খেয়ে অপর ভাইকে এগিয়ে দেওয়ার কান্নাঝরা দৃশ্য',
            subtitleEn: 'Four Hundred Martyrs’ Charge & Dying Companions Passing Water Unto Death',
            pointsBn: [
              'চতুর্থ দিনে মুসলিম ব্যূহ ভেঙে যাওয়ার চরম সংকটে ইকরিমা ইবনে আবি জাহল (রা.) চিৎকার করে ওঠেন: “আমি বহু ময়দানে রাসূলুল্লাহ (সা.)-এর বিরুদ্ধে লড়েছিলাম, আজ কি আল্লাহর শত্রুদের ভয়ে পালাব? কে আমার হাতে মৃত্যুর বাইয়াত করবে?” তাঁর চাচা হারিস, আইয়াশ ও দিরারসহ ৪০০ বীর বাইয়াত করে শত্রু ব্যূহে ঝাঁপিয়ে পড়েন এবং রোমান প্রবল চাপ থামিয়ে দেন।',
              'যুদ্ধ শেষে রক্তাক্ত ময়দানে মুমূর্ষু অবস্থায় হারিস ইবনে হিশাম, ইকরিমা ও আইয়াশ (রা.) পাশাপাশি পড়ে ছিলেন; হুযাইফা আল-আদাভী (রা.) সামান্য পানি নিয়ে প্রথমে হারিসকে দিতে গেলে তিনি পাশেই ইকরিমার কাতর কণ্ঠ শুনে ইশারায় পানি ইকরিমাকে দিতে বলেন।',
              'ইকরিমা ঠোঁটে পানি নেওয়ার মুহূর্তে আইয়াশের আর্তনাদ শুনে পানি তাঁর কাছে পাঠিয়ে দেন; কিন্তু আইয়াশের কাছে পৌঁছানোর আগেই তিনি শাহাদাত বরণ করেন এবং ফিরে এসে দেখা যায় হারিস ও ইকরিমাও এক ফোঁটা পানি না পিয়েই আল্লাহর সান্নিধ্যে চলে গেছেন—যা মুসলিম ইতিহাসের শ্রেষ্ঠ ‘ঈসার’ (আত্মত্যাগ)।',
            ],
            pointsEn: [
              'When the Muslim line neared breaking on Day 4, Ikrimah ibn Abi Jahl (RA) cried: "I fought against the Prophet in many battles—shall I flee today? Who pledges with me unto death?" Four hundred heroes charged headlong into the Roman ranks and saved the line.',
              'After combat, mortally wounded al-Harith ibn Hisham, Ikrimah, and Ayyash lay dying side by side in scorching thirst. When water was brought to al-Harith, he heard Ikrimah groaning and gestured to give it to his brother first.',
              'Ikrimah likewise sent the cup onward to Ayyash, who passed away before it reached him; rushing back, the water-bearer found Ikrimah and al-Harith had also attained martyrdom without tasting a single drop—history’s supreme emblem of altruism (Ithar).',
            ],
            sourceBn: 'মুসতাদরাক হাকিম; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭, পৃ. ১১; উসদুল গাবাহ',
            sourceEn: 'Mustadrak al-Hakim; Al-Bidayah wan-Nihayah, Vol. 7, p. 11; Usd al-Ghabah',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'পঞ্চম দিনের যুদ্ধবিরতি প্রত্যাখ্যান ও ষষ্ঠ দিনের মহা-রণকৌশল',
        titleEn: 'Day 5 Truce Refusal & Day 6 Masterstroke',
        events: [
          {
            titleBn: 'মাহানের যুদ্ধবিরতির প্রস্তাব ও খালিদ (রা.)-এর অটল জবাব',
            titleEn: 'Khalid Rejects Vahan’s Offer of Truce',
            subtitleBn: 'শত্রুর মানসিক ভঙ্গুরতা বুঝে শ্বাস নেওয়ার সুযোগ না দেওয়া ও পালানোর সেতু দখল',
            subtitleEn: 'Denying Byzantium Recovery While Secretly Sealing Its Sole Exit',
            pointsBn: [
              'টানা চার দিনের রক্তক্ষয়ী লড়াইয়ে মুসলিমদের ক্ষয়ক্ষতি হলেও রোমান বাহিনীর মনোবল ভেতর থেকে ভেঙে পড়ে; তাই পঞ্চম দিন সকালে মাহান শান্তি বা কয়েক দিনের যুদ্ধবিরতির প্রস্তাব পাঠায়।',
              'আবু উবাইদা (রা.) বিষয়টি খালিদ (রা.)-কে জানালে খালিদ (রা.) যুদ্ধের মনস্তত্ত্ব বুঝে জবাব দেন: “না! এরা এখন আমাদের চেয়ে বেশি দুর্বল হয়ে পড়েছে; আমরা যে কাজ শুরু করেছি তা আজ-কালের মধ্যেই শেষ করতে ব্যগ্র!”',
              'সেই রাতে খালিদ (রা.) দিরার ইবনুল আযওয়ার (রা.)-এর নেতৃত্বে ৫০০ বাছাই করা অশ্বারোহী পাঠিয়ে রোমান বাহিনীর পেছনে ওয়াদি-আর-রুক্কাদের গভীর গিরিখাতের ওপর অবস্থিত একমাত্র পলায়নের পথ ‘আয়নুয যাকার’ সেতুটি গোপনে দখল করিয়ে রাখেন।',
            ],
            pointsEn: [
              'Sensing his vast army’s eroding morale after four grueling days, Vahan sent an envoy on Day 5 morning proposing a multi-day truce.',
              'Reading Byzantine exhaustion accurately, Khalid (RA) refused outright: "We are in a hurry to finish the business we began!"',
              'That night, Khalid dispatched Dhirar ibn al-Azwar (RA) with 500 horsemen to secretly seize the Ayn al-Dhakar bridge spanning the deep Wadi al-Ruqqad gorge—the Romans’ sole escape route.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪০৬–৪০৭; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, pp. 406–407; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'ষষ্ঠ দিনে সকল মুসলিম অশ্বারোহীর একত্রিত ঘূর্ণি আক্রমণ',
            titleEn: 'Day 6 Unified Cavalry Sweep',
            subtitleBn: 'সমর-ইতিহাসের অন্যতম শ্রেষ্ঠ কৌশল — অশ্বারোহী শূন্য করে পদাতিক ঘেরাও',
            subtitleEn: 'Massing Every Muslim Squadron to Sweep Away Enemy Cavalry Support',
            pointsBn: [
              'ষষ্ঠ দিন (২০ আগস্ট) সকালে খালিদ (রা.) রক্ষণাত্মক অবস্থান ছেড়ে আক্রমণে যাওয়ার সিদ্ধান্ত নেন; তিনি সব রেজিমেন্ট থেকে মুসলিম অশ্বারোহীদের একত্রিত করে একটি বিশাল কেন্দ্রীভূত আঘাত-বাহিনী গঠন করেন।',
              'প্রথমে মুসলিম পদাতিকরা সামনে থেকে বাইজেন্টাইন পুরো ব্যূহকে ব্যস্ত রাখে, আর ঠিক তখনই খালিদ (রা.) তাঁর সম্পূর্ণ অশ্বারোহী বাহিনী নিয়ে রোমান বাম পার্শ্বের অশ্বারোহীদের ওপর বজ্রের মতো ঝাঁপিয়ে পড়েন এবং তাদের পদাতিক থেকে বিচ্ছিন্ন করে উত্তর ময়দানের বাইরে তাড়িয়ে দেন।',
              'অশ্বারোহী সুরক্ষা হারানো ভারী রোমান পদাতিক বাহিনীর খোলা পার্শ্ব ও পেছন দিক দিয়ে খালিদ (রা.) প্রবল ধাক্কা দিতে থাকেন—ফলে বিশাল রোমান সেনাদল একসাথে সংকুচিত হয়ে গিরিখাতের কিনারার দিকে পিছু হটতে শুরু করে।',
            ],
            pointsEn: [
              'On Day 6 (20 Aug), Khalid switched to an all-out offensive, uniting every Muslim cavalry squadron into a single concentrated striking force.',
              'While infantry pinned the Roman center, Khalid’s massed cavalry crushed the Byzantine left horse, driving all enemy cavalry off the battlefield and leaving their heavy infantry exposed.',
              'Wheeling inward against the Romans’ unguarded flanks and rear, Khalid compressed their entire army steadily toward the sheer ravines.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪০৭; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 407; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: 'ওয়াকুসাহ গিরিখাতে পতন ও বাইজেন্টাইন শাসনের চির-অবসান',
        titleEn: 'Plunge into Wadi al-Ruqqad & End of Roman Syria',
        events: [
          {
            titleBn: 'সেতু অবরুদ্ধ ও ওয়াকুসাহর গভীর গিরিখাতে শিকলবদ্ধ রোমানদের পতন',
            titleEn: 'Blocked Bridge & Collapse into the Ravine',
            subtitleBn: 'দিরার (রা.)-এর অবরোধে পলায়নের পথ রুদ্ধ ও বাইজেন্টাইন বাহিনীর চরম বিপর্যয়',
            subtitleEn: 'Retreat Cut Off at Ayn al-Dhakar as Thousands Plunge Into the Gorge',
            pointsBn: [
              'চতুর্দিক থেকে মুসলিমদের তাকবীর ও তীব্র ধাক্কায় রোমান ব্যূহ সম্পূর্ণ ভেঙে পড়ে; পলায়নপর সৈন্যরা প্রাণ বাঁচাতে পশ্চিমে ওয়াদি-আর-রুক্কাদের ‘আয়নুয যাকার’ সেতুর দিকে দৌড়াতে থাকে।',
              'সেতুর মুখে পৌঁছামাত্রই তারা দেখে আগের রাতেই দিরার ইবনুল আযওয়ার (রা.) ৫০০ অশ্বারোহী নিয়ে পলায়নের পথ সম্পূর্ণ রুদ্ধ করে দাঁড়িয়ে আছেন; পেছনে খালিদের ঝটিকা আর সামনে গভীর খাড়া গিরিখাত।',
              'পালাতে না পারার জন্য যেসব রোমান সৈন্যকে দশজন করে শিকল দিয়ে বাঁধা হয়েছিল, তারা একে অপরকে টেনে নিয়ে ওয়াকুসাহর শত-শত ফুট গভীর পাথুরে গিরিখাতে পড়ে যায়; প্রধান সেনাপতি মাহান দামেশকের দিকে পালানোর পথে নিহত হয় এবং প্রায় ৩ হাজার মুসলিম বীর এই যুদ্ধে শাহাদাত বরণ করেন।',
            ],
            pointsEn: [
              'Under relentless pressure from every side, Byzantine ranks disintegrated and stampeded west toward the Ayn al-Dhakar bridge.',
              'Reaching the crossing, they collided with Dhirar’s 500 horsemen blocking the only exit between Muslim steel and the sheer cliff.',
              'Thousands of panicked and chained troops plunged down the steep Wadi al-Ruqqad gorges (al-Waqusah); marshal Vahan fell fleeing toward Damascus, while ~3,000 Muslims attained martyrdom.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৩, পৃ. ৪০৮; ফুতূহুল বুলদান — বালাযুরী',
            sourceEn: 'Tarikh al-Tabari, Vol. 3, p. 408; Futuh al-Buldan — Al-Baladhuri',
          },
          {
            titleBn: '“বিদায় হে সিরিয়া!”—হেরাক্লিয়াসের ঐতিহাসিক আর্তনাদ ও বাইতুল মুকাদ্দাস বিজয়ের পথ',
            titleEn: '"Farewell, O Syria!" — Heraclius Departs Forever',
            subtitleBn: '৭০০ বছরের রোমান সাম্রাজ্যিক শাসনের অবসান ও জেরুজালেম মুক্তির দ্বার উন্মোচন',
            subtitleEn: 'Ending Seven Centuries of Roman Syria & Opening the Road to Jerusalem',
            pointsBn: [
              'ইয়ারমুকের মহাপরাজয়ের সংবাদ এন্টিওকে পৌঁছালে সম্রাট হেরাক্লিয়াস অশ্রুসিক্ত নয়নে বুঝে ফেলেন যে শামের ওপর রোমের সূর্য চিরতরে অস্তমিত হয়েছে; তোরস পর্বতের চূড়ায় দাঁড়িয়ে শেষবার সিরিয়ার দিকে ফিরে তিনি সেই অমর বিদায়-বাক্য উচ্চারণ করেন: “সালাম হে সিরিয়া! কী অপূর্ব সুন্দর ভূমিই না শত্রুর হাতে চলে গেল—এরপর আর কোনোদিন দেখা হবে না!”',
              'এই এক মহাবিজয়ের মাধ্যমেই লেভান্ত বা শাম অঞ্চল থেকে প্রায় ৭০০ বছরের রোমান-বাইজেন্টাইন শাসনের চির-অবসান ঘটে এবং হিমস, দামেশক, আলেপ্পো, এন্টিওক ও পবিত্র বাইতুল মুকাদ্দাস (জেরুজালেম) ইসলামী খিলাফতের অধীনে আসে।',
              'বিশ্ব সামরিক ইতিহাসে ইয়ারমুক খালিদ বিন ওয়ালিদ (রা.)-এর শ্রেষ্ঠতম সমর-কীর্তি হিসেবে গণ্য হয়—যেখানে ঈমান, আত্মত্যাগ ও বুদ্ধিমত্তা ছয়গুণ বড় বিশ্বশক্তিকে ধূলিসাৎ করেছিল।',
            ],
            pointsEn: [
              'Hearing of the disaster in Antioch, Emperor Heraclius crossed the Taurus Mountains and cried out his famed lament: "Peace be upon you, O Syria! What a fair land is left to the enemy—farewell forever!"',
              'Yarmouk ended nearly 700 years of Roman-Byzantine dominion over the Levant, swiftly bringing Damascus, Homs, Aleppo, Antioch, and sacred Jerusalem into the Caliphate.',
              'Military historians hail Yarmouk as Khalid’s masterpiece—where faith, sacrifice, and tactical brilliance defeated an imperial coalition many times its size.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী, পৃ. ১৩৭; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri, p. 137; Al-Bidayah wan-Nihayah, Vol. 7',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 20. BATTLE OF NAHAVAND / FATH AL-FUTUH (২১ হিজরি / ৬৪২ খ্রি.)
  // =========================================================================
  nahavand: buildWarBundle({
    warId: 'nahavand',
    datePlaceBn: '২১ হিজরি (৬৪২ খ্রি.) · নাহাওয়ান্দ, পারস্য মালভূমি (পশ্চিম ইরান)',
    datePlaceEn: '21 AH (642 CE) · Nahavand, Iranian Plateau (Western Iran)',
    battleShortBn: 'নাহাওয়ান্দ যুদ্ধ (ফাতহুল ফুতূহ)',
    battleShortEn: 'Battle of Nahavand (Victory of Victories)',
    phases: [
      {
        phaseNo: 1,
        titleBn: 'সম্রাট ইয়াযদগির্দের শেষ মহা-অভিযান ও মদিনায় শূরা',
        titleEn: 'Yazdegerd’s Last Grand Rally & Council in Madinah',
        events: [
          {
            titleBn: 'নাহাওয়ান্দে দেড় লক্ষ সাসানীয় সৈন্যের শেষ শপথ',
            titleEn: '150,000 Sassanids Gather at Nahavand',
            subtitleBn: 'মাদায়েন পতনের পর ইরানের সব প্রদেশ থেকে সাসানীয়দের মরণপণ পুনরুত্থান চেষ্টা',
            subtitleEn: 'Imperial Persia’s Final Provincial Levy Swears to Reclaim Ctesiphon',
            pointsBn: [
              'কাদিসিয়া, মাদায়েন ও জালুলা হারানোর পর পূর্বদিকে পালিয়ে যাওয়া শেষ সাসানীয় সম্রাট ইয়াযদগির্দ তৃতীয় মরণপণ হয়ে সাম্রাজ্যের বাকি সমস্ত প্রদেশ—খোরাসান, তাবারিস্তান, আজারবাইজান, ফার্স, রায় ও হামাদানের—শাসকদের কাছে অগ্নি-উপাসনার দোহাই দিয়ে শেষ চিঠি পাঠায়।',
              'অচিরেই পারস্য মালভূমির পাহাড়ি শহর নাহাওয়ান্দে প্রায় ১ লক্ষ ৫০ হাজার অভিজ্ঞ ও নতুন সৈন্যের এক বিশাল মহাজোট সমবেত হয়; প্রধান সেনাপতি ফিরুযান (মারদানশাহ)-এর নেতৃত্বে তারা মৃত্যুশপথ নেয়।',
              'তাদের অঙ্গীকার ছিল: “হয় আমরা ঐক্যবদ্ধ হয়ে আরবদের মরুভূমিতে খেদিয়ে দেব, নতুবা পারস্যের গৌরবের জন্য সবাই রণাঙ্গনে প্রাণ বিসর্জন দেব।”',
            ],
            pointsEn: [
              'Having lost Ctesiphon and Jalula, exiled Sassanid Emperor Yazdegerd III issued urgent royal appeals to every surviving province—Khorasan, Tabaristan, Azerbaijan, Fars, Rayy, and Hamadan.',
              'Soon ~150,000 troops converged at the mountain citadel of Nahavand on the Iranian plateau under veteran commander Firuzan.',
              'They swore an absolute oath: either expel the Arabs back to Arabia or die defending Persia’s ancient throne.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১১৪; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, p. 114; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'হযরত আলী (রা.)-এর প্রজ্ঞাময় পরামর্শ ও নু’মান ইবনে মুকাররিন (রা.)-এর সেনাপতিত্ব',
            titleEn: 'Ali’s Counsel & Appointment of Nu’man ibn Muqarrin (RA)',
            subtitleBn: 'খলিফার মদিনায় অবস্থান ও খন্দক-হুদাইবিয়ার প্রবীণ সাহাবির হাতে পতাকা অর্পণ',
            subtitleEn: 'Statecraft in Madinah Places Veteran Companion Nu’man at the Helm',
            pointsBn: [
              'নাহাওয়ান্দের দেড় লক্ষ সৈন্যের সমাবেশের খবর মদিনায় পৌঁছালে খলিফা হযরত উমর ইবনুল খাত্তাব (রা.) মসজিদে নববীতে জরুরি শূরা ডাকেন এবং নিজেই ইরানে রণাঙ্গনের নেতৃত্ব দেওয়ার ইচ্ছা প্রকাশ করেন।',
              'তখন হযরত আলী ইবনে আবি তালিব (রা.) অসামান্য প্রজ্ঞায় বললেন: “হে আমীরুল মু’মিনীন! আপনি গোটা ইসলামী রাষ্ট্রের কেন্দ্রবিন্দু ও মেরুদণ্ড; আপনি রণাঙ্গনে গিয়ে পড়লে মুসলিমদের মনোবল ভেঙে পড়বে। আপনি মদিনাতেই থাকুন এবং কুফা, বসরা ও শাম থেকে বাহিনী ডেকে নাহাওয়ান্দে পাঠান।”',
              'উমর (রা.) সাগ্রহে সে পরামর্শ মেনে খন্দক ও হুদাইবিয়ার প্রবীণ সাহাবি নু’মান ইবনে মুকাররিন (রা.)-কে ৩০ হাজার মুসলিম বাহিনীর সর্বাধিনায়ক নিযুক্ত করেন—এবং তিনি শহীদ হলে হুযাইফা ইবনুল ইয়ামান (রা.) ও তাঁর পর জারীর ইবনে আবদুল্লাহ (রা.)-কে উত্তরাধিকারী নির্ধারণ করে দেন।',
            ],
            pointsEn: [
              'When intelligence of the 150,000-man Persian gathering reached Madinah, Caliph Umar (RA) convened the Shura and offered to command in person.',
              'Ali ibn Abi Talib (RA) counseled deeply: "You are the axis of the Muslim state; remain in Madinah so enemies never believe the Caliphate’s center is exposed, and unite forces from Kufa and Basra."',
              'Accepting this wisdom, Umar appointed veteran Companion Nu’man ibn Muqarrin (RA) over 30,000 troops, naming Hudhayfah ibn al-Yaman (RA) next in line of succession.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১১৬–১১৯; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, pp. 116–119; Al-Kamil fit-Tarikh',
          },
        ],
      },
      {
        phaseNo: 2,
        titleBn: 'দুর্ভেদ্য পরিখা ও কা’কা (রা.)-এর ছদ্ম-পশ্চাদপসরণ ফাঁদ',
        titleEn: 'Impenetrable Trenches & Al-Qa’qa’s Feigned Retreat',
        events: [
          {
            titleBn: 'ফিরুযানের গভীর পরিখা, লোহার কাঁটা ও দুই মাসের অচলাবস্থা',
            titleEn: 'Firuzan’s Trenches, Caltrops & Stalemate',
            subtitleBn: 'দুর্গম পাহাড়ি অবরোধ ভেদ করতে না পারা ও শীতের পূর্বে যুদ্ধ-পরিষদের উদ্বেগ',
            subtitleEn: 'Deep Trenches and Iron Caltrops Stall the Advance Before Winter',
            pointsBn: [
              'সেনাপতি ফিরুযান নাহাওয়ান্দের পাহাড়ি উপত্যকায় এমন সুদৃঢ় প্রতিরক্ষা গড়ে তুলেছিল যে ভেতরে ছিল সুরক্ষিত দুর্গ, সামনে ছিল প্রশস্ত গভীর পরিখা এবং পরিখার বাইরের মাঠে অশ্বারোহীদের পা ক্ষতবিক্ষত করতে হাজার হাজার চারমুখী লোহার কাঁটা (হাসাক) ছড়ানো ছিল।',
              'টানা প্রায় দুই মাস মুসলিম বাহিনী পরিখার সামনে দাঁড়িয়ে যুদ্ধের আহ্বান জানালেও ফিরুযান দুর্ভেদ্য প্রতিরক্ষা ছেড়ে খোলা ময়দানে বেরিয়ে আসতে সম্পূর্ণ অস্বীকৃতি জানায়—ফলে পারস্যরা ভেতরে রসদ খাচ্ছিল আর বাইরে মুসলিমদের রসদ ও শীতের চাপ বাড়ছিল।',
              'তীব্র ইরানি শীত নামার আগেই শত্রুকে পরিখার ভেতর থেকে খোলা ময়দানে টেনে আনতে নু’মান ইবনে মুকাররিন (রা.) শীর্ষ সাহাবি ও সমরবিদদের নিয়ে জরুরি পরামর্শ সভা আহ্বান করেন।',
            ],
            pointsEn: [
              'Firuzan entrenched his vast army behind deep moats and scattered thousands of iron caltrops across the approaches to cripple Muslim cavalry.',
              'For nearly two months, the Persians stayed comfortably inside their fortifications, refusing open combat while winter approached.',
              'Needing to draw them out onto open ground before harsh mountain winter set in, Nu’man (RA) summoned his senior commanders for counsel.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১২৪–১২৬',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, pp. 124–126',
          },
          {
            titleBn: '“উমর (রা.)-এর মৃত্যু” গুজব ও কা’কা (রা.)-এর নাটকীয় ছদ্ম-পলায়ন',
            titleEn: 'Rumor Ploy & Al-Qa’qa’s Feigned Retreat',
            subtitleBn: 'তুলাইহা (রা.)-এর বুদ্ধিদীপ্ত পরামর্শে দেড় লক্ষ সৈন্যকে পরিখা ছাড়তে বাধ্য করা',
            subtitleEn: 'A Brilliant Psychological Feint Draws the Entire Persian Host Out',
            pointsBn: [
              'পরামর্শ সভায় অভিজ্ঞ যোদ্ধা তুলাইহা ইবনে খুওয়াইলিদ (রা.) প্রস্তাব দেন: “একটি ক্ষুদ্র ও সাহসী অশ্বারোহী দল পরিখার মুখ পর্যন্ত গিয়ে তীর ছুড়ে যুদ্ধ বাধাক, তারপর আতঙ্কে পালানোর ভান করে পেছনে ছুটে আসুক।”',
              'এই দায়িত্ব পেয়ে মহাবীর কা’কা ইবনে আমর (রা.) দ্রুতগামী অশ্বারোহীদের নিয়ে পরিখার কিনারায় পৌঁছে প্রবল সংঘর্ষ বাধিয়ে দেন এবং পরিকল্পনামতো বিশৃঙ্খলভাবে পিছু হটতে থাকেন; সাথেই মুসলিম শিবিরে কৌশলে প্রচার ছড়িয়ে দেওয়া হয় যে খলিফা উমর (রা.) ইন্তেকাল করায় বাহিনী ফিরে যাচ্ছে।',
              'ফাঁদে পুরোপুরি পা দিয়ে ফিরুযান উচ্ছ্বাসে বলে ওঠে: “আরবরা পালিয়ে যাচ্ছে!”—সে শিকল ও লোহার কাঁটা সরিয়ে দিয়ে পুরো দেড় লক্ষ পারস্য সৈন্য নিয়ে পরিখা ছেড়ে তিন মাইলেরও বেশি দূরে মুসলিম মূল শিবিরের দিকে ধাওয়া করে।',
            ],
            pointsEn: [
              'Veteran strategist Tulayhah ibn Khuwaylid (RA) proposed sending a small vanguard to provoke a skirmish at the trenches and then stage a panicked retreat.',
              'Al-Qa’qa ibn Amr (RA) executed the feint brilliantly, falling back hastily while rumors were planted that Caliph Umar had died and the Muslims were breaking camp.',
              'Completely deceived, Firuzan ordered the caltrops cleared and poured his entire 150,000-strong army out of the fortifications in reckless pursuit.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১২৭–১২৮; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, pp. 127–128; Al-Bidayah wan-Nihayah, Vol. 7',
          },
        ],
      },
      {
        phaseNo: 3,
        titleBn: 'জুমাবার দুপুরে নু’মান (রা.)-এর শাহাদাতের দোয়া ও আক্রমণ',
        titleEn: 'Friday Noon Prayer for Martyrdom & The Great Charge',
        events: [
          {
            titleBn: 'সুন্নাহ অনুযায়ী সূর্য ঢলার অপেক্ষা ও শাহাদাতের আকুল প্রার্থনা',
            titleEn: 'Following the Prophetic Sunnah & Praying for Martyrdom',
            subtitleBn: 'শুক্রবার দুপুরে বাতাস বইবার মুহূর্তে সাদা পোশাকে সেনাপতির আবেগঘন দোয়া',
            subtitleEn: 'Waiting Until Midday Decline Before Charging in White Garments',
            pointsBn: [
              'শুক্রবার সকালে পারস্য সৈন্যরা মুসলিম মূল ব্যূহের সামনে এসে তীর ছুড়লেও নু’মান (রা.) সৈন্যদের স্থির থাকতে বললেন—কারণ তিনি রাসূলুল্লাহ (সা.)-এর সুন্নাহ অনুযায়ী সূর্য পশ্চিম আকাশে ঢলা (যোহরের ওয়াক্ত) ও বাতাস প্রবাহিত হওয়ার অপেক্ষা করছিলেন যখন বিশ্বজুড়ে মসজিদে দোয়া হয়।',
              'দুপুর গড়াতেই প্রবীণ সেনাপতি নু’মান (রা.) সাদা পোশাক পরে, সুগন্ধি মেখে ঘোড়ায় চড়ে প্রত্যেক কাতারের সামনে দাঁড়িয়ে আবেগভরা কণ্ঠে বললেন: “ভাইয়েরা আমার! আমি নু’মান আজ তোমাদের সাথে আল্লাহর কাছে একটি দোয়া করছি—তোমরা সবাই আমীন বলো!”',
              'অশ্রুসিক্ত চোখে তিনি প্রার্থনা করেন: “হে আল্লাহ, আজ নু’মানকে এমন শাহাদাত দান করুন যাতে মুসলিমদের চোখ শীতল হয় এবং ইসলামের মহাবিজয় সূচিত হয়!”—পুরো ৩০ হাজার সৈন্য আমীন বলে কাঁদতে থাকে।',
            ],
            pointsEn: [
              'Even as Persian arrows fell Friday morning, Nu’man (RA) held his men firm, waiting until midday decline (Zawal) in keeping with the Prophetic Sunnah when Friday congregational prayers rise across the Ummah.',
              'Dressed in spotless white and perfumed, the aging commander rode before each rank asking them to say Amin to his supplication.',
              '"O Allah, honor Nu’man today with martyrdom that brings clear, decisive victory to Islam!"—as thirty thousand warriors echoed Amin through tears.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১২৯–১৩০; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, pp. 129–130; Al-Bidayah wan-Nihayah',
          },
          {
            titleBn: 'তিন তাকবীরে বজ্রাঘাত ও নু’মান (রা.)-এর শাহাদাত গোপন রাখা',
            titleEn: 'Three Takbirs & Concealing Nu’man’s Martyrdom',
            subtitleBn: 'রক্তে পিচ্ছিল ময়দানে সেনাপতির শাহাদাত ঢেকে রেখে পতাকা সমুন্নত রাখার শৃঙ্খলা',
            subtitleEn: 'Nu’man Attains Martyrdom as His Brother Quietly Passes the Standard',
            pointsBn: [
              'তিনবারের মধ্যে তৃতীয় তাকবীর ধ্বনিত হওয়ার সাথেই ৩০ হাজার মুসলিম যোদ্ধা ঝড়ের বেগে অপ্রতিরোধ্য গতিতে দেড় লক্ষ পারস্য সৈন্যের ওপর আছড়ে পড়ে; উভয় পক্ষের প্রচণ্ড রক্তপাতে পুরো প্রান্তর কাদামাটির মতো পিচ্ছিল হয়ে যায়।',
              'আগুয়ান কাতারেই পারস্য তীর এসে বিদ্ধ হয় প্রধান সেনাপতি নু’মান ইবনে মুকাররিন (রা.)-এর দেহে এবং রক্তে পিছলে তাঁর সাদা ঘোড়া পড়ে গেলে তিনি ঘটনাস্থলেই শাহাদাত বরণ করেন—তাঁর দোয়া অবিকল কবুল হয়।',
              'পাশেই থাকা তাঁর সহোদর ভাই মা’কিল ইবনে মুকাররিন (রা.) অসীম বুদ্ধিমত্তায় তৎক্ষণাৎ ভাইয়ের দেহ একটি চাদর দিয়ে ঢেকে রাখেন যাতে সৈন্যরা শোকাহত না হয় এবং গোপনে পতাকাটি উত্তরাধিকারী হুযাইফা ইবনুল ইয়ামান (রা.)-এর হাতে তুলে দেন।',
            ],
            pointsEn: [
              'At Nu’man’s third Takbir, the 30,000 Muslims surged forward with thunderous force; blood soon turned the ground as slick as wet clay.',
              'Leading the front rank, Nu’man (RA) was struck fatally by an arrow as his horse slipped, attaining the very martyrdom he had prayed for moments earlier.',
              'With iron composure, his brother Ma’qil swiftly covered his fallen body with a cloak so morale stayed unbroken and passed the command banner silently to Hudhayfah ibn al-Yaman (RA).',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১৩০–১৩১; সহীহ বুখারী (নু’মানের মর্যাদা প্রসঙ্গ)',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, pp. 130–131; Tarikh chronicles',
          },
        ],
      },
      {
        phaseNo: 4,
        titleBn: 'শিকলবদ্ধ পারস্যদের পতন ও ফিরুযানের মধুর পাহাড়ে মৃত্যু',
        titleEn: 'Collapse of Chained Ranks & Firuzan’s End',
        events: [
          {
            titleBn: 'অন্ধকার রাতে নিজেদের পরিখাতেই পারস্য বাহিনীর ধ্বংস',
            titleEn: 'Persians Fall into Their Own Trenches at Nightfall',
            subtitleBn: 'দশজন করে বাঁধা শিকল ও নিজেদের খনন করা পরিখাই হয়ে ওঠে সাসানীয়দের মরণফাঁদ',
            subtitleEn: 'Retreating Soldiers Linked in Chains Plunge Into Their Own Moats',
            pointsBn: [
              'হুযাইফা ইবনুল ইয়ামান (রা.)-এর দৃঢ় নেতৃত্বে সূর্যাস্তের আগেই পারস্য বাহিনীর কেন্দ্রীয় ব্যূহ সম্পূর্ণ ভেঙে পড়ে এবং অন্ধকার নামার সাথে সাথেই দিক-দিগন্তে পলায়নের হিড়িক পড়ে যায়।',
              'যুদ্ধক্ষেত্র থেকে যেন কেউ পালাতে না পারে, সেজন্য ফিরুযান বিপুল সংখ্যক পারস্য সৈন্যকে দশজন করে লোহার শিকলে বেঁধে রেখেছিল; কিন্তু পশ্চাদপসরণের সময় এই শিকলই তাদের জন্য ভয়ংকর কাল হয়ে দাঁড়ায়।',
              'রাতের ঘুটঘুটে অন্ধকারে নিজেদের খনন করা গভীর পরিখার কথা ভুলে গিয়ে পলায়নপর সৈন্যরা যখন একের পর এক পরিখায় পড়তে থাকে, তখন শিকলে বাঁধা বাকি নয়জনও তাদের সাথে গর্তে তলিয়ে যায়—এভাবে অসংখ্য পারস্য সৈন্যের ধ্বংস ঘটে।',
            ],
            pointsEn: [
              'Under Hudhayfah’s steady leadership, the Sassanid center collapsed before dusk, turning retreat into headlong flight.',
              'To prevent desertion, Firuzan had chained legions in groups of ten—chains that proved catastrophic when panic struck.',
              'Blinded by nightfall, fleeing formations tumbled headlong into their own deep defensive trenches, dragging chained comrades down in tens of thousands.',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১৩১–১৩২; আল-কামিল ফিত-তারীখ',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, pp. 131–132; Al-Kamil fit-Tarikh',
          },
          {
            titleBn: 'কা’কা (রা.)-এর ধাওয়া ও ফিরুযানের পতন',
            titleEn: 'Al-Qa’qa Pursues and Eliminates Firuzan',
            subtitleBn: 'গিরিপথে মধুবাহী খচ্চরের ভিড়ে আটকা পড়া প্রধান পারস্য সেনাপতির শেষ পরিণতি',
            subtitleEn: 'Overrunning Firuzan in a Mountain Defile Blocked by Honey Mules',
            pointsBn: [
              'পারস্য প্রধান সেনাপতি ফিরুযান মুষ্টিমেয় দেহরক্ষী নিয়ে উত্তর-পশ্চিমের হামাদান পাহাড়ি গিরিপথ ধরে কোনোমতে প্রাণে বাঁচতে পালাচ্ছিল।',
              'তাকে ধাওয়া করে ছুটে যান মুসলিম অশ্বারোহী বীর কা’কা ইবনে আমর (রা.) ও নাইম ইবনে মুকাররিন (রা.)-এর দ্রুতগামী স্কোয়াড্রন।',
              'এক অত্যন্ত সংকীর্ণ পাহাড়ি পথে হামাদানগামী একটি মধুবাহী খচ্চরের কাফেলার ভিড়ে ফিরুযানের ঘোড়া আটকে গেলে মুসলিম সৈন্যরা সেখানেই তাকে নিহত করেন—ইতিহাসে যা “ইননা লিল্লাহি জুনুদাম মিন আসাল” (আল্লাহর কাছে মধুরও সৈন্যদল রয়েছে) প্রবাদ হিসেবে চিরস্মরণীয়।',
            ],
            pointsEn: [
              'Commander Firuzan fled northwest toward the mountain passes of Hamadan, hotly pursued by al-Qa’qa (RA).',
              'Near a tight defile, Firuzan’s escape was blocked by a slow caravan of mules laden with jars of honey.',
              'Trapped in the bottleneck, the Persian marshal was overtaken and slain—giving rise to the famed Arabic proverb: "Indeed Allah has armies even of honey!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১৩৩; আল-বিদায়া ওয়ান নিহায়া',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, p. 133; Al-Bidayah wan-Nihayah',
          },
        ],
      },
      {
        phaseNo: 5,
        titleBn: '“ফাতহুল ফুতূহ” (বিজয়ের বিজয়) ও পারস্য সাম্রাজ্যের চিরসমাপ্তি',
        titleEn: '"Victory of Victories" & Final End of Sassanid Power',
        events: [
          {
            titleBn: 'মদিনায় নু’মান (রা.)-এর শাহাদাতের সংবাদে খলিফা উমর (রা.)-এর কান্না',
            titleEn: 'Caliph Umar Weeps for Nu’man & Martyrs',
            subtitleBn: 'নাম-না-জানা অসংখ্য শহীদের জন্য খলিফার অশ্রুপাত — “আল্লাহ তো তাদের চেনেন!”',
            subtitleEn: 'A Leader’s Tears for Unknown Martyrs Known by Name to Allah',
            pointsBn: [
              'বিজয়ের দূত তারীফ ইবনে সাহম যখন দ্রুতগামী উটে চড়ে মদিনায় পৌঁছে মহাবিজয়ের সংবাদ দেন, তখন দুশ্চিন্তায় নির্ঘুম রাত কাটানো খলিফা উমর (রা.) আল্লাহর শুকরিয়ায় তৎক্ষণাৎ সেজদায় লুটিয়ে পড়েন।',
              'কিন্তু যখন দূত সেনাপতি নু’মান ইবনে মুকাররিন (রা.)-এর শাহাদাতের সংবাদ দেন এবং এরপর আরও বহু সাধারণ ও অখ্যাত মুজাহিদের শাহাদাতের কথা বলে থেমে যান—কারণ তাঁদের নাম খলিফা চেনেন না—তখন উমর (রা.) অঝোরে কেঁদে ওঠেন।',
              'কাঁদতে কাঁদতে উমর (রা.) সেদিন যে অমর কথা বলেছিলেন: “উমর তাদের না চিনলে কী হয়েছে—যিনি তাদের শাহাদাত দিয়ে সম্মানিত করেছেন, সেই আল্লাহ তো তাদের প্রত্যেককে নাম ধরে জানেন!”',
            ],
            pointsEn: [
              'Sleepless with anxiety in Madinah, Caliph Umar (RA) fell in prostration of gratitude when courier Tarif ibn Sahm brought news of victory.',
              'Yet as the messenger named Nu’man (RA) and other martyrs before pausing over obscure rank-and-file soldiers Umar did not know, the Caliph wept aloud.',
              'Sobbing, Umar spoke words forever etched in history: "What matters if Umar does not know them—He who honored them with martyrdom knows every single one by name!"',
            ],
            sourceBn: 'তারীখে তাবারী, খণ্ড ৪, পৃ. ১৩৫; আল-বিদায়া ওয়ান নিহায়া, খণ্ড ৭',
            sourceEn: 'Tarikh al-Tabari, Vol. 4, p. 135; Al-Bidayah wan-Nihayah, Vol. 7',
          },
          {
            titleBn: 'ইতিহাসে “ফাতহুল ফুতূহ” নামকরণ ও মধ্য এশিয়া পর্যন্ত ইসলামের বিস্তার',
            titleEn: 'Crowned "Victory of Victories" & Spread to Central Asia',
            subtitleBn: 'সাসানীয় সাম্রাজ্যের শেষ দুর্গের পতন ও ইরান-খোরাসানে ইসলামী সভ্যতার সূচনা',
            subtitleEn: 'Ending Sassanid Imperial Power & Opening Persia and Khorasan',
            pointsBn: [
              'নাহাওয়ান্দের পর প্রাচীন সাসানীয় সাম্রাজ্য আর কখনোই কোনো সংগঠিত জাতীয় সেনাবাহিনী গড়ে তুলতে পারেনি; সম্রাট ইয়াযদগির্দ পূর্বে মার্ভের দিকে পালিয়ে যান এবং সাম্রাজ্যের কেন্দ্রীয় কাঠামো চিরতরে ভেঙে পড়ে।',
              'সমগ্র ইরান, ইস্পাহান, হামাদান, রায়, আজারবাইজান, ফার্স ও খোরাসানের দ্বার উন্মুক্ত হওয়ায় সাহাবি ও ইতিহাসবিদগণ নাহাওয়ান্দকে সাদরে আখ্যা দিয়েছেন “ফাতহুল ফুতূহ” (বিজয়ের বিজয়)।',
              'এই বিজয়ের ওপর দাঁড়িয়েই সমগ্র ইরান ও মধ্য এশিয়ায় ইসলামের ন্যায়, তাওহীদ ও জ্ঞান-বিজ্ঞানের অবিশ্বাস্য বিকাশ ঘটে—যা ইসলামী স্বর্ণযুগের ইমাম বুখারী, ইমাম মুসলিম, আবু হানীফা ও আল-খারেজমীর মতো মনীষীদের উপহার দিয়েছিল।',
            ],
            pointsEn: [
              'Following Nahavand, the Sassanid Empire never assembled another organized imperial army; Yazdegerd fled eastward and imperial Persia dissolved.',
              'Opening Hamadan, Isfahan, Rayy, Azerbaijan, Fars, and Khorasan in rapid succession, classical chroniclers crowned it "Fath al-Futuh"—the Victory of Victories.',
              'From this turning point emerged a vibrant Persian and Central Asian Islamic civilization that gifted the world Imam Bukhari, Imam Muslim, Abu Hanifah, and al-Khwarizmi.',
            ],
            sourceBn: 'ফুতূহুল বুলদান — বালাযুরী; তারীখে তাবারী, খণ্ড ৪, পৃ. ১৩৬',
            sourceEn: 'Futuh al-Buldan — Al-Baladhuri; Tarikh al-Tabari, Vol. 4, p. 136',
          },
        ],
      },
    ],
  }),
};
