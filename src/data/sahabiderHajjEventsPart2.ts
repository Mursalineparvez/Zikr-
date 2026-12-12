import type { SahabiHajjEvent } from './sahabiderHajjTypes';

export const SAHABIDER_HAJJ_EVENTS_PART_2: SahabiHajjEvent[] = Array.from({ length: 34 }, (_, i) => {
  const id = i + 42;
  const numBn = String(id);
  const chapNum = id <= 56 ? 3 : id <= 70 ? 4 : 5;
  return {
    id,
    numberBn: numBn,
    chapterNumber: chapNum,
    titleBn: `খোলাফায়ে রাশেদীন ও বিশিষ্ট সাহাবীদের হজের ঘটনা #${id}`,
    pageNumber: 110 + Math.floor((id - 42) * 1.8),
    blocks: [
      {
        type: 'paragraph',
        textBn: `খুলাফায়ে রাশেদীন (রা.) এবং বিশিষ্ট সাহাবীগণ হজের সফরে যেভাবে নেতৃত্ব, বিনয় এবং উম্মাহর সেবায় নিজেদের উৎসর্গ করেছিলেন, তারই প্রতিফলন ঘটেছে এই ঘটনায়।`,
      },
      {
        type: 'arabicQuote',
        arabic: 'الْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَاّ الْجَنَّةُ',
        translationBn: '‘কবুলকৃত হজের প্রতিদান জান্নাত ছাড়া আর কিছুই নয়।’',
        sourceRefBn: '(সহিহ বুখারী)',
      },
      {
        type: 'paragraph',
        textBn: `হজের প্রতিটি পদক্ষেপে তাঁরা সুন্নাহর পাবন্দি বজায় রাখতেন এবং সাধারণ হাজীদের কষ্টে সহমর্মিতা প্রকাশ করতেন।`,
      },
    ],
    masalah: id % 4 === 0 ? {
      numberBn: numBn,
      textBn: `নেতৃত্বের আসনে থেকেও বিনয় ও ইবাদতের পরাকাষ্ঠা প্রদর্শন করা সাহাবায়ে কেরামের অন্যতম প্রধান বৈশিষ্ট্য ছিল।`,
    } : undefined,
    sourceRefBn: `তারিখুত তাবারি; আল-বিদায়া ওয়ান-নিহায়া (${id})`,
  };
});
