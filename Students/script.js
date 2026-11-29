
/* ==========================================
   JUST IN TIME — BLACKBOARD PROTOTYPE
   STUDENT + PROFESSOR WORKSPACES
========================================== */

"use strict";

/* ==========================================
   1. MODULES AND ACADEMIC DATA
========================================== */

const modules = [
    {
        id: "COM136",
        name: "Software Development I",
        color: "#20bfd0"
    },
    {
        id: "COM178",
        name: "Systems Analysis and Design",
        color: "#bd70d1"
    },
    {
        id: "COM121",
        name: "Mathematics for Computing",
        color: "#e99338"
    }
];

const $ = id => document.getElementById(id);

const clone = data =>
    JSON.parse(JSON.stringify(data));

const dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function createId() {
    return Date.now().toString(36) +
        Math.random().toString(36).slice(2, 10);
}

function makeTask(data = {}) {
    return {
        id: "",
        module: "Personal",
        title: "",
        type: "Assignment",
        deadline: "",
        maxMarks: 0,
        weight: 0,
        grade: null,
        estimatedHours: null,
        actualHours: 0,
        progress: 0,
        status: "Not started",
        difficulty: "Medium",
        priority: "Medium",
        notes: "",
        dependency: "",
        subtasks: [],
        deadlineUnconfirmed: false,
        ...data
    };
}

function checklist(items) {
    return items.map(title => ({
        title,
        completed: false
    }));
}

const academicData = [

    // SOFTWARE DEVELOPMENT

    makeTask({
        id: "sd1",
        module: "COM136",
        title: "Test 1",
        type: "Test",
        maxMarks: 30,
        weight: 30,
        grade: 30,
        actualHours: 10,
        progress: 100,
        status: "Completed",
        notes: "Studied 5 hours per day for 2 days."
    }),

    makeTask({
        id: "sd2",
        module: "COM136",
        title: "Test 2",
        type: "Test",
        maxMarks: 30,
        weight: 30,
        grade: 29,
        actualHours: 10,
        progress: 100,
        status: "Completed",
        notes: "Studied 5 hours per day for 2 days."
    }),

    makeTask({
        id: "sd3",
        module: "COM136",
        title: "Smart Campus Parking Management System",
        type: "Assignment",
        deadline: "2026-12-03",
        maxMarks: 40,
        weight: 40,
        estimatedHours: 12,
        difficulty: "Hard",
        priority: "High",
        notes: "Java programming assignment. Workload estimate is provisional.",
        subtasks: checklist([
            "Review assignment requirements",
            "Plan program structure",
            "Implement Java functionality",
            "Validate user input",
            "Test and debug the program",
            "Final review"
        ])
    }),

    // SYSTEMS ANALYSIS AND DESIGN

    makeTask({
        id: "sa1",
        module: "COM178",
        title: "Test 1",
        type: "Test",
        maxMarks: 100,
        weight: 30,
        grade: 88,
        actualHours: 4,
        progress: 100,
        status: "Completed"
    }),

    makeTask({
        id: "sa2",
        module: "COM178",
        title: "Test 2",
        type: "Test",
        deadline: "2026-11-30",
        maxMarks: 100,
        weight: 30,
        estimatedHours: 4,
        priority: "High",
        subtasks: checklist([
            "Review lecture materials",
            "Revise key concepts",
            "Complete practice questions",
            "Final revision"
        ])
    }),

    makeTask({
        id: "sa3",
        module: "COM178",
        title: "Group Assignment",
        type: "Group assignment",
        deadline: "2026-12-11",
        deadlineUnconfirmed: true,
        maxMarks: 100,
        weight: 40,
        estimatedHours: 10,
        difficulty: "Hard",
        priority: "High",
        notes: "Provisional deadline. Confirm submission date.",
        subtasks: checklist([
            "Review project requirements",
            "Allocate group responsibilities",
            "Complete individual responsibilities",
            "Review group work",
            "Prepare final submission"
        ])
    }),

    // MATHEMATICS FOR COMPUTING

    makeTask({
        id: "ma1",
        module: "COM121",
        title: "Class Test 1",
        type: "Test",
        maxMarks: 20,
        weight: 20,
        grade: 18,
        actualHours: 2,
        progress: 100,
        status: "Completed"
    }),

    makeTask({
        id: "ma2",
        module: "COM121",
        title: "Class Test 2",
        type: "Test",
        maxMarks: 20,
        weight: 20,
        grade: 20,
        actualHours: 2,
        progress: 100,
        status: "Completed"
    }),

    makeTask({
        id: "ma3",
        module: "COM121",
        title: "Class Test 3",
        type: "Test",
        maxMarks: 20,
        weight: 20,
        grade: 20,
        actualHours: 2,
        progress: 100,
        status: "Completed"
    }),

    makeTask({
        id: "ma4",
        module: "COM121",
        title: "Class Test 4",
        type: "Test",
        deadline: "2026-11-25",
        maxMarks: 20,
        weight: 20,
        estimatedHours: 2,
        priority: "High",
        subtasks: checklist([
            "Review test topics",
            "Practise relevant questions",
            "Complete final revision"
        ])
    }),

    makeTask({
        id: "ma5",
        module: "COM121",
        title: "Class Test 5",
        type: "Test",
        deadline: "2026-12-09",
        maxMarks: 20,
        weight: 20,
        estimatedHours: 2,
        priority: "Medium",
        subtasks: checklist([
            "Review test topics",
            "Complete practice questions",
            "Complete final revision"
        ])
    })
];

/* ==========================================
   2. APPLICATION STATE
========================================== */

const STORAGE_KEY = "jit-blackboard-complete-v3";

const defaultState = {
    tasks: academicData,
    sessions: [],
    studyLogs: [],
    projects: [],
    staffTasks: [],
    timetable: [],
    distractions: 0,

    settings: {
        dailyHours: 3,
        weeklyGoal: 15,
        sessionMinutes: 50,
        breakMinutes: 10,
        bufferDays: 2,
        preferredStart: "16:00",
        preferredEnd: "21:00",
        availableDays: [0, 1, 2, 3, 4, 5, 6],
        targetGrade: 90,
        largeText: false,
        highContrast: false
    }
};

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed.tasks)) {
                return {
                    ...clone(defaultState),
                    ...parsed,
                    sessions: Array.isArray(parsed.sessions)
                        ? parsed.sessions : [],
                    studyLogs: Array.isArray(parsed.studyLogs)
                        ? parsed.studyLogs : [],
                    projects: Array.isArray(parsed.projects)
                        ? parsed.projects : [],
                    staffTasks: Array.isArray(parsed.staffTasks)
                        ? parsed.staffTasks : [],
                    timetable: Array.isArray(parsed.timetable)
                        ? parsed.timetable : [],
                    settings: {
                        ...defaultState.settings,
                        ...parsed.settings
                    }
                };
            }
        }
    } catch (error) {
        console.error("Storage loading error:", error);
    }

    return clone(defaultState);
}

let state = loadState();

function saveState() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );
    } catch (error) {
        console.error("Storage saving error:", error);
    }
}

/* Correct existing saved Test 1 data. */

function migrateAcademicData() {
    const matches = state.tasks.filter(task =>
        task.id === "sd1" ||
        task.id === "com136-test1"
    );

    if (matches.length) {
        Object.assign(matches[0], {
            id: "sd1",
            module: "COM136",
            maxMarks: 30,
            weight: 30,
            grade: 30,
            actualHours: 10,
            progress: 100,
            status: "Completed"
        });

        const duplicates = new Set(matches.slice(1));

        state.tasks = state.tasks.filter(
            task => !duplicates.has(task)
        );
    } else {
        state.tasks.unshift(clone(academicData[0]));
    }

    state.sessions.forEach(session => {
        if (session.taskId === "com136-test1") {
            session.taskId = "sd1";
        }
    });

    state.studyLogs.forEach(log => {
        if (log.taskId === "com136-test1") {
            log.taskId = "sd1";
        }
    });

    state.tasks.forEach(task => {
        if (task.dependency === "com136-test1") {
            task.dependency = "sd1";
        }
    });

    saveState();
}

migrateAcademicData();

/* ==========================================
   3. GENERAL UTILITIES
========================================== */

let currentPage = "overview";

let filters = {
    search: "",
    module: "all",
    status: "all",
    sort: "priority"
};

const pageTitles = {
    overview: "Overview",
    planner: "Smart Planner",
    assignments: "Assignments",
    focus: "Focus Studio",
    analytics: "Analytics",
    groups: "Group Projects",
    staff: "Staff Workspace",
    settings: "Settings"
};

function getTask(id) {
    return state.tasks.find(task => task.id === id);
}

function getModule(id) {
    return modules.find(module => module.id === id) || {
        id: "Personal",
        name: "Personal tasks",
        color: "#888888"
    };
}

