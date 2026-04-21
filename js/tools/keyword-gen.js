/**
 * Keyword Permutation Generator Logic
 * Handles: Multi-list Cartesian product and PPC match type formatting
 */

document.addEventListener('DOMContentLoaded', () => {
    const listA = document.getElementById('list-a');
    const listB = document.getElementById('list-b');
    const listC = document.getElementById('list-c');
    
    const mBroad = document.getElementById('m-broad');
    const mPhrase = document.getElementById('m-phrase');
    const mExact = document.getElementById('m-exact');

    const btnGenerate = document.getElementById('btn-generate');
    const btnCopy = document.getElementById('btn-copy');
    const resultArea = document.getElementById('result-area');
    const resultDisplay = document.getElementById('result-display');
    const resCount = document.getElementById('res-count');

    // 1. Core Logic: Cartesian Product
    const cartesian = (arrays) => {
        return arrays.reduce((a, b) => a.flatMap(d => b.map(e => `${d} ${e}`)));
    };

    const generate = () => {
        const getList = (input) => input.value.split('\n').map(s => s.trim()).filter(s => s !== '');
        
        const arrays = [getList(listA), getList(listB), getList(listC)].filter(a => a.length > 0);
        
        if (arrays.length === 0) {
            alert('Please fill at least one list!');
            return;
        }

        let results = [];
        if (arrays.length === 1) {
            results = arrays[0];
        } else {
            results = cartesian(arrays);
        }

        // Apply Match Types
        let finalResults = [];
        if (mBroad.checked) finalResults.push(...results);
        if (mPhrase.checked) finalResults.push(...results.map(s => `"${s}"`));
        if (mExact.checked) finalResults.push(...results.map(s => `[${s}]`));

        // Render
        resultDisplay.value = finalResults.join('\n');
        resCount.textContent = `${finalResults.length} COMBINATIONS GENERATED`;
        resultArea.style.display = 'block';
        resultArea.scrollIntoView({ behavior: 'smooth' });
    };

    // 2. Listeners
    btnGenerate.addEventListener('click', generate);

    btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(resultDisplay.value).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

});
