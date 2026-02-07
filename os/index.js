const os = require('os');

/**
 * Основная информация об ОС
 */
function getOSInfo() {
  return {
    platform: os.platform(),
    freeMemoryGB: (os.freemem() / 1024 / 1024 / 1024).toFixed(2),
    homeDir: os.homedir(),
    username: os.userInfo().username,
    networkInterfaces: os.networkInterfaces(),
  };
}

/**
 * Проверка свободной памяти > 4GB
 */
function isMemoryMoreThan4GB() {
  const freeGB = os.freemem() / 1024 / 1024 / 1024;
  return freeGB > 4;
}

/**
 * Доступ по MODE из .env
 */
function showOSInfoByMode(mode) {
  if (mode === 'admin') {
    console.log('✅ Доступ разрешён');
    console.log(getOSInfo());
  } else {
    console.log('❌ Доступ запрещён. Нужен MODE=admin');
  }
}

module.exports = {
  getOSInfo,
  isMemoryMoreThan4GB,
  showOSInfoByMode,
};
