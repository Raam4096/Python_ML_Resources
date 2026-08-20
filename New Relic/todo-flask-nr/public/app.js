// Todo App Frontend Logic

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todosList = document.getElementById('todos-list');
const healthStatus = document.getElementById('health-status');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');

// API Base URL
const API_BASE = '/api';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    checkHealth();
    
    // Set up event listeners
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    // Check health and load todos periodically
    setInterval(checkHealth, 10000);
    setInterval(loadTodos, 5000);
});

/**
 * Check server health
 */
async function checkHealth() {
    try {
        const response = await fetch(`${API_BASE}/health`);
        const data = await response.json();
        
        if (data.ok) {
            healthStatus.classList.remove('error', 'loading');
            healthStatus.classList.add('healthy');
            healthStatus.textContent = '✓ Server is healthy';
        }
    } catch (error) {
        console.error('Health check failed:', error);
        healthStatus.classList.remove('healthy', 'loading');
        healthStatus.classList.add('error');
        healthStatus.textContent = '✗ Server is offline';
    }
}

/**
 * Load all todos from the server
 */
async function loadTodos() {
    try {
        const response = await fetch(`${API_BASE}/todos`);
        if (!response.ok) throw new Error('Failed to load todos');
        
        const todos = await response.json();
        renderTodos(todos);
        updateStats(todos);
    } catch (error) {
        console.error('Error loading todos:', error);
        todosList.innerHTML = '<li class="error">Failed to load todos</li>';
    }
}

/**
 * Add a new todo
 */
async function addTodo() {
    const title = todoInput.value.trim();
    
    if (!title) {
        alert('Please enter a todo title');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/todos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });

        if (!response.ok) throw new Error('Failed to add todo');
        
        todoInput.value = '';
        loadTodos();
    } catch (error) {
        console.error('Error adding todo:', error);
        alert('Failed to add todo');
    }
}

/**
 * Toggle todo completion status
 */
async function toggleTodo(id, currentStatus) {
    try {
        const response = await fetch(`${API_BASE}/todos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !currentStatus })
        });

        if (!response.ok) throw new Error('Failed to update todo');
        
        loadTodos();
    } catch (error) {
        console.error('Error toggling todo:', error);
    }
}

/**
 * Delete a todo
 */
async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/todos/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Failed to delete todo');
        
        loadTodos();
    } catch (error) {
        console.error('Error deleting todo:', error);
    }
}

/**
 * Render todos to the DOM
 */
function renderTodos(todos) {
    if (todos.length === 0) {
        todosList.innerHTML = '<li class="empty">No todos yet. Add one to get started!</li>';
        return;
    }

    todosList.innerHTML = todos.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}">
            <div class="todo-content">
                <input 
                    type="checkbox" 
                    class="todo-checkbox"
                    ${todo.completed ? 'checked' : ''}
                    onchange="toggleTodo(${todo.id}, ${todo.completed})"
                />
                <span class="todo-title">${escapeHtml(todo.title)}</span>
            </div>
            <button 
                class="delete-btn"
                onclick="deleteTodo(${todo.id})"
                title="Delete todo"
            >
                🗑️
            </button>
        </li>
    `).join('');
}

/**
 * Update stats display
 */
function updateStats(todos) {
    totalCount.textContent = todos.length;
    completedCount.textContent = todos.filter(t => t.completed).length;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
