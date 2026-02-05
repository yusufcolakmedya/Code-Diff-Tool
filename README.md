# 🔍 Code Diff Tool

A modern, fast, and feature-rich desktop code comparison tool built with Electron and Monaco Editor.

![License](https://img.shields.io/badge/license-ISC-green)
![Electron](https://img.shields.io/badge/electron-40.1.0-brightgreen)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)

## ✨ Features

- 🎨 **Modern UI**: Dark theme designed with glassmorphism aesthetics.
- ⚡ **High Performance**: Powered by Monaco Editor (the core of VS Code) for smooth diffing of large files.
- ↔️ **Split & Inline Views**: Toggle between side-by-side or inline diff views.
- 🧹 **Code Formatting**: Built-in Prettier-like formatting to clean up messy code before comparing.
- 🌍 **Localization**: Full support for **Turkish** and **English** languages.
- 🚫 **Ignore Whitespace**: Option to ignore whitespace changes for cleaner diffs.
- 📋 **Easy Copying**: One-click copy for original or modified code blocks.
- 🖥️ **Cross-platform**: Runs on Windows, macOS, and Linux.

## 📥 Installation

### Download
1. Go to [Releases](https://github.com/yusufcolakmedya/Code-Diff-Tool/releases)
2. Download for your platform:
   - **Windows:** `Code Diff Tool Setup.exe`
   - **macOS/Linux:** *Coming soon*

### Run (Portable)
- **Windows:** Download the portable `.exe`, place it anywhere, and run!

## 🛠️ Build from Source

```bash
# Clone the repository
git clone https://github.com/yusufcolakmedya/Code-Diff-Tool.git
cd Code-Diff-Tool

# Install dependencies
npm install

# Run in development mode
npm start

# Build for Windows (on Windows)
npm run build

# Build for specific platforms (requires respective OS)
npm run build:win    # Windows only
npm run build:mac    # macOS only
npm run build:linux  # Linux only
```

**Note:** You can only build for the platform you're currently on (e.g., you need macOS to build the .dmg file). For cross-platform builds, use GitHub Actions.

## 🎯 Usage

1. Paste your **Original** code on the left.
2. Paste your **Modified** code on the right.
3. The tool automatically highlights differences:
   - 🔴 **Red**: Deleted lines
   - 🟢 **Green**: Added lines
4. Use the toolbar to:
   - Switch views (Side-by-Side / Inline)
   - Format code
   - Ignore whitespace
   - Clear editors
   - Change language (TR/EN)

## 🧑‍💻 Tech Stack

- **[Electron](https://www.electronjs.org/)** - Desktop application framework
- **[Monaco Editor](https://microsoft.github.io/monaco-editor/)** - Assessing code editor
- **Highlight.js** - Syntax highlighting
- **HTML/CSS/JavaScript** - Frontend (Vanilla JS, no heavy frameworks)

## 📄 License

This project is licensed under the ISC License.

## ☕ Support

If you find this useful, consider buying me a coffee.

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-☕-FFDD57?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/yusufcolakmedya)

Your support helps me keep this and future projects free and open source! 🙏

## 🔗 Links

- **GitHub:** [github.com/yusufcolakmedya](https://github.com/yusufcolakmedya)
<!-- - **Website:** [yusufcolakmedya.com.tr](https://www.yusufcolakmedya.com.tr) -->

---

Made with ❤️ by [Yusuf Çolak](https://github.com/yusufcolakmedya)
