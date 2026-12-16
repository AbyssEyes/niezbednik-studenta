const STORAGE_KEY = 'oceny_studenta';

const form = document.getElementById('grade-form');
const subjectInput = document.getElementById('subject-name');
const gradeSelect = document.getElementById('grade-value');
const ectsInput = document.getElementById('ects-value');
const tableBody = document.getElementById('grades-body');
const avgEl = document.getElementById('weighted-avg');
const ectsEl = document.getElementById('total-ects');

let grades = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function saveGrades() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(grades));
}

function renderGrades() {
  tableBody.innerHTML = '';
  let sumWeighted = 0;
  let sumEcts = 0;

  grades.forEach((item, index) => {
    sumWeighted += item.grade * item.ects;
    sumEcts += item.ects;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.subject}</td>
      <td>${item.grade.toFixed(1)}</td>
      <td>${item.ects}</td>
      <td><button type="button" class="btn btn-danger" data-index="${index}">Usuń</button></td>
    `;
    tableBody.appendChild(tr);
  });

  const avg = sumEcts > 0 ? sumWeighted / sumEcts : 0;
  avgEl.textContent = avg.toFixed(2);
  ectsEl.textContent = sumEcts;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const subject = subjectInput.value.trim();
  const grade = parseFloat(gradeSelect.value);
  const ects = parseInt(ectsInput.value, 10);

  if (!subject || Number.isNaN(grade) || Number.isNaN(ects) || ects <= 0) {
    return;
  }

  grades.push({ subject, grade, ects });
  saveGrades();
  renderGrades();
  form.reset();
  ectsInput.value = 4;
});

tableBody.addEventListener('click', (e) => {
  if (e.target.matches('button[data-index]')) {
    const idx = Number(e.target.getAttribute('data-index'));
    grades.splice(idx, 1);
    saveGrades();
    renderGrades();
  }
});

renderGrades();
