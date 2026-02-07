const fetch = require('node-fetch'); // npm install node-fetch

async function loadData(url) {
  const result = { data: [], isLoading: true, error: null };
  try {
    const res = await fetch(url);
    const data = await res.json();
    result.data = data;
  } catch (err) {
    result.error = err;
  } finally {
    result.isLoading = false;
  }
  return result;
}

module.exports = loadData;
