const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

let tasks = [];

// Function to render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => {
            console.log(`Deleting task: ${task}`);  // Log the task being deleted
            tasks.splice(index, 1);
            renderTasks();
        };
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
    console.log('Tasks rendered:', tasks);  // Log the current tasks
}

// Function to add a new task
function addTask() {
    const task = taskInput.value.trim();
    if (task) {
        tasks.push(task);
        console.log('Adding task:', task);  // Log the task being added
        taskInput.value = '';
        renderTasks();
    }
}

addButton.addEventListener('click', addTask);
