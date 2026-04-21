/**
 * Alt Text Generator Logic
 * Handles: Wizard-style step navigation and accessibility guidance
 */

document.addEventListener('DOMContentLoaded', () => {
    const imgInput = document.getElementById('img-input');
    const dropZone = document.getElementById('drop-zone');
    const imgPreview = document.getElementById('img-preview');
    const placeholderText = document.getElementById('placeholder-text');
    
    const steps = [
        document.getElementById('step-1'),
        document.getElementById('step-2'),
        document.getElementById('step-3'),
        document.getElementById('step-4')
    ];

    const altDraft = document.getElementById('alt-draft');
    const btnGenerate = document.getElementById('btn-generate');
    const resultCode = document.getElementById('result-code');
    const resultExpl = document.getElementById('result-expl');
    const btnCopy = document.getElementById('btn-copy');

    let selections = { step1: '', step2: '' };

    // 1. Image Handler
    dropZone.addEventListener('click', () => imgInput.click());
    
    imgInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                imgPreview.src = ev.target.result;
                imgPreview.style.display = 'block';
                placeholderText.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });

    // 2. Wizard Logic
    window.selectChoice = (step, choice) => {
        if (step === 1) {
            selections.step1 = choice;
            if (choice === 'decorational') {
                finalize('""', 'Decorative elements should have an empty alt attribute so screen readers skip them.');
            } else {
                showStep(2);
            }
        } else if (step === 2) {
            selections.step2 = choice;
            updateDraftingTip(choice);
            showStep(3);
        }
    };

    const showStep = (num) => {
        steps.forEach((s, i) => {
            s.classList.toggle('active', i === (num - 1));
        });
    };

    const updateDraftingTip = (choice) => {
        const tip = document.getElementById('drafting-tip');
        if (choice === 'text') {
            tip.textContent = '💡 Tip: Transcribe all the text in the image exactly as it appears.';
        } else if (choice === 'link') {
            tip.textContent = '💡 Tip: Explain the action. e.g. "Search our site" or "Download user manual".';
        } else {
            tip.textContent = '💡 Tip: Describe what is physically in the image concisely.';
        }
    };

    btnGenerate.addEventListener('click', () => {
        const val = altDraft.value.trim();
        if (!val) return alert('Please enter a description.');
        finalize(`"${val}"`, 'This description will be read aloud to users who cannot see the image.');
    });

    const finalize = (altVal, explanation) => {
        resultCode.textContent = `alt=${altVal}`;
        resultExpl.textContent = explanation;
        showStep(4);
    };

    window.resetWizard = () => {
        altDraft.value = '';
        selections = { step1: '', step2: '' };
        showStep(1);
    };

    // 3. Utils
    btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(resultCode.textContent).then(() => {
            const originalIcon = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => { btnCopy.innerHTML = originalIcon; }, 2000);
        });
    });
});
