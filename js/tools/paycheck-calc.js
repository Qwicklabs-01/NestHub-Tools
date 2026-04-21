/**
 * Paycheck Calculator Logic
 * Handles: Progressive tax bracket math and pay frequency normalization
 */

document.addEventListener('DOMContentLoaded', () => {
    const salaryIn = document.getElementById('salary');
    const freqIn = document.getElementById('frequency');
    const deductIn = document.getElementById('deductions');

    const resNet = document.getElementById('res-net');
    const resGross = document.getElementById('res-gross');
    const resTax = document.getElementById('res-tax');
    const resDeduct = document.getElementById('res-deduct');

    const calculateTax = (annual) => {
        // Simplified Progressive Bracket Model (Approx US/Global Federal Avg)
        let tax = 0;
        if (annual > 95000) {
            tax += (annual - 95000) * 0.24;
            annual = 95000;
        }
        if (annual > 45000) {
            tax += (annual - 45000) * 0.22;
            annual = 45000;
        }
        if (annual > 12000) {
            tax += (annual - 12000) * 0.12;
            annual = 12000;
        }
        // $0-12k is 0% based on standard deductions in many systems
        return tax;
    };

    const update = () => {
        const annual = parseFloat(salaryIn.value) || 0;
        const freq = parseFloat(freqIn.value) || 12;
        const deduct = parseFloat(deductIn.value) || 0;

        const grossPeriod = annual / freq;
        const taxAnnual = calculateTax(annual);
        const taxPeriod = taxAnnual / freq;
        const netPeriod = Math.max(0, grossPeriod - taxPeriod - deduct);

        // Formatting
        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resNet.textContent = fmt(netPeriod);
        resGross.textContent = fmt(grossPeriod);
        resTax.textContent = '-' + fmt(taxPeriod);
        resDeduct.textContent = '-' + fmt(deduct);
    };

    // Listeners
    salaryIn.addEventListener('input', update);
    freqIn.addEventListener('change', update);
    deductIn.addEventListener('input', update);

    // Initial check
    update();
});
