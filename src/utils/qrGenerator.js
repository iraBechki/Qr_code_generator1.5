import QRCode from 'qrcode';

export const generateQRCode = async (text, options = {}) => {
  const defaultOptions = {
    errorCorrectionLevel: 'M',
    type: 'image/png',
    quality: 0.92,
    margin: 4,
    width: 300,
    color: {
      dark: '#000000',
      light: '#ffffff',
    },
  };

  try {
    const mergedOptions = {
      ...defaultOptions,
      errorCorrectionLevel: options.level || 'M',
      width: options.size || 300,
      margin: options.margin || 4,
      color: {
        dark: options.color || '#000000',
        light: options.bgColor || '#ffffff',
      },
    };

    const canvas = await QRCode.toCanvas(text, mergedOptions);
    return canvas.toDataURL('image/png');
  } catch (error) {
    console.error('QR Code generation error:', error);
    throw error;
  }
};

export const generateQRCodeSVG = async (text, options = {}) => {
  const defaultOptions = {
    errorCorrectionLevel: 'M',
    width: options.size || 300,
    margin: options.margin || 4,
    color: {
      dark: options.color || '#000000',
      light: options.bgColor || '#ffffff',
    },
  };

  try {
    const svg = await QRCode.toString(text, defaultOptions);
    return svg;
  } catch (error) {
    console.error('SVG generation error:', error);
    throw error;
  }
};

export const validateInput = (text) => {
  if (!text || text.trim().length === 0) {
    return { valid: false, error: 'Input cannot be empty' };
  }
  if (text.length > 2953) {
    return { valid: false, error: 'Input text is too long (max 2953 characters)' };
  }
  return { valid: true };
};

export const estimateDataCapacity = (text) => {
  const maxCapacity = 2953;
  const used = text.length;
  const remaining = maxCapacity - used;
  const percentage = (used / maxCapacity) * 100;

  return {
    used,
    remaining,
    percentage: Math.round(percentage),
    isCritical: percentage > 80,
  };
};
