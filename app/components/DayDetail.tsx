'use client';

import { useEffect, useState, useRef } from 'react';
import { CalendarEvent } from '@/app/types/calendar';
import { getCalendarService } from '@/app/services';
import { X, Plus } from 'lucide-react';
import EventBlock from './EventBlock';

interface DayDetailProps {
  date: string;
  onClose: () => void;
  onEventClick: (event: CalendarEvent) => void;
  onCreateEvent: () => void;
}

const HOUR_HEIGHT = 64;
const HOUR_LABELS = Array.from({ length: 18 }, (_, i) => {
  const hour = 6 + i;
  return hour;
});

export default function DayDetail({
  date,
  onClose,
  onEventClick,
  onCreateEvent,
}: DayDetailProps) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      const service = getCalendarService();
      const dayEvents = await service.getEventsByDay(date);
      setEvents(dayEvents);
      setLoading(false);

      // Scroll a las 8:00
      setTimeout(() => {
        if (scrollRef.current) {
          const scrollPosition = 2 * HOUR_HEIGHT;
          scrollRef.current.scrollTop = scrollPosition;
        }
      }, 100);
    };

    loadEvents();
  }, [date]);

  const dateObj = new Date(date);
  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dayName = dateObj.toLocaleDateString('es-ES', { weekday: 'long' });
  const dayNum = dateObj.getDate();

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/30 overlay-enter z-50" onClick={onClose} />
    );
  }

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/30 overlay-enter z-50" onClick={onClose} />

      {/* Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 bg-[var(--surface)] rounded-t-3xl shadow-2xl z-50 sheet-enter flex flex-col max-h-[92dvh]">
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-9 h-1 rounded-full bg-[var(--border-2)]" />
        </div>

        {/* Header */}
        <div className="px-4 pt-2 pb-4 border-b border-[var(--border)]">
          <div className="flex items-baseline justify-between mb-2">
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              {dayNum}
            </h2>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-[var(--surface-2)] active:bg-[var(--surface-2)] transition-colors">
              <X size={20} />
            </button>
          </div>
          <p className="text-xs uppercase tracking-widest text-[var(--text-3)]">
            {dayName.charAt(0).toUpperCase() + dayName.slice(1)}, {monthNames[dateObj.getMonth()]}
          </p>
        </div>

        {/* Timeline */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto sheet-scroll">
          <div className="flex">
            {/* Hour labels */}
            <div className="w-12 flex-shrink-0 border-r border-[var(--border)] bg-[var(--surface-2)]">
              {HOUR_LABELS.map((hour) => (
                <div
                  key={hour}
                  className="h-16 flex items-start justify-center pt-1 text-xs text-[var(--text-3)] font-semibold uppercase tracking-wider"
                >
                  {hour}h
                </div>
              ))}
            </div>

            {/* Events area */}
            <div className="flex-1 relative border-l border-[var(--border)]">
              {/* Hour lines */}
              {HOUR_LABELS.map((hour) => (
                <div key={`line-${hour}`} className="absolute w-full border-b border-[var(--border)] pointer-events-none" style={{ height: `${HOUR_HEIGHT}px` }} />
              ))}

              {/* Event blocks */}
              <div className="relative" style={{ minHeight: `${HOUR_LABELS.length * HOUR_HEIGHT}px` }}>
                {events.map((event) => (
                  <EventBlock key={event.id} event={event} onClick={() => onEventClick(event)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Safe area */}
        <div className="flex-shrink-0 border-t border-[var(--border)] p-4" style={{ paddingBottom: `calc(16px + env(safe-area-inset-bottom, 0px))` }}>
          <button
            onClick={onCreateEvent}
            className="w-full py-3 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold active:opacity-80 transition-opacity flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Nuevo evento
          </button>
        </div>
      </div>
    </>
  );
}

