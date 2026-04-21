/**
 * Seating Chart Logic
 * Handles: Drag and drop assignment and persistence
 */

document.addEventListener('DOMContentLoaded', () => {
    const unassignedList = document.getElementById('unassigned-list');
    const floorPlan = document.getElementById('floor-plan');

    // State
    let guests = [];
    let assignments = JSON.parse(localStorage.getItem('mt_seating_plan')) || {};

    // Load Guests from Guest List Manager Tool if present
    const loadData = () => {
        const storedGuests = JSON.parse(localStorage.getItem('mt_guest_list')) || [];
        // Extract names of those "Going"
        guests = storedGuests
            .filter(g => g.status === 'going')
            .map(g => g.name);

        if (guests.length === 0) {
            // Default placeholder if search is empty
            guests = ["Guest A", "Guest B", "Guest C", "Guest D"];
        }
        
        render();
    };

    const save = () => {
        localStorage.setItem('mt_seating_plan', JSON.stringify(assignments));
    };

    const render = () => {
        // Clear and Draw Tables
        floorPlan.innerHTML = '';
        for (let i = 1; i <= 12; i++) {
            const tableId = `Table ${i}`;
            const tableData = assignments[tableId] || [];
            
            const tableEl = document.createElement('div');
            tableEl.className = 'table-card';
            tableEl.id = `table-${i}`;
            tableEl.innerHTML = `
                <div class="table-header">
                    <span>TABLE ${i}</span>
                    <span>${tableData.length}/10</span>
                </div>
                <div class="assigned-list" id="list-${i}"></div>
            `;

            // Drag events for table
            tableEl.addEventListener('dragover', (e) => {
                e.preventDefault();
                tableEl.classList.add('drag-over');
            });
            tableEl.addEventListener('dragleave', () => tableEl.classList.remove('drag-over'));
            tableEl.addEventListener('drop', (e) => handleDrop(e, tableId, tableEl));

            const listEl = tableEl.querySelector('.assigned-list');
            tableData.forEach((name, nameIdx) => {
                const gEl = document.createElement('div');
                gEl.className = 'assigned-guest';
                gEl.innerHTML = `
                    ${name}
                    <i class="fas fa-times btn-unassign" onclick="unassign('${tableId}', ${nameIdx})"></i>
                `;
                listEl.appendChild(gEl);
            });

            floorPlan.appendChild(tableEl);
        }

        // Sidebar
        unassignedList.innerHTML = '';
        // Find guests not in any assignment
        const allAssigned = Object.values(assignments).flat();
        guests.forEach(name => {
            const isAssigned = allAssigned.includes(name);
            const item = document.createElement('div');
            item.className = `guest-item ${isAssigned ? 'assigned' : ''}`;
            item.textContent = name;
            item.draggable = !isAssigned;
            item.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', name);
            });
            unassignedList.appendChild(item);
        });
    };

    const handleDrop = (e, tableId, el) => {
        e.preventDefault();
        el.classList.remove('drag-over');
        const name = e.dataTransfer.getData('text/plain');
        
        if (!assignments[tableId]) assignments[tableId] = [];
        if (assignments[tableId].length >= 10) return alert('Table full');
        
        assignments[tableId].push(name);
        save();
        render();
    };

    window.unassign = (tableId, idx) => {
        assignments[tableId].splice(idx, 1);
        if (assignments[tableId].length === 0) delete assignments[tableId];
        save();
        render();
    };

    // Initial Load
    loadData();
});
