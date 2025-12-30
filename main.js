const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        autoHideMenuBar: true 
    });

    win.loadFile(path.join(__dirname, 'src/index.html'));
}

app.whenReady().then(createWindow);

ipcMain.handle('dialog:openDirectory', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog({
        properties: ['openDirectory']
    });
    if (canceled) return;
    return filePaths[0]; 
});

ipcMain.handle('rename-files', async (event, { folderPath, findText, replaceText }) => {
    try {
        const files = fs.readdirSync(folderPath);
        let count = 0;

        files.forEach(file => {
            if (file.includes(findText)) {
                const newName = file.replaceAll(findText, replaceText);
                
                const oldPath = path.join(folderPath, file);
                const newPath = path.join(folderPath, newName);

                fs.renameSync(oldPath, newPath);
                count++;
            }
        });
        return `Sukses! ${count} file berhasil diubah.`;
    } catch (error) {
        return `Error: ${error.message}`;
    }
});