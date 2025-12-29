import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(filePath));
        } else {
            if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
                results.push(filePath);
            }
        }
    });
    return results;
}

const srcDir = path.join(__dirname, 'src');
const files = walk(srcDir);

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // Remove multi-line comments
    content = content.replace(/\/\*[\s\S]*?\*\//g, '');

    // Remove single-line comments
    content = content.split('\n').map(line => {
        // Find // that is not part of a URL (http:// or https://)
        // This is a common pattern for comments
        const commentIndex = line.indexOf('//');
        if (commentIndex !== -1) {
            // Check if it's part of a URL
            const isUrl = commentIndex > 0 && line[commentIndex - 1] === ':';
            if (!isUrl) {
                return line.substring(0, commentIndex).trimEnd();
            }
        }
        return line.trimEnd();
    }).join('\n');

    // Remove excess whitespace and normalize line endings
    content = content.replace(/\n\s*\n\s*\n/g, '\n\n').trim();

    fs.writeFileSync(file, content + '\n');
    console.log(`Cleaned: ${file}`);
});
