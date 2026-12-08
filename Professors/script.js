
/* ==================================================
   JUST IN TIME — PROFESSOR WORKSPACE
================================================== */

const $ = id => document.getElementById(id);

const KEY = "jit-professor-mary-v1";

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

function clockTime(n) {
    return String(Math.floor(n / 60)).padStart(2, "0") +
        ":" + String(n % 60).padStart(2, "0");
}


/* ==================================================
   MARY'S FOUR MODULES
================================================== */

const modules = [

    {
        id: "COM136",
        name: "Software Development I",
        color: "#409fb4",
        students: 32,
        engagement: 88
    },

    {
        id: "COM178",
        name: "Systems Analysis and Design",
        color: "#9863b7",
        students: 32,
        engagement: 92
    },

    {
        id: "COM121",
        name: "Mathematics for Computing",
        color: "#d79c43",
        students: 32,
        engagement: 76
    },

    {
        id: "DEMO104",
        name: "Computer Systems",
        color: "#559b74",
        students: 32,
        engagement: 84
    }

];

const moduleOptions = modules.map(m => m.id);

const taskModules = [
    ...moduleOptions,
    "Research",
    "Administration",
    "Personal"
];

const categories = [
    "Lecture preparation",
    "Marking",
    "Assessment preparation",
    "Research",
    "Administration",
    "Personal"
];

function moduleName(id) {
    return modules.find(m => m.id === id)?.name || id;
}

function moduleColor(id) {
    return modules.find(m => m.id === id)?.color || "#704897";
}


/* ==================================================
   DEMONSTRATION DATA
================================================== */

function makeTask(title, module, category, due,
                  hours, progress, priority) {

    return {
        id: uid(),
        title,
        module,
        category,
        due,
        hours,
        progress,
        priority
    };
}

function makeAssessment(title, module, due, markingDue,
                        total, submitted, marked, average) {

    return {
        id: uid(),
        title,
        module,
        due,
        markingDue,
        total,
        submitted,
        marked,
        average
    };
}

function seed() {

    const tasks = [

        makeTask(
            "Prepare differentiation and integration test",
            "COM121", "Assessment preparation",
            "2026-12-09", 3, 50, "High"
        ),

        makeTask(
            "Prepare Java arrays and methods lecture",
            "COM136", "Lecture preparation",
            "2026-12-09", 3, 35, "High"
        ),

        makeTask(
            "Finish marking UML use case diagrams",
            "COM178", "Marking",
            "2026-12-10", 6, 65, "High"
        ),

        makeTask(
            "Review literature for research project",
            "Research", "Research",
            "2026-12-14", 8, 30, "High"
        ),

        makeTask(
            "Prepare operating systems lecture materials",
            "DEMO104", "Lecture preparation",
            "2026-12-11", 4, 40, "Medium"
        ),

        makeTask(
            "Review Smart Campus Parking marking rubric",
            "COM136", "Assessment preparation",
            "2026-12-15", 3, 50, "Medium"
        ),

        makeTask(
            "Prepare JiT group presentation evaluation",
            "COM178", "Assessment preparation",
            "2026-12-15", 3, 20, "Medium"
        ),

        makeTask(
            "Prepare department progress report",
            "Administration", "Administration",
            "2026-12-16", 3, 15, "Medium"
        ),

        makeTask(
            "Update research methodology",
            "Research", "Research",
            "2026-12-18", 5, 45, "Medium"
        ),

        makeTask(
            "Review course materials for next semester",
            "DEMO104", "Administration",
            "2026-12-21", 4, 0, "Low"
        ),

        // Previously completed responsibilities

        makeTask(
            "Prepare Java programming fundamentals lecture",
            "COM136", "Lecture preparation",
            "2026-11-15", 3, 100, "Medium"
        ),

        makeTask(
            "Complete requirements engineering marking",
            "COM178", "Marking",
            "2026-11-22", 5, 100, "High"
        ),

        makeTask(
            "Prepare calculus revision materials",
            "COM121", "Lecture preparation",
            "2026-12-03", 4, 100, "High"
        ),

        makeTask(
            "Mark binary representation quiz",
            "DEMO104", "Marking",
            "2026-12-04", 3, 100, "Medium"
        ),

        makeTask(
            "Complete initial research proposal",
            "Research", "Research",
            "2026-11-28", 6, 100, "High"
        )

    ];

    const assessments = [

        makeAssessment(
            "Smart Campus Parking Management System",
            "COM136", "2026-12-15", "2026-12-22",
            8, 0, 0, null
        ),

        makeAssessment(
            "JiT system analysis group presentation",
            "COM178", "2026-12-15", "2026-12-19",
            8, 0, 0, null
        ),

        makeAssessment(
            "Differentiation and integration test",
            "COM121", "2026-12-09", "2026-12-14",
            32, 0, 0, null
        ),

        makeAssessment(
            "UML use case diagram",
            "COM178", "2026-12-03", "2026-12-10",
            32, 32, 21, 86
        ),

        makeAssessment(
            "Operating systems worksheet",
            "DEMO104", "2026-12-17", "2026-12-22",
            32, 0, 0, null
        ),

        // Completed assessment records

        makeAssessment(
            "Java arrays and loops lab",
            "COM136", "2026-11-26", "2026-12-03",
            32, 31, 31, 84
        ),

        makeAssessment(
            "Programming fundamentals quiz",
            "COM136", "2026-10-22", "2026-10-26",
            32, 32, 32, 81
        ),

        makeAssessment(
            "Requirements engineering quiz",
            "COM178", "2026-10-26", "2026-11-02",
            32, 32, 32, 88
        ),

        makeAssessment(
            "System feasibility report",
            "COM178", "2026-11-12", "2026-11-19",
            32, 30, 30, 85
        ),

        makeAssessment(
            "Algebra and functions test",
            "COM121", "2026-10-28", "2026-11-04",
            32, 32, 32, 74
        ),

        makeAssessment(
            "Discrete mathematics worksheet",
            "COM121", "2026-11-16", "2026-11-23",
            32, 31, 31, 79
        ),

        makeAssessment(
            "Binary representation quiz",
            "DEMO104", "2026-11-19", "2026-11-26",
            32, 32, 32, 89
        ),

        makeAssessment(
            "Computer architecture lab",
            "DEMO104", "2026-10-29", "2026-11-05",
            32, 30, 30, 83
        )
    ];

    const events = [

        ["Department meeting", "Meeting", "Administration",
            "2026-12-08", "13:00", "14:00"],

        ["School pickup", "Personal", "Personal",
            "2026-12-08", "16:00", "17:00"],

        ["Mathematics lecture and test", "Teaching", "COM121",
            "2026-12-09", "09:00", "11:00"],

        ["Software Development lecture", "Teaching", "COM136",
            "2026-12-09", "12:00", "13:30"],

        ["Research team meeting", "Research", "Research",
            "2026-12-10", "10:00", "11:00"],

        ["Systems Analysis and Design lecture", "Teaching", "COM178",
            "2026-12-10", "12:00", "14:00"],

        ["Family appointment", "Personal", "Personal",
            "2026-12-10", "16:00", "17:00"],

        ["Computer Systems lecture", "Teaching", "DEMO104",
            "2026-12-11", "09:00", "11:00"],

        ["Research progress review", "Meeting", "Research",
            "2026-12-13", "11:00", "12:00"],

        ["JiT group presentations", "Teaching", "COM178",
            "2026-12-15", "10:00", "12:00"]

    ].map(([title, type, module, date, start, end]) => ({
        id: uid(), title, type, module, date, start, end
    }));

    const consultations = [

        {
            id: uid(),
            student: "Omar",
            module: "COM121",
            topic: "Revision guidance for the calculus test",
            date: "2026-12-08",
            start: "14:00",
            end: "14:30",
            status: "Pending"
        },

        {
            id: uid(),
            student: "Zaina",
            module: "COM178",
            topic: "JiT project requirements and presentation",
            date: "2026-12-10",
            start: "14:30",
            end: "15:00",
            status: "Pending"
        },

        {
            id: uid(),
            student: "Ali",
            module: "COM136",
            topic: "Java coursework clarification",
            date: "2026-12-09",
            start: "15:00",
            end: "15:30",
            status: "Accepted"
        },

        {
            id: uid(),
            student: "Sara",
            module: "DEMO104",
            topic: "Operating systems worksheet",
            date: "2026-12-11",
            start: "11:30",
            end: "12:00",
            status: "Pending"
        }
    ];

    const availability = [

        ["2026-12-08", "14:00", "15:30"],
        ["2026-12-09", "14:00", "16:00"],
        ["2026-12-10", "14:00", "15:30"],
        ["2026-12-11", "11:00", "13:00"]

    ].map(([date, start, end]) => ({
        id: uid(), date, start, end
    }));

    const announcements = [

        {
            id: uid(),
            title: "Calculus test reminder",
            module: "COM121",
            message: "The differentiation and integration test will take place on 9 December. Please revise the relevant lecture materials and tutorials.",
            date: "2026-12-07",
            status: "Published"
        },

        {
            id: uid(),
            title: "Group presentation arrangements",
            module: "COM178",
            message: "Group presentations are scheduled for 15 December. Ensure the system requirements, use case diagrams and prototype are ready.",
            date: "2026-12-07",
            status: "Published"
        },

        {
            id: uid(),
            title: "Coursework marking criteria",
            module: "COM136",
            message: "The updated coursework rubric will be available following the final review.",
            date: "2026-12-08",
            status: "Draft"
        }
    ];

    const access = [

        ["Omar", "COM121", "Available", "No reported issue"],
        ["Zaina", "COM178", "Available", "No reported issue"],
        ["Ali", "COM136", "Available", "No reported issue"],
        ["Sara", "DEMO104", "Unavailable", "Module enrolment issue"],
        ["Noor", "COM136", "Unavailable", "Account login issue"],
        ["Fahad", "COM178", "Available", "No reported issue"]

    ].map(([student, module, status, reason]) => ({
        id: uid(), student, module, status, reason
    }));

    const logs = [

        ["Research", "2026-12-01", 90],
        ["COM136", "2026-12-01", 60],
        ["COM178", "2026-12-02", 120],
        ["COM121", "2026-12-03", 90],
        ["DEMO104", "2026-12-03", 60],
        ["Research", "2026-12-04", 120],
        ["COM136", "2026-12-05", 60],
        ["COM178", "2026-12-05", 90],
        ["Research", "2026-12-06", 90],
        ["Administration", "2026-12-07", 60]

    ].map(([module, date, length]) => ({
        id: uid(),
        module,
        date,
        length,
        title: moduleName(module) + " work",
        demo: true
    }));

    return {

        tasks,
        assessments,
        events,
        consultations,
        availability,
        announcements,
        access,
        logs,

        sessions: [],
        risks: [],
        readNotifications: [],
        distractions: 0,

        settings: {

            start: "08:00",
            end: "17:00",

            daily: 4,
            session: 50,
            break: 10,

            remind: 3,

            days: [0, 1, 2, 3, 4, 5],

            large: false,
            contrast: false,

            taskReminders: true,
            assessmentReminders: true,
            consultationReminders: true,
            announcementReminders: true,
            meetingReminders: true,

            dashboard: {
                tasks: true,
                schedule: true,
                workload: true,
                modules: true,
                research: true,
                consultations: true
            }
        }
    };
}


