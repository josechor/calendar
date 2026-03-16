import { ICalendarService } from './CalendarService';
import { MockCalendarService } from './MockCalendarService';

// Instancia global del servicio
// En el futuro, aquí se puede cambiar entre MockCalendarService y ApiCalendarService
let calendarService: ICalendarService | null = null;

export function getCalendarService(): ICalendarService {
  if (!calendarService) {
    calendarService = new MockCalendarService();
  }
  return calendarService;
}

export type { ICalendarService };
