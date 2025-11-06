# Struktura projektu - wskazówki

## Backend (NestJS)

### 1. Schemat Event (backend/src/events/schemas/event.schema.ts)
```typescript
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EventDocument = Event & Document;

@Schema()
export class Event {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, enum: ['lesson', 'holiday'] })
  type: string;

  @Prop({ required: true })
  date: Date;

  @Prop()
  startTime?: string;

  @Prop()
  endTime?: string;

  @Prop()
  description?: string;

  @Prop()
  subject?: string;

  @Prop()
  teacher?: string;
}

export const EventSchema = SchemaFactory.createForClass(Event);
```

### 2. DTO (backend/src/events/dto/create-event.dto.ts)
```typescript
import { IsString, IsEnum, IsDateString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateEventDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsEnum(['lesson', 'holiday'])
  type: string;

  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsOptional()
  @IsString()
  startTime?: string;

  @IsOptional()
  @IsString()
  endTime?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  subject?: string;

  @IsOptional()
  @IsString()
  teacher?: string;
}
```

## Frontend (React)

### 1. Serwis API (frontend/src/services/api.ts)
```typescript
const API_URL = 'http://localhost:3001';

export interface Event {
  _id?: string;
  title: string;
  type: 'lesson' | 'holiday';
  date: string;
  startTime?: string;
  endTime?: string;
  description?: string;
  subject?: string;
  teacher?: string;
}

export const api = {
  // Pobierz wszystkie wydarzenia
  getEvents: async (): Promise<Event[]> => {
    const response = await fetch(`${API_URL}/events`);
    return response.json();
  },

  // Pobierz wydarzenia z konkretnego dnia
  getEventsByDate: async (date: string): Promise<Event[]> => {
    const response = await fetch(`${API_URL}/events/date/${date}`);
    return response.json();
  },

  // Dodaj wydarzenie
  createEvent: async (event: Omit<Event, '_id'>): Promise<Event> => {
    const response = await fetch(`${API_URL}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    });
    return response.json();
  },

  // Zaktualizuj wydarzenie
  updateEvent: async (id: string, event: Partial<Event>): Promise<Event> => {
    const response = await fetch(`${API_URL}/events/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    });
    return response.json();
  },

  // Usuń wydarzenie
  deleteEvent: async (id: string): Promise<void> => {
    await fetch(`${API_URL}/events/${id}`, {
      method: 'DELETE',
    });
  },
};
```

### 2. Komponent EventsList (frontend/src/components/EventsList.tsx)
```typescript
import React, { useEffect, useState } from 'react';
import { Event, api } from '../services/api';
import './EventsList.css';

interface EventsListProps {
  date: Date;
  onEventEdit?: (event: Event) => void;
}

const EventsList: React.FC<EventsListProps> = ({ date, onEventEdit }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, [date]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const dateString = date.toISOString().split('T')[0];
      const data = await api.getEventsByDate(dateString);
      setEvents(data);
    } catch (error) {
      console.error('Błąd pobierania wydarzeń:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć to wydarzenie?')) {
      try {
        await api.deleteEvent(id);
        fetchEvents();
      } catch (error) {
        console.error('Błąd usuwania wydarzenia:', error);
      }
    }
  };

  // Reszta implementacji...
};
```

### 3. Komponent EventForm (frontend/src/components/EventForm.tsx)
```typescript
import React, { useState } from 'react';
import { Event, api } from '../services/api';
import './EventForm.css';

interface EventFormProps {
  event?: Event;
  date?: Date;
  onSave?: () => void;
  onCancel?: () => void;
}

const EventForm: React.FC<EventFormProps> = ({ event, date, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Event>>({
    title: event?.title || '',
    type: event?.type || 'lesson',
    date: event?.date || date?.toISOString().split('T')[0] || '',
    startTime: event?.startTime || '',
    endTime: event?.endTime || '',
    description: event?.description || '',
    subject: event?.subject || '',
    teacher: event?.teacher || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (event?._id) {
        await api.updateEvent(event._id, formData);
      } else {
        await api.createEvent(formData as Omit<Event, '_id'>);
      }
      onSave?.();
    } catch (error) {
      console.error('Błąd zapisywania wydarzenia:', error);
    }
  };

  // Reszta implementacji...
};
```

## Wskazówki do implementacji

1. **Walidacja**: Pamiętaj o walidacji danych zarówno na frontendzie, jak i backendzie
2. **Loading states**: Dodaj wskaźniki ładowania podczas pobierania danych
3. **Error handling**: Obsłuż błędy i wyświetl odpowiednie komunikaty użytkownikowi
4. **Responsywność**: Upewnij się, że aplikacja działa dobrze na urządzeniach mobilnych
5. **TypeScript**: Wykorzystaj typy TypeScript dla lepszej kontroli typów

## Testowanie

Po zakończeniu implementacji:
1. Sprawdź wszystkie operacje CRUD
2. Przetestuj na różnych przeglądarkach
3. Sprawdź responsywność
4. Upewnij się, że dane są zapisywane w MongoDB
5. Nagraj wideo prezentujące działanie aplikacji