/* ==================================================
   APPLICATION STATE
================================================== */

let state;

try {
    state = JSON.parse(localStorage.getItem(KEY)) || seed();
} catch {
    state = seed();
}

let page = "Overview";

let taskFilter = "All";
let taskSearch = "";

let assessmentFilter = "All";
let analyticsFilter = "All";
let analyticsMetric = "Average grade";

let calendarDate = today();
let calendarView = "Month";

let focusMode = false;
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
        notify("Local storage is unavailable. Changes may not persist.");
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

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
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

function panel(title, content) {

    return `
        <section class="panel">

            ${title ? `<h2>${esc(title)}</h2>` : ""}

            ${content}

        </section>
    `;
}

function empty(message) {
    return `<p class="empty">${esc(message)}</p>`;
}

function input(label, name, type, value = "", attrs = "") {

    return `
        <label>

            ${esc(label)}

            <input type="${type}"
                   name="${name}"
                   value="${esc(value)}"
                   ${attrs}>

        </label>
    `;
}

function select(label, name, options, value) {

    return `
        <label>

            ${esc(label)}

            <select name="${name}">

                ${options.map(o => `
                    <option value="${esc(o)}"
                        ${o === value ? "selected" : ""}>
                        ${esc(o)}
                    </option>
                `).join("")}

            </select>

        </label>
    `;
}

function filterSelect(label, options, value, handler) {

    return `
        <select aria-label="${esc(label)}"
                onchange="${handler}">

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

                  aria-label="Progress"

                  value="${Math.max(0, Math.min(100, value))}"

                  style="--progress-color:${color}">

        </progress>
    `;
}

function stat(label, value, detail = "") {

    return `
        <div class="stat-card">

            <small>${esc(label)}</small>

            <div class="stat-number">
                ${esc(value)}
            </div>

            <small>${esc(detail)}</small>

        </div>
    `;
}

function table(headers, rows, cls = "") {

    return `
        <div class="table-wrap">

            <table class="${cls}">

                <thead>

                    <tr>

                        ${headers.map(h =>
                            `<th>${esc(h)}</th>`
                        ).join("")}

                    </tr>

                </thead>

                <tbody>${rows}</tbody>

            </table>

        </div>
    `;
}

