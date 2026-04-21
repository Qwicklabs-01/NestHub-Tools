/**
 * JS Sandbox Logic
 * Handles: Secure iframe-based execution and virtual console output
 */

document.addEventListener('DOMContentLoaded', () => {
    const jsEditor = document.getElementById('js-editor');
    const btnRun = document.getElementById('btn-run');
    const btnClear = document.getElementById('btn-clear');
    const consoleOutput = document.getElementById('console-output');
    const sandboxIframe = document.getElementById('sandbox-iframe');

    // 1. Log Handling (Listen for messages from the sandboxed iframe)
    window.addEventListener('message', (event) => {
        const { type, content } = event.data;
        if (!type) return;

        const logDiv = document.createElement('div');
        logDiv.className = `log-item ${type === 'error' ? 'log-error' : (type === 'warn' ? 'log-warn' : '')}`;
        
        // Handle objects/arrays in console.log
        const text = typeof content === 'object' ? JSON.stringify(content, null, 2) : content;
        logDiv.textContent = `> ${text}`;
        
        consoleOutput.appendChild(logDiv);
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    });

    // 2. Execution logic
    const runCode = () => {
        const code = jsEditor.value;
        
        // Define the script to be injected into the iframe
        const injectedHtml = `
            <!DOCTYPE html>
            <html>
                <body>
                    <script>
                        // Capture console methods
                        const capture = (type) => (...args) => {
                            window.parent.postMessage({
                                type,
                                content: args.map(a => String(a)).join(' ')
                            }, '*');
                        };

                        console.log = capture('log');
                        console.warn = capture('warn');
                        console.error = capture('error');

                        window.onerror = (msg, url, line) => {
                            console.error(\`Runtime Error: \${msg} (Line \${line})\`);
                        };

                        try {
                            ${code}
                        } catch (e) {
                            console.error(\`Exception: \${e.message}\`);
                        }
                    </script>
                </body>
            </html>
        `;

        // Reset and run
        sandboxIframe.srcdoc = injectedHtml;
    };

    // 3. Listeners
    btnRun.addEventListener('click', runCode);
    btnClear.addEventListener('click', () => {
        consoleOutput.innerHTML = '';
    });

    // Handle Ctrl+Enter to run
    jsEditor.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            runCode();
        }
    });

});
