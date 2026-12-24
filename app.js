
const habits = [
  { name: "Workout", progress: 100, color: "#20B978" },
  { name: "Reading", progress: 65, color: "#3987F7" },
  { name: "Hydration", progress: 80, color: "#18B9C9" },
  { name: "Study", progress: 45, color: "#FFC43D" },
  { name: "Sleep", progress: 90, color: "#8B62EE" },
  { name: "Planning", progress: 100, color: "#F34E9D" }
];

const tasks = [
  "Review today's priorities",
  "Finish homework",
  "Work on personal project",
  "Plan tomorrow"
];

const navItems = [
  ["Overview", "Overview"],
  ["Planner", "Planner"],
  ["Tasks", "Tasks"],
  ["Calendar", "Calendar"],
  ["Goals", "Goals"],
  ["Finances", "Finances"],
  ["Wellness", "Wellness"],
  ["Documents", "Documents"],
  ["AI Assistant", "AI Assistant"],
  ["Settings", "Settings"]
];

const app = document.getElementById("app");

if (app) {
  app.innerHTML = `
    <div class="app">
      <aside class="sidebar">
        <div class="logo">LIFINITY<span>.</span></div>
        <div class="nav-label">WORKSPACE</div>
        <nav id="navigation">
          ${navItems.map((item, i) => `
            <button class="nav-link ${i === 0 ? "active" : ""}" data-page="${item[0]}">
              <span>${["▦","◷","✓","▣","◎","＄","✳","▤","✦","⚙"][i]}</span>
              ${item[1]}
            </button>
          `).join("")}
        </nav>
        <div class="nav-label">YOUR SPACE</div>
        <div class="muted" style="padding:10px">Your personal life hub</div>
      </aside>

      <main class="main">
        <header class="topbar">
          <input class="search" id="search" placeholder="⌕  Search anything..." />
          <button class="primary-button" id="addTask">+ Add task</button>
        </header>

        <section id="pageContent">
          <div style="margin-bottom:26px">
            <div class="muted" id="todayDate"></div>
            <h1 class="page-title">Welcome back! ✨</h1>
            <div class="subtitle">Here's your personal overview for today.</div>
          </div>

          <div class="grid">
            <div class="card span-3">
              <div class="card-heading">Focus time <span style="color:#3987F7">●</span></div>
              <div class="metric">2h 40m</div>
              <div class="muted">Time spent focusing</div>
            </div>
            <div class="card span-3">
              <div class="card-heading">Activity streak <span style="color:#FF923E">●</span></div>
              <div class="metric">7 days</div>
              <div class="muted">Best streak: 12 days</div>
            </div>
            <div class="card span-3">
              <div class="card-heading">Tasks completed <span style="color:#20B978">●</span></div>
              <div class="metric" id="taskCount">0 / ${tasks.length}</div>
              <div class="muted">Your daily progress</div>
            </div>
            <div class="card span-3">
              <div class="card-heading">Weekly goals <span style="color:#F34E9D">●</span></div>
              <div class="metric">68%</div>
              <div class="muted">Progress this week</div>
            </div>

            <div class="card span-7">
              <div class="card-heading">Activity overview <span class="tag tag-blue">This week</span></div>
              <div class="metric">28h 40m</div>
              <div class="muted">Your tracked activity</div>
              <div class="chart" style="margin-top:20px">
                ${[["Mon",45,25],["Tue",70,35],["Wed",55,45],["Thu",90,30],["Fri",65,40],["Sat",35,20],["Sun",60,30]].map(d => `
                  <div class="chart-column">
                    <div class="chart-bars">
                      <div class="chart-bar" style="height:${d[1]}%;background:#3987F7"></div>
                      <div class="chart-bar" style="height:${d[2]}%;background:#FFC43D"></div>
                    </div>
                    <div class="chart-label">${d[0]}</div>
                  </div>
                `).join("")}
              </div>
              <div class="muted" style="margin-top:15px">
                <span class="color-dot" style="background:#3987F7"></span>Focused time
                &nbsp;&nbsp;
                <span class="color-dot" style="background:#FFC43D"></span>Other activities
              </div>
            </div>

            <div class="card span-5">
              <div class="card-heading">Today's habits <span class="tag tag-green">Daily</span></div>
              <div class="habit-grid" id="habitGrid">
                ${habits.map((h, i) => `
                  <div class="habit">
                    <button class="habit-button" data-habit="${i}" style="border:0;background:none;padding:0">
                      <svg class="progress-ring" viewBox="0 0 100 100">
                        <circle class="track" cx="50" cy="50" r="42"></circle>
                        <circle class="value" cx="50" cy="50" r="42"
                          stroke="${h.color}"
                          stroke-dasharray="263.9"
                          stroke-dashoffset="${263.9 * (1 - h.progress / 100)}"></circle>
                        <text x="50" y="55" transform="rotate(90 50 50)"
                          text-anchor="middle" fill="#202438" font-size="17" font-weight="800">
                          ${h.progress}%
                        </text>
                      </svg>
                    </button>
                    <span style="font-size:12px;font-weight:700">${h.name}</span>
                  </div>
                `).join("")}
              </div>
              <div class="muted" style="text-align:center;margin-top:18px">Select a circle to update its progress.</div>
            </div>

            <div class="card span-6">
              <div class="card-heading">Today's focus <span class="tag tag-yellow">To do</span></div>
              <div id="taskList">
                ${tasks.map((task, i) => `
                  <label class="task-row">
                    <input type="checkbox" class="task-check" data-task="${i}">
                    <span>${task}</span>
                  </label>
                `).join("")}
              </div>
            </div>

            <div class="card span-6">
              <div class="card-heading">Upcoming goals <span class="tag tag-pink">In progress</span></div>
              <div style="margin-bottom:20px">
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px">
                  <strong>Personal development</strong><strong>75%</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:75%;background:#F34E9D"></div></div>
              </div>
              <div style="margin-bottom:20px">
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px">
                  <strong>Learning goals</strong><strong>50%</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:50%;background:#3987F7"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px">
                  <strong>Wellness routine</strong><strong>90%</strong>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:90%;background:#20B978"></div></div>
              </div>
            </div>

            <div class="card span-12">
              <div class="card-heading">Your personal space <span class="tag tag-blue">Explore</span></div>
              <div class="grid">
                ${[
                  ["Calendar","Plan your upcoming days","#3987F7"],
                  ["Finances","Track your money","#20B978"],
                  ["Wellness","Your personal wellbeing","#F34E9D"],
                  ["Planner","Organize your schedule","#FF923E"]
                ].map(item => `
                  <div class="span-3" style="padding:15px;border-radius:14px;background:${item[2]}12">
                    <strong>${item[0]}</strong>
                    <p class="muted">${item[1]}</p>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  `;

  const date = document.getElementById("todayDate");
  date.textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  function updateTaskCount() {
    const checked = document.querySelectorAll(".task-check:checked").length;
    document.getElementById("taskCount").textContent = `${checked} / ${document.querySelectorAll(".task-check").length}`;
  }

  document.getElementById("taskList").addEventListener("change", updateTaskCount);

  document.getElementById("addTask").addEventListener("click", () => {
    const name = prompt("What would you like to do?");
    if (!name || !name.trim()) return;

    const row = document.createElement("label");
    row.className = "task-row";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";

    const text = document.createElement("span");
    text.textContent = name.trim();

    row.append(checkbox, text);
    document.getElementById("taskList").appendChild(row);
    updateTaskCount();
  });

  document.getElementById("habitGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-habit]");
    if (!button) return;

    const index = Number(button.dataset.habit);
    habits[index].progress = Math.min(100, habits[index].progress + 10);

    const circle = button.querySelector(".value");
    const label = button.querySelector("text");

    circle.style.strokeDashoffset = 263.9 * (1 - habits[index].progress / 100);
    label.textContent = habits[index].progress;
  });

  document.getElementById("navigation").addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;

    document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
    button.classList.add("active");

    if (button.dataset.page !== "Overview") {
      document.querySelector("#pageContent").innerHTML = `
        <h1 class="page-title">${button.dataset.page}</h1>
        <p class="subtitle">This section is part of the LIFINITY workspace.</p>
        <div class="card" style="margin-top:24px">
          <h3>${button.dataset.page}</h3>
          <p class="muted">This section will be developed in the next build stages.</p>
        </div>
      `;
    } else {
      location.reload();
    }
  });
}
