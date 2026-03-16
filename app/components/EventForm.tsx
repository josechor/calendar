'use client';

import { useState } from 'react';
import { CalendarEvent, EventCategory, CATEGORY_LABELS } from '@/app/types/calendar';
import { X, Check } from 'lucide-react';

interface EventFormProps {
  initialEvent?: CalendarEvent;
  defaultDate: string;
  onSubmit: (event: Omit<CalendarEvent, 'id'> | CalendarEvent) => void;
  onCancel: () => void;
  isEditing?: boolean;
}

const CATEGORIES = Object.entries(CATEGORY_LABELS).map(([key, label]) => ({
  value: key as EventCategory,
  label,
}));

export default function EventForm({
  initialEvent,
  defaultDate,
  onSubmit,
  onCancel,
  isEditing = false,
}: EventFormProps) {
  const [formData, setFormData] = useState({
    title: initialEvent?.title || '',
    description: initialEvent?.description || '',
    date: initialEvent?.date || defaultDate,
    startTime: initialEvent?.startTime || '09:00',
    endTime: initialEvent?.endTime || '10:00',
    category: initialEvent?.category || EventCategory.PERSONAL,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'El título es requerido';
    }

    if (formData.startTime >= formData.endTime) {
      newErrors.endTime = 'La hora debe ser posterior';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const eventData = {
      ...formData,
      userId: 'user-1',
    };

    if (isEditing && initialEvent) {
      onSubmit({
        ...eventData,
        id: initialEvent.id,
      });
    } else {
      onSubmit(eventData);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/30 overlay-enter z-50" onClick={onCancel} />

      <div className="fixed bottom-0 left-0 right-0 bg-[var(--surface)] rounded-t-3xl shadow-2xl z-50 sheet-enter flex flex-col max-h-[95dvh]">
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-9 h-1 rounded-full bg-[var(--border-2)]" />
        </div>

        {/* Header */}
        <div className="px-4 pt-2 pb-4 border-b border-[var(--border)]">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              {isEditing ? 'Editar evento' : 'Nuevo evento'}
            </h2>
            <button
              onClick={onCancel}
              className="p-2 rounded-lg hover:bg-[var(--surface-2)] active:bg-[var(--surface-2)] transition-colors"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto sheet-scroll px-4 py-4 space-y-4">
          {/* Título */}
          <div>
            <label className="form-label">Título *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`form-input ${
                errors.title ? 'border-red-500' : ''
              }`}
              placeholder="Ej: Reunión importante"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          {/* Descripción */}
          <div>
            <label className="form-label">Descripción</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="form-input"
              placeholder="Añade detalles..."
            />
          </div>

          {/* Fecha */}
          <div>
            <label className="form-label">Fecha *</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="form-input"
            />
          </div>

          {/* Horas */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Inicio *</label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Fin *</label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className={`form-input ${
                  errors.endTime ? 'border-red-500' : ''
                }`}
              />
              {errors.endTime && (
                <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>
              )}
            </div>
          </div>

          {/* Categoría - Pills */}
          <div>
            <label className="form-label">Categoría *</label>
            <div className="category-pills">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat.value })}
                  className={`category-pill ${
                    formData.category === cat.value ? `active ${cat.value}` : ''
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Actions - Safe area */}
        <div className="flex-shrink-0 border-t border-[var(--border)] p-4 space-y-2" style={{ paddingBottom: `calc(16px + env(safe-area-inset-bottom, 0px))` }}>
          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold active:opacity-80 transition-opacity flex items-center justify-center gap-2"
          >
            <Check size={18} />
            {isEditing ? 'Actualizar' : 'Crear'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-3 rounded-xl border-1.5 border-[var(--border-2)] text-[var(--text)] text-sm font-semibold active:bg-[var(--surface-2)] transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </>
  );
}
