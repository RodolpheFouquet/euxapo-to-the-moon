import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Plus,
  Search,
  Tag,
  Trash2,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { CardSRSState, CategoryId, StudyCard } from '../types';
import { FormattedText } from './FormattedText';
import { SourceBox } from './SourceBox';

interface Props {
  cards: StudyCard[];
  srsMap: Record<string, CardSRSState>;
  onToggleBookmark: (cardId: string) => void;
  onAddCustomCard: (card: StudyCard) => void;
  onDeleteCustomCard: (cardId: string) => void;
}

export const ExplorerView: React.FC<Props> = ({
  cards,
  srsMap,
  onToggleBookmark,
  onAddCustomCard,
  onDeleteCustomCard,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Formulaire nouvelle carte
  const [newCat, setNewCat] = useState<CategoryId>('missions-identite');
  const [newSubTheme, setNewSubTheme] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newKeywords, setNewKeywords] = useState('');
  const [newSourceTitle, setNewSourceTitle] = useState('');
  const [newOpt0, setNewOpt0] = useState('');
  const [newOpt1, setNewOpt1] = useState('');
  const [newOpt2, setNewOpt2] = useState('');
  const [newOpt3, setNewOpt3] = useState('');
  const [newExplanation, setNewExplanation] = useState('');

  const filteredCards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
      if (onlyBookmarks && !srsMap[c.id]?.bookmarked) return false;
      if (!q) return true;
      return (
        c.question.toLowerCase().includes(q) ||
        c.answer.toLowerCase().includes(q) ||
        c.subTheme.toLowerCase().includes(q) ||
        c.source.title.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [cards, query, selectedCategory, onlyBookmarks, srsMap]);

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim() || !newSourceTitle.trim()) return;
    const customCard: StudyCard = {
      id: `custom-${Date.now()}`,
      category: newCat,
      subTheme: newSubTheme.trim() || 'Fiche personnalisée',
      difficulty: 2,
      question: newQuestion.trim(),
      answer: newAnswer.trim(),
      keywords: newKeywords
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      qcm: {
        options: [
          newOpt0.trim() || newAnswer.trim().slice(0, 120),
          newOpt1.trim() || 'Proposition incorrecte A',
          newOpt2.trim() || 'Proposition incorrecte B',
          newOpt3.trim() || 'Proposition incorrecte C',
        ],
        correctIndex: 0,
        explanation: newExplanation.trim() || `Référence : ${newSourceTitle.trim()}`,
      },
      source: {
        title: newSourceTitle.trim(),
        type: 'institutionnel',
      },
      isCustom: true,
    };
    onAddCustomCard(customCard);
    setShowAddModal(false);
    setNewSubTheme('');
    setNewQuestion('');
    setNewAnswer('');
    setNewKeywords('');
    setNewSourceTitle('');
    setNewOpt0('');
    setNewOpt1('');
    setNewOpt2('');
    setNewOpt3('');
    setNewExplanation('');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header & Bouton Ajouter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Explorateur & Fiches de Synthèse CPE ({filteredCards.length})
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Recherche instantanément une circulaire, une loi, un sigle (CESCE, GPDS, PAP, PPS...) ou un auteur.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal((v) => !v)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm shrink-0 transition"
        >
          <Plus className="w-4 h-4" />
          <span>Créer une carte</span>
        </button>
      </div>

      {/* Modal / Formulaire de création */}
      {showAddModal && (
        <form
          onSubmit={handleCreateCard}
          className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-indigo-500/40 shadow-md space-y-4"
        >
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Ajouter une nouvelle Flashcard + QCM + Source
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Pilier du programme
              </label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as CategoryId)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Sous-thème
              </label>
              <input
                type="text"
                value={newSubTheme}
                onChange={(e) => setNewSubTheme(e.target.value)}
                placeholder="ex: Circulaire de rentrée, Laïcité..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Question (Recto Flashcard & Énoncé QCM) *
            </label>
            <input
              type="text"
              required
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Quelle est la question ?"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Réponse détaillée (Verso Flashcard - supporte **gras**) *
            </label>
            <textarea
              required
              rows={4}
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
              placeholder="Réponse structurée..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Mots-clés jury (séparés par des virgules)
              </label>
              <input
                type="text"
                value={newKeywords}
                onChange={(e) => setNewKeywords(e.target.value)}
                placeholder="Coéducation, Décret 1985, Climat scolaire"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Source officielle (Loi, Circulaire, Auteur) *
              </label>
              <input
                type="text"
                required
                value={newSourceTitle}
                onChange={(e) => setNewSourceTitle(e.target.value)}
                placeholder="ex: Circulaire n° 2015-139 du 10 août 2015"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">
              Options pour le mode QCM (Optionnel : rempli automatiquement sinon)
            </p>
            <input
              type="text"
              value={newOpt0}
              onChange={(e) => setNewOpt0(e.target.value)}
              placeholder="Bonne réponse courte pour le QCM"
              className="w-full rounded-xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={newOpt1}
                onChange={(e) => setNewOpt1(e.target.value)}
                placeholder="Distracteur 1"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={newOpt2}
                onChange={(e) => setNewOpt2(e.target.value)}
                placeholder="Distracteur 2"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={newOpt3}
                onChange={(e) => setNewOpt3(e.target.value)}
                placeholder="Distracteur 3"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
            >
              Enregistrer la carte
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un mot-clé (ex: 2015, pHARe, laïcité, ULIS, Janosz, R511-13...)"
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium"
        >
          <option value="all">Toutes les thématiques ({cards.length})</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.shortTitle}
            </option>
          ))}
        </select>

        <button
          onClick={() => setOnlyBookmarks((b) => !b)}
          className={`px-4 py-3 rounded-2xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition ${
            onlyBookmarks
              ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Bookmark className="w-4 h-4 fill-current" />
          <span>Favoris</span>
        </button>
      </div>

      {/* Cards list */}
      <div className="space-y-3">
        {filteredCards.map((card) => {
          const cat = CATEGORY_MAP[card.category];
          const isExpanded = expandedId === card.id;
          const state = srsMap[card.id];

          return (
            <div
              key={card.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition"
            >
              <div
                onClick={() => setExpandedId(isExpanded ? null : card.id)}
                className="p-4 sm:p-5 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/40 flex items-start justify-between gap-3"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${cat?.badgeClass}`}>
                      {cat?.shortTitle}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {card.subTheme}
                    </span>
                    {state?.interval ? (
                      <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-medium">
                        Intervalle : {state.interval}j
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    {card.question}
                  </h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                    Source : {card.source.title}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(card.id);
                    }}
                    className={`p-2 rounded-xl transition ${
                      state?.bookmarked
                        ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
                        : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                  {card.isCustom && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteCustomCard(card.id);
                      }}
                      className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
                      title="Supprimer cette carte personnalisée"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="p-1 text-slate-400">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 space-y-4">
                  {card.keywords.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-emerald-600 mr-1" />
                      {card.keywords.map((kw, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                    <FormattedText text={card.answer} />
                  </div>

                  <SourceBox source={card.source} juryTip={card.juryTip} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
