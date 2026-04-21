/**
 * Ideal Weight Calculator Logic
 * Handles: Multi-formula clinical body weight modeling (Devine, Robinson, Miller, Hamwi)
 */

document.addEventListener('DOMContentLoaded', () => {
    const genderIn = document.getElementById('gender');
    const heightIn = document.getElementById('height-cm');

    const resDevine = document.getElementById('res-devine');
    const resRobinson = document.getElementById('res-robinson');
    const resMiller = document.getElementById('res-miller');
    const resHamwi = document.getElementById('res-hamwi');
    const resRange = document.getElementById('res-range');

    const calculate = () => {
        const gender = genderIn.value;
        const hCm = parseFloat(heightIn.value) || 0;
        
        if (hCm === 0) return;

        const hInches = hCm / 2.54;
        const over5ft = Math.max(0, hInches - 60);

        let d, r, m, h;

        if (gender === 'male') {
            d = 50 + (2.3 * over5ft);
            r = 52 + (1.9 * over5ft);
            m = 56.2 + (1.41 * over5ft);
            h = 48 + (2.7 * over5ft);
        } else {
            d = 45.5 + (2.3 * over5ft);
            r = 49 + (1.7 * over5ft);
            m = 53.1 + (1.36 * over5ft);
            h = 45.5 + (2.2 * over5ft);
        }

        const results = [d, r, m, h];
        const minW = Math.min(...results);
        const maxW = Math.max(...results);

        // Rendering
        const fmt = (num) => num.toFixed(1) + ' kg';
        
        resDevine.textContent = fmt(d);
        resRobinson.textContent = fmt(r);
        resMiller.textContent = fmt(m);
        resHamwi.textContent = fmt(h);

        resRange.textContent = `${Math.round(minW)} - ${Math.round(maxW)} kg`;
    };

    // Listeners
    genderIn.addEventListener('change', calculate);
    heightIn.addEventListener('input', calculate);

    // Initial check
    calculate();
});
