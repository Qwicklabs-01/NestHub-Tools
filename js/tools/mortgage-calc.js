/**
 * Mortgage Calculator Logic
 * Handles: Amortization math and Chart.js visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    const homePriceInput = document.getElementById('home-price');
    const downPaymentInput = document.getElementById('down-payment');
    const interestRateInput = document.getElementById('interest-rate');
    const loanTermSelect = document.getElementById('loan-term');
    const taxRateInput = document.getElementById('tax-rate');
    const insuranceInput = document.getElementById('insurance');

    const monthlyPaymentDisp = document.getElementById('monthly-payment');
    const totalPrincipalDisp = document.getElementById('res-total-principal');
    const totalInterestDisp = document.getElementById('res-total-interest');
    const monthlyTaxDisp = document.getElementById('res-tax-monthly');
    const monthlyInsDisp = document.getElementById('res-ins-monthly');

    let chart = null;

    // 1. Core Math
    const calculate = () => {
        const p = parseFloat(homePriceInput.value) || 0;
        const d = parseFloat(downPaymentInput.value) || 0;
        const loanAmount = p - d;
        
        const annualRate = parseFloat(interestRateInput.value) || 0;
        const r = annualRate / 100 / 12;
        
        const years = parseInt(loanTermSelect.value);
        const n = years * 12;

        // Principal and Interest Monthly
        let piPayment = 0;
        if (r === 0) {
            piPayment = loanAmount / n;
        } else {
            piPayment = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        }

        // Monthly Tax and Insurance
        const monthlyTax = (p * (parseFloat(taxRateInput.value) || 0) / 100) / 12;
        const monthlyIns = (parseFloat(insuranceInput.value) || 0) / 12;

        const totalMonthly = piPayment + monthlyTax + monthlyIns;

        // Lifetime Stats
        const totalPaid = piPayment * n;
        const totalInterest = totalPaid - loanAmount;

        // 2. Update UI
        monthlyPaymentDisp.textContent = formatCurrency(totalMonthly);
        totalPrincipalDisp.textContent = formatCurrency(loanAmount);
        totalInterestDisp.textContent = formatCurrency(totalInterest);
        monthlyTaxDisp.textContent = formatCurrency(monthlyTax);
        monthlyInsDisp.textContent = formatCurrency(monthlyIns);

        updateChart(piPayment, monthlyTax, monthlyIns);
    };

    const formatCurrency = (val) => {
        return '$' + Math.round(val).toLocaleString();
    };

    // 3. Chart Initialization
    const updateChart = (pi, tax, ins) => {
        const ctx = document.getElementById('paymentChart').getContext('2d');
        const data = {
            labels: ['P&I', 'Tax', 'Insurance'],
            datasets: [{
                data: [pi, tax, ins],
                backgroundColor: ['#3498db', '#e74c3c', '#2ecc71'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        };

        if (chart) {
            chart.data = data;
            chart.update();
        } else {
            chart = new Chart(ctx, {
                type: 'doughnut',
                data: data,
                options: {
                    cutout: '70%',
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }
    };

    // 4. Listeners
    [homePriceInput, downPaymentInput, interestRateInput, loanTermSelect, taxRateInput, insuranceInput].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial run
    calculate();
});
