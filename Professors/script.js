
// ======================================================
// JUST IN TIME — PROFESSOR WORKSPACE
// ======================================================

"use strict";

const STORAGE_KEY = "jit_professor_workspace_v1";

const defaultState = {
    modules: [],
    tasks: [],
    lectures: [],
    marking: [],
    appointments: [],
    assessments: [],
    sessions: [],
    history: [],

    settings: {
        startTime: "09:00",
        endTime: "17:00",
        workingDays: [0, 1, 2, 3, 4],
        sessionLength: 50,
        breakLength: 10,
        buffer: 15,
        weeklyGoal: 30,
        largeText: false,
        highContrast: false
    }
};

function loadState() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        return {
            ...structuredClone(defaultState),
            ...saved,
            settings: {
                ...defaultState.settings,
                ...(saved?.settings || {})
            }
        };
    } catch {
        return structuredClone(defaultState);
    }
}

let state = loadState();
let currentPage = "overview";
let formCallback = null;
let toastTimeout;

const $ = id => document.getElementById(id);

const pageNames = {
    overview: "Overview",
    planner: "Smart Planner",
    teaching: "Teaching Planner",
    marking: "Marking & Feedback",
    support: "Student Support",
    assessments: "Assessment Planner",
    focus: "Focus Studio",
    analytics: "Analytics",
    settings: "Settings"
};

function save() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
    );
}

function uid() {
    return crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now() + "-" + Math.random();
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

const e = escapeHTML;

function icons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

function dateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function today() {
    return dateKey();
}

function addDays(date, number) {
    const result = new Date(date);
    result.setDate(result.getDate() + number);
    return result;
}

function formatDate(value) {
    if (!value) return "No date";

    return new Date(
        value.length === 10
            ? value + "T12:00:00"
            : value
    ).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function hours(minutes) {
    return (minutes / 60).toFixed(1) + "h";
}

function timeMinutes(time) {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
}

function timeString(minutes) {
    return String(Math.floor(minutes / 60)).padStart(2, "0")
        + ":"
        + String(minutes % 60).padStart(2, "0");
}

function daysUntil(date) {
    if (!date) return 9999;

    return Math.round(
        (
            new Date(date + "T00:00:00") -
            new Date(today() + "T00:00:00")
        ) / 86400000
    );
}

function moduleName(id) {
    return state.modules.find(m => m.id === id)?.name
        || "General";
}

function notify(message) {
    $("toast").textContent = message;
    $("toast").classList.add("visible");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        $("toast").classList.remove("visible");
    }, 3500);
}

function refresh() {
    save();
    renderPage();
}

// ======================================================
// REUSABLE INTERFACE COMPONENTS
// ======================================================

function empty(message) {
    return `<div class="empty-state">${e(message)}</div>`;
}

function button(label, action, type = "secondary", icon = "") {
    return `
        <button class="button ${type}" data-action="${e(action)}">
            ${icon ? `<i data-lucide="${icon}"></i>` : ""}
            ${e(label)}
        </button>
    `;
}

function heading(title, actions = "") {
    return `
        <div class="section-heading">
            <h2>${e(title)}</h2>
            <div class="actions">${actions}</div>
        </div>
    `;
}

function stat(label, value, caption = "") {
    return `
        <div class="stat-card">
            <div class="stat-label">${e(label)}</div>
            <div class="stat-value">${e(value)}</div>
            <div class="stat-caption">${e(caption)}</div>
        </div>
    `;
}

function progress(value) {
    const percent = Math.min(100, Math.max(0, value));

    return `
        <div class="progress-track">
            <div class="progress-fill"
                 style="width:${percent}%">
            </div>
        </div>
    `;
}

function badge(label, color = "") {
    return `<span class="status ${color}">${e(label)}</span>`;
}

function field(label, name, type = "text", value = "", attributes = "") {
    return `
        <div class="field">
            <label for="field-${name}">${e(label)}</label>

            <input id="field-${name}"
                   name="${name}"
                   type="${type}"
                   value="${e(value)}"
                   ${attributes}>
        </div>
    `;
}

function selectField(label, name, options, value = "") {
    return `
        <div class="field">
            <label for="field-${name}">${e(label)}</label>

            <select id="field-${name}" name="${name}">
                ${options.map(option => `
                    <option value="${e(option.value)}"
                        ${String(value) === String(option.value)
                            ? "selected" : ""}>
                        ${e(option.label)}
                    </option>
                `).join("")}
            </select>
        </div>
    `;
}

function textArea(label, name, value = "", placeholder = "") {
    return `
        <div class="field">
            <label for="field-${name}">${e(label)}</label>

            <textarea id="field-${name}"
                      name="${name}"
                      placeholder="${e(placeholder)}">${e(value)}</textarea>
        </div>
    `;
}

function moduleField(value = "") {
    return selectField(
        "Module",
        "module",
        [
            { value: "", label: "General" },
            ...state.modules.map(module => ({
                value: module.id,
                label: module.name
            }))
        ],
        value
    );
}

function checklist(items = [], collection, id) {
    if (!items.length) return "";

    return `
        <div class="checklist">
            ${items.map((item, index) => `
                <label>
                    <input type="checkbox"
                           data-checklist="${collection}"
                           data-id="${e(id)}"
                           data-index="${index}"
                           ${item.done ? "checked" : ""}>
                    ${e(item.text)}
                </label>
            `).join("")}
        </div>
    `;
}

function parseChecklist(text, previous = []) {
    return String(text || "")
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => ({
            text: line,
            done: previous.find(item => item.text === line)?.done || false
        }));
}

function openForm(title, content, callback) {
    $("dialogTitle").textContent = title;
    $("formFields").innerHTML = content;

    formCallback = callback;

    $("formDialog").showModal();
    icons();
}

function closeForm() {
    $("formDialog").close();
    formCallback = null;
}

function getRecord(collection, id) {
    return state[collection].find(record => record.id === id);
}

function upsert(collection, record) {
    const index = state[collection].findIndex(
        item => item.id === record.id
    );

    if (index === -1) {
        state[collection].push(record);
    } else {
        state[collection][index] = record;
    }

    // Existing plans may become outdated after edits.
    state.sessions = state.sessions.filter(session => session.done);

    refresh();
}

function deleteRecord(collection, id) {
    if (!confirm("Delete this record?")) return;

    state[collection] = state[collection].filter(
        record => record.id !== id
    );

    state.sessions = state.sessions.filter(
        session => session.sourceId !== id
    );

    refresh();
    notify("Record deleted.");
}

// ======================================================
// MODULE MANAGEMENT
// ======================================================

function moduleForm(id = "") {
    const module = getRecord("modules", id) || {};

    openForm(
        id ? "Edit teaching module" : "Add teaching module",

        field("Module name", "name", "text",
            module.name || "", "required") +

        field("Module code", "code", "text",
            module.code || "") +

        field("Number of students", "students", "number",
            module.students || 0, 'min="0" required') +

        textArea("Module notes", "notes", module.notes || ""),

        data => {
            upsert("modules", {
                id: id || uid(),
                name: data.name.trim(),
                code: data.code.trim(),
                students: Number(data.students),
                notes: data.notes
            });

            notify("Module saved.");
        }
    );
}

function moduleCard(module) {
    return `
        <article class="record-card">

            <div class="muted small">${e(module.code)}</div>

            <div class="record-title">${e(module.name)}</div>

            <div class="record-meta">
                <span>${module.students} students</span>

                <span>
                    ${state.lectures.filter(
                        lecture => lecture.module === module.id
                    ).length} teaching activities
                </span>
            </div>

            <p class="notes">${e(module.notes)}</p>

            <div class="record-actions">
                ${button("Edit", `edit-module:${module.id}`)}
                ${button("Delete", `delete:modules:${module.id}`, "danger")}
            </div>

        </article>
    `;
}

// ======================================================
// GENERAL AND ADMINISTRATIVE TASKS
// ======================================================

