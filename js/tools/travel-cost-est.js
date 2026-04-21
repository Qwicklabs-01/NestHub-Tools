/**
 * Travel Cost Estimator Logic
 * Handles: Multi-category aggregation and visual cost breakdown
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputs = ['days', 'flights', 'lodging', 'food', 'local-trans', 'activities', 'misc'];
    const totalDisp = document.getElementById('total-cost');
    const sumFixed = document.getElementById('sum-fixed');
    const sumLodging = document.getElementById('sum-lodging');
    const sumDaily = document.getElementById('sum-daily');

    const bars = {
        fixed: document.getElementById('bar-fixed'),
        lodging: document.getElementById('bar-lodging'),
        daily: document.getElementById('bar-daily')
    };

    const update = () => {
        const d = parseInt(document.getElementById('days').value) || 0;
        const f = parseFloat(document.getElementById('flights').value) || 0;
        const l = parseFloat(document.getElementById('lodging').value) || 0;
        const food = parseFloat(document.getElementById('food').value) || 0;
        const trans = parseFloat(document.getElementById('local-trans').value) || 0;
        const acts = parseFloat(document.getElementById('activities').value) || 0;
        const misc = parseFloat(document.getElementById('misc').value) || 0;

        const fixedTotal = f + acts + misc;
        const lodgingTotal = l * d;
        const dailyTotal = (food + trans) * d;
        const total = fixedTotal + lodgingTotal + dailyTotal;

        // UI Updates
        const fmt = (n) => `$${n.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        totalDisp.textContent = fmt(total);
        sumFixed.textContent = fmt(fixedTotal);
        sumLodging.textContent = fmt(lodgingTotal);
        sumDaily.textContent = fmt(dailyTotal);

        // Chart Update
        if (total > 0) {
            const pctFixed = (fixedTotal / total) * 100;
            const pctLodging = (lodgingTotal / total) * 100;
            const pctDaily = (dailyTotal / total) * 100;

            bars.fixed.style.height = `${pctFixed}%`;
            bars.lodging.style.height = `${pctLodging}%`;
            bars.daily.style.height = `${pctDaily}%`;
        }

        save();
    };

    const save = () => {
        const data = {};
        inputs.forEach(id => data[id] = document.getElementById(id).value);
        localStorage.setItem('mt_travel_budget', JSON.stringify(data));
    };

    const load = () => {
        const saved = JSON.parse(localStorage.getItem('mt_travel_budget'));
        if (saved) {
            inputs.forEach(id => {
                if (saved[id]) document.getElementById(id).value = saved[id];
            });
        }
        update();
    };

    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', update);
    });

    // Initial
    load();
});
