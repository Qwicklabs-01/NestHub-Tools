/**
 * Hydration Calculator Logic
 * Handles: Body mass fluid requirements and environmental loss scaling
 */

document.addEventListener('DOMContentLoaded', () => {
    const weightIn = document.getElementById('weight');
    const activityIn = document.getElementById('activity');
    const climateIn = document.getElementById('climate');

    const resLiters = document.getElementById('res-liters');
    const waterWave = document.getElementById('water-wave');
    const glassCounter = document.getElementById('glass-counter');

    const calculate = () => {
        const weight = parseFloat(weightIn.value) || 0;
        const mins = parseFloat(activityIn.value) || 0;
        const climate = parseFloat(climateIn.value) || 1;

        if (weight === 0) return;

        // Formula: Base (33ml per kg) + Activity (approx 12ml per min)
        const baseLitres = weight * 0.033;
        const activityLitres = mins * 0.012;
        
        const total = (baseLitres + activityLitres) * climate;

        // Render Liter Value
        resLiters.textContent = total.toFixed(1);

        // Render Wave (Max 6L for visualization)
        const waveHeight = Math.min(100, (total / 6) * 100);
        waterWave.style.height = waveHeight + '%';

        // Render Glasses (250ml each)
        const glasses = Math.round(total / 0.25);
        glassCounter.innerHTML = '';
        for (let i = 0; i < 16; i++) { // Show 16 slots
            const glass = document.createElement('i');
            glass.className = `fas fa-glass-whiskey glass-icon ${i < glasses ? 'filled' : ''}`;
            glassCounter.appendChild(glass);
        }
    };

    // Listeners
    [weightIn, activityIn, climateIn].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial check
    calculate();
});
