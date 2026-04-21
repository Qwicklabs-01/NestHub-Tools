/**
 * Hash Generator Logic
 * Handles: Real-time cryptographic hashing using SubtleCrypto API
 */

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('hash-input');
    const sha256Output = document.getElementById('sha256-output');
    const sha1Output = document.getElementById('sha1-output');
    const sha512Output = document.getElementById('sha512-output');

    // 1. Core Hashing Function
    const generateHashes = async (text) => {
        if (!text) {
            sha256Output.textContent = '...';
            sha1Output.textContent = '...';
            sha512Output.textContent = '...';
            return;
        }

        const encoder = new TextEncoder();
        const data = encoder.encode(text);

        // Calculate all hashes in parallel
        const [sha256, sha1, sha512] = await Promise.all([
            crypto.subtle.digest('SHA-256', data),
            crypto.subtle.digest('SHA-1', data),
            crypto.subtle.digest('SHA-512', data)
        ]);

        sha256Output.textContent = bufToHex(sha256);
        sha1Output.textContent = bufToHex(sha1);
        sha512Output.textContent = bufToHex(sha512);
    };

    const bufToHex = (buffer) => {
        return Array.from(new Uint8Array(buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    };

    // 2. Event Listeners
    input.addEventListener('input', (e) => {
        generateHashes(e.target.value);
    });

    // 3. Copy to Clipboard
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const text = document.getElementById(targetId).textContent;
            
            if (text === '...') return;

            navigator.clipboard.writeText(text).then(() => {
                const originalClass = btn.className;
                btn.className = 'fas fa-check';
                setTimeout(() => {
                    btn.className = originalClass;
                }, 2000);
            });
        });
    });

    // Initial check
    if (input.value) generateHashes(input.value);
});
