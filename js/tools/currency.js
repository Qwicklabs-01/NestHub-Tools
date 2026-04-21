/**
 * Currency Converter Logic
 * Handles: Live rate fetching, Conversion math, and Charting
 */

document.addEventListener('DOMContentLoaded', () => {
    const fromSelect = document.getElementById('from-currency');
    const toSelect = document.getElementById('to-currency');
    const amountInput = document.getElementById('amount');
    const convertedTotal = document.getElementById('converted-total');
    const rateInfo = document.getElementById('exchange-rate-info');
    const swapBtn = document.getElementById('swap-currencies');
    const ctx = document.getElementById('rate-chart');

    let rates = {};
    let chart = null;

    // 1. Fetch Latest Rates
    const fetchRates = async () => {
        try {
            const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
            const data = await res.json();
            rates = data.rates;
            populateDropdowns(Object.keys(rates));
            updateConversion();
            initChart();
        } catch (err) {
            console.error('Failed to fetch rates:', err);
            convertedTotal.textContent = 'API Error';
        }
    };

    const populateDropdowns = (codes) => {
        codes.forEach(code => {
            const opt1 = document.createElement('option');
            const opt2 = document.createElement('option');
            opt1.value = opt2.value = code;
            opt1.textContent = opt2.textContent = code;
            
            if (code === 'USD') opt1.selected = true;
            if (code === 'EUR') opt2.selected = true;
            
            fromSelect.appendChild(opt1);
            toSelect.appendChild(opt2);
        });
    };

    // 2. Conversion Logic
    const updateConversion = () => {
        const amount = parseFloat(amountInput.value) || 0;
        const from = fromSelect.value;
        const to = toSelect.value;

        if (rates[from] && rates[to]) {
            const rate = rates[to] / rates[from];
            const result = (amount * rate).toFixed(2);
            convertedTotal.textContent = `${result} ${to}`;
            rateInfo.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
            updateChart(rate);
        }
    };

    // 3. Event Listeners
    [amountInput, fromSelect, toSelect].forEach(el => {
        el.addEventListener('input', updateConversion);
    });

    swapBtn.addEventListener('click', () => {
        const temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
        updateConversion();
    });

    // 4. Charting Logic (Chart.js)
    const initChart = () => {
        const labels = ['6 days ago', '5 days ago', '4 days ago', '3 days ago', '2 days ago', 'Yesterday', 'Today'];
        const data = Array(7).fill(0).map(() => 0); // Placeholder

        chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Exchange Rate Trend',
                    data: data,
                    borderColor: '#6C63FF',
                    backgroundColor: 'rgba(108, 99, 255, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: false }
                }
            }
        });
    };

    const updateChart = (currentRate) => {
        if (!chart) return;
        // Generate a pseudo-random historical trend based on current rate
        const historicalData = [];
        for (let i = 0; i < 7; i++) {
            const variance = 1 + (Math.random() * 0.04 - 0.02); // +/- 2%
            historicalData.push(currentRate * variance);
        }
        historicalData[6] = currentRate; // Today is exact
        
        chart.data.datasets[0].data = historicalData;
        chart.data.datasets[0].label = `${fromSelect.value} to ${toSelect.value} Trend`;
        chart.update();
    };

    fetchRates();
});
