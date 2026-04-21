/**
 * Password Strength Checker Logic
 * Handles: Real-time entropy calculation, pattern detection, and visuals
 */

document.addEventListener('DOMContentLoaded', () => {
    const passInput = document.getElementById('password-input');
    const toggleBtn = document.getElementById('toggle-visible');
    const strengthLabel = document.getElementById('strength-label');
    const resTime = document.getElementById('res-time');
    const resEntropy = document.getElementById('res-entropy');
    const suggestionBox = document.getElementById('suggestion-box');
    const suggestionList = document.getElementById('suggestion-list');

    const segments = [
        document.getElementById('seg-1'),
        document.getElementById('seg-2'),
        document.getElementById('seg-3'),
        document.getElementById('seg-4')
    ];

    // 1. UI Interactions
    toggleBtn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        toggleBtn.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    });

    // 2. Core Analysis Logic
    const analyze = () => {
        const val = passInput.value;
        if (!val) {
            reset();
            return;
        }

        // Entropy Calculation
        const pool = getPoolSize(val);
        const entropy = val.length * Math.log2(pool);
        
        // Time to Crack (Assuming 10 billion guesses/sec)
        const secondsToCrack = Math.pow(2, entropy) / 10000000000;
        
        updateUI(entropy, secondsToCrack, val);
    };

    const getPoolSize = (str) => {
        let pool = 0;
        if (/[a-z]/.test(str)) pool += 26;
        if (/[A-Z]/.test(str)) pool += 26;
        if (/[0-9]/.test(str)) pool += 10;
        if (/[^a-zA-Z0-9]/.test(str)) pool += 33;
        return pool || 1;
    };

    const formatTime = (seconds) => {
        if (seconds < 1) return "Instant";
        if (seconds < 60) return "Seconds";
        if (seconds < 3600) return "Minutes";
        if (seconds < 86400) return "Hours";
        if (seconds < 31536000) return Math.floor(seconds / 86400) + " Days";
        if (seconds < 3153600000) return Math.floor(seconds / 31536000) + " Years";
        return "Centuries";
    };

    // 3. UI Updates
    const updateUI = (entropy, time, val) => {
        resEntropy.textContent = Math.round(entropy) + " bits";
        resTime.textContent = formatTime(time);

        // Map entropy to 0-4 score
        let score = 0;
        if (entropy > 25) score = 1;
        if (entropy > 50) score = 2;
        if (entropy > 75) score = 3;
        if (entropy > 100) score = 4;

        // Visual highlights
        const colors = ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71'];
        const labels = ['Weak', 'Fair', 'Good', 'Strong'];
        
        segments.forEach((seg, i) => {
            seg.style.background = i < score ? colors[score-1] : '#eee';
        });
        
        strengthLabel.textContent = labels[score-1] || 'Very Weak';
        strengthLabel.style.color = colors[score-1] || '#999';

        // Suggestions
        const tips = [];
        if (val.length < 12) tips.push("Increase length to at least 12 characters");
        if (!/[A-Z]/.test(val)) tips.push("Add uppercase letters");
        if (!/[^a-zA-Z0-9]/.test(val)) tips.push("Add symbols (e.g. !, $, #)");
        if (/(.)\1\1/.test(val)) tips.push("Avoid repeated characters (e.g. 'aaa')");
        if (/123|abc|qwerty/i.test(val)) tips.push("Avoid common keyboard patterns");

        if (tips.length > 0) {
            suggestionBox.style.display = 'block';
            suggestionList.innerHTML = tips.map(t => `<li><i class="fas fa-check"></i> ${t}</li>`).join('');
        } else {
            suggestionBox.style.display = 'none';
        }
    };

    const reset = () => {
        strengthLabel.textContent = 'Waiting...';
        strengthLabel.style.color = 'inherit';
        resTime.textContent = 'Instant';
        resEntropy.textContent = '0 bits';
        suggestionBox.style.display = 'none';
        segments.forEach(seg => seg.style.background = '#eee');
    };

    passInput.addEventListener('input', analyze);
});
