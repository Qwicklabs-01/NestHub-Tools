/**
 * CPC Calculator Logic
 * Handles: Pay-Per-Click math (Total Cost / Total Clicks)
 */

document.addEventListener('DOMContentLoaded', () => {
    const costInput = document.getElementById('cost');
    const clicksInput = document.getElementById('clicks');
    const cpcValue = document.getElementById('cpc-value');
    const btnClear = document.getElementById('btn-clear');

    const calculate = () => {
        const cost = parseFloat(costInput.value) || 0;
        const clicks = parseFloat(clicksInput.value) || 0;

        if (cost > 0 && clicks > 0) {
            const cpc = cost / clicks;
            cpcValue.textContent = '$' + cpc.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        } else {
            cpcValue.textContent = '$0.00';
        }
    };

    // Listeners
    costInput.addEventListener('input', calculate);
    clicksInput.addEventListener('input', calculate);

    btnClear.addEventListener('click', () => {
        costInput.value = '';
        clicksInput.value = '';
        cpcValue.textContent = '$0.00';
    });

});
