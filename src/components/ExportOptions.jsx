import React from 'react';
import { useQRStore } from '../store/qrStore';
import { Download, Copy, Trash2 } from 'lucide-react';
import { downloadFile, generateFilename } from '../utils/exportUtils';

export default function ExportOptions() {
  const { qrImage, qrOptions } = useQRStore();

  const handleDownload = () => {
    if (!qrImage) return;

    const link = document.createElement('a');
    link.href = qrImage;
    link.download = generateFilename(qrOptions.format);
    link.click();
  };

  const handleCopyImage = async () => {
    if (!qrImage) return;

    try {
      const response = await fetch(qrImage);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      alert('QR Code copied to clipboard!');
    } catch (error) {
      console.error('Error copying image:', error);
    }
  };

  const handlePrint = () => {
    if (!qrImage) return;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(
      `<img src="${qrImage}" style="max-width: 100%; margin: auto; display: block;"/>`
    );
    printWindow.document.close();
    printWindow.print();
  };

  if (!qrImage) {
    return (
      <div className="bg-gray-50 rounded-lg shadow-lg p-8 text-center">
        <p className="text-gray-500 text-lg">
          Generate a QR code first to see export options
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-dark mb-6">Export Options</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          <Download size={20} />
          Download
        </button>

        <button
          onClick={handleCopyImage}
          className="flex items-center justify-center gap-2 bg-secondary text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          <Copy size={20} />
          Copy to Clipboard
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 bg-accent text-white py-3 px-4 rounded-lg font-semibold hover:bg-pink-700 transition"
        >
          <Trash2 size={20} />
          Print
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-dark mb-2">Export Settings</h3>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <strong>Format:</strong> {qrOptions.format.toUpperCase()}
          </div>
          <div>
            <strong>Size:</strong> {qrOptions.size}x{qrOptions.size}px
          </div>
          <div>
            <strong>Error Correction:</strong> {qrOptions.level}
          </div>
          <div>
            <strong>Margin:</strong> {qrOptions.margin}px
          </div>
        </div>
      </div>
    </div>
  );
}
