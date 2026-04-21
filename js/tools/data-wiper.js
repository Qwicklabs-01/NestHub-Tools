/**
 * Data Wiper Logic
 * Handles: Memory buffer manipulation and secure overwrite simulation
 */

document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('file-input');
    const dropZone = document.getElementById('drop-zone');
    const fileName = document.getElementById('file-name');
    const fileSize = document.getElementById('file-size');
    const fileInfo = document.getElementById('file-info');
    
    const btnWipe = document.getElementById('btn-wipe');
    const wiperUI = document.getElementById('wiper-ui');
    const wiperBar = document.getElementById('wiper-bar');
    const wiperStatus = document.getElementById('wiper-status');
    const wiperViz = document.getElementById('wiper-viz');
    const completeMsg = document.getElementById('complete-msg');

    let currentBuffer = null;

    // 1. Loader Logic
    dropZone.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFile(file);
    });

    const handleFile = (file) => {
        fileName.textContent = file.name;
        fileSize.textContent = (file.size / 1024).toFixed(2) + ' KB';
        fileInfo.style.display = 'block';
        btnWipe.style.display = 'block';
        dropZone.style.display = 'none';

        const reader = new FileReader();
        reader.onload = (e) => {
            currentBuffer = new Uint8Array(e.target.result);
        };
        reader.readAsArrayBuffer(file);
    };

    // 2. Wiping Logic
    const startWipe = async () => {
        if (!currentBuffer) return;

        btnWipe.style.display = 'none';
        wiperUI.style.display = 'block';
        wiperViz.style.display = 'block';

        const passes = [
            { label: 'Pass 1: Zeros Overwrite...', val: 0 },
            { label: 'Pass 2: Ones Overwrite...', val: 255 },
            { label: 'Pass 3: Random Noise...', val: 'random' }
        ];

        for (let i = 0; i < passes.length; i++) {
            wiperStatus.textContent = passes[i].label;
            await runPass(passes[i].val, i);
        }

        // Final Purge
        currentBuffer = null;
        wiperUI.style.display = 'none';
        completeMsg.style.display = 'block';
    };

    const runPass = async (val, passIndex) => {
        const chunkSize = Math.max(1, Math.floor(currentBuffer.length / 20));
        
        for (let i = 0; i < currentBuffer.length; i += chunkSize) {
            const end = Math.min(i + chunkSize, currentBuffer.length);
            
            if (val === 'random') {
                const randomPart = new Uint8Array(end - i);
                crypto.getRandomValues(randomPart);
                currentBuffer.set(randomPart, i);
            } else {
                currentBuffer.fill(val, i, end);
            }

            // Update Progress
            const progress = ((passIndex / 3) + ((i / currentBuffer.length) / 3)) * 100;
            wiperBar.style.width = progress + '%';

            // Update Visualizer
            wiperViz.textContent = Array.from(currentBuffer.slice(i, i + 50))
                .map(b => b.toString(16).padStart(2, '0'))
                .join(' ');

            await new Promise(r => setTimeout(r, 20)); // Slow down for visualization
        }
    };

    btnWipe.addEventListener('click', startWipe);
});
