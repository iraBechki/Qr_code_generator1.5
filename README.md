# QR Code Generator - Desktop Application

A feature-rich, cross-platform desktop application for generating, customizing, and exporting QR codes. Built with Electron, React, and Tailwind CSS.

## 🚀 Features

### Core Features
- ✅ Generate QR codes from text, URLs, emails, phone numbers, and contact info
- ✅ Batch QR code generation from CSV files
- ✅ Real-time QR code preview
- ✅ Full customization options (colors, size, margins, error correction)
- ✅ Multiple export formats (PNG, SVG, JPG, PDF)
- ✅ Print QR codes directly
- ✅ Copy to clipboard functionality
- ✅ History and favorites management
- ✅ Data capacity indicator
- ✅ Input validation for URLs, emails, and phone numbers

### Advanced Features
- 🎨 Customizable foreground and background colors
- 📊 Error correction levels (L, M, Q, H)
- 📐 Adjustable QR code size and margins
- 💾 Auto-save to local storage
- 🌙 Dark/Light theme support
- 🌍 Multi-language support (English, Spanish, French, German, Arabic, Chinese)
- ⚡ Fast generation with caching
- 🔒 All data stored locally - no cloud uploads

### Utility Features
- 📝 Template support for WiFi, vCard, SMS, Email formats
- 📋 Generation history (up to 50 items)
- ⭐ Favorite QR codes
- 📱 Responsive design for different screen sizes
- 🎯 Keyboard shortcuts for quick access

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone or download the project:
```bash
cd "Qr code scanner"
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run start
```

This will:
- Start the Vite dev server (http://localhost:5173)
- Launch Electron with hot reload
- Open DevTools for debugging

## 🏗️ Project Structure

```
qr-code-scanner/
├── electron/                 # Electron main process
│   ├── main.js              # App entry point
│   ├── preload.js           # IPC security bridge
│   ├── ipc-handlers.js      # IPC event handlers
│   └── utils.js             # Electron utilities
├── src/
│   ├── components/          # React components
│   │   ├── QRGenerator.jsx  # Main QR generator
│   │   ├── Customizer.jsx   # Customization panel
│   │   ├── ExportOptions.jsx# Export utilities
│   │   └── History.jsx      # History manager
│   ├── pages/               # Full pages
│   │   ├── Home.jsx         # Main page
│   │   ├── Settings.jsx     # Settings page
│   │   └── Help.jsx         # Help & documentation
│   ├── store/               # State management
│   │   └── qrStore.js       # Zustand store
│   ├── utils/               # Utility functions
│   │   ├── qrGenerator.js   # QR generation logic
│   │   ├── validation.js    # Input validation
│   │   └── exportUtils.js   # Export utilities
│   ├── styles/              # CSS files
│   │   └── global.css       # Global styles
│   ├── App.jsx              # Main app component
│   └── main.jsx             # React entry point
├── public/                  # Static assets
│   └── index.html           # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind config
└── postcss.config.js        # PostCSS config
```

## 🛠️ Development Commands

```bash
# Start development with hot reload
npm run start

# Build for production
npm run build

# Preview production build
npm run preview

# Build desktop app (Windows/Mac/Linux)
npm run electron-build

# Start Electron app
npm run electron
```

## 📋 Build & Distribution

### Build for Windows
```bash
npm run electron-build
```

This creates:
- `release/QR Code Generator Setup 1.0.0.exe` - Installer
- `release/QR Code Generator 1.0.0.exe` - Portable executable

### Build for macOS/Linux
```bash
npm run electron-build
```

## 🎨 Customization Features Detailed

### Size Options
- Range: 100px to 500px
- Real-time preview updates

### Error Correction Levels
- **L (7%)** - Low error correction
- **M (15%)** - Medium (default)
- **Q (25%)** - Quartile
- **H (30%)** - High (recommended for printed QR)

### Color Customization
- Color picker for dark and light colors
- Hex color code input
- Real-time preview

### Export Formats
- **PNG** - Standard raster format, universal support
- **SVG** - Scalable vector, infinite zoom
- **JPG** - Compressed raster, smaller file size
- **PDF** - Print-optimized format

## 📱 Supported Input Formats

### Text Formats
- Plain text
- URLs (with validation)
- Email addresses
- Phone numbers
- SMS messages
- WiFi credentials
- vCard (contact info)
- Custom text

## 🔧 Advanced Usage

### Via IPC (Electron)
```javascript
// Export QR code
const result = await window.electronAPI.exportQR({
  content: qrImageData,
  format: 'png',
  filename: 'my-qr-code'
});

// Save configuration file
const result = await window.electronAPI.saveFile({
  content: jsonData,
  filename: 'config.json'
});
```

### Programmatic QR Generation
```javascript
import { generateQRCode, validateInput } from '@/utils/qrGenerator';

const validation = validateInput('https://example.com');
if (validation.valid) {
  const qrDataUrl = await generateQRCode('https://example.com', {
    size: 300,
    level: 'H',
    margin: 4,
    color: '#000000',
    bgColor: '#ffffff'
  });
}
```

## 🎯 Keyboard Shortcuts

- `Ctrl/Cmd + Q` - Quit application
- `Ctrl/Cmd + +` - Zoom in
- `Ctrl/Cmd + -` - Zoom out
- `F12` - Developer tools (dev mode)

## 📦 Dependencies

### Core Libraries
- **React 18** - UI framework
- **Electron 27** - Desktop framework
- **Zustand 4** - State management
- **qrcode** - QR generation
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### Build Tools
- **Vite** - Fast bundler
- **Electron Builder** - App packaging
- **PostCSS** - CSS processing

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🐛 Troubleshooting

### QR Code not generating
- Check if input is valid
- Clear browser cache
- Restart the application

### Export not working
- Ensure you have write permissions to the selected directory
- Check available disk space
- Try a different export format

### Slow performance
- Reduce QR code size
- Close unnecessary applications
- Check system resources

## 📚 Resources

- [QRCode.js Documentation](https://davidshimjs.github.io/qrcodejs/)
- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

## 🚀 Roadmap

- [ ] Batch QR code generation from files
- [ ] QR code scanning (read QR codes)
- [ ] Dynamic QR codes with analytics
- [ ] Cloud backup and sync
- [ ] Plugin system for extensions
- [ ] API server for batch operations
- [ ] Web-based version
- [ ] Mobile apps (iOS/Android)

## 📞 Support

For issues, feature requests, or questions:
- Open an issue on GitHub
- Check the Help & Documentation in the app
- Email: support@qrcodeapp.com

---

**Made with ❤️ by QR Code Generator Team**
