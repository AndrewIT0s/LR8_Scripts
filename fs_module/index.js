const fs = require('fs');
const path = require('path');

/** ----------------- СИНХРОННЫЕ ФУНКЦИИ ----------------- **/

function writeFileSync(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf-8');
}

function readFileSync(filePath) {
  return fs.readFileSync(filePath, 'utf-8');
}

function updateFileSync(filePath, content) {
  fs.writeFileSync(filePath, content, 'utf-8');
}

function deleteFileContentSync(filePath) {
  fs.writeFileSync(filePath, '', 'utf-8');
}

function createFolderSync(folderPath) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }
}

function deleteFolderSync(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.rmSync(folderPath, { recursive: true, force: true });
  }
}

function copyFileSync(src, dest) {
  fs.copyFileSync(src, dest);
}

// Удаление "шума" (цифр, большие буквы → маленькие)
function removeNoiseSync(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf-8');
  const cleaned = content.replace(/\d/g, '').toLowerCase();
  fs.writeFileSync(filePath, cleaned, 'utf-8');
}

// Вывод всех файлов проекта (кроме node_modules и точечных)
function listProjectFiles(dirPath = __dirname) {
  let files = [];
  const items = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const item of items) {
    if (item.name === 'node_modules' || item.name.startsWith('.')) continue;
    const fullPath = path.join(dirPath, item.name);
    if (item.isDirectory()) {
      files = files.concat(listProjectFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

/** ----------------- ЭКСПОРТ ----------------- **/

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  deleteFileContentSync,
  createFolderSync,
  deleteFolderSync,
  copyFileSync,
  removeNoiseSync,
  listProjectFiles,
};
