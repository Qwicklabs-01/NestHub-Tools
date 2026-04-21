/**
 * AES Text Encryptor Logic
 * Handles: PBKDF2 Key Derivation and AES-256-GCM Encryption/Decryption
 */

document.addEventListener('DOMContentLoaded', () => {
    const masterPassword = document.getElementById('master-password');
    const tabEncrypt = document.getElementById('tab-encrypt');
    const tabDecrypt = document.getElementById('tab-decrypt');
    const labelInput = document.getElementById('label-input');
    const labelOutput = document.getElementById('label-output');
    const textInput = document.getElementById('text-input');
    const textOutput = document.getElementById('text-output');
    const btnProcess = document.getElementById('btn-process');

    let mode = 'encrypt';

    // 1. Tab Switching
    tabEncrypt.onclick = () => {
        mode = 'encrypt';
        tabEncrypt.classList.add('active');
        tabDecrypt.classList.remove('active');
        labelInput.textContent = 'Plain Text Message';
        labelOutput.textContent = 'Secure Encrypted Output';
        btnProcess.textContent = 'Encrypt Now';
        textInput.value = '';
        textOutput.value = '';
    };

    tabDecrypt.onclick = () => {
        mode = 'decrypt';
        tabDecrypt.classList.add('active');
        tabEncrypt.classList.remove('active');
        labelInput.textContent = 'Encrypted Message (Base64)';
        labelOutput.textContent = 'Decrypted Plain Text';
        btnProcess.textContent = 'Decrypt Now';
        textInput.value = '';
        textOutput.value = '';
    };

    // 2. Cryptography Core
    const getCryptoKey = async (password, salt) => {
        const encoder = new TextEncoder();
        const keyMaterial = await crypto.subtle.importKey(
            'raw', encoder.encode(password), 'PBKDF2', false, ['deriveKey']
        );
        return crypto.subtle.deriveKey(
            { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
            keyMaterial,
            { name: 'AES-GCM', length: 256 },
            false, ['encrypt', 'decrypt']
        );
    };

    const encrypt = async () => {
        const password = masterPassword.value;
        const plainText = textInput.value;
        if (!password || !plainText) return alert('Password and Text required');

        try {
            const encoder = new TextEncoder();
            const salt = crypto.getRandomValues(new Uint8Array(16));
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const key = await getCryptoKey(password, salt);

            const encrypted = await crypto.subtle.encrypt(
                { name: 'AES-GCM', iv },
                key,
                encoder.encode(plainText)
            );

            // Package: Salt (16) + IV (12) + Ciphertext
            const result = new Uint8Array(salt.byteLength + iv.byteLength + encrypted.byteLength);
            result.set(salt, 0);
            result.set(iv, salt.byteLength);
            result.set(new Uint8Array(encrypted), salt.byteLength + iv.byteLength);

            textOutput.value = btoa(String.fromCharCode(...result));
        } catch (e) {
            console.error(e);
            alert('Encryption failed');
        }
    };

    const decrypt = async () => {
        const password = masterPassword.value;
        const cipherTextRaw = textInput.value;
        if (!password || !cipherTextRaw) return alert('Password and Encrypted Text required');

        try {
            const data = Uint8Array.from(atob(cipherTextRaw), c => c.charCodeAt(0));
            const salt = data.slice(0, 16);
            const iv = data.slice(16, 28);
            const cipherText = data.slice(28);

            const key = await getCryptoKey(password, salt);
            const decrypted = await crypto.subtle.decrypt(
                { name: 'AES-GCM', iv },
                key,
                cipherText
            );

            textOutput.value = new TextDecoder().decode(decrypted);
        } catch (e) {
            console.error(e);
            alert('Decryption failed. Incorrect password or corrupted data.');
        }
    };

    // 3. Process Trigger
    btnProcess.onclick = () => {
        if (mode === 'encrypt') encrypt();
        else decrypt();
    };
});
