/**
 * Pomodoro Timer Logic
 * Handles: Countdown, mode switching, audio alerts, and notifications
 */

document.addEventListener('DOMContentLoaded', () => {
    const timeLeftDisp = document.getElementById('time-left');
    const startBtn = document.getElementById('start-timer');
    const resetBtn = document.getElementById('reset-timer');
    const modeBtns = document.querySelectorAll('.mode-btn');
    const notifBtn = document.getElementById('toggle-notif');

    let timeLeft = 1500; // 25 min default
    let timerId = null;
    let isRunning = false;
    let currentMode = 'focus';

    // 1. Core Timer Logic
    const start = () => {
        if (isRunning) {
            pause();
            return;
        }
        
        isRunning = true;
        startBtn.innerHTML = '<i class="fas fa-pause"></i>';
        
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(timerId);
                onFinish();
            }
        }, 1000);
    };

    const pause = () => {
        isRunning = false;
        clearInterval(timerId);
        startBtn.innerHTML = '<i class="fas fa-play"></i>';
    };

    const reset = () => {
        pause();
        const activeMode = document.querySelector('.mode-btn.active');
        timeLeft = parseInt(activeMode.dataset.time);
        updateDisplay();
    };

    const updateDisplay = () => {
        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        const timeStr = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
        timeLeftDisp.textContent = timeStr;
        document.title = `(${timeStr}) Pomodoro - NestHub`;
    };

    const onFinish = () => {
        // Audio Notification
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
        audio.play().catch(() => console.log("Audio blocked by browser policy"));

        // Browser Notification
        if (Notification.permission === 'granted') {
            new Notification('Time is up!', {
                body: currentMode === 'focus' ? 'Take a break!' : 'Back to work!',
                icon: 'https://cdn-icons-png.flaticon.com/512/3239/3239244.png'
            });
        }
        
        isRunning = false;
        startBtn.innerHTML = '<i class="fas fa-play"></i>';
    };

    // 2. Mode Switching
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentMode = btn.dataset.mode;
            timeLeft = parseInt(btn.dataset.time);
            pause();
            updateDisplay();
        });
    });

    // 3. Listeners
    startBtn.addEventListener('click', start);
    resetBtn.addEventListener('click', reset);

    notifBtn.addEventListener('click', () => {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                notifBtn.style.color = 'var(--accent-primary)';
                alert('Notifications enabled!');
            }
        });
    });

    // Initial check
    updateDisplay();
});
