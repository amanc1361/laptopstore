export function SelectMark({ className = '' }: { className?: string }) {
  return <span className={`select-mark ${className}`.trim()} aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path className="select-monogram" d="M33.5 14.8c-2.5-2.1-5.7-3.2-9.4-3.2-5.8 0-9.5 2.7-9.5 6.8 0 4.2 3.4 5.8 9.6 6.7 6.1.9 9.3 2.5 9.3 6.5 0 4.2-4 7-9.8 7-4 0-7.4-1.2-10.2-3.8"/><circle className="select-dot" cx="36" cy="11.5" r="3"/></svg></span>;
}
