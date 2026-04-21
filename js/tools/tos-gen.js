/**
 * Terms of Service Generator Logic
 * Handles: Modular contract assembly and local data interpolation
 */

document.addEventListener('DOMContentLoaded', () => {
    const btnGenerate = document.getElementById('btn-generate');
    const tosPreview = document.getElementById('tos-preview');
    const actionsBar = document.getElementById('actions-bar');

    btnGenerate.addEventListener('click', () => {
        const appName = document.getElementById('app-name').value || '[App Name]';
        const appUrl = document.getElementById('app-url').value || '[App URL]';
        const email = document.getElementById('app-email').value || '[Contact Email]';
        const law = document.getElementById('gov-law').value || '[Jurisdiction]';

        const is18 = document.getElementById('user-age').checked;
        const hasAccounts = document.getElementById('user-accounts').checked;
        const hasContent = document.getElementById('user-content').checked;
        const canTerminate = document.getElementById('user-termination').checked;

        let content = `
            <h2>Terms and Conditions of Use</h2>
            <p>Welcome to ${appName}! These terms and conditions outline the rules and regulations for the use of ${appName}'s Website, located at ${appUrl}.</p>
            
            <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use ${appName} if you do not agree to take all of the terms and conditions stated on this page.</p>

            <h3>1. Intellectual Property Rights</h3>
            <p>Other than the content you own, under these Terms, ${appName} and/or its licensors own all the intellectual property rights and materials contained in this Website. You are granted limited license only for purposes of viewing the material contained on this Website.</p>
        `;

        if (is18) {
            content += `<h3>2. User Eligibility</h3>
            <p>You must be at least 18 years of age to use this Website. By using this Website and by agreeing to these Terms and Conditions you warrant and represent that you are at least 18 years of age.</p>`;
        }

        if (hasAccounts) {
            content += `<h3>3. User Accounts</h3>
            <p>When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>`;
        }

        if (hasContent) {
            content += `<h3>4. User Content</h3>
            <p>In these Website Standard Terms and Conditions, "Your Content" shall mean any audio, video text, images or other material you choose to display on this Website. By displaying Your Content, you grant ${appName} a non-exclusive, worldwide irrevocable, sub licensable license to use, reproduce, adapt, publish, translate and distribute it in any and all media.</p>`;
        }

        if (canTerminate) {
            content += `<h3>5. Termination</h3>
            <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>`;
        }

        content += `
            <h3>6. Limitation of Liability</h3>
            <p>In no event shall ${appName}, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract. ${appName}, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.</p>

            <h3>7. Governing Law & Jurisdiction</h3>
            <p>These Terms will be governed by and interpreted in accordance with the laws of ${law}, and you submit to the non-exclusive jurisdiction of the state and federal courts located in ${law} for the resolution of any disputes.</p>

            <h3>8. Contact Us</h3>
            <p>If you have any questions about these Terms, please contact us at ${email}.</p>
        `;

        tosPreview.innerHTML = content;
        tosPreview.style.display = 'block';
        actionsBar.style.display = 'flex';
        
        tosPreview.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('btn-copy').addEventListener('click', () => {
        const text = tosPreview.innerText;
        navigator.clipboard.writeText(text);
        const btn = document.getElementById('btn-copy');
        btn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => btn.innerHTML = '<i class="fas fa-copy"></i> Copy Text', 2000);
    });

    document.getElementById('btn-print').addEventListener('click', () => {
        window.print();
    });
});
