# Niezbędnik Studenta

Prosta aplikacja webowa dla studentów łącząca trzy podręczne narzędzia w jednym miejscu: kalkulator średniej ocen z punktami ECTS, listę zadań i kolokwiów oraz timer do nauki (Pomodoro).

**Wersja online (GitHub Pages):** https://abysseyes.github.io/niezbednik-studenta/

## Funkcjonalności

- **Strona główna** — przegląd dostępnych modułów i szybka nawigacja.
- **Kalkulator średniej ocen** (`oceny.html`) — dodawanie przedmiotów z oceną i wagą ECTS, automatyczne wyliczanie średniej ważonej.
- **Lista zadań** (`zadania.html`) — zapisywanie kolokwiów, projektów i terminów z zapamiętywaniem stanu w przeglądarce (`localStorage`).
- **Timer nauki** (`timer.html`) — odliczanie sesji nauki i przerw (25 / 5 min) z licznikiem ukończonych bloków.

## Wykorzystane technologie

- HTML5
- CSS3 (responsywny układ Flexbox / Grid)
- JavaScript (ES6+, Web Storage API — `localStorage`)
- GitHub Pages (hosting statyczny)

## Uruchomienie lokalne

Projekt nie wymaga instalacji żadnych zależności ani serwera bazodanowego.

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/AbyssEyes/niezbednik-studenta.git
   cd niezbednik-studenta
   ```
2. Otwórz plik `index.html` bezpośrednio w dowolnej przeglądarce internetowej (lub uruchom lokalny serwer statyczny, np. Live Server w VS Code).

## Skład zespołu (02-Grupa-02)

| Imię i nazwisko | Rola w projekcie | Zakres prac |
|---|---|---|
| **Paweł Kiel** | Kierownik projektu (PM) | Konfiguracja repozytorium, szkielet aplikacji (`index.html`, `style.css`), wdrożenie GitHub Pages, review i scalanie Pull Requestów |
| **Bartłomiej Hinc** | Członek zespołu | Moduł kalkulatora średniej ocen (`oceny.html`, `js/oceny.js`) |
| **Patryk Milczyński** | Członek zespołu | Moduł listy zadań i terminów (`zadania.html`, `js/zadania.js`) |
| **Michał Renusz** | Członek zespołu | Moduł timera nauki (`timer.html`, `js/timer.js`) |
