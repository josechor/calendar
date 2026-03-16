'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarHeaderProps {
  year: number;
  month: number;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export default function CalendarHeader({
  year,
  month,
  onPrevMonth,
  onNextMonth,
}: CalendarHeaderProps) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <button
        onClick={onPrevMonth}
        className="flex-shrink-0 w-10 h-10 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text-2)] hover:bg-[var(--surface-2)] active:bg-[var(--surface-2)] transition-colors"
        aria-label="Mes anterior"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex-1 text-center">
        <h1 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
          {MONTH_NAMES[month - 1]}
        </h1>
        <p className="text-xs uppercase tracking-widest text-[var(--text-3)] mt-1">
          {year}
        </p>
      </div>

      <button
        onClick={onNextMonth}
        className="flex-shrink-0 w-10 h-10 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text-2)] hover:bg-[var(--surface-2)] active:bg-[var(--surface-2)] transition-colors"
        aria-label="Próximo mes"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
