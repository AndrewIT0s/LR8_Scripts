const bcrypt = require('bcrypt');

const passwords = [
  '12345','password','qwerty','abc123','letmein',
  'monkey','dragon','111111','baseball','iloveyou',
  'trustno1','sunshine','master'
];

async function hashPasswords() {
  for (const pw of passwords) {
    const start = Date.now();
    const hash = await bcrypt.hash(pw, 10);
    const end = Date.now();
    console.log(`Пароль: ${pw} | Хеш: ${hash} | Время: ${end - start}ms`);
  }
}

hashPasswords();
