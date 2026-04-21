/**
 * ROI Calculator Logic
 * Handles: Profit margins, investment multiples, and annualized growth
 */

document.addEventListener('DOMContentLoaded', () => {
    const investedInput = document.getElementById('invested');
    const returnedInput = document.getElementById('returned');
    const durationInput = document.getElementById('duration');
    const unitSelect = document.getElementById('duration-unit');

    const roiDisp = document.getElementById('res-roi');
    const profitDisp = document.getElementById('res-profit');
    const annualDisp = document.getElementById('res-annual');
    const multipleDisp = document.getElementById('res-multiple');

    // 1. Math Core
    const calculate = () => {
        const invested = parseFloat(investedInput.value) || 0;
        const returned = parseFloat(returnedInput.value) || 0;
        const duration = parseFloat(durationInput.value) || 1;
        const unit = unitSelect.value;

        if (invested <= 0) {
            roiDisp.textContent = '--';
            return;
        }

        const profit = returned - invested;
        const roi = (profit / invested) * 100;
        const multiple = returned / invested;

        // Annualized math: (Final/Initial)^(1/years) - 1
        let years = duration;
        if (unit === 'months') years = duration / 12;
        if (unit === 'days') years = duration / 365;

        // Avoid math errors for negative or zero returns in power function
        let annualized = 0;
        if (returned > 0 && years > 0) {
            annualized = (Math.pow(multiple, 1 / years) - 1) * 100;
        } else if (returned <= 0) {
            annualized = -100; // Total loss
        }

        // 2. Update UI
        roiDisp.textContent = roi.toFixed(1) + '%';
        roiDisp.style.color = roi >= 0 ? '#2ecc71' : '#e74c3c';
        
        profitDisp.textContent = formatCurrency(profit);
        profitDisp.style.color = profit >= 0 ? 'inherit' : '#e74c3c';

        annualDisp.textContent = annualized.toFixed(1) + '%';
        multipleDisp.textContent = multiple.toFixed(2) + 'x';
    };

    const formatCurrency = (val) => {
        const sign = val < 0 ? '-' : '';
        return sign + '$' + Math.abs(Math.round(val)).toLocaleString();
    };

    // 3. Listeners
    [investedInput, returnedInput, durationInput, unitSelect].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial run
    calculate();
});
