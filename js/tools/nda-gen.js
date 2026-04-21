/**
 * NDA Generator Logic
 * Handles: Template interpolation and document output
 */

document.addEventListener('DOMContentLoaded', () => {
    const discloserIn = document.getElementById('discloser');
    const receiverIn = document.getElementById('receiver');
    const lawIn = document.getElementById('law');
    const dateIn = document.getElementById('date');
    const purposeIn = document.getElementById('purpose');
    const btnGen = document.getElementById('btn-gen');

    const preview = document.getElementById('preview');
    const actions = document.getElementById('actions');

    // Set default date to today
    const now = new Date();
    dateIn.value = now.toISOString().split('T')[0];

    btnGen.addEventListener('click', () => {
        const d = discloserIn.value.trim();
        const r = receiverIn.value.trim();
        const l = lawIn.value.trim();
        const dt = new Date(dateIn.value).toLocaleDateString('en-US', { 
            year: 'numeric', month: 'long', day: 'numeric' 
        });
        const p = purposeIn.value.trim();

        if (!d || !r || !l || !p) {
            alert('Please fill in all legal fields to generate a valid agreement.');
            return;
        }

        // Interpolate
        document.getElementById('p-date').textContent = dt;
        document.getElementById('p-discloser').textContent = d;
        document.getElementById('p-receiver').textContent = r;
        document.getElementById('p-law').textContent = l;
        document.getElementById('p-purpose').textContent = p;

        document.getElementById('s-discloser').textContent = d;
        document.getElementById('s-receiver').textContent = r;

        // Display
        preview.style.display = 'block';
        actions.style.display = 'flex';
        
        // Scroll to preview
        preview.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-copy').addEventListener('click', () => {
        const text = preview.innerText;
        navigator.clipboard.writeText(text);
        const btn = document.getElementById('btn-copy');
        btn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => btn.innerHTML = '<i class="fas fa-copy"></i> Copy Text', 2000);
    });

    document.getElementById('btn-print').addEventListener('click', () => {
        window.print();
    });
});
