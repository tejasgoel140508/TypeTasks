import { addTask, advanceTask, countByStatus, deleteTask, filterByStatus, } from "./model.js";
let tasks = [];
let currentFilter = "all";
const taskForm = document.getElementById("task-form");
const taskTitleInput = document.getElementById("task-title-input");
const taskListElement = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter-btn");
function isTaskStatus(status) {
    return status === "todo" || status === "in-progress" || status === "done";
}
function render() {
    taskListElement.replaceChildren();
    const visibleTasks = currentFilter === "all" ? tasks : filterByStatus(tasks, currentFilter);
    visibleTasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = "task-item";
        const taskCopy = document.createElement("div");
        taskCopy.className = "task-copy";
        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;
        const badge = document.createElement("span");
        badge.className = `status-badge ${task.status}`;
        badge.textContent = task.status === "in-progress" ? "In progress" : task.status;
        taskCopy.append(title, badge);
        item.append(taskCopy);
        const actions = document.createElement("div");
        actions.className = "task-actions";
        if (task.status !== "done") {
            const advanceButton = document.createElement("button");
            advanceButton.className = "action-btn advance-btn";
            advanceButton.type = "button";
            advanceButton.dataset.id = String(task.id);
            advanceButton.textContent = task.status === "todo" ? "Start" : "Finish";
            advanceButton.setAttribute("aria-label", `${task.status === "todo" ? "Start" : "Finish"} ${task.title}`);
            actions.append(advanceButton);
        }
        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.type = "button";
        deleteButton.dataset.id = String(task.id);
        deleteButton.textContent = "Remove";
        deleteButton.setAttribute("aria-label", `Remove ${task.title}`);
        actions.append(deleteButton);
        item.append(actions);
        taskListElement.append(item);
    });
    const total = tasks.length;
    taskCount.textContent = `${total} ${total === 1 ? "task" : "tasks"}`;
    emptyState.hidden = visibleTasks.length > 0;
    emptyState.textContent =
        total === 0
            ? "Nothing on your list yet. Add one small thing to get started."
            : `No ${currentFilter === "all" ? "" : `${currentFilter} `}tasks here. Try another view.`;
    filterButtons.forEach((button) => {
        const isActive = button.dataset.status === currentFilter;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
        const status = button.dataset.status;
        const countElement = button.querySelector(".filter-count");
        if (countElement && isTaskStatus(status)) {
            countElement.textContent = String(countByStatus(tasks, status));
        }
        else if (countElement && status === "all") {
            countElement.textContent = String(total);
        }
    });
}
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = taskTitleInput.value.trim();
    if (!title)
        return;
    tasks = addTask(tasks, title);
    taskTitleInput.value = "";
    currentFilter = "all";
    taskTitleInput.focus();
    render();
});
taskListElement.addEventListener("click", (event) => {
    if (!(event.target instanceof Element))
        return;
    const button = event.target.closest("button[data-id]");
    if (!button)
        return;
    const taskId = Number(button.dataset.id);
    if (!Number.isInteger(taskId))
        return;
    if (button.classList.contains("advance-btn")) {
        tasks = advanceTask(tasks, taskId);
    }
    else if (button.classList.contains("delete-btn")) {
        tasks = deleteTask(tasks, taskId);
    }
    render();
});
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const status = button.dataset.status;
        if (status === "all" || isTaskStatus(status)) {
            currentFilter = status;
            render();
        }
    });
});
render();
//# sourceMappingURL=app.js.map