function taskForm(id = "") {
    const task = getRecord("tasks", id) || {};

    openForm(
        id ? "Edit responsibility" : "Create responsibility",

        field("Task name", "title", "text",
            task.title || "", "required") +

        moduleField(task.module) +

        selectField("Category", "category", [
            { value: "Administrative", label: "Administrative" },
            { value: "Meeting", label: "Meeting" },
            { value: "Research", label: "Research" },
            { value: "Personal", label: "Personal" },
            { value: "Teaching", label: "Teaching" }
        ], task.category || "Administrative") +

        `<div class="field-row">
            ${field("Deadline", "due", "date",
                task.due || today(), "required")}

            ${field("Estimated minutes", "estimate", "number",
                task.estimate || 60, 'min="1" required')}
        </div>` +

        selectField("Priority", "priority", [
            { value: "Low", label: "Low" },
            { value: "Medium", label: "Medium" },
            { value: "High", label: "High" }
        ], task.priority || "Medium") +

        selectField("Dependency", "dependency", [
            { value: "", label: "None" },
            ...state.tasks
                .filter(item => item.id !== id)
                .map(item => ({
                    value: item.id,
                    label: item.title
                }))
        ], task.dependency || "") +

        selectField("Repeat", "repeat", [
            { value: "none", label: "Does not repeat" },
            { value: "daily", label: "Daily" },
            { value: "weekly", label: "Weekly" }
        ], task.repeat || "none") +

        textArea("Checklist — one item per line", "checklist",
            (task.checklist || []).map(item => item.text).join("\n")) +

        textArea("Notes", "notes", task.notes || ""),

        data => {
            upsert("tasks", {
                id: id || uid(),
                title: data.title.trim(),
                module: data.module,
                category: data.category,
                due: data.due,
                estimate: Number(data.estimate),
                actual: task.actual || 0,
                priority: data.priority,
                dependency: data.dependency,
                repeat: data.repeat,
                checklist: parseChecklist(
                    data.checklist,
                    task.checklist
                ),
                notes: data.notes,
                done: task.done || false
            });

            notify("Responsibility saved.");
        }
    );
}

function taskCard(task) {
    const overdue = !task.done && daysUntil(task.due) < 0;

    return `
        <article class="record-card
            ${task.done ? "completed" : overdue ? "risk" : ""}">

            <div class="record-top">
                <div>
                    <div class="small muted">
                        ${e(moduleName(task.module))} · ${e(task.category)}
                    </div>

                    <div class="record-title">${e(task.title)}</div>
                </div>

                ${task.done
                    ? badge("Completed", "green")
                    : overdue
                        ? badge("Overdue", "red")
                        : badge(task.priority + " priority")}
            </div>

            <div class="record-meta">
                <span>Due ${formatDate(task.due)}</span>
                <span>Estimated ${hours(task.estimate)}</span>
                <span>Actual ${hours(task.actual || 0)}</span>
            </div>

            ${task.dependency &&
                !getRecord("tasks", task.dependency)?.done
                ? `<div class="warning">Waiting for prerequisite task.</div>`
                : ""}

            ${checklist(task.checklist, "tasks", task.id)}

            <p class="notes">${e(task.notes)}</p>

            <div class="record-actions">
                ${button(task.done ? "Reopen" : "Complete",
                    `complete-task:${task.id}`, "primary")}

                ${button("Edit", `edit-task:${task.id}`)}

                ${button("Delete",
                    `delete:tasks:${task.id}`, "danger")}
            </div>

        </article>
    `;
}

function completeTask(id) {
    const task = getRecord("tasks", id);

    if (!task) return;

    task.done = !task.done;

    if (task.done && task.repeat !== "none") {
        const nextDate = addDays(
            new Date(task.due + "T12:00:00"),
            task.repeat === "daily" ? 1 : 7
        );

        state.tasks.push({
            ...structuredClone(task),
            id: uid(),
            due: dateKey(nextDate),
            done: false,
            actual: 0,
            checklist: task.checklist.map(item => ({
                ...item,
                done: false
            }))
        });
    }

    refresh();
}

// ======================================================
// TEACHING AND LECTURE PREPARATION
// ======================================================

function lectureForm(id = "") {
    const lecture = getRecord("lectures", id) || {};

    openForm(
        id ? "Edit teaching activity" : "Add teaching activity",

        field("Topic or lecture title", "title", "text",
            lecture.title || "", "required") +

        moduleField(lecture.module) +

        selectField("Teaching activity", "type", [
            { value: "Lecture", label: "Lecture" },
            { value: "Tutorial", label: "Tutorial" },
            { value: "Practical", label: "Practical" },
            { value: "Revision session", label: "Revision session" }
        ], lecture.type || "Lecture") +

        `<div class="field-row">
            ${field("Teaching date", "date", "date",
                lecture.date || today(), "required")}

            ${field("Starting time", "time", "time",
                lecture.time || "09:00", "required")}
        </div>` +

        `<div class="field-row">
            ${field("Teaching duration (minutes)", "duration", "number",
                lecture.duration || 60, 'min="1" required')}

            ${field("Preparation time (minutes)", "estimate", "number",
                lecture.estimate || 60, 'min="1" required')}
        </div>` +

        field("Preparation deadline", "due", "date",
            lecture.due || today(), "required") +

        textArea("Preparation checklist", "checklist",
            (lecture.checklist || []).map(item => item.text).join("\n"),
            "Enter each preparation step on a separate line") +

        textArea("Learning objectives", "objectives",
            lecture.objectives || "") +

        textArea("Teaching notes", "notes", lecture.notes || ""),

        data => {
            if (data.due > data.date) {
                alert("Preparation must be completed before teaching.");
                return false;
            }

            if (
                timeMinutes(data.time) + Number(data.duration) > 1440
            ) {
                alert("Teaching activity must finish before midnight.");
                return false;
            }

            upsert("lectures", {
                id: id || uid(),
                title: data.title.trim(),
                module: data.module,
                type: data.type,
                date: data.date,
                time: data.time,
                duration: Number(data.duration),
                estimate: Number(data.estimate),
                actual: lecture.actual || 0,
                due: data.due,
                checklist: parseChecklist(
                    data.checklist,
                    lecture.checklist
                ),
                objectives: data.objectives,
                notes: data.notes,
                ready: lecture.ready || false,
                taught: lecture.taught || false
            });

            notify("Teaching activity saved.");
        }
    );
}

function lectureCard(lecture) {
    const checks = lecture.checklist || [];

    const percent = lecture.ready
        ? 100
        : checks.length
            ? checks.filter(item => item.done).length / checks.length * 100
            : 0;

    return `
        <article class="record-card
            ${lecture.ready ? "completed" : ""}">

            <div class="record-top">
                <div>
                    <div class="small muted">
                        ${e(moduleName(lecture.module))}
                        · ${e(lecture.type)}
                    </div>

                    <div class="record-title">${e(lecture.title)}</div>
                </div>

                ${lecture.taught
                    ? badge("Delivered", "green")
                    : lecture.ready
                        ? badge("Ready", "green")
                        : badge("Preparation required", "orange")}
            </div>

            <div class="record-meta">
                <span>${formatDate(lecture.date)} · ${e(lecture.time)}</span>
                <span>Teaching: ${lecture.duration} min</span>
                <span>Preparation: ${hours(lecture.estimate)}</span>
                <span>Prepare by ${formatDate(lecture.due)}</span>
            </div>

            <div class="small muted">
                Preparation progress — ${Math.round(percent)}%
            </div>

            ${progress(percent)}

            ${checklist(checks, "lectures", lecture.id)}

            ${lecture.objectives
                ? `<p class="notes">
                    <strong>Learning objectives</strong><br>
                    ${e(lecture.objectives)}
                   </p>`
                : ""}

            <p class="notes">${e(lecture.notes)}</p>

            <div class="record-actions">

                ${button(lecture.ready ? "Reopen preparation" : "Mark ready",
                    `ready-lecture:${lecture.id}`, "primary")}

                ${button(lecture.taught ? "Undo delivered" : "Mark delivered",
                    `deliver-lecture:${lecture.id}`)}

                ${button("Edit", `edit-lecture:${lecture.id}`)}

                ${button("Delete",
                    `delete:lectures:${lecture.id}`, "danger")}

            </div>

        </article>
    `;
}

function renderTeaching() {
    const total = state.lectures.length;
    const delivered = state.lectures.filter(item => item.taught).length;
    const ready = state.lectures.filter(item => item.ready).length;

    return `
        <div class="page-padding">

            ${heading("Teaching activities",
                button("Add module", "add-module") +
                button("Add teaching activity", "add-lecture",
                    "primary", "plus"))}

            <div class="stat-grid">
                ${stat("Teaching activities", total)}
                ${stat("Ready for teaching", ready)}
                ${stat("Delivered activities", delivered)}
                ${stat("Teaching progress",
                    total ? Math.round(delivered / total * 100) + "%" : "0%")}
            </div>

            <section class="section">
                ${heading("Teaching modules")}

                ${state.modules.length
                    ? state.modules.map(moduleCard).join("")
                    : empty("No teaching modules added.")}
            </section>

            <section class="section">
                ${heading("Lecture, tutorial and practical preparation")}

                ${state.lectures.length
                    ? state.lectures.map(lectureCard).join("")
                    : empty("No teaching activities available.")}
            </section>

        </div>
    `;
}

// ======================================================
// MARKING AND FEEDBACK
// ======================================================

function markingRemaining(item) {
    return Math.max(0, item.submissions - item.marked);
}

function markingMinutes(item) {
    return markingRemaining(item) * item.minutesPerSubmission;
}

