export const validateURL = (url) => {
  try {
    new URL(url);
    return { valid: true };
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  return phoneRegex.test(phone);
};

export const formatWiFiString = (ssid, password, security = 'WPA') => {
  return `WIFI:T:${security};S:${ssid};P:${password};;`;
};

export const formatVCard = (contact) => {
  const {
    firstName = '',
    lastName = '',
    email = '',
    phone = '',
    organization = '',
    url = '',
  } = contact;

  return `BEGIN:VCARD
VERSION:3.0
FN:${firstName} ${lastName}
N:${lastName};${firstName};;;
ORG:${organization}
TEL:${phone}
EMAIL:${email}
URL:${url}
END:VCARD`;
};

export const formatSMS = (phone, message) => {
  return `smsto:${phone}?body=${encodeURIComponent(message)}`;
};

export const formatEmail = (to, subject, body) => {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
