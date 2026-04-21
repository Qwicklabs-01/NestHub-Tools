/**
 * Visa Requirement Checker Logic
 * Implements a static bilateral mobility matrix for major global corridors.
 */

document.addEventListener('DOMContentLoaded', () => {
    const originSel = document.getElementById('origin');
    const destSel = document.getElementById('destination');
    const btnCheck = document.getElementById('btn-check');
    const pane = document.getElementById('result-pane');
    
    const statusDiv = document.getElementById('visa-status');
    const descDiv = document.getElementById('visa-desc');
    const stampIcon = document.getElementById('stamp-icon');

    // Mobility Matrix (Subset for demonstration)
    const visaData = {
        'US': {
            'FR': { s: 'free', d: '90 days' },
            'UK': { s: 'free', d: '6 months' },
            'JP': { s: 'free', d: '90 days' },
            'TH': { s: 'free', d: '30 days' },
            'CH': { s: 'free', d: '90 days' },
            'IN': { s: 'evisa', d: '30-180 days' },
            'SG': { s: 'free', d: '90 days' },
            'TR': { s: 'evisa', d: '90 days' }
        },
        'IN': {
            'ID': { s: 'free', d: '30 days' },
            'TH': { s: 'free', d: '30 days' },
            'FR': { s: 'req', d: 'Consular' },
            'US': { s: 'req', d: 'Consular' },
            'UK': { s: 'req', d: 'Consular' },
            'SG': { s: 'evisa', d: '30 days' }
        },
        'UK': {
            'US': { s: 'evisa', d: 'ESTA 90 days' },
            'FR': { s: 'free', d: '90 days' },
            'JP': { s: 'free', d: '90 days' },
            'IN': { s: 'evisa', d: '30-180 days' }
        }
    };

    btnCheck.addEventListener('click', () => {
        const o = originSel.value;
        const d = destSel.value;

        pane.style.display = 'block';
        pane.className = 'result-pane'; // reset

        if (o === d) {
            statusDiv.textContent = "CITIZEN";
            descDiv.textContent = "You hold the passport of this destination. No visa required.";
            pane.classList.add('free');
            stampIcon.innerHTML = '<i class="fas fa-passport"></i>';
            return;
        }

        const info = (visaData[o] && visaData[o][d]) || { s: 'req', d: 'Consular visit required' };

        if (info.s === 'free') {
            statusDiv.textContent = "VISA FREE";
            descDiv.textContent = `Enjoy the trip! You can stay for up to ${info.d}.`;
            pane.classList.add('free');
            stampIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
        } else if (info.s === 'evisa') {
            statusDiv.textContent = "E-VISA / ETA";
            descDiv.textContent = `Online application required before travel. Valid for ${info.d}.`;
            pane.classList.add('evisa');
            stampIcon.innerHTML = '<i class="fas fa-mouse-pointer"></i>';
        } else {
            statusDiv.textContent = "VISA REQUIRED";
            descDiv.textContent = "You must apply at an embassy or consulate before boarding.";
            pane.classList.add('req');
            stampIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
        }
    });

});