function markingForm(id = "") {
    const item = getRecord("marking", id) || {};

    openForm(
        id ? "Edit marking workload" : "Create marking workload",

        field("Assessment name", "title", "text",
            item.title || "", "required") +

        moduleField(item.module) +

        `<div class="field-row">
            ${field("Submissions received", "submissions", "number",
                item.submissions || 0, 'min="0" required')}

            ${field("Submissions marked", "marked", "number",
                item.marked || 0, 'min="0" required')}
        </div>` +

        field("Minutes per submission", "minutesPerSubmission", "number",
            item.minutesPerSubmission || 20, 'min="1" required') +

        field("Feedback deadline", "due", "date",
            item.due || today(), "required") +

        textArea("Marking and moderation notes", "notes", item.notes || ""),

        data => {
            if (Number(data.marked) > Number(data.submissions)) {
                alert("Marked submissions cannot exceed received submissions.");
                return false;
            }

            upsert("marking", {
                id: id || uid(),
                title: data.title.trim(),
                module: data.module,
                submissions: Number(data.submissions),
                marked: Number(data.marked),
                minutesPerSubmission: Number(data.minutesPerSubmission),
                due: data.due,
                actual: item.actual || 0,
                released: item.released || false,
                notes: data.notes
            });

            notify("Marking workload saved.");
        }
    );
}

function markingCard(item) {
    const remaining = markingRemaining(item);

    const percent = item.submissions
        ? Math.round(item.marked / item.submissions * 100)
        : 0;

    const daily = Math.max(1, daysUntil(item.due) + 1);

    return `
        <article class="record-card
            ${remaining === 0 ? "completed" : ""}">

            <div class="record-top">
                <div>
                    <div class="small muted">
                        ${e(moduleName(item.module))}
                    </div>

                    <div class="record-title">${e(item.title)}</div>
                </div>

                ${item.released
                    ? badge("Feedback released", "green")
                    : remaining === 0
                        ? badge("Marking complete", "green")
                        : badge("Marking pending", "orange")}
            </div>

            <div class="record-meta">
                <span>${item.marked} / ${item.submissions} marked</span>
                <span>${remaining} remaining</span>
                <span>Feedback due ${formatDate(item.due)}</span>
            </div>

            ${progress(percent)}

            <p class="small muted">${percent}% marked</p>

            <div class="two-columns">
                <div>
                    <strong>${hours(markingMinutes(item))}</strong>
                    <p class="small muted">Remaining workload</p>
                </div>

                <div>
                    <strong>${Math.ceil(remaining / daily)}</strong>
                    <p class="small muted">Submissions per calendar day</p>
                </div>
            </div>

            <p class="notes">${e(item.notes)}</p>

            <div class="record-actions">

                ${button("Record marking", `record-marking:${item.id}`,
                    "primary")}

                ${button("Release feedback", `release-feedback:${item.id}`)}

                ${button("Edit", `edit-marking:${item.id}`)}

                ${button("Delete",
                    `delete:marking:${item.id}`, "danger")}

            </div>

        </article>
    `;
}

function recordMarking(id) {
    const item = getRecord("marking", id);

    if (!item || markingRemaining(item) === 0) {
        notify("No submissions remaining.");
        return;
    }

    openForm(
        "Record completed marking",

        field("Submissions marked", "count", "number",
            1, `min="1" max="${markingRemaining(item)}" required`) +

        field("Actual time spent (minutes)", "minutes", "number",
            item.minutesPerSubmission, 'min="1" required'),

        data => {
            item.marked += Number(data.count);

            logTime(
                "Marking",
                item.module,
                item.title,
                Number(data.minutes),
                "marking",
                item.id
            );

            state.sessions = state.sessions.filter(
                session => session.done
            );

            refresh();
            notify("Marking progress updated.");
        }
    );
}

function renderMarking() {
    const total = state.marking.reduce(
        (sum, item) => sum + item.submissions, 0
    );

    const marked = state.marking.reduce(
        (sum, item) => sum + item.marked, 0
    );

    const minutes = state.marking.reduce(
        (sum, item) => sum + markingMinutes(item), 0
    );

    return `
        <div class="page-padding">

            ${heading("Marking workloads",
                button("Create marking workload", "add-marking",
                    "primary", "plus"))}

            <div class="stat-grid">
                ${stat("Submissions received", total)}
                ${stat("Submissions marked", marked)}
                ${stat("Awaiting marking", total - marked)}
                ${stat("Remaining marking time", hours(minutes))}
            </div>

            <div class="section">
                ${heading("Assessment marking")}

                ${state.marking.length
                    ? state.marking.map(markingCard).join("")
                    : empty("No marking workloads available.")}
            </div>

            <div class="panel">
                <h2>Intelligent marking scheduler</h2>

                <p class="muted">
                    Distribute remaining marking responsibilities
                    across your available working hours.
                </p>

                ${button("Generate marking and workload plan",
                    "generate-plan", "primary")}
            </div>

        </div>
    `;
}

// ======================================================
// STUDENT SUPPORT
// ======================================================

function appointmentForm(id = "") {
    const item = getRecord("appointments", id) || {};

    openForm(
        id ? "Edit appointment" : "Schedule appointment",

        field("Appointment title", "title", "text",
            item.title || "", "required") +

        field("Student reference", "student", "text",
            item.student || "") +

        moduleField(item.module) +

        selectField("Appointment type", "type", [
            { value: "Academic support", label: "Academic support" },
            { value: "Office hours", label: "Office hours" },
            { value: "Assignment support", label: "Assignment support" },
            { value: "Progress review", label: "Progress review" }
        ], item.type || "Academic support") +

        `<div class="field-row">
            ${field("Date", "date", "date",
                item.date || today(), "required")}

            ${field("Time", "time", "time",
                item.time || "10:00", "required")}
        </div>` +

        field("Duration (minutes)", "duration", "number",
            item.duration || 30, 'min="1" required') +

        field("Follow-up date", "followUp", "date",
            item.followUp || "") +

        textArea("Appointment notes", "notes", item.notes || ""),

        data => {
            if (
                timeMinutes(data.time) + Number(data.duration) > 1440
            ) {
                alert("Appointment must finish before midnight.");
                return false;
            }

            upsert("appointments", {
                id: id || uid(),
                title: data.title.trim(),
                student: data.student,
                module: data.module,
                type: data.type,
                date: data.date,
                time: data.time,
                duration: Number(data.duration),
                followUp: data.followUp,
                notes: data.notes,
                done: item.done || false,
                followedUp: item.followedUp || false
            });

            notify("Appointment saved.");
        }
    );
}

function appointmentCard(item) {
    return `
        <article class="record-card
            ${item.done ? "completed" : ""}">

            <div class="record-top">
                <div>
                    <div class="small muted">
                        ${e(moduleName(item.module))} · ${e(item.type)}
                    </div>

                    <div class="record-title">${e(item.title)}</div>
                </div>

                ${item.done
                    ? badge("Completed", "green")
                    : badge("Scheduled")}
            </div>

            <div class="record-meta">
                <span>${formatDate(item.date)} · ${e(item.time)}</span>
                <span>${item.duration} minutes</span>
                ${item.student
                    ? `<span>${e(item.student)}</span>` : ""}
            </div>

            ${item.followUp
                ? `<p class="small">
                    Follow-up: ${formatDate(item.followUp)}
                    ${item.followedUp ? " — Completed" : ""}
                   </p>`
                : ""}

            <p class="notes">${e(item.notes)}</p>

            <div class="record-actions">

                ${button(item.done ? "Reopen" : "Complete appointment",
                    `complete-appointment:${item.id}`, "primary")}

                ${item.followUp
                    ? button("Complete follow-up",
                        `complete-followup:${item.id}`) : ""}

                ${button("Edit", `edit-appointment:${item.id}`)}

                ${button("Delete",
                    `delete:appointments:${item.id}`, "danger")}

            </div>

        </article>
    `;
}

function renderSupport() {
    return `
        <div class="page-padding">

            ${heading("Student appointments",
                button("Schedule appointment", "add-appointment",
                    "primary", "plus"))}

            <div class="stat-grid">
                ${stat("Scheduled appointments",
                    state.appointments.filter(item => !item.done).length)}

                ${stat("Completed appointments",
                    state.appointments.filter(item => item.done).length)}

                ${stat("Pending follow-ups",
                    state.appointments.filter(item =>
                        item.followUp && !item.followedUp
                    ).length)}

                ${stat("Upcoming support time",
                    hours(state.appointments
                        .filter(item => !item.done && item.date >= today())
                        .reduce((sum, item) => sum + item.duration, 0)))}
            </div>

            ${state.appointments.length
                ? state.appointments.map(appointmentCard).join("")
                : empty("No student appointments scheduled.")}

        </div>
    `;
}

// ======================================================
// ASSESSMENT PLANNING
// ======================================================

