import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { StudyCard } from '../types';
import { SourceBox } from './SourceBox';

interface Props {
  cards: StudyCard[];
  title: string;
  onRecordAnswer: (cardId: string, isCorrect: boolean) => void;
  onExit: () => void;
}

interface ShuffledOption {
  text: string;
  isCorrect: boolean;
}

export const QcmSession: React.FC<Props> = ({ cards, title, onRecordAnswer, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrongCards, setWrongCards] = useState<StudyCard[]>([]);

  const currentCard = cards[currentIndex];

  // Mélange déterministe ou aléatoire des 4 options à chaque changement de carte
  const shuffledOptions: ShuffledOption[] = useMemo(() => {
    if (!currentCard) return [];
    const opts = currentCard.qcm.options.map((text, idx) => ({
      text,
      isCorrect: idx === currentCard.qcm.correctIndex,
    }));
    // Mélange Fisher-Yates
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }, [currentCard]);

  const handleSelectOption = (idx: number) => {
    if (selectedIdx !== null || !currentCard) return;
    setSelectedIdx(idx);
    const isCorrect = shuffledOptions[idx].isCorrect;
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      setWrongCards((prev) => [...prev, currentCard]);
    }
    onRecordAnswer(currentCard.id, isCorrect);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= cards.length) {
      if (score >= Math.ceil(cards.length * 0.7)) {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      }
    }
    setSelectedIdx(null);
    setCurrentIndex((i) => i + 1);
  };

  if (!currentCard) {
    const pct = cards.length > 0 ? Math.round((score / cards.length) * 100) : 0;
    return (
      <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-lg my-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Résultat du QCM : {score} / {cards.length} ({pct}%)
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            {pct >= 80
              ? 'Excellente maîtrise des textes officiels et des références CPE !'
              : pct >= 60
              ? 'Bon score ! Les questions ratées ont été replanifiées en priorité dans tes révisions.'
              : 'Continue comme ça, chaque erreur permet de mémoriser durablement la source officielle !'}
          </p>
        </div>

        {wrongCards.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              Points à consolider ({wrongCards.length}) :
            </h3>
            {wrongCards.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm space-y-2"
              >
                <p className="font-bold text-slate-900 dark:text-white">{c.question}</p>
                <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                  Bonne réponse : {c.qcm.options[c.qcm.correctIndex]}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-xs">{c.qcm.explanation}</p>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Source : {c.source.title}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={onExit}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm transition"
          >
            Retour au tableau de bord
          </button>
          <button
            onClick={() => {
              setCurrentIndex(0);
              setSelectedIdx(null);
              setScore(0);
              setWrongCards([]);
            }}
            className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold inline-flex items-center gap-2 transition"
          >
            <RotateCcw className="w-4 h-4" />
            Recommencer ce QCM
          </button>
        </div>
      </div>
    );
  }

  const category = CATEGORY_MAP[currentCard.category];
  const progressPercent = Math.round((currentIndex / cards.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-4 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quitter</span>
        </button>

        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {title}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Question {currentIndex + 1} / {cards.length} • Score : {score}
          </p>
        </div>

        <div className="w-16" />
      </div>

      {/* Progress */}
      <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${category?.badgeClass}`}>
            {category?.shortTitle}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{currentCard.subTheme}</span>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug mb-6">
          {currentCard.question}
        </h3>

        {/* Options */}
        <div className="space-y-3">
          {shuffledOptions.map((opt, idx) => {
            const isAnswered = selectedIdx !== null;
            const isSelected = selectedIdx === idx;
            let btnStyle =
              'bg-slate-50 hover:bg-indigo-50/60 dark:bg-slate-800/60 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';

            if (isAnswered) {
              if (opt.isCorrect) {
                btnStyle =
                  'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-1 ring-emerald-500';
              } else if (isSelected && !opt.isCorrect) {
                btnStyle =
                  'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200 ring-1 ring-rose-500';
              } else {
                btnStyle =
                  'bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition flex items-start gap-3 ${btnStyle}`}
              >
                <span className="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm sm:text-base font-medium flex-1 leading-relaxed">
                  {opt.text}
                </span>
                {isAnswered && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {isAnswered && isSelected && !opt.isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Correction + Source officielle */}
        {selectedIdx !== null && (
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
            <div
              className={`p-4 rounded-2xl border ${
                shuffledOptions[selectedIdx].isCorrect
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/80'
                  : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/80'
              }`}
            >
              <p className="font-bold text-sm mb-1 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>
                  {shuffledOptions[selectedIdx].isCorrect
                    ? 'Exact ! Explication détaillée :'
                    : 'Pas tout à fait ! Voici ce qu’il faut retenir :'}
                </span>
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentCard.qcm.explanation}
              </p>
            </div>

            <SourceBox source={currentCard.source} juryTip={currentCard.juryTip} />

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleNext}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition"
              >
                <span>{currentIndex + 1 >= cards.length ? 'Voir mon score final' : 'Question suivante'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
