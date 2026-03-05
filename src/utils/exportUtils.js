export const exportAsPNG = async (canvas) => {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob);
    }, 'image/png');
  });
};

export const exportAsSVG = (svgString) => {
  return new Blob([svgString], { type: 'image/svg+xml' });
};

export const downloadFile = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const generateFilename = (format = 'png') => {
  const timestamp = new Date().toISOString().slice(0, 10);
  return `qr-code-${timestamp}.${format}`;
};
