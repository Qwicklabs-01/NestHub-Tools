/**
 * Resignation Letter Gen Logic
 * Handles: Dynamic template substitution and tone selection
 */

document.addEventListener('DOMContentLoaded', () => {
    const inputs = ['user-name', 'company', 'manager', 'last-day'];
    const toneBtns = document.querySelectorAll('.tone-btn');
    const letterContent = document.getElementById('letter-content');
    const btnCopy = document.getElementById('btn-copy');
    const btnPrint = document.getElementById('btn-print');

    let currentTone = 'formal';

    const templates = {
        formal: `[CurrentDate]

Dear [ManagerName],

Please accept this letter as formal notification that I am resigning from my position as [Title] at [CompanyName]. My last day of employment will be [LastDay].

I would like to thank you for the opportunity to have worked at [CompanyName]. I have appreciated the professional environment and the chance to develop my skills during my tenure.

During my final weeks, I am committed to ensuring a smooth transition of my responsibilities and will do my best to assist in training my successor.

Sincerely,

[UserName]`,
        graceful: `[CurrentDate]

Dear [ManagerName],

It is with mixed emotions that I am writing to formally resign from my position at [CompanyName], effective [LastDay].

I have truly enjoyed my time with the team and am incredibly grateful for the opportunities I've had to grow both personally and professionally. I've especially valued our collaboration and the support you've provided over the years.

I want to make sure my departure is as seamless as possible. Please let me know how I can best support the team during this transition. I look forward to staying in touch.

Warmly,

[UserName]`,
        direct: `[CurrentDate]

Dear [ManagerName],

I am writing to notify you of my resignation from [CompanyName], effective [LastDay].

I appreciate the opportunities I have been given during my time with the company and wish the team the very best for the future.

Please let me know the necessary next steps for my departure.

Regards,

[UserName]`
    };

    const generate = () => {
        const data = {
            userName: document.getElementById('user-name').value || '[Your Name]',
            company: document.getElementById('company').value || '[Company Name]',
            manager: document.getElementById('manager').value || '[Manager Name]',
            lastDay: document.getElementById('last-day').value || '[Last Day]',
            currentDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        };

        let text = templates[currentTone];
        text = text.replace('[CurrentDate]', data.currentDate);
        text = text.replace('[UserName]', data.userName);
        text = text.replace('[CompanyName]', data.company);
        text = text.replace('[ManagerName]', data.manager);
        text = text.replace('[LastDay]', data.lastDay);

        letterContent.innerHTML = text.split('\n').join('<br>');
    };

    // Listeners
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', generate);
    });

    toneBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toneBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTone = btn.dataset.tone;
            generate();
        });
    });

    btnCopy.addEventListener('click', () => {
        const text = letterContent.innerText;
        navigator.clipboard.writeText(text).then(() => {
            const original = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => btnCopy.innerHTML = original, 2000);
        });
    });

    btnPrint.addEventListener('click', () => {
        window.print();
    });

    // Initial
    generate();
});
