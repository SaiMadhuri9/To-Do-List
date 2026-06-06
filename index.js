let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const darkModeBtn =
    document.getElementById("darkModeBtn");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskStats = document.getElementById("taskStats");
const emptyMessage = document.getElementById("emptyMessage");
const clearAllBtn = document.getElementById("clearAllBtn");

// Current Date
const currentDate = document.getElementById("currentDate");
currentDate.textContent = new Date().toDateString();


// Update Task Stats
function updateTaskStats() {
    const totalTasks = taskList.children.length;
    const completedTasks = document.querySelectorAll(".completed").length;
    const pendingTasks = totalTasks - completedTasks;

    taskStats.textContent =
        `Pending: ${pendingTasks} | Completed: ${completedTasks}`;
}


// Empty Message
function updateEmptyMessage() {
    emptyMessage.style.display =
        taskList.children.length === 0 ? "block" : "none";
}


// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Create Task
function createTask(task) {

    const li = document.createElement("li");

    // Task Text
    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    const taskTime = document.createElement("small");
taskTime.textContent = `Added: ${task.createdAt}`;


    if (task.completed) {
        taskText.classList.add("completed");
    }

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️ Edit";
    editBtn.classList.add("edit-btn");

    editBtn.addEventListener("click", function () {

        const newTask =
            prompt("Edit your task:", task.text);

        if (newTask !== null && newTask.trim() !== "") {

            task.text = newTask.trim();
            taskText.textContent = task.text;

            saveTasks();
        }
    });

    // Complete Button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔️ Complete";
    completeBtn.classList.add("complete-btn");

    completeBtn.addEventListener("click", function () {

        task.completed = !task.completed;

        taskText.classList.toggle("completed");

        saveTasks();
        updateTaskStats();
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️ Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {

        const confirmDelete =
            confirm("Are you sure you want to delete this task?");

        if (confirmDelete) {

            tasks = tasks.filter(t => t !== task);

            li.remove();

            saveTasks();
            updateTaskStats();
            updateEmptyMessage();
        }
    });

    // Add Elements
    const taskInfo = document.createElement("div");

taskInfo.appendChild(taskText);
taskInfo.appendChild(document.createElement("br"));
taskInfo.appendChild(taskTime);

li.appendChild(taskInfo);
    li.appendChild(editBtn);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    updateTaskStats();
    updateEmptyMessage();
}


// Add Task
addBtn.addEventListener("click", function () {

    const taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        text: taskValue,
        completed: false,
        createdAt: new Date().toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
})
    };

    tasks.push(task);

    saveTasks();
    createTask(task);

    taskInput.value = "";
    taskInput.focus();
});


// Enter Key Support
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addBtn.click();
    }
});


// Clear All
clearAllBtn.addEventListener("click", function () {

    if (confirm("Delete all tasks?")) {

        tasks = [];

        taskList.innerHTML = "";

        saveTasks();
        updateTaskStats();
        updateEmptyMessage();
    }
});


// Load Saved Tasks
tasks.forEach(task => {
    createTask(task);
});

updateTaskStats();
updateEmptyMessage();
searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const allTasks = taskList.querySelectorAll("li");

    allTasks.forEach(function(task) {

        const taskName =
            task.querySelector("span").textContent.toLowerCase();

        if (taskName.includes(searchText)) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }

    });

});

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark-mode")
    );

});
if (localStorage.getItem("darkMode") === "true") {

    document.body.classList.add("dark-mode");

}