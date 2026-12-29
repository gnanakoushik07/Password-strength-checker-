const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggle");
const clearButton = document.getElementById("clear");

const strengthText = document.getElementById("strength");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");
const strengthNote = document.getElementById("strength-note");
const passedCount = document.getElementById("passed-count");
const meter = document.querySelector(".meter");

const rules = {
  length: {
    element: document.getElementById("length"),
    test: value => value.length >= 8
  },
  long: {
    element: document.getElementById("long"),
    test: value => value.length >= 12
  },
  upper: {
    element: document.getElementById("upper"),
    test: value => /[A-Z]/.test(value) && /[a-z]/.test(value)
  },
  number: {
    element: document.getElementById("number"),
    test: value => /[0-9]/.test(value)
  },
  special: {
    element: document.getElementById("special"),
    test: value => /[^A-Za-z0-9]/.test(value)
  }
};

toggleButton.addEventListener("click", () => {
  const shouldShow = passwordInput.type === "password";
  passwordInput.type = shouldShow ? "text" : "password";
  toggleButton.textContent = shouldShow ? "HIDE" : "SHOW";
  toggleButton.setAttribute(
    "aria-label",
    shouldShow ? "Hide password" : "Show password"
  );
});

function updateStrength() {
  const value = passwordInput.value;
  let score = 0;

  Object.values(rules).forEach(rule => {
    const passed = rule.test(value);
    const icon = rule.element.querySelector(".check-icon");

    rule.element.classList.toggle("done", passed);
    icon.textContent = passed ? "✓" : "○";

    if (passed) score++;
  });

  scoreText.innerHTML = `${score} <small>/ 5</small>`;
  passedCount.textContent = `${score} of 5 passed`;
  progressBar.style.width = `${score * 20}%`;
  meter.setAttribute("aria-valuenow", String(score));

  if (!value) {
    strengthText.textContent = "Waiting for input";
    strengthNote.textContent = "Your strength result will appear here.";
    progressBar.style.background = "#df727e";
    return;
  }

  if (score <= 2) {
    strengthText.textContent = "Weak password";
    strengthNote.textContent = "Add more variety and length to improve it.";
    progressBar.style.background = "#df727e";
  } else if (score <= 4) {
    strengthText.textContent = "Fair password";
    strengthNote.textContent = "Good progress. Complete the remaining checks.";
    progressBar.style.background = "#e7bd72";
  } else {
    strengthText.textContent = "Strong password";
    strengthNote.textContent = "Great! All five password checks are passed.";
    progressBar.style.background = "#7ce0b1";
  }
}

passwordInput.addEventListener("input", updateStrength);

clearButton.addEventListener("click", () => {
  passwordInput.value = "";
  passwordInput.type = "password";
  toggleButton.textContent = "SHOW";
  toggleButton.setAttribute("aria-label", "Show password");
  updateStrength();
  passwordInput.focus();
});

updateStrength();
