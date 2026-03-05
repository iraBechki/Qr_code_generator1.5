import React, { useState } from 'react';
import { useQRStore } from '../store/qrStore';
import QRGenerator from '../components/QRGenerator';
import Customizer from '../components/Customizer';
import ExportOptions from '../components/ExportOptions';
import History from '../components/History';
import { Menu, X } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('generator');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { settings } = useQRStore();

  const tabs = [
    { id: 'generator', label: 'Generator', icon: '⚙️' },
    { id: 'customizer', label: 'Customize', icon: '🎨' },
    { id: 'export', label: 'Export', icon: '📥' },
    { id: 'history', label: 'History', icon: '📋' },
  ];

  return (
    <div className={`min-h-screen ${settings.theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold">QR Code Generator</h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-white hover:bg-opacity-20 rounded-lg"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-md border-b-4 border-primary">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`flex ${sidebarOpen ? 'flex-col' : 'flex-row'} md:flex-row`}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`flex-1 md:flex-none px-6 py-4 font-semibold transition border-b-4 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-primary'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'generator' && <QRGenerator />}
            {activeTab === 'customizer' && <Customizer />}
            {activeTab === 'export' && <ExportOptions />}
            {activeTab === 'history' && <History />}
          </div>

          {/* Right Column - Quick Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-bold text-dark mb-4">Quick Tips</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <strong>Text Input:</strong> Supports URLs, emails, phone numbers
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <strong>Customization:</strong> Adjust size, colors, and error correction
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <strong>Export:</strong> Download as PNG, SVG, or PDF
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <strong>History:</strong> Your recent QR codes are saved automatically
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-6 mt-12">
        <p className="text-gray-400">
          QR Code Generator v1.0.0 © 2025 | Built with React & Electron
        </p>
      </footer>
    </div>
  );
}
