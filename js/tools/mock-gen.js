/**
 * Mock Data Generator Logic
 * Handles: Schema-based random data generation and multi-format export
 */

document.addEventListener('DOMContentLoaded', () => {
    const colList = document.getElementById('column-list');
    const btnAddCol = document.getElementById('btn-add-col');
    const btnGenerate = document.getElementById('btn-generate');
    const btnCopy = document.getElementById('btn-copy');
    const resultDisplay = document.getElementById('result-display');
    const exportFormat = document.getElementById('export-format');
    const rowCountInput = document.getElementById('row-count');

    const mockData = {
        first: ["James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen"],
        last: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"],
        domain: ["gmail.com", "yahoo.com", "outlook.com", "example.com", "company.net", "service.org"],
        city: ["New York", "London", "Tokyo", "Paris", "Berlin", "Sydney", "Mumbai", "Sao Paulo", "Toronto"]
    };

    // 1. Column Management
    const addColumn = (name = 'id', type = 'uuid') => {
        const row = document.createElement('div');
        row.className = 'column-row';
        row.innerHTML = `
            <input type="text" value="${name}" placeholder="Key Name" class="col-key">
            <select class="col-type">
                <option value="name" ${type === 'name' ? 'selected' : ''}>Full Name</option>
                <option value="email" ${type === 'email' ? 'selected' : ''}>Email Address</option>
                <option value="uuid" ${type === 'uuid' ? 'selected' : ''}>UUID / ID</option>
                <option value="number" ${type === 'number' ? 'selected' : ''}>Random Number</option>
                <option value="date" ${type === 'date' ? 'selected' : ''}>Random Date</option>
                <option value="boolean" ${type === 'boolean' ? 'selected' : ''}>Boolean (True/False)</option>
            </select>
            <button class="btn-del" style="background:none; border:none; color:#e74c3c; cursor:pointer;"><i class="fas fa-trash"></i></button>
        `;
        row.querySelector('.btn-del').onclick = () => row.remove();
        colList.appendChild(row);
    };

    // 2. Generation Engine
    const generateValue = (type) => {
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
        switch(type) {
            case 'name': return `${pick(mockData.first)} ${pick(mockData.last)}`;
            case 'email': return `${pick(mockData.first).toLowerCase()}.${Math.floor(Math.random()*999)}@${pick(mockData.domain)}`;
            case 'uuid': return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
                const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
            case 'number': return Math.floor(Math.random() * 10000);
            case 'date': return new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0];
            case 'boolean': return Math.random() > 0.5;
            default: return null;
        }
    };

    const generate = () => {
        const rows = [];
        const count = parseInt(rowCountInput.value);
        const format = exportFormat.value;
        const columns = Array.from(colList.querySelectorAll('.column-row')).map(row => ({
            key: row.querySelector('.col-key').value || 'unnamed',
            type: row.querySelector('.col-type').value
        }));

        if (columns.length === 0) return alert('Add at least one column!');

        for (let i = 0; i < count; i++) {
            const entry = {};
            columns.forEach(col => { entry[col.key] = generateValue(col.type); });
            rows.push(entry);
        }

        if (format === 'json') {
            resultDisplay.value = JSON.stringify(rows, null, 2);
        } else {
            const keys = columns.map(c => c.key);
            const csv = [
                keys.join(','),
                ...rows.map(row => keys.map(k => `"${row[k]}"`).join(','))
            ].join('\n');
            resultDisplay.value = csv;
        }
    };

    // 3. Listeners
    btnAddCol.addEventListener('click', () => addColumn('', 'name'));
    btnGenerate.addEventListener('click', generate);
    btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(resultDisplay.value).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

    // Initial State
    addColumn('id', 'uuid');
    addColumn('userName', 'name');
    addColumn('userEmail', 'email');
});
