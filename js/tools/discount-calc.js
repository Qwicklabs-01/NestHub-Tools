/**
 * Discount Calculator Logic
 * Handles: Stacked successive discounts (Percentage then Fixed Coupon)
 */

document.addEventListener('DOMContentLoaded', () => {
    const priceIn = document.getElementById('price');
    const disc1In = document.getElementById('disc-1');
    const disc2In = document.getElementById('disc-2');

    const resTotal = document.getElementById('res-total');
    const resSave = document.getElementById('res-save');
    const savingsPctDisp = document.getElementById('savings-pct');
    
    const step1Disp = document.getElementById('step-1');
    const step2Disp = document.getElementById('step-2');

    const calculate = () => {
        const price = parseFloat(priceIn.value) || 0;
        const pct = parseFloat(disc1In.value) || 0;
        const fixed = parseFloat(disc2In.value) || 0;

        if (price === 0) {
            reset();
            return;
        }

        // Calculation: Successive (Industry Standard)
        const afterPct = price * (1 - pct / 100);
        const final = Math.max(0, afterPct - fixed);
        const totalSaved = price - final;
        const totalPct = (totalSaved / price) * 100;

        // Render Results
        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resTotal.textContent = fmt(final);
        resSave.textContent = fmt(totalSaved);
        savingsPctDisp.textContent = `SAVE ${totalPct.toFixed(0)}%`;

        step1Disp.textContent = fmt(afterPct);
        step2Disp.textContent = fmt(final);
    };

    const reset = () => {
        resTotal.textContent = '$0.00';
        resSave.textContent = '$0.00';
        savingsPctDisp.textContent = 'SAVE 0%';
        step1Disp.textContent = '$0.00';
        step2Disp.textContent = '$0.00';
    };

    // Listeners
    priceIn.addEventListener('input', calculate);
    disc1In.addEventListener('input', calculate);
    disc2In.addEventListener('input', calculate);

    // Initial check
    calculate();
});
