# Android Log Viewer

A modern, cross-platform desktop application built with Electron for viewing Android device logs in real-time. This tool provides an intuitive interface to monitor Android logcat output with filtering capabilities and enhanced error handling.

## Features

- 🔍 **Real-time Log Monitoring**: View Android device logs as they happen
- 🎯 **Text Filtering**: Filter logs by keywords or tags
- 🎨 **Syntax Highlighting**: Color-coded log levels (Error, Warning, Info)
- ⚡ **Start/Stop Control**: Easy control over logcat process
- 🛡️ **Robust Error Handling**: Automatic ADB detection and helpful error messages
- 🖥️ **Cross-platform**: Works on macOS, Windows, and Linux
- 📱 **Device Detection**: Automatic detection of connected Android devices

## Prerequisites

Before using Android Log Viewer, ensure you have:

1. **Android SDK Platform Tools** installed (includes ADB)
   - Download from [Android Developer Tools](https://developer.android.com/studio/releases/platform-tools)
   - Or install Android Studio which includes all necessary tools

2. **USB Debugging enabled** on your Android device:
   - Go to Settings → About Phone → Tap "Build Number" 7 times
   - Go to Settings → Developer Options → Enable "USB Debugging"

3. **Device connected** via USB cable

## Installation

### Option 1: Download Pre-built Application
Download the latest release from the [Releases](../../releases) page.

### Option 2: Build from Source

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd android-log-viewer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run in development mode**:
   ```bash
   npm start
   ```

4. **Build for your platform**:
   ```bash
   # For macOS
   npm run package-mac
   
   # For Windows (add to package.json scripts)
   npm run package-win
   
   # For Linux (add to package.json scripts)
   npm run package-linux
   ```

## Usage

1. **Connect your Android device** via USB
2. **Enable USB Debugging** on your device
3. **Launch Android Log Viewer**
4. **Click "Iniciar Logcat"** to start monitoring logs
5. **Use the filter box** to search for specific text or tags
6. **Click "Detener Logcat"** to stop monitoring
7. **Click "Limpiar"** to clear the log display

## Interface

- **Filter Input**: Type keywords to filter displayed logs
- **Start Logcat**: Begin monitoring device logs
- **Stop Logcat**: Stop the current logcat process
- **Clear**: Clear all displayed logs

## Log Level Colors

- 🔴 **Red**: Error messages (E)
- 🟡 **Yellow**: Warning messages (W)
- 🟢 **Green**: Info messages (I)
- ⚪ **White**: Other log levels

## Troubleshooting

### "adb not found" Error
If you see an error about ADB not being found:

1. **Install Android SDK Platform Tools**
2. **Add ADB to your system PATH**, or
3. **Install Android Studio** (recommended)

The application automatically searches for ADB in common locations:
- `~/Library/Android/sdk/platform-tools/adb` (macOS)
- `~/Android/Sdk/platform-tools/adb` (Linux)
- `/usr/local/bin/adb`
- `/opt/android-sdk/platform-tools/adb`

### "No devices connected" Warning
- Ensure your device is connected via USB
- Enable USB Debugging in Developer Options
- Accept the USB Debugging prompt on your device
- Try running `adb devices` in terminal to verify connection

### Permission Issues
On macOS, you may need to grant permission for the app to access USB devices.

## Development

### Project Structure
```
android-log-viewer/
├── main.js          # Main Electron process
├── renderer.js      # Renderer process (UI logic)
├── preload.js       # Preload script (IPC bridge)
├── index.html       # Application UI
├── package.json     # Project configuration
└── README.md        # This file
```

### Key Technologies
- **Electron**: Cross-platform desktop app framework
- **Node.js**: Backend runtime
- **HTML/CSS/JavaScript**: Frontend technologies
- **ADB (Android Debug Bridge)**: Android device communication

### Adding New Features
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Scripts

- `npm start`: Run the application in development mode
- `npm run package-mac`: Build macOS application
- `npm test`: Run tests (if available)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- Uses Android Debug Bridge (ADB) for device communication
- Inspired by the need for a simple, cross-platform Android log viewer

## Support

If you encounter any issues or have questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing [Issues](../../issues)
3. Create a new issue with detailed information about your problem

---

**Note**: This application requires Android SDK Platform Tools to be installed on your system. The app will guide you through any setup issues with helpful error messages.
