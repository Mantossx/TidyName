# ⚡ TidyName

**TidyName** is a minimalist, ultra-fast desktop application designed to help you clean up messy filenames in bulk. Say goodbye to repetitive manual renaming and annoying suffixes like `_yt2mate`, `_copy`, or messy numbering.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows-lightgrey.svg)
![Built With](https://img.shields.io/badge/built%20with-Electron-purple.svg)

## 🚀 Key Features

* **Batch Renaming:** Rename hundreds of files in a single click.
* **Find & Replace:** Easily remove specific text patterns (e.g., removing `_yt2mate` from downloaded songs).
* **Minimalist UI:** A distraction-free interface focused on productivity.
* **Dark & Light Mode:** Seamless toggle between themes to suit your preference.
* **Safe Processing:** Status indicators let you know when the job is done.

## 🛠️ Tech Stack

* **Electron:** For cross-platform desktop integration.
* **Node.js:** For file system operations (`fs`).
* **HTML5 & CSS3:** For a modern, responsive user interface.
* **CSS Variables:** For dynamic theme switching.

## 📦 Installation (Windows)

1.  Go to the [Releases](https://github.com/Mantossx/TidyName/releases) page.
2.  Download the latest installer (`.exe` file).
3.  Run the installer.
4.  Launch **TidyName** from your desktop!

## 💻 How to Run Locally

If you want to modify the code or contribute, follow these steps:

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/Mantossx/TidyName.git](https://github.com/Mantossx/TidyName.git)
    cd TidyName
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # Note: Make sure to install the Electron Forge CLI if you haven't
    npm install --save-dev @electron-forge/cli
    ```

3.  **Start the app**
    ```bash
    npm start
    ```

4.  **Build the .exe file**
    ```bash
    npm run make
    ```
    The output installer will be located in the `out/make/squirrel.windows/x64/` directory.

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 👤 Author

**Mantossx**
* GitHub: [@Mantossx](https://github.com/Mantossx)

---
*Made with ❤️ and Electron.*
