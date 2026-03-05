import React from 'react';
import { useQRStore } from '../store/qrStore';
import { Sun, Moon, Globe } from 'lucide-react';

export default function Settings() {
  const { settings, updateSettings } = useQRStore();

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-dark mb-8">Settings</h1>

        <div className="space-y-8">
          {/* Theme Setting */}
          <div className="border-b pb-6">
            <label className="flex items-center gap-3 mb-4">
              {settings.theme === 'dark' ? (
                <Moon size={24} className="text-purple-600" />
              ) : (
                <Sun size={24} className="text-yellow-600" />
              )}
              <span className="text-xl font-semibold text-dark">Theme</span>
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => updateSettings({ theme: 'light' })}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  settings.theme === 'light'
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-dark hover:bg-gray-300'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  settings.theme === 'dark'
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-dark hover:bg-gray-300'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Language Setting */}
          <div className="border-b pb-6">
            <label className="flex items-center gap-3 mb-4">
              <Globe size={24} className="text-blue-600" />
              <span className="text-xl font-semibold text-dark">Language</span>
            </label>
            <select
              value={settings.language}
              onChange={(e) => updateSettings({ language: e.target.value })}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
              <option value="ar">العربية</option>
              <option value="zh">中文</option>
            </select>
          </div>

          {/* Auto-save Setting */}
          <div className="border-b pb-6">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.autoSave}
                onChange={(e) => updateSettings({ autoSave: e.target.checked })}
                className="w-5 h-5 cursor-pointer"
              />
              <span className="text-xl font-semibold text-dark">Auto-save QR Codes</span>
            </label>
          </div>

          {/* Default Format */}
          <div>
            <label className="block text-xl font-semibold text-dark mb-4">
              Default Export Format
            </label>
            <select
              value={settings.defaultFormat}
              onChange={(e) => updateSettings({ defaultFormat: e.target.value })}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
            >
              <option value="png">PNG</option>
              <option value="svg">SVG</option>
              <option value="jpg">JPG</option>
              <option value="pdf">PDF</option>
            </select>
          </div>
        </div>

        <button className="mt-8 px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 transition">
          Save Settings
        </button>
      </div>
    </div>
  );
}
