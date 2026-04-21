/**
 * Spreadsheet Tool Logic
 * Handles: Grid manipulation, Formula parsing, Excel/CSV I/O
 */

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('spreadsheet-grid');
    const formulaInput = document.getElementById('formula-input');
    const cellAddress = document.getElementById('cell-address');
    
    let activeCell = null;
    let rows = 50;
    let cols = 26;

    // 1. Initialize Grid
    const initGrid = () => {
        let html = '<table><thead><tr><th></th>';
        for (let i = 0; i < cols; i++) {
            html += `<th>${getColName(i)}</th>`;
        }
        html += '</tr></thead><tbody>';

        for (let r = 1; r <= rows; r++) {
            html += `<tr><td>${r}</td>`;
            for (let c = 0; c < cols; c++) {
                html += `<td contenteditable="true" data-row="${r}" data-col="${c}"></td>`;
            }
            html += '</tr>';
        }
        html += '</tbody></table>';
        gridContainer.innerHTML = html;
        attachCellListeners();
    };

    const getColName = (n) => String.fromCharCode(65 + n);

    // 2. Cell Listeners
    const attachCellListeners = () => {
        const cells = gridContainer.querySelectorAll('td[contenteditable="true"]');
        cells.forEach(cell => {
            cell.addEventListener('focus', () => {
                activeCell = cell;
                const r = cell.dataset.row;
                const c = getColName(parseInt(cell.dataset.col));
                cellAddress.textContent = `${c}${r}`;
                formulaInput.value = cell.getAttribute('data-formula') || cell.innerText;
            });

            cell.addEventListener('blur', () => {
                if (cell.innerText.startsWith('=')) {
                    cell.setAttribute('data-formula', cell.innerText);
                    evaluateCell(cell);
                } else {
                    cell.removeAttribute('data-formula');
                }
            });
        });
    };

    // 3. Formula Parsing (Basic)
    const evaluateCell = (cell) => {
        const formula = cell.getAttribute('data-formula');
        if (!formula) return;

        try {
            let result = parseFormula(formula);
            cell.innerText = result;
        } catch (e) {
            cell.innerText = '#ERROR!';
        }
    };

    const parseFormula = (formula) => {
        const cleanFormula = formula.substring(1).toUpperCase();
        
        // Basic SUM(A1:A5)
        if (cleanFormula.startsWith('SUM(')) {
            const range = cleanFormula.match(/\((.*?)\)/)[1];
            return sumRange(range);
        }
        
        // Basic arithmetic (very limited)
        try {
            // Replace cell refs with values
            let evalStr = cleanFormula.replace(/[A-Z]\d+/g, (match) => {
                const cell = findCellByAddress(match);
                return cell ? (parseFloat(cell.innerText) || 0) : 0;
            });
            return eval(evalStr);
        } catch (e) {
            return '#VALUE!';
        }
    };

    const findCellByAddress = (address) => {
        const colLetter = address.match(/[A-Z]+/)[0];
        const rowNum = address.match(/\d+/)[0];
        const colIdx = colLetter.charCodeAt(0) - 65;
        return gridContainer.querySelector(`td[data-row="${rowNum}"][data-col="${colIdx}"]`);
    };

    const sumRange = (range) => {
        const [start, end] = range.split(':');
        const sCol = start.match(/[A-Z]+/)[0].charCodeAt(0) - 65;
        const sRow = parseInt(start.match(/\d+/)[0]);
        const eCol = end.match(/[A-Z]+/)[0].charCodeAt(0) - 65;
        const eRow = parseInt(end.match(/\d+/)[0]);

        let sum = 0;
        for (let r = sRow; r <= eRow; r++) {
            for (let c = sCol; c <= eCol; c++) {
                const cell = gridContainer.querySelector(`td[data-row="${r}"][data-col="${c}"]`);
                sum += parseFloat(cell.innerText) || 0;
            }
        }
        return sum;
    };

    // 4. Formula Bar Sync
    formulaInput.addEventListener('input', (e) => {
        if (activeCell) {
            activeCell.innerText = e.target.value;
        }
    });

    // 5. Import/Export Logic (via SheetJS)
    document.getElementById('import-excel').addEventListener('change', (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (evt) => {
            const data = evt.target.result;
            const workbook = XLSX.read(data, { type: 'binary' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
            
            populateGrid(jsonData);
        };
        reader.readAsBinaryString(file);
    });

    const populateGrid = (data) => {
        initGrid(); // Reset
        data.forEach((row, rIdx) => {
            row.forEach((val, cIdx) => {
                const cell = gridContainer.querySelector(`td[data-row="${rIdx + 1}"][data-col="${cIdx}"]`);
                if (cell) cell.innerText = val;
            });
        });
    };

    document.getElementById('export-excel').addEventListener('click', () => {
        const data = getGridData();
        const ws = XLSX.utils.aoa_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
        XLSX.writeFile(wb, "spreadsheet.xlsx");
    });

    document.getElementById('export-csv').addEventListener('click', () => {
        const data = getGridData();
        const ws = XLSX.utils.aoa_to_sheet(data);
        const csv = XLSX.utils.sheet_to_csv(ws);
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'spreadsheet.csv';
        a.click();
    });

    const getGridData = () => {
        const data = [];
        const rowsList = gridContainer.querySelectorAll('tr');
        rowsList.forEach((tr, rIdx) => {
            if (rIdx === 0) return; // Header row
            const rowData = [];
            tr.querySelectorAll('td').forEach((td, cIdx) => {
                if (cIdx === 0) return; // Index column
                rowData.push(td.innerText);
            });
            data.push(rowData);
        });
        return data;
    };

    // 6. Action Buttons
    document.getElementById('add-row').addEventListener('click', () => {
        rows++;
        initGrid(); // For simplicity, re-init. In production, append row.
    });

    document.getElementById('add-col').addEventListener('click', () => {
        cols++;
        initGrid();
    });

    document.getElementById('clear-grid').addEventListener('click', () => {
        if (confirm('Clear entire grid?')) initGrid();
    });

    // Initial Load
    initGrid();
});
