/**
 * UTM URL Builder Logic
 * Handles: Live URL parameter construction and safe encoding
 */

document.addEventListener('DOMContentLoaded', () => {
    const baseUrlInput = document.getElementById('base-url');
    const finalUrlArea = document.getElementById('final-url');
    const btnCopy = document.getElementById('btn-copy');
    const btnClear = document.getElementById('btn-clear');

    const params = {
        'utm-id': 'utm_id',
        'utm-source': 'utm_source',
        'utm-medium': 'utm_medium',
        'utm-campaign': 'utm_campaign',
        'utm-term': 'utm_term',
        'utm-content': 'utm_content'
    };

    const generate = () => {
        let base = baseUrlInput.value.trim();
        if (!base) {
            finalUrlArea.value = '';
            return;
        }

        // Add protocol if missing
        if (!base.startsWith('http')) {
            base = 'https://' + base;
        }

        try {
            const url = new URL(base);
            
            Object.keys(params).forEach(id => {
                const val = document.getElementById(id).value.trim();
                if (val) {
                    url.searchParams.set(params[id], val);
                } else {
                    url.searchParams.delete(params[id]);
                }
            });

            finalUrlArea.value = url.toString();
        } catch (e) {
            finalUrlArea.value = 'Invalid Base URL';
        }
    };

    // Listeners
    baseUrlInput.addEventListener('input', generate);
    Object.keys(params).forEach(id => {
        document.getElementById(id).addEventListener('input', generate);
    });

    btnCopy.addEventListener('click', () => {
        if (!finalUrlArea.value || finalUrlArea.value === 'Invalid Base URL') return;
        
        navigator.clipboard.writeText(finalUrlArea.value).then(() => {
            const originalText = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> COPIED!';
            setTimeout(() => { btnCopy.innerHTML = originalText; }, 2000);
        });
    });

    btnClear.addEventListener('click', () => {
        baseUrlInput.value = '';
        Object.keys(params).forEach(id => {
            document.getElementById(id).value = '';
        });
        generate();
    });

});