function dateString(date = new Date()) {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function parseDate(value) {
    return new Date(value + "T00:00:00");
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function formatDate(value) {
    if (!value) return "Not recorded";

    return parseDate(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function daysRemaining(deadline) {
    if (!deadline) return Infinity;

    return Math.round(
        (parseDate(deadline) - parseDate(dateString())) /
        86400000
    );
}

function timeToMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
}

function minutesToTime(minutes) {
    return String(Math.floor(minutes / 60)).padStart(2, "0") +
        ":" +
        String(minutes % 60).padStart(2, "0");
}

function refreshIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function showToast(message) {
    const element = $("toast");

    if (!element) {
        console.info(message);
        return;
    }

    element.textContent = message;
    element.classList.remove("hidden");

    clearTimeout(showToast.timeout);

    showToast.timeout = setTimeout(() => {
        element.classList.add("hidden");
    }, 3500);
}

function emptyState(message) {
    return `
        <div class="empty-state">
            ${escapeHTML(message)}
        </div>
    `;
}

function statCard(label, value, description = "") {
    return `
        <div class="stat-card">
            <p>${escapeHTML(label)}</p>
            <strong>${escapeHTML(value)}</strong>
            <small>${escapeHTML(description)}</small>
        </div>
    `;
}

function progressBar(value, color = "#20bfd0") {
    const width = Math.max(
        0,
        Math.min(100, Number(value) || 0)
    );

    return `
        <div class="progress-track">
            <div class="progress-fill"
                style="width:${width}%;background:${color}">
            </div>
        </div>
    `;
}

function moduleOptions(selected = "", includeAll = false) {
    return `
        ${includeAll
            ? '<option value="all">All modules</option>'
            : ""}

        ${modules.map(module => `
            <option value="${module.id}"
                ${selected === module.id ? "selected" : ""}>
                ${escapeHTML(module.name)}
            </option>
        `).join("")}

        <option value="Personal"
            ${selected === "Personal" ? "selected" : ""}>
            Personal
        </option>
    `;
}

/* ==========================================
   4. ACADEMIC STATISTICS
========================================== */

function completedTasks() {
    return state.tasks.filter(
        task => task.status === "Completed"
    );
}

function pendingTasks() {
    return state.tasks.filter(
        task => task.status !== "Completed"
    );
}

function gradedTasks() {
    return completedTasks().filter(
        task => task.grade !== null && task.maxMarks > 0
    );
}

function gradePercentage(task) {
    if (task.grade === null || task.maxMarks <= 0) {
        return null;
    }

    return task.grade / task.maxMarks * 100;
}

function moduleStatistics(id) {
    const tasks = state.tasks.filter(
        task => task.module === id
    );

    const graded = gradedTasks().filter(
        task => task.module === id
    );

    const secured = graded.reduce(
        (sum, task) =>
            sum + gradePercentage(task) / 100 * task.weight,
        0
    );

    const completedWeight = graded.reduce(
        (sum, task) => sum + task.weight,
        0
    );

    const hours = tasks.reduce(
        (sum, task) => sum + Number(task.actualHours || 0),
        0
    );

    return {
        secured,
        completedWeight,
        average: completedWeight
            ? secured / completedWeight * 100
            : null,
        maximum: secured + Math.max(0, 100 - completedWeight),
        hours,
        completed: tasks.filter(
            task => task.status === "Completed"
        ).length,
        total: tasks.length
    };
}

function statistics() {
    const assessments = state.tasks.filter(
        task => task.weight > 0
    );

    const graded = gradedTasks();

    const completed = assessments.filter(
        task => task.status === "Completed"
    );

    const average = graded.length
        ? graded.reduce(
            (sum, task) => sum + gradePercentage(task),
            0
        ) / graded.length
        : null;

    const hours = state.tasks.reduce(
        (sum, task) => sum + Number(task.actualHours || 0),
        0
    ) + state.studyLogs.filter(
        log => !log.taskId
    ).reduce(
        (sum, log) => sum + log.minutes / 60,
        0
    );

    return {
        average,
        hours,
        completed: completed.length,
        total: assessments.length,
        pending: pendingTasks().length,
        completion: assessments.length
            ? Math.round(completed.length / assessments.length * 100)
            : 0
    };
}

function weeklyStudyHours() {
    const start = dateString(addDays(new Date(), -6));
    const today = dateString();

    return state.studyLogs.filter(
        log => log.date >= start && log.date <= today
    ).reduce(
        (sum, log) => sum + log.minutes / 60,
        0
    );
}

/* ==========================================
   5. SMART PRIORITIZATION
========================================== */

function remainingHours(task) {
    if (task.status === "Completed") return 0;

    if (task.estimatedHours === null) return null;

    const estimate = Number(task.estimatedHours);
    const progress = Math.max(
        0,
        Math.min(100, Number(task.progress) || 0)
    );

    return Math.max(
        0,
        estimate * (1 - progress / 100)
    );
}

function dailyCapacity() {
    const settings = state.settings;

    const windowMinutes = Math.max(
        0,
        timeToMinutes(settings.preferredEnd) -
        timeToMinutes(settings.preferredStart)
    );

    const dailyLimit = settings.dailyHours * 60;
    const sessionLength = Math.max(15, settings.sessionMinutes);
    const breakLength = Math.max(0, settings.breakMinutes);

    let available = windowMinutes;
    let studied = 0;

    while (studied < dailyLimit && available > 0) {
        const duration = Math.min(
            sessionLength,
            dailyLimit - studied,
            available
        );

        if (duration <= 0) break;

        studied += duration;
        available -= duration;

        if (studied < dailyLimit && available > breakLength) {
            available -= breakLength;
        } else {
            break;
        }
    }

    return studied;
}

function availableMinutesUntil(deadline) {
    if (!deadline) return Infinity;

    let total = 0;
    let date = new Date();

    while (dateString(date) < deadline) {
        if (state.settings.availableDays.includes(date.getDay())) {
            const blocked = state.timetable.filter(
                item => item.day === date.getDay()
            ).reduce((sum, item) => {
                const overlap = Math.max(
                    0,
                    Math.min(
                        timeToMinutes(item.end),
                        timeToMinutes(state.settings.preferredEnd)
                    ) -
                    Math.max(
                        timeToMinutes(item.start),
                        timeToMinutes(state.settings.preferredStart)
                    )
                );

                return sum + overlap;
            }, 0);

            total += Math.max(0, dailyCapacity() - blocked);
        }

        date = addDays(date, 1);
    }

    return total;
}

function recommendedStart(task) {
    const hours = remainingHours(task);

    if (
        !task.deadline ||
        hours === null ||
        hours <= 0 ||
        dailyCapacity() <= 0
    ) {
        return null;
    }

    let date = addDays(
        parseDate(task.deadline),
        -Math.max(0, state.settings.bufferDays)
    );

    let minutes = hours * 60;

    for (let attempt = 0; attempt < 365; attempt++) {
        if (state.settings.availableDays.includes(date.getDay())) {
            minutes -= dailyCapacity();
        }

        if (minutes <= 0) {
            return dateString(date);
        }

        date = addDays(date, -1);
    }

    return null;
}

function deadlineRisk(task) {
    if (task.status === "Completed") {
        return { text: "Completed", className: "success" };
    }

    if (!task.deadline) {
        return { text: "No deadline", className: "" };
    }

    const days = daysRemaining(task.deadline);

    if (days < 0) {
        return { text: "Overdue", className: "danger" };
    }

    const hours = remainingHours(task);

    if (hours === null) {
        return { text: "Estimate required", className: "warning" };
    }

    if (task.dependency) {
        const dependency = getTask(task.dependency);

        if (dependency && dependency.status !== "Completed") {
            return {
                text: "Dependency pending",
                className: "warning"
            };
        }
    }

    if (
        days === 0 ||
        hours * 60 > availableMinutesUntil(task.deadline)
    ) {
        return { text: "At risk", className: "danger" };
    }

    const start = recommendedStart(task);

    if (days <= 3 || (start && start <= dateString())) {
        return { text: "Needs attention", className: "warning" };
    }

    return { text: "On track", className: "success" };
}

function priorityScore(task) {
    if (task.status === "Completed") return -1000;

    const days = daysRemaining(task.deadline);

    const urgency = Number.isFinite(days)
        ? Math.max(0, 100 - days * 6)
        : 0;

    const difficulty = task.difficulty === "Hard"
        ? 15
        : task.difficulty === "Medium" ? 8 : 0;

    const priority = task.priority === "High"
        ? 20
        : task.priority === "Medium" ? 10 : 0;

    return urgency +
        Number(task.weight || 0) +
        difficulty +
        priority +
        (remainingHours(task) || 0);
}

function prioritizedTasks() {
    return [...pendingTasks()].sort(
        (a, b) => priorityScore(b) - priorityScore(a)
    );
}

function workloadAnalysis() {
    const tasks = pendingTasks();

    const total = tasks.reduce(
        (sum, task) => sum + (remainingHours(task) || 0),
        0
    );

    const nextWeek = tasks.filter(task => {
        const days = daysRemaining(task.deadline);
        return days >= 0 && days <= 7;
    }).reduce(
        (sum, task) => sum + (remainingHours(task) || 0),
        0
    );

    const capacity = availableMinutesUntil(
        dateString(addDays(new Date(), 7))
    ) / 60;

    return {
        total,
        nextWeek,
        capacity,
        overloaded: nextWeek > capacity
    };
}

/* ==========================================
   6. NAVIGATION
========================================== */

function navigate(page) {
    if (!pageTitles[page]) return;

    currentPage = page;

    document.body.classList.remove("focus-mode");

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    if ($("page-title")) {
        $("page-title").textContent = pageTitles[page];
    }

    $("notification-panel")?.classList.add("hidden");

    renderPage();
    window.scrollTo(0, 0);
}

function renderPage() {
    const pages = {
        overview: renderOverview,
        planner: renderPlanner,
        assignments: renderAssignments,
        focus: renderFocus,
        analytics: renderAnalytics,
        groups: renderGroups,
        staff: renderStaff,
        settings: renderSettings
    };

    if (pages[currentPage]) {
        pages[currentPage]();
    }

    renderNotifications();
    refreshIcons();
}

/* ==========================================
   7. TASK CARDS
========================================== */

function taskCard(task, details = false) {
    const module = getModule(task.module);
    const risk = deadlineRisk(task);
    const completed = task.status === "Completed";

    return `
        <article class="task-card"
            style="border-left-color:${module.color}">

            <div class="task-info">

                <div class="task-module">
                    ${escapeHTML(module.id)}
                    · ${escapeHTML(module.name)}
                </div>

                <h3>${escapeHTML(task.title)}</h3>

                <div class="task-meta">
                    <span>${escapeHTML(task.type)}</span>

                    ${task.deadline ? `
                        <span>
                            Due: ${formatDate(task.deadline)}
                            ${task.deadlineUnconfirmed
                                ? "(provisional)" : ""}
                        </span>
                    ` : ""}

                    ${task.weight > 0 ? `
                        <span>Weight: ${task.weight}%</span>
                    ` : ""}

                    ${task.grade !== null ? `
                        <span>
                            Grade: ${task.grade}/${task.maxMarks}
                            (${gradePercentage(task).toFixed(2)}%)
                        </span>
                    ` : ""}

                    ${completed ? `
                        <span>
                            ${Number(task.actualHours).toFixed(1)}h studied
                        </span>
                    ` : ""}
                </div>

                ${progressBar(
                    task.progress,
                    completed ? "#287849" : module.color
                )}

                <div class="progress-label">
                    <span>${escapeHTML(task.status)}</span>
                    <span>${task.progress}%</span>
                </div>

                ${details ? `
                    <p class="small muted">
                        ${escapeHTML(task.notes)}
                    </p>

                    <div class="task-meta">
                        <span>
                            Estimated:
                            ${task.estimatedHours === null
                                ? "Not recorded"
                                : task.estimatedHours + "h"}
                        </span>

                        <span>
                            Actual: ${Number(task.actualHours).toFixed(1)}h
                        </span>

                        <span>
                            Difficulty: ${escapeHTML(task.difficulty)}
                        </span>

                        <span>
                            Priority: ${escapeHTML(task.priority)}
                        </span>
                    </div>

                    ${task.subtasks.length ? `
                        <div class="subtasks">
                            <h4>Task breakdown</h4>

                            ${task.subtasks.map((subtask, index) => `
                                <label class="checkbox-label">
                                    <input type="checkbox"
                                        ${subtask.completed ? "checked" : ""}
                                        onchange="toggleSubtask(
                                            '${task.id}', ${index}
                                        )">

                                    ${escapeHTML(subtask.title)}
                                </label>
                            `).join("")}
                        </div>
                    ` : ""}

                    ${!completed ? `
                        <div class="button-row">
                            <button class="secondary-button"
                                onclick="focusTask('${task.id}')">
                                Start studying
                            </button>

                            <button class="secondary-button"
                                onclick="markCompleted('${task.id}')">
                                Mark completed
                            </button>
                        </div>
                    ` : ""}
                ` : ""}
            </div>

            <div class="task-actions">
                <span class="status ${risk.className}">
                    ${risk.text}
                </span>

                <button class="icon-button"
                    title="Edit task"
                    onclick="openTaskDialog('${task.id}')">
                    <i data-lucide="pencil"></i>
                </button>

                ${details ? `
                    <button class="icon-button"
                        title="Delete task"
                        onclick="deleteTask('${task.id}')">
                        <i data-lucide="trash-2"></i>
                    </button>
                ` : ""}
            </div>
        </article>
    `;
}

/* ==========================================
   8. STUDENT OVERVIEW
========================================== */

function renderOverview() {
    const stats = statistics();
    const pending = prioritizedTasks();
    const workload = workloadAnalysis();

    const todaySessions = state.sessions.filter(
        session =>
            session.date === dateString() &&
            !session.completed
    );

    const risks = pending.filter(
        task => ["danger", "warning"].includes(
            deadlineRisk(task).className
        )
    );

    $("page-content").innerHTML = `
        <div class="dashboard-layout">

            <section class="dashboard-main">

                <div class="section-heading">
                    <h2>Academic workspace</h2>

                    <button class="primary-button"
                        onclick="openTaskDialog()">
                        + Create task
                    </button>
                </div>

                <div class="stats-grid">
                    ${statCard(
                        "Average assessment grade",
                        stats.average === null
                            ? "—"
                            : stats.average.toFixed(2) + "%",
                        "Average across graded assessments"
                    )}

                    ${statCard(
                        "Recorded study time",
                        stats.hours.toFixed(1) + "h",
                        "Across all modules"
                    )}

                    ${statCard(
                        "Pending tasks",
                        stats.pending,
                        "Assignments and revision"
                    )}

                    ${statCard(
                        "Assessment completion",
                        stats.completion + "%",
                        stats.completed + " of " +
                        stats.total + " assessments"
                    )}
                </div>

                <div class="section">
                    <h2>Your modules</h2>

                    ${modules.map(module => {
                        const data = moduleStatistics(module.id);

                        return `
                            <div class="module-card"
                                style="border-left-color:${module.color}">

                                <div class="task-module">
                                    ${module.id}
                                </div>

                                <h3>${escapeHTML(module.name)}</h3>

                                <div class="task-meta">
                                    <span>
                                        Current grade:
                                        ${data.average === null
                                            ? "—"
                                            : data.average.toFixed(2) + "%"}
                                    </span>

                                    <span>
                                        ${data.hours.toFixed(1)}h studied
                                    </span>

                                    <span>
                                        ${data.completed}/${data.total}
                                        completed
                                    </span>
                                </div>

                                ${progressBar(
                                    data.average || 0,
                                    module.color
                                )}

                                <p class="small muted">
                                    ${data.secured.toFixed(1)}%
                                    secured towards final module grade
                                </p>
                            </div>
                        `;
                    }).join("")}
                </div>

                <div class="section">
                    <div class="section-heading">
                        <h2>Upcoming assessments</h2>

                        <button class="secondary-button"
                            onclick="navigate('assignments')">
                            View all
                        </button>
                    </div>

                    ${pending.length
                        ? pending.map(task => taskCard(task)).join("")
                        : emptyState("No upcoming assessments.")}
                </div>
            </section>

            <aside class="dashboard-side">
                <h2>Study overview</h2>

                <h3>Today's action plan</h3>

                ${todaySessions.length
                    ? todaySessions.map(session => `
                        <div class="panel">
                            <strong>
                                ${escapeHTML(
                                    getTask(session.taskId)?.title || "Study"
                                )}
                            </strong>

                            <p class="small muted">
                                ${session.start}
                                · ${session.minutes} minutes
                            </p>

                            <button class="secondary-button"
                                onclick="completeSession('${session.id}')">
                                Complete
                            </button>
                        </div>
                    `).join("")
                    : emptyState("No study sessions scheduled today.")}

                <button class="primary-button"
                    style="width:100%;margin-top:12px"
                    onclick="generateStudyPlan();navigate('planner')">
                    Generate study plan
                </button>

                <h3 class="section">Deadline risks</h3>

                ${risks.length
                    ? risks.map(task => `
                        <div class="panel">
                            <strong>${escapeHTML(task.title)}</strong>

                            <p class="small">
                                ${deadlineRisk(task).text}
                            </p>

                            <p class="small muted">
                                Due ${formatDate(task.deadline)}
                            </p>
                        </div>
                    `).join("")
                    : emptyState("No critical deadline risks.")}

                <h3 class="section">Academic workload</h3>

                <div class="panel">
                    <p class="muted">
                        Remaining estimated work
                    </p>

                    <strong style="font-size:26px">
                        ${workload.total.toFixed(1)}h
                    </strong>

                    <p class="small">
                        ${workload.nextWeek.toFixed(1)}h
                        due within the next seven days
                    </p>

                    <p class="small">
                        ${workload.overloaded
                            ? "Workload exceeds estimated availability."
                            : "Workload fits within estimated capacity."}
                    </p>
                </div>

                <h3 class="section">Recommended starting dates</h3>

                ${pending.length
                    ? pending.map(task => `
                        <div class="panel">
                            <strong>${escapeHTML(task.title)}</strong>

                            <p class="small muted">
                                Recommended start
                            </p>

                            <p>
                                ${recommendedStart(task)
                                    ? formatDate(recommendedStart(task))
                                    : "Estimate required"}
                            </p>
                        </div>
                    `).join("")
                    : emptyState("No pending tasks.")}
            </aside>
        </div>
    `;
}

/* ==========================================
   9. ASSIGNMENTS PAGE
========================================== */

function renderAssignments() {
    $("page-content").innerHTML = `
        <section class="page">

            <div class="section-heading">
                <h2>Assignments and personal tasks</h2>

                <button class="primary-button"
                    onclick="openTaskDialog()">
                    + Create task
                </button>
            </div>

            <div class="filters">

                <div class="search-box">
                    <i data-lucide="search"></i>

                    <input id="task-search"
                        placeholder="Search your tasks"
                        value="${escapeHTML(filters.search)}">
                </div>

                <select id="module-filter">
                    ${moduleOptions(filters.module, true)}
                </select>

                <select id="status-filter">
                    <option value="all">All statuses</option>
                    <option>Not started</option>
                    <option>In progress</option>
                    <option>Ready for submission</option>
                    <option>Completed</option>
                </select>

                <select id="sort-filter">
                    <option value="priority">Smart priority</option>
                    <option value="deadline">Deadline</option>
                    <option value="name">Task name</option>
                </select>
            </div>

            <p class="muted" id="result-count"></p>

            <div id="assignment-list"></div>
        </section>
    `;

    $("status-filter").value = filters.status;
    $("sort-filter").value = filters.sort;
    $("module-filter").value = filters.module;

    $("task-search").addEventListener("input", event => {
        filters.search = event.target.value;
        renderAssignmentList();
    });

    $("module-filter").addEventListener("change", event => {
        filters.module = event.target.value;
        renderAssignmentList();
    });

    $("status-filter").addEventListener("change", event => {
        filters.status = event.target.value;
        renderAssignmentList();
    });

    $("sort-filter").addEventListener("change", event => {
        filters.sort = event.target.value;
        renderAssignmentList();
    });

    renderAssignmentList();
}

function renderAssignmentList() {
    const search = filters.search.toLowerCase();

    const tasks = state.tasks.filter(task => {
        const module = getModule(task.module);

        const matchesSearch = (
            task.title.toLowerCase().includes(search) ||
            module.name.toLowerCase().includes(search) ||
            module.id.toLowerCase().includes(search)
        );

        const matchesModule =
            filters.module === "all" ||
            task.module === filters.module;

        const matchesStatus =
            filters.status === "all" ||
            task.status === filters.status;

        return matchesSearch && matchesModule && matchesStatus;
    });

    tasks.sort((a, b) => {
        if (filters.sort === "name") {
            return a.title.localeCompare(b.title);
        }

        if (filters.sort === "deadline") {
            return (a.deadline || "9999").localeCompare(
                b.deadline || "9999"
            );
        }

        return priorityScore(b) - priorityScore(a);
    });

    $("result-count").textContent = tasks.length + " results";

    $("assignment-list").innerHTML = tasks.length
        ? tasks.map(task => taskCard(task, true)).join("")
        : emptyState("No matching tasks.");

    refreshIcons();
}

/* ==========================================
   10. TASK EDITOR
========================================== */

function openTaskDialog(id = "") {
    const task = getTask(id);
    const form = $("task-form");

    if (!form || !$("task-dialog")) {
        showToast("Task editor is missing from the HTML.");
        return;
    }

    form.reset();

    $("dialog-title").textContent =
        task ? "Edit task" : "Create task";

    $("task-module").innerHTML = moduleOptions(
        task?.module || "Personal"
    );

    $("task-dependency").innerHTML = `
        <option value="">No dependency</option>

        ${state.tasks.filter(
            item => item.id !== id
        ).map(item => `
            <option value="${item.id}">
                ${escapeHTML(getModule(item.module).id)}
                · ${escapeHTML(item.title)}
            </option>
        `).join("")}
    `;

    const values = {
        "task-id": task?.id || "",
        "task-name": task?.title || "",
        "task-module": task?.module || "Personal",
        "task-type": task?.type || "Personal task",
        "task-deadline": task?.deadline || "",
        "task-max": task?.maxMarks ?? 0,
        "task-weight": task?.weight ?? 0,
        "task-grade": task?.grade ?? "",
        "task-estimate": task?.estimatedHours ?? "",
        "task-actual": task?.actualHours ?? 0,
        "task-progress": task?.progress ?? 0,
        "task-difficulty": task?.difficulty || "Medium",
        "task-priority": task?.priority || "Medium",
        "task-status": task?.status || "Not started",
        "task-dependency": task?.dependency || "",
        "task-notes": task?.notes || "",
        "task-subtasks": task?.subtasks.map(
            item => item.title
        ).join("\n") || ""
    };

    Object.entries(values).forEach(([key, value]) => {
        if ($(key)) $(key).value = value;
    });

    $("task-dialog").showModal();
    refreshIcons();
}

function closeTaskDialog() {
    $("task-dialog")?.close();
}

function saveTaskForm(event) {
    event.preventDefault();

    const value = id => $(id).value;
    const existing = getTask(value("task-id"));

    const title = value("task-name").trim();
    const maxMarks = Number(value("task-max"));
    const weight = Number(value("task-weight"));

    const grade = value("task-grade") === ""
        ? null
        : Number(value("task-grade"));

    if (!title) {
        showToast("Enter a task name.");
        return;
    }

    if (
        !Number.isFinite(maxMarks) ||
        maxMarks < 0 ||
        !Number.isFinite(weight) ||
        weight < 0 ||
        weight > 100
    ) {
        alert("Enter valid marks and assessment weighting.");
        return;
    }

    if (
        grade !== null &&
        (!Number.isFinite(grade) ||
         grade < 0 ||
         grade > maxMarks ||
         maxMarks <= 0)
    ) {
        alert("Enter valid achieved marks.");
        return;
    }

    const estimatedHours = value("task-estimate") === ""
        ? null
        : Number(value("task-estimate"));

    const actualHours = Number(value("task-actual"));

    if (
        (estimatedHours !== null && estimatedHours < 0) ||
        actualHours < 0
    ) {
        alert("Study hours cannot be negative.");
        return;
    }

    let progress = Math.max(
        0,
        Math.min(100, Number(value("task-progress")))
    );

    let status = value("task-status");

    if (status === "Completed" || grade !== null) {
        status = "Completed";
        progress = 100;
    } else if (progress === 100) {
        status = "Ready for submission";
    } else if (progress > 0) {
        status = "In progress";
    } else {
        status = "Not started";
    }

    const subtasks = value("task-subtasks")
        .split("\n")
        .map(title => title.trim())
        .filter(Boolean)
        .map(title => ({
            title,
            completed: status === "Completed" ||
                (existing?.subtasks.some(
                    item => item.title === title && item.completed
                ) ?? false)
        }));

    const task = makeTask({
        id: existing?.id || createId(),
        title,
        module: value("task-module"),
        type: value("task-type"),
        deadline: value("task-deadline"),
        maxMarks,
        weight,
        grade,
        estimatedHours,
        actualHours,
        progress,
        status,
        difficulty: value("task-difficulty"),
        priority: value("task-priority"),
        dependency: value("task-dependency"),
        notes: value("task-notes"),
        subtasks,
        deadlineUnconfirmed:
            Boolean(existing?.deadlineUnconfirmed) &&
            existing.deadline === value("task-deadline")
    });

    if (existing) {
        Object.assign(existing, task);
    } else {
        state.tasks.push(task);
    }

    state.sessions = state.sessions.filter(
        session =>
            session.taskId !== task.id ||
            session.completed
    );

    saveState();
    closeTaskDialog();
    renderPage();
    showToast("Task saved.");
}

function toggleSubtask(id, index) {
    const task = getTask(id);

    if (!task || !task.subtasks[index]) return;
    if (task.status === "Completed") return;

    task.subtasks[index].completed =
        !task.subtasks[index].completed;

    task.progress = Math.round(
        task.subtasks.filter(item => item.completed).length /
        task.subtasks.length * 100
    );

    task.status = task.progress === 100
        ? "Ready for submission"
        : task.progress > 0
            ? "In progress"
            : "Not started";

    saveState();
    renderPage();
}

function markCompleted(id) {
    const task = getTask(id);
    if (!task) return;

    task.status = "Completed";
    task.progress = 100;

    task.subtasks.forEach(item => {
        item.completed = true;
    });

    state.sessions = state.sessions.filter(
        session =>
            session.taskId !== id ||
            session.completed
    );

    saveState();
    renderPage();
    showToast("Task marked as completed.");
}

function deleteTask(id) {
    if (!confirm("Delete this task and its planned sessions?")) {
        return;
    }

    state.tasks = state.tasks.filter(
        task => task.id !== id
    );

    state.sessions = state.sessions.filter(
        session => session.taskId !== id
    );

    state.studyLogs = state.studyLogs.filter(
        log => log.taskId !== id
    );

    state.tasks.forEach(task => {
        if (task.dependency === id) {
            task.dependency = "";
        }
    });

    saveState();
    renderPage();
}

/* ==========================================
   11. STUDY SCHEDULER
========================================== */

function findAvailableSlot(date, duration, sessions) {
    const settings = state.settings;

    const start = timeToMinutes(settings.preferredStart);
    const end = timeToMinutes(settings.preferredEnd);
    const dateKey = dateString(date);

    const existing = sessions.filter(
        session => session.date === dateKey
    );

    const used = existing.reduce(
        (sum, session) => sum + session.minutes,
        0
    );

    if (used + duration > settings.dailyHours * 60) {
        return null;
    }

    const blocked = [
        ...state.timetable.filter(
            item => item.day === date.getDay()
        ).map(item => ({
            start: timeToMinutes(item.start),
            end: timeToMinutes(item.end)
        })),

        ...existing.map(session => ({
            start: Math.max(
                0,
                timeToMinutes(session.start) -
                settings.breakMinutes
            ),
            end: timeToMinutes(session.start) +
                session.minutes +
                settings.breakMinutes
        }))
    ].sort((a, b) => a.start - b.start);

    let candidate = start;

    if (dateKey === dateString()) {
        const now = new Date();

        candidate = Math.max(
            candidate,
            now.getHours() * 60 + now.getMinutes() + 1
        );
    }

    for (const block of blocked) {
        if (candidate + duration <= block.start) {
            break;
        }

        if (candidate < block.end) {
            candidate = block.end;
        }
    }

    if (candidate + duration > end) return null;

    return minutesToTime(candidate);
}

function generateStudyPlan() {
    const settings = state.settings;

    const tasks = pendingTasks().filter(
        task =>
            task.deadline &&
            remainingHours(task) > 0 &&
            daysRemaining(task.deadline) >= 0
    ).sort(
        (a, b) =>
            a.deadline.localeCompare(b.deadline) ||
            priorityScore(b) - priorityScore(a)
    );

    const sessions = state.sessions.filter(
        session => session.completed
    );

    let unscheduled = 0;

    tasks.forEach(task => {
        const dependency = getTask(task.dependency);

        let minutes = Math.ceil(
            remainingHours(task) * 60
        );

        if (
            dependency &&
            dependency.status !== "Completed"
        ) {
            unscheduled += minutes;
            return;
        }

        let date = new Date();

        const bufferedDeadline = dateString(
            addDays(
                parseDate(task.deadline),
                -Math.max(0, settings.bufferDays)
            )
        );

        while (
            minutes > 0 &&
            dateString(date) <= bufferedDeadline
        ) {
            if (!settings.availableDays.includes(date.getDay())) {
                date = addDays(date, 1);
                continue;
            }

            let duration = Math.min(
                minutes,
                settings.sessionMinutes
            );

            let slot = findAvailableSlot(
                date,
                duration,
                sessions
            );

            while (!slot && duration > 15) {
                duration -= 5;

                slot = findAvailableSlot(
                    date,
                    duration,
                    sessions
                );
            }

            if (!slot) {
                date = addDays(date, 1);
                continue;
            }

            sessions.push({
                id: createId(),
                taskId: task.id,
                date: dateString(date),
                start: slot,
                minutes: duration,
                completed: false
            });

            minutes -= duration;
        }

        unscheduled += minutes;
    });

    state.sessions = sessions;

    saveState();
    renderPage();

    showToast(
        unscheduled > 0
            ? (unscheduled / 60).toFixed(1) +
              " hours could not be scheduled."
            : "Study plan generated."
    );
}

/* ==========================================
   12. SMART PLANNER PAGE
========================================== */

function renderPlanner() {
    const workload = workloadAnalysis();

    const sessions = [...state.sessions].sort(
        (a, b) =>
            a.date.localeCompare(b.date) ||
            a.start.localeCompare(b.start)
    );

    const dates = [
        ...new Set(sessions.map(session => session.date))
    ];

    $("page-content").innerHTML = `
        <section class="page">

            <div class="section-heading">
                <h2>Personalized study plan</h2>

                <div class="button-row">
                    <button class="secondary-button"
                        onclick="rescheduleMissedSessions()">
                        Reschedule missed sessions
                    </button>

                    <button class="primary-button"
                        onclick="generateStudyPlan()">
                        Generate study plan
                    </button>
                </div>
            </div>

            <div class="planner-layout">
                <div>
                    <div class="stats-grid">
                        ${statCard(
                            "Remaining estimated workload",
                            workload.total.toFixed(1) + "h"
                        )}

                        ${statCard(
                            "Scheduled sessions",
                            sessions.filter(
                                session => !session.completed
                            ).length
                        )}
                    </div>

                    <div class="section">
                        <h2>Study schedule</h2>

                        ${dates.length
                            ? dates.map(date => `
                                <h3 class="day-heading">
                                    ${formatDate(date)}
                                </h3>

                                ${sessions.filter(
                                    session => session.date === date
                                ).map(session => {
                                    const task = getTask(session.taskId);

                                    if (!task) return "";

                                    const module = getModule(task.module);

                                    return `
                                        <div class="session-card"
                                            style="border-left-color:${module.color}">

                                            <div class="session-time">
                                                ${session.start} –
                                                ${minutesToTime(
                                                    timeToMinutes(session.start) +
                                                    session.minutes
                                                )}
                                            </div>

                                            <h3>
                                                ${escapeHTML(task.title)}
                                            </h3>

                                            <p class="small muted">
                                                ${module.id}
                                                · ${session.minutes} minutes
                                                · ${session.completed
                                                    ? "Completed"
                                                    : isMissed(session)
                                                        ? "Missed"
                                                        : "Scheduled"}
                                            </p>

                                            ${!session.completed ? `
                                                <div class="button-row">
                                                    <button class="secondary-button"
                                                        onclick="rescheduleSession('${session.id}')">
                                                        Reschedule
                                                    </button>

                                                    <button class="secondary-button"
                                                        onclick="focusTask('${task.id}')">
                                                        Focus
                                                    </button>

                                                    <button class="primary-button"
                                                        onclick="completeSession('${session.id}')">
                                                        Complete
                                                    </button>
                                                </div>
                                            ` : ""}
                                        </div>
                                    `;
                                }).join("")}
                            `).join("")
                            : emptyState(
                                "Generate your study plan to begin."
                            )}
                    </div>
                </div>

                <aside>
                    <div class="panel">
                        <h3>Planning preferences</h3>

                        <p>
                            Daily availability:
                            ${state.settings.dailyHours}h
                        </p>

                        <p>
                            Session duration:
                            ${state.settings.sessionMinutes} minutes
                        </p>

                        <p>
                            Break duration:
                            ${state.settings.breakMinutes} minutes
                        </p>

                        <p>
                            Deadline buffer:
                            ${state.settings.bufferDays} days
                        </p>

                        <button class="secondary-button"
                            onclick="navigate('settings')">
                            Edit preferences
                        </button>
                    </div>

                    <div class="panel">
                        <h3>Workload analysis</h3>

                        <p>
                            Due within seven days:
                            ${workload.nextWeek.toFixed(1)}h
                        </p>

                        <p>
                            Estimated capacity:
                            ${workload.capacity.toFixed(1)}h
                        </p>

                        <span class="status
                            ${workload.overloaded
                                ? "danger" : "success"}">
                            ${workload.overloaded
                                ? "Workload overload"
                                : "Manageable workload"}
                        </span>
                    </div>

                    <div class="panel">
                        <h3>Academic timetable</h3>

                        ${state.timetable.length
                            ? state.timetable.map(item => `
                                <p class="small">
                                    ${escapeHTML(item.title)}
                                    · ${dayNames[item.day]}
                                    · ${item.start}–${item.end}
                                </p>
                            `).join("")
                            : emptyState("No timetable added.")}

                        <button class="secondary-button"
                            onclick="navigate('settings')">
                            Manage timetable
                        </button>
                    </div>
                </aside>
            </div>
        </section>
    `;
}

function isMissed(session) {
    if (session.completed) return false;

    const end = new Date(
        session.date + "T" + session.start + ":00"
    );

    end.setMinutes(
        end.getMinutes() + session.minutes
    );

    return end < new Date();
}

function recordStudy(taskId, minutes) {
    const task = getTask(taskId);

    if (task) {
        task.actualHours += minutes / 60;

        if (task.status === "Not started") {
            task.status = "In progress";
        }
    }

    state.studyLogs.push({
        id: createId(),
        taskId: task?.id || "",
        module: task?.module || "Personal",
        title: task?.title || "General study",
        minutes,
        date: dateString()
    });
}

function completeSession(id) {
    const session = state.sessions.find(
        item => item.id === id
    );

    if (!session || session.completed) return;

    session.completed = true;

    recordStudy(
        session.taskId,
        session.minutes
    );

    saveState();
    renderPage();

    showToast("Study session recorded.");
}

function rescheduleSession(id) {
    const session = state.sessions.find(
        item => item.id === id
    );

    if (!session || session.completed) return;

    const task = getTask(session.taskId);
    if (!task) return;

    let date = new Date();

    const otherSessions = state.sessions.filter(
        item => item.id !== id
    );

    const limit = task.deadline ||
        dateString(addDays(new Date(), 30));

    while (dateString(date) < limit) {
        if (state.settings.availableDays.includes(date.getDay())) {
            const slot = findAvailableSlot(
                date,
                session.minutes,
                otherSessions
            );

            if (slot) {
                session.date = dateString(date);
                session.start = slot;

                saveState();
                renderPage();

                showToast("Session rescheduled.");
                return;
            }
        }

        date = addDays(date, 1);
    }

    showToast("No available slot before the deadline.");
}

function rescheduleMissedSessions() {
    const missed = state.sessions.filter(isMissed);

    if (!missed.length) {
        showToast("No missed sessions to reschedule.");
        return;
    }

    missed.forEach(session => {
        rescheduleSession(session.id);
    });

    renderPage();
}

/* ==========================================
   13. FOCUS STUDIO
========================================== */

let timerDuration = 25 * 60;
let timerRemaining = timerDuration;
let timerInterval = null;
let timerEnd = null;
let timerMode = "focus";
let selectedFocusTask = "";

function renderFocus() {
    $("page-content").innerHTML = `
        <section class="page">

            <div class="focus-container">
                <h2>Focus Studio</h2>

                <p class="muted">
                    Focus on one task at a time.
                </p>

                <label>
                    Study task

                    <select id="focus-task"
                        onchange="changeFocusTask(this.value)">

                        <option value="">General study</option>

                        ${pendingTasks().map(task => `
                            <option value="${task.id}">
                                ${getModule(task.module).id}
                                · ${escapeHTML(task.title)}
                            </option>
                        `).join("")}
                    </select>
                </label>

                <div class="timer-modes">
                    <button class="secondary-button"
                        onclick="setTimer(25, 'focus')">
                        Pomodoro
                    </button>

                    <button class="secondary-button"
                        onclick="setTimer(5, 'focus')">
                        Quick start
                    </button>

                    <button class="secondary-button"
                        onclick="setTimer(50, 'focus')">
                        Deep focus
                    </button>

                    <button class="secondary-button"
                        onclick="setTimer(5, 'break')">
                        Short break
                    </button>
                </div>

                <div class="timer-display" id="timer-display">
                    25:00
                </div>

                <div class="timer-controls">
                    <button class="primary-button"
                        onclick="startTimer()">
                        Start
                    </button>

                    <button class="secondary-button"
                        onclick="pauseTimer()">
                        Pause
                    </button>

                    <button class="secondary-button"
                        onclick="resetTimer()">
                        Reset
                    </button>
                </div>

                <div class="section">
                    <div class="timer-controls">
                        <button class="secondary-button"
                            onclick="customTimer()">
                            Custom timer
                        </button>

                        <button class="secondary-button"
                            onclick="toggleFocusMode()">
                            Distraction-free mode
                        </button>

                        <button class="secondary-button"
                            onclick="recordDistraction()">
                            Record distraction
                        </button>
                    </div>
                </div>

                <p class="small muted">
                    Recorded distractions: ${state.distractions}
                </p>
            </div>

            <div class="stats-grid">
                ${statCard(
                    "Total study time",
                    statistics().hours.toFixed(1) + "h"
                )}

                ${statCard(
                    "Study time in the last 7 days",
                    weeklyStudyHours().toFixed(1) + "h"
                )}
            </div>

            <div class="section panel">
                <h3>Study session history</h3>

                ${state.studyLogs.length
                    ? [...state.studyLogs].reverse().map(log => `
                        <p>
                            ${escapeHTML(log.title)}
                            · ${log.minutes} minutes
                            · ${formatDate(log.date)}
                        </p>
                    `).join("")
                    : emptyState("No recorded focus sessions.")}
            </div>
        </section>
    `;

    $("focus-task").value = selectedFocusTask;
    updateTimerDisplay();
}

function focusTask(id) {
    if (timerInterval || timerRemaining !== timerDuration) {
        showToast("Reset your timer before switching tasks.");
        navigate("focus");
        return;
    }

    selectedFocusTask = id;
    navigate("focus");
}

function changeFocusTask(id) {
    if (timerInterval || timerRemaining !== timerDuration) {
        $("focus-task").value = selectedFocusTask;
        showToast("Reset the timer before changing tasks.");
        return;
    }

    selectedFocusTask = id;
}

function updateTimerDisplay() {
    const display = $("timer-display");
    if (!display) return;

    const minutes = Math.floor(timerRemaining / 60);
    const seconds = timerRemaining % 60;

    display.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function setTimer(minutes, mode = "focus") {
    pauseTimer();

    timerDuration = minutes * 60;
    timerRemaining = timerDuration;
    timerMode = mode;

    updateTimerDisplay();
}

function customTimer() {
    const minutes = Number(
        prompt("Enter duration in minutes:", "30")
    );

    if (
        Number.isInteger(minutes) &&
        minutes >= 1 &&
        minutes <= 180
    ) {
        setTimer(minutes);
    }
}

function startTimer() {
    if (timerInterval || timerRemaining <= 0) return;

    timerEnd = Date.now() + timerRemaining * 1000;

    timerInterval = setInterval(() => {
        timerRemaining = Math.max(
            0,
            Math.ceil((timerEnd - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (timerRemaining === 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            finishTimer();
        }
    }, 250);
}

function pauseTimer() {
    if (timerInterval) {
        timerRemaining = Math.max(
            0,
            Math.ceil((timerEnd - Date.now()) / 1000)
        );
    }

    clearInterval(timerInterval);
    timerInterval = null;

    updateTimerDisplay();
}

function resetTimer() {
    pauseTimer();
    timerRemaining = timerDuration;
    updateTimerDisplay();
}

function finishTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    timerRemaining = 0;
    updateTimerDisplay();

    if (timerMode === "break") {
        showToast("Break completed.");
        return;
    }

    recordStudy(
        selectedFocusTask,
        timerDuration / 60
    );

    saveState();
    renderPage();

    showToast("Focus session completed.");
}

function toggleFocusMode() {
    document.body.classList.toggle("focus-mode");
}

function recordDistraction() {
    state.distractions++;

    saveState();
    renderFocus();
    refreshIcons();

    showToast("Distraction recorded.");
}

/* ==========================================
   14. ANALYTICS
========================================== */

function renderAnalytics() {
    const stats = statistics();
    const weeklyHours = weeklyStudyHours();

    const goalProgress = state.settings.weeklyGoal > 0
        ? Math.min(
            100,
            weeklyHours / state.settings.weeklyGoal * 100
        )
        : 0;

    $("page-content").innerHTML = `
        <section class="page">

            <h2>Academic performance</h2>

            <div class="analytics-grid">
                ${statCard(
                    "Average assessment grade",
                    stats.average === null
                        ? "—"
                        : stats.average.toFixed(2) + "%"
                )}

                ${statCard(
                    "Recorded study time",
                    stats.hours.toFixed(1) + "h"
                )}

                ${statCard(
                    "Completed assessments",
                    stats.completed
                )}

                ${statCard(
                    "Assessment completion",
                    stats.completion + "%"
                )}
            </div>

            <div class="section panel">
                <h3>Module performance</h3>

                ${modules.map(module => {
                    const data = moduleStatistics(module.id);

                    return `
                        <div class="chart-row">
                            <div class="chart-label">
                                <span>
                                    ${escapeHTML(module.name)}
                                </span>

                                <strong>
                                    ${data.average === null
                                        ? "—"
                                        : data.average.toFixed(2) + "%"}
                                </strong>
                            </div>

                            <div class="chart-track">
                                <div class="chart-bar"
                                    style="width:${data.average || 0}%;
                                    background:${module.color}">
                                </div>
                            </div>

                            <p class="small muted">
                                ${data.secured.toFixed(1)}%
                                secured towards final grade
                                · ${data.hours.toFixed(1)}h studied
                            </p>
                        </div>
                    `;
                }).join("")}
            </div>

            <div class="panel">
                <h3>Study time by module</h3>

                ${modules.map(module => {
                    const data = moduleStatistics(module.id);

                    return `
                        <div class="chart-row">
                            <div class="chart-label">
                                <span>
                                    ${escapeHTML(module.name)}
                                </span>

                                <strong>
                                    ${data.hours.toFixed(1)}h
                                </strong>
                            </div>

                            <div class="chart-track">
                                <div class="chart-bar"
                                    style="width:${
                                        stats.hours
                                            ? data.hours / stats.hours * 100
                                            : 0
                                    }%;background:${module.color}">
                                </div>
                            </div>
                        </div>
                    `;
                }).join("")}
            </div>

            <div class="panel">
                <h3>Assessment results</h3>

                ${gradedTasks().map(task => {
                    const module = getModule(task.module);

                    return `
                        <div class="chart-row">
                            <div class="chart-label">
                                <span>
                                    ${module.id}
                                    · ${escapeHTML(task.title)}
                                </span>

                                <strong>
                                    ${gradePercentage(task).toFixed(2)}%
                                </strong>
                            </div>

                            <div class="chart-track">
                                <div class="chart-bar"
                                    style="width:${gradePercentage(task)}%;
                                    background:${module.color}">
                                </div>
                            </div>
                        </div>
                    `;
                }).join("") || emptyState("No graded assessments.")}
            </div>

            <div class="panel">
                <h3>Assessment breakdown</h3>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Module</th>
                                <th>Assessment</th>
                                <th>Marks</th>
                                <th>Grade</th>
                                <th>Weight</th>
                                <th>Estimated time</th>
                                <th>Actual time</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${state.tasks.map(task => `
                                <tr>
                                    <td>${escapeHTML(task.module)}</td>

                                    <td>${escapeHTML(task.title)}</td>

                                    <td>
                                        ${task.grade ?? "—"}
                                        / ${task.maxMarks || "—"}
                                    </td>

                                    <td>
                                        ${gradePercentage(task) === null
                                            ? "—"
                                            : gradePercentage(task).toFixed(2) + "%"}
                                    </td>

                                    <td>${task.weight}%</td>

                                    <td>
                                        ${task.estimatedHours === null
                                            ? "—"
                                            : task.estimatedHours + "h"}
                                    </td>

                                    <td>
                                        ${Number(task.actualHours).toFixed(1)}h
                                    </td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>

            <div class="panel">
                <h3>Weekly productivity goal</h3>

                <p>
                    ${weeklyHours.toFixed(1)} /
                    ${state.settings.weeklyGoal} hours
                </p>

                ${progressBar(goalProgress, "#bd70d1")}

                <p class="small muted">
                    Historical test preparation is excluded from
                    weekly reports because exact dates are unknown.
                </p>
            </div>

            <div class="panel">
                <h3>Personalized study recommendations</h3>

                ${modules.map(module => {
                    const data = moduleStatistics(module.id);

                    const tests = gradedTasks().filter(
                        task =>
                            task.module === module.id &&
                            task.type === "Test"
                    );

                    const averageHours = tests.length
                        ? tests.reduce(
                            (sum, task) => sum + task.actualHours,
                            0
                        ) / tests.length
                        : null;

                    return `
                        <div class="section">
                            <strong>
                                ${escapeHTML(module.name)}
                            </strong>

                            ${averageHours !== null ? `
                                <p>
                                    Average recorded preparation:
                                    ${averageHours.toFixed(1)}
                                    hours per completed test.
                                </p>
                            ` : ""}

                            <p class="muted">
                                ${data.average === null
                                    ? "More graded assessments are needed."
                                    : data.average < state.settings.targetGrade
                                        ? "Current grade is below target. Review mistakes and prioritize practice."
                                        : "Current grade meets your target. Maintain effective revision habits."}
                            </p>
                        </div>
                    `;
                }).join("")}
            </div>
        </section>
    `;
}

/* ==========================================
   15. GROUP PROJECTS
========================================== */

function renderGroups() {
    const groupAssignments = state.tasks.filter(
        task => task.type === "Group assignment"
    );

    $("page-content").innerHTML = `
        <section class="page">

            <div class="section-heading">
                <h2>Group project workspace</h2>

                <button class="primary-button"
                    onclick="createProject()">
                    + Create project
                </button>
            </div>

            ${groupAssignments.map(
                task => taskCard(task, true)
            ).join("")}

            <div class="section">
                <h2>Project collaboration</h2>

                ${state.projects.length
                    ? state.projects.map(project => {
                        const completed = project.tasks.filter(
                            task => task.completed
                        ).length;

                        const progress = project.tasks.length
                            ? Math.round(
                                completed / project.tasks.length * 100
                            )
                            : 0;

                        return `
                            <div class="panel">
                                <h3>${escapeHTML(project.name)}</h3>

                                <p class="small muted">
                                    ${project.members.length} members
                                    · ${progress}% complete
                                </p>

                                ${progressBar(progress, "#bd70d1")}

                                <div class="section">
                                    <h3>Group members</h3>

                                    ${project.members.map(member => `
                                        <p>
                                            ${escapeHTML(member)}
                                            · ${project.tasks.filter(
                                                task => task.member === member
                                            ).length} assigned
                                            · ${project.tasks.filter(
                                                task =>
                                                    task.member === member &&
                                                    task.completed
                                            ).length} completed
                                        </p>
                                    `).join("")}

                                    <button class="secondary-button"
                                        onclick="addProjectMember('${project.id}')">
                                        + Add member
                                    </button>
                                </div>

                                <div class="section">
                                    <h3>Project tasks</h3>

                                    ${project.tasks.map((task, index) => `
                                        <label class="checkbox-label">
                                            <input type="checkbox"
                                                ${task.completed ? "checked" : ""}
                                                onchange="toggleProjectTask(
                                                    '${project.id}', ${index}
                                                )">

                                            ${escapeHTML(task.title)}
                                            — ${escapeHTML(task.member)}
                                        </label>
                                    `).join("")}

                                    <button class="secondary-button"
                                        onclick="addProjectTask('${project.id}')">
                                        + Assign task
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join("")
                    : emptyState("No shared projects created.")}
            </div>
        </section>
    `;
}

function createProject() {
    const name = prompt("Enter project name:");
    if (!name?.trim()) return;

    state.projects.push({
        id: createId(),
        name: name.trim(),
        members: [],
        tasks: []
    });

    saveState();
    renderPage();
}

function addProjectMember(id) {
    const project = state.projects.find(
        item => item.id === id
    );

    if (!project) return;

    const member = prompt("Enter group member's name:");
    if (!member?.trim()) return;

    if (!project.members.includes(member.trim())) {
        project.members.push(member.trim());
    }

    saveState();
    renderPage();
}

function addProjectTask(id) {
    const project = state.projects.find(
        item => item.id === id
    );

    if (!project) return;

    if (!project.members.length) {
        showToast("Add a group member first.");
        return;
    }

    const title = prompt("Enter task name:");
    if (!title?.trim()) return;

    const member = prompt(
        "Assign to one of these members:\n" +
        project.members.join("\n")
    );

    if (!project.members.includes(member)) {
        showToast("Select an existing group member.");
        return;
    }

    project.tasks.push({
        title: title.trim(),
        member,
        completed: false
    });

    saveState();
    renderPage();
}

function toggleProjectTask(id, index) {
    const project = state.projects.find(
        item => item.id === id
    );

    if (!project || !project.tasks[index]) return;

    project.tasks[index].completed =
        !project.tasks[index].completed;

    saveState();
    renderPage();
}

/* ==========================================
   16. PROFESSOR WORKSPACE
========================================== */

function renderStaff() {
    const pending = state.staffTasks.filter(
        task => !task.completed
    );

    $("page-content").innerHTML = `
        <section class="page">

            <div class="section-heading">
                <h2>Teaching and administrative workload</h2>

                <button class="primary-button"
                    onclick="createStaffTask()">
                    + Create staff task
                </button>
            </div>

            <div class="stats-grid">
                ${statCard(
                    "Pending marking tasks",
                    pending.filter(
                        task => task.type === "Marking"
                    ).length
                )}

                ${statCard(
                    "Lecture preparation",
                    pending.filter(
                        task => task.type === "Lecture preparation"
                    ).length
                )}

                ${statCard(
                    "Administrative tasks",
                    pending.filter(
                        task => task.type === "Administration"
                    ).length
                )}

                ${statCard(
                    "Remaining staff workload",
                    pending.reduce(
                        (sum, task) => sum + task.hours,
                        0
                    ).toFixed(1) + "h"
                )}
            </div>

            <div class="section">
                ${state.staffTasks.length
                    ? state.staffTasks.map(task => `
                        <div class="panel">
                            <label class="checkbox-label">
                                <input type="checkbox"
                                    ${task.completed ? "checked" : ""}
                                    onchange="toggleStaffTask('${task.id}')">

                                ${escapeHTML(task.title)}
                            </label>

                            <p class="small muted">
                                ${escapeHTML(task.type)}
                                · ${task.hours} hours
                                · Due ${formatDate(task.deadline)}
                            </p>
                        </div>
                    `).join("")
                    : emptyState("No staff tasks available.")}
            </div>
        </section>
    `;
}

function createStaffTask() {
    const title = prompt("Enter staff task name:");
    if (!title?.trim()) return;

    const type = prompt(
        "Enter task type:\n" +
        "Marking\nLecture preparation\nAdministration"
    );

    if (![
        "Marking",
        "Lecture preparation",
        "Administration"
    ].includes(type)) {
        showToast("Invalid task type.");
        return;
    }

    const hours = Number(
        prompt("Estimated hours:", "1")
    );

    if (!Number.isFinite(hours) || hours <= 0) return;

    const deadline = prompt(
        "Deadline (YYYY-MM-DD):",
        dateString()
    );

    if (
        !deadline ||
        !/^\d{4}-\d{2}-\d{2}$/.test(deadline) ||
        Number.isNaN(parseDate(deadline).getTime())
    ) {
        showToast("Invalid deadline.");
        return;
    }

    state.staffTasks.push({
        id: createId(),
        title: title.trim(),
        type,
        hours,
        deadline,
        completed: false
    });

    saveState();
    renderPage();
}

function toggleStaffTask(id) {
    const task = state.staffTasks.find(
        item => item.id === id
    );

    if (!task) return;

    task.completed = !task.completed;

    saveState();
    renderPage();
}

/* ==========================================
   17. NOTIFICATIONS
========================================== */

function renderNotifications() {
    const notifications = [];

    pendingTasks().forEach(task => {
        const risk = deadlineRisk(task);

        if (risk.className === "danger") {
            notifications.push(
                getModule(task.module).id +
                " · " + task.title +
                ": " + risk.text + "."
            );
        }

        const days = daysRemaining(task.deadline);

        if (days >= 0 && days <= 7) {
            notifications.push(
                task.title + " is due in " + days + " day(s)."
            );
        }

        const start = recommendedStart(task);

        if (
            start &&
            start <= dateString() &&
            task.status === "Not started"
        ) {
            notifications.push(
                "Recommended starting date reached for " +
                task.title + "."
            );
        }

        if (task.deadlineUnconfirmed) {
            notifications.push(
                "Confirm the submission deadline for " +
                task.title + "."
            );
        }
    });

    state.sessions.filter(isMissed).forEach(session => {
        const task = getTask(session.taskId);

        if (task) {
            notifications.push(
                "Missed study session: " + task.title + "."
            );
        }
    });

    if (workloadAnalysis().overloaded) {
        notifications.push(
            "Upcoming workload exceeds estimated availability."
        );
    }

    if ($("notification-count")) {
        $("notification-count").textContent =
            notifications.length;
    }

    if ($("notification-list")) {
        $("notification-list").innerHTML = notifications.length
            ? notifications.map(message => `
                <div class="notification-item">
                    ${escapeHTML(message)}
                </div>
            `).join("")
            : emptyState("No new notifications.");
    }
}

function toggleNotifications() {
    renderNotifications();
    $("notification-panel")?.classList.toggle("hidden");
}

/* ==========================================
   18. SETTINGS
========================================== */

function renderSettings() {
    const settings = state.settings;

    const fields = [
        ["daily-hours", "Daily study availability (hours)",
            "number", settings.dailyHours,
            'min="0.5" max="12" step="0.5"'],

        ["weekly-goal", "Weekly study goal (hours)",
            "number", settings.weeklyGoal,
            'min="1" max="84"'],

        ["session-minutes", "Study session duration (minutes)",
            "number", settings.sessionMinutes,
            'min="15" max="180"'],

        ["break-minutes", "Break duration (minutes)",
            "number", settings.breakMinutes,
            'min="0" max="60"'],

        ["preferred-start", "Preferred study starting time",
            "time", settings.preferredStart, ""],

        ["preferred-end", "Preferred study ending time",
            "time", settings.preferredEnd, ""],

        ["buffer-days", "Deadline buffer (days)",
            "number", settings.bufferDays,
            'min="0" max="14"'],

        ["target-grade", "Target grade (%)",
            "number", settings.targetGrade,
            'min="0" max="100"']
    ];

    $("page-content").innerHTML = `
        <section class="page">

            <form id="settings-form">
                <div class="panel">
                    <h2>Personal study preferences</h2>

                    <div class="form-grid">
                        ${fields.map(
                            ([id, label, type, value, attributes]) => `
                                <label>
                                    ${label}

                                    <input id="${id}"
                                        type="${type}"
                                        value="${value}"
                                        ${attributes}
                                        required>
                                </label>
                            `
                        ).join("")}
                    </div>

                    <h3>Available study days</h3>

                    ${dayNames.map((day, index) => `
                        <label class="checkbox-label">
                            <input type="checkbox"
                                class="available-day"
                                value="${index}"
                                ${settings.availableDays.includes(index)
                                    ? "checked" : ""}>

                            ${day}
                        </label>
                    `).join("")}
                </div>

                <div class="panel">
                    <h2>Accessibility</h2>

                    <label class="checkbox-label">
                        <input id="large-text"
                            type="checkbox"
                            ${settings.largeText ? "checked" : ""}>

                        Larger text
                    </label>

                    <label class="checkbox-label">
                        <input id="high-contrast"
                            type="checkbox"
                            ${settings.highContrast ? "checked" : ""}>

                        High contrast
                    </label>
                </div>

                <button type="submit" class="primary-button">
                    Save preferences
                </button>
            </form>

            <div class="section panel">
                <div class="section-heading">
                    <h2>Academic timetable</h2>

                    <button class="secondary-button"
                        onclick="addTimetableEntry()">
                        + Add class
                    </button>
                </div>

                ${state.timetable.length
                    ? state.timetable.map(item => `
                        <div class="session-card">
                            <strong>
                                ${escapeHTML(item.title)}
                            </strong>

                            <p class="small muted">
                                ${dayNames[item.day]}
                                · ${item.start}–${item.end}
                            </p>

                            <button class="secondary-button"
                                onclick="deleteTimetableEntry('${item.id}')">
                                Remove
                            </button>
                        </div>
                    `).join("")
                    : emptyState("No timetable entries added.")}
            </div>

            <div class="panel">
                <h2>Prototype data</h2>

                <p class="muted">
                    Academic information is saved locally.
                    Blackboard integration is simulated.
                </p>

                <div class="button-row">
                    <button class="secondary-button"
                        onclick="exportData()">
                        Export data
                    </button>

                    <button class="danger-button"
                        onclick="resetPrototype()">
                        Reset prototype
                    </button>
                </div>
            </div>
        </section>
    `;

    $("settings-form").addEventListener(
        "submit",
        saveSettings
    );
}

function saveSettings(event) {
    event.preventDefault();

    const start = $("preferred-start").value;
    const end = $("preferred-end").value;

    if (timeToMinutes(end) <= timeToMinutes(start)) {
        alert("Study ending time must be after starting time.");
        return;
    }

    const availableDays = [
        ...document.querySelectorAll(".available-day:checked")
    ].map(input => Number(input.value));

    if (!availableDays.length) {
        alert("Select at least one available study day.");
        return;
    }

    state.settings = {
        dailyHours: Number($("daily-hours").value),
        weeklyGoal: Number($("weekly-goal").value),
        sessionMinutes: Number($("session-minutes").value),
        breakMinutes: Number($("break-minutes").value),
        bufferDays: Number($("buffer-days").value),
        preferredStart: start,
        preferredEnd: end,
        availableDays,
        targetGrade: Number($("target-grade").value),
        largeText: $("large-text").checked,
        highContrast: $("high-contrast").checked
    };

    saveState();
    applyAccessibility();
    renderPage();

    showToast("Preferences saved. Regenerate your study plan.");
}

function addTimetableEntry() {
    const title = prompt("Class or lecture name:");
    if (!title?.trim()) return;

    const dayInput = prompt(
        "Enter day:\n" + dayNames.join(", ")
    );

    if (!dayInput) return;

    const day = dayNames.findIndex(
        name =>
            name.toLowerCase() ===
            dayInput.trim().toLowerCase()
    );

    if (day === -1) {
        showToast("Invalid day.");
        return;
    }

    const start = prompt("Starting time (HH:MM):", "09:00");
    const end = prompt("Ending time (HH:MM):", "11:00");

    const pattern = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (
        !start ||
        !end ||
        !pattern.test(start) ||
        !pattern.test(end) ||
        timeToMinutes(end) <= timeToMinutes(start)
    ) {
        showToast("Invalid class times.");
        return;
    }

    const conflict = state.timetable.some(item =>
        item.day === day &&
        timeToMinutes(start) < timeToMinutes(item.end) &&
        timeToMinutes(end) > timeToMinutes(item.start)
    );

    if (conflict) {
        showToast("This class conflicts with another class.");
        return;
    }

    state.timetable.push({
        id: createId(),
        title: title.trim(),
        day,
        start,
        end
    });

    saveState();
    renderPage();

    showToast("Class added. Regenerate your study plan.");
}

function deleteTimetableEntry(id) {
    state.timetable = state.timetable.filter(
        item => item.id !== id
    );

    saveState();
    renderPage();
}

function applyAccessibility() {
    document.body.classList.toggle(
        "large-text",
        state.settings.largeText
    );

    document.body.classList.toggle(
        "high-contrast",
        state.settings.highContrast
    );
}

function exportData() {
    const blob = new Blob(
        [JSON.stringify(state, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "just-in-time-data.json";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function resetPrototype() {
    if (!confirm(
        "Reset all changes and restore the original academic data?"
    )) {
        return;
    }

    pauseTimer();

    timerDuration = 25 * 60;
    timerRemaining = timerDuration;
    selectedFocusTask = "";
    timerMode = "focus";

    state = clone(defaultState);

    saveState();
    applyAccessibility();
    navigate("overview");

    showToast("Original academic data restored.");
}

/* ==========================================
   19. INITIALIZATION
========================================== */

function initializeApplication() {
    document.querySelectorAll(".nav-item").forEach(button => {
        button.addEventListener("click", () => {
            navigate(button.dataset.page);
        });
    });

    if ($("task-form")) {
        $("task-form").addEventListener(
            "submit",
            saveTaskForm
        );
    }

    applyAccessibility();
    renderPage();

    setInterval(renderNotifications, 60000);
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeApplication
    );
} else {
    initializeApplication();
}
