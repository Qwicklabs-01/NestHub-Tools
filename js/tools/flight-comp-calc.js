/**
 * Flight Compensation Calculator Logic
 * Implements EU261/UK261 regulatory logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const regionIn = document.getElementById('region');
    const delayIn = document.getElementById('delay');
    const distIn = document.getElementById('dist');
    const reasonIn = document.getElementById('reason');
    const btnCalc = document.getElementById('btn-calc');

    const card = document.getElementById('payout-card');
    const amountDisp = document.getElementById('amount');
    const statusDisp = document.getElementById('status-msg');
    const distDisp = document.getElementById('dist-val');
    const gauge = document.getElementById('gauge-fill');

    btnCalc.addEventListener('click', () => {
        const region = regionIn.value;
        const delay = parseInt(delayIn.value);
        const dist = parseFloat(distIn.value) || 0;
        const reason = reasonIn.value;

        // Reset
        card.style.display = 'block';
        gauge.style.width = '0%';
        distDisp.textContent = dist;

        setTimeout(() => {
            if (reason === 'weather') {
                amountDisp.textContent = "€0.00";
                amountDisp.style.color = "#e67e22";
                statusDisp.textContent = "Weather and strikes are 'extraordinary circumstances'. You are entitled to assistance (food/hotels) but not cash compensation.";
                gauge.style.width = '20%';
                gauge.style.background = '#e67e22';
                return;
            }

            if (delay === 0) {
                amountDisp.textContent = "€0.00";
                amountDisp.style.color = "var(--text-secondary)";
                statusDisp.textContent = "Delays under 3 hours do not qualify for financial compensation under current laws.";
                gauge.style.width = '10%';
                gauge.style.background = 'var(--border-color)';
                return;
            }

            if (region === 'global') {
                amountDisp.textContent = "Unknown";
                statusDisp.textContent = "Non-EU/UK flights are governed by the Montreal Convention or local laws. Compensation is not fixed—legal consultation is advised.";
                gauge.style.width = '30%';
                gauge.style.background = '#3498db';
                return;
            }

            // Calculation based on distance
            let potential = 0;
            if (dist < 1500) {
                potential = 250;
            } else if (dist <= 3500) {
                potential = 400;
            } else {
                potential = 600;
            }

            amountDisp.textContent = `€${potential.toFixed(2)}`;
            amountDisp.style.color = "#27ae60";
            statusDisp.textContent = `Success! Based on a ${dist}km flight and a ${delay}+ hour delay, you may be entitled to full compensation.`;
            gauge.style.width = '100%';
            gauge.style.background = '#27ae60';
        }, 100);
    });
});
