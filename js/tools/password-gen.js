/**
 * Password Generator Logic
 * Handles: Cryptographically secure random generation and strength estimation
 */

document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('password-display');
    const lengthInput = document.getElementById('pass-length');
    const lengthVal = document.getElementById('length-val');
    const includeUpper = document.getElementById('include-upper');
    const includeLower = document.getElementById('include-lower');
    const includeNumbers = document.getElementById('include-numbers');
    const includeSymbols = document.getElementById('include-symbols');
    const strengthBar = document.getElementById('strength-bar');
    
    const btnRefresh = document.getElementById('btn-refresh');
    const btnCopy = document.getElementById('btn-copy');

    const CHAR_SETS = {
        upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        lower: 'abcdefghijklmnopqrstuvwxyz',
        numbers: '0123456789',
        symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
    };

    // 1. Generation Logic
    const generate = () => {
        let pool = '';
        if (includeUpper.checked) pool += CHAR_SETS.upper;
        if (includeLower.checked) pool += CHAR_SETS.lower;
        if (includeNumbers.checked) pool += CHAR_SETS.numbers;
        if (includeSymbols.checked) pool += CHAR_SETS.symbols;

        if (!pool) {
            display.textContent = 'Select an option';
            updateStrength(0);
            return;
        }

        const length = parseInt(lengthInput.value);
        let password = '';
        
        // Cryptographically secure random values
        const randomValues = new Uint32Array(length);
        window.crypto.getRandomValues(randomValues);

        for (let i = 0; i < length; i++) {
            password += pool[randomValues[i] % pool.length];
        }

        display.textContent = password;
        updateStrength(password.length, pool.length);
    };

    // 2. Strength Estimation (Entropy)
    const updateStrength = (len, poolLen) => {
        if (len === 0) {
            strengthBar.style.width = '0%';
            return;
        }

        // Entropy = log2(poolLen ^ len)
        const entropy = Math.log2(Math.pow(poolLen, len));
        
        // Scale 0-100 bits (100+ is very strong)
        const strengthPercent = Math.min(100, (entropy / 128) * 100);
        
        strengthBar.style.width = strengthPercent + '%';

        if (entropy < 40) strengthBar.style.background = '#e74c3c'; // Weak
        else if (entropy < 70) strengthBar.style.background = '#f1c40f'; // Medium
        else strengthBar.style.background = '#2ecc71'; // Strong
    };

    // 3. Listeners
    lengthInput.addEventListener('input', (e) => {
        lengthVal.textContent = e.target.value;
        generate();
    });

    [includeUpper, includeLower, includeNumbers, includeSymbols].forEach(el => {
        el.addEventListener('change', generate);
    });

    btnRefresh.addEventListener('click', generate);

    btnCopy.addEventListener('click', () => {
        const pass = display.textContent;
        if (pass === 'Select an option' || !pass) return;

        navigator.clipboard.writeText(pass).then(() => {
            const originalIcon = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check" style="color:#2ecc71;"></i>';
            setTimeout(() => btnCopy.innerHTML = originalIcon, 2000);
        });
    });

    // Initial load
    generate();
});
