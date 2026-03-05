const { ipcMain, dialog, app } = require('electron');
const fs = require('fs');
const path = require('path');

function setupIpcHandlers() {
  ipcMain.handle('export-qr', async (event, data) => {
    try {
      const { content, format, filename } = data;
      const result = await dialog.showSaveDialog({
        defaultPath: filename || `qr-code-${Date.now()}`,
        filters: [
          { name: format.toUpperCase(), extensions: [format] },
          { name: 'All Files', extensions: ['*'] },
        ],
      });

      if (!result.canceled) {
        fs.writeFileSync(result.filePath, content);
        return { success: true, path: result.filePath };
      }
      return { success: false };
    } catch (error) {
      console.error('Export error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('save-file', async (event, data) => {
    try {
      const { content, filename } = data;
      const defaultPath = path.join(app.getPath('documents'), filename);
      const result = await dialog.showSaveDialog({
        defaultPath,
      });

      if (!result.canceled) {
        fs.writeFileSync(result.filePath, content);
        return { success: true, path: result.filePath };
      }
      return { success: false };
    } catch (error) {
      console.error('Save error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('open-file', async () => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openFile'],
        filters: [
          { name: 'Text Files', extensions: ['txt', 'csv'] },
          { name: 'All Files', extensions: ['*'] },
        ],
      });

      if (!result.canceled && result.filePaths.length > 0) {
        const content = fs.readFileSync(result.filePaths[0], 'utf-8');
        return { success: true, content, path: result.filePaths[0] };
      }
      return { success: false };
    } catch (error) {
      console.error('Open file error:', error);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('get-app-version', () => {
    return app.getVersion();
  });
}

module.exports = { setupIpcHandlers };
