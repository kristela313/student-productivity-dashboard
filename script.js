const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const quoteText = document.querySelector("#quoteText");
const timerDisplay = document.querySelector("#timerDisplay");
const startTimer = document.querySelector("#startTimer");
const pauseTimer = document.querySelector("#pauseTimer");
const resetTimer = document.querySelector("#resetTimer");

const quotes = [
  "Small steps still count.",
  "Focus on progress, not perfection.",
  "Start with one task and build momentum.",
  "A clear plan makes the day feel lighter.",
  "Learning gets easier when you keep showing up."
];

let tasks = JSON.parse(localStorage.getItem("studentTasks")) || [];
let secondsLeft = 25 * 60;
let timerId = null;

function saveTasks() {
  localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function updateTaskCount() {
  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task complete");

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-task";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", "Delete task");
    deleteButton.textContent = "×";

    checkbox.addEventListener("change", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, taskText, deleteButton);
    taskList.appendChild(item);
  });

  updateTaskCount();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();

  if (!text) {
    return;
  }

  tasks.unshift({
    id: Date.now(),
    text,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
});

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(secondsLeft);
}

startTimer.addEventListener("click", () => {
  if (timerId) {
    return;
  }

  timerId = setInterval(() => {
    secondsLeft -= 1;
    renderTimer();

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      secondsLeft = 25 * 60;
      renderTimer();
      alert("Focus session complete. Take a short break!");
    }
  }, 1000);
});

pauseTimer.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
});

resetTimer.addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  secondsLeft = 25 * 60;
  renderTimer();
});

quoteText.textContent = quotes[new Date().getDay() % quotes.length];
renderTimer();
renderTasks();
