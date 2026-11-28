import React, { useState } from 'react';
import { Calendar, Check, Copy, Download, RotateCcw, Save, Upload } from 'lucide-react';
import { AppSettings, UserStore } from '../types';

interface Props {
  store: UserStore;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onImportStore: (imported: UserStore) => void;
  onResetStore: () => void;
}

export const SettingsView: React.FC<Props> = ({
  store,
  onUpdateSettings,
  onImportStore,
  onResetStore,
}) => {
  const [form, setForm] = useState<AppSettings>(store.settings);
  const [savedBanner, setSavedBanner] = useState(false);
  const [importJson, setImportJson] = useState('');
  const [copied, setCopied] = useState(false);
  const [importError, setImportError] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sauvegarde-cpe-moon-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(JSON.stringify(store));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleImportCode = () => {
    setImportError('');
    try {
      const parsed = JSON.parse(importJson) as UserStore;
      if (!parsed || typeof parsed !== 'object' || !parsed.srs || !parsed.settings) {
        setImportError('Format de sauvegarde invalide.');
        return;
      }
      onImportStore(parsed);
      setImportJson('');
      alert('Progression importée avec succès !');
    } catch {
      setImportError('Impossible de lire le code JSON.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-8">
      {/* Configuration du planning 90 jours */}
      <form
        onSubmit={handleSave}
        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Planification du Concours CPE (Objectif 3 mois)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ajuste la date du concours et le rythme quotidien de nouvelles cartes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Prénom / Surnom
            </label>
            <input
              type="text"
              value={form.candidateName}
              onChange={(e) => setForm({ ...form, candidateName: e.target.value })}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Date cible des épreuves du concours
            </label>
            <input
              type="date"
              value={form.examDate}
              onChange={(e) => setForm({ ...form, examDate: e.target.value })}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Nouvelles cartes / jour (Recommandé : 10-15)
            </label>
            <input
              type="number"
              min={3}
              max={100}
              value={form.dailyNewCardsLimit}
              onChange={(e) =>
                setForm({ ...form, dailyNewCardsLimit: Number(e.target.value) || 10 })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
              Plafond de révisions / jour
            </label>
            <input
              type="number"
              min={10}
              max={200}
              value={form.dailyReviewLimit}
              onChange={(e) =>
                setForm({ ...form, dailyReviewLimit: Number(e.target.value) || 40 })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          {savedBanner ? (
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
              <Check className="w-4 h-4" /> Paramètres enregistrés !
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer</span>
          </button>
        </div>
      </form>

      {/* Synchronisation Desktop <-> Mobile sans base de données */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Sauvegarde & Transfert multi-appareils (PC ↔ Mobile)
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          Ta progression est enregistrée automatiquement dans le <code>localStorage</code> de cet appareil. Pour transférer ton avancement entre ton ordinateur et ton téléphone (sans compte ni base de données), copie ton code de sauvegarde ou télécharge le fichier JSON.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleDownloadBackup}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-2 transition"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger ma sauvegarde (.json)</span>
          </button>

          <button
            onClick={handleCopyCode}
            className="px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 text-sm font-semibold inline-flex items-center gap-2 transition"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Code copié !' : 'Copier le code de transfert'}</span>
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <label className="block text-xs font-semibold uppercase text-slate-500">
            Restaurer / Importer un code de sauvegarde
          </label>
          <textarea
            rows={3}
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder="Colle ici le code JSON copié depuis ton autre appareil..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-xs font-mono"
          />
          {importError && <p className="text-xs text-rose-600 font-semibold">{importError}</p>}
          <button
            type="button"
            disabled={!importJson.trim()}
            onClick={handleImportCode}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Importer la progression</span>
          </button>
        </div>
      </div>

      {/* Reset */}
      <div className="bg-rose-50/50 dark:bg-rose-950/20 rounded-3xl border border-rose-200 dark:border-rose-900/50 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-rose-900 dark:text-rose-300">
            Réinitialiser toute la progression
          </h4>
          <p className="text-xs text-rose-700/80 dark:text-rose-400/80">
            Remet les compteurs de répétition espacée et les scores QCM à zéro.
          </p>
        </div>
        <button
          onClick={() => {
            if (window.confirm('Es-tu sûr(e) de vouloir remettre toute la progression à zéro ?')) {
              onResetStore();
            }
          }}
          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser</span>
        </button>
      </div>
    </div>
  );
};
