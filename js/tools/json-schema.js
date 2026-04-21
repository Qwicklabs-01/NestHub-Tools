/**
 * JSON Schema Validator Logic
 * Handles: Recursive schema traversal and path-based error reporting
 */

document.addEventListener('DOMContentLoaded', () => {
    const schemaInput = document.getElementById('schema-input');
    const dataInput = document.getElementById('data-input');
    const btnValidate = document.getElementById('btn-validate');
    const valStatus = document.getElementById('val-status');
    const errorList = document.getElementById('error-list');
    const errorItems = document.getElementById('error-items');

    const validate = (data, schema, path = 'root') => {
        const errors = [];

        // 1. Check type
        if (schema.type) {
            const actualType = Array.isArray(data) ? 'array' : (data === null ? 'null' : typeof data);
            if (actualType !== schema.type) {
                errors.push({ path, message: `Expected ${schema.type}, found ${actualType}` });
                return errors; // Stop further validation for this branch
            }
        }

        // 2. Object validation
        if (schema.properties && typeof data === 'object' && data !== null) {
            for (const key in schema.properties) {
                const subErrors = validate(data[key], schema.properties[key], `${path}.${key}`);
                errors.push(...subErrors);
            }
        }

        // 3. Required fields
        if (schema.required && typeof data === 'object' && data !== null) {
            schema.required.forEach(field => {
                if (!(field in data)) {
                    errors.push({ path: `${path}.${field}`, message: `Missing required property: ${field}` });
                }
            });
        }

        // 4. Array validation
        if (schema.items && Array.isArray(data)) {
            data.forEach((item, i) => {
                const subErrors = validate(item, schema.items, `${path}[${i}]`);
                errors.push(...subErrors);
            });
        }

        // 5. Constraints
        if (schema.enum && !schema.enum.includes(data)) {
            errors.push({ path, message: `Value must be one of: ${schema.enum.join(', ')}` });
        }
        if (typeof data === 'number') {
            if ('minimum' in schema && data < schema.minimum) errors.push({ path, message: `Value must be >= ${schema.minimum}` });
            if ('maximum' in schema && data > schema.maximum) errors.push({ path, message: `Value must be <= ${schema.maximum}` });
        }

        return errors;
    };

    const runValidation = () => {
        errorItems.innerHTML = '';
        errorList.style.display = 'none';
        
        let schema, data;
        try {
            schema = JSON.parse(schemaInput.value);
        } catch (e) {
            return showSimpleError('SCHEMA Error: ' + e.message);
        }
        try {
            data = JSON.parse(dataInput.value);
        } catch (e) {
            return showSimpleError('DATA Error: ' + e.message);
        }

        const errors = validate(data, schema);

        if (errors.length === 0) {
            valStatus.textContent = 'VALID';
            valStatus.className = 'status-badge status-valid';
        } else {
            valStatus.textContent = 'INVALID';
            valStatus.className = 'status-badge status-invalid';
            errorList.style.display = 'block';
            errors.forEach(err => {
                const div = document.createElement('div');
                div.className = 'error-item';
                div.innerHTML = `<span class="error-path">${err.path}:</span> ${err.message}`;
                errorItems.appendChild(div);
            });
        }
    };

    const showSimpleError = (msg) => {
        valStatus.textContent = 'ERROR';
        valStatus.className = 'status-badge status-invalid';
        errorList.style.display = 'block';
        errorItems.innerHTML = `<div class="error-item">${msg}</div>`;
    };

    // Listeners
    btnValidate.addEventListener('click', runValidation);
    schemaInput.addEventListener('input', runValidation);
    dataInput.addEventListener('input', runValidation);

    // Initial check
    runValidation();
});
