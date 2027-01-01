// Calls and WhatsApp enquiries go to the same Jaipur sales number.
const salesNumber = '+91 73579 88965';
const business = {
  phone: salesNumber.replaceAll(' ', ''),
  phoneLabel: salesNumber,
  whatsapp: salesNumber.replace(/\D/g, ''),
  email: 'aasthairrigationsolutions@gmail.com',
  address: 'Plot No. 59, Shiva Nagar-2, Road No. 14, Harmada, Sikar Road, Jaipur, Rajasthan 302013, India',
};

if (typeof module !== 'undefined') module.exports = business;
