/**
 * Habit Tracker Logic
 * Handles: Monthly grid generation, streak calculation, and persistence
 */

document.addEventListener('DOMContentLoaded', () => {
    const habitInput = document.getElementById('habit-input');
    const btnAddHabit = document.getElementById('btn-add-habit');
    const habitList = document.getElementById('habit-list');
    const monthLbl = document.getElementById('current-month-lbl');

    const STORAGE_KEY = 'multi-tool-habits';
    let habits = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // 1. Core Logic
    const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));

    const addHabit = () => {
        const name = habitInput.value.trim();
        if (!name) return;

        habits.push({
            id: Date.now(),
            name: name,
            checkedDays: [] // Indices of days checked (1-based)
        });
        habitInput.value = '';
        save();
        render();
    };

    const toggleDay = (habitId, day) => {
        const habit = habits.find(h => h.id === habitId);
        if (!habit) return;

        const idx = habit.checkedDays.indexOf(day);
        if (idx === -1) habit.checkedDays.push(day);
        else habit.checkedDays.splice(idx, 1);
        
        save();
        render();
    };

    const deleteHabit = (id) => {
        habits = habits.filter(h => h.id !== id);
        save();
        render();
    };

    const calculateStreak = (checkedDays) => {
        const sorted = [...checkedDays].sort((a, b) => b - a);
        const today = now.getDate();
        let streak = 0;
        let lastDay = today;

        // Check if today or yesterday was the last checked day to consider a streak active
        if (sorted.length === 0) return 0;
        if (sorted[0] < today - 1) return 0;

        // Simplify streak calc for current month
        for (let i = 0; i < sorted.length; i++) {
            if (i === 0) {
                streak = 1;
            } else {
                if (sorted[i] === sorted[i-1] - 1) streak++;
                else break;
            }
        }
        return streak;
    };

    // 2. Rendering
    const render = () => {
        monthLbl.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        habitList.innerHTML = '';

        habits.forEach(habit => {
            const row = document.createElement('div');
            row.className = 'habit-row';
            
            const streak = calculateStreak(habit.checkedDays);

            row.innerHTML = `
                <div class="habit-header">
                    <span class="habit-name">${escapeHtml(habit.name)}</span>
                    <div style="display:flex; gap:15px; align-items:center;">
                        <span class="streak-info"><i class="fas fa-fire"></i> ${streak} Day Streak</span>
                        <button class="btn-del" style="background:none; border:none; color:#e74c3c; cursor:pointer;"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
                <div class="day-grid" id="grid-${habit.id}"></div>
            `;

            const grid = row.querySelector(`#grid-${habit.id}`);
            for (let d = 1; d <= daysInMonth; d++) {
                const dayBox = document.createElement('div');
                dayBox.className = `day-box ${habit.checkedDays.includes(d) ? 'checked' : ''}`;
                dayBox.textContent = d;
                dayBox.onclick = () => toggleDay(habit.id, d);
                grid.appendChild(dayBox);
            }

            row.querySelector('.btn-del').onclick = () => deleteHabit(habit.id);
            habitList.appendChild(row);
        });
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // 3. Listeners
    btnAddHabit.addEventListener('click', addHabit);
    habitInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') addHabit(); });

    // Initial Render
    render();
});
