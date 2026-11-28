export type CategoryId =
  | 'missions-identite'
  | 'valeurs-laicite'
  | 'eple-instances'
  | 'climat-harcelement'
  | 'ecole-inclusive'
  | 'assiduite-decrochage'
  | 'partenariats-parcours'
  | 'sociologie-histoire';

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
  badgeClass: string;
  iconName: string;
}

export interface SourceReference {
  title: string;       // ex: "Circulaire n° 2015-139 du 10 août 2015"
  type: 'loi' | 'circulaire' | 'decret' | 'code' | 'auteur' | 'institutionnel';
  summary?: string;    // Ce qu'il faut retenir de cette source
  url?: string;        // Lien Légifrance / Éduscol / BO
}

export interface StudyCard {
  id: string;
  category: CategoryId;
  subTheme: string;
  difficulty: 1 | 2 | 3;
  question: string;
  answer: string;          // Réponse complète structurée pour flashcard
  keywords: string[];      // Mots-clés indispensables attendus par le jury CPE
  juryTip?: string;        // Conseil méthodologique pour l'écrit ou l'oral du concours CPE
  qcm: {
    options: [string, string, string, string];
    correctIndex: number;  // 0 à 3
    explanation: string;   // Pourquoi c'est la bonne réponse et quels étaient les pièges
  };
  source: SourceReference;
  isCustom?: boolean;
}

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

export interface CardSRSState {
  cardId: string;
  interval: number;        // En jours (0 = à revoir aujourd'hui)
  repetition: number;      // Nombre de répétitions réussies consécutives
  efactor: number;         // Facteur de facilité SM-2 (défaut 2.5)
  dueDate: string;         // Format YYYY-MM-DD
  lastReviewed?: string;   // Format YYYY-MM-DD
  qcmAttempts: number;
  qcmCorrect: number;
  bookmarked?: boolean;
}

export interface DailyActivity {
  date: string;            // YYYY-MM-DD
  flashcardsReviewed: number;
  qcmAnswered: number;
  qcmCorrect: number;
}

export type ThemeMode = 'system' | 'light' | 'dark';

export interface AppSettings {
  examDate: string;        // YYYY-MM-DD (par défaut le 3 mars)
  dailyNewCardsLimit: number;
  dailyReviewLimit: number;
  candidateName: string;
  darkMode: boolean;
  themeMode?: ThemeMode;
}

export interface UserStore {
  srs: Record<string, CardSRSState>;
  history: Record<string, DailyActivity>;
  customCards: StudyCard[];
  settings: AppSettings;
}
