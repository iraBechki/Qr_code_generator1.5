import React, { useState, useEffect } from 'react';
import { useQRStore } from '../store/qrStore';
import { generateQRCode, validateInput, estimateDataCapacity } from '../utils/qrGenerator';
import { Copy, RefreshCw, AlertCircle } from 'lucide-react';

export default function QRGenerator() {
  const { qrText, setQRText, qrOptions, setQROptions, addToHistory } = useQRStore();
  const [qrImage, setQRImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [capacity, setCapacity] = useState(null);

  useEffect(() => {
    if (qrText) {
      handleGenerateQR();
      setCapacity(estimateDataCapacity(qrText));
    }
  }, [qrText, qrOptions]);

  const handleGenerateQR = async () => {
    const validation = validateInput(qrText);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError('');
    setLoading(true);
    try {
      const dataUrl = await generateQRCode(qrText, qrOptions);
      setQRImage(dataUrl);
      addToHistory({
        id: Date.now(),
        text: qrText,
        options: qrOptions,
        image: dataUrl,
        timestamp: new Date(),
      });
    } catch (err) {
      setError('Failed to generate QR code');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = async () => {
    await navigator.clipboard.writeText(qrText);
  };

  const handleClear = () => {
    setQRText('');
    setQRImage('');
    setError('');
    setCapacity(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-3xl font-bold text-dark mb-6">QR Code Generator</h2>

      {/* Input Section */}
      <div className="mb-6">
        <label className="block text-lg font-semibold text-dark mb-2">
          Enter Text or URL
        </label>
        <div className="relative">
          <textarea
            value={qrText}
            onChange={(e) => setQRText(e.target.value)}
            placeholder="Enter text, URL, email, or contact info..."
            className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none resize-none"
            rows={4}
          />
          <button
            onClick={handleCopyText}
            className="absolute top-2 right-2 p-2 hover:bg-gray-100 rounded-lg transition"
            title="Copy text"
          >
            <Copy size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Capacity Indicator */}
        {capacity && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-700">Data Capacity</span>
              <span className={capacity.isCritical ? 'text-red-600 font-semibold' : 'text-gray-600'}>
                {capacity.percentage}%
              </span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  capacity.isCritical ? 'bg-red-500' : 'bg-primary'
                }`}
                style={{ width: `${capacity.percentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle size={18} className="text-red-600" />
            <span className="text-red-700">{error}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={handleGenerateQR}
            disabled={loading || !qrText}
            className="px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition flex items-center gap-2"
          >
            <RefreshCw size={18} />
            Generate
          </button>
          <button
            onClick={handleClear}
            className="px-6 py-2 bg-gray-300 text-dark rounded-lg font-semibold hover:bg-gray-400 transition"
          >
            Clear
          </button>
        </div>
      </div>

      {/* QR Preview */}
      {qrImage && (
        <div className="mt-8 pt-8 border-t-2 border-gray-200">
          <h3 className="text-xl font-semibold text-dark mb-4">QR Code Preview</h3>
          <div className="bg-gray-50 p-8 rounded-lg flex justify-center">
            <img
              src={qrImage}
              alt="Generated QR Code"
              className="border-4 border-white shadow-md"
              style={{
                width: qrOptions.size,
                height: qrOptions.size,
              }}
            />
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center text-primary font-semibold mt-4">
          Generating QR Code...
        </div>
      )}
    </div>
  );
}
