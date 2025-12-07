const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addTaskBtn');
const todoList = document.getElementById('todoList');
const button = document.getElementById('addTaskBtn');
const list = document.getElementById('todoList');

loadTasks();

button.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;

    addTask(text, false); 
    input.value = '';
    input.focus();

    saveTasks(); 
});

function addTask(text, completed) {
    const li = document.createElement('li');
    li.textContent = text;

    // If completed, apply class
    if (completed) {
        li.classList.add('completed');
    }

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        saveTasks();
    });

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✖';
    deleteBtn.classList.add('delete-btn');

    // Stop the li click event (so you don’t toggle completed)
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
}

// --- FUNCTION: Save all tasks to localStorage ---
function saveTasks() {
    const tasks = [];
    const items = list.querySelectorAll('li');

    items.forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,        
            completed: li.classList.contains('completed')
        });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (!saved) return;

    const tasks = JSON.parse(saved);

    tasks.forEach(task => {
        addTask(task.text, task.completed);
    });
}

