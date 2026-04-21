/**
 * BMR & Macros Calculator Logic
 * Handles: Mifflin-St Jeor metabolic math and macro gram conversion
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputs = ['gender', 'age', 'weight', 'height', 'activity', 'goal'];
    
    const resCalories = document.getElementById('res-calories');
    const resPPct = document.getElementById('res-p-pct');
    const resPGram = document.getElementById('res-p-gram');
    const resCPct = document.getElementById('res-c-pct');
    const resCGram = document.getElementById('res-c-gram');
    const resFPct = document.getElementById('res-f-pct');
    const resFGram = document.getElementById('res-f-gram');

    const calculate = () => {
        const gender = document.getElementById('gender').value;
        const age = parseFloat(document.getElementById('age').value) || 0;
        const weight = parseFloat(document.getElementById('weight').value) || 0;
        const height = parseFloat(document.getElementById('height').value) || 0;
        const activity = parseFloat(document.getElementById('activity').value) || 1.2;
        const goalOffset = parseFloat(document.getElementById('goal').value) || 0;

        if (age === 0 || weight === 0 || height === 0) return;

        // BMR (Mifflin-St Jeor)
        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        bmr = (gender === 'male') ? bmr + 5 : bmr - 161;

        // TDEE & Target
        const tdee = bmr * activity;
        const targetCals = Math.max(1200, tdee + goalOffset); // Floor at 1200 for safety

        // Macros (30/40/30 Split)
        const pCals = targetCals * 0.30;
        const cCals = targetCals * 0.40;
        const fCals = targetCals * 0.30;

        const pGrams = pCals / 4;
        const cGrams = cCals / 4;
        const fGrams = fCals / 9;

        // Render Results
        resCalories.textContent = Math.round(targetCals).toLocaleString();
        
        resPPct.textContent = "30%";
        resPGram.textContent = Math.round(pGrams) + 'g';
        
        resCPct.textContent = "40%";
        resCGram.textContent = Math.round(cGrams) + 'g';
        
        resFPct.textContent = "30%";
        resFGram.textContent = Math.round(fGrams) + 'g';
    };

    // Listeners
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', calculate);
    });

    // Initial check
    calculate();
});
