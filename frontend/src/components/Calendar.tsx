import React, { useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from 'date-fns';
import { pl } from 'date-fns/locale';
import './Calendar.css';

interface CalendarProps {
  onDateClick?: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ onDateClick }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const renderHeader = () => {
    return (
      <div className="calendar-header">
        <button
          className="nav-button"
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        >
          ←
        </button>
        <h2>{format(currentMonth, 'LLLL yyyy', { locale: pl })}</h2>
        <button
          className="nav-button"
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        >
          →
        </button>
      </div>
    );
  };

  const renderDaysOfWeek = () => {
    const days = ['Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob', 'Niedz'];
    return (
      <div className="days-of-week">
        {days.map((day) => (
          <div key={day} className="day-name">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        days.push(
          <div
            key={day.toString()}
            className={`calendar-day ${
              !isSameMonth(day, monthStart) ? 'disabled' : ''
            } ${isSameDay(day, selectedDate || new Date()) ? 'selected' : ''}`}
            onClick={() => {
              if (isSameMonth(cloneDay, monthStart)) {
                setSelectedDate(cloneDay);
                if (onDateClick) {
                  onDateClick(cloneDay);
                }
              }
            }}
          >
            <span className="day-number">{format(day, 'd')}</span>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="calendar-row">
          {days}
        </div>
      );
      days = [];
    }
    return <div className="calendar-body">{rows}</div>;
  };

  return (
    <div className="calendar-container">
      {renderHeader()}
      {renderDaysOfWeek()}
      {renderCells()}
    </div>
  );
};

export default Calendar;