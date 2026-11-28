import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  HelpCircle,
  Layers,
  Monitor,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  Target,
  Wand2,
} from 'lucide-react';
import { ExplorerView } from './components/ExplorerView';
import { FlashcardSession } from './components/FlashcardSession';
import { QcmSession } from './components/QcmSession';
import { SettingsView } from './components/SettingsView';
import { INITIAL_CARDS } from './data';
import { CATEGORIES } from './data/categories';
import { AppSettings, CategoryId, ReviewGrade, StudyCard, UserStore } from './types';
import {
  computeNextSRS,
  createInitialSRS,
  daysBetween,
  getDailyQueue,
  getTodayISO,
} from './utils/srs';
import { getDefaultStore, loadStore, saveStore } from './utils/storage';

type ActiveTab = 'dashboard' | 'explorer' | 'settings';

interface ActiveSession {
  mode: 'flashcard' | 'qcm';
  title: string;
  cards: StudyCard[];
}

export function App() {
  const [store, setStore] = useState<UserStore>(() => loadStore());
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [session, setSession] = useState<ActiveSession | null>(null);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Synchronisation automatique avec le thème Clair/Sombre du téléphone ou de l'OS
  useEffect(() => {
    const mode = store.settings.themeMode ?? 'system';
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark =
        mode === 'dark' || (mode === 'system' && mediaQuery.matches);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    applyTheme();
    mediaQuery.addEventListener('change', applyTheme);
    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [store.settings.themeMode]);

  const allCards = useMemo(() => {
    return [...INITIAL_CARDS, ...store.customCards];
  }, [store.customCards]);

  const today = getTodayISO();
  const daysRemaining = Math.max(0, daysBetween(today, store.settings.examDate));

  const dailyPlan = useMemo(() => {
    return getDailyQueue(allCards, store);
  }, [allCards, store]);

  // Statistiques globales
  const stats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    let unseen = 0;
    let totalQcmAttempts = 0;
    let totalQcmCorrect = 0;

    for (const card of allCards) {
      const s = store.srs[card.id];
      if (!s || !s.lastReviewed) {
        unseen++;
      } else if (s.interval >= 7) {
        mastered++;
      } else {
        learning++;
      }
      if (s) {
        totalQcmAttempts += s.qcmAttempts || 0;
        totalQcmCorrect += s.qcmCorrect || 0;
      }
    }

    const todayActivity = store.history[today] ?? {
      date: today,
      flashcardsReviewed: 0,
      qcmAnswered: 0,
      qcmCorrect: 0,
    };

    const qcmSuccessRate =
      totalQcmAttempts > 0 ? Math.round((totalQcmCorrect / totalQcmAttempts) * 100) : 0;

    return {
      total: allCards.length,
      mastered,
      learning,
      unseen,
      todayActivity,
      qcmSuccessRate,
      totalQcmAttempts,
    };
  }, [allCards, store, today]);

  // Actions SRS & Historique
  const handleGradeCard = (cardId: string, grade: ReviewGrade) => {
    setStore((prev) => {
      const nextSrs = computeNextSRS(prev.srs[cardId], cardId, grade);
      const prevHist = prev.history[today] ?? {
        date: today,
        flashcardsReviewed: 0,
        qcmAnswered: 0,
        qcmCorrect: 0,
      };
      return {
        ...prev,
        srs: {
          ...prev.srs,
          [cardId]: nextSrs,
        },
        history: {
          ...prev.history,
          [today]: {
            ...prevHist,
            flashcardsReviewed: prevHist.flashcardsReviewed + 1,
          },
        },
      };
    });
  };

  const handleRecordQcmAnswer = (cardId: string, isCorrect: boolean) => {
    setStore((prev) => {
      const existing = prev.srs[cardId] ?? createInitialSRS(cardId);
      // Si l'élève se trompe au QCM, on rapproche la date de révision de la flashcard
      const updatedSrs = isCorrect
        ? {
            ...existing,
            qcmAttempts: (existing.qcmAttempts || 0) + 1,
            qcmCorrect: (existing.qcmCorrect || 0) + 1,
          }
        : {
            ...computeNextSRS(existing, cardId, 'again'),
            qcmAttempts: (existing.qcmAttempts || 0) + 1,
            qcmCorrect: existing.qcmCorrect || 0,
          };

      const prevHist = prev.history[today] ?? {
        date: today,
        flashcardsReviewed: 0,
        qcmAnswered: 0,
        qcmCorrect: 0,
      };

      return {
        ...prev,
        srs: {
          ...prev.srs,
          [cardId]: updatedSrs,
        },
        history: {
          ...prev.history,
          [today]: {
            ...prevHist,
            qcmAnswered: prevHist.qcmAnswered + 1,
            qcmCorrect: prevHist.qcmCorrect + (isCorrect ? 1 : 0),
          },
        },
      };
    });
  };

  const handleToggleBookmark = (cardId: string) => {
    setStore((prev) => {
      const existing = prev.srs[cardId] ?? createInitialSRS(cardId);
      return {
        ...prev,
        srs: {
          ...prev.srs,
          [cardId]: {
            ...existing,
            bookmarked: !existing.bookmarked,
          },
        },
      };
    });
  };

  const handleAddCustomCard = (card: StudyCard) => {
    setStore((prev) => ({
      ...prev,
      customCards: [card, ...prev.customCards],
    }));
  };

  const handleDeleteCustomCard = (cardId: string) => {
    setStore((prev) => ({
      ...prev,
      customCards: prev.customCards.filter((c) => c.id !== cardId),
    }));
  };

  const startDailyPlannedSession = () => {
    const queue =
      dailyPlan.sessionQueue.length > 0
        ? dailyPlan.sessionQueue
        : [...allCards].sort(() => Math.random() - 0.5).slice(0, 12);
    setSession({
      mode: 'flashcard',
      title: 'Session Planifiée du Jour (SM-2)',
      cards: queue,
    });
  };

  const startRandomQcm = (count = 10, categoryId?: CategoryId) => {
    const pool = categoryId ? allCards.filter((c) => c.category === categoryId) : allCards;
    // Prioriser les cartes moins maîtrisées ou peu tentées en QCM
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    const catTitle = categoryId
      ? CATEGORIES.find((c) => c.id === categoryId)?.shortTitle
      : 'Toutes thématiques';
    setSession({
      mode: 'qcm',
      title: `QCM Concours CPE • ${catTitle}`,
      cards: shuffled,
    });
  };

  const startCategoryFlashcards = (categoryId: CategoryId) => {
    const pool = allCards.filter((c) => c.category === categoryId);
    const catTitle = CATEGORIES.find((c) => c.id === categoryId)?.shortTitle ?? 'Thématique';
    setSession({
      mode: 'flashcard',
      title: `Flashcards • ${catTitle}`,
      cards: pool,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-white/85 dark:bg-slate-900/85 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div
            onClick={() => {
              setSession(null);
              setActiveTab('dashboard');
            }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white flex items-center justify-center shadow-sm">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                  Euxapo to the Moon
                </h1>
                <span className="hidden sm:inline-block text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  Objectif CPE
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                J-{daysRemaining} avant le concours • {allCards.length} fiches & QCM sourcés
              </p>
            </div>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
            <button
              onClick={() => {
                setSession(null);
                setActiveTab('dashboard');
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition ${
                activeTab === 'dashboard' && !session
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Révision & QCM</span>
            </button>

            <button
              onClick={() => {
                setSession(null);
                setActiveTab('explorer');
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition ${
                activeTab === 'explorer' && !session
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Fiches & Sources ({allCards.length})</span>
            </button>

            <button
              onClick={() => {
                setSession(null);
                setActiveTab('settings');
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition ${
                activeTab === 'settings' && !session
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Planning & Sauvegarde</span>
            </button>
          </nav>

          {/* Theme Mode Toggle (Auto Système -> Clair -> Sombre) */}
          <button
            onClick={() =>
              setStore((prev) => {
                const current = prev.settings.themeMode ?? 'system';
                const next =
                  current === 'system' ? 'light' : current === 'light' ? 'dark' : 'system';
                return {
                  ...prev,
                  settings: {
                    ...prev.settings,
                    themeMode: next,
                    darkMode: next === 'dark',
                  },
                };
              })
            }
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 text-xs font-semibold transition"
            title="Thème : Auto (Système) / Clair / Sombre"
          >
            {(store.settings.themeMode ?? 'system') === 'system' ? (
              <>
                <Monitor className="w-4 h-4" />
                <span className="hidden sm:inline">Auto</span>
              </>
            ) : store.settings.themeMode === 'dark' ? (
              <>
                <Moon className="w-4 h-4" />
                <span className="hidden sm:inline">Sombre</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" />
                <span className="hidden sm:inline">Clair</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-6 pb-24 md:pb-12">
        {session ? (
          session.mode === 'flashcard' ? (
            <FlashcardSession
              cards={session.cards}
              srsMap={store.srs}
              title={session.title}
              onGradeCard={handleGradeCard}
              onToggleBookmark={handleToggleBookmark}
              onExit={() => setSession(null)}
            />
          ) : (
            <QcmSession
              cards={session.cards}
              title={session.title}
              onRecordAnswer={handleRecordQcmAnswer}
              onExit={() => setSession(null)}
            />
          )
        ) : activeTab === 'explorer' ? (
          <ExplorerView
            cards={allCards}
            srsMap={store.srs}
            onToggleBookmark={handleToggleBookmark}
            onAddCustomCard={handleAddCustomCard}
            onDeleteCustomCard={handleDeleteCustomCard}
          />
        ) : activeTab === 'settings' ? (
          <SettingsView
            store={store}
            onUpdateSettings={(newSettings: AppSettings) =>
              setStore((prev) => ({ ...prev, settings: newSettings }))
            }
            onImportStore={(imported: UserStore) => setStore(imported)}
            onResetStore={() => setStore(getDefaultStore())}
          />
        ) : (
          /* DASHBOARD VIEW */
          <div className="space-y-8">
            {/* Hero Banner : Programme du Jour sur 90 jours */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 text-white p-6 sm:p-8 shadow-xl">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      Cap sur le concours CPE • J-{daysRemaining} ({store.settings.candidateName})
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    Prête à décoller vers le concours de CPE ?
                  </h2>
                  <p className="text-indigo-100/90 text-sm sm:text-base leading-relaxed">
                    Ton programme planifié combine <strong>répétition espacée (SM-2)</strong> et{' '}
                    <strong>QCM sourcés</strong> (lois, circulaires 2015/2014, Code de l’éducation,
                    auteurs clés). Aujourd’hui :{' '}
                    <strong>{dailyPlan.dueCards.length} révisions dues</strong> et{' '}
                    <strong>
                      {Math.min(dailyPlan.newCards.length, store.settings.dailyNewCardsLimit)}{' '}
                      nouvelles cartes
                    </strong>{' '}
                    à découvrir.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <button
                    onClick={startDailyPlannedSession}
                    className="px-6 py-4 rounded-2xl bg-white text-indigo-950 hover:bg-indigo-50 font-extrabold text-sm sm:text-base shadow-lg inline-flex items-center justify-center gap-2.5 transition transform active:scale-95"
                  >
                    <Layers className="w-5 h-5 text-indigo-600" />
                    <span>
                      Lancer la Session du Jour ({dailyPlan.sessionQueue.length || 12} cartes)
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => startRandomQcm(10)}
                      className="px-4 py-3 rounded-xl bg-indigo-700/70 hover:bg-indigo-700 border border-indigo-400/30 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <HelpCircle className="w-4 h-4 text-amber-300" />
                      <span>QCM Express (10)</span>
                    </button>
                    <button
                      onClick={() => startRandomQcm(20)}
                      className="px-4 py-3 rounded-xl bg-purple-700/70 hover:bg-purple-700 border border-purple-400/30 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition"
                    >
                      <Award className="w-4 h-4 text-emerald-300" />
                      <span>Grand QCM (20)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Maîtrisées</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.mastered}{' '}
                  <span className="text-sm font-medium text-slate-400">/ {stats.total}</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  +{stats.learning} en cours d’ancrage
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Activité du jour</span>
                  <Flame className="w-4 h-4 text-orange-500" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.todayActivity.flashcardsReviewed + stats.todayActivity.qcmAnswered}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {stats.todayActivity.flashcardsReviewed} flashcards •{' '}
                  {stats.todayActivity.qcmAnswered} QCM
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Réussite QCM</span>
                  <Target className="w-4 h-4 text-indigo-500" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stats.qcmSuccessRate}%
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Sur {stats.totalQcmAttempts} questions répondues
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Compte à rebours</span>
                  <Calendar className="w-4 h-4 text-purple-500" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {daysRemaining} jours
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Échéance : {store.settings.examDate}
                </p>
              </div>
            </div>

            {/* Piliers du Programme CPE */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    <span>Réviser par Pilier du Programme Officiel CPE</span>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Lance une session ciblée en mode <strong>Flashcards</strong> ou en mode{' '}
                    <strong>QCM</strong> sur la thématique de ton choix.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CATEGORIES.map((cat) => {
                  const catCards = allCards.filter((c) => c.category === cat.id);
                  const reviewedCount = catCards.filter(
                    (c) => store.srs[c.id]?.lastReviewed
                  ).length;
                  const pct =
                    catCards.length > 0 ? Math.round((reviewedCount / catCards.length) * 100) : 0;

                  return (
                    <div
                      key={cat.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-indigo-300 dark:hover:border-indigo-800 transition"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full border ${cat.badgeClass}`}
                          >
                            {cat.shortTitle}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {reviewedCount} / {catCards.length} vues ({pct}%)
                          </span>
                        </div>

                        <h4 className="font-bold text-slate-900 dark:text-white text-base">
                          {cat.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {cat.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        {catCards.length > 0 ? (
                          <div className="grid grid-cols-2 gap-2.5">
                            <button
                              onClick={() => startCategoryFlashcards(cat.id)}
                              className="px-3.5 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/70 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                            >
                              <Brain className="w-4 h-4" />
                              <span>Flashcards ({catCards.length})</span>
                            </button>

                            <button
                              onClick={() => startRandomQcm(catCards.length, cat.id)}
                              className="px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/70 dark:hover:bg-emerald-900/80 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                            >
                              <HelpCircle className="w-4 h-4" />
                              <span>QCM Thématique</span>
                            </button>
                          </div>
                        ) : (
                          <p className="text-xs text-amber-600 dark:text-amber-400 font-medium italic">
                            Cartes en cours d’ajout dans la partie 4...
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => {
            setSession(null);
            setActiveTab('dashboard');
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'dashboard' && !session
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Réviser</span>
        </button>

        <button
          onClick={() => {
            setSession(null);
            setActiveTab('explorer');
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'explorer' && !session
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>Fiches ({allCards.length})</span>
        </button>

        <button
          onClick={() => {
            setSession(null);
            setActiveTab('settings');
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold ${
            activeTab === 'settings' && !session
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Planning</span>
        </button>
      </nav>
    </div>
  );
}
export default App;
