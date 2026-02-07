console.log('Текущая папка:', process.cwd());
require('dotenv').config({ path: './.env' });

console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер в списке:', process.env.LIST_NUMBER);
console.log('MODE:', process.env.MODE);

const osModule = require('./os');

console.log('Свободной памяти > 4GB:', osModule.isMemoryMoreThan4GB());
osModule.showOSInfoByMode(process.env.MODE);
