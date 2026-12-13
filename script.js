const STORAGE_KEY = "studyPlannerTasks";

let tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const progressText = document.getElementById("progress-text");
const progressStatus = document.getElementById("progress-status");
const progressFill = document.getElementById("progress-fill");
const presetButtons = document.querySelectorAll(".preset-btn");
const clearCompletedBtn = document.getElementById("clear-completed-btn");

function loadTasks() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    tasks = JSON.parse(savedData);
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateProgressBar() {
  const total = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  progressText.textContent = `Completed: ${completedCount} / ${total} Tasks — ${percentage}%`;
  progressStatus.textContent = `${percentage}% Done`;
  progressFill.style.width = `${percentage}%`;
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTaskComplete(task.id));

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Remove";
    deleteBtn.addEventListener("click", () => removeTask(task.id));

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateProgressBar();
}

function addTask(text) {
  const trimmedText = text.trim();
  if (!trimmedText) return;

  const newTask = {
    id: Date.now(),
    text: trimmedText,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTaskComplete(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function removeTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompletedTasks() {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const presetTask = button.getAttribute("data-task");
    addTask(presetTask);
  });
});

clearCompletedBtn.addEventListener("click", clearCompletedTasks);

loadTasks();
renderTasks();