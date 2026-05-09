const timeDisplay = document.getElementById("timeDisplay");
const minuteBtn = document.getElementById("minuteBtn");
const hourBtn = document.getElementById("hourBtn");
const playBtn = document.getElementById("playBtn");
const playSymbol = document.getElementById("playSymbol");
const timerScreen = document.getElementById("timerScreen");
const sessionLabel = document.getElementById("sessionLabel");
const notesInput = document.getElementById("notesInput");
const sessionCount = document.getElementById("sessionCount");
const trackerGrid = document.getElementById("trackerGrid");
const extraTrackerWrap = document.getElementById("extraTrackerWrap");
const extraTrackerGrid = document.getElementById("extraTrackerGrid");
const extraSessionCount = document.getElementById("extraSessionCount");
const addSessionBtn = document.getElementById("addSessionBtn");
const resetSessionBtn = document.getElementById("resetSessionBtn");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const themeSwitch = document.getElementById("themeSwitch");
const resetEverythingBtn = document.getElementById("resetEverythingBtn");

let totalSeconds = Number(localStorage.getItem("pomitoTotalSeconds") || 0);
let timerId = null;
let isRunning = false;
let audioContext;
let completedSessions = Number(localStorage.getItem("pomitoCompletedSessions") || 0);
let trackerCycle = JSON.parse(localStorage.getItem("pomitoTrackerCycle") || "[]");
let extraSessions = Number(localStorage.getItem("pomitoExtraSessions") || 0);

const TRACKER_SLOTS = 12;
let tasks = JSON.parse(localStorage.getItem("pomitoTasks") || "[]");

function makeTinyClickSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  audioContext = audioContext || new AudioCtx();

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(540, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(410, audioContext.currentTime + 0.05);

  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.072, audioContext.currentTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.07);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.075);
}

function makeDoneBeepSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  audioContext = audioContext || new AudioCtx();

  const now = audioContext.currentTime;
  const notes = [660, 780, 660];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = now + index * 0.13;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.14, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.105);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.12);
  });
}


function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeSwitch.setAttribute("aria-pressed", String(isDark));
  themeSwitch.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

function loadTheme() {
  const savedTheme = localStorage.getItem("pomitoTheme") || "light";
  applyTheme(savedTheme);
}

function toggleTheme() {
  makeTinyClickSound();
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  localStorage.setItem("pomitoTheme", nextTheme);
  applyTheme(nextTheme);
}

function saveTimerState() {
  localStorage.setItem("pomitoTotalSeconds", String(totalSeconds));
}

function resetEverything() {
  makeTinyClickSound();
  pauseTimer();

  totalSeconds = 0;
  completedSessions = 0;
  trackerCycle = [];
  extraSessions = 0;
  tasks = [];
  notesInput.value = "";

  saveNotes();
  saveTasks();
  saveTrackerState();
  saveTimerState();

  renderTasks();
  renderTracker();
  renderTime();
}

function saveNotes() {
  localStorage.setItem("pomitoNotes", notesInput.value);
}

function saveTrackerState() {
  localStorage.setItem("pomitoCompletedSessions", completedSessions);
  localStorage.setItem("pomitoTrackerCycle", JSON.stringify(trackerCycle));
  localStorage.setItem("pomitoExtraSessions", String(extraSessions));
}

function renderTracker() {
  sessionCount.textContent = completedSessions;
  trackerGrid.innerHTML = "";

  for (let index = 0; index < TRACKER_SLOTS; index += 1) {
    const dot = document.createElement("span");
    dot.className = "tracker-dot";

    if (trackerCycle[index] === "normal") {
      dot.classList.add("active");
    }

    trackerGrid.appendChild(dot);
  }

  extraTrackerGrid.innerHTML = "";
  extraSessionCount.textContent = extraSessions;

  if (extraSessions > 0) {
    extraTrackerWrap.hidden = false;

    for (let index = 0; index < extraSessions; index += 1) {
      const dot = document.createElement("span");
      dot.className = "tracker-dot extra";
      extraTrackerGrid.appendChild(dot);
    }
  } else {
    extraTrackerWrap.hidden = true;
    extraTrackerWrap.open = false;
  }
}

