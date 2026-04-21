/**
 * Color Contrast Checker Logic
 * Handles: WCAG 2.1 contrast ratio calculation and accessibility verification
 */

document.addEventListener('DOMContentLoaded', () => {
    const textPicker = document.getElementById('text-color-picker');
    const textHex = document.getElementById('text-color-hex');
    const bgPicker = document.getElementById('bg-color-picker');
    const bgHex = document.getElementById('bg-color-hex');

    const resRatio = document.getElementById('res-ratio');
    const previewBox = document.getElementById('preview-box');

    const aaNormal = document.getElementById('aa-normal');
    const aaLarge = document.getElementById('aa-large');
    const aaaNormal = document.getElementById('aaa-normal');
    const aaaLarge = document.getElementById('aaa-large');

    // 1. Math Core: Relative Luminance & Ratio
    const getLuminance = (hex) => {
        const rgb = hexToRgb(hex);
        if (!rgb) return 0;
        
        const a = [rgb.r, rgb.g, rgb.b].map(v => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    };

    const hexToRgb = (hex) => {
        const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
        hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    };

    const calculate = () => {
        const tColor = textHex.value.trim();
        const bColor = bgHex.value.trim();
        
        if (!/^#[0-9A-F]{6}$/i.test(tColor) || !/^#[0-9A-F]{6}$/i.test(bColor)) return;

        const l1 = getLuminance(tColor);
        const l2 = getLuminance(bColor);
        
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        
        // 2. Update UI
        resRatio.textContent = ratio.toFixed(2) + ' : 1';
        previewBox.style.color = tColor;
        previewBox.style.backgroundColor = bColor;

        updateStatus(aaNormal, ratio >= 4.5);
        updateStatus(aaLarge, ratio >= 3);
        updateStatus(aaaNormal, ratio >= 7);
        updateStatus(aaaLarge, ratio >= 4.5);
    };

    const updateStatus = (el, pass) => {
        el.textContent = pass ? 'Pass' : 'Fail';
        el.className = 'badge ' + (pass ? 'badge-pass' : 'badge-fail');
    };

    // 3. Sync Inputs
    const sync = (picker, hex, isPickerSource) => {
        if (isPickerSource) {
            hex.value = picker.value.toUpperCase();
        } else {
            if (/^#[0-9A-F]{6}$/i.test(hex.value)) {
                picker.value = hex.value;
            }
        }
        calculate();
    };

    // 4. Listeners
    textPicker.addEventListener('input', () => sync(textPicker, textHex, true));
    textHex.addEventListener('input', () => sync(textPicker, textHex, false));
    bgPicker.addEventListener('input', () => sync(bgPicker, bgHex, true));
    bgHex.addEventListener('input', () => sync(bgPicker, bgHex, false));

    // Initial run
    calculate();
});
