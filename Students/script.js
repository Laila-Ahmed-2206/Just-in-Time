
/* ==================================================
   JUST IN TIME — STUDENT WORKSPACE
================================================== */

const $ = id => document.getElementById(id);

const KEY = "jit-student-omar-december-v4";

const uid = () =>
    Date.now().toString(36) +
    Math.random().toString(36).slice(2);

const esc = value => String(value ?? "").replace(
    /[&<>"']/g,
    c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c])
);

function dateString(d) {
    return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0")
    ].join("-");
}

const today = () => dateString(new Date());

function addDays(d, n) {
    const x = new Date(d + "T12:00:00");
    x.setDate(x.getDate() + n);
    return dateString(x);
}

function fmt(d) {
    return new Date(d + "T12:00:00").toLocaleDateString(
        "en-GB",
        { day: "numeric", month: "short", year: "numeric" }
    );
}

function daysLeft(d) {
    return Math.round(
        (new Date(d + "T12:00:00") -
        new Date(today() + "T12:00:00")) / 86400000
    );
}

function minutes(t) {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
}

function time(n) {
    return String(Math.floor(n / 60)).padStart(2, "0") +
        ":" + String(n % 60).padStart(2, "0");
}


/* ==================================================
   MODULES
================================================== */

const modules = [
    {
        id: "COM136",
        name: "Software Development I",
        color: "#409fb4"
    },
    {
        id: "COM178",
        name: "Systems Analysis and Design",
        color: "#9863b7"
    },
    {
        id: "COM121",
        name: "Mathematics for Computing",
        color: "#d79c43"
    },
    {
        id: "DEMO104",
        name: "Computer Systems",
        color: "#559b74"
    }
];

const moduleOptions = [
    ...modules.map(m => m.id),
    "Personal"
];

function moduleName(id) {
    return modules.find(m => m.id === id)?.name || "Personal";
}

function moduleColor(id) {
    return modules.find(m => m.id === id)?.color || "#704897";
}


/* ==================================================
   DEMONSTRATION DATA
================================================== */

function demoTask(title, module, type, due, hours,
                  progress, priority, grade = null) {

    return {
        id: uid(),
        title,
        module,
        type,
        due,
        target: addDays(due, -1),
        hours,
        progress,
        priority,
        grade,
        official: true
    };
}

function seed() {

    const tasks = [

        // Upcoming assessments

        demoTask(
            "Differentiation and integration test",
            "COM121", "Test", "2026-12-09",
            6, 25, "High"
        ),

        demoTask(
            "Smart Campus Parking Management System",
            "COM136", "Group assignment", "2026-12-15",
            12, 50, "High"
        ),

        demoTask(
            "JiT system analysis group presentation",
            "COM178", "Group assignment", "2026-12-15",
            10, 50, "High"
        ),

        demoTask(
            "Functions and graphs tutorial",
            "COM121", "Tutorial", "2026-12-13",
            2, 20, "Medium"
        ),

        demoTask(
            "Operating systems worksheet",
            "DEMO104", "Tutorial", "2026-12-17",
            3, 30, "Medium"
        ),

        // Completed assessments — simulated marks

        demoTask("Java programming fundamentals quiz",
            "COM136", "Quiz", "2026-10-22", 2, 100, "Medium", 86),

        demoTask("Java methods and control structures",
            "COM136", "Assignment", "2026-11-05", 5, 100, "Medium", 91),

        demoTask("Arrays and loops lab",
            "COM136", "Lab", "2026-11-26", 3, 100, "Medium", 88),

        demoTask("Requirements engineering quiz",
            "COM178", "Quiz", "2026-10-26", 2, 100, "Medium", 91),

        demoTask("System feasibility report",
            "COM178", "Assignment", "2026-11-12", 6, 100, "Medium", 83),

        demoTask("UML use case diagram",
            "COM178", "Tutorial", "2026-12-03", 3, 100, "Medium", 94),

        demoTask("Algebra and functions test",
            "COM121", "Test", "2026-10-28", 4, 100, "Medium", 80),

        demoTask("Discrete mathematics worksheet",
            "COM121", "Assignment", "2026-11-16", 3, 100, "Medium", 85),

        demoTask("Differentiation practice quiz",
            "COM121", "Quiz", "2026-12-02", 2, 100, "Medium", 90),

        demoTask("Computer architecture lab",
            "DEMO104", "Lab", "2026-10-29", 3, 100, "Medium", 84),

        demoTask("Binary number systems quiz",
            "DEMO104", "Quiz", "2026-11-19", 2, 100, "Medium", 92),

        demoTask("Network architecture worksheet",
            "DEMO104", "Tutorial", "2026-12-04", 3, 100, "Medium", 87)

    ];

    const docs = [

        ["COM136", "Lecture 1 – Algorithms",
            "An algorithm is a finite sequence of steps to solve a problem. Input is processed to produce output. An algorithm should be clear and terminate."],

        ["COM136", "Lecture 6 – Java arrays",
            "Arrays store elements of the same type. Indexing starts at zero. A loop can traverse an array using its length property."],

        ["COM136", "Tutorial – Methods",
            "Methods group reusable instructions. Parameters pass information into methods. A return statement sends a result back."],

        ["COM136", "Smart Campus Parking coursework brief",
            "Create a Java parking management application for occupancy, fees and reports. Allocate programming, testing and documentation responsibilities."],

        ["COM178", "Lecture – Requirements",
            "Functional requirements describe what the system does. Non-functional requirements describe system qualities and constraints."],

        ["COM178", "Tutorial – UML",
            "Actors represent users and external systems. Use cases describe their goals. Associations connect actors to use cases."],

        ["COM178", "Lecture – Project planning",
            "Milestones mark important achievements. Dependencies define task order. The critical path determines minimum project duration."],

        ["COM178", "JiT presentation brief",
            "Present personas, functional and non-functional requirements, use case diagrams, prototype and evaluation."],

        ["COM121", "Lecture – Differentiation",
            "The derivative measures the rate of change. The power rule differentiates x raised to a power. The chain rule handles composite functions."],

        ["COM121", "Tutorial – Integration",
            "Integration reverses differentiation. Substitution simplifies composite expressions. Definite integrals represent accumulated change."],

        ["COM121", "Calculus test revision notes",
            "Revise differentiation, product rule, chain rule, integration by substitution and definite integrals before 9 December."],

        ["DEMO104", "Lecture – Computer architecture",
            "The CPU executes instructions. RAM holds temporary data. Secondary storage retains data after power is removed."],

        ["DEMO104", "Tutorial – Operating systems",
            "An operating system manages processes, memory and files. Scheduling allocates CPU time."],

        ["DEMO104", "Lecture – Binary representation",
            "Binary uses two digits. Each bit represents a power of two. Eight bits make one byte."]

    ].map(([module, title, text]) => ({
        id: uid(),
        module,
        title,
        text,
        type: "Note",
        pinned: false,
        shared: false
    }));

    const cards = [

        ["COM136", "What is an algorithm?",
            "A finite sequence of steps to solve a problem."],

        ["COM136", "What is abstraction?",
            "Removing unnecessary detail and focusing on essential features."],

        ["COM136", "What is an array?",
            "A fixed-length collection of elements of the same type."],

        ["COM136", "What does array.length return?",
            "The number of elements in the array."],

        ["COM136", "What is a method parameter?",
            "A variable in a method declaration that receives an argument."],

        ["COM136", "What is cohesion?",
            "How closely related the responsibilities of a module are."],

        ["COM136", "What is a loop?",
            "A control structure that repeatedly executes instructions."],

        ["COM178", "What is a functional requirement?",
            "A description of a function the system must perform."],

        ["COM178", "What is a non-functional requirement?",
            "A system quality or constraint such as usability or security."],

        ["COM178", "What is a use case?",
            "A description of a goal achieved through actor-system interaction."],

        ["COM178", "What is a milestone?",
            "A significant event or achievement in a project."],

        ["COM178", "What is technical feasibility?",
            "Whether the necessary technology and technical expertise are available."],

        ["COM178", "What is Scrum?",
            "An Agile framework for developing products through iterative sprints."],

        ["COM121", "What is the derivative of x³?",
            "3x²."],

        ["COM121", "What is the chain rule?",
            "Differentiate the outer function and multiply by the derivative of the inner function."],

        ["COM121", "What is the integral of 2x?",
            "x² + C."],

        ["COM121", "What is a definite integral?",
            "The signed accumulated quantity between two bounds."],

        ["COM121", "What is the derivative of eˣ?",
            "eˣ."],

        ["COM121", "What is the product rule?",
            "The derivative of uv is u'v + uv'."],

        ["DEMO104", "What is RAM?",
            "Volatile memory holding data and instructions currently in use."],

        ["DEMO104", "What is the CPU?",
            "The central processing unit that executes instructions."],

        ["DEMO104", "How many bits are in a byte?",
            "Eight bits."],

        ["DEMO104", "What does an operating system do?",
            "Manages hardware, processes, memory and files."],

        ["DEMO104", "What is secondary storage?",
            "Non-volatile storage that retains data without electrical power."]

    ].map(([module, q, a]) => ({
        id: uid(),
        module,
        q,
        a,
        pinned: false
    }));

    const logs = [

        ["COM136", "2026-11-16", 90],
        ["COM178", "2026-11-17", 75],
        ["COM121", "2026-11-18", 120],
        ["DEMO104", "2026-11-19", 60],
        ["COM136", "2026-11-20", 100],
        ["COM178", "2026-11-21", 90],
        ["COM121", "2026-11-22", 120],
        ["DEMO104", "2026-11-23", 75],
        ["COM136", "2026-11-24", 90],
        ["COM178", "2026-11-25", 120],
        ["COM121", "2026-11-26", 100],
        ["DEMO104", "2026-11-27", 90],
        ["COM136", "2026-11-28", 120],
        ["COM178", "2026-11-29", 75],
        ["COM121", "2026-11-30", 90],
        ["DEMO104", "2026-12-01", 60],
        ["COM136", "2026-12-02", 100],
        ["COM178", "2026-12-03", 120],
        ["COM121", "2026-12-04", 90],
        ["DEMO104", "2026-12-05", 60],
        ["COM121", "2026-12-06", 120],
        ["COM136", "2026-12-06", 60]

    ].map(([module, date, length]) => ({
        module, date, length, demo: true
    }));

    const events = [0, 2, 4].map(n => ({
        id: uid(),
        title: "Football practice",
        module: "Personal",
        date: addDays(today(), n),
        start: "18:00",
        end: "19:30",
        repeat: true
    }));

    events.push({
        id: uid(),
        title: "Tutor younger brother",
        module: "Personal",
        date: addDays(today(), 1),
        start: "17:00",
        end: "18:00",
        repeat: false
    });

    modules.forEach((m, i) => {
        events.push({
            id: uid(),
            title: m.name + " lecture",
            module: m.id,
            date: addDays(today(), i),
            start: "10:00",
            end: "12:00",
            repeat: true
        });
    });

    const projects = [

        {
            id: uid(),
            title: "JiT Group 3",
            members: "Omar, Zaina, Salma, Fahad, Thasleema",
            tasks: [
                { id: uid(), title: "Gather requirements", owner: "Omar", done: true },
                { id: uid(), title: "Prepare use case diagrams", owner: "Zaina", done: true },
                { id: uid(), title: "Build prototype", owner: "Salma", done: false },
                { id: uid(), title: "Finalise presentation", owner: "Fahad, Thasleema", done: false }
            ]
        },

        {
            id: uid(),
            title: "Smart Campus Parking Group",
            members: "Omar, Ali, Sara, Noor",
            tasks: [
                { id: uid(), title: "Design algorithms", owner: "Omar", done: true },
                { id: uid(), title: "Implement fee calculation", owner: "Ali", done: true },
                { id: uid(), title: "Test and debug application", owner: "Sara", done: false },
                { id: uid(), title: "Complete documentation", owner: "Noor", done: false }
            ]
        }

    ];

    return {
        tasks,
        docs,
        cards,
        logs,
        events,
        projects,
        sessions: [],
        risks: [],
        distractions: 0,

        settings: {
            start: "15:00",
            end: "21:00",
            daily: 3,
            session: 50,
            break: 10,
            remind: 3,
            days: [0, 1, 2, 3, 4, 5, 6],
            large: false,
            contrast: false
        }
    };
}


