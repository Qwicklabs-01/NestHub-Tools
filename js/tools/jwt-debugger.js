/**
 * JWT Debugger Logic
 * Handles: Base64URL decoding, claim analysis, and expiration checking
 */

document.addEventListener('DOMContentLoaded', () => {
    const jwtInput = document.getElementById('jwt-input');
    const jwtHeader = document.getElementById('jwt-header');
    const jwtPayload = document.getElementById('jwt-payload');
    const jwtSig = document.getElementById('jwt-sig');
    const statusBadge = document.getElementById('token-status');

    // 1. Base64URL Decoder
    const base64UrlDecode = (str) => {
        try {
            // Replace Base64URL chars with Standard Base64
            str = str.replace(/-/g, '+').replace(/_/g, '/');
            // Pad with =
            while (str.length % 4) str += '=';
            return decodeURIComponent(atob(str).split('').map(c => 
                '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
            ).join(''));
        } catch (e) {
            return null;
        }
    };

    // 2. Main Processing
    const processToken = () => {
        const token = jwtInput.value.trim();
        if (!token) {
            jwtHeader.textContent = '{}';
            jwtPayload.textContent = '{}';
            jwtSig.textContent = '...';
            statusBadge.style.display = 'none';
            return;
        }

        const parts = token.split('.');
        if (parts.length !== 3) {
            jwtHeader.textContent = '// Invalid JWT: Expected 3 parts (header.payload.signature)';
            jwtPayload.textContent = '';
            jwtSig.textContent = '';
            statusBadge.style.display = 'none';
            return;
        }

        // Decode Header
        const headerJson = base64UrlDecode(parts[0]);
        if (headerJson) {
            try {
                jwtHeader.textContent = JSON.stringify(JSON.parse(headerJson), null, 2);
            } catch (e) { jwtHeader.textContent = headerJson; }
        }

        // Decode Payload
        const payloadJson = base64UrlDecode(parts[1]);
        if (payloadJson) {
            try {
                const payloadObj = JSON.parse(payloadJson);
                
                // Add human-readable tooltips/comments for common claims
                if (payloadObj.exp) {
                    const date = new Date(payloadObj.exp * 1000);
                    payloadObj['_exp_readable'] = date.toLocaleString() + ' (Local)';
                    
                    // Check Expiration
                    const isExpired = Date.now() / 1000 > payloadObj.exp;
                    statusBadge.style.display = 'inline-block';
                    statusBadge.textContent = isExpired ? 'EXPIRED' : 'VALID';
                    statusBadge.className = 'status-badge ' + (isExpired ? 'status-expired' : 'status-valid');
                } else {
                    statusBadge.style.display = 'none';
                }

                jwtPayload.textContent = JSON.stringify(payloadObj, null, 2);
            } catch (e) { jwtPayload.textContent = payloadJson; }
        }

        // Signature Segment
        jwtSig.style.color = 'inherit';
        jwtSig.textContent = parts[2];
    };

    // 3. Listeners
    jwtInput.addEventListener('input', processToken);

    // Initial check (if pre-filled)
    processToken();
});
