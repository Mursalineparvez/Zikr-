export interface ProphetFamilyPersonNode {
  id: string;
  roleBn: string;
  roleEn: string;
  nameBn: string;
  nameEn: string;
  pointsBn: string[];
  pointsEn: string[];
  sourceBn: string;
  sourceEn: string;
}

export interface ProphetSpouseBranch {
  spouse: ProphetFamilyPersonNode;
  children: ProphetFamilyPersonNode[];
}

export interface ProphetFamilyChronicle {
  id: string;
  nameBn: string;
  nameEn: string;
  nameAr: string;
  tribeOrLineageBn: string;
  tribeOrLineageEn: string;
  fatherBn: string;
  fatherEn: string;
  motherBn: string;
  motherEn: string;
  childrenCountBadgeBn: string;
  childrenCountBadgeEn: string;
  summaryHeadlineBn: string;
  summaryHeadlineEn: string;
  overviewPointsBn: string[];
  overviewPointsEn: string[];
  spouseBranches: ProphetSpouseBranch[];
  unlinkedSons: ProphetFamilyPersonNode[];
  unlinkedDaughters: ProphetFamilyPersonNode[];
  notableKin: ProphetFamilyPersonNode[];
  extraNarrativeBn: string;
  extraNarrativeEn: string;
  defaultSourceBn: string;
  defaultSourceEn: string;
}
