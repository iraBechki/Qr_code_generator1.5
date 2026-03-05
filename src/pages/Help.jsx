import React from 'react';
import { HelpCircle, BookOpen, Mail } from 'lucide-react';

export default function Help() {
  const faqs = [
    {
      question: 'What data can I encode in a QR code?',
      answer:
        'You can encode URLs, plain text, emails, phone numbers, contact information (vCard), WiFi credentials, SMS messages, and more.',
    },
    {
      question: 'What do the error correction levels mean?',
      answer:
        'L (7%), M (15%), Q (25%), H (30%) - Higher levels allow QR codes to be read even if partially damaged or obscured.',
    },
    {
      question: 'What formats can I export as?',
      answer: 'PNG (standard), SVG (scalable), JPG (compressed), and PDF (for printing).',
    },
    {
      question: 'How large can the QR code be?',
      answer:
        'QR codes can be scaled up to 500x500 pixels in this application without quality loss, especially with SVG format.',
    },
    {
      question: 'Can I customize the colors?',
      answer:
        'Yes! You can customize both the foreground (dark) and background (light) colors using the color picker.',
    },
    {
      question: 'Is my data stored anywhere?',
      answer:
        'All your data is stored locally on your computer. No data is sent to any server.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
            <HelpCircle size={32} />
            Help & Documentation
          </h1>
          <p className="text-lg text-white/90">
            Find answers to common questions about QR Code Generator
          </p>
        </div>

        {/* FAQs */}
        <div className="space-y-4 mb-8">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer"
            >
              <summary className="p-6 font-semibold text-dark text-lg flex items-center gap-2">
                <BookOpen size={20} className="text-primary" />
                {faq.question}
              </summary>
              <div className="px-6 pb-6 text-gray-700 border-t border-gray-200">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        {/* Contact */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-dark mb-4 flex items-center gap-2">
            <Mail size={24} className="text-primary" />
            Still Need Help?
          </h2>
          <p className="text-gray-700 mb-4">
            If you couldn't find the answer you're looking for, feel free to reach out:
          </p>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-dark font-semibold">📧 Email: support@qrcodeapp.com</p>
            <p className="text-dark font-semibold">🐛 Report Issues: github.com/qrcode-app</p>
            <p className="text-dark font-semibold">💬 Discord: Join our community</p>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-dark mb-6">Pro Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h3 className="font-bold text-dark mb-2">✨ Use High Error Correction</h3>
              <p className="text-sm text-gray-700">
                Select level H for QR codes that might get damaged or printed on rough surfaces
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-bold text-dark mb-2">📐 SVG for Scaling</h3>
              <p className="text-sm text-gray-700">
                Export as SVG when you need to scale QR codes without quality loss
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h3 className="font-bold text-dark mb-2">🎨 Contrast Matters</h3>
              <p className="text-sm text-gray-700">
                Ensure good contrast between foreground and background colors for easy scanning
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h3 className="font-bold text-dark mb-2">📱 Test Your QR</h3>
              <p className="text-sm text-gray-700">
                Always test generated QR codes with multiple devices before deploying
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
