// generate_tree.cjs
const fs = require('fs');
const path = require('path');

const targetDir = process.argv[2] || '.';
const outputFile = 'folder_tree.txt';

function walkDir(dir, fileList = [], relativePath = '') {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const relPath = path.join(relativePath, file);
    const stats = fs.statSync(fullPath);
    if (stats.isDirectory()) {
      walkDir(fullPath, fileList, relPath);
    } else if (['.js', '.jsx', '.cjs'].includes(path.extname(file))) {
      fileList.push(relPath);
    }
  });
  return fileList;
}

const result = walkDir(targetDir);
fs.writeFileSync(outputFile, result.join('\r\n'));
console.log(`✅ File tree generated in ${outputFile}`);
