// Select elements
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task on button click or Enter
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Add new task
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return alert("Please enter a task!");

  const li = document.createElement("li");
  li.innerHTML = `
    <span class="task-text">${text}</span>
    <button class="remove-btn">&times;</button>
  `;

  // Mark complete on double-click
  li.addEventListener("dblclick", () => {
    li.classList.toggle("completed");
    saveTasks();
  });

  // Remove task
  li.querySelector(".remove-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    li.classList.add("fade-out");
    setTimeout(() => {
      li.remove();
      saveTasks();
    }, 200);
  });

  // Add task to list
  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push({
      text: li.querySelector(".task-text").textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach((task) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");
    li.innerHTML = `
      <span class="task-text">${task.text}</span>
      <button class="remove-btn">&times;</button>
    `;

    li.addEventListener("dblclick", () => {
      li.classList.toggle("completed");
      saveTasks();
    });

    li.querySelector(".remove-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      li.remove();
      saveTasks();
    });

    taskList.appendChild(li);
  });
}