function modal(title, content, submit = null) {

    $("editorTitle").textContent = title;
    $("fields").innerHTML = content;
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

            closeEditor();
            change();

        } catch (error) {

            $("formError").textContent = error.message;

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
   WORKLOAD CALCULATIONS
================================================== */

function pendingTasks() {
    return state.tasks.filter(t => t.progress < 100);
}

function remaining(t) {

    return Math.max(
        0,
        Math.ceil(t.hours * 60 * (1 - t.progress / 100))
    );
}

function taskOrder(a, b) {

    const urgentA = daysLeft(a.due) <= state.settings.remind;
    const urgentB = daysLeft(b.due) <= state.settings.remind;

    return Number(urgentB) - Number(urgentA) ||

        a.due.localeCompare(b.due) ||

        ["High", "Medium", "Low"].indexOf(a.priority) -
        ["High", "Medium", "Low"].indexOf(b.priority);
}

function urgentTasks() {

    return pendingTasks()
        .filter(t => daysLeft(t.due) <= state.settings.remind)
        .sort(taskOrder);
}

function deadlineTag(date) {

    const days = daysLeft(date);

    const text = days < 0
        ? "Overdue"
        : days === 0
            ? "Due today"
            : days === 1
                ? "Due tomorrow"
                : days + " days left";

    return `
        <span class="tag ${
            days <= state.settings.remind ? "urgent" : ""
        }">

            ${text}

        </span>
    `;
}

function priorityTag(priority) {

    return `
        <span class="tag priority-${priority.toLowerCase()}">
            ${esc(priority)}
        </span>
    `;
}

function assessmentStats(module) {

    const all = state.assessments.filter(a =>
        a.module === module
    );

    const graded = all.filter(a =>
        Number.isFinite(a.average) && a.marked > 0
    );

    const markedCount = graded.reduce(
        (sum, a) => sum + a.marked, 0
    );

    const average = markedCount
        ? graded.reduce(
            (sum, a) => sum + a.average * a.marked, 0
        ) / markedCount
        : null;

    const submitted = all.reduce(
        (sum, a) => sum + a.submitted, 0
    );

    const marked = all.reduce(
        (sum, a) => sum + a.marked, 0
    );

    return {
        average,
        submitted,
        marked,
        awaiting: submitted - marked,
        markingRate: submitted
            ? Math.round(marked / submitted * 100)
            : 0
    };
}

function moduleStats(id) {

    const tasks = state.tasks.filter(t => t.module === id);

    const complete = tasks.filter(t => t.progress >= 100);

    return {

        total: tasks.length,
        complete: complete.length,

        remaining: tasks.reduce(
            (sum, t) => sum + remaining(t), 0
        ) / 60,

        logged: state.logs.filter(l =>
            l.module === id
        ).reduce(
            (sum, l) => sum + l.length, 0
        ) / 60,

        completion: tasks.length
            ? Math.round(
                complete.length / tasks.length * 100
              )
            : 0
    };
}


/* ==================================================
   OVERVIEW
================================================== */

function dashboardTask(t) {

    return `

        <article class="professor-task ${t.priority.toLowerCase()}">

            <div>

                <h3>${esc(t.title)}</h3>

                <small>
                    ${esc(t.module)}
                    · ${esc(t.category)}
                </small>

                <div>
                    <small>Deadline: ${fmt(t.due)}</small>
                </div>

            </div>

            <div class="professor-task-actions">

                ${deadlineTag(t.due)}

                ${action(
                    "Edit", "editTask", [t.id], "compact"
                )}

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
    const a = assessmentStats(m.id);

    return `

        <article class="professor-module"
                 style="--module-color:${m.color}">

            <small>${m.id}</small>

            <h3>${esc(m.name)}</h3>

            <div class="module-metrics">

                <div>

                    <strong>${m.students}</strong>

                    <small>Students</small>

                </div>

                <div>

                    <strong>${a.awaiting}</strong>

                    <small>Awaiting marking</small>

                </div>

                <div>

                    <strong>${s.remaining.toFixed(1)}h</strong>

                    <small>Work remaining</small>

                </div>

            </div>

            <div class="row between">

                <small>Task completion</small>

                <strong>${s.completion}%</strong>

            </div>

            ${progress(s.completion, m.color)}

            <div class="row between">

                <small>${s.complete}/${s.total} tasks completed</small>

                ${action(
                    "View module tasks",
                    "openModuleTasks",
                    [m.id],
                    "compact"
                )}

            </div>

        </article>
    `;
}

function openModuleTasks(id) {

    taskFilter = id;
    taskSearch = "";

    go("Task Manager");
}

function schedulePreview() {

    const items = [];

    for (let i = 0; i < 7; i++) {

        const date = addDays(today(), i);

        timedEvents(date).forEach(e => {

            if (date === today()) {

                const now = new Date();

                if (minutes(e.end) <=
                    now.getHours() * 60 + now.getMinutes()) return;
            }

            items.push(e);
        });
    }

    return items.sort((a, b) =>
        a.date.localeCompare(b.date) ||
        a.start.localeCompare(b.start)
    ).slice(0, 4).map(e => `

        <div class="schedule-entry">

            <div class="schedule-time">

                ${esc(e.start)}

                <div><small>${fmt(e.date).replace(" 2026", "")}</small></div>

            </div>

            <div>

                <h3>${esc(e.title)}</h3>

                <small>
                    ${esc(e.type)} · ${esc(e.start)}–${esc(e.end)}
                </small>

            </div>

        </div>

    `).join("") || empty("No upcoming calendar commitments.");
}

function overview() {

    const settings = state.settings.dashboard;

    const active = pendingTasks().sort(taskOrder);

    const pendingConsultations = state.consultations.filter(
        c => c.status === "Pending"
    );

    const awaiting = state.assessments.reduce(
        (sum, a) => sum + a.submitted - a.marked, 0
    );

    const work = active.reduce(
        (sum, t) => sum + remaining(t), 0
    ) / 60;

    const research = moduleStats("Research");

    const dueThisWeek = active.filter(
        t => daysLeft(t.due) <= 7
    ).reduce(
        (sum, t) => sum + remaining(t), 0
    ) / 60;

    const capacity = Array.from(
        { length: 7 },
        (_, i) => availableCapacity(addDays(today(), i))
    ).reduce((a, b) => a + b, 0) / 60;

    return `

        <div class="professor-actions">

            ${button("+ Add task", "editTask()", "primary")}

            ${button("+ Schedule meeting", "eventForm()")}

            ${button("Generate work plan", "generateAndOpen()")}

            ${button("Customise dashboard", "go('Settings')")}

        </div>

        <div class="stat-grid">

            ${stat("Urgent responsibilities",
                urgentTasks().length, "Require immediate attention")}

            ${stat("Outstanding tasks",
                active.length, work.toFixed(1) + "h estimated work")}

            ${stat("Awaiting marking",
                awaiting, "Assessment submissions")}

            ${stat("Consultation requests",
                pendingConsultations.length, "Awaiting response")}

        </div>

        <div class="dashboard-grid">

            <div>

                ${settings.tasks ? panel(
                    "Priority responsibilities",

                    active.slice(0, 4)
                        .map(dashboardTask).join("") ||

                    empty("No outstanding tasks.")
                ) : ""}

                ${settings.research ? panel(
                    "Research workload",

                    `<div class="module-metrics">

                        <div>
                            <strong>${research.remaining.toFixed(1)}h</strong>
                            <small>Remaining work</small>
                        </div>

                        <div>
                            <strong>${research.logged.toFixed(1)}h</strong>
                            <small>Recorded research</small>
                        </div>

                        <div>
                            <strong>${research.complete}/${research.total}</strong>
                            <small>Tasks completed</small>
                        </div>

                    </div>

                    ${progress(research.completion)}

                    <div class="toolbar" style="margin-top:14px;margin-bottom:0">

                        ${button("Research tasks",
                            "openModuleTasks('Research')")}

                        ${button("Start focus session",
                            "openResearchFocus()", "primary")}

                    </div>`
                ) : ""}

            </div>

            <div>

                ${settings.schedule ? panel(
                    "Upcoming commitments",

                    schedulePreview() +

                    `<div style="margin-top:14px">

                        ${button("Open calendar", "go('Calendar')")}

                    </div>`
                ) : ""}

                ${settings.workload ? panel(
                    "Workload this week",

                    `<div class="row between">
                        <small>Work due within seven days</small>
                        <strong>${dueThisWeek.toFixed(1)}h</strong>
                    </div>

                    <div class="row between" style="margin:10px 0">
                        <small>Available work capacity</small>
                        <strong>${capacity.toFixed(1)}h</strong>
                    </div>

                    ${progress(
                        capacity ? dueThisWeek / capacity * 100 :
                        (dueThisWeek ? 100 : 0),

                        dueThisWeek > capacity ? "#c44f60" : "#559b74"
                    )}

                    <p style="margin-top:12px">

                        <span class="tag ${
                            dueThisWeek > capacity ? "urgent" : "success"
                        }">

                            ${dueThisWeek > capacity
                                ? "Workload exceeds estimated capacity"
                                : "Workload fits estimated capacity"}

                        </span>

                    </p>

                    ${button("Open Smart Planner",
                        "go('Smart Planner')", "compact")}`
                ) : ""}

                ${settings.consultations ? panel(
                    "Consultation requests",

                    pendingConsultations.slice(0, 3).map(c => `

                        <div class="item">

                            <strong>${esc(c.student)}</strong>

                            <div><small>${esc(c.module)} · ${fmt(c.date)}</small></div>

                            <p>${esc(c.topic)}</p>

                            ${action("Review request",
                                "openConsultation", [c.id], "compact")}

                        </div>

                    `).join("") || empty("No pending requests.")
                ) : ""}

            </div>

        </div>

        ${settings.modules ? panel(

            "Teaching modules",

            `<div class="dashboard-module-grid">
                ${modules.map(moduleCard).join("")}
            </div>`

        ) : ""}

    `;
}


/* ==================================================
   TASK MANAGER
================================================== */

function taskTable(tasks, done = false) {

    if (!tasks.length) return empty("No tasks to display.");

    return table(

        ["Responsibility", "Deadline", "Priority",
         "Progress", "Remaining", "Actions"],

        tasks.map(t => `

            <tr>

                <td class="task-title">

                    ${esc(t.title)}

                    <small>${esc(t.module)} · ${esc(t.category)}</small>

                </td>

                <td>

                    ${fmt(t.due)}

                    <small>
                        ${done ? "Completed" : deadlineTag(t.due)}
                    </small>

                </td>

                <td>${priorityTag(t.priority)}</td>

                <td>

                    ${progress(t.progress)}

                    <small>${t.progress}%</small>

                </td>

                <td>${(remaining(t) / 60).toFixed(1)}h</td>

                <td>

                    <div class="table-actions">

                        ${action("Edit", "editTask", [t.id], "compact")}

                        ${!done
                            ? action("Complete", "completeTask", [t.id], "compact")
                            : ""}

                    </div>

                </td>

            </tr>

        `).join(""),

        "professor-task-table"
    );
}

function taskResults() {

    const filtered = state.tasks.filter(t =>

        (taskFilter === "All" || t.module === taskFilter) &&

        (t.title + " " + t.module + " " + t.category)
            .toLowerCase().includes(taskSearch.toLowerCase())
    );

    const active = filtered
        .filter(t => t.progress < 100)
        .sort(taskOrder);

    const completed = filtered
        .filter(t => t.progress >= 100)
        .sort((a, b) => b.due.localeCompare(a.due));

    return `

        ${panel(
            "Outstanding responsibilities (" + active.length + ")",
            taskTable(active)
        )}

        <details class="completed-section">

            <summary>Completed responsibilities (${completed.length})</summary>

            ${taskTable(completed, true)}

        </details>
    `;
}

function taskManager() {

    return `

        <div class="toolbar">

            ${button("+ Add task", "editTask()", "primary")}

            <input type="search"
                   class="search"
                   aria-label="Search tasks"
                   placeholder="Search responsibilities..."
                   value="${esc(taskSearch)}"
                   oninput="taskSearch=this.value;updateTasks()">

            ${filterSelect(
                "Filter responsibilities",
                ["All", ...taskModules],
                taskFilter,
                "taskFilter=this.value;updateTasks()"
            )}

        </div>

        <div id="taskResults">
            ${taskResults()}
        </div>
    `;
}

function updateTasks() {
    $("taskResults").innerHTML = taskResults();
}

function editTask(id = "") {

    const task = state.tasks.find(t => t.id === id);

    const f = task || {

        title: "",
        module: "COM136",
        category: "Lecture preparation",
        due: addDays(today(), 3),
        hours: 2,
        progress: 0,
        priority: "Medium"
    };

    modal(task ? "Edit responsibility" : "Add responsibility", `

        ${input("Task title", "title", "text", f.title, "required")}

        <div class="form-grid two">

            ${select("Module or area", "module", taskModules, f.module)}

            ${select("Category", "category", categories, f.category)}

            ${input("Deadline", "due", "date", f.due, "required")}

            ${input("Estimated hours", "hours", "number", f.hours,
                'required min="0.25" max="200" step="0.25"')}

            ${input("Completion (%)", "progress", "number", f.progress,
                'required min="0" max="100" step="1"')}

            ${select("Priority", "priority", ["High", "Medium", "Low"], f.priority)}

        </div>

        ${task
            ? action("Delete task", "deleteTask", [task.id], "danger")
            : ""}

    `, v => {

        if (!v.title.trim()) throw Error("Enter a task title.");

        const data = {

            ...v,

            title: v.title.trim(),
            hours: Number(v.hours),
            progress: Number(v.progress)
        };

        if (task) {

            Object.assign(task, data);

        } else {

            state.tasks.push({
                ...data,
                id: uid()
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

    notify("Responsibility completed.");
}

function deleteTask(id) {

    if (!confirm("Delete this responsibility?")) return;

    state.tasks = state.tasks.filter(t => t.id !== id);

    state.sessions = state.sessions.filter(
        s => s.done || s.task !== id
    );

    state.risks = [];

    closeEditor();
    change();
}


/* ==================================================
   ASSESSMENT MANAGEMENT
================================================== */

function markingComplete(a) {

    return a.due < today() &&
           a.marked >= a.submitted;
}

function assessmentCard(a) {

    const rate = a.submitted
        ? Math.round(a.marked / a.submitted * 100)
        : 0;

    return `

        <article class="assessment-card"
                 style="--module-color:${moduleColor(a.module)}">

            <div class="row between">

                <span class="tag">${esc(a.module)}</span>

                ${markingComplete(a)
                    ? '<span class="tag success">Marking complete</span>'
                    : deadlineTag(a.due)}

            </div>

            <h3>${esc(a.title)}</h3>

            <div class="assessment-deadlines">

                <div>

                    <small>Submission deadline</small>

                    <strong>${fmt(a.due)}</strong>

                </div>

                <div>

                    <small>Marking deadline</small>

                    <strong>${fmt(a.markingDue)}</strong>

                </div>

            </div>

            <div class="assessment-progress">

                <div class="row between">

                    <small>Submissions received</small>

                    <strong>${a.submitted}/${a.total}</strong>

                </div>

                ${progress(a.submitted / a.total * 100)}

            </div>

            <div class="assessment-progress">

                <div class="row between">

                    <small>Marking progress</small>

                    <strong>${a.marked}/${a.submitted}</strong>

                </div>

                ${progress(rate, "#559b74")}

            </div>

            <div class="row between">

                <small>

                    ${a.submitted - a.marked} awaiting marking

                </small>

                <strong>

                    ${a.average === null
                        ? "Not graded"
                        : "Average: " + a.average + "%"}

                </strong>

            </div>

            <div class="toolbar"
                 style="margin-top:14px;margin-bottom:0">

                ${action("Update assessment",
                    "editAssessment", [a.id], "primary compact")}

            </div>

        </article>
    `;
}

function assessments() {

    const list = state.assessments.filter(a =>

        assessmentFilter === "All" ||
        a.module === assessmentFilter
    );

    const active = list.filter(a => !markingComplete(a))
        .sort((a, b) =>
            a.markingDue.localeCompare(b.markingDue)
        );

    const completed = list.filter(markingComplete);

    return `

        <div class="toolbar">

            ${button("+ Add assessment", "editAssessment()", "primary")}

            ${filterSelect(
                "Filter assessments",
                ["All", ...moduleOptions],
                assessmentFilter,
                "assessmentFilter=this.value;render()"
            )}

        </div>

        <div class="stat-grid">

            ${stat("Active assessments", active.length)}

            ${stat("Awaiting marking",
                list.reduce((sum, a) => sum + a.submitted - a.marked, 0))}

            ${stat("Completed marking", completed.length)}

            ${stat("Modules", assessmentFilter === "All" ? 4 : 1)}

        </div>

        ${panel("Upcoming deadlines and outstanding marking", `

            <div class="assessment-grid">
                ${active.map(assessmentCard).join("")}
            </div>

            ${!active.length ? empty("No outstanding assessments.") : ""}

        `)}

        <details class="completed-section">

            <summary>Completed assessments (${completed.length})</summary>

            <div class="details-body assessment-grid">

                ${completed.map(assessmentCard).join("")}

            </div>

        </details>
    `;
}

function editAssessment(id = "") {

    const assessment = state.assessments.find(a => a.id === id);

    const f = assessment || {

        title: "",
        module: "COM136",
        due: addDays(today(), 7),
        markingDue: addDays(today(), 14),
        total: 32,
        submitted: 0,
        marked: 0,
        average: ""
    };

    modal(
        assessment ? "Update assessment" : "Add assessment",

        `

        ${input("Assessment title", "title", "text", f.title, "required")}

        ${select("Module", "module", moduleOptions, f.module)}

        <div class="form-grid two">

            ${input("Submission deadline", "due", "date", f.due, "required")}

            ${input("Marking deadline", "markingDue", "date", f.markingDue, "required")}

            ${input("Expected submissions", "total", "number", f.total,
                'required min="1" max="10000"')}

            ${input("Received submissions", "submitted", "number", f.submitted,
                'required min="0"')}

            ${input("Marked submissions", "marked", "number", f.marked,
                'required min="0"')}

            ${input("Average marked grade (%)", "average", "number", f.average ?? "",
                'min="0" max="100" step="0.1"')}

        </div>

        `,

        v => {

            if (!v.title.trim()) {
                throw Error("Enter an assessment title.");
            }

            const total = Number(v.total);
            const submitted = Number(v.submitted);
            const marked = Number(v.marked);

            if (submitted > total || marked > submitted) {
                throw Error("Marking and submission counts are inconsistent.");
            }

            if (v.markingDue < v.due) {
                throw Error("Marking deadline cannot precede submission deadline.");
            }

            if (v.average !== "" && marked === 0) {
                throw Error("Enter marks only after submissions have been marked.");
            }

            const data = {

                ...v,

                title: v.title.trim(),

                total,
                submitted,
                marked,

                average: v.average === "" ? null : Number(v.average)
            };

            if (assessment) {

                Object.assign(assessment, data);

            } else {

                state.assessments.push({
                    ...data,
                    id: uid()
                });
            }
        }
    );
}


/* ==================================================
   CALENDAR AND SCHEDULE
================================================== */

function timedEvents(date) {

    const regular = state.events.filter(e =>
        e.date === date
    );

    const consultations = state.consultations
        .filter(c =>
            c.date === date && c.status === "Accepted"
        )
        .map(c => ({

            id: c.id,
            title: "Consultation: " + c.student,
            module: c.module,
            type: "Consultation",
            date: c.date,
            start: c.start,
            end: c.end,
            consultation: true
        }));

    return [...regular, ...consultations];
}

function calendarItems(date) {

    const assessments = state.assessments.flatMap(a => [

        ...(a.due === date ? [{
            title: a.title + " — Submission",
            type: "Assessment",
            date
        }] : []),

        ...(a.markingDue === date ? [{
            title: a.title + " — Marking deadline",
            type: "Assessment",
            date
        }] : [])

    ]);

    const deadlines = pendingTasks()
        .filter(t => t.due === date)
        .map(t => ({

            title: t.title,
            type: "Assessment",
            date
        }));

    const sessions = state.sessions
        .filter(s => s.date === date)
        .map(s => ({

            id: s.id,
            title: state.tasks.find(t => t.id === s.task)?.title || "Work session",
            type: "Research",
            date,
            start: s.start,
            end: s.end,
            session: true,
            done: s.done
        }));

    return [
        ...timedEvents(date),
        ...assessments,
        ...deadlines,
        ...sessions
    ].sort((a, b) =>
        (a.start || "23:59").localeCompare(b.start || "23:59")
    );
}

function overlaps(a, b) {

    return a.start < b.end &&
           a.end > b.start;
}

function conflicts(date, start, end, exclude = "") {

    const busy = [

        ...timedEvents(date),

        ...state.sessions.filter(s =>
            s.date === date && !s.done
        )
    ];

    return busy.some(e =>

        e.id !== exclude &&

        overlaps({ start, end }, e)
    );
}

function eventForm(id = "") {

    const event = state.events.find(e => e.id === id);

    const f = event || {

        title: "",
        type: "Meeting",
        module: "Administration",
        date: calendarDate,
        start: "13:00",
        end: "14:00"
    };

    modal(event ? "Edit calendar event" : "Schedule meeting or event", `

        ${input("Event title", "title", "text", f.title, "required")}

        <div class="form-grid two">

            ${select("Type", "type",
                ["Meeting", "Teaching", "Research", "Personal"],
                f.type)}

            ${select("Module or area", "module", taskModules, f.module)}

            ${input("Date", "date", "date", f.date, "required")}

            ${input("Start", "start", "time", f.start, "required")}

            ${input("End", "end", "time", f.end, "required")}

        </div>

        ${event
            ? action("Remove event", "removeEvent", [event.id], "danger")
            : ""}

    `, v => {

        if (!v.title.trim() || v.end <= v.start) {
            throw Error("Enter a title and valid start and end times.");
        }

        if (conflicts(v.date, v.start, v.end, id)) {
            throw Error("This event conflicts with another scheduled commitment.");
        }

        if (event) {

            Object.assign(event, v);

        } else {

            state.events.push({
                ...v,
                id: uid()
            });
        }
    });
}

function removeEvent(id) {

    if (!confirm("Remove this calendar event?")) return;

    state.events = state.events.filter(e => e.id !== id);

    closeEditor();
    change();
}

function dailyCalendar(date) {

    const items = calendarItems(date);

    return `

        <div class="item">

            <h3>${fmt(date)}</h3>

            ${items.map(e => `

                <div class="row between"
                     style="padding:8px 0">

                    <div>

                        <span class="tag event-${e.type.toLowerCase()}">

                            ${e.start
                                ? e.start + "–" + e.end
                                : "Deadline"}

                        </span>

                        ${esc(e.title)}

                        ${e.done ? " ✓" : ""}

                    </div>

                    ${e.id && !e.consultation && !e.session

                        ? action("Edit", "eventForm", [e.id], "compact")

                        : e.consultation

                            ? action("View", "openConsultation", [e.id], "compact")

                            : ""
                    }

                </div>

            `).join("") || empty("No commitments.")}

        </div>
    `;
}

function pickDate(date) {

    calendarDate = date;
    calendarView = "Day";

    render();
}

function shiftCalendar(amount) {

    const d = new Date(calendarDate + "T12:00:00");

    if (calendarView === "Month") {

        d.setDate(1);
        d.setMonth(d.getMonth() + amount);

    } else if (calendarView === "Year") {

        d.setMonth(0, 1);
        d.setFullYear(d.getFullYear() + amount);

    } else {

        d.setDate(
            d.getDate() +
            amount * (calendarView === "Week" ? 7 : 1)
        );
    }

    calendarDate = dateString(d);

    render();
}

function calendar() {

    let content = "";

    if (calendarView === "Month") {

        const first = calendarDate.slice(0, 7) + "-01";

        const offset = (
            new Date(first + "T12:00:00").getDay() + 6
        ) % 7;

        content = `

            <div class="calendar">

                ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                    .map(d => `<small>${d}</small>`).join("")}

                ${Array.from({ length: 42 }, (_, i) => {

                    const date = addDays(first, i - offset);

                    const items = calendarItems(date);

                    return `

                        <button

                            class="day
                                ${date === today() ? "today" : ""}
                                ${date.slice(0, 7) !== calendarDate.slice(0, 7)
                                    ? "outside" : ""}"

                            onclick="pickDate('${date}')">

                            ${Number(date.slice(-2))}

                            ${items.slice(0, 3).map(e => `

                                <span class="calendar-event event-${e.type.toLowerCase()}">
                                    ${esc(e.title)}
                                </span>

                            `).join("")}

                            ${items.length > 3
                                ? `<small>+${items.length - 3} more</small>`
                                : ""}

                        </button>

                    `;
                }).join("")}

            </div>
        `;

    } else if (calendarView === "Year") {

        content = `

            <div class="grid">

                ${Array.from({ length: 12 }, (_, i) => {

                    const date = calendarDate.slice(0, 4) + "-" +
                        String(i + 1).padStart(2, "0") + "-01";

                    return button(
                        new Date(date + "T12:00:00")
                            .toLocaleDateString("en-GB", { month: "long" }),

                        `calendarDate='${date}';calendarView='Month';render()`
                    );

                }).join("")}

            </div>
        `;

    } else if (calendarView === "Week") {

        content = Array.from(
            { length: 7 },
            (_, i) => dailyCalendar(addDays(calendarDate, i))
        ).join("");

    } else {

        content = dailyCalendar(calendarDate);
    }

    const heading = calendarView === "Year"

        ? calendarDate.slice(0, 4)

        : calendarView === "Month"

            ? new Date(calendarDate + "T12:00:00")
                .toLocaleDateString(
                    "en-GB",
                    { month: "long", year: "numeric" }
                )

            : fmt(calendarDate);

    return panel("Unified calendar", `

        <div class="toolbar">

            ${["Year", "Month", "Week", "Day"].map(v =>

                button(
                    v,
                    `calendarView='${v}';render()`,
                    v === calendarView ? "primary" : ""
                )

            ).join("")}

            ${button("Today", "calendarDate=today();render()")}

            ${button("+ Event", "eventForm()", "primary")}

            ${button("Import calendar", "importCalendarForm()")}

        </div>

        <div class="row between">

            ${button("‹ Previous", "shiftCalendar(-1)")}

            <strong>${heading}</strong>

            ${button("Next ›", "shiftCalendar(1)")}

        </div>

        <div class="calendar-legend">

            ${["Teaching", "Assessment", "Meeting",
                "Consultation", "Research", "Personal"].map(type => `

                <span class="tag event-${type.toLowerCase()}">
                    ${type}
                </span>

            `).join("")}

        </div>

        ${content}

        <p class="prototype-note">
            Academic deadlines, meetings, personal commitments,
            consultations and generated work sessions appear
            in the same calendar.
        </p>
    `);
}


/* ==================================================
   PERSONAL CALENDAR IMPORT
================================================== */

function importCalendarForm() {

    modal("Import personal calendar", `

        <p>
            Import a CSV containing your personal commitments
            or an exported schedule converted to the format below.
        </p>

        <label>

            Select calendar file

            <input type="file"
                   id="calendarFile"
                   accept=".csv"
                   required>

        </label>

        <div class="risk-strip"
             style="background:#f0eaf7;color:#573575">

            CSV columns: title,date,start,end

        </div>

        <small>
            Example: Family appointment,2026-12-10,16:00,17:00
        </small>

        <p class="prototype-note">
            This is a local calendar-import demonstration,
            not a live Microsoft Outlook connection.
        </p>

    `, async () => {

        const file = $("calendarFile").files[0];

        const lines = (await file.text())
            .replace(/^\uFEFF/, "")
            .trim().split(/\r?\n/);

        if (lines.shift().trim().toLowerCase() !==
            "title,date,start,end") {

            throw Error("CSV header must be title,date,start,end.");
        }

        const imported = [];

        for (const line of lines.filter(Boolean)) {

            const [title, date, start, end, ...extra] =
                line.split(",").map(x => x.trim());

            const datePattern = /^\d{4}-\d{2}-\d{2}$/;

            const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

            if (

                extra.length ||
                !title ||
                !datePattern.test(date) ||
                dateString(new Date(date + "T12:00:00")) !== date ||
                !timePattern.test(start) ||
                !timePattern.test(end) ||
                end <= start

            ) throw Error("Invalid calendar row: " + line);

            if (

                conflicts(date, start, end) ||

                imported.some(e =>
                    e.date === date &&
                    overlaps(e, { start, end })
                )

            ) throw Error("Calendar conflict: " + title);

            imported.push({

                id: uid(),

                title,
                date,
                start,
                end,

                module: "Personal",
                type: "Personal"
            });
        }

        state.events.push(...imported);

        notify(imported.length + " calendar events imported.");
    });
}


/* ==================================================
   SMART WORK PLANNER
================================================== */

function availableCapacity(date) {

    const k = state.settings;

    const weekday = new Date(date + "T12:00:00").getDay();

    if (!k.days.includes(weekday)) return 0;

    let start = minutes(k.start);
    const end = minutes(k.end);

    if (date === today()) {

        const now = new Date();

        start = Math.max(
            start,
            now.getHours() * 60 + now.getMinutes()
        );
    }

    if (start >= end) return 0;

    const busy = timedEvents(date)

        .map(e => [

            Math.max(start, minutes(e.start)),
            Math.min(end, minutes(e.end) + k.break)

        ])

        .filter(([a, b]) => b > a)

        .sort((a, b) => a[0] - b[0]);

    let free = end - start;
    let last = start;

    for (const [a, b] of busy) {

        free -= Math.max(0, b - Math.max(a, last));

        last = Math.max(last, b);
    }

    return Math.max(
        0,
        Math.min(k.daily * 60, free)
    );
}

function generatePlan() {

    const k = state.settings;

    const sessions = state.sessions.filter(s => s.done);

    const risks = [];

    for (const task of pendingTasks().sort(taskOrder)) {

        let left = remaining(task);

        for (let i = 0; i < 60 && left > 0; i++) {

            const date = addDays(today(), i);

            if (date > task.due) break;

            if (!k.days.includes(
                new Date(date + "T12:00:00").getDay()
            )) continue;

            let used = sessions
                .filter(s => s.date === date)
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

                let length = Math.min(

                    k.session,

                    left,

                    Math.floor(k.daily * 60 - used),

                    end - m
                );

                if (length <= 0) break;

                const busy = [

                    ...timedEvents(date),

                    ...sessions.filter(s => s.date === date)

                ].map(e => [

                    minutes(e.start),

                    minutes(e.end) + k.break

                ]).sort((a, b) => a[0] - b[0]);

                const clash = busy.find(([a, b]) =>

                    m < b &&
                    m + length + k.break > a
                );

                if (clash) {

                    const gap = clash[0] - m - k.break;

                    if (gap >= 10) {

                        length = Math.min(length, gap);

                    } else {

                        m = clash[1];
                        continue;
                    }
                }

                sessions.push({

                    id: uid(),

                    task: task.id,

                    date,

                    start: clockTime(m),

                    end: clockTime(m + length),

                    length,

                    done: false
                });

                used += length;
                left -= length;

                m += length + k.break;
            }
        }

        if (left > 0) {

            risks.push(

                task.title + " — " +

                (left / 60).toFixed(1) +

                "h could not be scheduled before the deadline."
            );
        }
    }

    state.sessions = sessions;

    state.risks = risks;

    change();

    notify("Personalised work plan generated.");
}

function generateAndOpen() {

    generatePlan();

    go("Smart Planner");
}

function recordWork(taskId, length, defaultModule = "Research") {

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

        id: uid(),

        taskId,

        title: task?.title || moduleName(defaultModule) + " focus session",

        module: task?.module || defaultModule,

        date: today(),

        length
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

    recordWork(session.task, session.length);

    change();

    notify("Work session recorded.");
}

function sessionTable(sessions) {

    if (!sessions.length) {
        return empty("No sessions scheduled.");
    }

    let lastDate = "";

    const rows = sessions.slice().sort((a, b) =>

        a.date.localeCompare(b.date) ||

        a.start.localeCompare(b.start)

    ).map(s => {

        const task = state.tasks.find(t => t.id === s.task);

        let heading = "";

        if (s.date !== lastDate) {

            heading = `
                <tr class="date-row">
                    <td colspan="5">${fmt(s.date)}</td>
                </tr>
            `;

            lastDate = s.date;
        }

        return heading + `

            <tr>

                <td><strong>${esc(task?.title || "Work session")}</strong></td>

                <td>${esc(task?.module || "General")}</td>

                <td>${s.start}–${s.end}</td>

                <td>${s.length} min</td>

                <td>

                    ${s.done

                        ? '<span class="tag success">Completed</span>'

                        : action("Mark done", "finishSession", [s.id], "compact")

                    }

                </td>

            </tr>
        `;

    }).join("");

    return table(
        ["Work session", "Module", "Time", "Duration", "Status"],
        rows
    );
}

function planner() {

    const active = state.sessions.filter(s => !s.done);

    const complete = state.sessions.filter(s => s.done);

    const hours = active.reduce(
        (sum, s) => sum + s.length, 0
    ) / 60;

    return `

        <div class="toolbar">

            ${button("Generate / regenerate", "generatePlan()", "primary")}

            ${button("Set availability", "go('Settings')")}

            ${button("Open calendar", "go('Calendar')")}

        </div>

        <div class="grid" style="margin-bottom:17px">

            ${stat("Scheduled sessions", active.length)}

            ${stat("Planned work", hours.toFixed(1) + "h")}

            ${stat("Deadline risks", state.risks.length)}

        </div>

        ${state.risks.map(r => `

            <div class="risk-strip">
                <strong>Attention:</strong> ${esc(r)}
            </div>

        `).join("")}

        ${panel("Personalised work schedule", sessionTable(active))}

        <details class="completed-section">

            <summary>Completed work sessions (${complete.length})</summary>

            ${sessionTable(complete)}

        </details>

        <p class="prototype-note">

            The planner uses deadline priority, available working
            hours, meetings, teaching commitments and personal
            events to recommend work sessions.

        </p>
    `;
}


/* ==================================================
   STUDENT CONSULTATIONS
================================================== */

function consultationCard(c) {

    return `

        <article class="consultation-card">

            <div class="row between">

                <div class="row">

                    <div class="student-avatar">
                        ${esc(c.student.charAt(0))}
                    </div>

                    <div>

                        <strong>${esc(c.student)}</strong>

                        <div><small>${esc(c.module)}</small></div>

                    </div>

                </div>

                <span class="tag ${
                    c.status === "Accepted" ? "success" :
                    c.status === "Declined" ? "neutral" : ""
                }">

                    ${esc(c.status)}

                </span>

            </div>

            <h3>${esc(c.topic)}</h3>

            <p class="muted">

                ${fmt(c.date)}
                · ${c.start}–${c.end}

            </p>

            <div class="row">

                ${action("View request",
                    "openConsultation", [c.id], "compact")}

                ${c.status === "Pending" ? `

                    ${action("Accept",
                        "acceptConsultation", [c.id], "primary compact")}

                    ${action("Decline",
                        "declineConsultation", [c.id], "compact")}

                ` : ""}

            </div>

        </article>
    `;
}

function consultations() {

    const pending = state.consultations.filter(c =>
        c.status === "Pending"
    );

    const accepted = state.consultations.filter(c =>
        c.status === "Accepted"
    );

    const declined = state.consultations.filter(c =>
        c.status === "Declined"
    );

    return `

        <div class="toolbar">

            ${button("+ Schedule consultation",
                "consultationForm()", "primary")}

            ${button("+ Set availability", "availabilityForm()")}

            ${button("Open calendar", "go('Calendar')")}

        </div>

        <div class="grid" style="margin-bottom:17px">

            ${stat("Pending requests", pending.length)}

            ${stat("Accepted appointments", accepted.length)}

            ${stat("Availability slots",
                state.availability.filter(a => a.date >= today()).length)}

        </div>

        <div class="dashboard-grid">

            <div>

                ${panel("Pending student requests",

                    pending.map(consultationCard).join("") ||

                    empty("No pending requests.")

                )}

                ${panel("Scheduled consultations",

                    accepted.slice().sort((a, b) =>
                        a.date.localeCompare(b.date)
                    ).map(consultationCard).join("") ||

                    empty("No scheduled consultations.")

                )}

            </div>

            ${panel("Consultation availability",

                state.availability.slice().sort((a, b) =>
                    a.date.localeCompare(b.date)
                ).map(a => `

                    <div class="availability-slot">

                        <div class="row between">

                            <strong>${fmt(a.date)}</strong>

                            ${action("Remove",
                                "removeAvailability", [a.id], "compact")}

                        </div>

                        <small>${a.start}–${a.end}</small>

                    </div>

                `).join("") || empty("No availability slots set.")

            )}

        </div>

        <details class="completed-section">

            <summary>Declined requests (${declined.length})</summary>

            <div class="details-body">

                ${declined.map(consultationCard).join("")}

            </div>

        </details>

        <p class="prototype-note">
            Consultation requests and availability are simulated
            within the professor prototype.
        </p>
    `;
}

function availabilityForm() {

    modal("Set consultation availability", `

        ${input("Date", "date", "date", today(), "required")}

        <div class="form-grid two">

            ${input("Available from", "start", "time", "14:00", "required")}

            ${input("Available until", "end", "time", "16:00", "required")}

        </div>

    `, v => {

        if (v.date < today() || v.end <= v.start) {
            throw Error("Choose a valid future availability slot.");
        }

        state.availability.push({
            ...v,
            id: uid()
        });
    });
}

function removeAvailability(id) {

    if (!confirm("Remove this availability slot?")) return;

    state.availability = state.availability.filter(
        a => a.id !== id
    );

    change();
}

function consultationForm(id = "") {

    const existing = state.consultations.find(c => c.id === id);

    const f = existing || {

        student: "",
        module: "COM136",
        topic: "",
        date: today(),
        start: "14:00",
        end: "14:30"
    };

    modal("Schedule student consultation", `

        ${input("Student name", "student", "text", f.student, "required")}

        ${select("Module", "module", moduleOptions, f.module)}

        ${textarea("Purpose of consultation", "topic", f.topic)}

        <div class="form-grid two">

            ${input("Date", "date", "date", f.date, "required")}

            ${input("Start", "start", "time", f.start, "required")}

            ${input("End", "end", "time", f.end, "required")}

        </div>

    `, v => {

        if (!v.student.trim() || !v.topic.trim()) {
            throw Error("Enter the student and consultation purpose.");
        }

        if (v.end <= v.start || v.date < today()) {
            throw Error("Choose a valid date and time.");
        }

        if (conflicts(v.date, v.start, v.end, id)) {
            throw Error("This appointment conflicts with another commitment.");
        }

        if (existing) {

            Object.assign(existing, v, {
                status: "Accepted"
            });

        } else {

            state.consultations.push({

                ...v,

                id: uid(),

                status: "Accepted"
            });
        }
    });
}

function openConsultation(id) {

    const c = state.consultations.find(x => x.id === id);

    if (!c) return;

    modal("Consultation details", `

        <div class="row">

            <div class="student-avatar">
                ${esc(c.student.charAt(0))}
            </div>

            <div>

                <strong>${esc(c.student)}</strong>

                <div><small>${esc(moduleName(c.module))}</small></div>

            </div>

        </div>

        <p class="readable-text" style="margin-top:15px">

            ${esc(c.topic)}

        </p>

        <p>${fmt(c.date)} · ${c.start}–${c.end}</p>

        <p>Status: <strong>${esc(c.status)}</strong></p>

        <div class="row">

            ${c.status === "Pending"

                ? action("Accept request",
                    "acceptConsultation", [id], "primary")

                : ""}

            ${c.status !== "Declined"

                ? action("Decline / cancel",
                    "declineConsultation", [id], "danger")

                : ""}

            ${action("Reschedule",
                "consultationForm", [id])}

        </div>
    `);
}

function acceptConsultation(id) {

    const c = state.consultations.find(x => x.id === id);

    if (!c || c.status !== "Pending") return;

    const available = state.availability.some(a =>

        a.date === c.date &&

        a.start <= c.start &&

        a.end >= c.end
    );

    if (!available) {

        notify("This request is outside your consultation availability.");

        return;
    }

    const now = new Date();

    if (

        c.date < today() ||

        (c.date === today() &&
         minutes(c.start) <= now.getHours() * 60 + now.getMinutes())

    ) {

        notify("This appointment time has passed. Please reschedule.");

        return;
    }

    if (conflicts(c.date, c.start, c.end, c.id)) {

        notify("This request conflicts with another commitment.");

        return;
    }

    c.status = "Accepted";

    closeEditor();
    change();

    notify("Consultation accepted and added to your calendar.");
}

function declineConsultation(id) {

    const c = state.consultations.find(x => x.id === id);

    if (!c) return;

    if (!confirm("Decline or cancel this consultation?")) return;

    c.status = "Declined";

    closeEditor();
    change();

    notify("Consultation declined.");
}


/* ==================================================
   ANNOUNCEMENTS
================================================== */

function announcements() {

    const sorted = state.announcements.slice().sort((a, b) =>

        Number(a.status !== "Draft") -
        Number(b.status !== "Draft") ||

        b.date.localeCompare(a.date)
    );

    return `

        <div class="toolbar">

            ${button("+ New announcement",
                "editAnnouncement()", "primary")}

        </div>

        ${panel("Module announcements",

            sorted.map(a => `

                <article class="announcement-card">

                    <div class="row between">

                        <div class="row">

                            <span class="tag">${esc(a.module)}</span>

                            <span class="tag ${
                                a.status === "Published" ? "success" : "neutral"
                            }">

                                ${esc(a.status)}

                            </span>

                        </div>

                        <small>${fmt(a.date)}</small>

                    </div>

                    <h3>${esc(a.title)}</h3>

                    <p class="announcement-message">${esc(a.message)}</p>

                    <div class="row">

                        ${action("Edit",
                            "editAnnouncement", [a.id], "compact")}

                        ${a.status === "Draft"

                            ? action("Publish (demo)",
                                "publishAnnouncement", [a.id], "primary compact")

                            : ""}

                        ${action("Delete",
                            "deleteAnnouncement", [a.id], "danger compact")}

                    </div>

                </article>

            `).join("") || empty("No announcements.")

        )}

        <p class="prototype-note">
            Published announcements are stored locally in this
            demonstration. They are not sent to real students.
        </p>
    `;
}

function editAnnouncement(id = "") {

    const a = state.announcements.find(x => x.id === id);

    modal(
        a ? "Edit announcement" : "New announcement",

        `

        ${input("Title", "title", "text", a?.title || "", "required")}

        ${select("Module", "module",
            ["All modules", ...moduleOptions],
            a?.module || "All modules")}

        ${textarea("Announcement", "message", a?.message || "")}

        ${select("Status", "status",
            ["Draft", "Published"],
            a?.status || "Draft")}

        `,

        v => {

            if (!v.title.trim() || !v.message.trim()) {
                throw Error("Enter a title and announcement.");
            }

            const data = {
                ...v,
                date: today()
            };

            if (a) {

                Object.assign(a, data);

            } else {

                state.announcements.push({
                    ...data,
                    id: uid()
                });
            }
        }
    );
}

function publishAnnouncement(id) {

    const a = state.announcements.find(x => x.id === id);

    if (!a) return;

    a.status = "Published";
    a.date = today();

    change();

    notify("Announcement published in the local prototype.");
}

function deleteAnnouncement(id) {

    if (!confirm("Delete this announcement?")) return;

    state.announcements = state.announcements.filter(
        a => a.id !== id
    );

    change();
}


/* ==================================================
   AUTOMATIC IN-APP NOTIFICATIONS
================================================== */

function notifications() {

    const k = state.settings;

    const list = [];

    if (k.taskReminders) {

        urgentTasks().forEach(t => {

            list.push({

                id: "task-" + t.id + "-" + t.due,

                title: t.title,

                message: "Responsibility due " + fmt(t.due),

                type: "Deadline",

                page: "Task Manager"
            });
        });
    }

    if (k.assessmentReminders) {

        state.assessments.forEach(a => {

            if (daysLeft(a.due) >= 0 &&
                daysLeft(a.due) <= k.remind) {

                list.push({

                    id: "assessment-" + a.id + "-" + a.due,

                    title: a.title,

                    message: "Assessment submission deadline: " + fmt(a.due),

                    type: "Assessment",

                    page: "Assessments"
                });
            }

            if (

                a.marked < a.submitted &&

                daysLeft(a.markingDue) <= k.remind

            ) {

                list.push({

                    id: "marking-" + a.id + "-" + a.markingDue,

                    title: "Marking required: " + a.title,

                    message: (a.submitted - a.marked) +
                        " submissions awaiting marking.",

                    type: "Marking",

                    page: "Assessments"
                });
            }
        });
    }

    if (k.consultationReminders) {

        state.consultations.filter(c =>
            c.status === "Pending" ||

            (c.status === "Accepted" &&
             daysLeft(c.date) >= 0 &&
             daysLeft(c.date) <= 1)

        ).forEach(c => {

            list.push({

                id: "consultation-" + c.id + "-" + c.status + "-" + c.date,

                title: c.student + " — " + c.status,

                message: c.topic + " · " + fmt(c.date),

                type: "Consultation",

                page: "Consultations"
            });
        });
    }

    if (k.announcementReminders) {

        state.announcements.filter(a =>
            a.status === "Draft" ||

            (a.status === "Published" &&
             daysLeft(a.date) >= -7 &&
             daysLeft(a.date) <= 0)

        ).forEach(a => {

            list.push({

                id: "announcement-" + a.id + "-" + a.status + "-" + a.date,

                title: a.title,

                message: a.status === "Draft"
                    ? "Announcement awaiting publication."
                    : "Announcement published or updated.",

                type: "Announcement",

                page: "Announcements"
            });
        });
    }

    if (k.meetingReminders) {

        state.events.filter(e =>

            e.type !== "Personal" &&

            daysLeft(e.date) >= 0 &&

            daysLeft(e.date) <= 1

        ).forEach(e => {

            list.push({

                id: "event-" + e.id + "-" + e.date + "-" + e.start,

                title: e.title,

                message: fmt(e.date) + " · " + e.start,

                type: e.type,

                page: "Calendar"
            });
        });
    }

    return list;
}

function updateNotificationCount() {

    const count = notifications().filter(n =>

        !state.readNotifications.includes(n.id)

    ).length;

    $("notificationButton").textContent =

        "Notifications (" + count + ")";
}

function showNotifications() {

    const list = notifications();

    modal("Notifications", `

        <div class="toolbar">

            ${button("Mark all as read", "readAllNotifications()")}

        </div>

        ${list.map(n => `

            <div class="notification-entry ${
                state.readNotifications.includes(n.id)
                    ? "" : "unread"
            }">

                <span class="tag">${esc(n.type)}</span>

                <h3 style="margin-top:8px">${esc(n.title)}</h3>

                <p class="muted">${esc(n.message)}</p>

                ${action("View",
                    "openNotification", [n.id, n.page], "compact")}

            </div>

        `).join("") || empty("No new notifications.")}

    `);
}

function openNotification(id, destination) {

    if (!state.readNotifications.includes(id)) {

        state.readNotifications.push(id);
    }

    save();

    closeEditor();

    go(destination);
}

function readAllNotifications() {

    state.readNotifications = [

        ...new Set([

            ...state.readNotifications,

            ...notifications().map(n => n.id)

        ])

    ];

    save();

    updateNotificationCount();

    showNotifications();
}


/* ==================================================
   FOCUS STUDIO
================================================== */

let duration = 25;
let seconds = duration * 60;

let timer = null;
let endAt = 0;

let focusTask = "";
let focusArea = "Research";
let onBreak = false;

function updateClock() {

    if ($("clock")) {

        $("clock").textContent = clockTime(seconds);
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

            recordWork(focusTask, duration, focusArea);
        }

        save();

        notify(onBreak

            ? "Break completed."

            : "Focus session completed. Work time recorded."
        );

        render();
    }
}

function startTimer() {

    if (timer !== null) return;

    if (seconds === 0) seconds = duration * 60;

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

    modal(

        "Custom focus session",

        input("Duration (minutes)", "duration", "number",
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

    focusTask = id;
}

function selectFocusArea(area) {

    if (timer !== null ||
        (seconds !== duration * 60 && seconds !== 0)) {

        notify("Reset the timer before changing the work area.");

        render();

        return;
    }

    focusArea = area;
}

function openResearchFocus() {

    if (timer === null &&
        (seconds === duration * 60 || seconds === 0)) {

        focusTask = "";
        focusArea = "Research";
    }

    go("Focus Studio");
}

function toggleFocusMode() {

    focusMode = !focusMode;

    render();
}

function recordDistraction() {

    state.distractions++;

    change();

    notify("Distraction recorded. Return to your work.");
}

function focusStudio() {

    const total = state.logs.reduce(
        (sum, l) => sum + l.length, 0
    ) / 60;

    const research = state.logs.filter(l =>
        l.module === "Research"
    ).reduce(
        (sum, l) => sum + l.length, 0
    ) / 60;

    const week = state.logs.filter(l =>

        l.date >= addDays(today(), -6) &&

        l.date <= today()

    ).reduce(
        (sum, l) => sum + l.length, 0
    ) / 60;

    return `

        <div class="focus-grid">

            <section class="panel focus-main">

                <h2>Focus timer</h2>

                <label>

                    Select work task

                    <select onchange="selectFocus(this.value)"
                            ${timer !== null ? "disabled" : ""}>

                        <option value="">General focused work</option>

                        ${state.tasks.filter(t =>
                            t.progress < 100 || t.id === focusTask
                        ).map(t => `

                            <option value="${esc(t.id)}"
                                ${focusTask === t.id ? "selected" : ""}>

                                ${esc(t.module + " · " + t.title)}

                            </option>

                        `).join("")}

                    </select>

                </label>

                <label>

                    Area for general focused work

                    <select onchange="selectFocusArea(this.value)"
                            ${timer !== null ? "disabled" : ""}>

                        ${taskModules.map(m => `

                            <option value="${esc(m)}"
                                ${focusArea === m ? "selected" : ""}>

                                ${esc(moduleName(m))}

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

                        <div class="timer" id="clock">

                            ${clockTime(seconds)}

                        </div>

                        <small>

                            ${timer !== null ? "In progress" : "Ready"}

                        </small>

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

                ${panel("Work statistics", `

                    <div class="item">

                        <small>Total focused work</small>

                        <div class="stat-number">${total.toFixed(1)}h</div>

                    </div>

                    <div class="item">

                        <small>Research focus time</small>

                        <div class="stat-number">${research.toFixed(1)}h</div>

                    </div>

                    <div class="item">

                        <small>Last seven days</small>

                        <div class="stat-number">${week.toFixed(1)}h</div>

                    </div>

                    <div class="item">

                        <small>Recorded distractions</small>

                        <div class="stat-number">${state.distractions}</div>

                    </div>

                `)}

            </div>

        </div>

        <details class="completed-section focus-history">

            <summary>Focus session history (${state.logs.length})</summary>

            ${table(

                ["Session", "Module", "Date", "Duration"],

                state.logs.slice().sort((a, b) =>
                    b.date.localeCompare(a.date)
                ).map(l => `

                    <tr>

                        <td>${esc(l.title)}</td>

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
   PROFESSOR ANALYTICS
================================================== */

function donut(value, color, label) {

    const safe = Math.max(
        0,
        Math.min(100, value ?? 0)
    );

    return `

        <div class="donut"

             role="img"

             aria-label="${esc(label)}: ${
                value === null ? "No data" : safe.toFixed(1) + "%"
             }"

             style="
                --chart-color:${color};
                --chart-value:${safe}%;
             ">

            <div class="donut-center">

                <strong>

                    ${value === null ? "—" : safe.toFixed(1) + "%"}

                </strong>

                <small>${esc(label)}</small>

            </div>

        </div>
    `;
}

function analyticsValue(module) {

    const s = assessmentStats(module.id);

    if (analyticsMetric === "Engagement") {

        return module.engagement;
    }

    if (analyticsMetric === "Marking completion") {

        return s.markingRate;
    }

    return s.average;
}

function analyticsCard(m) {

    const s = assessmentStats(m.id);

    return `

        <article class="analytics-card">

            <span class="tag">${m.id}</span>

            <h3>${esc(m.name)}</h3>

            ${donut(
                analyticsValue(m),
                m.color,
                analyticsMetric
            )}

            <div class="analytics-meta">

                <div>

                    <strong>${m.engagement}%</strong>

                    <small>Engagement</small>

                </div>

                <div>

                    <strong>${s.awaiting}</strong>

                    <small>Awaiting marking</small>

                </div>

            </div>

            <div style="margin-top:12px">

                <div class="row between">

                    <small>Marking completion</small>

                    <small>${s.markingRate}%</small>

                </div>

                ${progress(s.markingRate, m.color)}

            </div>

        </article>
    `;
}

function analytics() {

    const visible = modules.filter(m =>

        analyticsFilter === "All" ||

        analyticsFilter === m.id
    );

    const assessments = state.assessments.filter(a =>

        analyticsFilter === "All" ||

        a.module === analyticsFilter
    );

    const access = state.access.filter(a =>

        analyticsFilter === "All" ||

        a.module === analyticsFilter
    );

    const issues = access.filter(a =>
        a.status !== "Available"
    );

    const submitted = assessments.reduce(
        (sum, a) => sum + a.submitted, 0
    );

    const marked = assessments.reduce(
        (sum, a) => sum + a.marked, 0
    );

    const engagement = visible.reduce(
        (sum, m) => sum + m.engagement, 0
    ) / visible.length;

    const weakest = visible.slice()

        .sort((a, b) =>

            (assessmentStats(a.id).average ?? 101) -

            (assessmentStats(b.id).average ?? 101)

        )[0];

    return `

        <div class="toolbar">

            ${filterSelect(
                "Select module",
                ["All", ...moduleOptions],
                analyticsFilter,
                "analyticsFilter=this.value;render()"
            )}

            ${filterSelect(
                "Report metric",
                ["Average grade", "Engagement", "Marking completion"],
                analyticsMetric,
                "analyticsMetric=this.value;render()"
            )}

        </div>

        <div class="stat-grid">

            ${stat("Submissions received", submitted)}

            ${stat("Submissions marked", marked)}

            ${stat("Average engagement", engagement.toFixed(1) + "%")}

            ${stat("Reported access issues", issues.length)}

        </div>

        ${panel("Module performance", `

            <div class="legend">

                <span>
                    Coloured segment: ${esc(analyticsMetric)}
                </span>

                <span>
                    Grey segment: Remaining percentage
                </span>

            </div>

            <div class="professor-analytics">

                ${visible.map(analyticsCard).join("")}

            </div>

        `)}

        ${panel("Performance insights", `

            ${weakest && assessmentStats(weakest.id).average !== null

                ? `

                    <div class="analytics-insight">

                        <strong>
                            Review ${esc(moduleName(weakest.id))}
                        </strong>

                        <p>

                            This module has the lowest recorded average
                            among the selected modules. Consider
                            additional revision materials or
                            student consultations.

                        </p>

                        ${button("View consultations",
                            "go('Consultations')", "compact")}

                    </div>

                ` : ""}

            <div class="row between">

                <div>

                    <strong>${issues.length} reported student access issues</strong>

                    <p class="muted">
                        Review reported access difficulties below.
                    </p>

                </div>

                ${button("Manage access records",
                    "document.getElementById('accessSection').scrollIntoView({behavior:'smooth'})",
                    "compact")}

            </div>

        `)}

        <section class="panel" id="accessSection">

            <div class="panel-heading">

                <h2>Student access information</h2>

                ${button("+ Access record", "editAccess()", "primary compact")}

            </div>

            ${table(

                ["Student", "Module", "Reported access", "Reason", "Actions"],

                access.slice().sort((a, b) =>

                    Number(a.status === "Available") -
                    Number(b.status === "Available")

                ).map(a => `

                    <tr>

                        <td><strong>${esc(a.student)}</strong></td>

                        <td>${esc(a.module)}</td>

                        <td>

                            <span class="access-status ${
                                a.status === "Available"
                                    ? "available" : "issue"
                            }">

                                ${esc(a.status)}

                            </span>

                        </td>

                        <td>${esc(a.reason)}</td>

                        <td>

                            ${action("Update",
                                "editAccess", [a.id], "compact")}

                        </td>

                    </tr>

                `).join("")
            )}

        </section>

        <details class="completed-section">

            <summary>Detailed assessment outcomes</summary>

            ${table(

                ["Assessment", "Module", "Submitted",
                    "Marked", "Average grade"],

                assessments.map(a => `

                    <tr>

                        <td>${esc(a.title)}</td>

                        <td>${esc(a.module)}</td>

                        <td>${a.submitted}/${a.total}</td>

                        <td>${a.marked}/${a.submitted}</td>

                        <td>

                            ${a.average === null
                                ? "Not available"
                                : a.average + "%"}

                        </td>

                    </tr>

                `).join("")
            )}

        </details>

        <p class="prototype-note">
            Student engagement, enrolment counts, initial marks
            and access information are simulated demonstration records.
            Access records are manually maintained, not live account diagnostics.
        </p>
    `;
}

function editAccess(id = "") {

    const record = state.access.find(a => a.id === id);

    modal("Student access record", `

        ${input("Student", "student", "text",
            record?.student || "", "required")}

        ${select("Module", "module", moduleOptions,
            record?.module || "COM136")}

        ${select("Reported access status", "status",
            ["Available", "Unavailable"],
            record?.status || "Unavailable")}

        ${textarea("Reason or reported issue", "reason",
            record?.reason || "")}

    `, v => {

        if (!v.student.trim() || !v.reason.trim()) {
            throw Error("Enter the student and access information.");
        }

        if (record) {

            Object.assign(record, v);

        } else {

            state.access.push({
                ...v,
                id: uid()
            });
        }
    });
}


/* ==================================================
   CUSTOMISABLE SETTINGS
================================================== */

function checkbox(name, title, checked) {

    return `

        <label class="dashboard-option">

            <input type="checkbox"
                   name="${name}"
                   ${checked ? "checked" : ""}>

            ${esc(title)}

        </label>
    `;
}

function settings() {

    const k = state.settings;

    return panel("Preferences", `

        <form id="prefs">

            <section class="setting-section">

                <h3>Work availability</h3>

                <div class="form-grid">

                    ${input("Available from", "start", "time",
                        k.start, "required")}

                    ${input("Available until", "end", "time",
                        k.end, "required")}

                    ${input("Focused work hours per day",
                        "daily", "number", k.daily,
                        'required min="0.5" max="12" step="0.5"')}

                </div>

                <h3>Available days</h3>

                <div class="day-options">

                    ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                        .map((d, i) => `

                            <label class="day-option">

                                <input type="checkbox"
                                       name="days"
                                       value="${i}"
                                       ${k.days.includes(i) ? "checked" : ""}>

                                ${d}

                            </label>

                        `).join("")}

                </div>

            </section>

            <section class="setting-section">

                <h3>Planner and reminders</h3>

                <div class="form-grid">

                    ${input("Work session duration",
                        "session", "number", k.session,
                        'required min="10" max="120"')}

                    ${input("Break duration",
                        "break", "number", k.break,
                        'required min="0" max="60"')}

                    ${input("Reminder days before deadline",
                        "remind", "number", k.remind,
                        'required min="0" max="30"')}

                </div>

            </section>

            <section class="setting-section">

                <h3>Notification preferences</h3>

                <div class="dashboard-options">

                    ${checkbox("taskReminders",
                        "Task deadline reminders", k.taskReminders)}

                    ${checkbox("assessmentReminders",
                        "Assessment and marking reminders", k.assessmentReminders)}

                    ${checkbox("consultationReminders",
                        "Student consultation updates", k.consultationReminders)}

                    ${checkbox("announcementReminders",
                        "Announcement updates", k.announcementReminders)}

                    ${checkbox("meetingReminders",
                        "Upcoming meetings and lectures", k.meetingReminders)}

                </div>

            </section>

            <section class="setting-section">

                <h3>Customise overview dashboard</h3>

                <p class="muted">
                    Choose which sections appear on your dashboard.
                </p>

                <div class="dashboard-options">

                    ${checkbox("dashTasks",
                        "Priority responsibilities", k.dashboard.tasks)}

                    ${checkbox("dashSchedule",
                        "Upcoming commitments", k.dashboard.schedule)}

                    ${checkbox("dashWorkload",
                        "Weekly workload", k.dashboard.workload)}

                    ${checkbox("dashModules",
                        "Teaching modules", k.dashboard.modules)}

                    ${checkbox("dashResearch",
                        "Research workload", k.dashboard.research)}

                    ${checkbox("dashConsultations",
                        "Consultation requests", k.dashboard.consultations)}

                </div>

            </section>

            <section class="setting-section">

                <h3>Accessibility</h3>

                <div class="dashboard-options">

                    ${checkbox("large", "Larger text", k.large)}

                    ${checkbox("contrast", "High contrast", k.contrast)}

                </div>

            </section>

            <button type="submit" class="primary">

                Save preferences

            </button>

        </form>

        <p class="prototype-note">
            Changes are stored in this browser.
            Notifications are generated while the JiT workspace is open.
        </p>

    `);
}

function savePreferences(e) {

    e.preventDefault();

    const form = new FormData(e.target);

    const v = Object.fromEntries(form);

    const days = form.getAll("days").map(Number);

    if (v.end <= v.start) {

        notify("Choose a valid working availability window.");

        return;
    }

    if (!days.length) {

        notify("Select at least one available day.");

        return;
    }

    if (Number(v.daily) * 60 >
        minutes(v.end) - minutes(v.start)) {

        notify("Work hours exceed the available time window.");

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
        contrast: form.has("contrast"),

        taskReminders: form.has("taskReminders"),

        assessmentReminders: form.has("assessmentReminders"),

        consultationReminders: form.has("consultationReminders"),

        announcementReminders: form.has("announcementReminders"),

        meetingReminders: form.has("meetingReminders"),

        dashboard: {

            tasks: form.has("dashTasks"),

            schedule: form.has("dashSchedule"),

            workload: form.has("dashWorkload"),

            modules: form.has("dashModules"),

            research: form.has("dashResearch"),

            consultations: form.has("dashConsultations")
        }
    };

    change();

    notify("Preferences saved. Regenerate your work plan to apply availability changes.");
}


/* ==================================================
   NAVIGATION AND RENDERING
================================================== */

function renderNavigation() {

    const isCalendar = page === "Calendar";

    $("navCalendar").classList.toggle(
        "active", isCalendar
    );

    $("navJiT").classList.toggle(
        "active", !isCalendar
    );

    $("jitNavigation").hidden = isCalendar;

    $("jitNavigation").style.display =
        isCalendar ? "none" : "";

    $("workspaceLabel").textContent = isCalendar

        ? "Professor workspace"

        : "Just in Time · Professor";

    document.querySelectorAll(
        "#jitNavigation button"
    ).forEach(b => {

        const active = b.dataset.page === page;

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
        "large",
        state.settings.large
    );

    document.body.classList.toggle(
        "contrast",
        state.settings.contrast
    );

    document.body.classList.toggle(
        "focus-mode",
        focusMode && page === "Focus Studio"
    );

    renderNavigation();

    $("pageTitle").textContent = page;

    updateNotificationCount();

    const views = {

        "Overview": overview,

        "Task Manager": taskManager,

        "Assessments": assessments,

        "Smart Planner": planner,

        "Consultations": consultations,

        "Announcements": announcements,

        "Calendar": calendar,

        "Focus Studio": focusStudio,

        "Analytics": analytics,

        "Settings": settings
    };

    $("content").innerHTML = (views[page] || overview)();

    if ($("prefs")) {

        $("prefs").addEventListener(
            "submit", savePreferences
        );
    }

    updateClock();
}


/* ==================================================
   INITIALISE PROFESSOR WORKSPACE
================================================== */

save();

render();

let knownNotifications = new Set(
    notifications().map(n => n.id)
);

setInterval(() => {

    const current = notifications();

    const newItems = current.filter(
        n => !knownNotifications.has(n.id) &&
             !state.readNotifications.includes(n.id)
    );

    if (newItems.length) {

        notify(
            newItems.length + " new JiT notification(s)."
        );
    }

    knownNotifications = new Set(
        current.map(n => n.id)
    );

    updateNotificationCount();

}, 30000);
