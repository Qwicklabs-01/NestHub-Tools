/**
 * JSON to CSV Converter Logic
 * Handles: Recursive object flattening and CSV serialization
 */

document.addEventListener('DOMContentLoaded', () => {
    const jsonInput = document.getElementById('json-input');
    const csvOutput = document.getElementById('csv-output');
    const btnConvert = document.getElementById('btn-convert');
    const btnDownload = document.getElementById('btn-download');
    const delimiterSelect = document.getElementById('delimiter');

    // 1. Flattening Logic
    const flattenObject = (obj, prefix = '') => {
        let result = {};
        for (const key in obj) {
            const propName = prefix ? `${prefix}.${key}` : key;
            if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
                Object.assign(result, flattenObject(obj[key], propName));
            } else if (Array.isArray(obj[key])) {
                result[propName] = JSON.stringify(obj[key]);
            } else {
                result[propName] = obj[key];
            }
        }
        return result;
    };

    // 2. Conversion Logic
    const convert = () => {
        const input = jsonInput.value.trim();
        if (!input) return;

        try {
            let data = JSON.parse(input);
            if (!Array.isArray(data)) data = [data];

            // a. Flatten all objects
            const flattened = data.map(item => flattenObject(item));

            // b. Extract unique headers
            const headers = Array.from(new Set(
                flattened.reduce((acc, obj) => acc.concat(Object.keys(obj)), [])
            ));

            // c. Build CSV rows
            const delimiter = delimiterSelect.value;
            let csvRows = [];
            
            // Header row
            csvRows.push(headers.join(delimiter));

            // Data rows
            flattened.forEach(obj => {
                const row = headers.map(header => {
                    let val = obj[header] === undefined || obj[header] === null ? '' : obj[header];
                    // Escape quotes and wrap in quotes if contains delimiter
                    val = String(val).replace(/"/g, '""');
                    if (val.includes(delimiter) || val.includes('"') || val.includes('\n')) {
                        val = `"${val}"`;
                    }
                    return val;
                });
                csvRows.push(row.join(delimiter));
            });

            const result = csvRows.join('\n');
            csvOutput.value = result;
            btnDownload.style.display = 'block';
        } catch (err) {
            alert('Invalid JSON: ' + err.message);
        }
    };

    // 3. Listeners
    btnConvert.addEventListener('click', convert);

    btnDownload.addEventListener('click', () => {
        const text = csvOutput.value;
        if (!text) return;

        const blob = new Blob([text], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'multi-tool-export.csv';
        a.click();
        URL.revokeObjectURL(url);
    });
});
