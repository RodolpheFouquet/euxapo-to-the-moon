import { UserStore } from '../types';

const STORAGE_KEY = 'euxapo_cpe_moon_v2';

/**
 * Renvoie le prochain 3 mars (date officielle du concours CPE)
 */
export function getNextMarch3rdISO(): string {
  const now = new Date();
  let year = now.getFullYear();
  // En JS, le mois de mars est l'index 2 (0 = janvier, 1 = février, 2 = mars)
  const march3ThisYear = new Date(year, 2, 3, 23, 59, 59);
  if (now > march3ThisYear) {
    year += 1;
  }
  return `${year}-03-03`;
}

export function getDefaultStore(): UserStore {
  return {
    srs: {},
    history: {},
    customCards: [],
    settings: {
      examDate: getNextMarch3rdISO(),
      dailyNewCardsLimit: 12,
      dailyReviewLimit: 40,
      candidateName: 'Future CPE',
      darkMode: false,
      themeMode: 'system',
    },
  };
}

export function loadStore(): UserStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultStore();
    const parsed = JSON.parse(raw) as Partial<UserStore>;
    const def = getDefaultStore();
    return {
      srs: parsed.srs ?? def.srs,
      history: parsed.history ?? def.history,
      customCards: parsed.customCards ?? def.customCards,
      settings: {
        ...def.settings,
        ...(parsed.settings ?? {}),
      },
    };
  } catch {
    return getDefaultStore();
  }
}

export function saveStore(store: UserStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    console.error('Erreur de sauvegarde localStorage:', err);
  }
}
