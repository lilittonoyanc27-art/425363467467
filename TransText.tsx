import React, { useState } from 'react';
import { Languages } from 'lucide-react';

interface TransTextProps {
  es: string;
  hy: string;
  className?: string;
  hyClassName?: string;
  forceShow?: boolean;
  block?: boolean;
  showIcon?: boolean;
}

/**
 * Interactive Spanish text element that reveals its Armenian translation on click.
 * Respects the global teacher toggle (`forceShow`) when enabled.
 */
export const TransText: React.FC<TransTextProps> = ({
  es,
  hy,
  className = '',
  hyClassName = '',
  forceShow = false,
  block = false,
  showIcon = false,
}) => {
  const [open, setOpen] = useState(false);
  const visible = forceShow || open;

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setOpen((prev) => !prev);
  };

  if (block) {
    return (
      <div className="inline-block w-full">
        <button
          type="button"
          onClick={toggle}
          title="Hacé clic para ver la traducción al armenio"
          className={`text-left cursor-pointer transition-colors hover:text-burgundy-700 dark:hover:text-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700 dark:focus-visible:outline-gold-400 rounded-sm ${className}`}
        >
          <span>{es}</span>
          {showIcon && (
            <Languages
              className="inline-block ml-1.5 w-3.5 h-3.5 opacity-55 align-baseline"
              aria-hidden="true"
            />
          )}
        </button>
        {visible && (
          <div
            className={`hy mt-1.5 text-base text-burgundy-800 dark:text-gold-300 leading-relaxed ${hyClassName}`}
          >
            {hy}
          </div>
        )}
      </div>
    );
  }

  return (
    <span className="inline">
      <button
        type="button"
        onClick={toggle}
        title="Hacé clic para ver la traducción al armenio"
        className={`inline text-left cursor-pointer underline decoration-dotted decoration-burgundy-700/40 dark:decoration-gold-400/40 underline-offset-4 hover:decoration-burgundy-700 dark:hover:decoration-gold-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy-700 dark:focus-visible:outline-gold-400 rounded-sm ${className}`}
      >
        {es}
        {showIcon && (
          <Languages
            className="inline-block ml-1 w-3.5 h-3.5 opacity-60 align-baseline"
            aria-hidden="true"
          />
        )}
      </button>
      {visible && (
        <span
          className={`hy block mt-1.5 text-base text-burgundy-800 dark:text-gold-300 font-normal leading-relaxed ${hyClassName}`}
        >
          {hy}
        </span>
      )}
    </span>
  );
};
