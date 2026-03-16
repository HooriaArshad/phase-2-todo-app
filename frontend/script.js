// Todo App with Maroon Theme using API
class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.apiBase = 'http://127.0.0.1:8000/api';
        this.init();
    }

    async init() {
        await this.loadTodos();
        this.bindEvents();
    }

    bindEvents() {
        // Form submission
        document.getElementById('todo-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.addTodo();
        });

        // Input focus events for maroon theme enhancement
        const todoInput = document.getElementById('todo-input');
        todoInput.addEventListener('focus', () => {
            todoInput.style.borderColor = '#a60000';
            todoInput.style.boxShadow = '0 0 0 3px rgba(166, 0, 0, 0.2)';
        });

        todoInput.addEventListener('blur', () => {
            todoInput.style.borderColor = '#404040';
            todoInput.style.boxShadow = 'none';
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Clear completed button
        document.getElementById('clear-completed').addEventListener('click', async () => {
            await this.clearCompleted();
        });
    }

    async loadTodos() {
        try {
            const response = await fetch(`${this.apiBase}/tasks`);
            if (response.ok) {
                this.todos = await response.json();
                this.render();
            } else {
                console.error('Failed to load todos:', response.status);
                // Fallback: show empty array
                this.todos = [];
                this.render();
            }
        } catch (error) {
            console.error('Error loading todos:', error);
            // Fallback: show empty array
            this.todos = [];
            this.render();
        }
    }

    async addTodo() {
        const input = document.getElementById('todo-input');
        const text = input.value.trim();

        if (text) {
            try {
                const response = await fetch(`${this.apiBase}/tasks`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ title: text })
                });

                if (response.ok) {
                    const newTodo = await response.json();
                    this.todos.unshift(newTodo);
                    this.render();

                    // Clear input
                    input.value = '';
                    input.focus();
                } else {
                    console.error('Failed to add todo:', response.status);
                }
            } catch (error) {
                console.error('Error adding todo:', error);
            }
        }
    }

    async toggleTodo(id) {
        try {
            const todo = this.todos.find(t => t.id === id);
            if (todo) {
                const response = await fetch(`${this.apiBase}/tasks/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        title: todo.title || todo.text,
                        completed: !todo.completed
                    })
                });

                if (response.ok) {
                    const updatedTodo = await response.json();
                    this.todos = this.todos.map(t =>
                        t.id === id ? updatedTodo : t
                    );
                    this.render();
                } else {
                    console.error('Failed to toggle todo:', response.status);
                }
            }
        } catch (error) {
            console.error('Error toggling todo:', error);
        }
    }

    async editTodo(id, newText) {
        if (newText.trim()) {
            try {
                const response = await fetch(`${this.apiBase}/tasks/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ title: newText.trim() })
                });

                if (response.ok) {
                    const updatedTodo = await response.json();
                    this.todos = this.todos.map(t =>
                        t.id === id ? updatedTodo : t
                    );
                    this.render();
                } else {
                    console.error('Failed to edit todo:', response.status);
                }
            } catch (error) {
                console.error('Error editing todo:', error);
            }
        }
    }

    async deleteTodo(id) {
        try {
            const response = await fetch(`${this.apiBase}/tasks/${id}`, {
                method: 'DELETE'
            });

            if (response.ok || response.status === 204) {
                this.todos = this.todos.filter(t => t.id !== id);
                this.render();
            } else {
                console.error('Failed to delete todo:', response.status);
            }
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;

        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });

        this.render();
    }

    async clearCompleted() {
        const completedIds = this.todos.filter(todo => todo.completed).map(todo => todo.id);

        for (const id of completedIds) {
            await this.deleteTodo(id);
        }
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }

    render() {
        this.renderTodoList();
        this.renderStats();
    }

    renderTodoList() {
        const todoList = document.getElementById('todo-list');
        const emptyState = document.getElementById('empty-state');
        const filteredTodos = this.getFilteredTodos();

        if (filteredTodos.length === 0) {
            todoList.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        todoList.innerHTML = '';

        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.dataset.id = todo.id;

            li.innerHTML = `
                <div class="todo-checkbox ${todo.completed ? 'checked' : ''}"
                     onclick="todoApp.toggleTodo(${todo.id})"></div>
                <span class="todo-text">${this.escapeHtml(todo.title || todo.text)}</span>
                <div class="todo-actions">
                    <button class="edit-btn" onclick="todoApp.showEditModal(${todo.id}, '${this.escapeHtml(todo.title || todo.text)}')">Edit</button>
                    <button class="delete-btn" onclick="todoApp.deleteTodo(${todo.id})">Delete</button>
                </div>
            `;

            // Add animation for new items
            if (!todo.completed) {
                li.style.animation = 'none';
                setTimeout(() => {
                    li.style.animation = 'slideIn 0.4s ease';
                }, 10);
            }

            todoList.appendChild(li);
        });
    }

    showEditModal(id, currentText) {
        const newText = prompt('Edit your task:', currentText);
        if (newText !== null) {
            this.editTodo(id, newText);
        }
    }

    renderStats() {
        const totalTodos = this.todos.length;
        const completedTodos = this.todos.filter(todo => todo.completed).length;
        const activeTodos = totalTodos - completedTodos;

        document.getElementById('task-count').textContent =
            `${activeTodos} active, ${completedTodos} completed of ${totalTodos} total`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.todoApp = new TodoApp();
});

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    window.todoApp = new TodoApp();
});