import React from 'react';

/**
 * Formate un texte contenant des **gras**, des *italiques* et des sauts de ligne
 */
export const FormattedText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const lines = text.split('\n');

  const renderInline = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-bold text-indigo-950 dark:text-indigo-200 bg-indigo-50/80 dark:bg-indigo-950/60 px-1 rounded">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div className={`space-y-2 leading-relaxed ${className}`}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('• ') || /^\d+[\.\)]/.test(trimmed);
        return (
          <p key={i} className={isBullet ? 'pl-2 border-l-2 border-indigo-200 dark:border-indigo-800' : ''}>
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
};
