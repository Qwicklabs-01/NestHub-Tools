/**
 * CPM Calculator Logic
 * Handles: Financial math for media buying (Total Cost / Impressions * 1000)
 */

document.addEventListener('DOMContentLoaded', () => {
    const costInput = document.getElementById('cost');
    const impInput = document.getElementById('impressions');
    const cpmValue = document.getElementById('cpm-value');
    const btnClear = document.getElementById('btn-clear');

    const calculate = () => {
        const cost = parseFloat(costInput.value) || 0;
        const imp = parseFloat(impInput.value) || 0;

        if (cost > 0 && imp > 0) {
            const cpm = (cost / imp) * 1000;
            cpmValue.textContent = cpm.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        } else {
            cpmValue.textContent = '0.00';
        }
    };

    // Listeners
    costInput.addEventListener('input', calculate);
    impInput.addEventListener('input', calculate);

    btnClear.addEventListener('click', () => {
        costInput.value = '';
        impInput.value = '';
        cpmValue.textContent = '0.00';
    });

});