/* ==================================================
   SAVED DATA AND APPLICATION STATE
================================================== */

let state;

try {
    state = JSON.parse(localStorage.getItem(KEY)) || seed();
} catch {
    state = seed();
}

state.docs ??= [];
state.cards ??= [];
state.tasks ??= [];
state.events ??= [];
state.logs ??= [];
state.projects ??= [];
state.sessions ??= [];
state.risks ??= [];
state.distractions ??= 0;

let page = "Overview";

let course = "All";
let assignmentFilter = "All";
let assignmentSearch = "";

let resourceModule = "All";
let resourceType = "All";
let resourceQuery = "";

let cardIndex = 0;
let flipped = false;

let selected = today();
let calendarView = "Month";

let showCompleted = false;

let toastTimeout;

function notify(message) {
    $("toast").textContent = message;
    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        $("toast").textContent = "";
    }, 4000);
}

function save() {
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
        notify("Browser storage is full or unavailable. Changes may not persist.");
    }
}

function change() {
    save();
    render();
}

function go(destination) {

    page = destination;

    if (destination !== "Focus Studio") {
        focusMode = false;
    }

    render();

    window.scrollTo({ top: 0, behavior: "instant" });
}


/* ==================================================
   INTERFACE HELPERS
================================================== */

function button(label, action, cls = "") {
    return `
        <button type="button"
                class="${cls}"
                onclick="${esc(action)}">
            ${esc(label)}
        </button>
    `;
}

function action(label, fn, args = [], cls = "") {
    return button(
        label,
        `${fn}(${args.map(a => JSON.stringify(a)).join(",")})`,
        cls
    );
}

function panel(title, html, cls = "") {
    return `
        <section class="panel ${cls}">
            ${title ? `<h2>${esc(title)}</h2>` : ""}
            ${html}
        </section>
    `;
}

function empty(message) {
    return `<p class="empty">${esc(message)}</p>`;
}

function input(label, name, type, value = "", attributes = "") {
    return `
        <label>
            ${esc(label)}
            <input type="${type}"
                   name="${name}"
                   value="${esc(value)}"
                   ${attributes}>
        </label>
    `;
}

function select(label, name, options, selectedValue) {
    return `
        <label>
            ${esc(label)}
            <select name="${name}">
                ${options.map(o => `
                    <option value="${esc(o)}"
                        ${o === selectedValue ? "selected" : ""}>
                        ${esc(o)}
                    </option>
                `).join("")}
            </select>
        </label>
    `;
}

function filterSelect(label, options, value, handler) {
    return `
        <select aria-label="${esc(label)}" onchange="${handler}">
            ${options.map(o => `
                <option value="${esc(o)}"
                    ${o === value ? "selected" : ""}>
                    ${esc(o)}
                </option>
            `).join("")}
        </select>
    `;
}

function textarea(label, name, value = "") {
    return `
        <label>
            ${esc(label)}
            <textarea name="${name}">${esc(value)}</textarea>
        </label>
    `;
}

function progress(value, color = "#704897") {
    return `
        <progress max="100"
                  value="${Math.max(0, Math.min(100, value))}"
                  style="--progress-color:${color}"
                  aria-label="Progress">
        </progress>
    `;
}

function stat(label, value, detail = "", urgent = false) {
    return `
        <div class="stat-card">
            <small>${esc(label)}</small>

            <div class="stat-number ${urgent ? "urgent-text" : ""}">
                ${esc(value)}
            </div>

            <small>${esc(detail)}</small>
        </div>
    `;
}

