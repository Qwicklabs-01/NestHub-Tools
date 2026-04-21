/**
 * Professional Sketch Pad & Scratchpad
 * Features: Tabbed Workspace, Sketching, Note-taking, Image Upload
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let tabs = JSON.parse(localStorage.getItem('sketchpad_tabs')) || [
        { id: Date.now(), name: 'Main Sketch', mode: 'sketch', data: null, notes: '' }
    ];
    let activeTabId = tabs[0].id;
    let currentMode = 'sketch';

    // --- Selectors ---
    const tabBar = document.getElementById('tab-bar');
    const addTabBtn = document.getElementById('add-tab');
    const canvas = document.getElementById('sketch-canvas');
    const ctx = canvas.getContext('2d');
    const noteEditor = document.getElementById('note-editor');
    const sketchTools = document.getElementById('sketch-tools');
    const noteTools = document.getElementById('note-tools');
    const modeBtns = document.querySelectorAll('.mode-btn');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const shortcutsBtn = document.getElementById('shortcuts-btn');
    const shortcutsPanel = document.getElementById('shortcuts-panel');
    const closeShortcuts = document.getElementById('close-shortcuts');
    const uploadImageBtn = document.getElementById('upload-image-btn');
    const imageInput = document.getElementById('image-input');

    // --- Canvas Logic State ---
    let isDrawing = false;
    let currentTool = 'brush';
    let brushColor = '#6c63ff';
    let brushSize = 5;
    let startX, startY;
    let snapshot;

    // --- Initialization ---
    function init() {
        renderTabs();
        loadTab(activeTabId);
        setupEventListeners();
        syncTheme();
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
    }

    function resizeCanvas() {
        const container = document.getElementById('sketch-container');
        if (!container || currentMode !== 'sketch') return;

        // Save current content before resizing
        const tempImage = canvas.toDataURL();
        
        // Resize canvas to fit container
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight || (window.innerHeight - 250);

        // Restore content
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = tempImage;
    }

    // --- Tab Rendering ---
    function renderTabs() {
        const tabElements = tabBar.querySelectorAll('.tab-btn');
        tabElements.forEach(el => el.remove());

        tabs.forEach(tab => {
            const btn = document.createElement('button');
            btn.className = `tab-btn ${tab.id === activeTabId ? 'active' : ''}`;
            btn.innerHTML = `
                <i class="fas ${tab.mode === 'sketch' ? 'fa-pen-nib' : 'fa-font'}"></i>
                <span>${tab.name}</span>
                <i class="fas fa-times" onclick="closeTab(event, ${tab.id})"></i>
            `;
            btn.onclick = () => switchTab(tab.id);
            tabBar.insertBefore(btn, addTabBtn);
        });
    }

    function switchTab(id) {
        saveCurrentTabData();
        activeTabId = id;
        loadTab(id);
        renderTabs();
    }

    function loadTab(id) {
        const tab = tabs.find(t => t.id === id);
        if (!tab) return;

        currentMode = tab.mode;
        updateUIForMode(currentMode);

        if (currentMode === 'sketch') {
            resizeCanvas();
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if (tab.data) {
                const img = new Image();
                img.onload = () => ctx.drawImage(img, 0, 0);
                img.src = tab.data;
            }
        } else {
            noteEditor.innerHTML = tab.notes || '<h1>' + tab.name + '</h1><p>Start writing...</p>';
        }
    }

    function saveCurrentTabData() {
        const tab = tabs.find(t => t.id === activeTabId);
        if (!tab) return;

        if (currentMode === 'sketch') {
            tab.data = canvas.toDataURL();
        } else {
            tab.notes = noteEditor.innerHTML;
        }
        localStorage.setItem('sketchpad_tabs', JSON.stringify(tabs));
    }

    window.closeTab = (e, id) => {
        e.stopPropagation();
        if (tabs.length === 1) return alert("You need at least one tab!");
        
        tabs = tabs.filter(t => t.id !== id);
        if (activeTabId === id) activeTabId = tabs[0].id;
        
        saveCurrentTabData();
        renderTabs();
        loadTab(activeTabId);
    };

    addTabBtn.onclick = () => {
        const newTab = {
            id: Date.now(),
            name: 'New ' + (currentMode === 'sketch' ? 'Sketch' : 'Note'),
            mode: currentMode,
            data: null,
            notes: ''
        };
        tabs.push(newTab);
        switchTab(newTab.id);
    };

    // --- Mode Switching ---
    function updateUIForMode(mode) {
        modeBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });

        if (mode === 'sketch') {
            document.getElementById('sketch-container').style.display = 'block';
            noteEditor.style.display = 'none';
            sketchTools.style.display = 'flex';
            noteTools.style.display = 'none';
            setTimeout(resizeCanvas, 50);
        } else {
            document.getElementById('sketch-container').style.display = 'none';
            noteEditor.style.display = 'block';
            sketchTools.style.display = 'none';
            noteTools.style.display = 'flex';
        }
        
        // Update tab icon
        const tab = tabs.find(t => t.id === activeTabId);
        if(tab) tab.mode = mode;
        renderTabs();
    }

    modeBtns.forEach(btn => {
        btn.onclick = () => {
            saveCurrentTabData();
            currentMode = btn.dataset.mode;
            updateUIForMode(currentMode);
        };
    });

    // --- Canvas Logic ---
    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function startDrawing(e) {
        if (currentMode !== 'sketch') return;
        isDrawing = true;
        const pos = getPos(e);
        startX = pos.x;
        startY = pos.y;
        
        ctx.beginPath();
        ctx.lineWidth = brushSize;
        ctx.strokeStyle = currentTool === 'eraser' ? '#ffffff' : brushColor;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        if (currentTool !== 'brush' && currentTool !== 'eraser') {
            snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
        }
        
        if (e.touches) e.preventDefault();
    }

    function drawing(e) {
        if (!isDrawing) return;
        const pos = getPos(e);
        
        if (currentTool === 'brush' || currentTool === 'eraser') {
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        } else {
            ctx.putImageData(snapshot, 0, 0);
            if (currentTool === 'rect') {
                ctx.strokeRect(startX, startY, pos.x - startX, pos.y - startY);
            } else if (currentTool === 'line') {
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(pos.x, pos.y);
                ctx.stroke();
            }
        }
        if (e.touches) e.preventDefault();
    }

    function stopDrawing() {
        isDrawing = false;
        saveCurrentTabData();
    }

    // --- Image Extension ---
    uploadImageBtn.onclick = () => imageInput.click();
    
    imageInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            if (currentMode === 'sketch') {
                const img = new Image();
                img.onload = () => {
                    ctx.drawImage(img, 50, 50, Math.min(300, canvas.width/2), (img.height/img.width)*Math.min(300, canvas.width/2));
                    saveCurrentTabData();
                };
                img.src = event.target.result;
            } else {
                const imgTag = `<img src="${event.target.result}" style="max-width:100%; border-radius:8px; margin:10px 0;">`;
                document.execCommand('insertHTML', false, imgTag);
            }
        };
        reader.readAsDataURL(file);
    };

    // --- Event Listeners ---
    function setupEventListeners() {
        // Mouse Events
        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', drawing);
        canvas.addEventListener('mouseup', stopDrawing);
        canvas.addEventListener('mouseleave', stopDrawing);

        // Touch Events
        canvas.addEventListener('touchstart', startDrawing);
        canvas.addEventListener('touchmove', drawing);
        canvas.addEventListener('touchend', stopDrawing);

        document.getElementById('brush-color').onchange = (e) => brushColor = e.target.value;
        document.getElementById('brush-size').onchange = (e) => brushSize = e.target.value;
        document.getElementById('clear-canvas').onclick = () => {
            if(confirm('Clear current canvas?')) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                saveCurrentTabData();
            }
        };

        const toolBtns = document.querySelectorAll('[data-tool]');
        toolBtns.forEach(btn => {
            btn.onclick = () => {
                toolBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentTool = btn.dataset.tool;
            };
        });

        // Theme Toggle
        themeToggleBtn.onclick = () => {
            const isDark = document.body.classList.toggle('dark-mode');
            themeToggleBtn.querySelector('i').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        };

        // Shortcuts
        shortcutsBtn.onclick = () => shortcutsPanel.classList.add('reveal-active');
        closeShortcuts.onclick = () => shortcutsPanel.classList.remove('reveal-active');

        // Download
        document.getElementById('download-btn').onclick = () => {
            const link = document.createElement('a');
            if (currentMode === 'sketch') {
                link.download = 'sketch.png';
                link.href = canvas.toDataURL();
            } else {
                link.download = 'note.html';
                const blob = new Blob([noteEditor.innerHTML], {type: 'text/html'});
                link.href = URL.createObjectURL(blob);
            }
            link.click();
        };

        // Keyword Shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                saveCurrentTabData();
                alert('Saved!');
            }
            if (e.shiftKey && e.key === 'T') {
                addTabBtn.click();
            }
        });
    }

    function syncTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggleBtn.querySelector('i').className = 'fas fa-sun';
        }
    }

    init();
});
