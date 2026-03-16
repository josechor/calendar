import { CalendarEvent, EventCategory } from '@/app/types/calendar';
import { ICalendarService } from './CalendarService';

const STORAGE_KEY = 'calendar_events';
const DEFAULT_USER_ID = 'user-1';

// Datos seed iniciales para demo (marzo 2026)
const SEED_EVENTS: CalendarEvent[] = [
  {
    id: 'event-1',
    title: 'Reunión de trabajo',
    description: 'Reunión importante con el equipo de desarrollo',
    date: '2026-03-02',
    startTime: '09:00',
    endTime: '10:30',
    category: EventCategory.WORK,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-2',
    title: 'Cita médica',
    description: 'Revisión anual con el médico',
    date: '2026-03-05',
    startTime: '14:00',
    endTime: '15:00',
    category: EventCategory.HEALTH,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-3',
    title: 'Cena con amigos',
    description: 'Cena en el restaurante italiano',
    date: '2026-03-07',
    startTime: '20:00',
    endTime: '23:00',
    category: EventCategory.SOCIAL,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-4',
    title: 'Proyecto home office',
    description: 'Trabajo en proyecto personal desde casa',
    date: '2026-03-10',
    startTime: '10:00',
    endTime: '12:00',
    category: EventCategory.PERSONAL,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-5',
    title: 'Viaje a Barcelona',
    description: 'Fin de semana en Barcelona',
    date: '2026-03-14',
    startTime: '08:00',
    endTime: '22:00',
    category: EventCategory.TRAVEL,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-6',
    title: 'Presentación cliente',
    description: 'Presentación del proyecto al cliente',
    date: '2026-03-16',
    startTime: '11:00',
    endTime: '12:30',
    category: EventCategory.WORK,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-7',
    title: 'Gym',
    description: 'Sesión de entrenamiento',
    date: '2026-03-18',
    startTime: '18:00',
    endTime: '19:30',
    category: EventCategory.HEALTH,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-8',
    title: 'Compras',
    description: 'Compra de compras de la semana',
    date: '2026-03-20',
    startTime: '17:00',
    endTime: '18:30',
    category: EventCategory.PERSONAL,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-9',
    title: 'Videollamada importante',
    description: 'Reunión virtual con el director',
    date: '2026-03-23',
    startTime: '15:00',
    endTime: '16:00',
    category: EventCategory.WORK,
    userId: DEFAULT_USER_ID,
  },
  {
    id: 'event-10',
    title: 'Cine',
    description: 'Película nueva en el cine',
    date: '2026-03-28',
    startTime: '19:30',
    endTime: '21:45',
    category: EventCategory.SOCIAL,
    userId: DEFAULT_USER_ID,
  },
];

export class MockCalendarService implements ICalendarService {
  private events: CalendarEvent[] = [];

  constructor() {
    // this.initializeData();
  }

  private initializeData(): void {
    if (typeof window === 'undefined') return; // No localStorage en servidor

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        this.events = JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing stored events:', error);
        this.events = [...SEED_EVENTS];
        this.saveToStorage();
      }
    } else {
      this.events = [...SEED_EVENTS];
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.events));
  }

  async getEventsByMonth(year: number, month: number): Promise<CalendarEvent[]> {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    return this.events.filter((event) => {
      const eventDate = new Date(event.date);
      return eventDate >= startDate && eventDate <= endDate;
    });
  }

  async getEventsByDay(date: string): Promise<CalendarEvent[]> {
    return this.events
      .filter((event) => event.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }

  async getEventById(id: string): Promise<CalendarEvent | null> {
    return this.events.find((event) => event.id === id) || null;
  }

  async createEvent(event: Omit<CalendarEvent, 'id'>): Promise<CalendarEvent> {
    const newEvent: CalendarEvent = {
      ...event,
      id: this.generateId(),
    };
    this.events.push(newEvent);
    this.saveToStorage();
    return newEvent;
  }

  async updateEvent(event: CalendarEvent): Promise<CalendarEvent> {
    const index = this.events.findIndex((e) => e.id === event.id);
    if (index === -1) {
      throw new Error(`Event with id ${event.id} not found`);
    }
    this.events[index] = event;
    this.saveToStorage();
    return event;
  }

  async deleteEvent(id: string): Promise<void> {
    const index = this.events.findIndex((e) => e.id === id);
    if (index === -1) {
      throw new Error(`Event with id ${id} not found`);
    }
    this.events.splice(index, 1);
    this.saveToStorage();
  }

  private generateId(): string {
    return `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
