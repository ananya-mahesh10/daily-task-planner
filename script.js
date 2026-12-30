let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let editingIndex = -1;

document.getElementById("currentDate").innerText =
  new Date().toDateString();

document.getElementById("taskInput").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if (text === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({ text: text, completed: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  editingIndex = index;
  renderTasks();
}

function saveEdit(index) {
  let newText = document.getElementById("editInput").value.trim();
  if (newText === "") {
    alert("Task cannot be empty");
    return;
  }
  tasks[index].text = newText;
  editingIndex = -1;
  saveTasks();
  renderTasks();
}

function cancelEdit() {
  editingIndex = -1;
  renderTasks();
}

function filterTasks(filter) {
  currentFilter = filter;
  renderTasks();
}

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(function (task, index) {
    if (currentFilter === "pending" && task.completed) return;
    if (currentFilter === "completed" && !task.completed) return;

    let li = document.createElement("li");
    li.className = "list-group-item";

    if (editingIndex === index) {
      let input = document.createElement("input");
      input.id = "editInput";
      input.className = "form-control edit-input";
      input.value = task.text;

      let saveBtn = document.createElement("button");
      saveBtn.innerText = "Save";
      saveBtn.className = "btn btn-success btn-sm";
      saveBtn.onclick = function () { saveEdit(index); };

      let cancelBtn = document.createElement("button");
      cancelBtn.innerText = "Cancel";
      cancelBtn.className = "btn btn-secondary btn-sm";
      cancelBtn.onclick = cancelEdit;

      li.appendChild(input);
      li.appendChild(saveBtn);
      li.appendChild(cancelBtn);
    } else {
      let span = document.createElement("span");
      span.innerText = task.text;
      span.className = "task-text" + (task.completed ? " done" : "");
      span.onclick = function () { toggleTask(index); };

      let editBtn = document.createElement("button");
      editBtn.innerText = "Edit";
      editBtn.className = "btn btn-warning btn-sm";
      editBtn.onclick = function () { editTask(index); };

      let deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";
      deleteBtn.className = "btn btn-danger btn-sm";
      deleteBtn.onclick = function () { deleteTask(index); };

      li.appendChild(span);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
    }

    list.appendChild(li);
  });
}

renderTasks();