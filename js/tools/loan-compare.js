/**
 * Loan Comparison Logic
 * Handles: Side-by-side amortization and savings calculation
 */

document.addEventListener('DOMContentLoaded', () => {
    // Pane A
    const amtA = document.getElementById('amt-a');
    const rateA = document.getElementById('rate-a');
    const termA = document.getElementById('term-a');
    const payA = document.getElementById('pay-a');
    const intA = document.getElementById('int-a');
    const costA = document.getElementById('cost-a');

    // Pane B
    const amtB = document.getElementById('amt-b');
    const rateB = document.getElementById('rate-b');
    const termB = document.getElementById('term-b');
    const payB = document.getElementById('pay-b');
    const intB = document.getElementById('int-b');
    const costB = document.getElementById('cost-b');

    // Winner section
    const savingsHero = document.getElementById('savings-hero');
    const savingsVal = document.getElementById('savings-val');
    const savingsLbl = document.getElementById('savings-lbl');

    const calculate = () => {
        const resA = calcLoan(parseFloat(amtA.value) || 0, parseFloat(rateA.value) || 0, parseInt(termA.value) || 1);
        const resB = calcLoan(parseFloat(amtB.value) || 0, parseFloat(rateB.value) || 0, parseInt(termB.value) || 1);

        // Update A
        payA.textContent = format(resA.payment);
        intA.textContent = format(resA.totalInterest);
        costA.textContent = format(resA.totalCost);

        // Update B
        payB.textContent = format(resB.payment);
        intB.textContent = format(resB.totalInterest);
        costB.textContent = format(resB.totalCost);

        // Comparison
        const diff = resA.totalCost - resB.totalCost;
        if (Math.abs(diff) > 1) {
            savingsHero.style.display = 'block';
            if (diff > 0) {
                savingsLbl.textContent = 'Potential Interest Savings (Scenario B)';
                savingsVal.textContent = format(diff);
            } else {
                savingsLbl.textContent = 'Potential Interest Savings (Scenario A)';
                savingsVal.textContent = format(Math.abs(diff));
            }
        } else {
            savingsHero.style.display = 'none';
        }
    };

    const calcLoan = (p, yearlyRate, years) => {
        const r = yearlyRate / 100 / 12;
        const n = years * 12;
        
        let payment = 0;
        if (r === 0) {
            payment = p / n;
        } else {
            payment = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        }

        const totalCost = payment * n;
        const totalInterest = totalCost - p;

        return { payment, totalCost, totalInterest };
    };

    const format = (v) => '$' + Math.round(v).toLocaleString();

    // Listeners
    [amtA, rateA, termA, amtB, rateB, termB].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial run
    calculate();
});
