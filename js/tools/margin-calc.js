/**
 * Profit Margin Calculator Logic
 * Handles: Margin vs Markup differentials and visual profit tracking
 */

document.addEventListener('DOMContentLoaded', () => {
    const costIn = document.getElementById('cost');
    const priceIn = document.getElementById('price');
    
    const resProfit = document.getElementById('res-profit');
    const resMargin = document.getElementById('res-margin');
    const resMarkup = document.getElementById('res-markup');
    const profitBar = document.getElementById('profit-bar');

    const calculate = () => {
        const cost = parseFloat(costIn.value) || 0;
        const price = parseFloat(priceIn.value) || 0;

        if (price === 0 && cost === 0) {
            resetResults();
            return;
        }

        const profit = price - cost;
        const margin = price > 0 ? (profit / price) * 100 : 0;
        const markup = cost > 0 ? (profit / cost) * 100 : 0;

        // Visual Updates
        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resProfit.textContent = fmt(profit);
        resProfit.className = `res-val ${profit >= 0 ? 'profit-text' : 'loss-text'}`;
        
        resMargin.textContent = margin.toFixed(2) + '%';
        resMargin.className = `res-val ${margin >= 0 ? 'profit-text' : 'loss-text'}`;

        resMarkup.textContent = markup.toFixed(2) + '%';
        resMarkup.className = `res-val ${markup >= 0 ? 'profit-text' : 'loss-text'}`;

        // Profit Bar
        if (price > 0) {
            const costPct = Math.min(100, (cost / price) * 100);
            const profitPct = 100 - costPct;
            profitBar.style.width = Math.max(0, profitPct) + '%';
            profitBar.style.background = profit >= 0 ? '#2ecc71' : '#e74c3c';
        } else {
            profitBar.style.width = '0%';
        }
    };

    const resetResults = () => {
        resProfit.textContent = '$0.00';
        resMargin.textContent = '0%';
        resMarkup.textContent = '0%';
        profitBar.style.width = '0%';
    };

    // Listeners
    costIn.addEventListener('input', calculate);
    priceIn.addEventListener('input', calculate);

    // Initial check
    calculate();
});
