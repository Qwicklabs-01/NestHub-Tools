/**
 * BMI Calculator Logic
 * Handles: Metric/Imperial conversions and visual status mapping
 */

document.addEventListener('DOMContentLoaded', () => {
    const unitBtns = document.querySelectorAll('.unit-btn');
    const metricInputs = document.getElementById('metric-inputs');
    const imperialInputs = document.getElementById('imperial-inputs');

    const hCm = document.getElementById('height-cm');
    const wKg = document.getElementById('weight-kg');
    const hFt = document.getElementById('height-ft');
    const hIn = document.getElementById('height-in');
    const wLb = document.getElementById('weight-lb');

    const bmiVal = document.getElementById('bmi-value');
    const bmiStatus = document.getElementById('bmi-status');
    const gaugeArrow = document.getElementById('gauge-arrow');

    let currentUnit = 'metric';

    const calculate = () => {
        let bmi = 0;

        if (currentUnit === 'metric') {
            const h = parseFloat(hCm.value) / 100;
            const w = parseFloat(wKg.value);
            if (h > 0) bmi = w / (h * h);
        } else {
            const h = (parseFloat(hFt.value) * 12) + parseFloat(hIn.value);
            const w = parseFloat(wLb.value);
            if (h > 0) bmi = (w / (h * h)) * 703;
        }

        updateUI(bmi);
    };

    const updateUI = (bmi) => {
        if (!bmi || bmi === Infinity) {
            bmiVal.textContent = '--';
            return;
        }

        bmiVal.textContent = bmi.toFixed(1);

        let status = 'NORMAL WEIGHT';
        let color = '#2ecc71';
        let pos = 0;

        if (bmi < 18.5) {
            status = 'UNDERWEIGHT';
            color = '#3498db';
            pos = (bmi / 18.5) * 18.5; // Map to blue zone
        } else if (bmi < 25) {
            status = 'NORMAL WEIGHT';
            color = '#2ecc71';
            pos = 18.5 + ((bmi - 18.5) / 6.5) * 13; // Map to green zone
        } else if (bmi < 30) {
            status = 'OVERWEIGHT';
            color = '#f1c40f';
            pos = 31.5 + ((bmi - 25) / 5) * 10; // Map to yellow zone
        } else if (bmi < 35) {
            status = 'OBESE';
            color = '#e67e22';
            pos = 41.5 + ((bmi - 30) / 5) * 20; // Map to orange zone
        } else {
            status = 'EXTREME OBESE';
            color = '#e74c3c';
            pos = 61.5 + Math.min(38.5, ((bmi - 35) / 10) * 38.5); // Map to red zone
        }

        bmiStatus.textContent = status;
        bmiStatus.style.color = color;
        gaugeArrow.style.left = `${pos}%`;
    };

    // Mode Toggle
    unitBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            unitBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentUnit = btn.dataset.unit;

            if (currentUnit === 'metric') {
                metricInputs.style.display = 'grid';
                imperialInputs.style.display = 'none';
            } else {
                metricInputs.style.display = 'none';
                imperialInputs.style.display = 'grid';
            }
            calculate();
        });
    });

    // Listeners
    [hCm, wKg, hFt, hIn, wLb].forEach(input => {
        input.addEventListener('input', calculate);
    });

    // Initial
    calculate();
});
