/**
 * Payroll Cost Estimator Logic
 * Handles: Total Cost of Inclusion (TCO) math and burden rate visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    const salaryIn = document.getElementById('base-salary');
    const taxRateIn = document.getElementById('tax-rate');
    const benefitsIn = document.getElementById('benefits');

    const resTotal = document.getElementById('res-total');
    const resMonthly = document.getElementById('res-monthly');
    const burdenVal = document.getElementById('burden-val');
    const chartFill = document.getElementById('chart-fill');

    const update = () => {
        const salary = parseFloat(salaryIn.value) || 0;
        const taxRate = parseFloat(taxRateIn.value) || 0;
        const monthlyBenefits = parseFloat(benefitsIn.value) || 0;

        const annualTaxes = salary * (taxRate / 100);
        const annualBenefits = monthlyBenefits * 12;
        const totalCost = salary + annualTaxes + annualBenefits;
        
        const monthlyCost = totalCost / 12;
        const burdenRate = salary > 0 ? ((totalCost - salary) / salary) * 100 : 0;

        // Formatting
        const fmt = (num) => '$' + num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resTotal.textContent = fmt(totalCost);
        resMonthly.textContent = fmt(monthlyCost);
        burdenVal.textContent = `BURDEN RATE: ${burdenRate.toFixed(1)}%`;

        // Chart
        if (totalCost > 0) {
            const salaryPct = (salary / totalCost) * 100;
            chartFill.style.width = salaryPct + '%';
        } else {
            chartFill.style.width = '0%';
        }
    };

    // Listeners
    salaryIn.addEventListener('input', update);
    taxRateIn.addEventListener('input', update);
    benefitsIn.addEventListener('input', update);

    // Initial
    update();
});
