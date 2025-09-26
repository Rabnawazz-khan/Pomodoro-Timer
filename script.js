let timerDisplay = document.getElementById("timer");
let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");
let resetBtn = document.getElementById("reset");
let progressBar = document.getElementById("progress");
let statusText = document.getElementById("status");
let cyclesDisplay = document.getElementById("cycles");
let beepSound = document.getElementById("beep");
let themeToggle = document.getElementById("theme-toggle");

let workTime = 25 * 60;
let shortBreak = 5 * 60;
let longBreak = 15 * 60;
let timeLeft = workTime;

let timerInterval;
let isRunning = false;
let cycleCount = 0;
let sessionType = "work"; // work, short, long

// Update Timer Display
function updateTimerDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  timerDisplay.textContent =
    `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

// Update Progress Bar
function updateProgressBar() {
  let totalTime = (sessionType === "work") ? workTime :
                  (sessionType === "short") ? shortBreak : longBreak;
  let percent = ((totalTime - timeLeft) / totalTime) * 100;
  progressBar.style.width = `${percent}%`;
}

// Start Timer
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
        updateProgressBar();
      } else {
        clearInterval(timerInterval);
        isRunning = false;
        beepSound.play();

        if (sessionType === "work") {
          cycleCount++;
          cyclesDisplay.textContent = cycleCount;
          if (cycleCount % 4 === 0) {
            sessionType = "long";
            timeLeft = longBreak;
            statusText.textContent = "🌴 Long Break";
          } else {
            sessionType = "short";
            timeLeft = shortBreak;
            statusText.textContent = "☕ Short Break";
          }
        } else {
          sessionType = "work";
          timeLeft = workTime;
          statusText.textContent = "💻 Work Session";
        }

        updateTimerDisplay();
        updateProgressBar();
      }
    }, 1000);
  }
}

// Pause Timer
function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
}

// Reset Timer
function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  sessionType = "work";
  timeLeft = workTime;
  statusText.textContent = "💻 Work Session";
  progressBar.style.width = "0%";
  updateTimerDisplay();
}

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "🌞";
  } else {
    themeToggle.textContent = "🌙";
  }
});

// Event Listeners
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateTimerDisplay();