function addTrackerEntry() {
  completedSessions += 1;

  if (trackerCycle.length >= TRACKER_SLOTS) {
    trackerCycle = [];
  }

  trackerCycle.push("normal");
  saveTrackerState();
  renderTracker();
}

function resetSessionsCounter() {
  makeTinyClickSound();
  completedSessions = 0;
  trackerCycle = [];
  extraSessions = 0;
  saveTrackerState();
  renderTracker();
}

function loadNotes() {
  notesInput.value = localStorage.getItem("pomitoNotes") || "";
}

function saveTasks() {
  localStorage.setItem("pomitoTasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  if (!tasks.length) {
    const empty = document.createElement("p");
    empty.className = "tracker-subtext";
    empty.textContent = "No tasks yet! add a cutesy task";
    taskList.appendChild(empty);
    return;
  }

  tasks.forEach((task, index) => {
    const item = document.createElement("div");
    item.className = `task-item${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(index));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "task-delete";
    removeBtn.setAttribute("aria-label", `Delete task ${task.text}`);
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => deleteTask(index));

    item.append(checkbox, text, removeBtn);
    taskList.appendChild(item);
  });
}

function addTask() {
  const value = taskInput.value.trim();
  if (!value) return;

  makeTinyClickSound();
  tasks.push({ text: value, done: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  makeTinyClickSound();
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  makeTinyClickSound();
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function addCompletedSession() {
  makeTinyClickSound();
  completedSessions += 1;
  extraSessions += 1;
  saveTrackerState();
  renderTracker();
  extraTrackerWrap.hidden = false;
  extraTrackerWrap.open = true;
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

function animateTime() {
  timeDisplay.classList.remove("tick-pop");
  void timeDisplay.offsetWidth;
  timeDisplay.classList.add("tick-pop");
}

function updateSessionLabel() {
  if (totalSeconds > 21600) {
    sessionLabel.textContent = "insanity session";
  } else if (totalSeconds > 10800) {
    sessionLabel.textContent = "loco session";
  } else {
    sessionLabel.textContent = "ez pz session";
  }
}

function renderTime() {
  timeDisplay.textContent = formatTime(totalSeconds);
  updateSessionLabel();
  saveTimerState();
  animateTime();
}

function updatePlayLabel() {
  playSymbol.textContent = "START";
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
  isRunning = false;
  updatePlayLabel();
}

function finishTimer() {
  pauseTimer();
  addTrackerEntry();
  totalSeconds = 0;
  renderTime();
}

function startTimer() {
  if (totalSeconds <= 0 || isRunning) return;

  isRunning = true;
  updatePlayLabel();

  timerId = setInterval(() => {
    totalSeconds -= 1;
    renderTime();

    if (totalSeconds <= 0) {
      makeDoneBeepSound();
      finishTimer();
    }
  }, 1000);
}

function toggleTimer() {
  makeTinyClickSound();

  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function addTime(secondsToAdd) {
  makeTinyClickSound();
  totalSeconds += secondsToAdd;
  renderTime();
}

function resetTimer() {
  makeTinyClickSound();
  pauseTimer();
  totalSeconds = 0;
  renderTime();
}

minuteBtn.addEventListener("click", () => addTime(60));
hourBtn.addEventListener("click", () => addTime(3600));
playBtn.addEventListener("click", toggleTimer);
timerScreen.addEventListener("dblclick", resetTimer);
notesInput.addEventListener("input", saveNotes);
addSessionBtn.addEventListener("click", addCompletedSession);
resetSessionBtn.addEventListener("click", resetSessionsCounter);
addTaskBtn.addEventListener("click", addTask);
themeSwitch.addEventListener("click", toggleTheme);
resetEverythingBtn.addEventListener("click", resetEverything);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addTask();
  }
});

loadTheme();
loadNotes();
renderTasks();
renderTracker();
renderTime();
updatePlayLabel();
