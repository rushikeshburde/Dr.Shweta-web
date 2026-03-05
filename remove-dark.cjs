const fs = require('fs');
const path = require('path');

const directory = './';

function findFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        if (file === 'node_modules' || file === '.git' || file === '.zencoder' || file === 'dist' || file.startsWith('.')) continue;
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            findFiles(filePath, fileList);
        } else {
            if (filePath.endsWith('.tsx') || filePath.endsWith('.ts') || filePath.endsWith('.html') || filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
                if (file !== 'remove-dark.cjs') {
                    fileList.push(filePath);
                }
            }
        }
    }
    return fileList;
}

const allFiles = findFiles(directory);
const darkRegex = /dark:[^\s"'\`\}]+/g;

for (const file of allFiles) {
    let content = fs.readFileSync(file, 'utf8');
    if (darkRegex.test(content)) {
        content = content.replace(darkRegex, '');
        // clean up double spaces sometimes left behind
        content = content.replace(/  +(?=(?:[^"']*["'][^"']*["'])*[^"']*$)/g, ' '); // Clean only outside quotes if possible, wait actually replace(/ +/g) inside class names
        content = content.replace(/ \+/g, ' +');
        content = content.replace(/  +/g, ' ');
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
    }
}

console.log('Finished removing dark mode classes');
