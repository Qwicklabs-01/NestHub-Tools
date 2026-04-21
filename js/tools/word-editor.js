/**
 * Word Editor Tool Logic
 * Handles: Rich text formatting, Word/Char count, Exports
 */

document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');
    const toolbar = document.getElementById('editor-toolbar');
    const wordCountDisplay = document.getElementById('word-count');
    const charCountDisplay = document.getElementById('char-count');
    const headerSelect = document.getElementById('header-select');

    // 1. Toolbar Command Execution
    toolbar.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn || !btn.dataset.command) return;

        const command = btn.dataset.command;
        document.execCommand(command, false, null);
        editor.focus();
        updateToolbarState();
    });

    // 2. Header Selection
    headerSelect.addEventListener('change', (e) => {
        const value = e.target.value;
        document.execCommand('formatBlock', false, value);
        editor.focus();
    });

    // 3. Stats Tracking (Word & Char Count)
    const updateStats = () => {
        const text = editor.innerText || '';
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const chars = text.length;

        wordCountDisplay.textContent = `Words: ${words}`;
        charCountDisplay.textContent = `Characters: ${chars}`;
    };

    editor.addEventListener('input', updateStats);
    // Initial update
    updateStats();

    // 4. Update Button Active States
    const updateToolbarState = () => {
        const commands = ['bold', 'italic', 'underline', 'insertUnorderedList', 'insertOrderedList'];
        commands.forEach(cmd => {
            const btn = toolbar.querySelector(`button[data-command="${cmd}"]`);
            if (btn) {
                if (document.queryCommandState(cmd)) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            }
        });
    };

    editor.addEventListener('keyup', updateToolbarState);
    editor.addEventListener('mouseup', updateToolbarState);

    // 5. Download Functionality
    document.getElementById('download-txt').addEventListener('click', () => {
        const text = editor.innerText;
        downloadFile(text, 'document.txt', 'text/plain');
    });

    document.getElementById('download-html').addEventListener('click', () => {
        const html = editor.innerHTML;
        const fullHtml = `<!DOCTYPE html><html><body>${html}</body></html>`;
        downloadFile(fullHtml, 'document.html', 'text/html');
    });

    const downloadFile = (content, fileName, contentType) => {
        const a = document.createElement('a');
        const file = new Blob([content], { type: contentType });
        a.href = URL.createObjectURL(file);
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(a.href);
    };

    // 6. Clear All
    document.getElementById('clear-all').addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all content? This cannot be undone.')) {
            editor.innerHTML = '<p><br></p>';
            updateStats();
        }
    });

    // Auto-focus editor on start
    editor.focus();
});
