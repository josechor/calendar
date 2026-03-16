'use client';

import { useState, useEffect } from 'react';
import { CalendarEvent } from '@/app/types/calendar';
import { getCalendarService } from '@/app/services';
import Calendar from './components/Calendar';
import CalendarHeader from './components/CalendarHeader';
import DayDetail from './components/DayDetail';
import EventDetailModal from './components/EventDetailModal';
import EventForm from './components/EventForm';
import { Plus } from 'lucide-react';

type ModalState = 'none' | 'event-detail' | 'event-form' | 'day-detail';

export default function Home() {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(3);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [modalState, setModalState] = useState<ModalState>('none');
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const service = getCalendarService();

  // Inicializar con el día de hoy
  useEffect(() => {
    const today = new Date();
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth() + 1);
  }, []);

  const handlePrevMonth = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDayClick = (date: string) => {
    setSelectedDate(date);
    setModalState('day-detail');
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setModalState('event-detail');
  };

  const handleCreateEventClick = () => {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    setSelectedDate(todayStr);
    setEditingEvent(null);
    setModalState('event-form');
  };

  const handleEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    setModalState('event-form');
  };

  const handleDeleteEvent = async (id: string) => {
    try {
      await service.deleteEvent(id);
      setRefreshKey((prev) => prev + 1);
      setModalState('none');
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const handleSaveEvent = async (eventData: Omit<CalendarEvent, 'id'> | CalendarEvent) => {
    try {
      if ('id' in eventData) {
        await service.updateEvent(eventData);
      } else {
        await service.createEvent(eventData);
      }
      setRefreshKey((prev) => prev + 1);
      setModalState('none');
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  const handleCloseModal = () => {
    setModalState('none');
    setSelectedEvent(null);
    setEditingEvent(null);
    setSelectedDate(null);
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <div className="relative w-full h-full flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 px-4 pt-4 pb-2">
          <div className="mb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--text-3)] mb-3">
              Tu agenda compartida
            </p>
            <CalendarHeader
              year={currentYear}
              month={currentMonth}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 overflow-y-auto px-2 pb-32">
          <Calendar
            key={refreshKey}
            year={currentYear}
            month={currentMonth}
            onDayClick={handleDayClick}
          />
        </div>
      </div>

      {/* FAB Button */}
      {modalState === 'none' && (
        <button
          onClick={handleCreateEventClick}
          className="fab"
          aria-label="Crear nuevo evento"
        >
          <Plus size={24} color="#fff" />
        </button>
      )}

      {/* Modals */}
      {modalState === 'day-detail' && selectedDate && (
        <DayDetail
          date={selectedDate}
          onClose={handleCloseModal}
          onEventClick={handleEventClick}
          onCreateEvent={handleCreateEventClick}
        />
      )}

      {modalState === 'event-detail' && selectedEvent && (
        <EventDetailModal
          event={selectedEvent}
          onClose={handleCloseModal}
          onEdit={handleEditEvent}
          onDelete={handleDeleteEvent}
        />
      )}

      {modalState === 'event-form' && selectedDate && (
        <EventForm
          initialEvent={editingEvent || undefined}
          defaultDate={editingEvent?.date || selectedDate}
          onSubmit={handleSaveEvent}
          onCancel={handleCloseModal}
          isEditing={!!editingEvent}
        />
      )}
    </div>
  );
}
