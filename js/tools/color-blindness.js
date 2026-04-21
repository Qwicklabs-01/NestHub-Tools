/**
 * Color Blindness Simulator Logic
 * Handles: Image preview and Canvas-based filter application for export
 */

document.addEventListener('DOMContentLoaded', () => {
    const imageInput = document.getElementById('image-input');
    const uploadZone = document.getElementById('upload-zone');
    const simulatorUI = document.getElementById('simulator-ui');
    
    const imgOrig = document.getElementById('img-orig');
    const imgSim = document.getElementById('img-sim');
    
    const simType = document.getElementById('sim-type');
    const simTypeLabel = document.getElementById('sim-type-label');
    const btnDownload = document.getElementById('btn-download');

    let currentImg = null;

    // 1. Loader Logic
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleImage(file);
    });

    const handleImage = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                currentImg = img;
                imgOrig.src = e.target.result;
                imgSim.src = e.target.result;
                
                uploadZone.style.display = 'none';
                simulatorUI.style.display = 'block';
                updateSimulation();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    // 2. Simulation Logic
    const updateSimulation = () => {
        const type = simType.value;
        const labels = {
            protanopia: 'Protanopia (Red-Blind) Simulation',
            deuteranopia: 'Deuteranopia (Green-Blind) Simulation',
            tritanopia: 'Tritanopia (Blue-Blind) Simulation',
            achromatopsia: 'Achromatopsia (Total-Blind) Simulation'
        };
        
        simTypeLabel.textContent = labels[type];
        imgSim.style.filter = `url(#${type})`;
    };

    // 3. Export Logic (Drawing filter to Canvas)
    const exportImage = () => {
        if (!currentImg) return;

        const canvas = document.createElement('canvas');
        canvas.width = currentImg.naturalWidth;
        canvas.height = currentImg.naturalHeight;
        const ctx = canvas.getContext('2d');

        // Apply SVG Filter to the Canvas context
        const filterType = simType.value;
        ctx.filter = `url(#${filterType})`;
        ctx.drawImage(currentImg, 0, 0);

        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `simulation-${filterType}.png`;
            a.click();
            URL.revokeObjectURL(url);
        }, 'image/png');
    };

    // 4. Listeners
    simType.addEventListener('change', updateSimulation);
    btnDownload.addEventListener('click', exportImage);
});
