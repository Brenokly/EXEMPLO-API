// app.js
const API_URL = 'http://localhost:8080/api/tasks';

document.addEventListener('DOMContentLoaded', loadTasks);

async function loadTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = `task ${task.completed ? 'completed' : ''}`;
        div.innerHTML = `
            <span onclick="toggleTask(${task.id}, ${task.completed})" style="cursor:pointer; flex-grow: 1;">
                ${task.title}
            </span>
            <button onclick="deleteTask(${task.id})">Deletar</button>
        `;
        taskList.appendChild(div);
    });
}

async function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    if (!title) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title, completed: false })
    });

    document.getElementById('taskTitle').value = '';
    loadTasks();
}

async function toggleTask(id, currentStatus) {
    await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !currentStatus })
    });
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadTasks();
}
