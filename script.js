const STORAGE_KEY = "simple-todo-tasks";

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");

// Load saved tasks, or start with an empty list.
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveTasks() {
  // localStorage keeps this list after the page is refreshed.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  list.replaceChildren();
  emptyMessage.hidden = tasks.length > 0;
  count.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;

    const toggle = document.createElement("button");
    toggle.className = "task-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", task.done ? "Mark task as not done" : "Mark task as done");
    toggle.setAttribute("aria-pressed", String(task.done));
    const check = document.createElement("span");
    check.textContent = task.done ? "✓" : "";
    toggle.append(check);
    toggle.addEventListener("click", () => {
      task.done = !task.done;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(toggle, text, remove);
    list.append(item);
  });
}

// Add a task when the form is submitted (Enter works too).
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text, done: false });
  saveTasks();
  renderTasks();
  form.reset();
  input.focus();
});

renderTasks();