function assessmentForm(id = "") {
    const item = getRecord("assessments", id) || {};

    openForm(
        id ? "Edit assessment" : "Plan assessment",

        field("Assessment title", "title", "text",
            item.title || "", "required") +

        moduleField(item.module) +

        selectField("Assessment type", "type", [
            { value: "Coursework", label: "Coursework" },
            { value: "Test", label: "Test" },
            { value: "Examination", label: "Examination" },
            { value: "Group project", label: "Group project" },
            { value: "Practical", label: "Practical" }
        ], item.type || "Coursework") +

        `<div class="field-row">
            ${field("Assessment weighting (%)", "weight", "number",
                item.weight || 0, 'min="0" max="100" required')}

            ${field("Estimated student hours", "studentHours", "number",
                item.studentHours || 1, 'min="0.5" step="0.5" required')}
        </div>` +

        field("Publication date", "publish", "date",
            item.publish || today(), "required") +

        field("Submission deadline", "due", "date",
            item.due || today(), "required") +

        field("Feedback deadline", "feedback", "date",
            item.feedback || today(), "required") +

        field("Preparation time (minutes)", "estimate", "number",
            item.estimate || 60, 'min="1" required') +

        textArea("Preparation and moderation checklist", "checklist",
            (item.checklist || []).map(check => check.text).join("\n")) +

        textArea("Assessment notes", "notes", item.notes || ""),

        data => {
            if (
                data.publish > data.due ||
                data.due > data.feedback
            ) {
                alert(
                    "Publication, submission and feedback dates " +
                    "must be in chronological order."
                );

                return false;
            }

            upsert("assessments", {
                id: id || uid(),
                title: data.title.trim(),
                module: data.module,
                type: data.type,
                weight: Number(data.weight),
                studentHours: Number(data.studentHours),
                publish: data.publish,
                due: data.due,
                feedback: data.feedback,
                estimate: Number(data.estimate),
                actual: item.actual || 0,
                checklist: parseChecklist(
                    data.checklist,
                    item.checklist
                ),
                notes: data.notes,
                ready: item.ready || false
            });

            notify("Assessment plan saved.");
        }
    );
}

function assessmentCard(item) {
    const clashes = state.assessments.filter(other =>
        other.id !== item.id &&
        other.module !== item.module &&
        Math.abs(
            new Date(other.due) - new Date(item.due)
        ) <= 3 * 86400000
    );

    return `
        <article class="record-card
            ${item.ready ? "completed" : ""}">

            <div class="record-top">
                <div>
                    <div class="small muted">
                        ${e(moduleName(item.module))} · ${e(item.type)}
                    </div>

                    <div class="record-title">${e(item.title)}</div>
                </div>

                ${item.ready
                    ? badge("Prepared", "green")
                    : badge("Preparation pending", "orange")}
            </div>

            <div class="record-meta">
                <span>Weighting: ${item.weight}%</span>
                <span>Student workload: ${item.studentHours}h</span>
                <span>Preparation: ${hours(item.estimate)}</span>
            </div>

            <div class="record-meta">
                <span>Publish: ${formatDate(item.publish)}</span>
                <span>Due: ${formatDate(item.due)}</span>
                <span>Feedback: ${formatDate(item.feedback)}</span>
            </div>

            ${clashes.length
                ? `<div class="warning">
                    Potential deadline overlap with
                    ${clashes.map(other => e(other.title)).join(", ")}.
                    Check whether the same students take these modules.
                   </div>`
                : ""}

            ${checklist(item.checklist, "assessments", item.id)}

            <p class="notes">${e(item.notes)}</p>

            <div class="record-actions">

                ${button(item.ready ? "Reopen preparation" : "Mark prepared",
                    `ready-assessment:${item.id}`, "primary")}

                ${button("Create marking workload",
                    `assessment-marking:${item.id}`)}

                ${button("Edit", `edit-assessment:${item.id}`)}

                ${button("Delete",
                    `delete:assessments:${item.id}`, "danger")}

            </div>

        </article>
    `;
}

function assessmentMarking(id) {
    const assessment = getRecord("assessments", id);

    if (!assessment) return;

    openForm(
        "Create marking workload",

        `<p class="muted">${e(assessment.title)}</p>` +

        field("Submissions received", "submissions", "number",
            0, 'min="0" required') +

        field("Minutes per submission", "minutes", "number",
            20, 'min="1" required'),

        data => {
            upsert("marking", {
                id: uid(),
                assessmentId: assessment.id,
                title: assessment.title,
                module: assessment.module,
                submissions: Number(data.submissions),
                marked: 0,
                minutesPerSubmission: Number(data.minutes),
                due: assessment.feedback,
                actual: 0,
                released: false,
                notes: ""
            });

            notify("Marking workload created.");
        }
    );
}

function renderAssessments() {
    return `
        <div class="page-padding">

            ${heading("Assessment planning",
                button("Plan assessment", "add-assessment",
                    "primary", "plus"))}

            <div class="stat-grid">
                ${stat("Planned assessments", state.assessments.length)}

                ${stat("Preparation pending",
                    state.assessments.filter(item => !item.ready).length)}

                ${stat("Estimated student workload",
                    state.assessments.reduce(
                        (sum, item) => sum + item.studentHours, 0
                    ).toFixed(1) + "h",
                    "Combined across entered assessments")}

                ${stat("Preparation workload",
                    hours(state.assessments
                        .filter(item => !item.ready)
                        .reduce((sum, item) => sum + item.estimate, 0)))}
            </div>

            ${state.assessments.length
                ? state.assessments.map(assessmentCard).join("")
                : empty("No assessments planned.")}

        </div>
    `;
}

// ======================================================
// SMART WORKLOAD ENGINE
// ======================================================

function getWorkload() {
    return [
        ...state.tasks
            .filter(item => !item.done)
            .map(item => ({
                id: item.id,
                source: "tasks",
                title: item.title,
                module: item.module,
                category: item.category,
                due: item.due,
                minutes: Math.max(
                    0, item.estimate - (item.actual || 0)
                ),
                priority: item.priority,
                dependency: item.dependency
            })),

        ...state.lectures
            .filter(item => !item.ready)
            .map(item => ({
                id: item.id,
                source: "lectures",
                title: "Prepare: " + item.title,
                module: item.module,
                category: "Lecture preparation",
                due: item.due,
                minutes: Math.max(
                    0, item.estimate - (item.actual || 0)
                ),
                priority: "High"
            })),

        ...state.marking
            .filter(item => markingRemaining(item) > 0)
            .map(item => ({
                id: item.id,
                source: "marking",
                title: "Mark: " + item.title,
                module: item.module,
                category: "Marking",
                due: item.due,
                minutes: markingMinutes(item),
                priority: "High"
            })),

        ...state.assessments
            .filter(item => !item.ready)
            .map(item => ({
                id: item.id,
                source: "assessments",
                title: "Prepare assessment: " + item.title,
                module: item.module,
                category: "Assessment preparation",
                due: item.publish,
                minutes: Math.max(
                    0, item.estimate - (item.actual || 0)
                ),
                priority: "High"
            }))
    ].filter(item => item.minutes > 0);
}

function priorityScore(item) {
    const priority = {
        Low: 1,
        Medium: 2,
        High: 3
    }[item.priority] || 2;

    return daysUntil(item.due) * 100 - priority * 10;
}

function workingDay(date) {
    return state.settings.workingDays.includes(date.getDay());
}

function fixedEvents(date) {
    return [
        ...state.lectures
            .filter(item => item.date === date && !item.taught)
            .map(item => ({
                title: item.title,
                start: timeMinutes(item.time),
                end: timeMinutes(item.time) + item.duration
            })),

        ...state.appointments
            .filter(item => item.date === date && !item.done)
            .map(item => ({
                title: item.title,
                start: timeMinutes(item.time),
                end: timeMinutes(item.time) + item.duration
            }))
    ].sort((a, b) => a.start - b.start);
}

function availableSlots(date) {
    const settings = state.settings;

    if (!workingDay(new Date(date + "T12:00:00"))) {
        return [];
    }

    let start = timeMinutes(settings.startTime);
    const end = timeMinutes(settings.endTime);

    // Do not schedule new work in the past.
    if (date === today()) {
        const now = new Date();

        start = Math.max(
            start,
            now.getHours() * 60 + now.getMinutes()
        );
    }

    if (start >= end) return [];

    const reserved = [
        ...fixedEvents(date),

        ...state.sessions
            .filter(session => session.date === date && session.done)
            .map(session => ({
                start: session.start,
                end: session.start + session.duration
            }))
    ].sort((a, b) => a.start - b.start);

    const slots = [];
    let cursor = start;

    reserved.forEach(event => {
        if (event.end <= cursor || event.start >= end) return;

        if (event.start > cursor) {
            slots.push({
                start: cursor,
                end: Math.min(event.start, end)
            });
        }

        cursor = Math.max(cursor, event.end);
    });

    if (cursor < end) {
        slots.push({ start: cursor, end });
    }

    // Reserve time for unexpected delays.
    let buffer = Math.ceil(
        slots.reduce((sum, slot) => sum + slot.end - slot.start, 0)
        * settings.buffer / 100
    );

    for (let index = slots.length - 1; index >= 0; index--) {
        const slot = slots[index];

        const deduction = Math.min(
            buffer,
            slot.end - slot.start
        );

        slot.end -= deduction;
        buffer -= deduction;
    }

    return slots.filter(slot => slot.end > slot.start);
}

