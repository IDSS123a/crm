// check-exports.cjs
const fs = require('fs');
const path = require('path');

// Directory to scan
const baseDir = path.resolve(__dirname, '../src');

// Helper function to recursively get all .js and .jsx files
const getAllFiles = (dir, fileList = []) => {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      fileList.push(filePath);
    }
  });
  return fileList;
};

// Parse export statements in a file
const getExports = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf-8');
  const exports = [];
  const defaultExportRegex = /export\s+default\s+(\w+)/g;
  const namedExportRegex = /export\s+(const|function|class)?\s*(\w+)/g;

  let match;
  while ((match = defaultExportRegex.exec(content))) {
    exports.push({ type: 'default', name: match[1] });
  }
  while ((match = namedExportRegex.exec(content))) {
    exports.push({ type: 'named', name: match[2] });
  }
  return exports;
};

// Main function
const main = () => {
  const files = getAllFiles(baseDir);
  console.log('Scanned files:', files);

  files.forEach((file) => {
    const exports = getExports(file);
    console.log(`File: ${file}`);
    console.log('Exports:', exports);
  });
};

main();
