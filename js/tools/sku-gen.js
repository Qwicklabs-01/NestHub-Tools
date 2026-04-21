/**
 * SKU Generator Logic
 * Handles: Dynamic schema segments, real-time preview, and CSV export
 */

document.addEventListener('DOMContentLoaded', () => {
    const segList = document.getElementById('segment-list');
    const skuPreview = document.getElementById('sku-preview');
    const btnAddSeg = document.getElementById('btn-add-seg');
    const btnAddTable = document.getElementById('btn-add-table');
    const btnExport = document.getElementById('btn-export');
    const skuTbody = document.getElementById('sku-tbody');

    let generatedSkus = [];

    // 1. Core Logic
    const updatePreview = () => {
        const segs = Array.from(document.querySelectorAll('.sku-seg'))
            .map(input => input.value.trim().toUpperCase())
            .filter(v => v !== '');
        
        skuPreview.textContent = segs.join('-') || '---';
    };

    const addSegment = (label = 'NEW', value = '') => {
        const item = document.createElement('div');
        item.className = 'segment-item';
        item.innerHTML = `
            <input type="text" class="sku-seg-lbl" value="${label}" style="width:50px; font-weight:bold; border:none; background:none; font-size:0.6rem;">
            <input type="text" class="sku-seg" value="${value}" maxlength="5">
            <button class="btn-del" style="background:none; border:none; color:#e74c3c; cursor:pointer; font-size:0.7rem;"><i class="fas fa-times"></i></button>
        `;
        
        item.querySelector('.sku-seg').addEventListener('input', updatePreview);
        item.querySelector('.sku-seg-lbl').addEventListener('input', updatePreview);
        item.querySelector('.btn-del').onclick = () => {
            item.remove();
            updatePreview();
        };

        segList.appendChild(item);
        updatePreview();
    };

    const renderTable = () => {
        skuTbody.innerHTML = '';
        generatedSkus.forEach((sku, idx) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${idx + 1}</td>
                <td>${sku}</td>
                <td><button class="btn-del-row" data-idx="${idx}" style="color:#e74c3c; background:none; border:none; cursor:pointer;"><i class="fas fa-trash"></i></button></td>
            `;
            skuTbody.appendChild(row);
        });

        // Re-attach delete listeners
        document.querySelectorAll('.btn-del-row').forEach(btn => {
            btn.onclick = () => {
                generatedSkus.splice(btn.dataset.idx, 1);
                renderTable();
            };
        });
    };

    // 2. Listeners
    btnAddSeg.addEventListener('click', () => addSegment('SEG', ''));
    
    document.querySelectorAll('.sku-seg').forEach(input => {
        input.addEventListener('input', updatePreview);
    });

    btnAddTable.addEventListener('click', () => {
        const sku = skuPreview.textContent;
        if (sku === '---') return;
        generatedSkus.push(sku);
        renderTable();
    });

    btnExport.addEventListener('click', () => {
        if (generatedSkus.length === 0) return alert('Add some SKUs first!');
        
        const csvContent = "data:text/csv;charset=utf-8,Index,SKU\n" 
            + generatedSkus.map((s, i) => `${i+1},${s}`).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "product_skus.csv");
        document.body.appendChild(link);
        link.click();
    });

    // Initial
    updatePreview();
});
