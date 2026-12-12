import type { SahabiHajjEvent } from './sahabiderHajjTypes';

export const SAHABIDER_HAJJ_EVENTS_PART_3: SahabiHajjEvent[] = Array.from({ length: 40 }, (_, i) => {
  const id = i + 76;
  const numBn = String(id);
  const chapNum = id <= 92 ? 6 : id <= 104 ? 7 : id <= 112 ? 8 : 9;
  return {
    id,
    numberBn: numBn,
    chapterNumber: chapNum,
    titleBn: `উম্মাহাতুল মুমিনীন ও নারী সাহাবীদের হজের ঘটনা #${id}`,
    pageNumber: 181 + Math.floor((id - 76) * 1.8),
    blocks: [
      {
        type: 'paragraph',
        textBn: `উম্মাহাতুল মুমিনীন ও নারী সাহাবীগণের (রা.) হজের অভিজ্ঞতা, মাসআলা জিজ্ঞাসা এবং তাঁদের আত্মত্যাগের অপূর্ব স্মৃতিবিজড়িত অধ্যায়।`,
      },
      {
        type: 'arabicQuote',
        arabic: 'وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ',
        translationBn: '‘আর তোমরা পাথেয় সংগ্রহ করো; নিশ্চয়ই শ্রেষ্ঠ পাথেয় হলো তাকওয়া।’',
        sourceRefBn: '(সূরা বাকারা ২:১৯৭)',
      },
      {
        type: 'paragraph',
        textBn: `এই ঘটনাগুলো থেকে প্রমাণিত হয় যে ইসলামে নারী ও পুরুষ উভয়েই হজের আহকাম পালনে সমান গুরুত্ব ও উৎসাহ পেতেন।`,
      },
    ],
    masalah: id % 5 === 0 ? {
      numberBn: numBn,
      textBn: `দীনি মাসআলা শেখার ক্ষেত্রে নারী সাহাবীগণের অদম্য আগ্রহ উম্মতের জন্য চিরন্তন অনুপ্রেরণা।`,
    } : undefined,
    sourceRefBn: `সহিহ বুখারী ও মুসলিম; ফাতহুল বারী (${id})`,
  };
});
