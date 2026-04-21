/**
 * Event Expense Tracker Logic
 * Handles: LocalStorage persistence, Variance math, and CSV export
 */

document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('budget-tbody');
    const nameIn = document.getElementById('item-name');
    const catIn = document.getElementById('item-cat');
    const estIn = document.getElementById('item-est');
    const actIn = document.getElementById('item-act');
    const btnAdd = document.getElementById('btn-add');
    const btnExport = document.getElementById('btn-export');
    const btnClear = document.getElementById('btn-clear');

    const totalEstDisp = document.getElementById('total-est');
    const totalActDisp = document.getElementById('total-act');
    const totalVarDisp = document.getElementById('total-var');
    const budgetProgress = document.getElementById('budget-progress');

    let items = JSON.parse(localStorage.getItem('mt_event_budget')) || [];

    const save = () => {
        localStorage.setItem('mt_event_budget', JSON.stringify(items));
        render();
    };

    const render = () => {
        tableBody.innerHTML = '';
        let sumEst = 0, sumAct = 0;

        items.forEach((item, idx) => {
            sumEst += item.est;
            sumAct += item.act;
            const variance = item.est - item.act;
            const varClass = variance >= 0 ? 'under-budget' : 'over-budget';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td style="text-transform:capitalize;">${item.cat}</td>
                <td>${item.name}</td>
                <td>$${item.est.toFixed(2)}</td>
                <td>$${item.act.toFixed(2)}</td>
                <td class="${varClass}">${variance >= 0 ? 'UNDER' : 'OVER'}</td>
                <td>
                    <i class="fas fa-trash btn-del" onclick="deleteItem(${idx})" style="color:#e74c3c; cursor:pointer;"></i>
                </td>
            `;
            tableBody.appendChild(row);
        });

        const totalVar = sumEst - sumAct;
        totalEstDisp.textContent = `$${sumEst.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        totalActDisp.textContent = `$${sumAct.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        totalVarDisp.textContent = `$${Math.abs(totalVar).toLocaleString(undefined, {minimumFractionDigits: 2})}`;
        totalVarDisp.className = `val ${totalVar >= 0 ? 'under-budget' : 'over-budget'}`;

        // Progress Bar
        const pct = sumEst > 0 ? (sumAct / sumEst) * 100 : 0;
        budgetProgress.style.width = Math.min(100, pct) + '%';
        budgetProgress.style.backgroundColor = pct > 100 ? '#e74c3c' : 'var(--accent-primary)';
    };

    window.deleteItem = (index) => {
        if (confirm('Remove this expense?')) {
            items.splice(index, 1);
            save();
        }
    };

    btnAdd.addEventListener('click', () => {
        const name = nameIn.value.trim();
        const est = parseFloat(estIn.value) || 0;
        const act = parseFloat(actIn.value) || 0;

        if (!name) return alert('Enter an item name');

        items.push({
            name: name,
            cat: catIn.value,
            est: est,
            act: act
        });

        nameIn.value = '';
        estIn.value = '';
        actIn.value = '';
        save();
    });

    btnClear.addEventListener('click', () => {
        if (confirm('Clear all budget items?')) {
            items = [];
            save();
        }
    });

    btnExport.addEventListener('click', () => {
        if (items.length === 0) return alert('No data to export');
        const headers = "Category,Name,Estimated,Actual,Variance\n";
        const content = items.map(i => `"${i.cat}","${i.name}",${i.est},${i.act},${i.est - i.act}`).join("\n");
        const blob = new Blob([headers + content], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'event_budget.csv';
        a.click();
    });

    // Initial
    render();
});
