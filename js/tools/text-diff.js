/**
 * Text Diff Logic
 * Handles: Line-by-line comparison and unified result rendering
 */

document.addEventListener('DOMContentLoaded', () => {
    const textAInput = document.getElementById('text-a');
    const textBInput = document.getElementById('text-b');
    const btnCompare = document.getElementById('btn-compare');
    const diffOutput = document.getElementById('diff-output');

    const compare = () => {
        const textA = textAInput.value;
        const textB = textBInput.value;

        const linesA = textA.split(/\r?\n/);
        const linesB = textB.split(/\r?\n/);

        diffOutput.innerHTML = '';
        
        // Simple Line-by-Line Diff Logic
        // This is a basic implementation of a unified diff view
        let i = 0, j = 0;
        let lineCounter = 1;

        while (i < linesA.length || j < linesB.length) {
            const lineA = linesA[i];
            const lineB = linesB[j];

            if (lineA === lineB) {
                // Same line
                renderLine(lineA, 'neutral', lineCounter++);
                i++; j++;
            } else {
                // Potential change
                // We'll peek ahead to see if it's a simple addition or deletion
                const nextA = linesA[i+1];
                const nextB = linesB[j+1];

                if (lineA && !linesB.includes(lineA)) {
                    // It was removed
                    renderLine(lineA, 'removed', lineCounter++);
                    i++;
                } else if (lineB && !linesA.includes(lineB)) {
                    // It was added
                    renderLine(lineB, 'added', lineCounter++);
                    j++;
                } else {
                    // Fallback: Show both as changed
                    if (i < linesA.length) {
                        renderLine(lineA, 'removed', lineCounter);
                        i++;
                    }
                    if (j < linesB.length) {
                        renderLine(lineB, 'added', lineCounter);
                        j++;
                    }
                    lineCounter++;
                }
            }

            // Safety break
            if (lineCounter > 5000) {
                diffOutput.innerHTML += '<div style="padding:10px; color:#e74c3c;">Diff too large. Showing first 5000 lines.</div>';
                break;
            }
        }
    };

    const renderLine = (content, type, num) => {
        const lineDiv = document.createElement('div');
        lineDiv.className = `diff-line ${type === 'added' ? 'diff-added' : (type === 'removed' ? 'diff-removed' : '')}`;
        
        lineDiv.innerHTML = `
            <div class="line-num">${num}</div>
            <div class="line-content">${escapeHtml(content || '')}</div>
        `;
        diffOutput.appendChild(lineDiv);
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // Listeners
    btnCompare.addEventListener('click', compare);

    // Dynamic sizing if needed
    textAInput.addEventListener('input', () => {
        if (!textAInput.value && !textBInput.value) {
             diffOutput.innerHTML = '<div style="padding:40px; text-align:center; opacity:0.5;">Enter text in both fields and click compare...</div>';
        }
    });

});
