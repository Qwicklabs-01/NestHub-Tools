/**
 * Unit Converter Logic
 * Handles: Multi-category conversion with instant results
 */

document.addEventListener('DOMContentLoaded', () => {
    const fromVal = document.getElementById('from-val');
    const toVal = document.getElementById('to-val');
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    const nav = document.getElementById('category-nav');

    // 1. Conversion Factors (Relative to a base unit for each category)
    const dataMap = {
        length: {
            base: 'meter',
            units: {
                'millimeter': 0.001,
                'centimeter': 0.01,
                'meter': 1,
                'kilometer': 1000,
                'inch': 0.0254,
                'foot': 0.3048,
                'yard': 0.9144,
                'mile': 1609.34
            }
        },
        weight: {
            base: 'gram',
            units: {
                'milligram': 0.001,
                'gram': 1,
                'kilogram': 1000,
                'ounce': 28.3495,
                'pound': 453.592,
                'ton (metric)': 1000000
            }
        },
        data: {
            base: 'byte',
            units: {
                'Byte': 1,
                'Kilobyte': 1024,
                'Megabyte': 1024**2,
                'Gigabyte': 1024**3,
                'Terabyte': 1024**4
            }
        },
        area: {
            base: 'sq_meter',
            units: {
                'sq meter': 1,
                'sq foot': 0.092903,
                'acre': 4046.86,
                'hectare': 10000,
                'sq kilometer': 1000000
            }
        },
        volume: {
            base: 'liter',
            units: {
                'milliliter': 0.001,
                'liter': 1,
                'gallon (US)': 3.78541,
                'quart (US)': 0.946353,
                'cubic meter': 1000
            }
        },
        temp: {
            custom: true, // Special handling
            units: ['Celsius', 'Fahrenheit', 'Kelvin']
        }
    };

    let currentCat = 'length';

    // 2. Category Navigation
    if (nav) {
        nav.addEventListener('click', (e) => {
            const btn = e.target.closest('.category-btn');
            if (!btn) return;

            // UI Update
            nav.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Logic Update
            currentCat = btn.dataset.cat;
            populateUnits();
            convert();
        });
    }

    const populateUnits = () => {
        if (!fromUnit || !toUnit) return;
        fromUnit.innerHTML = '';
        toUnit.innerHTML = '';
        
        const cat = dataMap[currentCat];
        const unitList = cat.custom ? cat.units : Object.keys(cat.units);

        unitList.forEach((unit, idx) => {
            const opt1 = document.createElement('option');
            const opt2 = document.createElement('option');
            opt1.value = opt2.value = unit;
            opt1.textContent = opt2.textContent = unit;
            
            // Selection logic
            if (idx === 0) opt1.selected = true;
            if (idx === 1 || unitList.length === 1) opt2.selected = true;

            fromUnit.appendChild(opt1);
            toUnit.appendChild(opt2);
        });
    };

    // 3. Conversion Core
    const convert = () => {
        if (!fromVal || !toVal) return;
        const val = parseFloat(fromVal.value);
        if (isNaN(val)) {
            toVal.value = '';
            return;
        }

        const from = fromUnit.value;
        const to = toUnit.value;

        if (currentCat === 'temp') {
            toVal.value = convertTemp(val, from, to).toFixed(2);
        } else {
            const cat = dataMap[currentCat];
            const baseVal = val * cat.units[from];
            const result = baseVal / cat.units[to];
            toVal.value = result.toLocaleString(undefined, { maximumFractionDigits: 6 });
        }
    };

    const convertTemp = (v, f, t) => {
        if (f === t) return v;
        let c;
        if (f === 'Celsius') c = v;
        else if (f === 'Fahrenheit') c = (v - 32) * 5/9;
        else if (f === 'Kelvin') c = v - 273.15;

        if (t === 'Celsius') return c;
        if (t === 'Fahrenheit') return (c * 9/5) + 32;
        if (t === 'Kelvin') return c + 273.15;
    };

    // Listeners
    if (fromVal) fromVal.addEventListener('input', convert);
    if (fromUnit) fromUnit.addEventListener('input', convert);
    if (toUnit) toUnit.addEventListener('input', convert);

    // Initial Load
    populateUnits();
    convert();
});
