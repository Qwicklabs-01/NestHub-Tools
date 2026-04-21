/**
 * Private Vault Logic
 * Handles: IndexedDB storage and AES-GCM local encryption
 */

document.addEventListener('DOMContentLoaded', () => {
    const authScreen = document.getElementById('vault-auth');
    const dashboard = document.getElementById('vault-dashboard');
    const masterPasswordInput = document.getElementById('master-password');
    const btnUnlock = document.getElementById('btn-unlock');
    const btnLock = document.getElementById('btn-lock');
    const btnNewSecret = document.getElementById('btn-new-secret');
    
    const secretGrid = document.getElementById('secret-grid');
    const emptyMsg = document.getElementById('empty-msg');
    
    const modal = document.getElementById('secret-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const modalSave = document.getElementById('modal-save');
    const modalCancel = document.getElementById('modal-cancel');

    let cryptoKey = null;
    let db = null;

    // 1. IndexedDB Initialization
    const initDB = () => {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('NestHubVault', 1);
            request.onerror = () => reject();
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                db.createObjectStore('secrets', { keyPath: 'id', autoIncrement: true });
                db.createObjectStore('config', { keyPath: 'key' });
            };
            request.onsuccess = (e) => resolve(e.target.result);
        });
    };

    // 2. Cryptography Helpers
    const getDerivationKey = async (password) => {
        const encoder = new TextEncoder();
        return crypto.subtle.importKey(
            'raw', encoder.encode(password), 'PBKDF2', false, ['deriveKey']
        );
    };

    const deriveKey = async (password, salt) => {
        const baseKey = await getDerivationKey(password);
        return crypto.subtle.deriveKey(
            { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
            baseKey,
            { name: 'AES-GCM', length: 256 },
            false, ['encrypt', 'decrypt']
        );
    };

    const encryptData = async (data, key) => {
        const encoder = new TextEncoder();
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encrypted = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            key,
            encoder.encode(JSON.stringify(data))
        );
        return { iv, ciphertext: encrypted };
    };

    const decryptData = async (encryptedObj, key) => {
        const decrypted = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: encryptedObj.iv },
            key,
            encryptedObj.ciphertext
        );
        return JSON.parse(new TextDecoder().decode(decrypted));
    };

    // 3. Vault Actions
    const unlock = async () => {
        const password = masterPasswordInput.value;
        if (!password) return;

        try {
            db = await initDB();
            
            // Verification logic: Check if a salt exists in 'config'
            const transaction = db.transaction(['config'], 'readonly');
            const store = transaction.objectStore('config');
            const saltReq = store.get('vault_salt');
            
            saltReq.onsuccess = async () => {
                let salt;
                if (!saltReq.result) {
                    // First time: Create salt
                    salt = crypto.getRandomValues(new Uint8Array(16));
                    const writeTx = db.transaction(['config'], 'readwrite');
                    writeTx.objectStore('config').put({ key: 'vault_salt', value: salt });
                } else {
                    salt = saltReq.result.value;
                }

                cryptoKey = await deriveKey(password, salt);
                
                // Switch UI
                authScreen.style.display = 'none';
                dashboard.style.display = 'block';
                loadSecrets();
            };
        } catch (err) {
            console.error(err);
            alert('Failed to unlock vault. Check your password.');
        }
    };

    const loadSecrets = () => {
        secretGrid.innerHTML = '';
        const transaction = db.transaction(['secrets'], 'readonly');
        const store = transaction.objectStore('secrets');
        const request = store.getAll();

        request.onsuccess = async () => {
            const items = request.result;
            if (items.length === 0) {
                emptyMsg.style.display = 'block';
                return;
            }
            emptyMsg.style.display = 'none';

            for (const item of items) {
                try {
                    const decrypted = await decryptData(item.data, cryptoKey);
                    renderSecretCard(item.id, decrypted.title, decrypted.content);
                } catch (e) {
                    // Likely wrong password used for existing data
                    renderSecretCard(item.id, 'DECRYPTION FAILED', 'Incorrect password for this item.');
                }
            }
        };
    };

    const renderSecretCard = (id, title, content) => {
        const div = document.createElement('div');
        div.className = 'secret-card reveal';
        div.innerHTML = `
            <div class="secret-title"><i class="fas fa-lock"></i> ${title}</div>
            <div class="secret-content">${content}</div>
            <div class="secret-actions">
                <button class="btn-sm-del" onclick="window.deleteSecret(${id})"><i class="fas fa-trash"></i> Delete</button>
            </div>
        `;
        secretGrid.appendChild(div);
    };

    const saveNewSecret = async () => {
        const title = modalTitle.value;
        const content = modalContent.value;
        if (!title || !content) return;

        const encrypted = await encryptData({ title, content }, cryptoKey);
        
        const transaction = db.transaction(['secrets'], 'readwrite');
        const store = transaction.objectStore('secrets');
        store.add({ data: encrypted });

        transaction.oncomplete = () => {
            modal.style.display = 'none';
            modalTitle.value = '';
            modalContent.value = '';
            loadSecrets();
        };
    };

    window.deleteSecret = (id) => {
        if (!confirm('Are you sure you want to delete this secret forever?')) return;
        const transaction = db.transaction(['secrets'], 'readwrite');
        transaction.objectStore('secrets').delete(id);
        transaction.oncomplete = () => loadSecrets();
    };

    // 4. Listeners
    btnUnlock.onclick = unlock;
    btnLock.onclick = () => location.reload();
    btnNewSecret.onclick = () => modal.style.display = 'flex';
    modalCancel.onclick = () => modal.style.display = 'none';
    modalSave.onclick = saveNewSecret;
});
