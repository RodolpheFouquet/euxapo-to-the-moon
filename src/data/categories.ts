import { CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'missions-identite',
    title: '1. Identité, Missions & Compétences du CPE',
    shortTitle: 'Missions & Statut CPE',
    description: 'Circulaire du 10 août 2015 (3 domaines), référentiel de compétences 2013 (14 communes + 8 spécifiques), histoire du métier (1847, 1970, 1972, 1982) et posture professionnelle.',
    color: 'indigo',
    badgeClass: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    iconName: 'Compass',
  },
  {
    id: 'valeurs-laicite',
    title: '2. Valeurs de la République & Laïcité',
    shortTitle: 'Valeurs & Laïcité',
    description: 'Loi de 1905, Loi du 15 mars 2004, Charte de la laïcité (2013), Vademecum Laïcité, procédure face aux atteintes, EMC, liberté de conscience et neutralité.',
    color: 'blue',
    badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    iconName: 'Scale',
  },
  {
    id: 'eple-instances',
    title: '3. Fonctionnement de l’EPLE, Instances & Discipline',
    shortTitle: 'EPLE, Instances & Discipline',
    description: 'Décret de 1985, CA, Commission permanente, Conseil pédagogique, CESC, CVC/CVL, MDL, punitions vs sanctions, principes du droit disciplinaire, circulaires 2014 et décrets 2019/2023.',
    color: 'amber',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    iconName: 'Building2',
  },
  {
    id: 'climat-harcelement',
    title: '4. Climat Scolaire, Harcèlement & Prévention',
    shortTitle: 'Climat & Harcèlement',
    description: 'Les 7 facteurs du climat scolaire (Debarbieux), programme pHARe, loi du 2 mars 2022, décret d’août 2023, méthode de la préoccupation partagée (MPP), cyberharcèlement et justice restaurative.',
    color: 'rose',
    badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800',
    iconName: 'ShieldAlert',
  },
  {
    id: 'ecole-inclusive',
    title: '5. École Inclusive & Besoins Éducatifs Particuliers',
    shortTitle: 'École Inclusive & BEP',
    description: 'Loi du 11 février 2005, Loi de 2013, PPS, PAP, PAI, PPRE, MDPH, CDAPH, ESS, GEVA-Sco, ULIS, SEGPA, PIAL/PAS, AESH et rôle du CPE dans l’accessibilité.',
    color: 'emerald',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    iconName: 'HeartHandshake',
  },
  {
    id: 'assiduite-decrochage',
    title: '6. Suivi des Élèves, Assiduité & Décrochage',
    shortTitle: 'Assiduité & Décrochage',
    description: 'Instruction obligatoire (3-16 ans) et obligation de formation (16-18 ans), seuils légaux d’absentéisme (4 demi-journées), GPDS, SIEI, PSAD, FOQUALE, typologie de Janosz.',
    color: 'orange',
    badgeClass: 'bg-orange-100 text-orange-800 dark:bg-orange-950/80 dark:text-orange-300 border-orange-200 dark:border-orange-800',
    iconName: 'UserCheck',
  },
  {
    id: 'partenariats-parcours',
    title: '7. Partenariats, Coéducation, Parcours & Protection',
    shortTitle: 'Coéducation & Protection',
    description: 'Les 4 parcours éducatifs (Citoyen, Avenir, PEAC, Santé), coéducation (circulaire 2013), protection de l’enfance (IP vs Signalement Art. 40 CPP, CRIP), partenaires (PsyEN, AS, Infirmier, ASE, PJJ).',
    color: 'purple',
    badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    iconName: 'Network',
  },
  {
    id: 'sociologie-histoire',
    title: '8. Sociologie, Histoire de l’Éducation & Auteurs Clés',
    shortTitle: 'Sociologie & Auteurs',
    description: 'Grandes lois scolaires (Ferry, Haby, Jospin, Fillon, Peillon, Blanquer) et auteurs incontournables (Bourdieu, Boudon, Dubet, Meirieu, Prairat, Durkheim, Lahire, Debarbieux, Bautier, Périer).',
    color: 'teal',
    badgeClass: 'bg-teal-100 text-teal-800 dark:bg-teal-950/80 dark:text-teal-300 border-teal-200 dark:border-teal-800',
    iconName: 'BookOpen',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryInfo['id'], CategoryInfo>;
