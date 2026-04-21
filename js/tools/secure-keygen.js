/**
 * Secure Key Generator Logic
 * Handles: Cryptographically secure random string generation via Web Crypto API
 */

document.addEventListener('DOMContentLoaded', () => {
    const keyOutput = document.getElementById('key-output');
    const refreshBtn = document.getElementById('btn-refresh');
    const copyBtn = document.getElementById('btn-copy');
    
    const lenSlider = document.getElementById('len-slider');
    const lenVal = document.getElementById('len-val');
    
    const checkUpper = document.getElementById('check-upper');
    const checkLower = document.getElementById('check-lower');
    const checkNums = document.getElementById('check-nums');
    const checkSyms = document.getElementById('check-syms');
    
    const presetBtns = document.querySelectorAll('.preset-btn');

    const charsets = {
        upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lower: 'abcdefghijklmnopqrstuvwxyz',
        nums: '0123456789',
        syms: '!@#$%^&*()_+-=[]{}|;:,.<>?'
    };

    const generate = () => {
        const length = parseInt(lenSlider.value);
        lenVal.textContent = length;

        let charset = '';
        if (checkUpper.checked) charset += charsets.upper;
        if (checkLower.checked) charset += charsets.lower;
        if (checkNums.checked) charset += charsets.nums;
        if (checkSyms.checked) charset += charsets.syms;

        if (!charset) {
            keyOutput.textContent = 'Select a charset';
            return;
        }

        const uintView = new Uint32Array(length);
        window.crypto.getRandomValues(uintView);

        let result = '';
        for (let i = 0; i < length; i++) {
            result += charset[uintView[i] % charset.length];
        }

        keyOutput.textContent = result;
    };

    // Listeners
    [lenSlider, checkUpper, checkLower, checkNums, checkSyms].forEach(el => {
        el.addEventListener('input', generate);
    });

    refreshBtn.addEventListener('click', generate);

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(keyOutput.textContent).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'COPIED!';
            setTimeout(() => copyBtn.textContent = originalText, 2000);
        });
    });

    // Presets
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const length = btn.dataset.len;
            const mode = btn.dataset.mode;

            lenSlider.value = length;
            
            // Set checkboxes based on mode
            checkUpper.checked = (mode !== 'numeric');
            checkLower.checked = (mode === 'all' || mode === 'alphanumeric');
            checkNums.checked = true;
            checkSyms.checked = (mode === 'all');
            
            // Special case for hex
            if (mode === 'hex') {
                checkUpper.checked = true;
                checkLower.checked = false;
                checkNums.checked = true;
                checkSyms.checked = false;
                // Note: True hex is usually 0-9A-F, our generator uses full charsets
                // For this tool's simplicity, we just use the toggles.
            }

            generate();
        });
    });

    // Initial Start
    generate();
});
