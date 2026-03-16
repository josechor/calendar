export enum EventCategory {
  WORK = 'work',
  PERSONAL = 'personal',
  HEALTH = 'health',
  SOCIAL = 'social',
  TRAVEL = 'travel',
  OTHER = 'other',
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  category: EventCategory;
  userId: string;
}

export const CATEGORY_COLORS: Record<EventCategory, { bg: string; border: string; text: string; dot: string }> = {
  [EventCategory.WORK]: {
    bg: 'bg-red-100',
    border: 'border-red-400',
    text: 'text-red-900',
    dot: 'bg-red-500',
  },
  [EventCategory.PERSONAL]: {
    bg: 'bg-blue-100',
    border: 'border-blue-400',
    text: 'text-blue-900',
    dot: 'bg-blue-500',
  },
  [EventCategory.HEALTH]: {
    bg: 'bg-green-100',
    border: 'border-green-400',
    text: 'text-green-900',
    dot: 'bg-green-500',
  },
  [EventCategory.SOCIAL]: {
    bg: 'bg-purple-100',
    border: 'border-purple-400',
    text: 'text-purple-900',
    dot: 'bg-purple-500',
  },
  [EventCategory.TRAVEL]: {
    bg: 'bg-yellow-100',
    border: 'border-yellow-400',
    text: 'text-yellow-900',
    dot: 'bg-yellow-500',
  },
  [EventCategory.OTHER]: {
    bg: 'bg-gray-100',
    border: 'border-gray-400',
    text: 'text-gray-900',
    dot: 'bg-gray-500',
  },
};

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  [EventCategory.WORK]: 'Trabajo',
  [EventCategory.PERSONAL]: 'Personal',
  [EventCategory.HEALTH]: 'Salud',
  [EventCategory.SOCIAL]: 'Social',
  [EventCategory.TRAVEL]: 'Viaje',
  [EventCategory.OTHER]: 'Otro',
};
