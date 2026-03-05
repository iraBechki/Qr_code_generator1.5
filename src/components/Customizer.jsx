import React from 'react';
import { useQRStore } from '../store/qrStore';
import { Sliders } from 'lucide-react';

export default function Customizer() {
  const { qrOptions, setQROptions } = useQRStore();

  const handleChange = (key, value) => {
    setQROptions({ [key]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-dark mb-6 flex items-center gap-2">
        <Sliders size={24} />
        Customization Options
      </h2>

      <div className="space-y-6">
        {/* Size */}
        <div>
          <label className="block text-lg font-semibold text-dark mb-2">
            QR Code Size: {qrOptions.size}px
          </label>
          <input
            type="range"
            min="100"
            max="500"
            value={qrOptions.size}
            onChange={(e) => handleChange('size', parseInt(e.target.value))}
            className="w-full cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-1">
            <span>100px</span>
            <span>500px</span>
          </div>
        </div>

        {/* Error Correction Level */}
        <div>
          <label className="block text-lg font-semibold text-dark mb-2">
            Error Correction Level
          </label>
          <div className="grid grid-cols-4 gap-2">
            {['L', 'M', 'Q', 'H'].map((level) => (
              <button
                key={level}
                onClick={() => handleChange('level', level)}
                className={`py-2 px-3 rounded-lg font-semibold transition ${
                  qrOptions.level === level
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-dark hover:bg-gray-300'
                }`}
                title={`Level ${level} - ${
                  level === 'L'
                    ? '7% recovery'
                    : level === 'M'
                    ? '15% recovery'
                    : level === 'Q'
                    ? '25% recovery'
                    : '30% recovery'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Margin */}
        <div>
          <label className="block text-lg font-semibold text-dark mb-2">
            Margin/Border: {qrOptions.margin}px
          </label>
          <input
            type="range"
            min="0"
            max="20"
            value={qrOptions.margin}
            onChange={(e) => handleChange('margin', parseInt(e.target.value))}
            className="w-full cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-1">
            <span>0px</span>
            <span>20px</span>
          </div>
        </div>

        {/* Dark Color */}
        <div>
          <label className="block text-lg font-semibold text-dark mb-2">
            Foreground Color
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={qrOptions.color}
              onChange={(e) => handleChange('color', e.target.value)}
              className="h-12 w-16 cursor-pointer rounded-lg border-2 border-gray-300"
            />
            <input
              type="text"
              value={qrOptions.color}
              onChange={(e) => handleChange('color', e.target.value)}
              className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg font-mono text-sm"
              placeholder="#000000"
            />
          </div>
        </div>

        {/* Light Color */}
        <div>
          <label className="block text-lg font-semibold text-dark mb-2">
            Background Color
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={qrOptions.bgColor}
              onChange={(e) => handleChange('bgColor', e.target.value)}
              className="h-12 w-16 cursor-pointer rounded-lg border-2 border-gray-300"
            />
            <input
              type="text"
              value={qrOptions.bgColor}
              onChange={(e) => handleChange('bgColor', e.target.value)}
              className="flex-1 px-3 py-2 border-2 border-gray-300 rounded-lg font-mono text-sm"
              placeholder="#ffffff"
            />
          </div>
        </div>

        {/* Export Format */}
        <div>
          <label className="block text-lg font-semibold text-dark mb-2">
            Export Format
          </label>
          <select
            value={qrOptions.format}
            onChange={(e) => handleChange('format', e.target.value)}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none"
          >
            <option value="png">PNG (Raster)</option>
            <option value="svg">SVG (Vector)</option>
            <option value="jpg">JPG (Raster)</option>
            <option value="pdf">PDF (Print)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
