import React from 'react';
import { useQRStore } from '../store/qrStore';
import { Trash2, Star, Copy } from 'lucide-react';

export default function History() {
  const { history, clearHistory, setQRText, addToFavorites } = useQRStore();

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <p className="text-gray-500 text-lg">No history yet. Generate your first QR code!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-dark">Generation History</h2>
        <button
          onClick={clearHistory}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition flex items-center gap-2"
        >
          <Trash2 size={18} />
          Clear
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <img
              src={item.image}
              alt="QR Code"
              className="w-12 h-12 border border-gray-300 rounded"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-dark truncate">{item.text}</p>
              <p className="text-sm text-gray-500">
                {new Date(item.timestamp).toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => setQRText(item.text)}
              className="p-2 hover:bg-white rounded transition"
              title="Regenerate"
            >
              <Copy size={18} className="text-primary" />
            </button>
            <button
              onClick={() => addToFavorites(item)}
              className="p-2 hover:bg-white rounded transition"
              title="Add to favorites"
            >
              <Star size={18} className="text-yellow-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
