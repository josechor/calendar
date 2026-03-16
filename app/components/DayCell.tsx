'use client';

import { CalendarEvent, CATEGORY_COLORS } from '@/app/types/calendar';

interface DayCellProps {
  date: string | null;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: CalendarEvent[];
  onClick: () => void;
}

export default function DayCell({
  date,
  dayNumber,
  isCurrentMonth,
  isToday,
  events,
  onClick,
}: DayCellProps) {
  const maxDotsVisible = 4;
  const visibleEvents = events.slice(0, maxDotsVisible);
  const hasMoreEvents = events.length > maxDotsVisible;

  const getCategoryClass = (category: string): string => {
    const categoryMap: Record<string, string> = {
      work: 'cat-work',
      personal: 'cat-personal',
      health: 'cat-health',
      social: 'cat-social',
      travel: 'cat-travel',
      other: 'cat-other',
    };
    return categoryMap[category] || 'cat-other';
  };

  return (
    <div
      onClick={onClick}
      className={`cal-day ${
        !isCurrentMonth ? 'cal-day-outside' : ''
      } ${
        isToday ? 'cal-day-today' : ''
      }`}
    >
      <div className="cal-day-number">{dayNumber}</div>

      {/* Event dots */}
      <div className="cal-day-dots">
        {visibleEvents.map((event) => (
          <div
            key={event.id}
            className={`cal-dot ${getCategoryClass(event.category)}`}
            title={event.title}
          />
        ))}
        {hasMoreEvents && (
          <span className="text-xs leading-none">+{events.length - maxDotsVisible}</span>
        )}
      </div>
    </div>
  );
}
