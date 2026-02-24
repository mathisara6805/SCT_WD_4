
function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskTop = document.createElement("div");
    taskTop.className = "task-top";

    const taskText = document.createElement("span");
    taskText.innerText = taskInput.value;

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "task-buttons";

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.onclick = function () {
        taskText.classList.toggle("completed");
    };

    const editBtn = document.createElement("button");
    editBtn.innerText = "✏";
    editBtn.onclick = function () {
        const newTask = prompt("Edit task:", taskText.innerText);
        if (newTask !== null && newTask.trim() !== "") {
            taskText.innerText = newTask;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.onclick = function () {
        li.remove();
    };

    buttonGroup.appendChild(completeBtn);
    buttonGroup.appendChild(editBtn);
    buttonGroup.appendChild(deleteBtn);

    taskTop.appendChild(taskText);
    taskTop.appendChild(buttonGroup);

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    taskInfo.innerText = taskDate.value + " " + taskTime.value;

    li.appendChild(taskTop);
    li.appendChild(taskInfo);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}