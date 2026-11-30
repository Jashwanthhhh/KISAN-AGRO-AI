import type { LangMode } from '../types';

interface BilingualTextProps {
  lang: LangMode;
  te: string;
  en: string;
  className?: string;
  enClassName?: string;
  inline?: boolean;
}

export function BilingualText({
  lang,
  te,
  en,
  className = '',
  enClassName = 'text-xs font-normal opacity-80 mt-0.5',
  inline = false,
}: BilingualTextProps) {
  if (lang === 'te') {
    return <span className={className}>{te}</span>;
  }
  if (lang === 'en') {
    return <span className={className}>{en}</span>;
  }
  if (inline) {
    return (
      <span className={className}>
        {te} <span className="opacity-75 font-medium">· {en}</span>
      </span>
    );
  }
  return (
    <span className="block">
      <span className={`block leading-snug ${className}`}>{te}</span>
      <span className={`block leading-snug ${enClassName}`}>{en}</span>
    </span>
  );
}
