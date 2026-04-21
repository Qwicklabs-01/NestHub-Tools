/**
 * Audio to Base64 Converter Logic
 * Handles: FileReader-based encoding and multi-snippet generation
 */

document.addEventListener('DOMContentLoaded', () => {
    const audioInput = document.getElementById('audio-input');
    const playerPreview = document.getElementById('player-preview');
    const audioPlayer = document.getElementById('audio-player');
    const outputArea = document.getElementById('output-area');
    const base64Output = document.getElementById('base64-output');
    const btnCopy = document.getElementById('btn-copy');
    
    const tabBtns = document.querySelectorAll('.tab-btn');

    let currentFormat = 'uri';
    let fullDataUri = '';
    let rawBase64 = '';
    let mimeType = '';

    // 1. Loader Logic
    audioInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleAudio(file);
    });

    const handleAudio = (file) => {
        mimeType = file.type;
        const reader = new FileReader();
        reader.onload = (e) => {
            fullDataUri = e.target.result;
            rawBase64 = fullDataUri.split(',')[1];
            
            audioPlayer.src = fullDataUri;
            playerPreview.style.display = 'flex';
            outputArea.style.display = 'block';
            
            updateOutput();
        };
        reader.readAsDataURL(file);
    };

    // 2. Output Logic
    const updateOutput = () => {
        let content = '';
        switch (currentFormat) {
            case 'uri':
                content = fullDataUri;
                break;
            case 'raw':
                content = rawBase64;
                break;
            case 'css':
                content = `/* Audio URI */\n.sound-class {\n  background: url('${fullDataUri}');\n}`;
                break;
            case 'js':
                content = `// Play embedded audio\nconst playSound = () => {\n  const audio = new Audio('${fullDataUri}');\n  audio.play();\n};`;
                break;
        }
        base64Output.textContent = content;
    };

    // 3. Listeners
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFormat = btn.dataset.format;
            updateOutput();
        });
    });

    btnCopy.addEventListener('click', () => {
        const text = base64Output.textContent;
        if (!text) return;

        navigator.clipboard.writeText(text).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => {
                btnCopy.innerHTML = originalText;
            }, 2000);
        });
    });
});
