const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

let tasks = [];

function renderTasks() {
    taskList.innerHTML = '';  // Clear the list first
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;

        // Create Delete Button
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => {
            tasks.splice(index, 1);  // Remove task from the array
            renderTasks();  // Re-render the list
        };

        // Create Edit Button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.onclick = () => {
            const newTask = prompt('Edit your task:', task);
            if (newTask && newTask !== task) {
                tasks[index] = newTask;  // Update the task in the array
                renderTasks();  // Re-render the list
            }
        };

        // Append the buttons to the list item
        li.appendChild(editButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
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
