/**
 * Smart Packing List Logic
 * Handles: Template-based checklist generation and persistence
 */

document.addEventListener('DOMContentLoaded', () => {
    const purposeSel = document.getElementById('purpose');
    const weatherSel = document.getElementById('weather');
    const daysIn = document.getElementById('days');
    const btnGen = document.getElementById('btn-gen');
    
    const listWrap = document.getElementById('list-wrap');
    const checklistArea = document.getElementById('checklist-area');
    const btnReset = document.getElementById('btn-reset');
    const btnPrint = document.getElementById('btn-print');
    const btnCopy = document.getElementById('btn-copy');

    // Data Engine
    const coreItems = [
        { cat: 'Essentials', items: ['Passport', 'Boarding Pass', 'Wallet/Cash', 'House Keys', 'Travel Insurance'] },
        { cat: 'Toiletries', items: ['Toothbrush', 'Deodorant', 'Shampoo', 'First Aid Kit', 'Hand Sanitizer'] },
        { cat: 'Electronics', items: ['Phone Charger', 'Universal Adapter', 'Power Bank', 'Headphones'] }
    ];

    const specificItems = {
        purpose: {
            leisure: ['Swimwear', 'Sunglasses', 'Novel/Book', 'Daypack'],
            business: ['Notebook/Pen', 'Laptop', 'Business Cards', 'Formal Blazer'],
            adventure: ['Flashlight', 'Pocket Knife', 'Water Bottle', 'Compass'],
            formal: ['Suit/Dress', 'Dress Shoes', 'Jewelry', 'Iron/Steamer']
        },
        weather: {
            hot: ['Sunscreen', 'Hat', 'Shorts', 'Sandals'],
            cold: ['Gloves', 'Beanie', 'Heavy Jacket', 'Boots'],
            temperate: ['Light Sweater', 'Jeans', 'Sneakers'],
            rainy: ['Umbrella', 'Raincoat', 'Waterproof Shoes']
        }
    };

    const render = () => {
        const p = purposeSel.value;
        const w = weatherSel.value;
        const d = parseInt(daysIn.value) || 1;

        checklistArea.innerHTML = '';
        
        // Build the combined list
        const groups = [...coreItems];
        
        // Add Clothing Category with dynamic counts
        const clothing = { cat: 'Clothing', items: [] };
        clothing.items.push(`${d + 1}x Underwear`);
        clothing.items.push(`${Math.ceil(d * 1.5)}x Pairs of Socks`);
        clothing.items.push(`${Math.ceil(d / 2)}x Casual Shirts`);
        
        if (w === 'hot') clothing.items.push('2x Shorts');
        if (w === 'cold') clothing.items.push('1x Thermal Layer');
        
        groups.push(clothing);

        // Add Specifics
        groups.push({ cat: 'Activity Specific', items: specificItems.purpose[p] });
        groups.push({ cat: 'Weather Specific', items: specificItems.weather[w] });

        groups.forEach(group => {
            const sec = document.createElement('div');
            sec.className = 'cat-section';
            sec.innerHTML = `<div class="cat-title"><i class="fas fa-chevron-right"></i> ${group.cat}</div>`;
            
            const grid = document.createElement('div');
            grid.className = 'item-grid';
            
            group.items.forEach(item => {
                const label = document.createElement('div');
                label.className = 'check-item';
                label.innerHTML = `
                    <input type="checkbox">
                    <label>${item}</label>
                `;
                
                label.querySelector('input').addEventListener('change', (e) => {
                    label.classList.toggle('done', e.target.checked);
                    saveState();
                });

                grid.appendChild(label);
            });
            
            sec.appendChild(grid);
            checklistArea.appendChild(sec);
        });

        listWrap.style.display = 'block';
        loadState();
    };

    const saveState = () => {
        const state = [];
        document.querySelectorAll('.check-item').forEach(item => {
            state.push({
                text: item.querySelector('label').textContent,
                done: item.querySelector('input').checked
            });
        });
        localStorage.setItem('mt_packing_data', JSON.stringify(state));
    };

    const loadState = () => {
        const saved = JSON.parse(localStorage.getItem('mt_packing_data')) || [];
        document.querySelectorAll('.check-item').forEach(item => {
            const text = item.querySelector('label').textContent;
            const match = saved.find(s => s.text === text);
            if (match) {
                item.querySelector('input').checked = match.done;
                item.classList.toggle('done', match.done);
            }
        });
    };

    btnGen.addEventListener('click', render);

    btnReset.addEventListener('click', () => {
        if (confirm('Clear all progress?')) {
            localStorage.removeItem('mt_packing_data');
            render();
        }
    });

    btnCopy.addEventListener('click', () => {
        const text = Array.from(document.querySelectorAll('.check-item'))
            .map(i => `${i.querySelector('input').checked ? '[x]' : '[ ]'} ${i.querySelector('label').textContent}`)
            .join('\n');
        navigator.clipboard.writeText(text);
        btnCopy.textContent = 'Copied!';
        setTimeout(() => btnCopy.textContent = 'Copy Text', 2000);
    });

    btnPrint.addEventListener('click', () => window.print());

    // Initial load check
    if (localStorage.getItem('mt_packing_data')) {
        render();
    }
});
