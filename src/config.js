// Edit this file to rebrand the whole site.
export const company = {
  name: 'Salem Estate',
  legalName: 'Salem Investment',
  tagline: 'Real estate developers',
  logoDark: '/images/logo.png',        // for light backgrounds
  logoLight: '/images/logo-light.png', // for dark backgrounds
  phone: '+233 54 759 5308',            // WhatsApp and calls
  phoneAlt: '+233 26 661 4953',
  phoneAlt: '+233 54 243 4768',
  office: '+233 302 816 218',
  whatsapp: '233547595308', // international format, no + or spaces
  email: 'info@salemestate.com',
  address: 'Salem House on the Spintex Road Accra Kotobabi Traffic Light.',
  gps: 'GZ-143-7694',
  poBox: 'GZ-143-7694',
  hours: 'Mon to Fri, 9 AM to 5 PM',
  founded: 1995,
};
// Contact form delivery. Get a free access key at web3forms.com (for the address in company.email), then put it in .env as VITE_WEB3FORMS_KEY.
// Without a key the form opens the visitor's own email app with the message ready to send.
export const emailKey = import.meta.env.VITE_WEB3FORMS_KEY || '94eb390c-a827-4c2c-ae81-0c4ce5b7312f';
export const tel = (n) => n.replace(/\s/g, '');
export const cities = ['Accra', 'Tema', 'Kumasi', 'Takoradi', 'Cape Coast', 'Tamale'];
export const propertyTypes = { house: 'House', apartment: 'Apartment', townhouse: 'Townhouse', land: 'Land', commercial: 'Commercial' };
export const USD_TO_GHS = 15; // only used to compare prices when filtering

// Add real team members here. Entries named 'Add name' are hidden on the site.
export const team = [
  { name: 'Add name', role: 'Managing Director', photo: '' },
];
