'use client';

import { CalendarEvent, CATEGORY_LABELS, EventCategory } from '@/app/types/calendar';
import { X, Edit2, Trash2, Clock, Calendar } from 'lucide-react';

interface EventDetailModalProps {
  event: CalendarEvent;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
}

const CATEGORY_DOTS: Record<string, string> = {
  work: 'cat-work',
  personal: 'cat-personal',
  health: 'cat-health',
  social: 'cat-social',
  travel: 'cat-travel',
  other: 'cat-other',
};

export default function EventDetailModal({
  event,
  onClose,
  onEdit,
  onDelete,
}: EventDetailModalProps) {
  const handleDelete = () => {
    if (confirm('¿Estás seguro de que deseas eliminar este evento?')) {
      onDelete(event.id);
      onClose();
    }
  };

  const formattedDate = new Date(event.date).toLocaleDateString('es-ES', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <>
      <div className="fixed inset-0 bg-black/30 overlay-enter z-50" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 bg-[var(--surface)] rounded-t-3xl shadow-2xl z-50 sheet-enter flex flex-col max-h-[88dvh]">
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-9 h-1 rounded-full bg-[var(--border-2)]" />
        </div>

        {/* Header */}
        <div className="px-4 pt-2 pb-4 border-b border-[var(--border)]">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                {event.title}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className={`w-2.5 h-2.5 rounded-full ${CATEGORY_DOTS[event.category]}`} />
                <span className="text-xs uppercase tracking-widest text-[var(--text-3)]">
                  {CATEGORY_LABELS[event.category as EventCategory]}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 rounded-lg hover:bg-[var(--surface-2)] active:bg-[var(--surface-2)] transition-colors"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto sheet-scroll px-4 py-4 space-y-4">
          {/* Descripción */}
          {event.description && (
            <div>
              <p className="text-sm leading-relaxed text-[var(--text)]">
                {event.description}
              </p>
            </div>
          )}

          {/* Fecha y Hora - Pills */}
          <div className="grid grid-cols-2 gap-3">
            {/* Fecha */}
            <div className="bg-[var(--surface-2)] rounded-xl p-3 flex items-center gap-2">
              <Calendar size={18} className="flex-shrink-0 text-[var(--accent)]" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--text-3)] leading-none mb-1">
                  Fecha
                </p>
                <p className="text-sm font-semibold text-[var(--text)]">{formattedDate}</p>
              </div>
            </div>

            {/* Hora */}
            <div className="bg-[var(--surface-2)] rounded-xl p-3 flex items-center gap-2">
              <Clock size={18} className="flex-shrink-0 text-[var(--accent)]" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--text-3)] leading-none mb-1">
                  Hora
                </p>
                <p className="text-sm font-semibold text-[var(--text)]">
                  {event.startTime} · {event.endTime}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions - Safe area */}
        <div className="flex-shrink-0 border-t border-[var(--border)] p-4 space-y-2" style={{ paddingBottom: `calc(16px + env(safe-area-inset-bottom, 0px))` }}>
          <button
            onClick={() => onEdit(event)}
            className="w-full py-3 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold active:opacity-80 transition-opacity flex items-center justify-center gap-2"
          >
            <Edit2 size={18} />
            Editar
          </button>
          <button
            onClick={handleDelete}
            className="w-full py-3 rounded-xl border-1.5 border-[var(--border-2)] text-[var(--text)] text-sm font-semibold active:bg-[var(--surface-2)] transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 size={18} />
            Eliminar
          </button>
        </div>
      </div>
    </>
  );
}
