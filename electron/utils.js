const { app } = require('electron');

function isDev() {
  return !app.isPackaged;
}

module.exports = { isDev };
