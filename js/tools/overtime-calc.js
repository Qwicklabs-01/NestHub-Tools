/**
 * Overtime Calculator Logic
 * Handles: Multi-tier hourly pay scaling (1.5x, 2x) and monthly forecasting
 */

document.addEventListener('DOMContentLoaded', () => {
    const rateIn = document.getElementById('rate');
    const regIn = document.getElementById('reg-hours');
    const otIn = document.getElementById('ot-hours');
    const dtIn = document.getElementById('dt-hours');

    const resTotal = document.getElementById('res-total');
    const resRegPay = document.getElementById('res-reg-pay');
    const resOtPay = document.getElementById('res-ot-pay');
    const resDtPay = document.getElementById('res-dt-pay');
    const resGrand = document.getElementById('res-grand');
    const resMonthly = document.getElementById('res-monthly');

    const update = () => {
        const rate = parseFloat(rateIn.value) || 0;
        const regHrs = parseFloat(regIn.value) || 0;
        const otHrs = parseFloat(otIn.value) || 0;
        const dtHrs = parseFloat(dtIn.value) || 0;

        const regPay = rate * regHrs;
        const otPay = rate * 1.5 * otHrs;
        const dtPay = rate * 2 * dtHrs;
        
        const weeklyTotal = regPay + otPay + dtPay;
        const monthlyTotal = weeklyTotal * 4.3333;

        // Formatting
        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resTotal.textContent = fmt(weeklyTotal);
        resRegPay.textContent = fmt(regPay);
        resOtPay.textContent = fmt(otPay);
        resDtPay.textContent = fmt(dtPay);
        resGrand.textContent = fmt(weeklyTotal);
        resMonthly.textContent = fmt(monthlyTotal);
    };

    // Listeners
    [rateIn, regIn, otIn, dtIn].forEach(input => {
        input.addEventListener('input', update);
    });

    // Initial check
    update();
});
