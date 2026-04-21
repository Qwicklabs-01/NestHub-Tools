/**
 * Time Zone Planner Logic
 * Handles: Multi-timezone offset calculation and activity mapping
 */

document.addEventListener('DOMContentLoaded', () => {
    const cityChips = document.querySelectorAll('.city-chip');
    const timelineGrid = document.getElementById('timeline-grid');
    const timeSlider = document.getElementById('time-slider');
    const selectedTimeDisp = document.getElementById('selected-time');

    let activeCities = [];

    const getLocalHour = (baseGmtHour, tz) => {
        const d = new Date();
        d.setUTCHours(baseGmtHour, 0, 0, 0);
        const localStr = d.toLocaleTimeString('en-US', { timeZone: tz, hour12: false, hour: 'numeric' });
        return parseInt(localStr);
    };

    const getStatusClass = (hour) => {
        if (hour >= 9 && hour < 17) return 'h-work';
        if ((hour >= 7 && hour < 9) || (hour >= 17 && hour < 22)) return 'h-social';
        return 'h-sleep';
    };

    const render = () => {
        timelineGrid.innerHTML = '';
        const currentGmtHour = parseInt(timeSlider.value);
        
        activeCities.forEach(city => {
            const row = document.createElement('div');
            row.className = 'city-row';
            
            // Info Column
            const info = document.createElement('div');
            const d = new Date();
            d.setUTCHours(currentGmtHour, 0, 0, 0);
            const timeStr = d.toLocaleTimeString('en-US', { timeZone: city.tz, hour: 'numeric', minute: '2-digit', hour12: true });
            
            info.innerHTML = `
                <div class="city-name">${city.name}</div>
                <div class="city-time">${timeStr}</div>
            `;
            
            // Strip Column
            const strip = document.createElement('div');
            strip.className = 'hour-strip';
            
            for (let h = 0; h < 24; h++) {
                const localH = getLocalHour(h, city.tz);
                const cell = document.createElement('div');
                cell.className = `hour-cell ${getStatusClass(localH)}`;
                cell.title = `Local Time: ${localH}:00`;
                strip.appendChild(cell);
            }

            // Current selection indicator
            const indicator = document.createElement('div');
            indicator.className = 'current-indicator';
            indicator.style.left = `${(currentGmtHour / 24) * 100}%`;
            strip.appendChild(indicator);

            row.appendChild(info);
            row.appendChild(strip);
            timelineGrid.appendChild(row);
        });

        // Update Slider Display
        const gdt = new Date();
        gdt.setUTCHours(currentGmtHour, 0, 0, 0);
        selectedTimeDisp.textContent = gdt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'GMT' }) + ' GMT';
    };

    cityChips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
            updateActiveList();
            render();
        });
    });

    const updateActiveList = () => {
        activeCities = [];
        document.querySelectorAll('.city-chip.active').forEach(c => {
            activeCities.push({ name: c.dataset.city, tz: c.dataset.tz });
        });
    };

    timeSlider.addEventListener('input', render);

    // Initial
    updateActiveList();
    render();
});
