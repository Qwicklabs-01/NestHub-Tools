/**
 * Ads Revenue Estimator Logic
 * Handles: Pageview/CTR/CPC math and real-time slider UI updates
 */

document.addEventListener('DOMContentLoaded', () => {
    const pvIn = document.getElementById('pv');
    const ctrIn = document.getElementById('ctr');
    const cpcIn = document.getElementById('cpc');

    const valPv = document.getElementById('val-pv');
    const valCtr = document.getElementById('val-ctr');
    const valCpc = document.getElementById('val-cpc');

    const resDaily = document.getElementById('res-daily');
    const resMonthly = document.getElementById('res-monthly');
    const resYearly = document.getElementById('res-yearly');

    const update = () => {
        const pv = parseFloat(pvIn.value);
        const ctr = parseFloat(ctrIn.value);
        const cpc = parseFloat(cpcIn.value);

        // Update Labels
        valPv.textContent = pv >= 1000000 ? (pv/1000000).toFixed(1) + 'M' : (pv/1000).toFixed(0) + 'k';
        valCtr.textContent = ctr.toFixed(1) + '%';
        valCpc.textContent = '$' + cpc.toFixed(2);

        // Calculate
        const daily = pv * (ctr / 100) * cpc;
        const monthly = daily * 30;
        const yearly = daily * 365;

        // Render Results
        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resDaily.textContent = fmt(daily);
        resMonthly.textContent = fmt(monthly);
        resYearly.textContent = fmt(yearly);
    };

    // Listeners
    pvIn.addEventListener('input', update);
    ctrIn.addEventListener('input', update);
    cpcIn.addEventListener('input', update);

    // Initial check
    update();
});
