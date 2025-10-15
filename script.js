const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const clearAllBtn = document.getElementById("clear-all");
const taskList = document.getElementById("task-list");

let tasks = [];

addBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAll);

function addTask() {
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Isi dulu tugas dan tanggalnya!");
    return;
  }

  tasks.push({ task, date, done: false });
  renderTasks();
  taskInput.value = "";
  dateInput.value = "";
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `<li class="empty">No tasks yet — stay productive 💪</li>`;
    return;
  }

  tasks.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = item.done ? "completed" : "";

    li.innerHTML = `
      <div>
        <strong>${item.task}</strong> <br>
        <small>${item.date}</small>
      </div>
      <div>
        <button onclick="toggleDone(${index})">${item.done ? "Undo" : "Done"}</button>
        <button class="delete" onclick="deleteTask(${index})">Del</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function clearAll() {
  if (confirm("Yakin hapus semua tugas?")) {
    tasks = [];
    renderTasks();
  }
}

renderTasks();