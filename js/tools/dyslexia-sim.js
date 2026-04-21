/**
 * Dyslexia Simulator Logic
 * Handles: Word-level letter shuffling and speed-controlled intervals
 */

document.addEventListener('DOMContentLoaded', () => {
    const simInput = document.getElementById('sim-input');
    const simOutput = document.getElementById('sim-output');
    const speedSlider = document.getElementById('speed-slider');
    const btnToggle = document.getElementById('btn-toggle');

    let isRunning = true;
    let intervalId = null;
    let currentSpeed = 500;

    // 1. Shuffling Logic
    const shuffleWord = (word) => {
        if (word.length <= 3) return word;
        
        const chars = word.split('');
        const first = chars.shift();
        const last = chars.pop();

        // Fisher-Yates Shuffle for the middle
        for (let i = chars.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [chars[i], chars[j]] = [chars[j], chars[i]];
        }

        return first + chars.join('') + last;
    };

    const runSimulation = () => {
        const text = simInput.value;
        const words = text.split(/(\s+)/); // Keep whitespace
        
        const simulated = words.map(part => {
            // Only shuffle if it looks like a word and we decide to jitter it (probabilistic)
            if (/^[a-zA-Z]{4,}$/.test(part) && Math.random() > 0.8) {
                return `<span class="dyslexic-word">${shuffleWord(part)}</span>`;
            }
            return part;
        });

        simOutput.innerHTML = simulated.join('').replace(/\n/g, '<br>');
    };

    // 2. Control Logic
    const start = () => {
        isRunning = true;
        btnToggle.textContent = 'Stop Simulation';
        btnToggle.style.background = '#e74c3c';
        
        // Clear old interval if any
        if (intervalId) clearInterval(intervalId);
        
        intervalId = setInterval(runSimulation, 1100 - parseInt(speedSlider.value));
    };

    const stop = () => {
        isRunning = false;
        btnToggle.textContent = 'Start Simulation';
        btnToggle.style.background = 'var(--accent-primary)';
        clearInterval(intervalId);
        
        // Reset to original text in viewer
        simOutput.innerHTML = simInput.value.replace(/\n/g, '<br>');
    };

    // 3. Listeners
    btnToggle.addEventListener('click', () => {
        if (isRunning) stop(); else start();
    });

    speedSlider.addEventListener('input', () => {
        if (isRunning) start(); // Restart with new speed
    });

    simInput.addEventListener('input', () => {
        if (!isRunning) simOutput.innerHTML = simInput.value.replace(/\n/g, '<br>');
    });

    // Initial Start
    start();
});
