const translations = new Map([
  ['Explore the details', 'उत्पाद के हिस्से देखें'],
  ['View 3 photos of the Outdoor AC Stand', 'आउटडोर एसी स्टैंड की 3 तस्वीरें देखें'],
  ['View 4 photos of the Washing Machine Trolley', 'वॉशिंग मशीन ट्रॉली की 4 तस्वीरें देखें'],
  ['Send Enquiry about the Outdoor AC Stand', 'आउटडोर एसी स्टैंड के बारे में पूछें'],
  ['Send Enquiry about the Washing Machine Trolley', 'वॉशिंग मशीन ट्रॉली के बारे में पूछें'],
  ['Send Enquiry about the Latch Clamp AC Stand', 'लैच क्लैंप स्टैंड के बारे में पूछें'],
  ['Send Enquiry about the Floor AC Stand', 'फ़्लोर एसी स्टैंड के बारे में पूछें'],
  ['Skip to content', 'मुख्य भाग पर जाएँ'],
  ['Main', 'मुख्य मेन्यू'],
  ['Menu', 'मेन्यू'],
  ['Home', 'होम'],
  ['Products', 'उत्पाद'],
  ['Stand Finder', 'स्टैंड चुनें'],
  ['About Us', 'हमारे बारे में'],
  ['Contact', 'संपर्क'],
  ['Send Enquiry', 'पूछताछ करें'],
  ['Contact us', 'संपर्क करें'],
  ['Appliance Stand Manufacturer', 'एसी स्टैंड और ट्रॉली निर्माता'],
  ['AC stands and washing machine trolleys', 'एसी स्टैंड और वॉशिंग मशीन ट्रॉली'],
  ['View Products', 'उत्पाद देखें'],
  ['Find my stand', 'स्टैंड चुनें'],
  ['Our Products', 'हमारे उत्पाद'],
  ['Outdoor AC Stand', 'आउटडोर एसी स्टैंड'],
  ['Outdoor AC stand', 'आउटडोर एसी स्टैंड'],
  ['Washing Machine Trolley', 'वॉशिंग मशीन ट्रॉली'],
  ['Washing machine trolley', 'वॉशिंग मशीन ट्रॉली'],
  ['Latch Clamp AC Stand', 'लैच क्लैंप एसी स्टैंड'],
  ['Floor AC Stand', 'फ़्लोर एसी स्टैंड'],
  [
    'A pair of L-shaped iron brackets for wall mounting.',
    'दीवार पर लगाने के लिए लोहे के दो एल आकार के ब्रैकेट।',
  ],
  [
    'Four castors for moving and adjustable feet for levelling.',
    'खिसकाने के लिए चार पहिए और संतुलन के लिए एडजस्ट होने वाले पैर।',
  ],
  ['Wall brackets with latch clamps for the outdoor unit.', 'आउटडोर यूनिट के लिए लैच क्लैंप वाले वॉल ब्रैकेट।'],
  ['Raise the outdoor unit on a freestanding frame.', 'आउटडोर यूनिट को फ़र्श से ऊपर रखने के लिए फ़्रेम।'],
  ['View 3 photos', '3 तस्वीरें देखें'],
  ['View 4 photos', '4 तस्वीरें देखें'],
  ['Illustration', 'सांकेतिक चित्र'],
  ['Close photos', 'तस्वीरें बंद करें'],
  ['Previous photo', 'पिछली तस्वीर'],
  ['Next photo', 'अगली तस्वीर'],
  ['Stand finder', 'सही स्टैंड की तलाश'],
  ['Find your stand', 'अपना स्टैंड चुनें'],
  ['Appliance', 'उपकरण'],
  ['Outdoor AC', 'आउटडोर एसी'],
  ['Washing machine', 'वॉशिंग मशीन'],
  ['Installation', 'कहाँ लगाना है?'],
  ['Wall mounted', 'दीवार पर'],
  ['Wall mounted with latch clamps', 'दीवार पर लैच क्लैंप के साथ'],
  ['Floor mounted', 'फ़र्श पर'],
  ['Base width (cm)', 'आधार की चौड़ाई (सेमी)'],
  ['Base depth (cm)', 'आधार की गहराई (सेमी)'],
  ['Width', 'चौड़ाई'],
  ['Depth', 'गहराई'],
  ['Optional', 'वैकल्पिक'],
  ['Appliance base', 'उपकरण का आधार'],
  [
    'We’ll confirm the fit with your model and measurements.',
    'आपके मॉडल और माप के आधार पर हम सही साइज़ की पुष्टि करेंगे।',
  ],
  ['Check fit & price', 'साइज़ और कीमत पूछें'],
  ['Show AC assembly', 'एसी स्टैंड देखें'],
  ['Replay', 'दोबारा देखें'],
  ['Replay assembly', 'एसी स्टैंड फिर से देखें'],
  ['Measurement guide', 'माप कैसे लें'],
  ['Product details', 'उत्पाद का विवरण'],
  ['Take a closer look', 'करीब से देखें'],
  ['Show top', 'ऊपर से देखें'],
  ['Show underside', 'नीचे से देखें'],
  ['Trolley underside', 'ट्रॉली का निचला हिस्सा'],
  ['Trolley top', 'ट्रॉली का ऊपरी हिस्सा'],
  ['Castor wheel', 'पहिया'],
  ['Adjustment knob', 'एडजस्टमेंट नॉब'],
  ['Levelling foot', 'संतुलन का पेंच'],
  ['Textured corner pad', 'खाँचेदार पैड'],
  ['Corner support', 'कोने का सहारा'],
  ['Mounting holes', 'माउंटिंग के छेद'],
  ['Bolted joint', 'बोल्ट से जुड़ा हिस्सा'],
  ['Tapered arm', 'सपोर्ट आर्म'],
  ['Four wheels let you roll the trolley into place.', 'चार पहियों की मदद से ट्रॉली आसानी से खिसकती है।'],
  [
    'Each rail has a knob for setting the size of the frame.',
    'हर रेल पर लगी नॉब से फ़्रेम का आकार बदल सकते हैं।',
  ],
  ['A threaded foot at each corner lets you adjust the height.', 'हर कोने पर लगे पेंच से ऊँचाई बदल सकते हैं।'],
  ['The washing machine rests on four grooved pads.', 'वॉशिंग मशीन चार खाँचेदार पैड पर टिकती है।'],
  ['See how the pad, frame and castor meet at each corner.', 'हर कोने पर पैड, फ़्रेम और पहिया एक साथ जुड़े हैं।'],
  ['A row of holes runs along each angle rail.', 'हर एंगल रेल पर एक कतार में छेद हैं।'],
  ['Three bolts connect each tapered support to its rail.', 'तीन बोल्ट हर सपोर्ट को रेल से जोड़ते हैं।'],
  ['The metal arm narrows towards its outer end.', 'धातु की आर्म बाहरी सिरे की ओर पतली हो जाती है।'],
  ['Previous detail', 'पिछला हिस्सा'],
  ['Next detail', 'अगला हिस्सा'],
  ['Ask about this product', 'इस उत्पाद के बारे में पूछें'],
  ['About Krishna', 'कृष्णा के बारे में'],
  [
    'At Aastha Irrigation Solution, we make Krishna stands for wall-mounted and floor-mounted outdoor AC units. We also make wheeled trolleys for washing machines.',
    'आस्था इरिगेशन सॉल्यूशन में हम कृष्णा ब्रांड के आउटडोर एसी स्टैंड बनाते हैं। ये दीवार और फ़र्श के लिए उपलब्ध हैं। हम वॉशिंग मशीन के लिए पहियों वाली ट्रॉली भी बनाते हैं।',
  ],
  [
    'Buying for a shop or an installation project? Share your product list, quantities and delivery city for a bulk quote.',
    'दुकान या प्रोजेक्ट के लिए खरीद रहे हैं? थोक भाव जानने के लिए उत्पादों की सूची, मात्रा और शहर बताएं।',
  ],
  ['Get a bulk quote', 'थोक भाव पूछें'],
  ['Dealer enquiries', 'डीलर पूछताछ'],
  ['Krishna Stands & Trolleys', 'कृष्णा स्टैंड और ट्रॉली'],
  ['Contact Us', 'संपर्क करें'],
  [
    'Ask about prices and availability, or share your AC or washing machine model so we can help you check the fit.',
    'कीमत और उपलब्धता पूछें या सही साइज़ जानने के लिए अपने एसी या वॉशिंग मशीन का मॉडल बताएं।',
  ],
  ['Send an enquiry', 'पूछताछ करें'],
  ['Enquiry type', 'पूछताछ का प्रकार'],
  ['Product enquiry', 'उत्पाद की जानकारी'],
  ['Bulk quote', 'थोक भाव'],
  ['Dealer enquiry', 'डीलर पूछताछ'],
  ['Name', 'नाम'],
  ['Your name', 'आपका नाम'],
  ['Phone', 'फ़ोन'],
  ['Your phone number', 'आपका फ़ोन नंबर'],
  ['Delivery city', 'डिलीवरी का शहर'],
  ['Quantity', 'मात्रा'],
  ['Message', 'संदेश'],
  ['How can we help?', 'हम आपकी क्या मदद कर सकते हैं?'],
  ['Continue to WhatsApp', 'WhatsApp पर जाएँ'],
  [
    'WhatsApp will open so you can choose a contact and send your enquiry.',
    'WhatsApp खुलने पर संपर्क चुनें और अपना संदेश भेजें।',
  ],
  ['Review and send your message in WhatsApp.', 'WhatsApp में अपना संदेश जाँचकर भेजें।'],
  ['Please share your dealer terms and product range.', 'कृपया डीलर की शर्तें और उत्पादों की जानकारी भेजें।'],
  ['Please send me a bulk quote.', 'कृपया मुझे थोक भाव बताएं।'],
  ['Please confirm the fit.', 'कृपया साइज़ की पुष्टि करें।'],
  ['Please enter your name.', 'अपना नाम डालें।'],
  ['Enter a phone number with 7 to 15 digits.', '7 से 15 अंक वाला फ़ोन नंबर डालें।'],
  ['Please enter a message.', 'अपना संदेश लिखें।'],
  ['Sending your enquiry…', 'संदेश भेज रहे हैं…'],
  ['Thank you. Your enquiry has been sent.', 'धन्यवाद। आपका संदेश भेज दिया गया है।'],
  [
    'We couldn’t confirm delivery. Please try again or use WhatsApp.',
    'संदेश की पुष्टि नहीं हो सकी। फिर कोशिश करें या WhatsApp का इस्तेमाल करें।',
  ],
  ['Spin the fan', 'पंखा घुमाएँ'],
  ['Pause mascot animation', 'एनीमेशन रोकें'],
  ['Resume mascot animation', 'एनीमेशन चलाएँ'],
  ['Share enquiry on WhatsApp', 'WhatsApp पर पूछताछ साझा करें'],
  ['Enquire on WhatsApp', 'WhatsApp पर पूछताछ करें'],
]);
let hindi = false;
try {
  hindi = localStorage.getItem('krishna-language') === 'hi';
} catch {}
function tr(text) {
  return hindi ? translations.get(text) || text : text;
}

{
  const langButton = document.querySelector('.language');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const labels = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    const key = original.trim();
    if (translations.has(key))
      labels.push(() => {
        node.nodeValue = original.replace(key, tr(key));
      });
  }
  for (const prop of ['placeholder', 'aria-label', 'alt']) {
    document.querySelectorAll('[' + prop + ']').forEach((el) => {
      const base = el.getAttribute(prop);
      if (translations.has(base)) labels.push(() => el.setAttribute(prop, tr(base)));
    });
  }
  function applyLanguage() {
    document.documentElement.lang = hindi ? 'hi' : 'en';
    labels.forEach((setLabel) => setLabel());
    langButton.lang = hindi ? 'en' : 'hi';
    langButton.textContent = hindi ? 'English' : 'हिन्दी';
    document.dispatchEvent(new Event('languagechange'));
  }
  langButton.hidden = false;
  langButton.addEventListener('click', () => {
    hindi = !hindi;
    try {
      localStorage.setItem('krishna-language', hindi ? 'hi' : 'en');
    } catch {}
    applyLanguage();
  });
  applyLanguage();
}
