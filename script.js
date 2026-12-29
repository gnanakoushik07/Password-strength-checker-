const passwordInput = document.getElementById('password');
const toggleButton = document.getElementById('toggle');
const clearButton = document.getElementById('clear');
const strengthText = document.getElementById('strength');
const scoreText = document.getElementById('score');
const progressBar = document.getElementById('progress-bar');
const strengthNote = document.getElementById('strength-note');
const passedCount = document.getElementById('passed-count');

const rules = {
  length: { element: document.getElementById('length'), test: v => v.length >= 8 },
  long: { element: document.getElementById('long'), test: v => v.length >= 12 },
  upper: { element: document.getElementById('upper'), test: v => /[A-Z]/.test(v) && /[a-z]/.test(v) },
  number: { element: document.getElementById('number'), test: v => /[0-9]/.test(v) },
  special: { element: document.getElementById('special'), test: v => /[^A-Za-z0-9]/.test(v) }
};

toggleButton.addEventListener('click', () => {
  const show = passwordInput.type === 'password';
  passwordInput.type = show ? 'text' : 'password';
  toggleButton.textContent = show ? 'HIDE' : 'SHOW';
  toggleButton.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

function updateStrength() {
  const value = passwordInput.value;
  let points = 0;

  Object.values(rules).forEach(rule => {
    const passed = rule.test(value);
    rule.element.classList.toggle('done', passed);
    rule.element.querySelector('.check-icon').textContent = passed ? '✓' : '○';
    if (passed) points++;
  });

  scoreText.innerHTML = `${points} <small>/ 5</small>`;
  passedCount.textContent = `${points} of 5 passed`;
  progressBar.style.width = `${points * 20}%`;

  if (!value) {
    strengthText.textContent = 'Waiting for input';
    strengthNote.textContent = 'Your strength result will appear here.';
    progressBar.style.background = '#df727e';
  } else if (points <= 2) {
    strengthText.textContent = 'Weak password';
    strengthNote.textContent = 'Add more variety and length to improve it.';
    progressBar.style.background = '#df727e';
  } else if (points <= 4) {
    strengthText.textContent = 'Fair password';
    strengthNote.textContent = 'Good progress. Complete the remaining checks.';
    progressBar.style.background = '#e7bd72';
  } else {
    strengthText.textContent = 'Strong password';
    strengthNote.textContent = 'Great! All five password checks are passed.';
    progressBar.style.background = '#7ce0b1';
  }
}

passwordInput.addEventListener('input', updateStrength);
clearButton.addEventListener('click', () => {
  passwordInput.value = '';
  passwordInput.type = 'password';
  toggleButton.textContent = 'SHOW';
  toggleButton.setAttribute('aria-label', 'Show password');
  updateStrength();
  passwordInput.focus();
});
updateStrength();
