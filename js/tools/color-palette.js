/**
 * Color Palette Generator Logic
 * Handles: Color math for harmonies, Contrast checking, and UI rendering
 */

document.addEventListener('DOMContentLoaded', () => {
    const baseColorInput = document.getElementById('base-color');
    const hexInput = document.getElementById('hex-input');
    const paletteRule = document.getElementById('palette-rule');
    const swatchesGrid = document.getElementById('swatches');
    
    const contrastPreview = document.getElementById('contrast-preview');
    const contrastRatioDisp = document.getElementById('contrast-ratio');
    const wcagStatus = document.getElementById('wcag-status');

    // 1. Initialization
    const init = () => {
        updatePalette();
    };

    // 2. Color Conversion & Math
    const hexToHsl = (hex) => {
        let r = parseInt(hex.slice(1, 3), 16) / 255;
        let g = parseInt(hex.slice(3, 5), 16) / 255;
        let b = parseInt(hex.slice(5, 7), 16) / 255;

        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            let d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        return { h: h * 360, s: s * 100, l: l * 100 };
    };

    const hslToHex = (h, s, l) => {
        l /= 100;
        const a = s * Math.min(l, 1 - l) / 100;
        const f = n => {
            const k = (n + h / 30) % 12;
            const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
            return Math.round(255 * color).toString(16).padStart(2, '0');
        };
        return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
    };

    // 3. Palette Generation
    const updatePalette = () => {
        const hex = hexInput.value;
        if (!/^#[0-9A-F]{6}$/i.test(hex)) return;

        const hsl = hexToHsl(hex);
        const rule = paletteRule.value;
        let palette = [];

        if (rule === 'monochromatic') {
            palette = [
                hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 30)),
                hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 15)),
                hex,
                hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 15)),
                hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 30))
            ];
        } else if (rule === 'analogous') {
            palette = [
                hslToHex((hsl.h + 330) % 360, hsl.s, hsl.l),
                hslToHex((hsl.h + 345) % 360, hsl.s, hsl.l),
                hex,
                hslToHex((hsl.h + 15) % 360, hsl.s, hsl.l),
                hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l)
            ];
        } else if (rule === 'complementary') {
            palette = [
                hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 20)),
                hex,
                hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l),
                hslToHex((hsl.h + 180) % 360, hsl.s, Math.max(0, hsl.l - 20))
            ];
        } else if (rule === 'triadic') {
            palette = [
                hex,
                hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l),
                hslToHex((hsl.h + 240) % 360, hsl.s, hsl.l)
            ];
        } else if (rule === 'tetradic') {
            palette = [
                hex,
                hslToHex((hsl.h + 90) % 360, hsl.s, hsl.l),
                hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l),
                hslToHex((hsl.h + 270) % 360, hsl.s, hsl.l)
            ];
        }

        renderSwatches(palette);
        checkContrast(hex);
    };

    const renderSwatches = (palette) => {
        swatchesGrid.innerHTML = '';
        palette.forEach(color => {
            const div = document.createElement('div');
            div.className = 'swatch reveal';
            div.style.backgroundColor = color;
            
            const hsl = hexToHsl(color);
            div.style.color = hsl.l > 60 ? '#000' : '#fff'; // Contrast text for swatch
            
            div.innerHTML = `
                <div class="hex-code">${color}</div>
                <div class="copy-hint">Click to Copy</div>
            `;
            
            div.onclick = () => {
                navigator.clipboard.writeText(color).then(() => {
                    const original = div.innerHTML;
                    div.innerHTML = '<div class="hex-code">COPIED!</div>';
                    setTimeout(() => div.innerHTML = original, 1000);
                });
            };
            
            swatchesGrid.appendChild(div);
        });
    };

    // 4. Contrast Checking (WCAG 2.1)
    const checkContrast = (hex) => {
        const getLuninance = (hex) => {
            let rgb = [
                parseInt(hex.slice(1, 3), 16),
                parseInt(hex.slice(3, 5), 16),
                parseInt(hex.slice(5, 7), 16)
            ].map(v => {
                v /= 255;
                return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
        };

        const l1 = getLuninance(hex);
        const l2 = getLuninance("#FFFFFF"); // Compare to white for this tool
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

        contrastRatioDisp.textContent = `${ratio.toFixed(2)}:1`;
        contrastPreview.style.backgroundColor = hex;
        contrastPreview.style.color = "#FFFFFF";

        // Update Badges
        wcagStatus.innerHTML = '';
        const badges = [
            { label: 'AA Large', pass: ratio >= 3 },
            { label: 'AA Normal', pass: ratio >= 4.5 },
            { label: 'AAA Large', pass: ratio >= 4.5 },
            { label: 'AAA Normal', pass: ratio >= 7 }
        ];

        badges.forEach(b => {
            const span = document.createElement('span');
            span.className = `contrast-badge ${b.pass ? 'pass' : 'fail'}`;
            span.style.marginRight = '5px';
            span.textContent = b.label;
            wcagStatus.appendChild(span);
        });
    };

    // Listeners
    baseColorInput.addEventListener('input', (e) => {
        hexInput.value = e.target.value.toUpperCase();
        updatePalette();
    });
    hexInput.addEventListener('input', updatePalette);
    paletteRule.addEventListener('change', updatePalette);

    init();
});
