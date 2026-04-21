/**
 * Crontab Generator Logic
 * Handles: Visual multi-select to cron string conversion and human-readable explanation
 */

document.addEventListener('DOMContentLoaded', () => {
    const minSel = document.getElementById('cron-min');
    const hourSel = document.getElementById('cron-hour');
    const daySel = document.getElementById('cron-day');
    const monthSel = document.getElementById('cron-month');
    const dowSel = document.getElementById('cron-dow');

    const resultCron = document.getElementById('result-cron');
    const resultHuman = document.getElementById('result-human');
    const btnCopy = document.getElementById('btn-copy');
    const presetBtns = document.querySelectorAll('.preset-btn');

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // 1. Initialize Options
    const populate = (el, max, start=0, labels=null) => {
        for (let i = start; i <= max; i++) {
            const opt = document.createElement('option');
            opt.value = i;
            opt.textContent = labels ? labels[i - start] : (i < 10 ? '0' + i : i);
            el.appendChild(opt);
        }
    };

    populate(minSel, 59);
    populate(hourSel, 23);
    populate(daySel, 31, 1);
    populate(monthSel, 12, 1, monthNames);
    populate(dowSel, 6, 0, dayNames);

    // 2. Generation Logic
    const generate = () => {
        const min = getPartValues(minSel);
        const hour = getPartValues(hourSel);
        const day = getPartValues(daySel);
        const month = getPartValues(monthSel);
        const dow = getPartValues(dowSel);

        const cronStr = `${min} ${hour} ${day} ${month} ${dow}`;
        resultCron.textContent = cronStr;
        resultHuman.textContent = translate(min, hour, day, month, dow);
    };

    const getPartValues = (sel) => {
        const selected = Array.from(sel.selectedOptions).map(o => o.value);
        if (selected.length === 0) return '*';
        return selected.join(',');
    };

    const translate = (min, hour, day, month, dow) => {
        let h = "Every minute";
        if (min !== '*' || hour !== '*' || day !== '*' || month !== '*' || dow !== '*') {
            h = "At ";
            
            // Minutes/Hours
            if (min === '*' && hour === '*') h += "every minute";
            else if (hour === '*') h += `minute ${min} of every hour`;
            else if (min === '*') h += `every minute of hour ${hour}`;
            else h += `${hour < 10 ? '0'+hour : hour}:${min < 10 ? '0'+min : min}`;

            // Days/Months
            if (day !== '*') h += ` on day ${day} of the month`;
            if (month !== '*') h += ` in ${monthNames[month-1]}`;
            if (dow !== '*') h += ` on ${dow.split(',').map(d => dayNames[d]).join(', ')}`;
            
            if (h === "At ") h = "Complex schedule (see raw cron)";
        }
        return h;
    };

    // 3. Preset Logic
    const applyPreset = (str) => {
        const parts = str.split(' ');
        if (parts.length !== 5) return;

        [minSel, hourSel, daySel, monthSel, dowSel].forEach((sel, i) => {
            Array.from(sel.options).forEach(opt => {
                const part = parts[i];
                if (part === '*') opt.selected = false;
                else if (part.includes('/')) opt.selected = (opt.value % part.split('/')[1] === 0);
                else opt.selected = part.split(',').includes(opt.value);
            });
        });
        generate();
    };

    // 4. Listeners
    [minSel, hourSel, daySel, monthSel, dowSel].forEach(sel => {
        sel.addEventListener('change', generate);
    });

    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => applyPreset(btn.dataset.val));
    });

    btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(resultCron.textContent).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

    // Initial run
    generate();
});
