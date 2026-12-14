# Zasady współpracy w repozytorium

Aby uniknąć konfliktów podczas pracy zespołowej, trzymamy się poniższego schematu.

## 1. Fork i klonowanie

1. Kliknij przycisk **Fork** w prawym górnym rogu głównego repozytorium `AbyssEyes/niezbednik-studenta`.
2. Sklonuj **swój** fork na dysk:
   ```bash
   git clone https://github.com/<twoj-nick>/niezbednik-studenta.git
   cd niezbednik-studenta
   ```
3. Dodaj główne repozytorium jako `upstream`, żeby łatwo pobierać aktualizacje:
   ```bash
   git remote add upstream https://github.com/AbyssEyes/niezbednik-studenta.git
   ```

## 2. Gałęzie robocze

Nie wprowadzamy zmian bezpośrednio na gałęzi `main`. Dla każdego zadania tworzymy osobną gałąź:

```bash
git checkout -b feature/nazwa-zadania
```

Przykłady nazw gałęzi:
- `feature/kalkulator-ocen`
- `feature/lista-zadan`
- `feature/timer-nauki`

## 3. Zasady tworzenia commitów

- Wpisuj krótkie, konkretne opisy zmian (maksymalnie 72 znaki w pierwszej linii).
- Pisz komunikaty w trybie rozkazującym (np. `add grades calculator layout`, `fix localStorage key`).
- Dziel większe zadanie na 2–3 mniejsze commity zamiast jednego zbiorczego.

## 4. Pull Requesty (PR)

Po wypchnięciu gałęzi na swój fork (`git push -u origin feature/nazwa-zadania`) utwórz Pull Request do gałęzi `main` głównego repozytorium.

Każdy Pull Request musi zawierać:
1. Tytuł opisujący wprowadzone zmiany.
2. Krótki opis wykonanych prac.
3. Link do odpowiadającej karty na Trello.
4. Informację o ewentualnych problemach lub ograniczeniach.

Pull Requesty sprawdza i scala kierownik projektu.
