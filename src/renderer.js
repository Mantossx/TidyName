const btnSelect = document.getElementById('btnSelect');
const btnRun = document.getElementById('btnRun');
const folderInput = document.getElementById('folderPath');
const findInput = document.getElementById('findText');
const replaceInput = document.getElementById('replaceText');
const statusText = document.getElementById('status');
const themeBtn = document.getElementById('themeBtn');

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateIcon(savedTheme);
}

themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcon(newTheme);
});

function updateIcon(theme) {
    themeBtn.innerText = theme === 'dark' ? '☀️' : '🌙';
}

btnSelect.addEventListener('click', async () => {
    const path = await window.electronAPI.selectFolder();
    if (path) {
        folderInput.value = path;
        statusText.innerText = ""; 
    }
});

btnRun.addEventListener('click', async () => {
    const folderPath = folderInput.value;
    const findText = findInput.value;
    const replaceText = replaceInput.value;

    statusText.style.color = 'var(--text-sub)';
    
    if (!folderPath || !findText) {
        statusText.style.color = 'var(--danger)';
        statusText.innerText = "Please select a folder and enter text to find.";
        return;
    }

    statusText.innerText = "Processing...";
    btnRun.disabled = true;

    const result = await window.electronAPI.renameFiles({
        folderPath,
        findText,
        replaceText
    });

    btnRun.disabled = false;

    if (result.includes("Error")) {
        statusText.style.color = 'var(--danger)';
        statusText.innerText = "An error occurred."; 
    } else {
        statusText.style.color = 'var(--success)';
        statusText.innerText = "Done! Files have been renamed.";
    }
});