import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Eye,
  Flame,
  RotateCcw,
  Sparkles,
  Tag,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { CardSRSState, ReviewGrade, StudyCard } from '../types';
import { previewIntervals } from '../utils/srs';
import { FormattedText } from './FormattedText';
import { SourceBox } from './SourceBox';

interface Props {
  cards: StudyCard[];
  srsMap: Record<string, CardSRSState>;
  title: string;
  onGradeCard: (cardId: string, grade: ReviewGrade) => void;
  onToggleBookmark: (cardId: string) => void;
  onExit: () => void;
}

export const FlashcardSession: React.FC<Props> = ({
  cards,
  srsMap,
  title,
  onGradeCard,
  onToggleBookmark,
  onExit,
}) => {
  const [queue, setQueue] = useState<StudyCard[]>(cards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const currentCard = queue[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!currentCard) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (isFlipped) {
        if (e.key === '1') handleGrade('again');
        if (e.key === '2') handleGrade('hard');
        if (e.key === '3') handleGrade('good');
        if (e.key === '4') handleGrade('easy');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleGrade = (grade: ReviewGrade) => {
    if (!currentCard) return;
    onGradeCard(currentCard.id, grade);

    if (grade === 'again') {
      // On remet la carte à la fin de la session pour qu'elle soit revue avant de quitter
      setQueue((prev) => [...prev, currentCard]);
    } else {
      setCompletedCount((c) => c + 1);
    }

    setIsFlipped(false);
    if (currentIndex + 1 >= queue.length && grade !== 'again') {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    }
    setCurrentIndex((i) => i + 1);
  };

  if (!currentCard) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center shadow-lg my-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
          Session Flashcards terminée !
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Bravo ! Tu as validé <strong>{completedCount}</strong> cartes durant cette session. Ton planning de répétition espacée a été mis à jour.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={onExit}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm transition"
          >
            Retour au tableau de bord
          </button>
          <button
            onClick={() => {
              setQueue(cards);
              setCurrentIndex(0);
              setCompletedCount(0);
              setIsFlipped(false);
            }}
            className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold inline-flex items-center gap-2 transition"
          >
            <RotateCcw className="w-4 h-4" />
            Refaire cette série
          </button>
        </div>
      </div>
    );
  }

  const category = CATEGORY_MAP[currentCard.category];
  const cardState = srsMap[currentCard.id];
  const intervals = previewIntervals(cardState, currentCard.id);
  const progressPercent = Math.min(100, Math.round((currentIndex / queue.length) * 100));

  return (
    <div className="max-w-3xl mx-auto space-y-4 pb-8">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quitter</span>
        </button>

        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {title}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Carte {currentIndex + 1} sur {queue.length}
          </p>
        </div>

        <button
          onClick={() => onToggleBookmark(currentCard.id)}
          title="Ajouter aux favoris"
          className={`p-2 rounded-xl border transition ${
            cardState?.bookmarked
              ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-400'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600'
          }`}
        >
          <Bookmark className="w-4 h-4 fill-current" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Card container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden transition-all">
        {/* Header badges */}
        <div className="px-6 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${category?.badgeClass}`}>
            {category?.shortTitle}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {currentCard.subTheme}
          </span>
        </div>

        {/* Question (Recto) */}
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase shrink-0 mt-0.5">
              Question
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
              {currentCard.question}
            </h3>
          </div>

          {!isFlipped ? (
            <div className="mt-10 mb-2 text-center">
              <button
                onClick={() => setIsFlipped(true)}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2.5 transition transform active:scale-95"
              >
                <Eye className="w-5 h-5" />
                <span>Afficher la réponse & la source officielle</span>
              </button>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-3 hidden sm:block">
                Astuce : appuie sur la barre <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">Espace</kbd> pour retourner la carte
              </p>
            </div>
          ) : (
            <div className="mt-6 pt-6 border-t-2 border-dashed border-slate-200 dark:border-slate-800 animate-fadeIn">
              {/* Keywords */}
              <div className="mb-4">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Mots-clés attendus par le jury</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentCard.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Detailed Answer */}
              <div className="bg-slate-50/70 dark:bg-slate-950/50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                <FormattedText text={currentCard.answer} />
              </div>

              {/* Official Source & Jury Tip */}
              <SourceBox source={currentCard.source} juryTip={currentCard.juryTip} />

              {/* Spaced Repetition Grading Buttons */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-center text-slate-500 dark:text-slate-400 mb-3">
                  Comment as-tu maîtrisé cette carte ? (Planification automatique SM-2)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    onClick={() => handleGrade('again')}
                    className="p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 flex flex-col items-center transition"
                  >
                    <span className="font-bold text-sm">1. À revoir</span>
                    <span className="text-xs opacity-80 mt-0.5">{intervals.again}</span>
                  </button>

                  <button
                    onClick={() => handleGrade('hard')}
                    className="p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 flex flex-col items-center transition"
                  >
                    <span className="font-bold text-sm">2. Difficile</span>
                    <span className="text-xs opacity-80 mt-0.5">{intervals.hard}</span>
                  </button>

                  <button
                    onClick={() => handleGrade('good')}
                    className="p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 flex flex-col items-center transition"
                  >
                    <span className="font-bold text-sm">3. Bien</span>
                    <span className="text-xs opacity-80 mt-0.5">{intervals.good}</span>
                  </button>

                  <button
                    onClick={() => handleGrade('easy')}
                    className="p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex flex-col items-center transition"
                  >
                    <span className="font-bold text-sm">4. Maîtrisé</span>
                    <span className="text-xs opacity-80 mt-0.5">{intervals.easy}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