function generateSchedule() {
    const workload = getWorkload()
        .sort((a, b) => priorityScore(a) - priorityScore(b));

    const remaining = workload.map(item => ({ ...item }));

    const generated = [];
    const settings = state.settings;

    // Generate a plan covering the next 30 calendar days.
    for (let offset = 0; offset < 30; offset++) {
        const date = dateKey(addDays(new Date(), offset));

        const slots = availableSlots(date);

        for (const slot of slots) {
            let cursor = slot.start;

            while (cursor < slot.end) {
                const item = remaining.find(work => {
                    if (work.minutes <= 0) return false;

                    // Dependencies require actual completion.
                    if (work.dependency) {
                        const dependency = getRecord(
                            "tasks",
                            work.dependency
                        );

                        if (!dependency?.done) return false;
                    }

                    return true;
                });

                if (!item) break;

                const duration = Math.min(
                    item.minutes,
                    settings.sessionLength,
                    slot.end - cursor
                );

                if (duration <= 0) break;

                generated.push({
                    id: uid(),
                    sourceId: item.id,
                    source: item.source,
                    title: item.title,
                    module: item.module,
                    category: item.category,
                    date,
                    start: cursor,
                    duration,
                    due: item.due,
                    done: false
                });

                item.minutes -= duration;

                cursor += duration + settings.breakLength;
            }
        }
    }

    return {
        sessions: generated,
        unscheduled: remaining.filter(item => item.minutes > 0)
    };
}

function generatePlan() {
    const result = generateSchedule();

    state.sessions = [
        ...state.sessions.filter(session => session.done),
        ...result.sessions
    ];

    save();

    navigate("planner");

    notify(
        result.unscheduled.length
            ? "Plan generated. Some work could not be scheduled."
            : "Workload plan generated."
    );
}

function getWarnings() {
    const warnings = [];

    const workload = getWorkload();
    const preview = generateSchedule();

    workload.forEach(item => {
        if (daysUntil(item.due) < 0) {
            warnings.push({
                title: "Overdue responsibility",
                text: item.title + " is past its deadline.",
                critical: true
            });
        }

        if (item.dependency &&
            !getRecord("tasks", item.dependency)?.done) {

            warnings.push({
                title: "Task dependency",
                text: item.title + " is waiting for another task.",
                critical: false
            });
        }

        const scheduled = preview.sessions
            .filter(session =>
                session.sourceId === item.id &&
                session.date <= item.due
            )
            .reduce((sum, session) => sum + session.duration, 0);

        if (scheduled < item.minutes && daysUntil(item.due) >= 0) {
            warnings.push({
                title: "Deadline risk",
                text: item.title + " has " +
                    hours(item.minutes - scheduled) +
                    " that cannot currently fit before its deadline.",
                critical: true
            });
        }
    });

    const dates = new Set([
        ...state.lectures.map(item => item.date),
        ...state.appointments.map(item => item.date)
    ]);

    dates.forEach(date => {
        if (date < today()) return;

        const events = fixedEvents(date);

        for (let i = 0; i < events.length; i++) {
            for (let j = i + 1; j < events.length; j++) {
                if (
                    events[i].start < events[j].end &&
                    events[j].start < events[i].end
                ) {
                    warnings.push({
                        title: "Schedule conflict",
                        text: events[i].title + " overlaps with " +
                            events[j].title + " on " + formatDate(date),
                        critical: true
                    });
                }
            }
        }
    });

    state.appointments.forEach(item => {
        if (
            item.followUp &&
            !item.followedUp &&
            item.followUp <= today()
        ) {
            warnings.push({
                title: "Student follow-up",
                text: "Follow-up required: " + item.title,
                critical: false
            });
        }
    });

    state.sessions.forEach(session => {
        const now = new Date();

        const end = new Date(
            session.date + "T" +
            timeString(session.start) + ":00"
        );

        end.setMinutes(end.getMinutes() + session.duration);

        if (!session.done && end < now) {
            warnings.push({
                title: "Missed work session",
                text: session.title + " needs rescheduling.",
                critical: false
            });
        }
    });

    state.modules.forEach(module => {
        const weighting = state.assessments
            .filter(item => item.module === module.id)
            .reduce((sum, item) => sum + item.weight, 0);

        if (weighting > 100) {
            warnings.push({
                title: "Assessment weighting",
                text: module.name +
                    " has a combined assessment weighting above 100%.",
                critical: false
            });
        }
    });

    return warnings;
}

function warningCard(item) {
    return `
        <div class="warning ${item.critical ? "critical" : ""}">
            <strong>${e(item.title)}</strong>
            <div>${e(item.text)}</div>
        </div>
    `;
}

function completeSession(id) {
    const session = getRecord("sessions", id);

    if (!session || session.done) return;

    openForm(
        "Complete work session",

        `<p>${e(session.title)}</p>` +

        field("Actual minutes worked", "minutes", "number",
            session.duration, 'min="1" required'),

        data => {
            session.done = true;

            logTime(
                session.category,
                session.module,
                session.title,
                Number(data.minutes),
                session.source,
                session.sourceId
            );

            // Rebuild unfinished work to reflect actual progress.
            state.sessions = state.sessions.filter(
                item => item.done
            );

            const result = generateSchedule();

            state.sessions.push(...result.sessions);

            refresh();
            notify("Work session recorded.");
        }
    );
}

function renderPlanner() {
    const workload = getWorkload();

    const minutes = workload.reduce(
        (sum, item) => sum + item.minutes, 0
    );

    const warnings = getWarnings();

    const sessions = state.sessions
        .filter(session => session.date >= today())
        .sort((a, b) =>
            a.date.localeCompare(b.date) || a.start - b.start
        );

    const dates = [...new Set(sessions.map(session => session.date))];

    return `
        <div class="page-padding">

            ${heading("Personalised work schedule",
                button("Create responsibility", "add-task") +
                button("Generate work plan", "generate-plan",
                    "primary", "calendar-clock"))}

            <div class="stat-grid">

                ${stat("Outstanding responsibilities", workload.length)}

                ${stat("Estimated remaining workload", hours(minutes))}

                ${stat("Planned sessions",
                    sessions.filter(session => !session.done).length)}

                ${stat("Deadline and workload warnings", warnings.length)}

            </div>

            ${warnings.map(warningCard).join("")}

            <section class="section">

                ${heading("Work sessions",
                    button("Reschedule unfinished work", "generate-plan"))}

                ${dates.length
                    ? dates.map(date => {
                        const daily = sessions.filter(
                            session => session.date === date
                        );

                        return `
                            <div class="planner-day">

                                <div class="day-header">
                                    <strong>${formatDate(date)}</strong>

                                    <span>
                                        ${hours(daily.reduce(
                                            (sum, session) =>
                                                sum + session.duration, 0
                                        ))}
                                    </span>
                                </div>

                                ${daily.map(session => `
                                    <div class="session-row">

                                        <div class="session-time">
                                            ${timeString(session.start)}
                                            –
                                            ${timeString(
                                                session.start + session.duration
                                            )}
                                        </div>

                                        <div class="session-info">
                                            <strong>${e(session.title)}</strong>

                                            <p>
                                                ${e(moduleName(session.module))}
                                                · ${session.duration} min
                                                ${session.date > session.due
                                                    ? " · After deadline" : ""}
                                            </p>
                                        </div>

                                        ${session.done
                                            ? badge("Completed", "green")
                                            : button("Complete",
                                                `complete-session:${session.id}`)}

                                    </div>
                                `).join("")}

                            </div>
                        `;
                    }).join("")
                    : empty("Generate a work plan to schedule responsibilities.")}

            </section>

            <section class="section">

                ${heading("Administrative and personal responsibilities")}

                <div class="filters">

                    <div class="search-box">
                        <i data-lucide="search"></i>
                        <input id="taskSearch"
                               placeholder="Search responsibilities">
                    </div>

                    <select id="taskFilter">
                        <option value="all">All statuses</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>

                </div>

                <div id="taskList">
                    ${state.tasks.length
                        ? state.tasks.map(taskCard).join("")
                        : empty("No administrative or personal tasks.")}
                </div>

            </section>

        </div>
    `;
}

function filterTasks() {
    const search = $("taskSearch")?.value.toLowerCase() || "";
    const status = $("taskFilter")?.value || "all";

    const tasks = state.tasks.filter(task => {
        const matchesSearch = (
            task.title + " " + moduleName(task.module)
        ).toLowerCase().includes(search);

        const matchesStatus =
            status === "all" ||
            (status === "pending" && !task.done) ||
            (status === "completed" && task.done);

        return matchesSearch && matchesStatus;
    });

    $("taskList").innerHTML = tasks.length
        ? tasks.map(taskCard).join("")
        : empty("No matching responsibilities.");

    icons();
}

