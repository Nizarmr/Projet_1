/* ===== THEME TOGGLE ===== */
const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const body = document.body;

// Load saved theme preference
const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "light") {
  body.classList.add("light-mode");
  themeToggle.textContent = "☀️";
} else {
  body.classList.remove("light-mode");
  themeToggle.textContent = "🌙";
}

// Toggle theme on button click
themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

/* ===== REAL-TIME CLOCK ===== */
function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

/* ===== SMOOTH SCROLL ===== */
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

/* ===== TIMER LOGIC ===== */
let timerInterval;
let totalSeconds = 0; // current displayed seconds
let running = false;
let timerMode = "chrono"; // "chrono" = count-up, "countdown" = count-down
let initialCountdownSeconds = 0; // for progress bar calculation
let currentExercise = null; // for history tracking

function startTimer(modeOrSeconds) {
  // If a number is passed, start a countdown with that many seconds
  if (typeof modeOrSeconds === "number") {
    startCountdown(modeOrSeconds);
    return;
  }



  // Otherwise start chrono (count-up)
  if (running) return;
  timerMode = "chrono";
  running = true;
  document.getElementById("workout-timer").classList.add("running");
  timerInterval = setInterval(() => {
    totalSeconds++;
    displayTime();
  }, 1000);
}

function startCountdown(seconds) {
  if (running) return;
  timerMode = "countdown";
  totalSeconds = Math.max(0, Math.floor(seconds));
  initialCountdownSeconds = totalSeconds;
  displayTime();
  running = true;
  document.getElementById("workout-timer").classList.add("running");
  timerInterval = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      displayTime();
    } else {
      pauseTimer();
      // Visual/sonic feedback
      const audio = document.getElementById("timer-sound");
      audio.play().catch(e => console.log("Audio play failed:", e));
      alert("Workout time is up!");
      if (currentExercise) {
        saveToHistory(currentExercise);
        currentExercise = null;
      }
    }
  }, 1000);
}

function pauseTimer() {
  running = false;
  clearInterval(timerInterval);
  document.getElementById("workout-timer").classList.remove("running");
}

function resetTimer() {
  running = false;
  clearInterval(timerInterval);
  document.getElementById("workout-timer").classList.remove("running");
  if (timerMode === "chrono") {
    totalSeconds = 0;
  } else {
    // when resetting countdown, set to 0 (user can start an exercise to set a recommended value)
    totalSeconds = 0;
  }
  displayTime();
}

function startRestTimer() {
  startCountdown(30); // 30 seconds rest
}

function displayTime() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  document.getElementById("workout-timer").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  
  // Update progress bar for countdown mode
  const progressBar = document.getElementById("progress-bar");
  if (timerMode === "countdown" && initialCountdownSeconds > 0) {
    const progress = ((initialCountdownSeconds - totalSeconds) / initialCountdownSeconds) * 100;
    progressBar.style.width = `${Math.max(0, progress)}%`;
  } else {
    progressBar.style.width = "0%";
  }
}

// Helper used by exercise buttons
function startExerciseTimer(seconds, exerciseName) {
  // start a countdown using the exercise's recommended seconds
  pauseTimer();
  currentExercise = exerciseName;
  startTimer(Number(seconds));
}

/* ===== EXERCISES DATA ===== */
const exercises = {
  chest: [
    { name: "Push Ups", img: "https://cdn-icons-png.flaticon.com/512/76/76895.png", time: 5 },
    { name: "Bench Press", img: "https://cdn-icons-png.flaticon.com/512/11434/11434187.png", time: 60 },
    { name: "Chest Fly", img: "https://cdn-icons-png.flaticon.com/512/9960/9960804.png", time: 40 }
  ],
  back: [
    { name: "Pull Ups", img: "https://cdn-icons-png.flaticon.com/512/7922/7922226.png", time: 45 },
    { name: "Deadlift", img: "https://cdn-icons-png.flaticon.com/512/17366/17366326.png", time: 90 },
    { name: "Lat Pulldown", img: "https://cdn-icons-png.flaticon.com/512/17962/17962078.png", time: 60 }
  ],
  legs: [
    { name: "Squats", img: "https://cdn-icons-png.flaticon.com/512/17639/17639608.png", time: 60 },
    { name: "Lunges", img: "https://cdn-icons-png.flaticon.com/512/3043/3043175.png", time: 45 },
    { name: "Leg Press", img: "https://cdn-icons-png.flaticon.com/512/9992/9992282.png", time: 75 }
  ],
  arms: [
    { name: "Bicep Curls", img: "https://cdn-icons-png.flaticon.com/512/11437/11437948.png", time: 45 },
    { name: "Tricep Dips", img: "https://cdn-icons-png.flaticon.com/512/17642/17642076.png", time: 40 },
    { name: "Hammer Curls", img: "https://cdn-icons-png.flaticon.com/512/9992/9992096.png", time: 45 }
  ],
  shoulders: [
    { name: "Shoulder Press", img: "https://cdn-icons-png.flaticon.com/512/3043/3043180.png", time: 50 },
    { name: "Lateral Raises", img: "https://cdn-icons-png.flaticon.com/", time: 40 },
    { name: "Front Raises", img: "https://cdn-icons-png.flaticon.com/512/3043/3043179.png", time: 40 }
  ],
  core: [
    { name: "Planks", img: "https://cdn-icons-png.flaticon.com/512/3043/3043181.png", time: 60 },
    { name: "Crunches", img: "https://cdn-icons-png.flaticon.com/512/3043/3043182.png", time: 45 },
    { name: "Russian Twists", img: "https://cdn-icons-png.flaticon.com/512/3043/3043183.png", time: 50 }
  ]
};

/* ===== DISPLAY EXERCISES ===== */
function showExercises(muscle) {
  const section = document.getElementById("exercise-list");
  const title = document.getElementById("exercise-title");
  const grid = document.getElementById("exercise-grid");

  title.textContent = muscle.charAt(0).toUpperCase() + muscle.slice(1) + " Exercises";
  grid.innerHTML = "";

  exercises[muscle].forEach(ex => {
    const card = document.createElement("div");
    card.classList.add("muscle-card");
    card.innerHTML = `
      <img src="${ex.img}" alt="${ex.name}">
      <h3>${ex.name}</h3>
      <button class="btn-primary" onclick="startExerciseTimer(${ex.time}, '${ex.name}'); scrollToSection('timer')">Start Timer</button>
    `;
    grid.appendChild(card);
  });

  section.style.display = "block";
  scrollToSection("exercise-list");
}

/* ===== WORKOUT HISTORY ===== */
function saveToHistory(exerciseName) {
  const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
  const timestamp = new Date().toLocaleString();
  history.push({ name: exerciseName, time: timestamp });
  localStorage.setItem("workoutHistory", JSON.stringify(history));
  displayHistory();
}

function displayHistory() {
  const history = JSON.parse(localStorage.getItem("workoutHistory") || "[]");
  const historyList = document.getElementById("history-list");
  historyList.innerHTML = "";
  history.slice(-10).reverse().forEach(item => { // Show last 10
    const div = document.createElement("div");
    div.classList.add("history-item");
    div.innerHTML = `
      <span class="exercise-name">${item.name}</span>
      <span class="timestamp">${item.time}</span>
    `;
    historyList.appendChild(div);
  });
}

function clearHistory() {
  if (confirm("Are you sure you want to clear your workout history?")) {
    localStorage.removeItem("workoutHistory");
    displayHistory();
  }
}

// Load history on page load
displayHistory();
