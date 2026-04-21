/**
 * Bio Link Generator Logic
 * Handles: Real-time preview sync and Standalone HTML export
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputName = document.getElementById('input-name');
    const inputBio = document.getElementById('input-bio');
    const inputImg = document.getElementById('input-img');
    const linksContainer = document.getElementById('links-container');
    const btnAddLink = document.getElementById('btn-add-link');
    const btnExport = document.getElementById('btn-export');

    const prevName = document.getElementById('prev-name');
    const prevBio = document.getElementById('prev-bio');
    const prevImg = document.getElementById('prev-img');
    const prevLinksContainer = document.getElementById('prev-links');

    // 1. Sync Logic
    const updatePreview = () => {
        prevName.textContent = inputName.value || 'John Doe';
        prevBio.textContent = inputBio.value || 'Digital Creator & Coffee Lover';
        prevImg.src = inputImg.value || 'https://via.placeholder.com/150';

        // Sync Links
        prevLinksContainer.innerHTML = '';
        const rows = linksContainer.querySelectorAll('.link-row');
        rows.forEach(row => {
            const title = row.querySelector('.link-title').value;
            const url = row.querySelector('.link-url').value;
            if (title && url) {
                const a = document.createElement('a');
                a.href = url;
                a.target = '_blank';
                a.className = 'preview-link-btn';
                a.textContent = title;
                prevLinksContainer.appendChild(a);
            }
        });
    };

    // 2. Link Management
    btnAddLink.addEventListener('click', () => {
        const div = document.createElement('div');
        div.className = 'link-row';
        div.innerHTML = `
            <input type="text" placeholder="Link Title" class="link-title">
            <input type="url" placeholder="URL" class="link-url">
            <button class="btn-remove" style="background:transparent; border:none; color:var(--accent-secondary); cursor:pointer;"><i class="fas fa-times"></i></button>
        `;
        linksContainer.appendChild(div);
        attachRowEvents(div);
    });

    const attachRowEvents = (row) => {
        row.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', updatePreview);
        });
        row.querySelector('.btn-remove').addEventListener('click', () => {
            row.remove();
            updatePreview();
        });
    };

    // Initial attachment
    linksContainer.querySelectorAll('.link-row').forEach(attachRowEvents);
    [inputName, inputBio, inputImg].forEach(el => el.addEventListener('input', updatePreview));

    // 3. Export Logic (Standalone HTML Template)
    btnExport.addEventListener('click', () => {
        const name = inputName.value || 'My Bio';
        const bio = inputBio.value || '';
        const img = inputImg.value || 'https://via.placeholder.com/150';
        
        let linksHtml = '';
        linksContainer.querySelectorAll('.link-row').forEach(row => {
            const t = row.querySelector('.link-title').value;
            const u = row.querySelector('.link-url').value;
            if(t && u) linksHtml += `<a href="${u}" class="link-btn" target="_blank">${t}</a>\n`;
        });

        const template = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${name} | My Bio</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <style>
        body { margin: 0; padding: 0; font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); min-height: 100vh; display: flex; justify-content: center; align-items: center; }
        .container { max-width: 480px; width: 100%; padding: 40px 20px; text-align: center; }
        .profile-img { width: 96px; height: 96px; border-radius: 50%; border: 4px solid white; margin-bottom: 20px; object-fit: cover; }
        h1 { margin: 0 0 10px 0; font-size: 1.5rem; color: #333; }
        p { margin: 0 0 30px 0; color: #666; }
        .links { display: flex; flex-direction: column; gap: 15px; }
        .link-btn { background: white; padding: 16px; border-radius: 30px; text-decoration: none; color: #333; font-weight: 700; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: transform 0.2s; border: 1px solid rgba(0,0,0,0.05); }
        .link-btn:hover { transform: scale(1.02); }
    </style>
</head>
<body>
    <div class="container">
        <img src="${img}" class="profile-img">
        <h1>${name}</h1>
        <p>${bio}</p>
        <div class="links">
            ${linksHtml}
        </div>
    </div>
</body>
</html>`;

        const blob = new Blob([template], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'bio-link-index.html';
        a.click();
        URL.revokeObjectURL(url);
    });
});
