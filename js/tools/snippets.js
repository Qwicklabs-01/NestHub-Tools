/**
 * Code Snippet Manager Logic
 * Handles: Auto-save, language categorization, and LocalStorage persistence
 */

document.addEventListener('DOMContentLoaded', () => {
    const snipList = document.getElementById('snippet-list');
    const editorView = document.getElementById('editor-view');
    const emptyState = document.getElementById('empty-state');
    const snipTitle = document.getElementById('snippet-title');
    const snipLang = document.getElementById('snippet-lang');
    const codeInput = document.getElementById('code-input');
    const searchInput = document.getElementById('search-snippets');

    const btnAddSnip = document.getElementById('btn-add-snip');
    const btnDelSnip = document.getElementById('btn-del-snip');
    const btnCopy = document.getElementById('btn-copy');

    let snippets = JSON.parse(localStorage.getItem('multi-tool-snippets')) || [];
    let activeSnipId = null;

    // 1. Core Logic
    const save = () => {
        localStorage.setItem('multi-tool-snippets', JSON.stringify(snippets));
    };

    const createSnippet = () => {
        const newSnip = {
            id: Date.now(),
            title: 'New Snippet',
            lang: 'javascript',
            content: '',
            updatedAt: Date.now()
        };
        snippets.unshift(newSnip);
        save();
        selectSnippet(newSnip.id);
        render();
    };

    const selectSnippet = (id) => {
        activeSnipId = id;
        const snip = snippets.find(s => s.id === id);
        if (!snip) return;

        emptyState.style.display = 'none';
        editorView.style.display = 'flex';
        
        snipTitle.value = snip.title;
        snipLang.value = snip.lang;
        codeInput.value = snip.content;

        render(); // Update active highlights
    };

    const updateSnippet = () => {
        const snip = snippets.find(s => s.id === activeSnipId);
        if (!snip) return;

        snip.title = snipTitle.value || 'Untitled Snippet';
        snip.lang = snipLang.value;
        snip.content = codeInput.value;
        snip.updatedAt = Date.now();
        
        save();
        render(); // Update sidebar live
    };

    const deleteSnippet = () => {
        if (!activeSnipId) return;
        if (!confirm('Are you sure you want to delete this snippet?')) return;
        
        snippets = snippets.filter(s => s.id !== activeSnipId);
        save();
        activeSnipId = null;
        editorView.style.display = 'none';
        emptyState.style.display = 'flex';
        render();
    };

    // 2. Rendering
    const render = () => {
        const query = searchInput.value.toLowerCase();
        snipList.innerHTML = '';
        
        const filtered = snippets.filter(s => 
            s.title.toLowerCase().includes(query) || 
            s.lang.toLowerCase().includes(query)
        );

        filtered.forEach(s => {
            const li = document.createElement('li');
            li.className = `snippet-item ${s.id === activeSnipId ? 'active' : ''}`;
            li.innerHTML = `
                <span class="lang-badge">${s.lang}</span>
                <h4>${escapeHtml(s.title)}</h4>
            `;
            li.onclick = () => selectSnippet(s.id);
            snipList.appendChild(li);
        });
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // 3. Listeners
    btnAddSnip.addEventListener('click', createSnippet);
    btnDelSnip.addEventListener('click', deleteSnippet);
    searchInput.addEventListener('input', render);

    snipTitle.addEventListener('input', updateSnippet);
    snipLang.addEventListener('change', updateSnippet);
    codeInput.addEventListener('input', updateSnippet);

    btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(codeInput.value).then(() => {
            const originalText = btnCopy.textContent;
            btnCopy.textContent = 'COPIED!';
            setTimeout(() => { btnCopy.textContent = originalText; }, 2000);
        });
    });

    // Initial State
    render();
});