// ======================================================
// OVERVIEW DASHBOARD
// ======================================================

function renderOverview() {
    const weekEnd = dateKey(addDays(new Date(), 6));

    const lectures = state.lectures.filter(item =>
        !item.taught &&
        item.date >= today() &&
        item.date <= weekEnd
    );

    const pending = state.marking.reduce(
        (sum, item) => sum + markingRemaining(item), 0
    );

    const preparation = getWorkload()
        .filter(item =>
            item.category === "Lecture preparation" ||
            item.category === "Assessment preparation"
        )
        .reduce((sum, item) => sum + item.minutes, 0);

    const weeklyWorkload = state.sessions
        .filter(session =>
            !session.done &&
            session.date >= today() &&
            session.date <= weekEnd
        )
        .reduce((sum, session) => sum + session.duration, 0);

    const weeklyFixed = [
        ...state.lectures.filter(item => !item.taught),
        ...state.appointments.filter(item => !item.done)
    ].filter(item =>
        item.date >= today() && item.date <= weekEnd
    ).reduce((sum, item) => sum + item.duration, 0);

    const warnings = getWarnings();

    const todaySessions = state.sessions.filter(
        item => item.date === today() && !item.done
    );

    const appointments = state.appointments.filter(
        item => !item.done && item.date >= today()
    );

    return `
        <div class="overview-layout">

            <div class="overview-main">

                ${heading("Teaching workspace",
                    button("Create task", "add-task", "primary", "plus"))}

                <div class="stat-grid">

                    ${stat("Upcoming teaching activities",
                        lectures.length, "Next seven days")}

                    ${stat("Pending submissions",
                        pending, "Awaiting marking")}

                    ${stat("Preparation workload",
                        hours(preparation), "Estimated remaining time")}

                    ${stat("Weekly scheduled workload",
                        hours(weeklyWorkload + weeklyFixed),
                        "Planned work and fixed activities")}

                </div>

                <section class="section">

                    ${heading("Your teaching modules",
                        button("Add module", "add-module"))}

                    ${state.modules.length
                        ? state.modules.map(moduleCard).join("")
                        : empty("No teaching modules added.")}

                </section>

                <section class="section">

                    ${heading("Marking and feedback",
                        button("View marking", "page:marking"))}

                    ${state.marking.length
                        ? state.marking
                            .filter(item => !item.released)
                            .slice(0, 3)
                            .map(markingCard).join("")
                            || empty("No pending marking tasks.")
                        : empty("No pending marking tasks.")}

                </section>

                <section class="section">

                    ${heading("Upcoming teaching",
                        button("View teaching", "page:teaching"))}

                    ${lectures.length
                        ? lectures.map(lectureCard).join("")
                        : empty("No upcoming teaching activities.")}

                </section>

            </div>

            <aside class="overview-sidebar">

                <h2>Workload overview</h2>

                <section>

                    <h3>Today's responsibilities</h3>

                    ${todaySessions.length
                        ? todaySessions.map(session => `
                            <div class="record-card">
                                <strong>${e(session.title)}</strong>
                                <p class="small muted">
                                    ${timeString(session.start)}
                                    · ${session.duration} min
                                </p>
                            </div>
                        `).join("")
                        : empty("No work sessions scheduled today.")}

                    ${fixedEvents(today()).map(event => `
                        <div class="record-card">
                            <strong>${e(event.title)}</strong>
                            <p class="small muted">
                                ${timeString(event.start)}
                            </p>
                        </div>
                    `).join("")}

                </section>

                <section>

                    <h3>Lecture preparation</h3>

                    ${state.lectures.filter(item => !item.ready).length
                        ? state.lectures
                            .filter(item => !item.ready)
                            .slice(0, 3)
                            .map(item => `
                                <div class="record-card">
                                    <strong>${e(item.title)}</strong>
                                    <p class="small muted">
                                        Prepare by ${formatDate(item.due)}
                                    </p>
                                </div>
                            `).join("")
                        : empty("No upcoming preparation tasks.")}

                </section>

                <section>

                    <h3>Deadline risks</h3>

                    ${warnings.length
                        ? warnings.slice(0, 4).map(warningCard).join("")
                        : empty("No critical deadlines or workload conflicts.")}

                </section>

                <section>

                    <h3>Student appointments</h3>

                    ${appointments.length
                        ? appointments.slice(0, 3).map(item => `
                            <div class="record-card">
                                <strong>${e(item.title)}</strong>
                                <p class="small muted">
                                    ${formatDate(item.date)}
                                    · ${e(item.time)}
                                </p>
                            </div>
                        `).join("")
                        : empty("No appointments scheduled.")}

                </section>

            </aside>

        </div>
    `;
}

// ======================================================
// FOCUS STUDIO AND TIME TRACKING
// ======================================================

let timer = {
    duration: 25 * 60,
    remaining: 25 * 60,
    running: false,
    endTime: null,
    interval: null,
    category: "Lecture preparation",
    module: "",
    source: "",
    sourceId: "",
    title: "Focus session"
};

function logTime(category, module, title, minutes, source, sourceId) {
    state.history.push({
        id: uid(),
        category,
        module,
        title,
        minutes,
        date: today(),
        timestamp: Date.now()
    });

    if (source && sourceId) {
        const item = getRecord(source, sourceId);

        if (item) {
            item.actual = (item.actual || 0) + minutes;
        }
    }

    save();
}

function timerDisplay() {
    const minutes = Math.floor(timer.remaining / 60);
    const seconds = timer.remaining % 60;

    return String(minutes).padStart(2, "0")
        + ":"
        + String(seconds).padStart(2, "0");
}

function updateTimer() {
    if ($("timerDisplay")) {
        $("timerDisplay").textContent = timerDisplay();
    }

    if ($("startTimer")) {
        $("startTimer").textContent =
            timer.running ? "Pause" : "Start";
    }
}

function setTimer(minutes) {
    if (timer.running) {
        notify("Pause or finish the current session first.");
        return;
    }

    timer.duration = minutes * 60;
    timer.remaining = timer.duration;
    updateTimer();
}

function startTimer() {
    if (timer.running) {
        timer.running = false;

        clearInterval(timer.interval);
        updateTimer();

        return;
    }

    if (timer.remaining <= 0) {
        timer.remaining = timer.duration;
    }

    timer.category = $("focusCategory")?.value || timer.category;
    timer.module = $("focusModule")?.value || "";

    const selected = $("focusTask")?.value || "";

    if (selected) {
        const [source, id] = selected.split(":");
        const item = getRecord(source, id);

        timer.source = source;
        timer.sourceId = id;
        timer.title = item?.title || "Focus session";
        timer.module = item?.module || "";
    } else {
        timer.source = "";
        timer.sourceId = "";
        timer.title = "Focus session";
    }

    timer.running = true;
    timer.endTime = Date.now() + timer.remaining * 1000;

    timer.interval = setInterval(() => {
        timer.remaining = Math.max(
            0,
            Math.ceil((timer.endTime - Date.now()) / 1000)
        );

        updateTimer();

        if (timer.remaining === 0) {
            finishTimer(true);
        }
    }, 250);

    updateTimer();
}

function finishTimer(automatic = false) {
    clearInterval(timer.interval);

    if (timer.running) {
        timer.remaining = Math.max(
            0,
            Math.ceil((timer.endTime - Date.now()) / 1000)
        );
    }

    const elapsed = Math.round(
        (timer.duration - timer.remaining) / 60
    );

    timer.running = false;

    if (elapsed > 0 && timer.category !== "Break") {
        logTime(
            timer.category,
            timer.module,
            timer.title,
            elapsed,
            timer.source,
            timer.sourceId
        );

        state.sessions = state.sessions.filter(
            session => session.done
        );

        save();
    }

    timer.remaining = timer.duration;

    renderPage();

    notify(
        automatic
            ? "Focus session complete. Take a short break."
            : elapsed > 0
                ? "Session recorded."
                : "Timer stopped."
    );
}

function resetTimer() {
    clearInterval(timer.interval);
    timer.running = false;
    timer.remaining = timer.duration;
    updateTimer();
}

