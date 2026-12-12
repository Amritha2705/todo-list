
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks from Local Storage
// Current task filter
let currentFilter = "all";
// Search keyword
let searchText = "";

// Get saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task statistics
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
    // Calculate task progress
const percentage = total === 0
? 0
: Math.round((completed / total) * 100);

document.getElementById("progressPercentage").textContent =
percentage + "%";

document.getElementById("progressFill").style.width =
percentage + "%";

}

// Display tasks on the webpage
function displayTasks() {

    taskList.innerHTML = "";
    // Show message when no tasks are available
if (tasks.length === 0) {
    taskList.innerHTML = "<p class='empty-message'>No tasks yet! Add your first task. 😊</p>";
    updateStats();
    return;
}
    updateStats();

    tasks.forEach(function(task, index) {
        // Search filter
if (!task.text.toLowerCase().includes(searchText.toLowerCase())) {
    return;
}

        // Filter tasks
        if (currentFilter === "pending" && task.completed) {
            return;
        }
    
        if (currentFilter === "completed" && !task.completed) {
            return;
        }

        const li = document.createElement("li");
        // Add completed class
if (task.completed) {
    li.classList.add("completed-task");
}

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Task text
        const span = document.createElement("span");
        span.textContent = task.text;
        // Display creation date
const dateLabel = document.createElement("small");

dateLabel.textContent = "Created: " + (task.createdAt || "Previously added");

dateLabel.className = "task-date";
        // Display task priority
const priority = document.createElement("span");

priority.textContent = task.priority || "Medium";

priority.className = "priority-label " + (task.priority || "Medium").toLowerCase();

        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "#64748b";
        }

        
// Checkbox event
checkbox.addEventListener("change", function() {

    tasks[index].completed = checkbox.checked;

    if (checkbox.checked) {
        alert("Great job! Task completed 🎉");
    } else {
        alert("Task marked as pending.");
    }

    saveTasks();
    displayTasks();

});


        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";


// Edit task
editBtn.addEventListener("click", function() {

    // Edit task name
    const newTask = prompt("Edit task:", task.text);

    if (newTask === null || newTask.trim() === "") {
        return;
    }

    // Edit task priority
    const newPriority = prompt(
        "Enter priority: High, Medium or Low",
        task.priority || "Medium"
    );

    if (newPriority === null) {
        return;
    }

    const validPriority = ["high", "medium", "low"];

    if (!validPriority.includes(newPriority.trim().toLowerCase())) {
        alert("Please enter High, Medium or Low!");
        return;
    }

    tasks[index].text = newTask.trim();

    tasks[index].priority =
        newPriority.trim().charAt(0).toUpperCase() +
        newPriority.trim().slice(1).toLowerCase();

    saveTasks();
    displayTasks();

});


        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            if (confirm("Delete this task?")) {
                tasks.splice(index, 1);
                saveTasks();
                displayTasks();
            }

        });

        // Add elements
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(priority);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        li.appendChild(dateLabel);

        taskList.appendChild(li);

    });
// Show message when no matching tasks are found
if (taskList.children.length === 0) {
    taskList.innerHTML = "<p class='empty-message'>No matching tasks found!</p>";
}
}

// Add new task
function addTask() {

    const taskText = taskInput.value.trim();
    const taskPriority = document.getElementById("taskPriority").value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        text: taskText,
        completed: false,
        priority: taskPriority,
        createdAt: new Date().toLocaleDateString("en-IN")
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";

}

// Add button event
addTaskBtn.addEventListener("click", addTask);

// Display previously saved tasks
displayTasks();




// Filter button functionality
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Refresh task list
        displayTasks();

    });

});

// Clear all tasks
const clearAllBtn = document.getElementById("clearAllBtn");

clearAllBtn.addEventListener("click", function() {

    if (tasks.length === 0) {
        alert("There are no tasks to clear!");
        return;
    }

    const confirmClear = confirm("Are you sure you want to delete all tasks?");

    if (confirmClear) {
        tasks = [];

        saveTasks();
        displayTasks();
    }

});
// Display current date and time
function updateDateTime() {

    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("currentDate").textContent = date;

    document.getElementById("currentTime").textContent = time;

}

// Update immediately
updateDateTime();

// Update every second
setInterval(updateDateTime, 1000);
// Search functionality
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    searchText = searchInput.value;

    displayTasks();

});
const clearSearchBtn = document.getElementById("clearSearchBtn");

clearSearchBtn.addEventListener("click", function() {
    searchInput.value = "";
    searchText = "";
    displayTasks();
});