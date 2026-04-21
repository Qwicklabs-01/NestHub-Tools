/**
 * Disclaimer Generator Logic
 * Handles: Template sectioning and site data interpolation
 */

document.addEventListener('DOMContentLoaded', () => {
    const btnGenerate = document.getElementById('btn-generate');
    const previewPane = document.getElementById('preview-pane');
    const actionsBar = document.getElementById('actions-bar');

    btnGenerate.addEventListener('click', () => {
        const siteName = document.getElementById('ent-name').value || '[Website Name]';
        const siteUrl = document.getElementById('ent-url').value || '[Website URL]';

        const isAffiliate = document.getElementById('type-affiliate').checked;
        const isFinance = document.getElementById('type-finance').checked;
        const isHealth = document.getElementById('type-health').checked;
        const isLegal = document.getElementById('type-legal').checked;
        const isError = document.getElementById('type-error').checked;
        const isOpinion = document.getElementById('type-opinion').checked;

        let content = `
            <h2>DISCLAIMER</h2>
            <p>If you require any more information or have any questions about our site's disclaimer, please feel free to contact us by email at our contact page.</p>
            
            <h3>Disclaimer for ${siteName}</h3>
            <p>All the information on this website - ${siteUrl} - is published in good faith and for general information purpose only. ${siteName} does not make any warranties about the completeness, reliability and accuracy of this information. Any action you take upon the information you find on this website (${siteName}), is strictly at your own risk. ${siteName} will not be liable for any losses and/or damages in connection with the use of our website.</p>
        `;

        if (isFinance || isHealth || isLegal) {
            content += `<h3>No Professional Advice</h3>
            <p>The information contained on this website is for general informational purposes only. It is not a substitute for professional advice.</p>
            <ul>`;
            if (isFinance) content += `<li><strong>Finance:</strong> No content on this site should be considered financial or investment advice.</li>`;
            if (isHealth) content += `<li><strong>Health:</strong> No part of this site should be used as medical or health diagnosis or treatment.</li>`;
            if (isLegal) content += `<li><strong>Legal:</strong> This information does not constitute legal advice and does not create an attorney-client relationship.</li>`;
            content += `</ul>`;
        }

        if (isAffiliate) {
            content += `<h3>Affiliate Disclosure</h3>
            <p>Some of the links on this website are affiliate links. This means that, at zero cost to you, we will earn an affiliate commission if you click through the link and finalize a purchase.</p>`;
        }

        if (isError) {
            content += `<h3>Errors and Omissions</h3>
            <p>While we strive for accuracy, ${siteName} assumes no responsibility or liability for any errors or omissions in the content of this site. The information contained in this site is provided on an "as is" basis with no guarantees of completeness, accuracy, or usefulness.</p>`;
        }

        if (isOpinion) {
            content += `<h3>Fair Use and Opinions</h3>
            <p>The views and opinions expressed on this website are those of the authors and do not necessarily reflect the official policy or position of any other agency, organization, employer, or company.</p>`;
        }

        content += `
            <h3>External Links Disclaimer</h3>
            <p>Our website may contain links to external websites that are not provided or maintained by or in any way affiliated with ${siteName}. Please note that ${siteName} does not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.</p>
        `;

        previewPane.innerHTML = content;
        previewPane.style.display = 'block';
        actionsBar.style.display = 'flex';
        
        previewPane.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-copy').addEventListener('click', () => {
        const text = previewPane.innerText;
        navigator.clipboard.writeText(text);
        const btn = document.getElementById('btn-copy');
        btn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => btn.innerHTML = '<i class="fas fa-copy"></i> Copy Text', 2000);
    });

    document.getElementById('btn-print').addEventListener('click', () => {
        window.print();
    });
});
