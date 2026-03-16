import { CalendarEvent } from '@/app/types/calendar';

export interface ICalendarService {
  getEventsByMonth(year: number, month: number): Promise<CalendarEvent[]>;
  getEventsByDay(date: string): Promise<CalendarEvent[]>;
  getEventById(id: string): Promise<CalendarEvent | null>;
  createEvent(event: Omit<CalendarEvent, 'id'>): Promise<CalendarEvent>;
  updateEvent(event: CalendarEvent): Promise<CalendarEvent>;
  deleteEvent(id: string): Promise<void>;
}
