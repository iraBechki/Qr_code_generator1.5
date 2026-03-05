# Developer Guide - How to Extend & Customize

## 🛠️ Adding New Features

### 1. Add a New Component

**Location**: `src/components/YourComponent.jsx`

```javascript
import React from 'react';
import { useQRStore } from '../store/qrStore';
import { IconName } from 'lucide-react';

export default function YourComponent() {
  const { qrText } = useQRStore();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-dark mb-4 flex items-center gap-2">
        <IconName size={24} />
        Your Component Title
      </h2>
      {/* Your content here */}
    </div>
  );
}
```

**Then use it in `src/App.jsx`**:
```javascript
import YourComponent from './components/YourComponent';

// Inside the component
{currentPage === 'home' && (
  <>
    <YourComponent />
  </>
)}
```

---

### 2. Add State Management

**Edit**: `src/store/qrStore.js`

```javascript
export const useQRStore = create(
  persist(
    (set) => ({
      // Add your state
      yourFeature: false,
      setYourFeature: (value) => set({ yourFeature: value }),
      
      // Add in existing state
    }),
    {
      name: 'qr-store',
    }
  )
);
```

**Use in components**:
```javascript
const { yourFeature, setYourFeature } = useQRStore();
```

---

### 3. Add Utility Functions

**Location**: `src/utils/yourUtility.js`

```javascript
export const yourFunction = (param) => {
  // Your logic
  return result;
};

export const anotherFunction = async (data) => {
  try {
    // Your async logic
  } catch (error) {
    console.error('Error:', error);
  }
};
```

**Import in components**:
```javascript
import { yourFunction } from '../utils/yourUtility';
```

---

### 4. Add Electron IPC Handler

**Edit**: `electron/ipc-handlers.js`

```javascript
ipcMain.handle('your-action', async (event, data) => {
  try {
    // Your logic
    return { success: true, result: data };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
```

**Use in React**:
```javascript
// In preload.js first
contextBridge.exposeInMainWorld('electronAPI', {
  yourAction: (data) => ipcRenderer.invoke('your-action', data),
});

// In component
const result = await window.electronAPI.yourAction(data);
```

---

### 5. Add a New Page

**Location**: `src/pages/YourPage.jsx`

```javascript
import React from 'react';

export default function YourPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-dark mb-8">Your Page</h1>
        {/* Your content */}
      </div>
    </div>
  );
}
```

**Add navigation in `src/App.jsx`**:
```javascript
import YourPage from './pages/YourPage';

// In the component
{currentPage === 'yourpage' && (
  <YourPage />
)}

// Add button to navigate
<button onClick={() => setCurrentPage('yourpage')}>
  Your Page
</button>
```

---

## 🎨 Customization Examples

### Change Color Scheme

**Edit**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',      // Blue
      secondary: '#8b5cf6',    // Purple
      accent: '#ec4899',       // Pink
      dark: '#1f2937',
      light: '#f9fafb',
    },
  },
}
```

Then use in components:
```jsx
<button className="bg-primary hover:bg-blue-700">Click Me</button>
```

---

### Add Custom Styling

**Location**: `src/styles/global.css`

```css
/* Custom animations */
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.slide-up {
  animation: slideUp 0.5s ease-out;
}
```

Use in JSX:
```jsx
<div className="slide-up">Content</div>
```

---

### Change Fonts

**Edit**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['Fira Code', 'monospace'],
    },
  },
}
```

---

## 📝 Common Customizations

### Add a New Input Type

```javascript
// In src/utils/validation.js
export const formatYourInput = (input) => {
  // Validation logic
  return formattedData;
};

// In component
import { formatYourInput } from '../utils/validation';

const handleInput = (value) => {
  const formatted = formatYourInput(value);
  setQRText(formatted);
};
```

---

### Add Export Format

