/**
 * Contract Clause Library Logic
 * Handles: Filtering and secure search of the clause database
 */

document.addEventListener('DOMContentLoaded', () => {
    const clauseSearch = document.getElementById('clause-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clauseList = document.getElementById('clause-list');

    const clauses = [
        {
            title: 'Limitation of Liability',
            cat: 'liability',
            text: 'IN NO EVENT SHALL EITHER PARTY BE LIABLE TO THE OTHER FOR ANY SPECIAL, INDIRECT, INCIDENTAL OR CONSEQUENTIAL DAMAGES (INCLUDING, WITHOUT LIMITATION, LOSS OF PROFIT) ARISING OUT OF OR IN CONNECTION WITH THIS AGREEMENT.'
        },
        {
            title: 'Indemnification',
            cat: 'liability',
            text: 'The Provider shall indemnify, defend, and hold harmless the Client from and against any and all claims, damages, liabilities, and expenses arising out of any third-party claim that the Work Product infringes any intellectual property right.'
        },
        {
            title: 'Intellectual Property Ownership',
            cat: 'ip',
            text: 'All work product produced by the Consultant under this Agreement shall be considered "work made for hire" and shall be the sole and exclusive property of the Client.'
        },
        {
            title: 'Force Majeure',
            cat: 'boilerplate',
            text: 'Neither party shall be held liable or responsible to the other party for any failure or delay in fulfilling or performing any term of this Agreement when such failure or delay is caused by or results from causes beyond that party\'s reasonable control.'
        },
        {
            title: 'Severability',
            cat: 'boilerplate',
            text: 'If any provision of this Agreement is held to be invalid or unenforceable for any reason, the remaining provisions will continue to be valid and enforceable.'
        },
        {
            title: 'Governing Law',
            cat: 'boilerplate',
            text: 'This Agreement shall be governed by and construed in accordance with the internal laws of the State of [STATE] without giving effect to any choice or conflict of law provision.'
        },
        {
            title: 'Termination for Convenience',
            cat: 'termination',
            text: 'Either party may terminate this Agreement at any time, for any reason or no reason, by providing thirty (30) days prior written notice to the other party.'
        },
        {
            title: 'Confidentiality Survival',
            cat: 'ip',
            text: 'The obligations of confidentiality set forth in this Agreement shall survive the termination or expiration of this Agreement for a period of three (3) years.'
        }
    ];

    const render = (cat = 'all', query = '') => {
        clauseList.innerHTML = '';
        const filtered = clauses.filter(c => {
            const matchesCat = (cat === 'all' || c.cat === cat);
            const matchesQuery = c.title.toLowerCase().includes(query.toLowerCase()) || c.text.toLowerCase().includes(query.toLowerCase());
            return matchesCat && matchesQuery;
        });

        if (filtered.length === 0) {
            clauseList.innerHTML = '<div style="text-align:center; padding:40px; opacity:0.5;">No clauses found matching your criteria.</div>';
            return;
        }

        filtered.forEach(c => {
            const item = document.createElement('div');
            item.className = 'clause-item';
            item.innerHTML = `
                <div class="clause-header">
                    <div class="clause-title">${c.title}</div>
                    <div class="clause-tag">${c.cat}</div>
                </div>
                <div class="clause-text">
                    ${c.text}
                    <button class="copy-btn"><i class="fas fa-copy"></i> Copy</button>
                </div>
            `;

            item.querySelector('.copy-btn').addEventListener('click', (e) => {
                navigator.clipboard.writeText(c.text);
                const btn = e.currentTarget;
                btn.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => btn.innerHTML = '<i class="fas fa-copy"></i> Copy', 2000);
            });

            clauseList.appendChild(item);
        });
    };

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            render(btn.dataset.cat, clauseSearch.value);
        });
    });

    // Search Logic
    clauseSearch.addEventListener('input', () => {
        const activeCat = document.querySelector('.filter-btn.active').dataset.cat;
        render(activeCat, clauseSearch.value);
    });

    // Initial
    render();
});
