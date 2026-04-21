/**
 * Markdown Editor Logic
 * Handles: Real-time parsing (marked.js), toolbar actions, and file export
 */

document.addEventListener('DOMContentLoaded', () => {
    const mdInput = document.getElementById('md-input');
    const htmlPreview = document.getElementById('html-preview');
    const toolBtns = document.querySelectorAll('.tool-btn');
    const btnDlMd = document.getElementById('btn-dl-md');
    const btnDlHtml = document.getElementById('btn-dl-html');

    // 1. Core Parsing
    const updatePreview = () => {
        const raw = mdInput.value;
        htmlPreview.innerHTML = marked.parse(raw);
    };

    // 2. Toolbar Actions
    const insertTag = (tag) => {
        const start = mdInput.selectionStart;
        const end = mdInput.selectionEnd;
        const text = mdInput.value;
        const selected = text.substring(start, end);
        
        let before = text.substring(0, start);
        let after = text.substring(end);
        let replacement = '';

        switch(tag) {
            case 'b': replacement = `**${selected || 'bold text'}**`; break;
            case 'i': replacement = `*${selected || 'italic text'}*`; break;
            case 'h1': replacement = `\n# ${selected || 'Heading'}`; break;
            case 'li': replacement = `\n- ${selected || 'List item'}`; break;
            case 'code': replacement = `\`${selected || 'code'}\``; break;
            case 'link': replacement = `[${selected || 'link text'}](https://example.com)`; break;
        }

        mdInput.value = before + replacement + after;
        updatePreview();
        mdInput.focus();
    };

    // 3. Export Logic
    const download = (content, filename, type) => {
        const blob = new Blob([content], { type: type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    // 4. Listeners
    mdInput.addEventListener('input', updatePreview);

    toolBtns.forEach(btn => {
        btn.addEventListener('click', () => insertTag(btn.dataset.tag));
    });

    btnDlMd.addEventListener('click', () => {
        download(mdInput.value, 'document.md', 'text/markdown');
    });

    btnDlHtml.addEventListener('click', () => {
        const doc = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Exported Markdown</title><style>body{font-family:sans-serif;max-width:800px;margin:40px auto;line-height:1.6;padding:0 20px;}code{background:#eee;padding:2px 4px;}pre{background:#eee;padding:15px;}</style></head><body>${htmlPreview.innerHTML}</body></html>`;
        download(doc, 'document.html', 'text/html');
    });

    // Sync Scroll
    mdInput.addEventListener('scroll', () => {
        const pct = mdInput.scrollTop / (mdInput.scrollHeight - mdInput.clientHeight);
        htmlPreview.scrollTop = pct * (htmlPreview.scrollHeight - htmlPreview.clientHeight);
    });

    // Initial run
    updatePreview();
});
