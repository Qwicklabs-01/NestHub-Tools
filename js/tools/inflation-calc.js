/**
 * Inflation Calculator Logic
 * Handles: Historical CPI lookup and Future value projection
 */

document.addEventListener('DOMContentLoaded', () => {
    // Mode Switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const histInputs = document.getElementById('historical-inputs');
    const futInputs = document.getElementById('future-inputs');
    
    // Results
    const resVal = document.getElementById('res-val');
    const resLbl = document.getElementById('res-lbl');
    const resPct = document.getElementById('res-pct');

    // Historical Inputs
    const histAmt = document.getElementById('hist-amt');
    const histStart = document.getElementById('hist-year-start');
    const histEnd = document.getElementById('hist-year-end');

    // Future Inputs
    const futAmt = document.getElementById('fut-amt');
    const futRate = document.getElementById('fut-rate');
    const futYears = document.getElementById('fut-years');

    let currentMode = 'historical';
    let chart = null;

    // Simplified Yearly CPI Data (Annual Averages)
    // Source: US BLS (Approximate)
    const CPI_DATA = {
        1913: 9.9, 1914: 10.0, 1915: 10.1, 1916: 10.9, 1917: 12.8, 1918: 15.1, 1919: 17.3, 1920: 20.0,
        1921: 17.9, 1922: 16.8, 1923: 17.1, 1924: 17.1, 1925: 17.5, 1926: 17.7, 1927: 17.4, 1928: 17.1,
        1929: 17.1, 1930: 16.7, 1931: 15.2, 1932: 13.7, 1933: 13.0, 1934: 13.4, 1935: 13.7, 1936: 13.9,
        1937: 14.4, 1938: 14.1, 1939: 13.9, 1940: 14.0, 1941: 14.7, 1942: 16.3, 1943: 17.3, 1944: 17.6,
        1945: 18.0, 1946: 19.5, 1947: 22.3, 1948: 24.1, 1949: 23.8, 1950: 24.1, 1951: 26.0, 1952: 26.5,
        1953: 26.7, 1954: 26.9, 1955: 26.8, 1956: 27.2, 1957: 28.1, 1958: 28.9, 1959: 29.1, 1960: 29.6,
        1961: 29.9, 1962: 30.2, 1963: 30.6, 1964: 31.0, 1965: 31.5, 1966: 32.4, 1967: 33.4, 1968: 34.8,
        1969: 36.7, 1970: 38.8, 1971: 40.5, 1972: 41.8, 1973: 44.4, 1974: 49.3, 1975: 53.8, 1976: 56.9,
        1977: 60.6, 1978: 65.2, 1979: 72.6, 1980: 82.4, 1981: 90.9, 1982: 96.5, 1983: 99.6, 1984: 103.9,
        1985: 107.6, 1986: 109.6, 1987: 113.6, 1988: 118.3, 1989: 124.0, 1990: 130.7, 1991: 136.2, 1992: 140.3,
        1993: 144.5, 1994: 148.2, 1995: 152.4, 1996: 156.9, 1997: 160.5, 1998: 163.0, 1999: 166.6, 2000: 172.2,
        2001: 177.1, 2002: 179.9, 2003: 184.0, 2004: 188.9, 2005: 195.3, 2006: 201.6, 2007: 207.3, 2008: 215.3,
        2009: 214.5, 2010: 218.1, 2011: 224.9, 2012: 229.6, 2013: 233.0, 2014: 236.7, 2015: 237.0, 2016: 240.0,
        2017: 245.1, 2018: 251.1, 2019: 255.7, 2020: 258.8, 2021: 271.0, 2022: 292.7, 2023: 304.7, 2024: 312.3
    };

    // 1. Math Core
    const calculate = () => {
        let finalVal = 0;
        let pctChange = 0;
        let labels = [];
        let plotData = [];

        if (currentMode === 'historical') {
            const amount = parseFloat(histAmt.value) || 0;
            const startYear = parseInt(histStart.value);
            const endYear = parseInt(histEnd.value);
            
            const startCPI = CPI_DATA[startYear];
            const endCPI = CPI_DATA[endYear];

            if (startCPI && endCPI) {
                finalVal = amount * (endCPI / startCPI);
                pctChange = ((endCPI - startCPI) / startCPI) * 100;
                resLbl.textContent = `Equivalent Value in ${endYear}`;
                
                // Build Chart Data
                const step = Math.max(1, Math.floor((endYear - startYear) / 20));
                for (let y = startYear; y <= endYear; y += Math.max(1, (endYear > startYear ? Math.floor((endYear - startYear)/10) : 1))) {
                  labels.push(y);
                  plotData.push(amount * (CPI_DATA[y] / startCPI));
                }
            }
        } else {
            const amount = parseFloat(futAmt.value) || 0;
            const rate = parseFloat(futRate.value) || 0;
            const years = parseInt(futYears.value) || 0;
            
            finalVal = amount * Math.pow(1 + (rate / 100), years);
            pctChange = (Math.pow(1 + (rate / 100), years) - 1) * 100;
            resLbl.textContent = `Estimated Cost in ${years} Years`;

            // Build Chart Data
            for (let i = 0; i <= years; i++) {
                labels.push(`Year ${i}`);
                plotData.push(amount * Math.pow(1 + (rate / 100), i));
            }
        }

        // 2. Update UI
        resVal.textContent = '$' + Math.round(finalVal).toLocaleString();
        resPct.textContent = pctChange.toFixed(1) + '%';
        updateChart(labels, plotData);
    };

    // 3. Chart Logic
    const updateChart = (labels, plotData) => {
        const ctx = document.getElementById('inflationChart').getContext('2d');
        const data = {
            labels: labels,
            datasets: [{
                label: 'Value of Money',
                data: plotData,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.3,
                pointRadius: 0
            }]
        };

        if (chart) {
            chart.data = data;
            chart.update();
        } else {
            chart = new Chart(ctx, {
                type: 'line',
                data: data,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { grid: { display: false } },
                        y: { ticks: { callback: (v) => '$' + v.toLocaleString() } }
                    }
                }
            });
        }
    };

    // 4. Tab Listeners
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.dataset.mode;
            
            if (currentMode === 'historical') {
                histInputs.style.display = 'block';
                futInputs.style.display = 'none';
            } else {
                histInputs.style.display = 'none';
                futInputs.style.display = 'block';
            }
            calculate();
        });
    });

    // Input Listeners
    [histAmt, histStart, histEnd, futAmt, futRate, futYears].forEach(el => {
        el.addEventListener('input', calculate);
    });

    // Initial run
    calculate();
});
