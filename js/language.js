const translations = new Map([
  [business.address, 'प्लॉट नं. 59, शिवा नगर-2, रोड नं. 14, हरमाड़ा, सीकर रोड, जयपुर, राजस्थान 302013, भारत'],
  ['Open in Google Maps', 'गूगल मैप्स में देखें'],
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
  ['View Products', 'उत्पाद देखें'],
  ['Find my stand', 'स्टैंड चुनें'],
  ['Our Products', 'हमारे उत्पाद'],
  ['Outdoor AC Stand', 'आउटडोर एसी स्टैंड'],
  ['Outdoor AC stand', 'आउटडोर एसी स्टैंड'],
  ['Washing Machine Trolley', 'वॉशिंग मशीन ट्रॉली'],
  ['Washing machine trolley', 'वॉशिंग मशीन ट्रॉली'],
  ['Latch Clamp AC Stand', 'लैच क्लैंप एसी स्टैंड'],
  ['Floor AC Stand', 'फ़्लोर एसी स्टैंड'],
  ['Stand size', 'स्टैंड का साइज़'],
  ['Size', 'साइज़'],
  ['Trolley colour', 'ट्रॉली का रंग'],
  ['Black', 'काला'],
  ['White', 'सफ़ेद'],
  ['Grey', 'ग्रे'],
  ['Why choose Krishna', 'कृष्णा क्यों चुनें'],
  ['Free delivery', 'मुफ़्त डिलीवरी'],
  ['Best quality', 'बेहतरीन गुणवत्ता'],
  ['Premium powder coating', 'प्रीमियम पाउडर कोटिंग'],
  ['24/7 support', 'चौबीसों घंटे सहायता'],
  ['Custom boxes for bulk orders', 'थोक ऑर्डर पर कस्टम बॉक्स'],
  ['3 years in business', '3 साल का अनुभव'],
  [
    'Need custom products or boxes for a bulk order? Include your requirements in the message.',
    'थोक ऑर्डर के लिए अपनी पसंद के उत्पाद या बॉक्स चाहिए? अपनी ज़रूरतें संदेश में लिखें।',
  ],
  [
    'A pair of L-shaped iron brackets for wall mounting.',
    'दीवार पर लगाने के लिए लोहे के दो एल आकार के ब्रैकेट।',
  ],
  [
    'Four castors for moving and adjustable feet for levelling.',
    'खिसकाने के लिए चार पहिए और संतुलन के लिए एडजस्ट होने वाले पैर।',
  ],
  ['Wall brackets with latch clamps for the outdoor unit.', 'आउटडोर यूनिट के लिए लैच क्लैंप वाले वॉल ब्रैकेट।'],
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
  [
    'For bulk orders, we can customise both the products and their boxes. Tell us what you need, how many units you want and where to deliver them.',
    'थोक ऑर्डर पर हम उत्पाद और उनके बॉक्स आपकी ज़रूरत के अनुसार बना सकते हैं। हमें उत्पाद का विवरण, मात्रा और डिलीवरी का शहर बताएं।',
  ],
  ['Get a bulk quote', 'थोक भाव पूछें'],
  ['Dealer enquiries', 'डीलर पूछताछ'],
  ['Contact Us', 'संपर्क करें'],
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
  ['Manufacturer in Jaipur', 'जयपुर में निर्माता'],
  [
    'AC stands, washing machine trolleys and irrigation fittings',
    'एसी स्टैंड, वॉशिंग मशीन ट्रॉली और सिंचाई फिटिंग',
  ],
  [
    'Two slotted rails support the outdoor AC unit above the floor.',
    'दो स्लॉट वाली रेल आउटडोर एसी यूनिट को फ़र्श से ऊपर रखती हैं।',
  ],
  ['About us', 'हमारे बारे में'],
  [
    'Based in Jaipur, Rajasthan, Aastha Irrigation Solutions manufactures irrigation clamps, bands and sprinkler fittings. We supply both retail and wholesale customers.',
    'जयपुर, राजस्थान में स्थित आस्था इरिगेशन सॉल्यूशंस सिंचाई के लिए क्लैंप, बैंड और स्प्रिंकलर फिटिंग बनाती है। हम खुदरा और थोक दोनों में आपूर्ति करते हैं।',
  ],
  ['Aastha Irrigation Solutions', 'आस्था इरिगेशन सॉल्यूशंस'],
  [
    'Ask about prices and availability. For help with sizing, share your pipe diameter or appliance model.',
    'कीमत और उपलब्धता के बारे में पूछें। सही साइज़ जानने के लिए पाइप का व्यास या उपकरण का मॉडल बताएं।',
  ],
  [
    'Under the Krishna brand, we also make wall and floor stands for outdoor AC units and wheeled trolleys for washing machines.',
    'कृष्णा ब्रांड के तहत हम आउटडोर एसी के लिए वॉल और फ़्लोर स्टैंड और वॉशिंग मशीन के लिए पहियों वाली ट्रॉली भी बनाते हैं।',
  ],
  ['Product category', 'उत्पाद श्रेणी'],
  ['Previous product', 'पिछला उत्पाद'],
  ['Next product', 'अगला उत्पाद'],
  ['Pause product slideshow', 'उत्पादों का स्लाइडशो रोकें'],
  ['Resume product slideshow', 'उत्पादों का स्लाइडशो फिर शुरू करें'],
  ['All', 'सभी'],
  ['Stands & trolleys', 'स्टैंड और ट्रॉली'],
  ['Irrigation fittings', 'सिंचाई फिटिंग'],
  ['View 2 photos', '2 तस्वीरें देखें'],
  ['View illustration', 'चित्र देखें'],
  ['View illustration of the Floor AC Stand', 'फ़्लोर एसी स्टैंड का चित्र देखें'],
  ['Two white slotted AC floor rails with black end caps', 'काले सिरों वाली दो सफ़ेद एसी फ़्लोर रेल'],
  ['Sprinkler foot top with an outlet and four bolt holes', 'आउटलेट और चार छेद वाला स्प्रिंकलर फुट टॉप'],
  ['Irrigation Clamp', 'सिंचाई क्लैंप'],
  [
    'Two bolted sections hold the pipe below a sprinkler outlet.',
    'बोल्ट से जुड़े दो हिस्से स्प्रिंकलर के आउटलेट के नीचे पाइप को थामते हैं।',
  ],
  ['Send Enquiry about the Irrigation Clamp', 'सिंचाई क्लैंप के बारे में पूछें'],
  ['View 3 photos of the Irrigation Clamp', 'सिंचाई क्लैंप की 3 तस्वीरें देखें'],
  ['Illustration of the Irrigation Clamp', 'सिंचाई क्लैंप का चित्र'],
  ['Sprinkler Foot Top', 'स्प्रिंकलर फुट टॉप'],
  [
    'The upper half of a sprinkler foot, with an outlet and four bolt holes.',
    'स्प्रिंकलर फुट का ऊपरी हिस्सा, जिसमें एक आउटलेट और बोल्ट के चार छेद हैं।',
  ],
  ['Send Enquiry about the Sprinkler Foot Top', 'स्प्रिंकलर फुट टॉप के बारे में पूछें'],
  ['View illustration of the Sprinkler Foot Top', 'स्प्रिंकलर फुट टॉप का चित्र देखें'],
  ['Irrigation Band', 'सिंचाई बैंड'],
  [
    'A two-piece metal band with hooked tabs for irrigation pipe joints.',
    'सिंचाई पाइप के जोड़ों के लिए हुक वाला दो हिस्सों का धातु बैंड।',
  ],
  ['Send Enquiry about the Irrigation Band', 'सिंचाई बैंड के बारे में पूछें'],
  ['View 3 photos of the Irrigation Band', 'सिंचाई बैंड की 3 तस्वीरें देखें'],
  ['Illustration of the Irrigation Band', 'सिंचाई बैंड का चित्र'],
  ['Clamp 63', 'क्लैंप 63'],
  [
    'A round pipe clamp with two inward-facing hooks and side bolts.',
    'गोल पाइप क्लैंप जिसमें अंदर की ओर दो हुक और किनारों पर बोल्ट हैं।',
  ],
  ['Send Enquiry about the Clamp 63', 'क्लैंप 63 के बारे में पूछें'],
  ['View 2 photos of the Clamp 63', 'क्लैंप 63 की 2 तस्वीरें देखें'],
  ['Illustration of the Clamp 63', 'क्लैंप 63 का चित्र'],
  ['Irrigation clamp with a central outlet', 'बीच में आउटलेट वाला सिंचाई क्लैंप'],
  ['Side view of the clamp and its feet', 'क्लैंप और उसके आधार का साइड व्यू'],
  ['Top view of the sprinkler outlet', 'ऊपर से स्प्रिंकलर का आउटलेट'],
  ['Irrigation band with overlapping tabs', 'जुड़े हुए हुक वाला सिंचाई बैंड'],
  ['Irrigation band with the tabs open', 'खुले हुक वाला सिंचाई बैंड'],
  ['Close-up of the band fastener', 'बैंड का बोल्ट'],
  ['Clamp 63 with two hooks', 'दो हुक वाला क्लैंप 63'],
  ['Side view of the hooked arms', 'हुक का साइड व्यू'],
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
