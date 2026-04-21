/**
 * Password Strength Analyzer Logic
 * Handles: Entropy calculation and pattern-based risk detection
 */

document.addEventListener('DOMContentLoaded', () => {
    const passInput = document.getElementById('pass-input');
    const togglePass = document.getElementById('toggle-pass');
    
    const meterFill = document.getElementById('meter-fill');
    const entropyDisp = document.getElementById('entropy-val');
    const timeDisp = document.getElementById('crack-time');
    const complexityDisp = document.getElementById('complexity-label');
    
    const warningsBox = document.getElementById('warnings');
    const warningList = document.getElementById('warning-list');

    // Toggle Visibility
    togglePass.addEventListener('click', () => {
        const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passInput.setAttribute('type', type);
        togglePass.classList.toggle('fa-eye');
        togglePass.classList.toggle('fa-eye-slash');
    });

    const getHumanTime = (seconds) => {
        if (seconds < 1) return 'Instantly';
        if (seconds < 60) return `${Math.floor(seconds)} Seconds`;
        if (seconds < 3600) return `${Math.floor(seconds / 60)} Minutes`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)} Hours`;
        if (seconds < 31536000) return `${Math.floor(seconds / 86400)} Days`;
        if (seconds < 3153600000) return `${Math.floor(seconds / 31536000)} Years`;
        return 'Centuries';
    };

    const analyze = () => {
        const pass = passInput.value;
        const warnings = [];
        
        if (!pass) {
            meterFill.style.width = '0%';
            entropyDisp.textContent = '0 Bits';
            timeDisp.textContent = 'Instantly';
            complexityDisp.textContent = 'Very Weak';
            warningsBox.style.display = 'none';
            return;
        }

        // 1. Calculate Pool Size
        let pool = 0;
        if (/[a-z]/.test(pass)) pool += 26;
        if (/[A-Z]/.test(pass)) pool += 26;
        if (/[0-9]/.test(pass)) pool += 10;
        if (/[^a-zA-Z0-9]/.test(pass)) pool += 33;

        // 2. Entropy
        const entropy = pass.length * Math.log2(pool || 1);
        
        // 3. Crack Time (Assume 10B guesses/sec = 10^10)
        const guessesPerSec = 1e10;
        const secondsToCrack = Math.pow(2, entropy) / guessesPerSec;

        // 4. Pattern Checks
        if (pass.length < 8) warnings.push('Password is shorter than 8 characters.');
        if (/^[a-zA-Z]+$/.test(pass)) warnings.push('Contains only letters.');
        if (/^[0-9]+$/.test(pass)) warnings.push('Contains only numbers.');
        if (/(.)\1{2,}/.test(pass)) warnings.push('Repeated characters (e.g. "aaa").');
        if (/123|abc|qwerty/i.test(pass)) warnings.push('Common keyboard sequence detected.');

        // UI Updates
        entropyDisp.textContent = `${Math.floor(entropy)} Bits`;
        timeDisp.textContent = getHumanTime(secondsToCrack);

        // Meter and Complexity
        let color = '#e74c3c';
        let label = 'Very Weak';
        let score = Math.min(entropy / 100, 1); // Full score at 100 bits

        if (entropy > 80) { color = '#27ae60'; label = 'Very Strong'; }
        else if (entropy > 60) { color = '#2ecc71'; label = 'Strong'; }
        else if (entropy > 40) { color = '#f1c40f'; label = 'Fair'; }
        else if (entropy > 20) { color = '#e67e22'; label = 'Weak'; }

        meterFill.style.width = `${score * 100}%`;
        meterFill.style.backgroundColor = color;
        complexityDisp.textContent = label;
        complexityDisp.style.color = color;

        // Warnings
        if (warnings.length > 0) {
            warningList.innerHTML = warnings.map(w => `<li>${w}</li>`).join('');
            warningsBox.style.display = 'block';
        } else {
            warningsBox.style.display = 'none';
        }
    };

    passInput.addEventListener('input', analyze);
});
