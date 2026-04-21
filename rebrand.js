const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const target = 'NestHub';
const replacement = 'NestHub';

function walk(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') {
                walk(fullPath);
            }
        } else if (file.endsWith('.html') || file.endsWith('.js') || file.endsWith('.css') || file.endsWith('.md')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes(target)) {
                console.log(`Rebranding: ${fullPath}`);
                const updated = content.split(target).join(replacement);
                fs.writeFileSync(fullPath, updated, 'utf8');
            }
        }
    });
}

console.log(`Starting NestHub Rebrand...`);
walk(rootDir);
console.log(`Rebrand Complete!`);
