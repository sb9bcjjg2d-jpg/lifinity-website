
const app = document.getElementById("app");

const navItems = [
  ["Overview", "overview"],
  ["Planner", "planner"],
  ["Tasks", "tasks"],
  ["Calendar", "calendar"],
  ["Goals", "goals"],
  ["Finances", "finances"],
  ["Wellness", "wellness"],
  ["Documents", "documents"],
  ["AI Assistant", "ai"],
  ["Settings", "settings"],
  ["Help & Support", "help"]
];

const icons = {
  overview: "◫",
  planner: "▦",
  tasks: "☷",
  calendar: "▣",
  goals: "◎",
  finances: "€",
  wellness: "✳",
  documents: "▤",
  ai: "✦",
  settings: "⚙",
  help: "?"
};


let activePage = "overview";

function loadData(key) {
  try {
    return JSON.parse(localStorage.getItem("lifinity_" + key)) || [];
  } catch {
    return [];
  }
}

let tasks = loadData("tasks");
let goals = loadData("goals");
let habits = loadData("habits");
let moodEntries = loadData("moods");
let activities = loadData("activities");

function saveData() {
  localStorage.setItem("lifinity_tasks", JSON.stringify(tasks));
  localStorage.setItem("lifinity_goals", JSON.stringify(goals));
  localStorage.setItem("lifinity_habits", JSON.stringify(habits));
  localStorage.setItem("lifinity_moods", JSON.stringify(moodEntries));
  localStorage.setItem("lifinity_activities", JSON.stringify(activities));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function header(title, description) {
  return `
    <div class="page-heading">
      <div>
        <p class="eyebrow">YOUR PERSONAL SPACE</p>
        <h1>${title}</h1>
        <p>${description}</p>
      </div>
      <div class="date-label">${new Date().toLocaleDateString()}</div>
    </div>
  `;
}

function emptyState(title, description) {
  return `
    <div class="empty-state">
      <div class="empty-symbol">＋</div>
      <h3>${title}</h3>
      <p>${description}</p>
    </div>
  `;
}

function overviewPage() {
  return `
    ${header("Dashboard", "A fresh space for everything that matters to you.")}

    <section class="welcome-card">
      <div>
        <span class="eyebrow">WELCOME TO LIFINITY</span>
        <h2>Your life, your space.</h2>
        <p>Start building your personal space one step at a time.</p>
      </div>
        <div class="welcome-decoration">✦</div>
    </section>

    <div class="section-heading">
      <h2>Your overview</h2>
      <span>YOUR DATA</span>
    </div>

    <div class="grid">
      ${metric("Tasks", tasks.length, "tasks", "var(--blue)")}
      ${metric("Goals", goals.length, "goals", "var(--green)")}
      ${metric("Habits", habits.length, "habits", "var(--orange)")}
      ${metric("Activities", activities.length, "activities", "var(--pink)")}
    </div>

    <div class="content-grid">
      <section class="panel">
        <div class="panel-heading">
          <div><h3>Daily focus</h3><p>Your priorities start here.</p></div>
        </div>
        ${tasks.length ? taskList() : emptyState("Nothing planned yet", "Add your first task to get started.")}
        <button class="primary-button" data-action="add-task">＋ Add a task</button>
      </section>

      <section class="panel">
        <div class="panel-heading">
          <div><h3>Your goals</h3><p>Keep your ambitions in sight.</p></div>
        </div>
        ${goals.length ? goalList() : emptyState("Make room for your goals", "Add a goal you want to work towards.")}
        <button class="secondary-button" data-action="add-goal">＋ Add a goal</button>
      </section>
    </div>

    <div class="content-grid">
      <section class="panel">
        <h3>Habit tracker</h3>
        <p>Build routines that work for you.</p>
        ${habits.length ? habitList() : emptyState("Start a new habit", "Your personal habit tracker is ready.")}
        <button class="secondary-button" data-action="add-habit">＋ Add a habit</button>
      </section>

      <section class="panel">
        <h3>Mood tracker</h3>
        <p>Record how your day feels.</p>
        ${moodEntries.length ? moodList() : emptyState("Your mood space is empty", "Add your first daily check-in.")}
        <button class="secondary-button" data-action="add-mood">＋ Add check-in</button>
      </section>
    </div>
  `;
}

function metric(title, value, page, color) {
  return `
    <button class="metric-card" data-page="${page}">
      <span class="metric-dot" style="background:${color}"></span>
      <span>${title}</span>
      <strong>${value}</strong>
      <small>Created by you</small>
    </button>
  `;
}

function taskList() {
  return `<div class="item-list">${tasks.map((task, index) => `
    <label class="item-row">
      <input type="checkbox" data-task="${index}" ${task.done ? "checked" : ""}>
      <span class="${task.done ? "completed" : ""}">${escapeHTML(task.name)}</span>
      <button class="delete-button" data-delete-task="${index}" aria-label="Delete task">×</button>
    </label>
  `).join("")}</div>`;
}

function goalList() {
  return `<div class="item-list">${goals.map((goal, index) => `
    <div class="item-row">
      <span>${escapeHTML(goal)}</span>
      <button class="delete-button" data-delete-goal="${index}" aria-label="Delete goal">×</button>
    </div>
  `).join("")}</div>`;
}

function habitList() {
  return `<div class="item-list">${habits.map((habit, index) => `
    <div class="item-row">
      <span>${escapeHTML(habit.name)}</span>
      <button class="delete-button" data-delete-habit="${index}" aria-label="Delete habit">×</button>
    </div>
  `).join("")}</div>`;
}

function moodList() {
  return `<div class="item-list">${moodEntries.map(entry => `
    <div class="item-row">
      <span>${escapeHTML(entry.date)}</span>
      <strong>${escapeHTML(entry.mood)}</strong>
    </div>
  `).join("")}</div>`;
}

function tasksPage() {
  return `${header("Tasks", "Organize the things you want to get done.")}
    <section class="panel">
      ${tasks.length ? taskList() : emptyState("No tasks yet", "Your task list starts when you add something.")}
      <button class="primary-button" data-action="add-task">＋ Add a task</button>
    </section>`;
}

function goalsPage() {
  return `${header("Goals", "Turn your ideas into meaningful progress.")}
    <section class="panel">
      ${goals.length ? goalList() : emptyState("No goals yet", "Add something you want to achieve.")}
      <button class="primary-button" data-action="add-goal">＋ Add a goal</button>
    </section>`;
}

function habitsPage() {
  return `${header("Habit Tracker", "Create routines at your own pace.")}
    <section class="panel">
      ${habits.length ? habitList() : emptyState("No habits yet", "Choose a habit to begin tracking.")}
      <button class="primary-button" data-action="add-habit">＋ Add a habit</button>
    </section>`;
}

function moodPage() {
  return `${header("Wellness", "Make space for your daily check-ins.")}
    <section class="panel">
      <h3>Mood tracker</h3>
      ${moodEntries.length ? moodList() : emptyState("No check-ins yet", "Your mood history will appear here.")}
      <button class="primary-button" data-action="add-mood">＋ Add check-in</button>
    </section>`;
}

function simplePage(title, description) {
  return `${header(title, description)}
    <section class="panel">
      ${emptyState("Your space is ready", "This section is waiting for you to add your first entry.")}
    </section>`;
}

function pageContent() {
  switch (activePage) {
    case "overview": return overviewPage();
    case "tasks": return tasksPage();
    case "goals": return goalsPage();
    case "habits": return habitsPage();
    case "wellness": return moodPage();
    case "planner": return simplePage("Planner", "Plan your days in one place.");
    case "calendar": return simplePage("Calendar", "Keep track of important dates.");
    case "finances": return simplePage("Finances", "Understand and organize your finances.");
    case "documents": return simplePage("Documents", "Keep your important documents organized.");
    case "ai": return simplePage("AI Assistant", "Your personal problem-solving space.");
    case "settings": return simplePage("Settings", "Manage your personal space.");
    case "help": return simplePage("Help & Support", "Find guidance and support.");
    default: return overviewPage();
  }
}

function render() {
  
  app.insaveData();nerHTML = `
    <div class="app-layout">
      <aside class="sidebar">
        <div class="brand"><span class="brand-mark">L</span><span>LIFINITY</span></div>
        <div class="sidebar-label">WORKSPACE</div>
        <nav>
          ${navItems.map(([label, page]) => `
            <button class="nav-link ${activePage === page ? "active" : ""}" data-page="${page}">
              <span class="nav-icon">${icons[page]}</span>${label}
            </button>
          `).join("")}
        </nav>
        <div class="sidebar-bottom"><span class="brand-mark small">L</span><span>YOUR PERSONAL SPACE</span></div>
      </aside>

      <main class="main-content">
        <div class="topbar">
          <div class="search-box">⌕ <input id="search-input" placeholder="Search your space..." aria-label="Search"></div>
          <div class="profile-label">My LIFINITY</div>
        </div>
        <div class="page-content">${pageContent()}</div>
      </main>
    </div>
  `;
}

function addItem(type) {
  const labels = {
    task: "Enter your new task:",
    goal: "Enter your new goal:",
    habit: "Enter your new habit:"
  };

  if (type === "mood") {
    const mood = prompt("How are you feeling today? (e.g. Calm, Happy, Stressed)");
    if (mood && mood.trim()) {
      moodEntries.push({ mood: mood.trim(), date: new Date().toLocaleDateString() });
    }
  } else {
    const value = prompt(labels[type]);
    if (value && value.trim()) {
      if (type === "task") tasks.push({ name: value.trim(), done: false });
      if (type === "goal") goals.push(value.trim());
      if (type === "habit") habits.push({ name: value.trim() });
    }
  }

  render();
}

app.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    activePage = pageButton.dataset.page;
    render();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    addItem(actionButton.dataset.action.replace("add-", ""));
    return;
  }

  const deleteTask = event.target.closest("[data-delete-task]");
  if (deleteTask) {
    tasks.splice(Number(deleteTask.dataset.deleteTask), 1);
    render();
    return;
  }

  const deleteGoal = event.target.closest("[data-delete-goal]");
  if (deleteGoal) {
    goals.splice(Number(deleteGoal.dataset.deleteGoal), 1);
    render();
    return;
  }

  const deleteHabit = event.target.closest("[data-delete-habit]");
  if (deleteHabit) {
    habits.splice(Number(deleteHabit.dataset.deleteHabit), 1);
    render();
  }
});

app.addEventListener("change", event => {
  if (event.target.matches("[data-task]")) {
    tasks[Number(event.target.dataset.task)].done = event.target.checked;
    render();
  }
});

render();
