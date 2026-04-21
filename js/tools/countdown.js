/**
 * Event Countdown Logic
 * Handles: Real-time difference calculation and UI card updates
 */

document.addEventListener('DOMContentLoaded', () => {
    const eventIn = document.getElementById('event-name');
    const dateIn = document.getElementById('target-date');
    const timeIn = document.getElementById('target-time');
    const btnSet = document.getElementById('btn-start');

    const titleDisplay = document.getElementById('event-title-display');
    const msgDisplay = document.getElementById('msg-display');
    const cards = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        mins: document.getElementById('minutes'),
        secs: document.getElementById('seconds')
    };

    let countdownInterval = null;
    let target = null;

    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateIn.value = tomorrow.toISOString().split('T')[0];

    const update = () => {
        const now = new Date().getTime();
        const dist = target - now;

        if (dist < 0) {
            clearInterval(countdownInterval);
            Object.values(cards).forEach(c => c.textContent = '00');
            msgDisplay.style.display = 'block';
            return;
        }

        msgDisplay.style.display = 'none';

        const d = Math.floor(dist / (1000 * 60 * 60 * 24));
        const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((dist % (1000 * 60)) / 1000);

        const pad = (n) => n.toString().padStart(2, '0');

        cards.days.textContent = pad(d);
        cards.hours.textContent = pad(h);
        cards.mins.textContent = pad(m);
        cards.secs.textContent = pad(s);
    };

    const startTimer = () => {
        const dVal = dateIn.value;
        const tVal = timeIn.value || '00:00';
        
        if (!dVal) return alert('Select a date');

        target = new Date(`${dVal}T${tVal}`).getTime();
        titleDisplay.textContent = eventIn.value.toUpperCase() || 'EVENT';

        if (countdownInterval) clearInterval(countdownInterval);
        
        update();
        countdownInterval = setInterval(update, 1000);
    };

    btnSet.addEventListener('click', startTimer);

    // Initial Start
    startTimer();
});
