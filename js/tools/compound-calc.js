/**
 * Compound Interest Calculator Logic
 * Handles: Wealth projection math and Chart.js growth visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    const initialInvInput = document.getElementById('initial-inv');
    const monthlyContInput = document.getElementById('monthly-cont');
    const interestRateInput = document.getElementById('interest-rate');
    const yearsInput = document.getElementById('years');
    const compoundingSelect = document.getElementById('compounding');

    const fvDisp = document.getElementById('res-fv');
    const contDisp = document.getElementById('res-cont');
    const intDisp = document.getElementById('res-int');

    let chart = null;

    // 1. Calculation Core
    const calculate = () => {
        const principal = parseFloat(initialInvInput.value) || 0;
        const monthlyPmt = parseFloat(monthlyContInput.value) || 0;
        const annualRate = (parseFloat(interestRateInput.rate) || 8) / 100;
        const years = parseInt(yearsInput.value) || 1;
        const compoundingFreq = parseInt(compoundingSelect.value);

        const annualRateInputVal = parseFloat(interestRateInput.value) / 100;

        let totalBalance = principal;
        let totalContributed = principal;
        
        const labels = [];
        const contributionData = [];
        const interestData = [];

        // We'll calculate monthly to get smooth chart data
        for (let y = 1; y <= years; y++) {
            // Apply compounding and contributions for each month of the year
            for (let m = 1; m <= 12; m++) {
                // Approximate monthly compounding for the chart logic
                const monthlyRate = annualRateInputVal / 12;
                totalBalance = (totalBalance + monthlyPmt) * (1 + monthlyRate);
                totalContributed += monthlyPmt;
            }

            labels.push(`Year ${y}`);
            contributionData.push(Math.round(totalContributed));
            interestData.push(Math.round(totalBalance - totalContributed));
        }

        // 2. Update UI Stats
        fvDisp.textContent = formatCurrency(totalBalance);
        contDisp.textContent = formatCurrency(totalContributed);
        intDisp.textContent = formatCurrency(totalBalance - totalContributed);

        updateChart(labels, contributionData, interestData);
    };

    const formatCurrency = (val) => {
        return '$' + Math.round(val).toLocaleString();
    };

    // 3. Chart Logic
    const updateChart = (labels, contData, intData) => {
        const ctx = document.getElementById('growthChart').getContext('2d');
        const data = {
            labels: labels,
            datasets: [
                {
                    label: 'Total Contributions',
                    data: contData,
                    backgroundColor: '#3498db',
                    stack: 'Stack 0',
                },
                {
                    label: 'Interest Earned',
                    data: intData,
                    backgroundColor: '#2ecc71',
                    stack: 'Stack 0',
                }
            ]
        };

        if (chart) {
            chart.data = data;
            chart.update();
        } else {
            chart = new Chart(ctx, {
                type: 'bar',
                data: data,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { stacked: true },
                        y: { 
                            stacked: true,
                            ticks: {
                                callback: (value) => '$' + value.toLocaleString()
                            }
                        }
                    },
                    plugins: {
                        tooltip: {
                            callbacks: {
                                label: (context) => {
                                    return context.dataset.label + ': ' + formatCurrency(context.raw);
                                }
                            }
                        }
                    }
                }
            });
        }
    };

    // 4. Listeners
    [initialInvInput, monthlyContInput, interestRateInput, yearsInput, compoundingSelect].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial run
    calculate();
});
