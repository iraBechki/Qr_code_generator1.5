# Quick Start Guide

## 1️⃣ Installation

```bash
npm install
```

This installs all required dependencies including:
- React & React DOM
- Electron
- Vite build tool
- Tailwind CSS
- QR Code library

## 2️⃣ Development

```bash
npm run start
```

Or separately:
```bash
npm run dev          # Start Vite dev server (http://localhost:5173)
npm run electron     # Start Electron app
```

## 3️⃣ Building for Production

```bash
npm run build        # Build React app
npm run electron-build  # Package as desktop app
```

Outputs will be in `dist/` and `release/` directories.

## 📋 Features Overview

### 🎯 Main Features
1. **QR Generation** - Convert text/URLs to QR codes
2. **Customization** - Adjust colors, size, error correction
3. **Export** - Save as PNG, SVG, JPG, or PDF
4. **History** - Track all generated QR codes
5. **Favorites** - Save frequently used QR codes
6. **Settings** - Customize app behavior

### 🔧 Quick Tips

- **Generator Tab**: Create new QR codes
- **Customizer Tab**: Adjust appearance
- **Export Tab**: Download or print
- **History Tab**: View previous QR codes
- **Settings Button**: App preferences
- **Help Button**: Documentation & FAQs

### 📊 QR Code Levels

- **L** = 7% recovery (smallest)
- **M** = 15% recovery (default)
- **Q** = 25% recovery
- **H** = 30% recovery (best for print)

### 💾 Local Storage

All your data is saved locally:
- QR generation history
- Favorite QR codes
- App settings
- Preferences

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Dependencies not installing | Delete `node_modules`, clear cache: `npm cache clean --force`, then `npm install` |
| Port 5173 already in use | Close other apps using the port or change it in `vite.config.js` |
| QR not generating | Check input validity, try shorter text |
| App won't start | Check Node version: `node --version` (need v16+) |
| Export failing | Check file permissions and disk space |

## 📁 File Structure Reference

```
src/
├── components/     → UI components
├── pages/          → Full page views
├── utils/          → Helper functions
├── store/          → State management
├── styles/         → CSS files
└── App.jsx         → Main component

electron/
├── main.js         → App entry
├── preload.js      → IPC security
└── ipc-handlers.js → File operations
```

## 🚀 Next Steps

1. **Customize the App**
   - Edit `tailwind.config.js` for colors
   - Modify components in `src/components/`
   - Add new pages in `src/pages/`

2. **Add Features**
   - Create new components
   - Add IPC handlers in `electron/ipc-handlers.js`
   - Update the store in `src/store/qrStore.js`

3. **Build & Distribute**
   - Run `npm run electron-build`
   - Share `.exe` from `release/` folder

## 📚 Documentation

- Full README: See `README.md`
- Help & FAQs: Available in-app via Help button
- API Docs: Check comments in utility files

## 💡 Pro Tips

✅ Use **SVG format** for scalability
✅ Use **H level** for printed QR codes
✅ Test QR codes with multiple scanners
✅ Keep contrast high between colors
✅ Check history for previously generated codes

---

**Happy QR Code generating! 🎉**
