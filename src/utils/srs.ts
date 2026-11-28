import { CardSRSState, ReviewGrade, StudyCard, UserStore } from '../types';

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysISO(dateISO: string, days: number): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function daysBetween(startISO: string, endISO: string): number {
  const [y1, m1, d1] = startISO.split('-').map(Number);
  const [y2, m2, d2] = endISO.split('-').map(Number);
  const dStart = new Date(y1, m1 - 1, d1);
  const dEnd = new Date(y2, m2 - 1, d2);
  const diffMs = dEnd.getTime() - dStart.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function createInitialSRS(cardId: string): CardSRSState {
  return {
    cardId,
    interval: 0,
    repetition: 0,
    efactor: 2.5,
    dueDate: getTodayISO(),
    qcmAttempts: 0,
    qcmCorrect: 0,
    bookmarked: false,
  };
}

/**
 * Algorithme SM-2 adapté à un objectif concours à 90 jours (plafond d'intervalle à 30 jours)
 */
export function computeNextSRS(
  current: CardSRSState | undefined,
  cardId: string,
  grade: ReviewGrade
): CardSRSState {
  const today = getTodayISO();
  const base = current ?? createInitialSRS(cardId);

  let { interval, repetition, efactor } = base;

  const qualityMap: Record<ReviewGrade, number> = {
    again: 1,
    hard: 3,
    good: 4,
    easy: 5,
  };
  const q = qualityMap[grade];

  if (grade === 'again') {
    repetition = 0;
    interval = 0; // À revoir dès aujourd'hui / demain
  } else if (grade === 'hard') {
    repetition = Math.max(1, repetition);
    interval = interval === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
  } else if (grade === 'good') {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 3;
    } else {
      interval = Math.round(interval * efactor);
    }
    repetition += 1;
  } else if (grade === 'easy') {
    if (repetition === 0) {
      interval = 4;
    } else if (repetition === 1) {
      interval = 7;
    } else {
      interval = Math.round(interval * efactor * 1.3);
    }
    repetition += 1;
  }

  // Plafond à 30 jours pour garantir plusieurs passages avant le concours à J+90
  interval = Math.min(30, interval);

  efactor = efactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (efactor < 1.3) efactor = 1.3;
  if (efactor > 2.8) efactor = 2.8;

  const nextDue = interval === 0 ? today : addDaysISO(today, interval);

  return {
    ...base,
    interval,
    repetition,
    efactor: Number(efactor.toFixed(2)),
    dueDate: nextDue,
    lastReviewed: today,
  };
}

export function previewIntervals(current: CardSRSState | undefined, cardId: string): Record<ReviewGrade, string> {
  const grades: ReviewGrade[] = ['again', 'hard', 'good', 'easy'];
  const result = {} as Record<ReviewGrade, string>;
  for (const g of grades) {
    if (g === 'again') {
      result[g] = '< 10 min';
    } else {
      const next = computeNextSRS(current, cardId, g);
      result[g] = `${next.interval} j`;
    }
  }
  return result;
}

export function getDailyQueue(
  allCards: StudyCard[],
  store: UserStore,
  categoryFilter?: string
): { dueCards: StudyCard[]; newCards: StudyCard[]; sessionQueue: StudyCard[] } {
  const today = getTodayISO();
  const filtered = categoryFilter && categoryFilter !== 'all'
    ? allCards.filter((c) => c.category === categoryFilter)
    : allCards;

  const dueCards: StudyCard[] = [];
  const newCards: StudyCard[] = [];

  for (const card of filtered) {
    const state = store.srs[card.id];
    if (!state || !state.lastReviewed) {
      newCards.push(card);
    } else if (state.dueDate <= today) {
      dueCards.push(card);
    }
  }

  // Tri des cartes dues (les plus anciennes ou intervalles courts d'abord)
  dueCards.sort((a, b) => {
    const sa = store.srs[a.id];
    const sb = store.srs[b.id];
    return (sa?.interval ?? 0) - (sb?.interval ?? 0);
  });

  const limitedNew = newCards.slice(0, store.settings.dailyNewCardsLimit);
  const limitedDue = dueCards.slice(0, store.settings.dailyReviewLimit);

  return {
    dueCards,
    newCards,
    sessionQueue: [...limitedDue, ...limitedNew],
  };
}