```javascript
// In src/utils/exportUtils.js
export const exportAsYourFormat = async (data) => {
  // Export logic
  const blob = new Blob([data], { type: 'application/your-format' });
  return blob;
};

// In ExportOptions.jsx
const handleExportAsYourFormat = async () => {
  const blob = await exportAsYourFormat(qrImage);
  downloadFile(blob, 'qr-code.yourformat');
};
```

---

### Add New Template

```javascript
// In src/utils/validation.js
export const formatYourTemplate = (data) => {
  return `TEMPLATE:${data}`;
};

// Add button in component
<button
  onClick={() => {
    const formatted = formatYourTemplate(data);
    setQRText(formatted);
  }}
>
  Your Template
</button>
```

---

## 🔌 Advanced: Adding Dependencies

### Install New Package
```powershell
npm install package-name
```

### Use in Project
```javascript
import { something } from 'package-name';

export const myFunction = () => {
  return something();
};
```

### Common Useful Packages
```bash
npm install lodash              # Utility functions
npm install moment              # Date manipulation
npm install uuid                # Generate unique IDs
npm install node-qrcode         # Advanced QR features
npm install sharp               # Image processing
```

---

## 🧪 Testing Your Changes

### During Development
1. Make changes to files
2. Vite auto-reloads (Ctrl+Shift+R if needed)
3. Check DevTools (F12)
4. Test functionality

### Before Building
1. Test all features
2. Check console for errors
3. Verify responsive design
4. Test with sample data

### Build for Release
```powershell
npm run electron-build
# Creates .exe files in release/ folder
```

---

## 📊 Component Template

Use this as a starting point:

```javascript
import React, { useState, useEffect } from 'react';
import { useQRStore } from '../store/qrStore';
import { IconName } from 'lucide-react';

export default function ComponentName() {
  // State
  const [localState, setLocalState] = useState('');
  
  // Store
  const { qrText, setQRText } = useQRStore();

  // Effects
  useEffect(() => {
    // Initialize or subscribe to changes
  }, [qrText]);

  // Handlers
  const handleAction = () => {
    // Your logic
  };

  // Render
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-dark mb-4 flex items-center gap-2">
        <IconName size={24} />
        Component Title
      </h2>

      {/* Content */}
      <div className="space-y-4">
        <input
          type="text"
          value={localState}
          onChange={(e) => setLocalState(e.target.value)}
          placeholder="Enter something..."
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"
        />

        <button
          onClick={handleAction}
          className="w-full px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Click Me
        </button>
      </div>
    </div>
  );
}
```

---

## 🔍 Debugging Tips

### Console Logging
```javascript
console.log('Debug:', variable);
console.warn('Warning:', message);
console.error('Error:', error);
```

### DevTools
- F12: Open DevTools
- Ctrl+Shift+I: Alternative shortcut
- Elements tab: Inspect HTML
- Console tab: View logs
- Network tab: Check API calls

### Check State
```javascript
// In component
const state = useQRStore();
console.log('Current Store:', state);
```

---

## 📚 Project Patterns

### Loading State
```javascript
const [loading, setLoading] = useState(false);

const handleAsync = async () => {
  setLoading(true);
  try {
    // Your async code
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
```

### Error Handling
```javascript
const [error, setError] = useState('');

try {
  // Your code
} catch (err) {
  setError(err.message);
}

// Display error
{error && (
  <div className="p-3 bg-red-50 text-red-700 rounded-lg">
    {error}
  </div>
)}
```

### Conditional Rendering
```javascript
{isReady && <Component />}
{error ? <ErrorComponent /> : <NormalComponent />}
{items.length > 0 ? <List /> : <Empty />}
```

---

## 🚀 Publishing Updates

1. **Update version** in `package.json`
2. **Make changes** to code
3. **Test thoroughly**
4. **Build** with `npm run electron-build`
5. **Share** .exe from `release/` folder

---

## 📖 Resources

- [React Docs](https://react.dev)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Electron Docs](https://www.electronjs.org/docs)
- [Vite Docs](https://vitejs.dev)

---

**Happy developing! 🎉**
