/**
 * Sales Tax Calculator Logic
 * Handles: Forward (inclusive) and reverse (exclusive) tax math
 */

document.addEventListener('DOMContentLoaded', () => {
    const amountIn = document.getElementById('amount');
    const taxRateIn = document.getElementById('tax-rate');
    const modeBtns = document.querySelectorAll('.mode-btn');
    
    const priceLabel = document.getElementById('price-label');
    const subtotalLbl = document.getElementById('subtotal-lbl');
    const totalLbl = document.getElementById('total-lbl');

    const resSubtotal = document.getElementById('res-subtotal');
    const resTax = document.getElementById('res-tax');
    const resTotal = document.getElementById('res-total');

    let currentMode = 'add'; // Default is Add Tax (Inclusive)

    const calculate = () => {
        const val = parseFloat(amountIn.value) || 0;
        const rate = parseFloat(taxRateIn.value) || 0;

        let subtotal, tax, total;

        if (currentMode === 'add') {
            subtotal = val;
            tax = val * (rate / 100);
            total = subtotal + tax;
        } else {
            total = val;
            subtotal = val / (1 + (rate / 100));
            tax = total - subtotal;
        }

        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resSubtotal.textContent = fmt(subtotal);
        resTax.textContent = fmt(tax);
        resTotal.textContent = fmt(total);
    };

    // Mode Switching
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.dataset.mode;

            if (currentMode === 'add') {
                priceLabel.textContent = 'Net Price (Amount)';
                subtotalLbl.textContent = 'Subtotal (Net)';
                totalLbl.textContent = 'Total (Gross)';
            } else {
                priceLabel.textContent = 'Gross Price (Amount)';
                subtotalLbl.textContent = 'Extracted Price (Net)';
                totalLbl.textContent = 'Initial Total (Gross)';
            }
            calculate();
        });
    });

    // Listeners
    amountIn.addEventListener('input', calculate);
    taxRateIn.addEventListener('input', calculate);

    // Initial check
    calculate();
});
