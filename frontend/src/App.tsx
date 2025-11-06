import React, { useState } from 'react';
import Calendar from './components/Calendar';
import './App.css';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    console.log('Wybrana data:', date);
    // Tu kandydat powinien dodać logikę wyświetlania wydarzeń
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Kalendarz Szkolny</h1>
      </header>
      <main className="App-main">
        <div className="calendar-section">
          <Calendar onDateClick={handleDateClick} />
        </div>
        {selectedDate && (
          <div className="selected-date-info">
            <h3>Wybrana data: {selectedDate.toLocaleDateString('pl-PL')}</h3>
            <p className="instruction">
              Zadanie: Dodaj tutaj komponent EventsList, który będzie wyświetlał
              wydarzenia z wybranego dnia pobrane z backendu.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
