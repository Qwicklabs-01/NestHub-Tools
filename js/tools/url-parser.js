/**
 * URL Parser & Builder Logic
 * Handles: WHATWG URL parsing and interactive query parameter editing
 */

document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('url-input');
    const resultUrl = document.getElementById('result-url');
    const btnCopy = document.getElementById('btn-copy');
    const btnAddParam = document.getElementById('btn-add-param');
    const paramsList = document.getElementById('params-list');

    // Structural Display elements
    const protocolDisp = document.getElementById('val-protocol');
    const hostDisp = document.getElementById('val-host');
    const pathDisp = document.getElementById('val-path');
    const hashDisp = document.getElementById('val-hash');

    let currentUrl = null;

    // 1. Parsing Logic
    const parse = () => {
        let input = urlInput.value.trim();
        if (!input) return;

        // Ensure protocol exists for URL constructor
        if (!input.includes('://') && !input.startsWith('mailto:') && !input.startsWith('tel:')) {
            input = 'https://' + input;
        }

        try {
            currentUrl = new URL(input);
            updateStructureDisplay();
            updateParamsEditor();
            updateResult();
        } catch (e) {
            console.error('Invalid URL', e);
        }
    };

    const updateStructureDisplay = () => {
        if (!currentUrl) return;
        protocolDisp.textContent = currentUrl.protocol;
        hostDisp.textContent = currentUrl.host;
        pathDisp.textContent = currentUrl.pathname;
        hashDisp.textContent = currentUrl.hash || '(None)';
    };

    // 2. Query Params Editor Logic
    const updateParamsEditor = () => {
        paramsList.innerHTML = '';
        if (!currentUrl) return;

        currentUrl.searchParams.forEach((value, key) => {
            createParamRow(key, value);
        });
    };

    const createParamRow = (key, value) => {
        const row = document.createElement('div');
        row.className = 'param-row';
        
        const keyInput = document.createElement('input');
        keyInput.value = key;
        keyInput.placeholder = 'key';

        const valInput = document.createElement('input');
        valInput.value = value;
        valInput.placeholder = 'value';

        const delBtn = document.createElement('button');
        delBtn.innerHTML = '<i class="fas fa-trash"></i>';
        delBtn.style = 'background:none; border:none; color:#e74c3c; cursor:pointer;';
        
        // Listeners for real-time rebuild
        keyInput.addEventListener('input', () => rebuildFromEditor());
        valInput.addEventListener('input', () => rebuildFromEditor());
        delBtn.addEventListener('click', () => {
            row.remove();
            rebuildFromEditor();
        });

        row.appendChild(keyInput);
        row.appendChild(valInput);
        row.appendChild(delBtn);
        paramsList.appendChild(row);
    };

    // 3. Rebuilding Logic
    const rebuildFromEditor = () => {
        if (!currentUrl) return;
        
        // Create new search params from the current state of the DOM inputs
        const newParams = new URLSearchParams();
        const rows = paramsList.querySelectorAll('.param-row');
        rows.forEach(row => {
            const inputs = row.querySelectorAll('input');
            const k = inputs[0].value.trim();
            const v = inputs[1].value.trim();
            if (k) newParams.append(k, v);
        });

        currentUrl.search = newParams.toString();
        updateResult();
    };

    const updateResult = () => {
        if (!currentUrl) return;
        resultUrl.textContent = currentUrl.toString();
    };

    // 4. Listeners
    urlInput.addEventListener('input', parse);

    btnAddParam.addEventListener('click', () => {
        createParamRow('', '');
    });

    btnCopy.addEventListener('click', () => {
        const text = resultUrl.textContent;
        if (!text) return;
        navigator.clipboard.writeText(text).then(() => {
            const originalIcon = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => { btnCopy.innerHTML = originalIcon; }, 2000);
        });
    });

    // Initial parse if pre-filled
    if (urlInput.value) parse();
});