function renderFocus() {
    return `
        <div class="page-padding">

            <div class="panel focus-panel">

                <h2>Focus session</h2>

                <p class="muted">
                    Set aside uninterrupted time for your responsibilities.
                </p>

                <div class="timer-options">

                    ${button("5 min", "timer:5")}
                    ${button("25 min", "timer:25")}
                    ${button("50 min", "timer:50")}
                    ${button("Break", "timer-break")}

                </div>

                <div class="timer-display" id="timerDisplay">
                    ${timerDisplay()}
                </div>

                <div class="timer-actions">

                    <button class="button primary"
                            id="startTimer"
                            data-action="start-timer">
                        ${timer.running ? "Pause" : "Start"}
                    </button>

                    ${button("Reset", "reset-timer")}

                    ${button("Finish and save", "finish-timer")}

                </div>

                <div class="field-row">

                    ${field("Custom duration (minutes)", "customTimer",
                        "number", Math.round(timer.duration / 60),
                        'min="1" max="240"')}

                    <div class="field">
                        <label>Custom timer</label>
                        ${button("Set duration", "custom-timer")}
                    </div>

                </div>

                <div class="field">
                    <label for="focusCategory">Session category</label>

                    <select id="focusCategory">
                        ${[
                            "Lecture preparation",
                            "Marking",
                            "Assessment preparation",
                            "Administrative",
                            "Research",
                            "Student support",
                            "Personal",
                            "Break"
                        ].map(category => `
                            <option ${category === timer.category
                                ? "selected" : ""}>
                                ${e(category)}
                            </option>
                        `).join("")}
                    </select>
                </div>

                <div class="field">
                    <label for="focusModule">Module</label>

                    <select id="focusModule">
                        <option value="">General</option>

                        ${state.modules.map(module => `
                            <option value="${e(module.id)}"
                                ${timer.module === module.id
                                    ? "selected" : ""}>
                                ${e(module.name)}
                            </option>
                        `).join("")}
                    </select>
                </div>

                <div class="field">
                    <label for="focusTask">Link to responsibility</label>

                    <select id="focusTask">

                        <option value="">Independent session</option>

                        ${getWorkload().map(item => `
                            <option value="${item.source}:${e(item.id)}"
                                ${timer.sourceId === item.id
                                    ? "selected" : ""}>
                                ${e(item.title)}
                            </option>
                        `).join("")}

                    </select>
                </div>

                ${button(
                    document.body.classList.contains("distraction-free")
                        ? "Exit distraction-free mode"
                        : "Distraction-free mode",
                    "toggle-focus",
                    "secondary",
                    "maximize"
                )}

            </div>

            <section class="section">

                ${heading("Recent focus and work sessions")}

                ${historyTable(state.history.slice(-10).reverse())}

            </section>

        </div>
    `;
}

// ======================================================
// ANALYTICS
// ======================================================

function historyTable(records) {
    if (!records.length) {
        return empty("No work sessions recorded.");
    }

    return `
        <div class="table-wrapper">

            <table>

                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Responsibility</th>
                        <th>Category</th>
                        <th>Module</th>
                        <th>Duration</th>
                    </tr>
                </thead>

                <tbody>

                    ${records.map(item => `
                        <tr>
                            <td>${formatDate(item.date)}</td>
                            <td>${e(item.title)}</td>
                            <td>${e(item.category)}</td>
                            <td>${e(moduleName(item.module))}</td>
                            <td>${item.minutes} min</td>
                        </tr>
                    `).join("")}

                </tbody>

            </table>

        </div>
    `;
}

function barChart(data) {
    if (!data.length) {
        return empty("Not enough recorded activity.");
    }

    const max = Math.max(...data.map(item => item.value), 1);

    return data.map(item => `
        <div class="chart-row">

            <span>${e(item.label)}</span>

            <div class="chart-track">
                <div class="chart-bar"
                     style="width:${item.value / max * 100}%">
                </div>
            </div>

            <strong>${hours(item.value)}</strong>

        </div>
    `).join("");
}

function groupHistory(records, property) {
    const grouped = {};

    records.forEach(item => {
        const key = property === "module"
            ? moduleName(item.module)
            : item[property];

        grouped[key] = (grouped[key] || 0) + item.minutes;
    });

    return Object.entries(grouped).map(([label, value]) => ({
        label,
        value
    }));
}

function renderAnalytics() {
    const weekStart = dateKey(addDays(new Date(), -6));
    const monthStart = dateKey(addDays(new Date(), -29));

    const weekly = state.history.filter(
        item => item.date >= weekStart
    );

    const monthly = state.history.filter(
        item => item.date >= monthStart
    );

    const weeklyMinutes = weekly.reduce(
        (sum, item) => sum + item.minutes, 0
    );

    const monthlyMinutes = monthly.reduce(
        (sum, item) => sum + item.minutes, 0
    );

    const goal = state.settings.weeklyGoal * 60;

    const completed = [
        ...state.tasks.filter(item => item.done),
        ...state.lectures.filter(item => item.ready),
        ...state.assessments.filter(item => item.ready)
    ];

    const compared = completed.filter(
        item => item.actual > 0
    );

    const estimated = compared.reduce(
        (sum, item) => sum + item.estimate, 0
    );

    const actual = compared.reduce(
        (sum, item) => sum + item.actual, 0
    );

    const marked = state.marking.reduce(
        (sum, item) => sum + item.marked, 0
    );

    const markingActual = state.marking.reduce(
        (sum, item) => sum + (item.actual || 0), 0
    );

    const recommendations = [];

    if (!state.history.length) {
        recommendations.push(
            "Record work sessions to receive workload recommendations."
        );
    }

    if (estimated > 0 && actual > estimated * 1.2) {
        recommendations.push(
            "Recorded responsibilities are taking longer than estimated. " +
            "Consider increasing future preparation estimates."
        );
    }

    if (weeklyMinutes > goal) {
        recommendations.push(
            "Your recorded weekly workload exceeds your personal goal. " +
            "Review your availability and protect break time."
        );
    }

    if (getWarnings().some(item => item.critical)) {
        recommendations.push(
            "Resolve deadline risks and schedule conflicts " +
            "before adding more responsibilities."
        );
    }

    if (state.history.length && !recommendations.length) {
        recommendations.push(
            "Continue recording actual work time to improve " +
            "future workload estimates."
        );
    }

    return `
        <div class="page-padding">

            ${heading("Workload and productivity analytics",
                button("Export report", "export-report", "secondary", "download"))}

            <div class="stat-grid">

                ${stat("Weekly recorded work",
                    hours(weeklyMinutes), "Last seven days")}

                ${stat("Monthly recorded work",
                    hours(monthlyMinutes), "Last thirty days")}

                ${stat("Completed responsibilities", completed.length)}

                ${stat("Average recorded marking time",
                    marked && markingActual
                        ? (markingActual / marked).toFixed(1) + " min"
                        : "—",
                    "Based on entered marking records")}

            </div>

            <div class="panel">

                <h2>Weekly productivity goal</h2>

                <p>${hours(weeklyMinutes)} / ${hours(goal)}</p>

                ${progress(goal ? weeklyMinutes / goal * 100 : 0)}

            </div>

            <div class="two-columns">

                <div class="panel">

                    <h2>Workload by category</h2>

                    ${barChart(groupHistory(monthly, "category"))}

                </div>

                <div class="panel">

                    <h2>Workload by module</h2>

                    ${barChart(groupHistory(monthly, "module"))}

                </div>

            </div>

            <div class="panel">

                <h2>Estimated versus actual completion time</h2>

                ${compared.length
                    ? barChart([
                        { label: "Estimated", value: estimated },
                        { label: "Actual", value: actual }
                    ])
                    : empty("Complete responsibilities with recorded work time.")}

            </div>

            <div class="panel">

                <h2>Personalised recommendations</h2>

                ${recommendations.map(text => `
                    <div class="notice">${e(text)}</div>
                `).join("")}

            </div>

            <section class="section">

                ${heading("Work history")}

                ${historyTable(state.history.slice().reverse())}

            </section>

        </div>
    `;
}

