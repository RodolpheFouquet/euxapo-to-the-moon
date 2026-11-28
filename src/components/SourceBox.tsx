import React from 'react';
import { BookOpen, ExternalLink, FileText, Landmark, Scale, Sparkles } from 'lucide-react';
import { SourceReference } from '../types';

const TYPE_LABELS: Record<SourceReference['type'], { label: string; color: string }> = {
  loi: { label: 'Loi', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' },
  circulaire: { label: 'Circulaire / BO', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200' },
  decret: { label: 'Décret / Arrêté', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-200' },
  code: { label: 'Code de l’éducation / CGFP', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200' },
  auteur: { label: 'Référence Universitaire / Auteur', color: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200' },
  institutionnel: { label: 'Ressource Officielle / Vademecum', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' },
};

export const SourceBox: React.FC<{ source: SourceReference; juryTip?: string }> = ({ source, juryTip }) => {
  const badge = TYPE_LABELS[source.type] || TYPE_LABELS.institutionnel;

  return (
    <div className="mt-4 space-y-3">
      {juryTip && (
        <div className="rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 p-3.5 text-sm">
          <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300 mb-1">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Astuce Jury Concours CPE</span>
          </div>
          <p className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">{juryTip}</p>
        </div>
      )}

      <div className="rounded-xl bg-slate-100/90 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            {source.type === 'auteur' ? (
              <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            ) : source.type === 'loi' || source.type === 'code' ? (
              <Scale className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            ) : (
              <Landmark className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            )}
            <span className="font-semibold text-slate-800 dark:text-slate-200">Source & Référence officielle</span>
          </div>
          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${badge.color}`}>
            {badge.label}
          </span>
        </div>

        <p className="font-semibold text-indigo-950 dark:text-indigo-200">{source.title}</p>
        {source.summary && (
          <p className="text-slate-600 dark:text-slate-400 mt-1 text-xs leading-relaxed">
            {source.summary}
          </p>
        )}

        {source.url && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Consulter le texte officiel (Légifrance / BO / Éduscol)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
};
