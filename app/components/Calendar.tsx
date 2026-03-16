'use client';

import { useEffect, useState } from 'react';
import { CalendarEvent } from '@/app/types/calendar';
import { getCalendarService } from '@/app/services';
import DayCell from './DayCell';

interface CalendarProps {
  year: number;
  month: number;
  onDayClick: (date: string) => void;
}

const DAY_NAMES = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

export default function Calendar({ year, month, onDayClick }: CalendarProps) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      const service = getCalendarService();
      const monthEvents = await service.getEventsByMonth(year, month);
      setEvents(monthEvents);
      setLoading(false);
    };

    loadEvents();
  }, [year, month]);

  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const daysInMonth = lastDay.getDate();
  const firstDayOfWeek = firstDay.getDay();
  const adjustedFirstDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

  const days: Array<{ date: string | null; dayNumber: number; isCurrentMonth: boolean }> = [];

  const prevLastDay = new Date(year, month - 1, 0).getDate();
  for (let i = adjustedFirstDay - 1; i >= 0; i--) {
    days.push({
      date: null,
      dayNumber: prevLastDay - i,
      isCurrentMonth: false,
    });
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    days.push({
      date: dateStr,
      dayNumber: i,
      isCurrentMonth: true,
    });
  }

  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      date: null,
      dayNumber: i,
      isCurrentMonth: false,
    });
  }

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const eventsByDate: Record<string, CalendarEvent[]> = {};
  events.forEach((event) => {
    if (!eventsByDate[event.date]) {
      eventsByDate[event.date] = [];
    }
    eventsByDate[event.date].push(event);
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-[var(--text-3)] text-sm">Cargando eventos...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Day names */}
      <div className="cal-grid mb-3">
        {DAY_NAMES.map((dayName) => (
          <div key={dayName} className="text-center text-xs uppercase tracking-widest text-[var(--text-3)] font-semibold py-2">
            {dayName}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="cal-grid">
        {days.map((day, index) => (
          <DayCell
            key={index}
            date={day.date}
            dayNumber={day.dayNumber}
            isCurrentMonth={day.isCurrentMonth}
            isToday={day.date === todayStr}
            events={day.date ? eventsByDate[day.date] || [] : []}
            onClick={() => {
              if (day.date && day.isCurrentMonth) {
                onDayClick(day.date);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}

