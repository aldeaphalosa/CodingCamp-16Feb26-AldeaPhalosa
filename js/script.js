const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskTable = document.getElementById("taskTable");
const filterBtn = document.getElementById("filterBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const errorMsg = document.getElementById("errorMsg");

let tasks = [];
let filterCompleted = false;

function renderTasks() {
  taskTable.innerHTML = "";

  let filteredTasks = filterCompleted
    ? tasks.filter(task => task.completed)
    : tasks;

  if (filteredTasks.length === 0) {
    taskTable.innerHTML = `
      <tr>
        <td colspan="4" class="no-task">No task found</td>
      </tr>
    `;
    return;
  }

  filteredTasks.forEach((task, index) => {
    taskTable.innerHTML += `
      <tr>
        <td>${task.name}</td>
        <td>${task.date}</td>
        <td>
          <span class="status ${task.completed ? "completed" : "pending"}">
            ${task.completed ? "Completed" : "Pending"}
          </span>
        </td>
        <td>
          <button class="btn btn-secondary" onclick="toggleStatus(${index})">
            ✓
          </button>
          <button class="btn btn-danger" onclick="deleteTask(${index})">
            X
          </button>
        </td>
      </tr>
    `;
  });
}

function validateInput() {
  if (taskInput.value.trim() === "" || dateInput.value === "") {
    errorMsg.textContent = "Please fill in all fields!";
    return false;
  }
  errorMsg.textContent = "";
  return true;
}

addBtn.addEventListener("click", () => {
  if (!validateInput()) return;

  tasks.push({
    name: taskInput.value.trim(),
    date: dateInput.value,
    completed: false
  });

  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
});

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleStatus(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

filterBtn.addEventListener("click", () => {
  filterCompleted = !filterCompleted;
  filterBtn.textContent = filterCompleted ? "SHOW ALL" : "FILTER";
  renderTasks();
});

deleteAllBtn.addEventListener("click", () => {
  if (tasks.length === 0) return;
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
});

renderTasks();