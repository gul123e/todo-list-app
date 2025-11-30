const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
const clearBtn = document.getElementById("clearBtn");
const modeBtn = document.getElementById("modeBtn");

// Function to update "No tasks" message
function updateEmptyMessage() {
    if (list.children.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }
}

// Add Task Function
function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.innerHTML = `${text} <button onclick="deleteTask(this)">Delete</button>`;

    list.appendChild(li);
    input.value = "";

    updateEmptyMessage();
}

// Delete Task
function deleteTask(btn) {
    btn.parentElement.remove();
    updateEmptyMessage();
}

// Clear All Tasks
clearBtn.addEventListener("click", () => {
    list.innerHTML = "";
    updateEmptyMessage();
});

// Add button click
addBtn.addEventListener("click", addTask);

// Press ENTER to add task
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Toggle Dark Mode
modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    modeBtn.textContent =
        document.body.classList.contains("dark") ? "☀ Light Mode" : "🌙 Dark Mode";
});
