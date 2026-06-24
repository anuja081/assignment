const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const error = document.getElementById("error");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const filterBtns = document.querySelectorAll(".filterBtn");

let tasks = [];
let currentFilter = "all";

loadTasks();

addBtn.addEventListener("click", addTask);

searchInput.addEventListener("input", function () {
    renderTasks();
});

clearBtn.addEventListener("click", clearAllTasks);

filterBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        currentFilter = this.dataset.filter;
        renderTasks();
    });
});

function addTask() {

    let taskName = taskInput.value.trim();

    if (taskName === "") {
        error.innerText = "Please enter a task.";
        return;
    }

    error.innerText = "";

    let task = {
        id: Date.now(),
        task: taskName,
        completed: false,
        priority: priorityInput.value,
        dueDate: dueDateInput.value
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    dueDateInput.value = "";

    renderTasks();
}

function renderTasks() {

    taskList.innerHTML = "";

    let searchValue = searchInput.value.toLowerCase();

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (!task.task.toLowerCase().includes(searchValue)) {
            continue;
        }

        if (currentFilter === "completed" && !task.completed) {
            continue;
        }

        if (currentFilter === "pending" && task.completed) {
            continue;
        }

        let li = document.createElement("li");

        li.classList.add(task.priority.toLowerCase());

        if (task.completed) {
            li.classList.add("completed");
        }

        if (
            task.dueDate !== "" &&
            new Date(task.dueDate) < new Date() &&
            !task.completed
        ) {
            li.classList.add("overdue");
        }

        let taskInfo = document.createElement("div");

        taskInfo.innerHTML = `
            <h3>${task.task}</h3>
            <p>Priority: ${task.priority}</p>
            <p>Due Date: ${task.dueDate || "No date"}</p>
        `;

        let btnDiv = document.createElement("div");

        let completeBtn = document.createElement("button");
        completeBtn.innerText = task.completed ? "Undo" : "Complete";
        completeBtn.classList.add("completeBtn");

        completeBtn.addEventListener("click", function () {
            completeTask(task.id);
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.classList.add("deleteBtn");

        deleteBtn.addEventListener("click", function () {
            deleteTask(task.id);
        });

        btnDiv.appendChild(completeBtn);
        btnDiv.appendChild(deleteBtn);

        li.appendChild(taskInfo);
        li.appendChild(btnDiv);

        taskList.appendChild(li);
    }

    updateCounters();
}

function completeTask(id) {

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id === id) {

            if (tasks[i].completed) {
                tasks[i].completed = false;
            } else {
                tasks[i].completed = true;
            }

            break;
        }
    }

    saveTasks();
    renderTasks();
}

function deleteTask(id) {

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].id === id) {

            tasks.splice(i, 1);
            break;
        }
    }

    saveTasks();
    renderTasks();
}

function updateCounters() {

    let completed = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed) {
            completed++;
        }
    }

    totalTasks.innerText = tasks.length;
    completedTasks.innerText = completed;
    pendingTasks.innerText = tasks.length - completed;
}

function clearAllTasks() {

    if (tasks.length === 0) {
        alert("No tasks available.");
        return;
    }

    let confirmDelete = confirm("Delete all tasks?");

    if (confirmDelete) {
        tasks = [];

        saveTasks();
        renderTasks();
    }
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks() {

    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    renderTasks();
}