/**
 * JSON Formatter Logic
 * Handles: Prettifying, Minifying, and JSON Validation
 */

document.addEventListener('DOMContentLoaded', () => {
    const jsonInput = document.getElementById('json-input');
    const jsonOutput = document.getElementById('json-output');
    const errorDisplay = document.getElementById('error-display');
    const errorMsg = document.getElementById('error-msg');
    
    const btnFormat = document.getElementById('btn-format');
    const btnMinify = document.getElementById('btn-minify');
    const btnCopy = document.getElementById('btn-copy');
    const btnClear = document.getElementById('btn-clear');

    // 1. Core Processing Logic
    const processJSON = (action = 'format') => {
        const raw = jsonInput.value.trim();
        
        if (!raw) {
            jsonOutput.value = '';
            errorDisplay.style.display = 'none';
            return;
        }

        try {
            const parsed = JSON.parse(raw);
            const indent = action === 'format' ? 2 : 0;
            const result = JSON.stringify(parsed, null, indent);
            
            jsonOutput.value = result;
            errorDisplay.style.display = 'none';
            jsonOutput.style.borderColor = 'var(--border-color)';
        } catch (e) {
            jsonOutput.value = '';
            errorDisplay.style.display = 'block';
            errorMsg.textContent = 'Invalid JSON: ' + e.message;
            jsonOutput.style.borderColor = 'var(--accent-secondary)';
        }
    };

    // 2. Event Listeners
    jsonInput.addEventListener('input', () => processJSON('format'));

    btnFormat.addEventListener('click', () => processJSON('format'));
    
    btnMinify.addEventListener('click', () => processJSON('minify'));

    btnCopy.addEventListener('click', () => {
        if (!jsonOutput.value) return;
        
        navigator.clipboard.writeText(jsonOutput.value).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => {
                btnCopy.innerHTML = originalText;
            }, 2000);
        });
    });

    btnClear.addEventListener('click', () => {
        jsonInput.value = '';
        jsonOutput.value = '';
        errorDisplay.style.display = 'none';
        jsonInput.focus();
    });

    // Handle Tab key in textarea
    jsonInput.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + "  " + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 2;
        }
    });
});
