import React, { useState } from 'react';
import Home from './pages/Home';
import Settings from './pages/Settings';
import Help from './pages/Help';
import { Settings as SettingsIcon, HelpCircle } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="min-h-screen bg-gray-100">
      {currentPage === 'home' && (
        <>
          <Home />
          {/* Floating Action Buttons */}
          <div className="fixed bottom-8 right-8 flex flex-col gap-4">
            <button
              onClick={() => setCurrentPage('settings')}
              className="w-14 h-14 rounded-full bg-primary text-white shadow-lg hover:bg-blue-700 transition flex items-center justify-center"
              title="Settings"
            >
              <SettingsIcon size={24} />
            </button>
            <button
              onClick={() => setCurrentPage('help')}
              className="w-14 h-14 rounded-full bg-secondary text-white shadow-lg hover:bg-purple-700 transition flex items-center justify-center"
              title="Help"
            >
              <HelpCircle size={24} />
            </button>
          </div>
        </>
      )}

      {currentPage === 'settings' && (
        <div>
          <Settings />
          <button
            onClick={() => setCurrentPage('home')}
            className="fixed bottom-8 right-8 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            ← Back
          </button>
        </div>
      )}

      {currentPage === 'help' && (
        <div>
          <Help />
          <button
            onClick={() => setCurrentPage('home')}
            className="fixed bottom-8 right-8 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}
