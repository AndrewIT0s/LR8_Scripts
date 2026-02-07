const sortStrings = require('./sortStrings');
const loadData = require('./loadData');
const fsModule = require('./fs_module');
const path = require('path');

(async () => {
  const { data } = await loadData('https://jsonplaceholder.typicode.com/users');
  const names = data.map(u => u.name);
  const emails = data.map(u => u.email);

  const sortedNames = sortStrings(names);

  const usersFolder = path.join(__dirname, 'users');
  fsModule.createFolderSync(usersFolder);

  const namesFile = path.join(usersFolder, 'names.txt');
  const emailsFile = path.join(usersFolder, 'emails.txt');

  fsModule.writeFileSync(namesFile, sortedNames.join('\n'));
  fsModule.writeFileSync(emailsFile, emails.join('\n'));

  console.log('Пользователи записаны в файлы!');
})();