function exportReport() {
    const rows = [
        ["Date", "Responsibility", "Category", "Module", "Minutes"],

        ...state.history.map(item => [
            item.date,
            item.title,
            item.category,
            moduleName(item.module),
            item.minutes
        ])
    ];

    const csv = rows.map(row =>
        row.map(value => {
            let text = String(value);

            // Prevent spreadsheet formula injection.
            if (/^[=+\-@\t\r]/.test(text)) {
                text = "'" + text;
            }

            return '"' + text.replace(/"/g, '""') + '"';
        }).join(",")
    ).join("\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "professor-workload-report.csv";
    link.click();

    URL.revokeObjectURL(url);

    notify("Report exported.");
}

// ======================================================
// SETTINGS AND ACCESSIBILITY
// ======================================================

function applySettings() {
    document.body.classList.toggle(
        "large-text",
        state.settings.largeText
    );

    document.body.classList.toggle(
        "high-contrast",
        state.settings.highContrast
    );
}

function renderSettings() {
    const settings = state.settings;

    return `
        <div class="page-padding">

            <form id="settingsForm" class="settings-panel">

                <div class="panel">

                    <h2>Working availability</h2>

                    <div class="field-row">

                        ${field("Working day starts", "startTime",
                            "time", settings.startTime, "required")}

                        ${field("Working day ends", "endTime",
                            "time", settings.endTime, "required")}

                    </div>

                    <label>Available working days</label>

                    <div class="day-options">

                        ${[
                            "Sunday", "Monday", "Tuesday",
                            "Wednesday", "Thursday", "Friday", "Saturday"
                        ].map((day, index) => `
                            <label>
                                <input type="checkbox"
                                       name="workingDays"
                                       value="${index}"
                                       ${settings.workingDays.includes(index)
                                            ? "checked" : ""}>
                                ${day}
                            </label>
                        `).join("")}

                    </div>

                </div>

                <div class="panel">

                    <h2>Planning preferences</h2>

                    ${field("Preferred work session length (minutes)",
                        "sessionLength", "number", settings.sessionLength,
                        'min="5" max="180" required')}

                    ${field("Break between sessions (minutes)",
                        "breakLength", "number", settings.breakLength,
                        'min="0" max="60" required')}

                    ${field("Unexpected delay buffer (%)",
                        "buffer", "number", settings.buffer,
                        'min="0" max="50" required')}

                    <p class="field-help">
                        Reserved time is excluded from automatically
                        generated work sessions.
                    </p>

                    ${field("Weekly work goal (hours)", "weeklyGoal",
                        "number", settings.weeklyGoal,
                        'min="1" max="168" required')}

                </div>

                <div class="panel">

                    <h2>Accessibility</h2>

                    <div class="checklist">

                        <label>
                            <input type="checkbox"
                                   name="largeText"
                                   ${settings.largeText ? "checked" : ""}>
                            Larger text
                        </label>

                        <label>
                            <input type="checkbox"
                                   name="highContrast"
                                   ${settings.highContrast ? "checked" : ""}>
                            Increased contrast
                        </label>

                    </div>

                </div>

                <button class="button primary" type="submit">
                    Save preferences
                </button>

            </form>

            <div class="panel settings-panel" style="margin-top:24px">

                <h2>Local workspace data</h2>

                <p class="muted">
                    This prototype stores professor records locally
                    in this browser. It is not connected to Blackboard.
                </p>

                ${button("Clear professor workspace", "clear-data", "danger")}

            </div>

        </div>
    `;
}

function saveSettings(event) {
    event.preventDefault();

    const data = new FormData(event.target);

    const days = data.getAll("workingDays").map(Number);

    if (!days.length) {
        alert("Select at least one working day.");
        return;
    }

    if (data.get("startTime") >= data.get("endTime")) {
        alert("Working hours must end after the starting time.");
        return;
    }

    state.settings = {
        startTime: data.get("startTime"),
        endTime: data.get("endTime"),
        workingDays: days,
        sessionLength: Number(data.get("sessionLength")),
        breakLength: Number(data.get("breakLength")),
        buffer: Number(data.get("buffer")),
        weeklyGoal: Number(data.get("weeklyGoal")),
        largeText: data.has("largeText"),
        highContrast: data.has("highContrast")
    };

    state.sessions = state.sessions.filter(
        session => session.done
    );

    applySettings();
    refresh();

    notify("Preferences saved. Generate a new work plan.");
}

// ======================================================
// NAVIGATION AND PAGE RENDERING
// ======================================================

const renderers = {
    overview: renderOverview,
    planner: renderPlanner,
    teaching: renderTeaching,
    marking: renderMarking,
    support: renderSupport,
    assessments: renderAssessments,
    focus: renderFocus,
    analytics: renderAnalytics,
    settings: renderSettings
};

function navigate(page) {
    if (!renderers[page]) return;

    currentPage = page;

    if (page !== "focus") {
        document.body.classList.remove("distraction-free");
    }

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    renderPage();
    window.scrollTo(0, 0);
}

function renderPage() {
    $("pageTitle").textContent = pageNames[currentPage];

    $("currentDate").textContent =
        new Date().toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    $("pageContent").innerHTML = renderers[currentPage]();

    $("notificationCount").textContent = getWarnings().length;

    if ($("taskSearch")) {
        $("taskSearch").addEventListener("input", filterTasks);
    }

    if ($("taskFilter")) {
        $("taskFilter").addEventListener("change", filterTasks);
    }

    if ($("settingsForm")) {
        $("settingsForm").addEventListener("submit", saveSettings);
    }

    icons();
}

function showNotifications() {
    const warnings = getWarnings();

    $("notificationList").innerHTML = warnings.length
        ? warnings.map(warningCard).join("")
        : empty("No notifications.");

    $("notificationDialog").showModal();
}

// ======================================================
// EVENT HANDLING
// ======================================================

document.addEventListener("click", event => {
    const navigation = event.target.closest("[data-page]");

    if (navigation) {
        navigate(navigation.dataset.page);
        return;
    }

    const control = event.target.closest("[data-action]");

    if (!control) return;

    const [action, id, extra] = control.dataset.action.split(":");

    switch (action) {

        case "page":
            navigate(id);
            break;

        case "add-module":
            moduleForm();
            break;

        case "edit-module":
            moduleForm(id);
            break;

        case "add-task":
            taskForm();
            break;

        case "edit-task":
            taskForm(id);
            break;

        case "complete-task":
            completeTask(id);
            break;

        case "add-lecture":
            lectureForm();
            break;

        case "edit-lecture":
            lectureForm(id);
            break;

        case "ready-lecture": {
            const item = getRecord("lectures", id);

            item.ready = !item.ready;

            if (item.ready) {
                item.checklist.forEach(check => check.done = true);
            }

            state.sessions = state.sessions.filter(
                session => session.done
            );

            refresh();
            break;
        }

        case "deliver-lecture": {
            const item = getRecord("lectures", id);
            item.taught = !item.taught;
            refresh();
            break;
        }

        case "add-marking":
            markingForm();
            break;

        case "edit-marking":
            markingForm(id);
            break;

        case "record-marking":
            recordMarking(id);
            break;

        case "release-feedback": {
            const item = getRecord("marking", id);

            if (markingRemaining(item) > 0) {
                notify("Complete marking before releasing feedback.");
                return;
            }

            item.released = true;
            refresh();

            notify("Feedback recorded as released.");
            break;
        }

        case "add-appointment":
            appointmentForm();
            break;

        case "edit-appointment":
            appointmentForm(id);
            break;

        case "complete-appointment": {
            const item = getRecord("appointments", id);
            item.done = !item.done;
            refresh();
            break;
        }

        case "complete-followup": {
            const item = getRecord("appointments", id);
            item.followedUp = true;
            refresh();
            break;
        }

        case "add-assessment":
            assessmentForm();
            break;

        case "edit-assessment":
            assessmentForm(id);
            break;

        case "ready-assessment": {
            const item = getRecord("assessments", id);

            item.ready = !item.ready;

            if (item.ready) {
                item.checklist.forEach(check => check.done = true);
            }

            state.sessions = state.sessions.filter(
                session => session.done
            );

            refresh();
            break;
        }

        case "assessment-marking":
            assessmentMarking(id);
            break;

        case "generate-plan":
            generatePlan();
            break;

        case "complete-session":
            completeSession(id);
            break;

        case "timer":
            setTimer(Number(id));

            if ($("focusCategory")?.value === "Break") {
                $("focusCategory").value = "Lecture preparation";
            }

            break;

        case "timer-break":
            if (!timer.running) {
                setTimer(Math.max(1, state.settings.breakLength));
                $("focusCategory").value = "Break";
            }
            break;

        case "start-timer":
            startTimer();
            break;

        case "reset-timer":
            resetTimer();
            break;

        case "finish-timer":
            finishTimer();
            break;

        case "custom-timer": {
            const minutes = Number($("field-customTimer").value);

            if (minutes >= 1 && minutes <= 240) {
                setTimer(minutes);
            } else {
                notify("Enter a duration between 1 and 240 minutes.");
            }

            break;
        }

        case "toggle-focus":
            document.body.classList.toggle("distraction-free");
            renderPage();
            break;

        case "export-report":
            exportReport();
            break;

        case "delete":
            deleteRecord(id, extra);
            break;

        case "clear-data":
            if (confirm(
                "Delete all professor workspace data? " +
                "The student workspace will not be affected."
            )) {
                resetTimer();
                state = structuredClone(defaultState);
                applySettings();
                refresh();
                notify("Professor workspace cleared.");
            }
            break;
    }
});

document.addEventListener("change", event => {
    const input = event.target;

    if (!input.dataset.checklist) return;

    const collection = input.dataset.checklist;
    const item = getRecord(collection, input.dataset.id);
    const index = Number(input.dataset.index);

    if (!item?.checklist?.[index]) return;

    item.checklist[index].done = input.checked;

    refresh();
});

// ======================================================
// INITIALISATION
// ======================================================

$("editorForm").addEventListener("submit", event => {
    event.preventDefault();

    const data = Object.fromEntries(
        new FormData(event.target).entries()
    );

    const result = formCallback?.(data);

    if (result !== false) {
        closeForm();
    }
});

$("closeDialog").addEventListener("click", closeForm);
$("cancelDialog").addEventListener("click", closeForm);

$("notificationButton").addEventListener(
    "click",
    showNotifications
);

$("closeNotifications").addEventListener("click", () => {
    $("notificationDialog").close();
});

$("homeButton").addEventListener("click", () => {
    navigate("overview");
});

applySettings();
navigate("overview");
