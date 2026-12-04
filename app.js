const STORAGE = { tasks: "studyflow_tasks_v1", goals: "studyflow_goals_v1", notes: "studyflow_notes_v1" };
const $ = id => document.getElementById(id);
const read = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
let tasks = read(STORAGE.tasks), goals = read(STORAGE.goals), notes = read(STORAGE.notes);

function makeId() { return `${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
function todayISO() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
function prettyDate(value) { if (!value) return "No deadline"; return new Date(`${value}T00:00:00`).toLocaleDateString(undefined,{day:"numeric",month:"short"}); }

function renderStats() {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  $("totalCount").textContent = tasks.length;
  $("completedCount").textContent = completed;
  $("pendingCount").textContent = pending;
  $("progressCount").textContent = `${percent}%`;
  $("progressBar").style.width = `${percent}%`;
}

function renderTasks() {
  const query = $("taskSearch").value.trim().toLowerCase();
  const filter = $("taskFilter").value;
  const visible = tasks.filter(t => {
    const matches = `${t.title} ${t.subject} ${t.description}`.toLowerCase().includes(query);
    const overdue = !t.completed && t.due && t.due < todayISO();
    return matches && (filter === "all" || (filter === "pending" && !t.completed) || (filter === "completed" && t.completed) || (filter === "overdue" && overdue));
  }).sort((a,b) => (a.completed - b.completed) || ((a.due || "9999").localeCompare(b.due || "9999")));
  $("taskList").innerHTML = visible.length ? visible.map(t => {
    const overdue = !t.completed && t.due && t.due < todayISO();
    return `<article class="task-item ${t.completed ? "done" : ""}">
      <input class="task-check" type="checkbox" data-complete="${t.id}" ${t.completed ? "checked" : ""} aria-label="Mark ${escapeHTML(t.title)} completed">
      <div><div class="task-name">${escapeHTML(t.title)}</div><div class="task-meta"><span>${escapeHTML(t.subject || "General")}</span><span>·</span><span class="${overdue ? "overdue" : ""}">${overdue ? "Overdue · " : ""}${prettyDate(t.due)}</span><span class="priority ${t.priority}">${t.priority} priority</span></div>${t.description ? `<div class="task-meta">${escapeHTML(t.description)}</div>` : ""}</div>
      <div class="task-actions"><button class="icon-btn" data-edit="${t.id}" aria-label="Edit task">✎</button><button class="icon-btn" data-delete="${t.id}" aria-label="Delete task">×</button></div>
    </article>`;
  }).join("") : `<div class="empty-state">${query || filter !== "all" ? "No tasks match your search or filter." : "No tasks yet. Add your first task to get started!"}</div>`;
  renderStats();
}

function openTaskDialog(task = null) {
  $("taskForm").reset();
  $("taskId").value = task?.id || "";
  $("dialogTitle").textContent = task ? "Edit task" : "Add a task";
  $("taskTitle").value = task?.title || "";
  $("taskSubject").value = task?.subject || "";
  $("taskDue").value = task?.due || "";
  $("taskPriority").value = task?.priority || "medium";
  $("taskDescription").value = task?.description || "";
  $("taskFormMessage").textContent = "";
  $("taskDialog").showModal();
  $("taskTitle").focus();
}
function closeTaskDialog() { $("taskDialog").close(); }

$("addTaskBtn").addEventListener("click", () => openTaskDialog());
$("closeDialog").addEventListener("click", closeTaskDialog);
$("cancelDialog").addEventListener("click", closeTaskDialog);
$("taskSearch").addEventListener("input", renderTasks);
$("taskFilter").addEventListener("change", renderTasks);

$("taskForm").addEventListener("submit", event => {
  event.preventDefault();
  const id = $("taskId").value;
  const old = tasks.find(t => t.id === id);
  const task = { id: id || makeId(), title: $("taskTitle").value.trim(), subject: $("taskSubject").value.trim(), due: $("taskDue").value, priority: $("taskPriority").value, description: $("taskDescription").value.trim(), completed: old?.completed || false, createdAt: old?.createdAt || Date.now() };
  if (!task.title) { $("taskFormMessage").textContent = "Please enter a task name."; return; }
  tasks = id ? tasks.map(t => t.id === id ? task : t) : [task, ...tasks];
  write(STORAGE.tasks, tasks); renderTasks(); closeTaskDialog();
});

$("taskList").addEventListener("click", event => {
  const editId = event.target.dataset.edit, deleteId = event.target.dataset.delete;
  if (editId) openTaskDialog(tasks.find(t => t.id === editId));
  if (deleteId) {
    const task = tasks.find(t => t.id === deleteId);
    if (confirm(`Delete "${task.title}"?`)) { tasks = tasks.filter(t => t.id !== deleteId); write(STORAGE.tasks,tasks); renderTasks(); }
  }
});
$("taskList").addEventListener("change", event => {
  const id = event.target.dataset.complete;
  if (!id) return;
  tasks = tasks.map(t => t.id === id ? {...t, completed:event.target.checked} : t);
  write(STORAGE.tasks,tasks); renderTasks();
});

function renderGoals() {
  $("goalList").innerHTML = goals.length ? goals.map(g => `<div class="goal-row ${g.done ? "done" : ""}"><input type="checkbox" data-goal-check="${g.id}" ${g.done ? "checked" : ""} aria-label="Complete goal"><span>${escapeHTML(g.text)}</span><button class="goal-delete" data-goal-delete="${g.id}" aria-label="Delete goal">×</button></div>`).join("") : '<p class="empty-mini">Your daily goals will appear here.</p>';
  $("goalProgress").textContent = `${goals.filter(g=>g.done).length} / ${goals.length}`;
}
$("goalForm").addEventListener("submit", event => {
  event.preventDefault(); const text = $("goalInput").value.trim(); if (!text) return;
  goals.push({id:makeId(),text,done:false}); write(STORAGE.goals,goals); $("goalInput").value=""; renderGoals();
});
$("goalList").addEventListener("change", event => {
  const id=event.target.dataset.goalCheck; if (!id) return;
  goals=goals.map(g=>g.id===id?{...g,done:event.target.checked}:g); write(STORAGE.goals,goals); renderGoals();
});
$("goalList").addEventListener("click", event => {
  const id=event.target.dataset.goalDelete; if (!id) return;
  goals=goals.filter(g=>g.id!==id); write(STORAGE.goals,goals); renderGoals();
});

function renderNotes() {
  $("noteList").innerHTML = notes.length ? notes.slice().reverse().map(n => `<article class="note-card"><button data-note-delete="${n.id}" aria-label="Delete note">Delete ×</button><strong>${escapeHTML(n.title)}</strong><p>${escapeHTML(n.body)}</p><small>${new Date(n.createdAt).toLocaleString()}</small></article>`).join("") : '<p class="empty-mini">Your saved notes will appear here.</p>';
}
$("noteForm").addEventListener("submit", event => {
  event.preventDefault(); const title=$("noteTitle").value.trim(), body=$("noteBody").value.trim(); if (!title || !body) return;
  notes.push({id:makeId(),title,body,createdAt:Date.now()}); write(STORAGE.notes,notes); $("noteForm").reset(); renderNotes();
});
$("noteList").addEventListener("click", event => {
  const id=event.target.dataset.noteDelete; if (!id) return;
  notes=notes.filter(n=>n.id!==id); write(STORAGE.notes,notes); renderNotes();
});

const now = new Date();
$("dateChip").textContent = now.toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"});
$("todayLabel").textContent = now.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}).toUpperCase();
$("menuBtn").addEventListener("click", () => $("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.querySelectorAll(".nav-link").forEach(item=>item.classList.remove("active"));
  link.classList.add("active"); $("sidebar").classList.remove("open");
}));

renderTasks(); renderGoals(); renderNotes();
