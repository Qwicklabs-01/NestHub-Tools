/**
 * Professional Multi-Tool Website - Core Logic
 * Handles: Theme Toggle, Mobile Menu, Scroll Animations, Dynamic Tool Rendering, Search
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle ? themeToggle.querySelector('i') : null;

    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (icon) icon.className = 'fas fa-sun';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const isDark = body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        });
    }

    // 2. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
        });
    }

    // 2.1 Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Premium Tool Rendering & Categorization
    const dynamicToolsContainer = document.getElementById('dynamic-tools');
    let currentFilter = 'all';

    function trackRecent(toolId) {
        // 1. Update recent tools (last 5)
        let recent = JSON.parse(localStorage.getItem('recentTools') || '[]');
        recent = [toolId, ...recent.filter(id => id !== toolId)].slice(0, 5);
        localStorage.setItem('recentTools', JSON.stringify(recent));

        // 2. Update global usage history
        const tool = toolRegistry.find(t => t.id === toolId);
        if (tool) {
            let history = JSON.parse(localStorage.getItem('usageHistory') || '[]');
            const entry = {
                id: toolId,
                name: tool.name,
                icon: tool.icon,
                timestamp: new Date().toISOString(),
                category: tool.category
            };
            history.unshift(entry);
            // Keep last 100 entries
            localStorage.setItem('usageHistory', JSON.stringify(history.slice(0, 100)));
        }
    }

    function updateRecentShelf() {
        const shelf = document.getElementById('recent-tools-shelf');
        const grid = document.getElementById('recent-grid');
        if (!shelf || !grid) return;

        const recentIds = JSON.parse(localStorage.getItem('recentTools') || '[]');
        if (recentIds.length === 0) {
            shelf.style.display = 'none';
            return;
        }

        shelf.style.display = 'block';
        grid.innerHTML = '';
        
        recentIds.forEach(id => {
            const tool = toolRegistry.find(t => t.id === id);
            if (tool) {
                const link = document.createElement('a');
                link.href = tool.url;
                link.className = 'chip';
                link.style.display = 'inline-flex';
                link.style.alignItems = 'center';
                link.style.gap = '8px';
                link.innerHTML = `<i class="${tool.icon}" style="font-size:0.8rem;"></i> ${tool.name}`;
                grid.appendChild(link);
            }
        });
    }

    function renderTools(filter = 'all') {
        if (!dynamicToolsContainer) return;
        if (typeof toolRegistry === 'undefined') {
            dynamicToolsContainer.innerHTML = '<p style="text-align:center; padding:20px;">Registry not found. Refresh required.</p>';
            return;
        }
        
        dynamicToolsContainer.innerHTML = '';
        
        const filteredTools = filter === 'all' 
            ? toolRegistry 
            : toolRegistry.filter(t => t.category === filter);

        if (filteredTools.length === 0) {
            dynamicToolsContainer.innerHTML = '<p style="text-align:center; padding:40px; color:var(--text-secondary);">No tools found in this category.</p>';
            return;
        }

        filteredTools.forEach((tool, index) => {
            const card = document.createElement('a');
            card.href = tool.url;
            card.className = 'tool-card reveal';
            card.style.transitionDelay = `${index * 30}ms`; 
            card.onclick = () => trackRecent(tool.id);
            card.innerHTML = `
                <div class="tool-icon"><i class="${tool.icon}"></i></div>
                <h3>${tool.name}</h3>
                <p>${tool.desc}</p>
                <div style="margin-top:auto; font-size:0.8rem; font-weight:600; color:var(--accent-primary);">
                    Launch Tool <i class="fas fa-arrow-right" style="font-size:0.7rem; margin-left:5px;"></i>
                </div>
            `;
            dynamicToolsContainer.appendChild(card);
        });

        setTimeout(initRevealAnimations, 10);
    }

    // Category Chip Filtering
    const chips = document.querySelectorAll('.chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            renderTools(currentFilter);
            window.scrollTo({ top: document.getElementById('tool-library').offsetTop - 100, behavior: 'smooth' });
        });
    });

    function initRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal:not(.active)');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.05 });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // 4. Advanced Search & Shortcuts
    const searchInput = document.getElementById('tool-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const toolCards = document.querySelectorAll('.tool-card');
            
            toolCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const desc = card.querySelector('p').textContent.toLowerCase();
                const matches = title.includes(term) || desc.includes(term);
                card.style.display = matches ? 'flex' : 'none';
            });
        });

        // Slash (/) key to focus search
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
                e.preventDefault();
                searchInput.focus();
                window.scrollTo({ top: searchInput.offsetTop - 100, behavior: 'smooth' });
            }
            if (e.key === 'Escape') {
                searchInput.blur();
                searchInput.value = '';
                renderTools(currentFilter);
            }
        });
    }

    // 5. Global Monetization & Support
    function injectGlobalFeatures() {
        // ... (keep existing)
    }

    // 6. Advanced Accessibility & Themes
    const hueDots = document.querySelectorAll('.hue-dot');
    const eyeToggle = document.getElementById('eye-comfort-toggle');
    const contrastToggle = document.getElementById('contrast-toggle');
    const eyeOverlay = document.getElementById('eye-comfort-overlay');

    function applyHue(hue) {
        document.documentElement.style.setProperty('--h', hue);
        localStorage.setItem('themeHue', hue);
        hueDots.forEach(dot => {
            dot.classList.toggle('active', dot.dataset.hue === hue.toString());
        });
    }

    hueDots.forEach(dot => {
        dot.addEventListener('click', () => applyHue(dot.dataset.hue));
    });

    // Eye Comfort
    function setEyeComfort(active) {
        if (eyeOverlay) eyeOverlay.style.display = active ? 'block' : 'none';
        if (eyeToggle) eyeToggle.classList.toggle('toggle-active', active);
        localStorage.setItem('eyeComfort', active);
    }

    if (eyeToggle) {
        eyeToggle.addEventListener('click', () => {
            const isActive = eyeToggle.classList.contains('toggle-active');
            setEyeComfort(!isActive);
        });
    }

    // High Contrast
    function setHighContrast(active) {
        document.body.classList.toggle('high-contrast', active);
        if (contrastToggle) contrastToggle.classList.toggle('toggle-active', active);
        localStorage.setItem('highContrast', active);
    }

    if (contrastToggle) {
        contrastToggle.addEventListener('click', () => {
            const isActive = contrastToggle.classList.contains('toggle-active');
            setHighContrast(!isActive);
        });
    }

    // Initialization
    const savedHue = localStorage.getItem('themeHue') || '250';
    applyHue(savedHue);

    const savedEye = localStorage.getItem('eyeComfort') === 'true';
    setEyeComfort(savedEye);

    const savedContrast = localStorage.getItem('highContrast') === 'true';
    setHighContrast(savedContrast);

    // Initializations
    initRevealAnimations();
    renderTools();
    updateRecentShelf();
    injectGlobalFeatures();
});
