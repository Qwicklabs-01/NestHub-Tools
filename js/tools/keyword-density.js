/**
 * Keyword Density Checker Logic
 * Handles: Text tokenization, stop-word filtering, and n-gram analysis
 */

document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const btnAnalyze = document.getElementById('btn-analyze');
    const btnClear = document.getElementById('btn-clear');
    
    const resultsArea = document.getElementById('results-area');
    const resultsBody = document.getElementById('results-body');
    
    const analysisMode = document.getElementById('analysis-mode');
    const filterStopWords = document.getElementById('filter-stop-words');
    const minLengthInput = document.getElementById('min-length');

    const STOP_WORDS = new Set([
        'the', 'and', 'a', 'to', 'of', 'in', 'is', 'it', 'that', 'with', 'as', 'for', 'was', 'on', 'are', 'by', 'be', 'this', 'an', 'at', 'or', 'from', 'but', 'not', 'which', 'if', 'your', 'my', 'how', 'when', 'where', 'who'
    ]);

    // 1. Analysis Core
    const analyze = () => {
        const text = textInput.value.trim();
        if (!text) return;

        // Clean: Remove punctuation and multiple spaces
        const cleanText = text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ');
        const words = cleanText.split(' ').filter(w => w.length >= parseInt(minLengthInput.value));
        
        if (words.length === 0) return;

        const mode = parseInt(analysisMode.value);
        const shouldFilter = filterStopWords.checked;

        let items = [];
        if (mode === 1) {
            // Unigrams
            items = words;
            if (shouldFilter) items = items.filter(w => !STOP_WORDS.has(w));
        } else {
            // N-Grams
            for (let i = 0; i <= words.length - mode; i++) {
                const phrase = words.slice(i, i + mode).join(' ');
                items.push(phrase);
            }
        }

        // Count
        const counts = {};
        items.forEach(item => {
            counts[item] = (counts[item] || 0) + 1;
        });

        // Convert to sorted array
        const results = Object.keys(counts).map(key => {
            return {
                keyword: key,
                count: counts[key],
                density: ((counts[key] / items.length) * 100).toFixed(2)
            };
        }).sort((a, b) => b.count - a.count);

        renderResults(results.slice(0, 50)); // Show top 50
    };

    const renderResults = (results) => {
        resultsBody.innerHTML = '';
        resultsArea.style.display = 'block';

        results.forEach(res => {
            const tr = document.createElement('tr');
            tr.className = 'reveal';
            tr.innerHTML = `
                <td style="font-weight:600;">${res.keyword}</td>
                <td>${res.count}</td>
                <td>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="min-width:45px;">${res.density}%</span>
                        <div class="percentage-bar" style="flex:1;">
                            <div class="percentage-fill" style="width: ${Math.min(100, res.density * 5)}%"></div>
                        </div>
                    </div>
                </td>
            `;
            resultsBody.appendChild(tr);
        });
    };

    // 2. Listeners
    btnAnalyze.addEventListener('click', analyze);
    
    btnClear.addEventListener('click', () => {
        textInput.value = '';
        resultsArea.style.display = 'none';
        resultsBody.innerHTML = '';
    });

    // Auto-analyze on settings change if text exists
    [analysisMode, filterStopWords, minLengthInput].forEach(el => {
        el.addEventListener('change', () => {
            if (textInput.value.trim()) analyze();
        });
    });
});
