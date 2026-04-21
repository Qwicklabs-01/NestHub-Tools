/**
 * Simple Todo List Logic
 * Handles: LocalStorage persistence, filtering, and progress tracking
 */

document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const btnAdd = document.getElementById('btn-add');
    const todoList = document.getElementById('todo-list');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    let tasks = JSON.parse(localStorage.getItem('multi-tool-todos')) || [];
    let currentFilter = 'all';

    // 1. Core Logic
    const addTask = () => {
        const text = todoInput.value.trim();
        if (!text) return;

        const task = {
            id: Date.now(),
            text: text,
            completed: false
        };

        tasks.push(task);
        todoInput.value = '';
        saveAndRender();
    };

    const toggleTask = (id) => {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveAndRender();
    };

    const deleteTask = (id) => {
        tasks = tasks.filter(t => t.id !== id);
        saveAndRender();
    };

    const saveAndRender = () => {
        localStorage.setItem('multi-tool-todos', JSON.stringify(tasks));
        render();
    };

    // 2. Rendering logic
    const render = () => {
        todoList.innerHTML = '';
        
        const filtered = tasks.filter(t => {
            if (currentFilter === 'active') return !t.completed;
            if (currentFilter === 'completed') return t.completed;
            return true;
        });

        filtered.forEach(task => {
            const li = document.createElement('li');
            li.className = `todo-item ${task.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <div class="check-box"></div>
                <span class="todo-text">${escapeHtml(task.text)}</span>
                <button class="btn-delete"><i class="fas fa-trash"></i></button>
            `;

            li.querySelector('.check-box').onclick = () => toggleTask(task.id);
            li.querySelector('.btn-delete').onclick = (e) => {
                e.stopPropagation();
                deleteTask(task.id);
            };

            todoList.appendChild(li);
        });

        updateProgress();
    };

    const updateProgress = () => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pct = total === 0 ? 0 : (completed / total) * 100;

        progressFill.style.width = pct + '%';
        progressText.textContent = `${completed} of ${total} tasks completed`;
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // 3. Listeners
    btnAdd.addEventListener('click', addTask);
    todoInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') addTask(); });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            render();
        });
    });

    // Initial Render
    render();
});
