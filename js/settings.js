const salesNumber = '+91 73579 88965';
const whatsappNumber = '+91 89554 40016';
const business = {
  phone: salesNumber.replaceAll(' ', ''),
  phoneLabel: salesNumber,
  whatsapp: whatsappNumber.replace(/\D/g, ''),
  whatsappLabel: whatsappNumber,
  email: 'aasthairrigationsolutions@gmail.com',
  address: 'Plot No. 59, Shiva Nagar-2, Road No. 14, Harmada, Sikar Road, Jaipur, Rajasthan 302013, India',
};

if (typeof module !== 'undefined') module.exports = business;