function table(headers, rows) {
    return `
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        ${headers.map(h => `<th>${esc(h)}</th>`).join("")}
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

function modal(title, html, submit = null) {

    $("editorTitle").textContent = title;
    $("fields").innerHTML = html;
    $("formError").textContent = "";
    $("saveButton").hidden = !submit;
    $("saveButton").disabled = false;

    $("editForm").onsubmit = async e => {

        e.preventDefault();

        if (!submit) return;

        $("saveButton").disabled = true;

        try {
            await submit(
                Object.fromEntries(new FormData(e.target))
            );

            $("editor").close();
            change();

        } catch (error) {
            $("formError").textContent =
                error.message || "Unable to save.";
        } finally {
            $("saveButton").disabled = false;
        }
    };

    if (!$("editor").open) {
        $("editor").showModal();
    }
}

function closeEditor() {
    $("editor").close();
}


/* ==================================================
   TASK CALCULATIONS
================================================== */

function pending() {
    return state.tasks.filter(t => t.progress < 100);
}

function completed() {
    return state.tasks.filter(t => t.progress >= 100);
}

function order(a, b) {

    return a.target.localeCompare(b.target) ||

        a.due.localeCompare(b.due) ||

        ["High", "Medium", "Low"].indexOf(a.priority) -
        ["High", "Medium", "Low"].indexOf(b.priority);
}

function remaining(t) {
    return Math.max(
        0,
        Math.ceil(t.hours * 60 * (1 - t.progress / 100))
    );
}

function urgentTasks() {
    return pending().filter(t =>
        daysLeft(t.due) <= state.settings.remind ||
        daysLeft(t.target) <= state.settings.remind
    ).sort(order);
}

function deadlineLabel(t) {

    if (t.progress >= 100) {
        return "Completed";
    }

    const days = daysLeft(t.due);

    if (days < 0) return "Overdue";
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";

    return days + " days left";
}

function deadlineTag(t) {

    const urgent = t.progress < 100 &&
        (
            daysLeft(t.due) <= state.settings.remind ||
            daysLeft(t.target) <= 0
        );

    return `
        <span class="tag ${
            t.progress >= 100 ? "success" :
            urgent ? "urgent" : ""
        }">
            ${deadlineLabel(t)}
        </span>
    `;
}

function academicTasks() {
    return state.tasks.filter(t => t.module !== "Personal");
}

function statistics() {

    const tasks = academicTasks();
    const done = tasks.filter(t => t.progress >= 100);

    const grades = done.filter(t => Number.isFinite(t.grade));

    return {
        total: tasks.length,
        completed: done.length,

        rate: tasks.length
            ? Math.round(done.length / tasks.length * 100)
            : 0,

        average: grades.length
            ? grades.reduce((sum, t) => sum + t.grade, 0) / grades.length
            : null,

        hours: state.logs.reduce((sum, l) => sum + l.length, 0) / 60
    };
}

function moduleStats(id) {

    const tasks = state.tasks.filter(t => t.module === id);
    const done = tasks.filter(t => t.progress >= 100);
    const grades = done.filter(t => Number.isFinite(t.grade));

    return {
        total: tasks.length,
        completed: done.length,

        average: grades.length
            ? grades.reduce((sum, t) => sum + t.grade, 0) / grades.length
            : null,

        hours: state.logs
            .filter(l => l.module === id)
            .reduce((sum, l) => sum + l.length, 0) / 60,

        completion: tasks.length
            ? Math.round(done.length / tasks.length * 100)
            : 0
    };
}

function gradeText(value) {
    return value === null ? "—" : value.toFixed(1) + "%";
}

function weeklyHours() {
    return state.logs.filter(l =>
        l.date >= addDays(today(), -6) && l.date <= today()
    ).reduce((sum, l) => sum + l.length, 0) / 60;
}


/* ==================================================
   OVERVIEW
================================================== */

function upcomingCard(t) {

    const urgent = daysLeft(t.due) <= state.settings.remind ||
                   daysLeft(t.target) <= 0;

    return `
        <article class="upcoming-task ${urgent ? "urgent" : ""}">

            <div>
                <h3>${esc(t.title)}</h3>

                <small>
                    ${esc(t.module)} · ${esc(t.type)}
                </small>

                <div>
                    <small>Due ${fmt(t.due)}</small>
                </div>
            </div>

            <div class="upcoming-actions">
                ${deadlineTag(t)}

                ${action("Edit", "editTask", [t.id], "compact")}
            </div>

            <div class="task-progress">
                <div class="row between">
                    <small>${t.progress}% completed</small>

                    <small>
                        ${(remaining(t) / 60).toFixed(1)}h remaining
                    </small>
                </div>

                ${progress(t.progress)}
            </div>

        </article>
    `;
}

function moduleCard(m) {

    const s = moduleStats(m.id);

    const resourcesCount =
        state.docs.filter(d => d.module === m.id).length +
        state.cards.filter(c => c.module === m.id).length;

    return `
        <article class="module-card"
                 style="--module-color:${m.color}">

            <small>${m.id}</small>

            <h3>${esc(m.name)}</h3>

            <div class="row between">
                <span>Grade: <strong>${gradeText(s.average)}</strong></span>
                <small>${s.completed}/${s.total} completed</small>
            </div>

            ${progress(s.completion, m.color)}

            <div class="row between">
                <small>${resourcesCount} resources · ${s.hours.toFixed(1)}h studied</small>

                ${action("Open module", "openModule", [m.id], "compact")}
            </div>

        </article>
    `;
}

function overview() {

    const tasks = pending().sort(order);
    const urgent = urgentTasks();
    const stats = statistics();

    const dueWeek = tasks.filter(t => daysLeft(t.due) <= 7);

    const weekWork = dueWeek.reduce(
        (sum, t) => sum + remaining(t), 0
    ) / 60;

    const capacity = Array.from(
        { length: 7 },
        (_, i) => dayCapacity(addDays(today(), i))
    ).reduce((a, b) => a + b, 0) / 60;

    const upcoming = tasks.slice(0, 4);

    return `

        <div class="overview-actions">
            ${button("+ Add task", "editTask()", "primary")}

            ${button("Generate study plan", "generateAndOpen()")}
        </div>

        <div class="stat-grid">

            ${stat("Urgent tasks", urgent.length, "Require attention", urgent.length > 0)}

            ${stat("Upcoming tasks", tasks.length, "Incomplete work")}

            ${stat("Average grade", gradeText(stats.average), "Recorded assessments")}

            ${stat("Study time", stats.hours.toFixed(1) + "h", "Recorded study sessions")}

        </div>

        <div class="two-column">

            <section class="panel">

                <div class="panel-heading">
                    <h2>Upcoming assessments</h2>

                    ${button("View all", "go('Assignments')", "compact")}
                </div>

                <div class="upcoming-list">
                    ${upcoming.map(upcomingCard).join("") ||
                      empty("You have no outstanding tasks.")}
                </div>

            </section>

            <div>

                ${panel("Workload this week", `

                    <div class="row between">
                        <small>Estimated work remaining</small>
                        <strong>${weekWork.toFixed(1)}h</strong>
                    </div>

                    <div class="row between">
                        <small>Available study time</small>
                        <strong>${capacity.toFixed(1)}h</strong>
                    </div>

                    <div style="margin:14px 0">
                        ${progress(
                            capacity ? weekWork / capacity * 100 : 100,
                            weekWork > capacity ? "#c44f60" : "#559b74"
                        )}
                    </div>

                    <span class="tag ${weekWork > capacity ? "urgent" : "success"}">
                        ${weekWork > capacity
                            ? "Workload exceeds estimated capacity"
                            : "Workload fits estimated capacity"}
                    </span>

                `)}

                ${panel("Recommended starting dates",

                    tasks.slice(0, 4).map(t => {

                        const start = recommendedStart(t);

                        return `
                            <div class="recommendation">
                                <strong>${esc(t.title)}</strong>

                                <div>
                                    <small>
                                        ${!start || start <= today()
                                            ? "Start as soon as possible"
                                            : fmt(start)}
                                    </small>
                                </div>
                            </div>
                        `;
                    }).join("") || empty("No tasks.")
                )}

            </div>

        </div>

        <section class="panel">

            <div class="panel-heading">
                <h2>My modules</h2>
                <span class="muted">4 enrolled modules</span>
            </div>

            <div class="module-grid">
                ${modules.map(moduleCard).join("")}
            </div>

        </section>
    `;
}

function openModule(id) {
    course = id;
    go("Module");
}

function openModuleResources(id) {
    resourceModule = id;
    resourceType = "All";
    resourceQuery = "";
    go("Resources");
}

function modulePage() {

    const s = moduleStats(course);

    return `
        <div class="toolbar">

            ${button("← Overview", "go('Overview')")}

            ${action("Open module resources", "openModuleResources", [course], "primary")}

        </div>

        <div class="grid" style="margin-bottom:16px">

            ${stat("Average grade", gradeText(s.average))}
            ${stat("Study time", s.hours.toFixed(1) + "h")}
            ${stat("Completed", s.completed + "/" + s.total)}

        </div>

        ${panel("Outstanding assessments",
            taskTable(pending().filter(t => t.module === course).sort(order))
        )}

        ${panel("Completed assessments",
            taskTable(completed().filter(t => t.module === course), true)
        )}
    `;
}


/* ==================================================
   ASSIGNMENTS
================================================== */

function taskTable(tasks, isCompleted = false) {

    if (!tasks.length) {
        return empty("No tasks to display.");
    }

    const rows = tasks.map(t => `

        <tr>

            <td class="task-title">
                ${esc(t.title)}

                <small>${esc(t.module)} · ${esc(t.type)}</small>
            </td>

            <td>
                ${fmt(t.due)}
                <small>Target: ${fmt(t.target)}</small>
            </td>

            <td>
                ${deadlineTag(t)}
                <small>${esc(t.priority)} priority</small>
            </td>

            <td>
                ${progress(t.progress)}

                <small>${t.progress}%</small>
            </td>

            <td>
                ${isCompleted
                    ? (Number.isFinite(t.grade) ? t.grade + "%" : "—")
                    : (remaining(t) / 60).toFixed(1) + "h"
                }
            </td>

            <td>
                <div class="table-actions">

                    ${action("Edit", "editTask", [t.id], "compact")}

                    ${!isCompleted
                        ? action("Complete", "completeTask", [t.id], "compact")
                        : ""
                    }

                </div>
            </td>

        </tr>

    `).join("");

    return table([
        "Assessment",
        "Deadline",
        "Status",
        "Progress",
        isCompleted ? "Grade" : "Remaining",
        "Actions"
    ], rows);
}

function filteredTasks() {

    return state.tasks.filter(t => {

        const matchesModule =
            assignmentFilter === "All" ||
            t.module === assignmentFilter;

        const matchesQuery =
            (t.title + " " + t.module + " " + t.type)
                .toLowerCase()
                .includes(assignmentSearch.toLowerCase());

        return matchesModule && matchesQuery;
    });
}

function assignmentResults() {

    const tasks = filteredTasks();

    const active = tasks
        .filter(t => t.progress < 100)
        .sort(order);

    const done = tasks
        .filter(t => t.progress >= 100)
        .sort((a, b) => b.due.localeCompare(a.due));

    return `

        ${panel(
            "Outstanding tasks (" + active.length + ")",
            taskTable(active)
        )}

        <details class="completed-section"
                 ${showCompleted ? "open" : ""}
                 ontoggle="showCompleted=this.open">

            <summary>
                Completed assignments (${done.length})
            </summary>

            ${taskTable(done, true)}

        </details>
    `;
}

function assignments() {

    return `

        <div class="toolbar">

            ${button("+ Add task", "editTask()", "primary")}

            <input class="search"
                   type="search"
                   placeholder="Search assignments..."
                   aria-label="Search assignments"
                   value="${esc(assignmentSearch)}"
                   oninput="assignmentSearch=this.value; updateAssignments()">

            ${filterSelect(
                "Filter assignments",
                ["All", ...moduleOptions],
                assignmentFilter,
                "assignmentFilter=this.value; updateAssignments()"
            )}

        </div>

        <div id="assignmentResults">
            ${assignmentResults()}
        </div>
    `;
}

function updateAssignments() {
    $("assignmentResults").innerHTML = assignmentResults();
}

function editTask(id = "", docId = "") {

    const t = state.tasks.find(x => x.id === id);

    const doc = state.docs.find(d => d.id === docId);

    const f = t || {
        title: doc ? "Review " + doc.title : "",
        module: doc?.module || "Personal",
        type: "Personal task",
        due: addDays(today(), 3),
        target: addDays(today(), 2),
        hours: 2,
        progress: 0,
        priority: "Medium"
    };

    modal(t ? "Edit task" : "Add task", `

        ${t?.official
            ? `
                <p><strong>${esc(t.title)}</strong></p>
                <p>Official deadline: ${fmt(t.due)}</p>
              `
            : `
                ${input("Task title", "title", "text", f.title, "required")}

                <div class="form-grid two">
                    ${select("Module", "module", moduleOptions, f.module)}

                    ${select("Type", "type",
                        [
                            "Personal task", "Tutorial",
                            "Assignment", "Group assignment",
                            "Test", "Lab", "Quiz"
                        ],
                        f.type
                    )}

                    ${input("Deadline", "due", "date", f.due, "required")}
                </div>
              `
        }

        <div class="form-grid two">

            ${input("Personal target", "target", "date", f.target, "required")}

            ${input("Estimated hours", "hours", "number", f.hours,
                'required min="0.25" max="150" step="0.25"')}

            ${input("Completion (%)", "progress", "number", f.progress,
                'required min="0" max="100" step="0.1"')}

            ${select("Priority", "priority",
                ["High", "Medium", "Low"], f.priority)}

        </div>

        ${t && !t.official
            ? action("Delete task", "deleteTask", [t.id], "danger")
            : ""
        }

    `, v => {

        const due = t?.official ? t.due : v.due;

        if (v.target > due) {
            throw Error("Personal target cannot be after the deadline.");
        }

        if (!t?.official && !v.title.trim()) {
            throw Error("Enter a task title.");
        }

        const details = {
            target: v.target,
            hours: Number(v.hours),
            progress: Number(v.progress),
            priority: v.priority
        };

        if (t) {

            Object.assign(t, details);

            if (!t.official) {
                Object.assign(t, {
                    title: v.title.trim(),
                    module: v.module,
                    type: v.type,
                    due
                });
            }

        } else {

            state.tasks.push({
                ...details,
                id: uid(),
                title: v.title.trim(),
                module: v.module,
                type: v.type,
                due,
                official: false,
                grade: null,
                docId
            });
        }

        state.sessions = state.sessions.filter(
            s => s.done || s.task !== id
        );

        state.risks = [];
    });
}

function completeTask(id) {

    const task = state.tasks.find(t => t.id === id);

    if (!task) return;

    task.progress = 100;

    state.sessions = state.sessions.filter(
        s => s.done || s.task !== id
    );

    state.risks = [];

    change();

    notify("Task marked as completed.");
}

function deleteTask(id) {

    const t = state.tasks.find(x => x.id === id);

    if (!t || t.official) return;

    if (!confirm("Delete this personal task?")) return;

    state.tasks = state.tasks.filter(x => x.id !== id);

    state.sessions = state.sessions.filter(
        s => s.done || s.task !== id
    );

    state.risks = [];

    closeEditor();
    change();
}

function showReminders() {

    modal(
        "Upcoming reminders",
        urgentTasks().map(upcomingCard).join("") ||
        empty("No urgent reminders.")
    );
}


/* ==================================================
   CALENDAR
================================================== */

function eventsOn(d) {

    return state.events.filter(e =>

        e.date === d ||

        (
            e.repeat &&
            d >= e.date &&
            new Date(e.date + "T12:00:00").getDay() ===
            new Date(d + "T12:00:00").getDay()
        )
    );
}

function itemsOn(d) {

    return [

        ...eventsOn(d).map(e => ({
            title: e.title,
            when: e.start + "–" + e.end,
            id: e.id
        })),

        ...state.tasks
            .filter(t => t.due === d || t.target === d)
            .map(t => ({
                title: t.title,
                when: t.due === d ? "Deadline" : "Personal target"
            })),

        ...state.sessions
            .filter(s => s.date === d)
            .map(s => ({
                title: state.tasks.find(t => t.id === s.task)?.title ||
                       "Study session",

                when: s.start + "–" + s.end + (s.done ? " ✓" : "")
            }))

    ];
}

function dailyCalendar(d) {

    const items = itemsOn(d);

    return `

        <div class="item">

            <h3>${fmt(d)}</h3>

            ${items.map(i => `
                <div class="row between" style="margin:8px 0">

                    <div>
                        <span class="tag">${esc(i.when)}</span>
                        ${esc(i.title)}
                    </div>

                    ${i.id
                        ? action("Remove", "removeEvent", [i.id], "compact")
                        : ""
                    }

                </div>
            `).join("") || empty("No scheduled events.")}

        </div>
    `;
}

function eventForm(docId = "", projectId = "") {

    const doc = state.docs.find(d => d.id === docId);
    const project = state.projects.find(p => p.id === projectId);

    modal("Add calendar event", `

        ${input("Event title", "title", "text",
            doc ? "Review " + doc.title :
            project ? project.title + " meeting" : "",
            "required")}

        ${select("Module", "module", moduleOptions, doc?.module || "Personal")}

        <div class="form-grid two">

            ${input("Date", "date", "date", selected, "required")}

            ${select("Repeat weekly", "repeat", ["No", "Yes"], "No")}

            ${input("Start", "start", "time", "17:00", "required")}

            ${input("End", "end", "time", "18:00", "required")}

        </div>

    `, v => {

        if (!v.title.trim() || v.end <= v.start) {
            throw Error("Enter a title and valid start and end times.");
        }

        const overlaps = e =>
            v.start < e.end && v.end > e.start;

        if (
            eventsOn(v.date).some(overlaps) ||
            state.sessions.some(s => s.date === v.date && overlaps(s))
        ) {
            throw Error("This conflicts with an existing event or study session.");
        }

        state.events.push({
            ...v,
            id: uid(),
            repeat: v.repeat === "Yes",
            docId,
            projectId
        });
    });
}

function removeEvent(id) {

    if (!confirm("Remove this event and its repeats?")) return;

    state.events = state.events.filter(e => e.id !== id);

    change();
}

function pickDate(d) {
    selected = d;
    calendarView = "Day";
    render();
}

function shiftCalendar(n) {

    const x = new Date(selected + "T12:00:00");

    if (calendarView === "Month") {

        x.setDate(1);
        x.setMonth(x.getMonth() + n);

    } else if (calendarView === "Year") {

        x.setMonth(0, 1);
        x.setFullYear(x.getFullYear() + n);

    } else {

        x.setDate(
            x.getDate() + n * (calendarView === "Week" ? 7 : 1)
        );
    }

    selected = dateString(x);
    render();
}

function calendar() {

    const first = selected.slice(0, 7) + "-01";

    const offset =
        (new Date(first + "T12:00:00").getDay() + 6) % 7;

    let calendarBody = "";

    const heading = calendarView === "Year"
        ? selected.slice(0, 4)

        : calendarView === "Month"
            ? new Date(selected + "T12:00:00").toLocaleDateString(
                "en-GB",
                { month: "long", year: "numeric" }
              )

            : fmt(selected);

    if (calendarView === "Month") {

        const cells = Array.from({ length: 42 }, (_, i) => {

            const d = addDays(first, i - offset);
            const items = itemsOn(d);

            return `

                <button class="day
                    ${d === today() ? "today" : ""}
                    ${d.slice(0, 7) !== selected.slice(0, 7) ? "outside" : ""}"

                    aria-label="${fmt(d)}: ${items.length} events"

                    onclick="pickDate('${d}')">

                    ${Number(d.slice(-2))}

                    ${items.slice(0, 2).map(x =>
                        `<span>${esc(x.title)}</span>`
                    ).join("")}

                    ${items.length > 2
                        ? `<small>+${items.length - 2} more</small>`
                        : ""
                    }

                </button>
            `;
        }).join("");

        calendarBody = `

            <div class="calendar">

                ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                    .map(d => `<small>${d}</small>`).join("")}

                ${cells}

            </div>
        `;

    } else if (calendarView === "Year") {

        calendarBody = `

            <div class="grid">

                ${Array.from({ length: 12 }, (_, i) => {

                    const month = selected.slice(0, 4) + "-" +
                        String(i + 1).padStart(2, "0") + "-01";

                    return button(
                        new Date(month + "T12:00:00").toLocaleDateString(
                            "en-GB", { month: "long" }
                        ),

                        `selected='${month}';calendarView='Month';render()`
                    );

                }).join("")}

            </div>
        `;

    } else if (calendarView === "Week") {

        calendarBody = Array.from(
            { length: 7 },
            (_, i) => dailyCalendar(addDays(selected, i))
        ).join("");

    } else {

        calendarBody = dailyCalendar(selected);
    }

    return panel("Academic & personal calendar", `

        <div class="toolbar">

            ${["Year", "Month", "Week", "Day"].map(v => button(
                v,
                `calendarView='${v}';render()`,
                v === calendarView ? "primary" : ""
            )).join("")}

            ${button("Today", "selected=today();render()")}

            ${button("+ Event", "eventForm()", "primary")}

        </div>

        <div class="row between">

            ${button("‹ Previous", "shiftCalendar(-1)")}

            <strong>${heading}</strong>

            ${button("Next ›", "shiftCalendar(1)")}

        </div>

        ${calendarBody}

    `) + panel("Import personal calendar", `

        <p class="muted">
            CSV format: title,date,start,end
            · YYYY-MM-DD · HH:MM
        </p>

        <input type="file"
               accept=".csv"
               aria-label="Import calendar"
               onchange="importCalendar(this)">

    `);
}

async function importCalendar(el) {

    try {

        if (!el.files[0]) return;

        const lines = (await el.files[0].text())
            .trim()
            .split(/\r?\n/);

        if (lines.shift().trim().toLowerCase() !== "title,date,start,end") {
            throw Error("Invalid CSV header.");
        }

        const imported = lines.filter(Boolean).map(line => {

            const [title, d, start, end, ...extra] =
                line.split(",").map(x => x.trim());

            const validTime = /^([01]\d|2[0-3]):[0-5]\d$/;

            if (
                extra.length ||
                !title ||
                !/^\d{4}-\d{2}-\d{2}$/.test(d) ||
                dateString(new Date(d + "T12:00:00")) !== d ||
                !validTime.test(start) ||
                !validTime.test(end) ||
                end <= start
            ) {
                throw Error("Invalid row: " + line);
            }

            return {
                id: uid(),
                title,
                date: d,
                start,
                end,
                module: "Personal",
                repeat: false
            };
        });

        state.events.push(...imported);

        change();
        notify("Calendar imported. Regenerate your study plan.");

    } catch (error) {
        notify(error.message);
    }
}


/* ==================================================
   SMART STUDY PLANNER
================================================== */

function dayCapacity(d) {

    const k = state.settings;

    if (!k.days.includes(new Date(d + "T12:00:00").getDay())) {
        return 0;
    }

    const start = minutes(k.start);
    const end = minutes(k.end);

    const busy = eventsOn(d).map(e => [
        Math.max(start, minutes(e.start)),
        Math.min(end, minutes(e.end))
    ]).filter(([a, b]) => b > a)
      .sort((a, b) => a[0] - b[0]);

    let free = end - start;
    let last = start;

    for (const [a, b] of busy) {
        free -= Math.max(0, b - Math.max(a, last));
        last = Math.max(last, b);
    }

    return Math.max(0, Math.min(k.daily * 60, free));
}

function recommendedStart(t) {

    let left = remaining(t);

    for (let i = 0; i < 90; i++) {

        const d = addDays(t.target, -i);

        left -= dayCapacity(d);

        if (left <= 0) return d;
    }

    return null;
}

function generate() {

    const k = state.settings;

    const sessions = state.sessions.filter(s => s.done);

    const risks = [];

    for (const task of pending().sort(order)) {

        let left = remaining(task);

        for (let i = 0; i < 90 && left > 0; i++) {

            const d = addDays(today(), i);

            if (d > task.target) break;

            if (!k.days.includes(
                new Date(d + "T12:00:00").getDay()
            )) continue;

            let used = sessions
                .filter(s => s.date === d)
                .reduce((sum, s) => sum + s.length, 0);

            let start = minutes(k.start);
            const end = minutes(k.end);

            if (i === 0) {

                const now = new Date();

                start = Math.max(
                    start,
                    now.getHours() * 60 + now.getMinutes()
                );
            }

            for (let m = start; m < end && left > 0;) {

                let len = Math.min(
                    k.session,
                    left,
                    Math.floor(k.daily * 60 - used),
                    end - m
                );

                if (len <= 0) break;

                const busy = [
                    ...eventsOn(d),
                    ...sessions.filter(s => s.date === d)
                ].map(e => [
                    minutes(e.start),
                    minutes(e.end) + k.break
                ]).sort((a, b) => a[0] - b[0]);

                const clash = busy.find(([a, b]) =>
                    m < b && m + len + k.break > a
                );

                if (clash) {

                    const gap = clash[0] - m - k.break;

                    if (gap >= 10) {

                        len = Math.min(len, gap);

                    } else {

                        m = clash[1];
                        continue;
                    }
                }

                sessions.push({
                    id: uid(),
                    task: task.id,
                    date: d,
                    start: time(m),
                    end: time(m + len),
                    length: len,
                    done: false
                });

                used += len;
                left -= len;

                m += len + k.break;
            }
        }

        if (left > 0) {

            risks.push(
                task.title + " — " +
                (left / 60).toFixed(1) +
                "h unscheduled before personal target"
            );
        }
    }

    state.sessions = sessions;
    state.risks = risks;

    change();
    notify("Study plan generated.");
}

function generateAndOpen() {
    generate();
    go("Smart Planner");
}

function record(taskId, length) {

    const task = state.tasks.find(t => t.id === taskId);

    if (task && task.hours > 0) {

        task.progress = Math.min(
            100,
            Math.round(
                (task.progress + length / (task.hours * 60) * 100) * 10
            ) / 10
        );
    }

    state.logs.push({
        module: task?.module || "Personal",
        taskId: task?.id || "",
        title: task?.title || "General study",
        length,
        date: today()
    });

    if (task?.progress >= 100) {

        state.sessions = state.sessions.filter(
            s => s.done || s.task !== taskId
        );
    }
}

function finishSession(id) {

    const session = state.sessions.find(s => s.id === id);

    if (!session || session.done) return;

    session.done = true;

    record(session.task, session.length);

    change();

    notify("Study session completed.");
}

function sessionTable(sessions, done = false) {

    if (!sessions.length) {

        return empty(
            done ? "No completed sessions." :
                   "No study sessions scheduled. Generate a study plan."
        );
    }

    const sorted = sessions.slice().sort((a, b) =>
        a.date.localeCompare(b.date) ||
        a.start.localeCompare(b.start)
    );

    let lastDate = "";

    const rows = sorted.map(s => {

        const task = state.tasks.find(t => t.id === s.task);

        let heading = "";

        if (lastDate !== s.date) {

            heading = `
                <tr class="date-row">
                    <td colspan="5">${fmt(s.date)}</td>
                </tr>
            `;

            lastDate = s.date;
        }

        return heading + `

            <tr>

                <td>
                    <strong>${esc(task?.title || "Study session")}</strong>
                </td>

                <td>${esc(task?.module || "Personal")}</td>

                <td>${s.start}–${s.end}</td>

                <td>${s.length} min</td>

                <td>
                    ${done
                        ? '<span class="tag success">Completed</span>'
                        : action("Mark done", "finishSession", [s.id], "compact")
                    }
                </td>

            </tr>
        `;
    }).join("");

    return table(
        ["Study session", "Module", "Time", "Duration", "Status"],
        rows
    );
}

function planner() {

    const active = state.sessions.filter(s => !s.done);
    const done = state.sessions.filter(s => s.done);

    const scheduled = active.reduce(
        (sum, s) => sum + s.length, 0
    ) / 60;

    return `

        <div class="toolbar">

            ${button("Generate / regenerate", "generate()", "primary")}

            ${button("Set availability", "go('Settings')")}

            ${button("Open calendar", "go('Calendar')")}

        </div>

        <div class="grid" style="margin-bottom:15px">

            ${stat("Upcoming sessions", active.length)}

            ${stat("Scheduled study time", scheduled.toFixed(1) + "h")}

            ${stat("Deadline risks", state.risks.length, "", state.risks.length > 0)}

        </div>

        ${state.risks.map(r => `
            <div class="risk-strip">
                <strong>Attention:</strong> ${esc(r)}
            </div>
        `).join("")}

        ${panel("Study plan", sessionTable(active))}

        <details class="completed-section">

            <summary>Completed study sessions (${done.length})</summary>

            ${sessionTable(done, true)}

        </details>
    `;
}


/* ==================================================
   RESOURCE FILE STORAGE — INDEXEDDB
================================================== */

function openFileDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open("jit-resource-files", 1);

        request.onupgradeneeded = () => {

            const db = request.result;

            if (!db.objectStoreNames.contains("files")) {
                db.createObjectStore("files");
            }
        };

        request.onsuccess = () => resolve(request.result);

        request.onerror = () =>
            reject(Error("Unable to access local file storage."));
    });
}

async function storeFile(id, file) {

    const db = await openFileDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("files", "readwrite");

        transaction.objectStore("files").put(file, id);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = transaction.onabort = () => {
            db.close();
            reject(Error("File could not be stored. Check browser storage space."));
        };
    });
}

async function getFile(id) {

    const db = await openFileDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("files", "readonly");

        const request = transaction.objectStore("files").get(id);

        request.onsuccess = () => {
            db.close();
            resolve(request.result);
        };

        request.onerror = () => {
            db.close();
            reject(Error("Unable to retrieve attachment."));
        };
    });
}

async function removeFile(id) {

    const db = await openFileDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("files", "readwrite");

        transaction.objectStore("files").delete(id);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = transaction.onabort = () => {
            db.close();
            reject(Error("The attachment could not be removed."));
        };
    });
}


/* ==================================================
   RESOURCES
================================================== */

function fileType(name = "") {

    const ext = name.split(".").pop().toLowerCase();

    if (["ppt", "pptx"].includes(ext)) return "PowerPoint";
    if (ext === "pdf") return "PDF";
    if (["doc", "docx", "txt", "rtf", "odt"].includes(ext)) return "Document";
    if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) return "Image";

    return "Other";
}

function resourceKind(d) {

    if (d.url) return "Link";

    if (d.file) return fileType(d.file);

    return d.type || "Note";
}

function cardModule(c) {

    if (c.module) return c.module;

    const q = c.q.toLowerCase();

    if (/algorithm|java|array|method|cohesion|abstraction|loop/.test(q)) {
        return "COM136";
    }

    if (/requirement|use case|milestone|scrum|feasibility/.test(q)) {
        return "COM178";
    }

    if (/derivative|integral|chain rule|product rule/.test(q)) {
        return "COM121";
    }

    if (/ram|cpu|byte|operating|storage/.test(q)) {
        return "DEMO104";
    }

    return "Personal";
}

function resourceList() {

    const documents = state.docs.map(d => ({
        ...d,
        kind: resourceKind(d)
    }));

    const cards = state.cards.map(c => ({
        ...c,
        title: c.q,
        text: "Revision flashcard",
        module: cardModule(c),
        kind: "Flashcard"
    }));

    return [...documents, ...cards];
}

function matchingResources() {

    return resourceList().filter(r => {

        const matchesModule =
            resourceModule === "All" ||
            r.module === resourceModule;

        const matchesType =
            resourceType === "All" ||
            resourceType === r.kind ||
            (resourceType === "Pinned" && r.pinned);

        const matchesSearch =
            (r.title + " " + r.module + " " + (r.text || ""))
                .toLowerCase()
                .includes(resourceQuery.toLowerCase());

        return matchesModule && matchesType && matchesSearch;

    }).sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
}

function resourceIcon(type) {

    const icons = {
        PowerPoint: "PPT",
        PDF: "PDF",
        Document: "DOC",
        Note: "NOTE",
        Link: "URL",
        Image: "IMG",
        Flashcard: "Q&A",
        Other: "FILE"
    };

    return `
        <div class="file-icon ${type.toLowerCase()}">
            ${icons[type] || "FILE"}
        </div>
    `;
}

function resourceCard(r) {

    const isCard = r.kind === "Flashcard";

    return `

        <article class="resource-card">

            <div class="row between">

                ${resourceIcon(r.kind)}

                <button type="button"
                        class="pin ${r.pinned ? "pinned" : ""}"
                        aria-label="${r.pinned ? "Unpin" : "Pin"} resource"
                        onclick="togglePin('${esc(r.id)}',${isCard})">

                    ${r.pinned ? "★" : "☆"}

                </button>

            </div>

            <h3>${esc(r.title)}</h3>

            <div class="row">

                <span class="tag">${esc(r.module)}</span>

                <small>${esc(r.kind)}</small>

                ${r.shared ? '<span class="tag success">Group (demo)</span>' : ""}

            </div>

            <p class="resource-description">

                ${esc(
                    r.file || r.url ||
                    (r.text || "").slice(0, 92)
                )}

            </p>

            <div class="resource-actions row">

                ${action(
                    isCard ? "Revise" : "Open",
                    isCard ? "openCard" : "openDoc",
                    [r.id],
                    "primary compact"
                )}

                ${isCard
                    ? action("Edit", "newCard", ["", r.id], "compact")
                    : action("Edit", "editResource", [r.id], "compact")
                }

            </div>

            <details class="resource-more">

                <summary>More actions</summary>

                <div class="row">

                    ${!isCard ? `
                        ${action("Summarise", "summariseResource", [r.id], "compact")}

                        ${action("Make flashcard", "newCard", [r.id], "compact")}

                        ${action("Create task", "editTask", ["", r.id], "compact")}

                        ${action("Calendar event", "eventForm", [r.id], "compact")}

                        ${action(
                            r.shared ? "Make private" : "Share (demo)",
                            "shareResource", [r.id], "compact"
                        )}
                    ` : ""}

                    ${action("Delete", "deleteResource", [r.id, isCard], "compact danger")}

                </div>

            </details>

        </article>
    `;
}

function resourceResults() {

    const list = matchingResources();

    return `

        <p class="muted">${list.length} resources</p>

        <div class="resource-grid">
            ${list.map(resourceCard).join("")}
        </div>

        ${!list.length ? empty("No matching resources.") : ""}
    `;
}

function updateResources() {

    if ($("resourceResults")) {
        $("resourceResults").innerHTML = resourceResults();
    }
}

function setResourceType(type) {

    resourceType = type;
    render();
}

function resources() {

    const categories = [
        "All",
        "Pinned",
        "PowerPoint",
        "PDF",
        "Document",
        "Note",
        "Link",
        "Flashcard",
        "Image",
        "Other"
    ];

    return `

        <section class="panel">

            <div class="panel-heading">

                <h2>My resources</h2>

                <div class="row">

                    ${button("+ Upload files", "uploadResources()", "primary")}

                    ${button("+ Note", "newNote()")}

                    ${button("+ Link", "newLink()")}

                    ${button("+ Flashcard", "newCard()")}

                </div>

            </div>

            <div class="toolbar">

                <input type="search"
                       class="search"
                       aria-label="Search resources"
                       placeholder="Search PowerPoints, notes, flashcards..."
                       value="${esc(resourceQuery)}"
                       oninput="resourceQuery=this.value;updateResources()">

                ${filterSelect(
                    "Filter resources by module",
                    ["All", ...moduleOptions],
                    resourceModule,
                    "resourceModule=this.value;updateResources()"
                )}

            </div>

            <div class="resource-tabs">

                ${categories.map(type => action(
                    type === "All" ? "All materials" : type,
                    "setResourceType",
                    [type],
                    resourceType === type ? "active" : ""
                )).join("")}

            </div>

            <div class="row between">

                <small>Personal study materials and quick access</small>

                ${button("Revise flashcards", "startRevision()", "compact")}

            </div>

            <div id="resourceResults">
                ${resourceResults()}
            </div>

        </section>
    `;
}

function togglePin(id, isCard) {

    const item = (isCard ? state.cards : state.docs)
        .find(r => r.id === id);

    if (!item) return;

    item.pinned = !item.pinned;

    save();
    updateResources();
}

function uploadResources() {

    modal("Upload study materials", `

        ${select("Module", "module", moduleOptions,
            resourceModule === "All" ? "COM136" : resourceModule)}

        <label>
            Select files

            <input type="file"
                   name="attachments"
                   multiple
                   required
                   accept=".ppt,.pptx,.pdf,.doc,.docx,.txt,.rtf,.odt,.png,.jpg,.jpeg,.webp,.gif,.csv,.zip">
        </label>

        ${textarea("Optional description", "text")}

        <p class="muted">
            Files are saved in this browser. They are not uploaded to a university server.
        </p>

    `, async v => {

        const files = [
            ...document.querySelector('[name="attachments"]').files
        ];

        if (!files.length) {
            throw Error("Select at least one file.");
        }

        const additions = [];

        try {

            for (const file of files) {

                const id = uid();

                await storeFile(id, file);

                additions.push({
                    id,
                    module: v.module,
                    title: file.name.replace(/\.[^.]+$/, ""),
                    text: v.text,
                    file: file.name,
                    mime: file.type,
                    storedFile: true,
                    type: fileType(file.name),
                    pinned: false,
                    shared: false
                });
            }

        } catch (error) {

            for (const item of additions) {
                try {
                    await removeFile(item.id);
                } catch {}
            }

            throw error;
        }

        state.docs.push(...additions);

        resourceModule = v.module;
        resourceType = "All";
        resourceQuery = "";

        notify(files.length + " file(s) added.");
    });
}

function newNote() {

    modal("Add study notes", `

        ${input("Title", "title", "text", "", "required")}

        ${select("Module", "module", moduleOptions,
            resourceModule === "All" ? "COM136" : resourceModule)}

        ${textarea("Notes", "text")}

    `, v => {

        if (!v.title.trim() || !v.text.trim()) {
            throw Error("Enter a title and notes.");
        }

        state.docs.push({
            id: uid(),
            title: v.title.trim(),
            module: v.module,
            text: v.text,
            type: "Note",
            pinned: false,
            shared: false
        });

        resourceType = "All";
        resourceModule = v.module;
        resourceQuery = "";
    });
}

function validURL(value) {

    let url;

    try {
        url = new URL(value);
    } catch {
        throw Error("Enter a valid website URL.");
    }

    if (!["http:", "https:"].includes(url.protocol)) {
        throw Error("Only HTTP and HTTPS links are supported.");
    }

    return url.href;
}

function newLink() {

    modal("Save a useful link", `

        ${input("Title", "title", "text", "", "required")}

        ${select("Module", "module", moduleOptions,
            resourceModule === "All" ? "COM136" : resourceModule)}

        ${input("Website URL", "url", "url", "", "required")}

        ${textarea("Description", "text")}

    `, v => {

        if (!v.title.trim()) {
            throw Error("Enter a title.");
        }

        state.docs.push({
            id: uid(),
            title: v.title.trim(),
            module: v.module,
            url: validURL(v.url),
            text: v.text,
            type: "Link",
            pinned: false,
            shared: false
        });

        resourceType = "All";
        resourceModule = v.module;
        resourceQuery = "";
    });
}

function editResource(id) {

    const d = state.docs.find(r => r.id === id);

    if (!d) return;

    modal("Edit resource", `

        ${input("Title", "title", "text", d.title, "required")}

        ${select("Module", "module", moduleOptions, d.module)}

        ${d.url
            ? input("Website URL", "url", "url", d.url, "required")
            : ""
        }

        ${textarea("Notes or description", "text", d.text || "")}

    `, v => {

        if (!v.title.trim()) {
            throw Error("Enter a title.");
        }

        if (d.url) {
            v.url = validURL(v.url);
        }

        Object.assign(d, v);
    });
}

async function openDoc(id) {

    const d = state.docs.find(x => x.id === id);

    if (!d) return;

    if (d.url) {

        try {
            window.open(validURL(d.url), "_blank", "noopener,noreferrer");
        } catch (e) {
            notify(e.message);
        }

        return;
    }

    modal(d.title, `

        <div class="row">
            <span class="tag">${esc(d.module)}</span>
            <span class="tag neutral">${esc(resourceKind(d))}</span>
        </div>

        <p class="readable-text" style="margin-top:15px">
            ${esc(d.text || "")}
        </p>

        <div id="attachmentArea"></div>

    `);

    const area = $("attachmentArea");

    try {

        if (d.storedFile) {

            const file = await getFile(d.id);

            if (!file) {
                throw Error("The saved attachment is unavailable.");
            }

            const url = URL.createObjectURL(file);

            if (!area.isConnected) {
                URL.revokeObjectURL(url);
                return;
            }

            addAttachment(area, url, d.file, d.mime);

            $("editor").addEventListener(
                "close",
                () => setTimeout(() => URL.revokeObjectURL(url), 1000),
                { once: true }
            );

        } else if (d.data && /^data:/i.test(d.data)) {

            // Compatibility with older JiT attachments.

            const response = await fetch(d.data);
            const blob = await response.blob();

            const url = URL.createObjectURL(blob);

            if (!area.isConnected) {
                URL.revokeObjectURL(url);
                return;
            }

            addAttachment(area, url, d.file || "Attachment", blob.type);

            $("editor").addEventListener(
                "close",
                () => setTimeout(() => URL.revokeObjectURL(url), 1000),
                { once: true }
            );
        }

    } catch (e) {

        if (area.isConnected) {
            area.textContent = e.message;
        }
    }
}

function addAttachment(area, url, filename, mime) {

    const link = document.createElement("a");

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.className = "button primary";
    link.textContent = "Open " + filename;

    if (!/^(image\/|application\/pdf|text\/plain)/.test(mime || "")) {
        link.download = filename;
        link.textContent = "Open or save " + filename;
    }

    area.appendChild(link);

    if (/^image\//.test(mime || "")) {

        const image = document.createElement("img");

        image.src = url;
        image.alt = filename;
        image.style.maxWidth = "100%";
        image.style.marginTop = "15px";

        area.appendChild(image);
    }
}

function summariseResource(id) {

    const d = state.docs.find(x => x.id === id);

    if (!d) return;

    const notes = (d.text || "")
        .match(/[^.!?\n]+[.!?]?/g) || [];

    if (!notes.length) {
        notify("Add or paste notes first to create a summary.");
        return;
    }

    const summary = notes
        .slice(0, 3)
        .map(s => "• " + s.trim())
        .join("\n");

    modal("Quick summary", `

        <p class="muted">
            Extracted key points from the saved notes.
        </p>

        ${textarea("Summary", "text", summary)}

    `, v => {

        state.docs.push({
            id: uid(),
            title: d.title + " — Summary",
            module: d.module,
            text: v.text,
            type: "Note",
            pinned: false,
            shared: false
        });

        notify("Summary saved to Resources.");
    });
}

function shareResource(id) {

    const d = state.docs.find(x => x.id === id);

    if (!d) return;

    d.shared = !d.shared;

    change();

    notify(d.shared
        ? "Marked as group-shared in the prototype."
        : "Resource marked private.");
}

async function deleteResource(id, isCard) {

    if (!confirm("Delete this resource?")) return;

    if (isCard) {

        state.cards = state.cards.filter(c => c.id !== id);

    } else {

        const doc = state.docs.find(d => d.id === id);

        if (doc?.storedFile) {

            try {
                await removeFile(id);
            } catch (e) {
                notify(e.message);
                return;
            }
        }

        state.docs = state.docs.filter(d => d.id !== id);
    }

    change();
    notify("Resource removed.");
}


/* ==================================================
   FLASHCARDS — INSIDE RESOURCES
================================================== */

function newCard(docId = "", cardId = "") {

    const d = state.docs.find(x => x.id === docId);

    const card = state.cards.find(c => c.id === cardId);

    const defaultModule = card
        ? cardModule(card)
        : d?.module ||
          (resourceModule === "All" ? "COM136" : resourceModule);

    modal(card ? "Edit flashcard" : "Create flashcard", `

        ${select("Module", "module", moduleOptions, defaultModule)}

        ${input("Question", "q", "text",
            card?.q || (d ? "Explain " + d.title : ""),
            "required")}

        ${textarea("Answer", "a", card?.a || d?.text || "")}

    `, v => {

        if (!v.q.trim() || !v.a.trim()) {
            throw Error("Enter both a question and an answer.");
        }

        if (card) {

            Object.assign(card, v);

        } else {

            state.cards.push({
                ...v,
                id: uid(),
                pinned: false
            });
        }

        resourceType = "Flashcard";
        resourceModule = v.module;
        resourceQuery = "";
    });
}

function revisionCards() {

    return state.cards.filter(c =>
        resourceModule === "All" ||
        cardModule(c) === resourceModule
    );
}

function startRevision() {

    if (!revisionCards().length) {
        notify("No flashcards available for this module.");
        return;
    }

    cardIndex = 0;
    flipped = false;

    revisionDialog();
}

function openCard(id) {

    const card = state.cards.find(c => c.id === id);

    if (!card) return;

    if (resourceModule !== "All" &&
        cardModule(card) !== resourceModule) {

        resourceModule = cardModule(card);
    }

    cardIndex = revisionCards().findIndex(c => c.id === id);

    if (cardIndex < 0) cardIndex = 0;

    flipped = false;

    revisionDialog();
}

function revisionDialog() {

    const cards = revisionCards();

    if (!cards.length) return;

    cardIndex = (cardIndex + cards.length) % cards.length;

    const c = cards[cardIndex];

    modal("Flashcard revision", `

        <div class="flashcard">

            <small>
                ${esc(cardModule(c))}
                · Card ${cardIndex + 1} of ${cards.length}
            </small>

            <h2 style="margin-top:15px">${esc(c.q)}</h2>

            ${flipped
                ? `<div class="flashcard-answer">${esc(c.a)}</div>`
                : ""
            }

            <div class="row">

                ${button("Previous", "nextCard(-1)")}

                ${button(
                    flipped ? "Hide answer" : "Reveal answer",
                    "flipped=!flipped;revisionDialog()",
                    "primary"
                )}

                ${button("Next", "nextCard(1)")}

            </div>

        </div>
    `);
}

function nextCard(direction) {
    cardIndex += direction;
    flipped = false;
    revisionDialog();
}


/* ==================================================
   GROUP PROJECTS
================================================== */

function newProject() {

    modal("New group project", `

        ${input("Project name", "title", "text", "", "required")}

        ${input("Group members", "members", "text", "", "required")}

    `, v => {

        if (!v.title.trim() || !v.members.trim()) {
            throw Error("Enter a project name and members.");
        }

        state.projects.push({
            ...v,
            id: uid(),
            tasks: []
        });
    });
}

function groupTask(id) {

    modal("Allocate group task", `

        ${input("Task", "title", "text", "", "required")}

        ${input("Assigned to", "owner", "text", "", "required")}

    `, v => {

        if (!v.title.trim() || !v.owner.trim()) {
            throw Error("Enter a task and group member.");
        }

        state.projects.find(p => p.id === id).tasks.push({
            ...v,
            id: uid(),
            done: false
        });
    });
}

function toggleGroup(projectId, taskId) {

    const task = state.projects
        .find(p => p.id === projectId)
        ?.tasks.find(t => t.id === taskId);

    if (!task) return;

    task.done = !task.done;

    change();
}

function groups() {

    return `

        <div class="toolbar">
            ${button("+ New project", "newProject()", "primary")}
        </div>

        <div class="group-grid">

            ${state.projects.map(p => {

                const done = p.tasks.filter(t => t.done).length;

                const percent = p.tasks.length
                    ? Math.round(done / p.tasks.length * 100)
                    : 0;

                const tasks = p.tasks.slice().sort(
                    (a, b) => Number(a.done) - Number(b.done)
                );

                return panel(p.title, `

                    <p><small>Members: ${esc(p.members)}</small></p>

                    <div class="row between">
                        <strong>Project progress</strong>
                        <strong>${percent}%</strong>
                    </div>

                    ${progress(percent)}

                    <p class="muted">${done}/${p.tasks.length} tasks completed</p>

                    <div class="toolbar">

                        ${action("+ Allocate task", "groupTask", [p.id], "compact")}

                        ${action("Schedule meeting", "eventForm", ["", p.id], "compact")}

                    </div>

                    ${tasks.map(t => `

                        <div class="group-task ${t.done ? "done" : ""}">

                            <input type="checkbox"
                                   aria-label="Complete ${esc(t.title)}"
                                   ${t.done ? "checked" : ""}
                                   onchange="toggleGroup('${esc(p.id)}','${esc(t.id)}')">

                            <div>
                                <strong>${esc(t.title)}</strong>
                                <div><small>${esc(t.owner)}</small></div>
                            </div>

                        </div>

                    `).join("") || empty("No allocated tasks.")}

                `);
            }).join("")}

        </div>

        ${panel("Shared resources",

            state.docs.filter(d => d.shared).map(d => `

                <div class="item row between">

                    <div>
                        <strong>${esc(d.title)}</strong>
                        <div><small>${esc(d.module)}</small></div>
                    </div>

                    ${action("Open", "openDoc", [d.id], "compact")}

                </div>

            `).join("") || empty("No shared materials yet.")
        )}

        <p class="muted">
            Group collaboration is simulated in this local prototype.
        </p>
    `;
}


/* ==================================================
   FOCUS STUDIO
================================================== */

let duration = 25;
let seconds = 25 * 60;

let timer = null;
let endAt = 0;

let focusId = "";
let onBreak = false;
let focusMode = false;

function updateClock() {

    if ($("clock")) {
        $("clock").textContent = time(seconds);
    }

    if ($("timerRing")) {

        const elapsed =
            (1 - seconds / (duration * 60)) * 100;

        $("timerRing").style.setProperty(
            "--timer-progress",
            Math.max(0, elapsed) + "%"
        );
    }
}

function tick() {

    if (timer === null) return;

    seconds = Math.max(
        0,
        Math.ceil((endAt - Date.now()) / 1000)
    );

    updateClock();

    if (seconds === 0) {

        clearInterval(timer);
        timer = null;

        if (!onBreak) {
            record(focusId, duration);
        }

        save();

        notify(onBreak
            ? "Break completed."
            : "Focus session completed. Study time recorded.");

        render();
    }
}

function startTimer() {

    if (timer !== null) return;

    if (seconds === 0) {
        seconds = duration * 60;
    }

    endAt = Date.now() + seconds * 1000;

    timer = setInterval(tick, 250);

    render();
}

function pauseTimer() {

    if (timer !== null) {

        tick();
        clearInterval(timer);

        timer = null;
    }

    render();
}

function setTimer(n, isBreak = false) {

    clearInterval(timer);

    timer = null;
    duration = n;
    seconds = n * 60;
    onBreak = isBreak;

    render();
}

function customTimer() {

    modal("Custom focus timer",

        input("Duration in minutes", "duration", "number",
            duration, 'required min="1" max="180" step="1"'),

        v => {

            clearInterval(timer);

            timer = null;
            duration = Number(v.duration);
            seconds = duration * 60;
            onBreak = false;
        }
    );
}

function selectFocus(id) {

    if (timer !== null ||
        (seconds !== duration * 60 && seconds !== 0)) {

        notify("Reset the timer before changing tasks.");
        render();
        return;
    }

    focusId = id;
}

function toggleFocusMode() {

    focusMode = !focusMode;
    render();
}

function recordDistraction() {

    state.distractions++;
    change();

    notify("Distraction recorded. Return to your task.");
}

function focusStudio() {

    const history = state.logs.slice().sort(
        (a, b) => b.date.localeCompare(a.date)
    );

    const goal = state.settings.daily * state.settings.days.length;

    const week = weeklyHours();

    return `

        <div class="focus-grid">

            <section class="panel focus-main">

                <h2>Focus timer</h2>

                <label>
                    Current study task

                    <select
                        ${timer !== null ? "disabled" : ""}
                        onchange="selectFocus(this.value)">

                        <option value="">General study</option>

                        ${pending().map(t => `

                            <option value="${esc(t.id)}"
                                ${t.id === focusId ? "selected" : ""}>

                                ${esc(t.module + " · " + t.title)}

                            </option>

                        `).join("")}

                    </select>

                </label>

                <div class="focus-presets">

                    ${button("Pomodoro · 25 min", "setTimer(25)",
                        duration === 25 && !onBreak ? "primary" : "")}

                    ${button("Quick · 5 min", "setTimer(5)",
                        duration === 5 && !onBreak ? "primary" : "")}

                    ${button("Deep focus · 50 min", "setTimer(50)",
                        duration === 50 && !onBreak ? "primary" : "")}

                    ${button("Break · 5 min", "setTimer(5,true)",
                        onBreak ? "primary" : "")}

                    ${button("Custom", "customTimer()")}

                </div>

                <div class="timer-ring" id="timerRing">

                    <div class="timer-inner">

                        <small>${onBreak ? "Break time" : "Focus session"}</small>

                        <div id="clock" class="timer">
                            ${time(seconds)}
                        </div>

                        <small>${timer !== null ? "In progress" : "Ready"}</small>

                    </div>

                </div>

                <div class="timer-controls">

                    ${button("Start", "startTimer()", "primary")}

                    ${button("Pause", "pauseTimer()")}

                    ${button("Reset", "setTimer(duration,onBreak)")}

                </div>

                <div class="timer-controls" style="margin-top:15px">

                    ${button(
                        focusMode
                            ? "Exit distraction-free mode"
                            : "Distraction-free mode",
                        "toggleFocusMode()"
                    )}

                    ${button("Record distraction", "recordDistraction()")}

                </div>

            </section>

            <div class="focus-secondary">

                ${panel("Study statistics", `

                    <div class="item">
                        <small>Total study time</small>
                        <div class="stat-number">
                            ${statistics().hours.toFixed(1)}h
                        </div>
                    </div>

                    <div class="item">
                        <small>Last seven days</small>
                        <div class="stat-number">
                            ${week.toFixed(1)}h
                        </div>
                    </div>

                    <div class="item">

                        <div class="row between">
                            <small>Weekly goal</small>
                            <strong>${week.toFixed(1)} / ${goal}h</strong>
                        </div>

                        ${progress(goal ? week / goal * 100 : 0)}

                    </div>

                    <div class="item">
                        <small>Recorded distractions</small>
                        <strong>${state.distractions}</strong>
                    </div>

                `)}

            </div>

        </div>

        <details class="completed-section focus-history">

            <summary>Study session history (${history.length})</summary>

            ${table(
                ["Session", "Module", "Date", "Duration"],

                history.map(l => `

                    <tr>
                        <td>${esc(l.title || moduleName(l.module) + " study")}</td>
                        <td>${esc(l.module)}</td>
                        <td>${fmt(l.date)}</td>
                        <td>${l.length} min</td>
                    </tr>

                `).join("")
            )}

        </details>
    `;
}


/* ==================================================
   ANALYTICS
================================================== */

function donut(value, color, label = "Grade") {

    return `

        <div class="donut"
             role="img"
             aria-label="${esc(label)}: ${gradeText(value)}"
             style="
                --chart-color:${color};
                --chart-value:${Math.max(0, Math.min(100, value ?? 0))}%;
             ">

            <div class="donut-center">

                <strong>${gradeText(value)}</strong>

                <small>${esc(label)}</small>

            </div>

        </div>
    `;
}

function analyticsCard(m) {

    const s = moduleStats(m.id);

    return `

        <article class="analytics-card">

            <span class="tag">${m.id}</span>

            <h3>${esc(m.name)}</h3>

            ${donut(s.average, m.color)}

            <div class="analytics-meta">

                <div>
                    <strong>${s.hours.toFixed(1)}h</strong>
                    <small>Study time</small>
                </div>

                <div>
                    <strong>${s.completed}/${s.total}</strong>
                    <small>Completed</small>
                </div>

            </div>

            <div style="margin-top:12px">

                <div class="row between">
                    <small>Completion</small>
                    <small>${s.completion}%</small>
                </div>

                ${progress(s.completion, m.color)}

            </div>

        </article>
    `;
}

function analytics() {

    const s = statistics();

    const maxHours = Math.max(
        1,
        ...modules.map(m => moduleStats(m.id).hours)
    );

    const goal = state.settings.daily * state.settings.days.length;

    const week = weeklyHours();

    const grades = academicTasks()
        .filter(t => Number.isFinite(t.grade))
        .sort((a, b) => b.due.localeCompare(a.due));

    const rankedModules = modules.slice().sort(
        (a, b) =>
            (moduleStats(a.id).average ?? 101) -
            (moduleStats(b.id).average ?? 101)
    );

    const weakest = rankedModules[0];

    return `

        <div class="stat-grid">

            ${stat("Average assessment grade", gradeText(s.average))}

            ${stat("Recorded study time", s.hours.toFixed(1) + "h")}

            ${stat("Completed assessments", s.completed)}

            ${stat("Assessment completion", s.rate + "%")}

        </div>

        <section class="panel">

            <div class="panel-heading">
                <h2>Module performance</h2>
                <small>Based on recorded assessment marks</small>
            </div>

            <div class="legend">

                <span>
                    <span class="legend-dot" style="background:#704897"></span>
                    Average marks earned
                </span>

                <span>
                    <span class="legend-dot" style="background:#ecebf0;border:1px solid #ccc"></span>
                    Remaining marks to 100%
                </span>

            </div>

            <div class="analytics-grid">
                ${modules.map(analyticsCard).join("")}
            </div>

        </section>

        <div class="two-column">

            ${panel("Study time by module",

                modules.map(m => {

                    const hours = moduleStats(m.id).hours;

                    return `

                        <div class="chart-row">

                            <small>${m.id}</small>

                            ${progress(hours / maxHours * 100, m.color)}

                            <strong>${hours.toFixed(1)}h</strong>

                        </div>
                    `;
                }).join("")
            )}

            ${panel("Weekly study goal", `

                <div class="stat-number">
                    ${week.toFixed(1)} / ${goal}h
                </div>

                ${progress(goal ? week / goal * 100 : 0)}

                <p class="muted" style="margin-top:10px">
                    Study time recorded over the last seven days.
                </p>

                <span class="tag ${week >= goal ? "success" : ""}">
                    ${goal ? Math.round(week / goal * 100) : 0}% of goal
                </span>

            `)}

        </div>

        ${panel("Recommendations", `

            ${weakest && moduleStats(weakest.id).average !== null

                ? `
                    <div class="item">
                        <strong>Prioritise ${esc(weakest.name)}</strong>

                        <p class="muted">
                            This module currently has your lowest recorded average.
                            Review the relevant resources and allocate additional
                            revision time where possible.
                        </p>

                        ${action("Review materials",
                            "openModuleResources", [weakest.id], "compact")}
                    </div>
                  `

                : ""
            }

            <div class="item">
                <strong>${urgentTasks().length} tasks require attention</strong>

                <p class="muted">
                    Review approaching deadlines and personal targets.
                </p>

                ${button("View assignments", "go('Assignments')", "compact")}
            </div>

        `)}

        <details class="completed-section">

            <summary>Individual assessment results (${grades.length})</summary>

            ${table(
                ["Assessment", "Module", "Deadline", "Grade"],

                grades.map(t => `

                    <tr>
                        <td>${esc(t.title)}</td>
                        <td>${esc(t.module)}</td>
                        <td>${fmt(t.due)}</td>

                        <td>
                            <span class="tag success">${t.grade}%</span>
                        </td>
                    </tr>

                `).join("")
            )}

        </details>

        <p class="muted">
            Historical marks and initial study records are simulated
            for Omar's demonstration persona.
        </p>
    `;
}


/* ==================================================
   SETTINGS
================================================== */

function settings() {

    const k = state.settings;

    return panel("Preferences", `

        <form id="prefs">

            <section class="setting-section">

                <h3>Study availability</h3>

                <div class="form-grid">

                    ${input("Available from", "start", "time", k.start, "required")}

                    ${input("Available until", "end", "time", k.end, "required")}

                    ${input("Study hours per day", "daily", "number", k.daily,
                        'required min="0.5" max="12" step="0.5"')}

                </div>

                <h3>Available days</h3>

                <div class="day-options">

                    ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                        .map((day, i) => `

                            <label class="day-option">

                                <input type="checkbox"
                                       name="days"
                                       value="${i}"
                                       ${k.days.includes(i) ? "checked" : ""}>

                                ${day}

                            </label>

                        `).join("")}

                </div>

            </section>

            <section class="setting-section">

                <h3>Study planner & reminders</h3>

                <div class="form-grid">

                    ${input("Session duration (minutes)", "session", "number",
                        k.session, 'required min="10" max="120"')}

                    ${input("Break duration (minutes)", "break", "number",
                        k.break, 'required min="0" max="60"')}

                    ${input("Reminder days before deadline", "remind", "number",
                        k.remind, 'required min="0" max="30"')}

                </div>

            </section>

            <section class="setting-section">

                <h3>Accessibility</h3>

                <div class="form-grid two">

                    <label class="check-label">

                        <input type="checkbox"
                               name="large"
                               ${k.large ? "checked" : ""}>

                        Larger text

                    </label>

                    <label class="check-label">

                        <input type="checkbox"
                               name="contrast"
                               ${k.contrast ? "checked" : ""}>

                        High contrast

                    </label>

                </div>

            </section>

            <button type="submit" class="primary">
                Save preferences
            </button>

        </form>

        <p class="muted" style="margin-top:15px">
            Preferences and study materials are stored locally.
            This prototype does not connect to the live university system.
        </p>
    `);
}

function savePreferences(e) {

    e.preventDefault();

    const form = new FormData(e.target);
    const v = Object.fromEntries(form);

    const days = form.getAll("days").map(Number);

    if (v.end <= v.start) {
        notify("Available-until time must be after available-from time.");
        return;
    }

    if (!days.length) {
        notify("Select at least one available day.");
        return;
    }

    if (Number(v.daily) * 60 > minutes(v.end) - minutes(v.start)) {
        notify("Daily study hours exceed your availability window.");
        return;
    }

    state.settings = {

        start: v.start,
        end: v.end,
        daily: Number(v.daily),
        session: Number(v.session),
        break: Number(v.break),
        remind: Number(v.remind),
        days,
        large: form.has("large"),
        contrast: form.has("contrast")
    };

    change();

    notify("Preferences saved. Regenerate your study plan to apply them.");
}


/* ==================================================
   NAVIGATION AND PAGE RENDERING
================================================== */

function renderNavigation() {

    const isCalendar = page === "Calendar";

    $("navCalendar").classList.toggle("active", isCalendar);

    $("navJiT").classList.toggle("active", !isCalendar);

    $("jitNavigation").hidden = isCalendar;

    $("jitNavigation").style.display =
        isCalendar ? "none" : "";

    $("workspaceLabel").textContent =
        isCalendar ? "Student workspace" : "Just in Time · Student";

    document.querySelectorAll("#jitNavigation button").forEach(b => {

        const active = b.dataset.page === page ||
            (page === "Module" && b.dataset.page === "Overview");

        b.classList.toggle("active", active);

        if (active) {
            b.setAttribute("aria-current", "page");
        } else {
            b.removeAttribute("aria-current");
        }
    });
}

function render() {

    document.body.classList.toggle(
        "large", state.settings.large
    );

    document.body.classList.toggle(
        "contrast", state.settings.contrast
    );

    document.body.classList.toggle(
        "focus-mode", focusMode && page === "Focus Studio"
    );

    renderNavigation();

    $("pageTitle").textContent =
        page === "Module" ? moduleName(course) : page;

    $("notificationButton").textContent =
        "Reminders (" + urgentTasks().length + ")";

    const views = {

        "Overview": overview,

        "Assignments": assignments,

        "Smart Planner": planner,

        "Resources": resources,

        "Group Projects": groups,

        "Focus Studio": focusStudio,

        "Analytics": analytics,

        "Settings": settings,

        "Calendar": calendar,

        "Module": modulePage
    };

    $("content").innerHTML = (views[page] || overview)();

    if ($("prefs")) {
        $("prefs").addEventListener("submit", savePreferences);
    }

    updateClock();
}


/* ==================================================
   INITIALISE APPLICATION
================================================== */

save();

render();

setInterval(() => {

    $("notificationButton").textContent =
        "Reminders (" + urgentTasks().length + ")";

}, 60000);
