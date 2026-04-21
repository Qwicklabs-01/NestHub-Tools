/**
 * Font Viewer Logic
 * Handles: Loading local fonts via FontFace API and real-time styling
 */

document.addEventListener('DOMContentLoaded', () => {
    const fontInput = document.getElementById('font-input');
    const dropZone = document.getElementById('drop-zone');
    const editorUI = document.getElementById('editor-ui');
    
    const sampleInput = document.getElementById('sample-input');
    const fontSize = document.getElementById('font-size');
    const sizeVal = document.getElementById('size-val');
    const fontColor = document.getElementById('font-color');
    const testOutput = document.getElementById('font-test-output');
    
    const infoBar = document.getElementById('info-bar');
    const fontNameDisp = document.getElementById('font-name');
    const fontTypeDisp = document.getElementById('font-type');

    let currentFontFace = null;

    // 1. Loader Logic
    dropZone.addEventListener('click', () => fontInput.click());
    
    fontInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleFont(file);
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--accent-primary)';
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.style.borderColor = 'var(--border-color)';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border-color)';
        const file = e.dataTransfer.files[0];
        if (file) handleFont(file);
    });

    const handleFont = (file) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const fontData = e.target.result;
            const fontName = 'CustomFont_' + Date.now();
            
            try {
                // Load font using FontFace API
                const fontFace = new FontFace(fontName, fontData);
                await fontFace.load();
                document.fonts.add(fontFace);

                // Apply to UI
                testOutput.style.fontFamily = `"${fontName}", sans-serif`;
                fontNameDisp.textContent = `Font: ${file.name}`;
                fontTypeDisp.textContent = `Format: ${file.name.split('.').pop().toUpperCase()}`;
                
                dropZone.style.display = 'none';
                editorUI.style.display = 'block';
                infoBar.style.display = 'flex';
                
            } catch (err) {
                console.error(err);
                alert('Failed to load font. The file might be corrupted or in an unsupported format.');
            }
        };
        reader.readAsArrayBuffer(file);
    };

    // 2. Control Logic
    sampleInput.addEventListener('input', (e) => {
        testOutput.textContent = e.target.value;
    });

    fontSize.addEventListener('input', (e) => {
        const val = e.target.value;
        sizeVal.textContent = val;
        testOutput.style.fontSize = val + 'px';
    });

    fontColor.addEventListener('input', (e) => {
        testOutput.style.color = e.target.value;
    });

    // Support direct editing in the preview area
    testOutput.addEventListener('input', (e) => {
        // Sync back to sample input if desired, but for now just let the user type
    });
});
