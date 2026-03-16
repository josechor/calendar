'use client';

import { CalendarEvent } from '@/app/types/calendar';

interface EventBlockProps {
  event: CalendarEvent;
  onClick: () => void;
}

const HOUR_HEIGHT = 64; // píxeles por hora
const TIMELINE_START_HOUR = 6; // comienza a las 6:00

function getEventPosition(startTime: string, endTime: string) {
  const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const startMinutes = timeToMinutes(startTime);
  const endMinutes = timeToMinutes(endTime);
  const startOfDay = TIMELINE_START_HOUR * 60;

  const top = Math.max(0, startMinutes - startOfDay);
  const duration = endMinutes - startMinutes;

  const pxPerMinute = HOUR_HEIGHT / 60;

  return {
    top: top * pxPerMinute,
    height: Math.max(32, duration * pxPerMinute),
  };
}

function getCategoryClass(category: string): string {
  const categoryMap: Record<string, string> = {
    work: 'ev-work',
    personal: 'ev-personal',
    health: 'ev-health',
    social: 'ev-social',
    travel: 'ev-travel',
    other: 'ev-other',
  };
  return categoryMap[category] || 'ev-other';
}

export default function EventBlock({ event, onClick }: EventBlockProps) {
  const { top, height } = getEventPosition(event.startTime, event.endTime);
  const showTime = height >= 36;

  return (
    <div
      onClick={onClick}
      className={`absolute left-1 right-1 rounded-lg p-2.5 cursor-pointer transition-all hover:shadow-md ${
        getCategoryClass(event.category)
      }`}
      style={{
        top: `${top}px`,
        height: `${height}px`,
      }}
    >
      <div className="text-xs font-semibold truncate">{event.title}</div>
      {showTime && (
        <div className="text-xs opacity-70 truncate">
          {event.startTime}
        </div>
      )}
    </div>
  );
}
