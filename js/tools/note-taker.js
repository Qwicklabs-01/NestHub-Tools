/**
 * Note Taker Logic
 * Handles: Auto-save, multi-note management, and LocalStorage persistence
 */

document.addEventListener('DOMContentLoaded', () => {
    const noteList = document.getElementById('note-list');
    const noteView = document.getElementById('note-view');
    const emptyState = document.getElementById('empty-state');
    const titleInput = document.getElementById('note-title-input');
    const bodyInput = document.getElementById('note-body-input');
    const btnNew = document.getElementById('btn-new');
    const btnDelete = document.getElementById('btn-delete');
    const saveStatus = document.getElementById('save-status');
    const updateTime = document.getElementById('update-time');

    let notes = JSON.parse(localStorage.getItem('multi-tool-notes')) || [];
    let activeNoteId = null;

    // 1. Core Actions
    const save = () => {
        localStorage.setItem('multi-tool-notes', JSON.stringify(notes));
        saveStatus.textContent = 'Saved';
        saveStatus.style.opacity = '1';
        setTimeout(() => { saveStatus.style.opacity = '0.5'; }, 1000);
    };

    const createNote = () => {
        const newNote = {
            id: Date.now(),
            title: 'Untitled Note',
            content: '',
            updatedAt: Date.now()
        };
        notes.unshift(newNote);
        save();
        selectNote(newNote.id);
        renderList();
    };

    const selectNote = (id) => {
        activeNoteId = id;
        const note = notes.find(n => n.id === id);
        if (!note) return;

        emptyState.style.display = 'none';
        noteView.style.display = 'flex';
        
        titleInput.value = note.title;
        bodyInput.value = note.content;
        updateTime.textContent = `Last updated: ${timeSince(note.updatedAt)}`;

        renderList(); // Update active class
    };

    const updateNote = () => {
        const note = notes.find(n => n.id === activeNoteId);
        if (!note) return;

        note.title = titleInput.value || 'Untitled Note';
        note.content = bodyInput.value;
        note.updatedAt = Date.now();
        
        saveStatus.textContent = 'Saving...';
        save();
        renderList(); // Update sidebar live
    };

    const deleteNote = () => {
        if (!activeNoteId) return;
        notes = notes.filter(n => n.id !== activeNoteId);
        save();
        activeNoteId = null;
        noteView.style.display = 'none';
        emptyState.style.display = 'flex';
        renderList();
    };

    // 2. Rendering
    const renderList = () => {
        noteList.innerHTML = '';
        notes.forEach(note => {
            const li = document.createElement('li');
            li.className = `note-item ${note.id === activeNoteId ? 'active' : ''}`;
            li.innerHTML = `
                <h4>${escapeHtml(note.title)}</h4>
                <p>${escapeHtml(note.content.substring(0, 40))}${note.content.length > 40 ? '...' : ''}</p>
            `;
            li.onclick = () => selectNote(note.id);
            noteList.appendChild(li);
        });
    };

    // 3. Helpers
    const timeSince = (date) => {
        const seconds = Math.floor((new Date() - date) / 1000);
        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return Math.floor(seconds / 60) + ' mins ago';
        return new Date(date).toLocaleDateString();
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // 4. Listeners
    btnNew.addEventListener('click', createNote);
    btnDelete.addEventListener('click', deleteNote);
    
    titleInput.addEventListener('input', updateNote);
    bodyInput.addEventListener('input', updateNote);

    // Initial State
    if (notes.length > 0) {
        renderList();
        // Don't auto-select to keep empty state visible or select last active? 
        // For UX, selecting the first one is often better.
        // selectNote(notes[0].id);
    } else {
        renderList();
    }
});
