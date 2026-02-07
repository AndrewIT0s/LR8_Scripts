console.log('test_fs.js запущен');

const fsModule = require('./fs_module');
const path = require('path');

const folder = path.join(__dirname, 'test_folder');
const file = path.join(folder, 'test.txt');

fsModule.createFolderSync(folder);
fsModule.writeFileSync(file, 'Hello Node.js');
console.log(fsModule.readFileSync(file));

fsModule.updateFileSync(file, 'Updated content');
console.log(fsModule.readFileSync(file));

fsModule.deleteFileContentSync(file);
console.log(fsModule.readFileSync(file));

fsModule.copyFileSync(file, path.join(folder, 'copy.txt'));

fsModule.removeNoiseSync(file);

console.log('Все функции fs_module проверены!');

fsModule.deleteFolderSync(folder);
console.log('Done');
