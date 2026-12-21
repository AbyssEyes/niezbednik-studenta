const SESSIONS_KEY = 'sesje_studenta';

const STUDY_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

const timeDisplay = document.getElementById('time-display');
const modeLabel = document.getElementById('mode-label');
const sessionsEl = document.getElementById('sessions-count');
const studyBtn = document.getElementById('mode-study');
const breakBtn = document.getElementById('mode-break');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

let currentMode = 'study';
let remaining = STUDY_SECONDS;
let intervalId = null;
let completedSessions = Number(localStorage.getItem(SESSIONS_KEY) || 0);

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateView() {
  timeDisplay.textContent = formatTime(remaining);
  modeLabel.textContent = currentMode === 'study' ? 'Nauka' : 'Przerwa';
  sessionsEl.textContent = completedSessions;
}

function stopTimer() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function switchMode(mode) {
  stopTimer();
  currentMode = mode;
  remaining = mode === 'study' ? STUDY_SECONDS : BREAK_SECONDS;
  studyBtn.className = mode === 'study' ? 'btn' : 'btn btn-secondary';
  breakBtn.className = mode === 'break' ? 'btn' : 'btn btn-secondary';
  updateView();
}

startBtn.addEventListener('click', () => {
  if (intervalId !== null) return;

  intervalId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      stopTimer();
      remaining = 0;
      if (currentMode === 'study') {
        completedSessions += 1;
        localStorage.setItem(SESSIONS_KEY, String(completedSessions));
      }
      updateView();
      alert(currentMode === 'study' ? 'Koniec bloku nauki. Czas na przerwę.' : 'Koniec przerwy.');
      return;
    }
    updateView();
  }, 1000);
});

pauseBtn.addEventListener('click', stopTimer);

resetBtn.addEventListener('click', () => {
  stopTimer();
  remaining = currentMode === 'study' ? STUDY_SECONDS : BREAK_SECONDS;
  updateView();
});

studyBtn.addEventListener('click', () => switchMode('study'));
breakBtn.addEventListener('click', () => switchMode('break'));

updateView();
