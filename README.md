# Zadanie rekrutacyjne - Kalendarz z wydarzeniami

## Opis projektu
To jest aplikacja kalendarza z możliwością zarządzania wydarzeniami. Projekt składa się z:
- **Backend**: NestJS z MongoDB
- **Frontend**: React z TypeScript

## Wymagania systemowe
- Node.js v18+
- MongoDB (lokalnie zainstalowane i uruchomione)
- npm lub yarn

## Instalacja i uruchomienie

### 1. Instalacja MongoDB
Upewnij się, że MongoDB jest zainstalowane i działa lokalnie na porcie 27017.

```bash
# Windows - użyj MongoDB Community Server
# MacOS
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 2. Instalacja zależności

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Uruchomienie aplikacji

Otwórz dwa terminale:

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```
Backend będzie dostępny na: http://localhost:3001

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Frontend będzie dostępny na: http://localhost:3000

## Zadanie do wykonania

### Część 1: Model danych i API (Backend)

1. **Stwórz schemat MongoDB dla wydarzeń** w katalogu `backend/src/events/schemas/`:
   - `title` (string, wymagane) - tytuł wydarzenia
   - `type` (enum: 'lesson' | 'holiday', wymagane) - typ wydarzenia
   - `date` (Date, wymagane) - data wydarzenia
   - `startTime` (string, opcjonalne dla lekcji) - godzina rozpoczęcia
   - `endTime` (string, opcjonalne dla lekcji) - godzina zakończenia
   - `description` (string, opcjonalne) - opis wydarzenia
   - `subject` (string, opcjonalne dla lekcji) - przedmiot
   - `teacher` (string, opcjonalne dla lekcji) - nauczyciel

2. **Zaimplementuj moduł Events** (`backend/src/events/`):
   - Stwórz `EventsModule`, `EventsController`, `EventsService`
   - Zaimplementuj wszystkie operacje CRUD:
     - `GET /events` - pobierz wszystkie wydarzenia
     - `GET /events/:id` - pobierz pojedyncze wydarzenie
     - `GET /events/date/:date` - pobierz wydarzenia z konkretnego dnia
     - `POST /events` - dodaj nowe wydarzenie
     - `PUT /events/:id` - zaktualizuj wydarzenie
     - `DELETE /events/:id` - usuń wydarzenie

3. **Dodaj walidację danych** używając class-validator

### Część 2: Interfejs użytkownika (Frontend)

1. **Rozbuduj komponent kalendarza** (`frontend/src/components/Calendar.tsx`):
   - Dodaj możliwość klikania w dni kalendarza
   - Oznacz dni z wydarzeniami (różne kolory dla lekcji i dni wolnych)
   - Dodaj nawigację między miesiącami

2. **Stwórz komponent listy wydarzeń** (`frontend/src/components/EventsList.tsx`):
   - Wyświetlaj listę wydarzeń po kliknięciu w dzień
   - Pogrupuj wydarzenia po typie
   - Dla lekcji wyświetl: przedmiot, nauczyciel, godziny
   - Dla dni wolnych wyświetl: nazwę święta/wolnego

3. **Zaimplementuj formularz dodawania/edycji wydarzeń** (`frontend/src/components/EventForm.tsx`):
   - Formularz powinien się dostosowywać do typu wydarzenia
   - Dla lekcji: pola na przedmiot, nauczyciela, godziny
   - Dla dni wolnych: tylko nazwa i opis
   - Walidacja formularza

4. **Dodaj funkcjonalność usuwania wydarzeń**:
   - Przycisk usuwania przy każdym wydarzeniu
   - Potwierdzenie przed usunięciem

5. **Połącz frontend z backendem**:
   - Użyj fetch API lub axios
   - Obsłuż stany ładowania i błędów
   - Odświeżaj dane po każdej operacji CRUD

### Część 3: Stylowanie i UX

1. **Popraw wygląd kalendarza**:
   - Dodaj responsywność
   - Użyj czytelnych kolorów i ikon
   - Dodaj animacje przejść

2. **Dodaj powiadomienia**:
   - Sukces po dodaniu/edycji/usunięciu wydarzenia
   - Komunikaty o błędach

### Część 4: Dokumentacja

1. **Nagraj krótkie wideo (2-3 minuty)** prezentujące:
   - Dodawanie lekcji (z wszystkimi polami)
   - Dodawanie dnia wolnego
   - Edycję istniejącego wydarzenia
   - Usuwanie wydarzenia
   - Nawigację po kalendarzu
   - Pokazanie kolekcji w MongoDB (użyj MongoDB Compass lub terminala)

2. **Wyeksportuj przykładową kolekcję danych** z MongoDB:
   ```bash
   mongoexport --collection=events --db=calendar-app --out=sample-data.json
   ```

## Kryteria oceny

1. **Funkcjonalność** (40%)
   - Wszystkie operacje CRUD działają poprawnie
   - Dane są zapisywane w MongoDB
   - Frontend komunikuje się z backendem

2. **Jakość kodu** (30%)
   - Czytelna struktura projektu
   - Użycie TypeScript
   - Obsługa błędów
   - Walidacja danych

3. **UI/UX** (20%)
   - Intuicyjny interfejs
   - Responsywność
   - Estetyczny wygląd

4. **Dokumentacja i prezentacja** (10%)
   - Jakość nagrania
   - Kompletność prezentacji funkcjonalności

## Wskazówki

- Możesz użyć dodatkowych bibliotek UI (np. Material-UI, Ant Design)
- Dla kalendarza możesz użyć biblioteki react-calendar lub zbudować własny
- Dodaj loading states podczas pobierania danych
- Użyj zmiennych środowiskowych dla konfiguracji

## Dodatkowe punkty (opcjonalne)

- Filtrowanie wydarzeń po typie
- Wyszukiwanie wydarzeń
- Eksport kalendarza do PDF
- Widok tygodniowy/dzienny
- Powtarzające się wydarzenia
- Kategorie/tagi dla wydarzeń

## Struktura projektu do uzupełnienia

```
calendar-app/
├── backend/
│   ├── src/
│   │   ├── events/           # DO STWORZENIA
│   │   │   ├── dto/          # Data Transfer Objects
│   │   │   ├── schemas/      # MongoDB schemas
│   │   │   ├── events.controller.ts
│   │   │   ├── events.service.ts
│   │   │   └── events.module.ts
│   │   ├── app.module.ts     # ✓ Skonfigurowany
│   │   └── main.ts           # ✓ Skonfigurowany
│   └── .env                  # ✓ Utworzony
├── frontend/
│   ├── src/
│   │   ├── components/       # DO ROZBUDOWANIA
│   │   │   ├── Calendar.tsx  # Podstawowy kalendarz (do rozbudowania)
│   │   │   ├── EventsList.tsx # DO STWORZENIA
│   │   │   └── EventForm.tsx  # DO STWORZENIA
│   │   ├── services/         # DO STWORZENIA
│   │   │   └── api.ts        # Komunikacja z backendem
│   │   └── App.tsx           # ✓ Główny komponent
│   └── package.json          # ✓ Utworzony
└── README.md                 # Ten plik

```

## Termin oddania
Prześlij link do repozytorium wraz z nagraniem w ciągu 7 dni od otrzymania zadania.

Powodzenia! 🚀