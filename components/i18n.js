// All page text in English (en) and Kannada (kn).
// Both objects must have the same keys. Brand names, BHK, RERA number and prices stay as they are.

const en = {
  langSwitch: "ಕನ್ನಡ",
  langSwitchLabel: "ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ (View in Kannada)",

  btnDetails: "Get the Details",
  btnFloorPlans: "Get Floor Plans",
  zoom: "Zoom",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  close: "Close",
  prev: "Previous",
  next: "Next",

  hero: {
    rera: "RERA Registered",
    h1Pre: "3 BHK Homes Large as ",
    h1Accent: "Villas",
    h1Post: "",
    h1Loc: "Right Opposite Manyata Tech Park",
    priceFrom: "Starting at",
    price: "₹2.79 Cr*",
    lead: "Only 132 homes, just 4 per floor. Walk to work.",
    size: "3 BHK · 1,860–2,900 sq ft",
    loc: "Nagawara, North Bangalore (Opp. Manyata Tech Park)",
    reraAria: "RERA registration PRM/KA/RERA/1251/309/PR/180227/001973. Opens the Karnataka RERA website",
    play: "Play background video",
    pause: "Pause background video",
  },

  form: {
    fab: "Enquire now",
    title: "Book a site visit",
    sub: "Leave your details. Our team calls you back.",
    name: "Full name",
    phone: "Mobile number",
    interest: "I am looking for",
    interests: ["3 BHK, 1,860 sq ft onwards", "Larger 3 BHK, up to 2,900 sq ft", "Not sure yet"],
    submit: "Request a call back",
    sending: "Sending…",
    errName: "Enter your full name.",
    errPhone: "Enter a 10-digit mobile number.",
    errEmail: "Check the email address.",
    doneTitle: "Enquiry received",
    thanks: (first) => `Thank you, ${first}. We will call you shortly.`,
    again: "Send another enquiry",
    failed: "The enquiry did not go through. Check your connection and try again.",
    dialog: "Enquiry form",
    closeForm: "Close enquiry form",
  },

  thankyou: {
    metaTitle: "Thank you | RG Orchids Gardenia",
    title: (first) => (first ? `Thank you, ${first}!` : "Thank you!"),
    lead: "Your enquiry for RG Orchids Gardenia has been received. Our team will call you shortly.",
    nextTitle: "What happens next",
    steps: [
      "Our team calls you to understand what you are looking for.",
      "We share the latest price and floor plans for your preferred home size.",
      "We fix a convenient time for your site visit.",
    ],
    recapTitle: "RG Orchids Gardenia at a glance",
    recap: [
      "3 BHK homes, 1,860 to 2,900 sq ft",
      "Opposite Manyata Tech Park, Nagawara",
      "Only 132 homes, just 4 per floor",
      "Starting from ₹2.79 Cr*",
    ],
    call: "Call +91 96111 40943",
    whatsapp: "Chat on WhatsApp",
    back: "Back to the project page",
  },

  overview: {
    h2: "Luxury 3 BHK Apartments Opposite Manyata Tech Park",
    p1: " by RG Unique Structures is an ultra-luxury residential project in Nagawara, right opposite Manyata Tech Park. Just 132 exclusive 3 BHK homes across 3 towers (Basement + Ground + 10 floors) on 2.7 acres.",
    p2: "With only 4 homes per floor, no common walls and more open space, every home feels like a villa. That’s why they call them Villomes: homes large as villas.",
  },

  amenities: {
    h2: "Why RG Orchids Gardenia",
    list: [
      "3 BHK Villomes from 1,860 to 2,900 sq ft: homes large as villas.",
      "Only 4 homes per floor, with no common walls. 132 homes on 2.7 acres.",
      "Floating balcony (12 × 12 ft) with a 180° view.",
      "Premium package included: home automation, centralized AC and false ceiling throughout.",
      "11,000+ sq ft clubhouse (G+2) with 16+ premium amenities.",
      "More open space and a high undivided share of land (UDS).",
    ],
  },

  price: {
    h2: "RG Orchids Gardenia Price",
    lead: "Share your details to unlock the price of every home size.",
    cards: [
      { type: "3 BHK · 1,860 sq ft", price: "2.79 Cr", open: true },
      { type: "Larger 3 BHK", price: "•.•• Cr" },
      { type: "3 BHK · up to 2,900 sq ft", price: "•.•• Cr" },
    ],
    from: "Starting price @",
    onRequest: "Price on request",
    unlock: "Unlock price",
    lockedAria: (type) => `${type}: price on request. Open enquiry form`,
    fine: "*₹15,000 per sq ft.",
  },

  plans: {
    h2: "Master Plan",
    lead: "Three towers on 2.7 acres, with more open space. Ask for the floor plans of each 3 BHK size.",
    openAria: "Open the master plan in a zoomable viewer",
    viewer: "Master plan viewer",
  },

  location: {
    h2: "Location: Nagawara, North Bangalore",
    lead: "In Nagawara, North Bangalore, right opposite Manyata Tech Park: walk to work, with everyday needs close by.",
    list: [
      "Manyata Tech Park, right opposite",
      "Karle Town Centre",
      "Upcoming Nagavara Metro Station",
      "Hebbal Flyover and Outer Ring Road",
      "Manipal Hospital",
      "Elements Mall and Phoenix Mall of Asia",
      "HMR International School, VIBGYOR High School, National Public School North",
      "Kempegowda International Airport, via Bellary Road",
    ],
    openAria: "Open the location map in a zoomable viewer",
    viewer: "Location map viewer",
  },

  gallery: {
    h2: "RG Orchids Gardenia Gallery",
    tabs: { all: "All", exterior: "Exterior", amenities: "Amenities", interiors: "Interiors" },
    captions: [
      "Project walkthrough",
      "Tower elevation",
      "Floating balcony",
      "Clubhouse swimming pool",
      "Gym",
      "Theatre",
      "Model flat: living room",
      "Model flat: kitchen",
      "Model flat: bedroom",
      "Project exterior",
      "Tower facade",
      "Entrance gate",
    ],
    concept: "Conceptual visual",
    play: "Play",
    view: "View",
    viewer: "Gallery viewer",
  },

  faq: {
    h2: "Frequently Asked Questions",
    items: [
      {
        q: "Where is RG Orchids Gardenia located?",
        a: "RG Orchids Gardenia is in Nagawara, North Bangalore, right opposite Manyata Tech Park. Karle Town Centre, the upcoming Nagavara Metro Station, Hebbal Flyover and Outer Ring Road are close by.",
      },
      {
        q: "What is the price of a 3 BHK at RG Orchids Gardenia?",
        a: "3 BHK homes start from ₹2.79 Cr, at ₹15,000 per sq ft. Fill in the form to get the price list for every home size.",
      },
      {
        q: "What are the apartment sizes?",
        a: "All homes are 3 BHK, from 1,860 to 2,900 sq ft. RG calls them Villomes: homes large as villas.",
      },
      {
        q: "How many homes are there?",
        a: "Only 132 homes across 3 towers (Basement + Ground + 10 floors) on 2.7 acres, with just 4 homes per floor and no common walls.",
      },
      {
        q: "What amenities does the project have?",
        a: "An 11,000+ sq ft clubhouse (G+2) with 16+ premium amenities, including a swimming pool, gym, theatre, party hall and indoor games, with more open space across the project.",
      },
      {
        q: "What comes included in every home?",
        a: "Home automation, centralized AC and false ceiling throughout, plus a 12 × 12 ft floating balcony with a 180° view.",
      },
      {
        q: "Is RG Orchids Gardenia ready for interior possession?",
        a: "Yes. Homes are ready for interior possession, so you can start your interior work. Indicative possession is April 2027.",
      },
      {
        q: "What is the current offer price in RG Orchids Gardenia?",
        a: "3 BHK homes currently start from ₹2.79 Cr*, at ₹15,000 per sq ft. Fill in the form to get the latest offer price for every home size.",
      },
    ],
  },
};

const kn = {
  langSwitch: "English",
  langSwitchLabel: "View in English",

  btnDetails: "ವಿವರಗಳನ್ನು ಪಡೆಯಿರಿ",
  btnFloorPlans: "ಫ್ಲೋರ್ ಪ್ಲಾನ್ ಪಡೆಯಿರಿ",
  zoom: "ಝೂಮ್",
  zoomIn: "ಝೂಮ್ ಇನ್",
  zoomOut: "ಝೂಮ್ ಔಟ್",
  close: "ಮುಚ್ಚಿ",
  prev: "ಹಿಂದಿನದು",
  next: "ಮುಂದಿನದು",

  hero: {
    rera: "RERA ನೋಂದಾಯಿತ",
    h1Pre: "",
    h1Accent: "ವಿಲ್ಲಾದಷ್ಟು ದೊಡ್ಡ",
    h1Post: " 3 BHK ಮನೆಗಳು",
    h1Loc: "ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್‌ನ ಎದುರೇ",
    priceFrom: "ಆರಂಭಿಕ ಬೆಲೆ",
    price: "₹2.79 ಕೋಟಿ*",
    lead: "ಕೇವಲ 132 ಮನೆಗಳು, ಪ್ರತಿ ಮಹಡಿಗೆ 4 ಮಾತ್ರ. ಕೆಲಸಕ್ಕೆ ನಡೆದೇ ಹೋಗಿ.",
    size: "3 BHK · 1,860–2,900 ಚ.ಅಡಿ",
    loc: "ನಾಗವಾರ, ಉತ್ತರ ಬೆಂಗಳೂರು (ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್ ಎದುರು)",
    reraAria: "RERA ನೋಂದಣಿ ಸಂಖ್ಯೆ PRM/KA/RERA/1251/309/PR/180227/001973. ಕರ್ನಾಟಕ RERA ವೆಬ್‌ಸೈಟ್ ತೆರೆಯುತ್ತದೆ",
    play: "ಹಿನ್ನೆಲೆ ವೀಡಿಯೊ ಪ್ಲೇ ಮಾಡಿ",
    pause: "ಹಿನ್ನೆಲೆ ವೀಡಿಯೊ ನಿಲ್ಲಿಸಿ",
  },

  form: {
    fab: "ಈಗಲೇ ವಿಚಾರಿಸಿ",
    title: "ಸೈಟ್ ಭೇಟಿ ಬುಕ್ ಮಾಡಿ",
    sub: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೀಡಿ. ನಮ್ಮ ತಂಡ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.",
    name: "ಪೂರ್ಣ ಹೆಸರು",
    phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    interest: "ನನಗೆ ಬೇಕಾಗಿರುವುದು",
    interests: ["3 BHK, 1,860 ಚ.ಅಡಿಯಿಂದ", "ದೊಡ್ಡ 3 BHK, 2,900 ಚ.ಅಡಿವರೆಗೆ", "ಇನ್ನೂ ನಿರ್ಧರಿಸಿಲ್ಲ"],
    submit: "ಕಾಲ್ ಬ್ಯಾಕ್ ಪಡೆಯಿರಿ",
    sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
    errName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    errPhone: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
    errEmail: "ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ.",
    doneTitle: "ನಿಮ್ಮ ವಿಚಾರಣೆ ತಲುಪಿದೆ",
    thanks: (first) => `ಧನ್ಯವಾದಗಳು, ${first}. ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.`,
    again: "ಇನ್ನೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
    failed: "ವಿಚಾರಣೆ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಪರಿಶೀಲಿಸಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    dialog: "ವಿಚಾರಣೆ ಫಾರ್ಮ್",
    closeForm: "ವಿಚಾರಣೆ ಫಾರ್ಮ್ ಮುಚ್ಚಿ",
  },

  thankyou: {
    metaTitle: "ಧನ್ಯವಾದಗಳು | RG Orchids Gardenia",
    title: (first) => (first ? `ಧನ್ಯವಾದಗಳು, ${first}!` : "ಧನ್ಯವಾದಗಳು!"),
    lead: "RG Orchids Gardenia ಕುರಿತ ನಿಮ್ಮ ವಿಚಾರಣೆ ನಮಗೆ ತಲುಪಿದೆ. ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.",
    nextTitle: "ಮುಂದೆ ಏನಾಗುತ್ತದೆ",
    steps: [
      "ನಿಮಗೆ ಏನು ಬೇಕು ಎಂದು ತಿಳಿಯಲು ನಮ್ಮ ತಂಡ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.",
      "ನಿಮಗೆ ಬೇಕಾದ ಮನೆ ಗಾತ್ರದ ಇತ್ತೀಚಿನ ಬೆಲೆ ಮತ್ತು ಫ್ಲೋರ್ ಪ್ಲಾನ್‌ಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತೇವೆ.",
      "ನಿಮ್ಮ ಸೈಟ್ ಭೇಟಿಗೆ ಅನುಕೂಲವಾದ ಸಮಯ ನಿಗದಿ ಮಾಡುತ್ತೇವೆ.",
    ],
    recapTitle: "RG Orchids Gardenia ಒಂದು ನೋಟದಲ್ಲಿ",
    recap: [
      "3 BHK ಮನೆಗಳು, 1,860 ರಿಂದ 2,900 ಚ.ಅಡಿ",
      "ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್ ಎದುರು, ನಾಗವಾರ",
      "ಕೇವಲ 132 ಮನೆಗಳು, ಪ್ರತಿ ಮಹಡಿಗೆ 4 ಮಾತ್ರ",
      "₹2.79 ಕೋಟಿ* ಯಿಂದ ಆರಂಭ",
    ],
    call: "ಕರೆ ಮಾಡಿ +91 96111 40943",
    whatsapp: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ",
    back: "ಪ್ರಾಜೆಕ್ಟ್ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  },

  overview: {
    h2: "ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್ ಎದುರು ಐಷಾರಾಮಿ 3 BHK ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು",
    p1: ", RG Unique Structures ಅವರ ಅಲ್ಟ್ರಾ-ಲಕ್ಷುರಿ ವಸತಿ ಯೋಜನೆ. ಇದು ನಾಗವಾರದಲ್ಲಿ, ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್‌ನ ಎದುರೇ ಇದೆ. 2.7 ಎಕರೆಯಲ್ಲಿ 3 ಟವರ್‌ಗಳು (ಬೇಸ್‌ಮೆಂಟ್ + ಗ್ರೌಂಡ್ + 10 ಮಹಡಿಗಳು), ಕೇವಲ 132 ವಿಶೇಷ 3 BHK ಮನೆಗಳು.",
    p2: "ಪ್ರತಿ ಮಹಡಿಗೆ ಕೇವಲ 4 ಮನೆಗಳು, ಹಂಚಿಕೆಯ ಗೋಡೆಗಳಿಲ್ಲ ಮತ್ತು ಹೆಚ್ಚು ತೆರೆದ ಸ್ಥಳ. ಹೀಗಾಗಿ ಪ್ರತಿಯೊಂದು ಮನೆಯೂ ವಿಲ್ಲಾದಂತೆ ಅನಿಸುತ್ತದೆ. ಅದಕ್ಕೇ ಇವುಗಳನ್ನು Villomes ಎಂದು ಕರೆಯುತ್ತಾರೆ: ವಿಲ್ಲಾದಷ್ಟು ದೊಡ್ಡ ಮನೆಗಳು.",
  },

  amenities: {
    h2: "RG Orchids Gardenia ಏಕೆ?",
    list: [
      "1,860 ರಿಂದ 2,900 ಚ.ಅಡಿಯ 3 BHK Villomes: ವಿಲ್ಲಾದಷ್ಟು ದೊಡ್ಡ ಮನೆಗಳು.",
      "ಪ್ರತಿ ಮಹಡಿಗೆ ಕೇವಲ 4 ಮನೆಗಳು, ಹಂಚಿಕೆಯ ಗೋಡೆಗಳಿಲ್ಲ. 2.7 ಎಕರೆಯಲ್ಲಿ 132 ಮನೆಗಳು.",
      "180° ನೋಟದ ಫ್ಲೋಟಿಂಗ್ ಬಾಲ್ಕನಿ (12 × 12 ಅಡಿ).",
      "ಪ್ರೀಮಿಯಂ ಪ್ಯಾಕೇಜ್ ಸೇರಿದೆ: ಹೋಮ್ ಆಟೊಮೇಷನ್, ಸೆಂಟ್ರಲೈಸ್ಡ್ AC ಮತ್ತು ಮನೆಯಾದ್ಯಂತ ಫಾಲ್ಸ್ ಸೀಲಿಂಗ್.",
      "16+ ಪ್ರೀಮಿಯಂ ಸೌಲಭ್ಯಗಳಿರುವ 11,000+ ಚ.ಅಡಿ ಕ್ಲಬ್‌ಹೌಸ್ (G+2).",
      "ಹೆಚ್ಚು ತೆರೆದ ಸ್ಥಳ ಮತ್ತು ಹೆಚ್ಚಿನ ಅವಿಭಜಿತ ಭೂ ಪಾಲು (UDS).",
    ],
  },

  price: {
    h2: "RG Orchids Gardenia ಬೆಲೆ",
    lead: "ಪ್ರತಿ ಮನೆಯ ಗಾತ್ರದ ಬೆಲೆ ತಿಳಿಯಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೀಡಿ.",
    cards: [
      { type: "3 BHK · 1,860 ಚ.ಅಡಿ", price: "2.79 ಕೋಟಿ", open: true },
      { type: "ದೊಡ್ಡ 3 BHK", price: "•.•• ಕೋಟಿ" },
      { type: "3 BHK · 2,900 ಚ.ಅಡಿವರೆಗೆ", price: "•.•• ಕೋಟಿ" },
    ],
    from: "ಆರಂಭಿಕ ಬೆಲೆ",
    onRequest: "ವಿನಂತಿಯ ಮೇರೆಗೆ ಬೆಲೆ",
    unlock: "ಬೆಲೆ ತಿಳಿಯಿರಿ",
    lockedAria: (type) => `${type}: ವಿನಂತಿಯ ಮೇರೆಗೆ ಬೆಲೆ. ವಿಚಾರಣೆ ಫಾರ್ಮ್ ತೆರೆಯಿರಿ`,
    fine: "*ಪ್ರತಿ ಚ.ಅಡಿಗೆ ₹15,000.",
  },

  plans: {
    h2: "ಮಾಸ್ಟರ್ ಪ್ಲಾನ್",
    lead: "2.7 ಎಕರೆಯಲ್ಲಿ ಮೂರು ಟವರ್‌ಗಳು, ಹೆಚ್ಚು ತೆರೆದ ಸ್ಥಳದೊಂದಿಗೆ. ಪ್ರತಿ 3 BHK ಗಾತ್ರದ ಫ್ಲೋರ್ ಪ್ಲಾನ್‌ಗಳನ್ನು ಕೇಳಿ.",
    openAria: "ಮಾಸ್ಟರ್ ಪ್ಲಾನ್ ಅನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಿ",
    viewer: "ಮಾಸ್ಟರ್ ಪ್ಲಾನ್",
  },

  location: {
    h2: "ಸ್ಥಳ: ನಾಗವಾರ, ಉತ್ತರ ಬೆಂಗಳೂರು",
    lead: "ಉತ್ತರ ಬೆಂಗಳೂರಿನ ನಾಗವಾರದಲ್ಲಿ, ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್‌ನ ಎದುರೇ: ಕೆಲಸಕ್ಕೆ ನಡೆದೇ ಹೋಗಿ, ದಿನನಿತ್ಯದ ಅಗತ್ಯಗಳೆಲ್ಲಾ ಹತ್ತಿರದಲ್ಲೇ.",
    list: [
      "ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್, ಎದುರೇ",
      "ಕಾರ್ಲೆ ಟೌನ್ ಸೆಂಟರ್",
      "ಮುಂಬರುವ ನಾಗವಾರ ಮೆಟ್ರೋ ನಿಲ್ದಾಣ",
      "ಹೆಬ್ಬಾಳ ಫ್ಲೈಓವರ್ ಮತ್ತು ಔಟರ್ ರಿಂಗ್ ರೋಡ್",
      "ಮಣಿಪಾಲ್ ಆಸ್ಪತ್ರೆ",
      "ಎಲಿಮೆಂಟ್ಸ್ ಮಾಲ್ ಮತ್ತು ಫೀನಿಕ್ಸ್ ಮಾಲ್ ಆಫ್ ಏಷ್ಯಾ",
      "HMR ಇಂಟರ್‌ನ್ಯಾಷನಲ್ ಸ್ಕೂಲ್, VIBGYOR ಹೈ ಸ್ಕೂಲ್, ನ್ಯಾಷನಲ್ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ ನಾರ್ತ್",
      "ಕೆಂಪೇಗೌಡ ಅಂತರರಾಷ್ಟ್ರೀಯ ವಿಮಾನ ನಿಲ್ದಾಣ, ಬಳ್ಳಾರಿ ರಸ್ತೆ ಮೂಲಕ",
    ],
    openAria: "ಸ್ಥಳದ ನಕ್ಷೆಯನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಿ",
    viewer: "ಸ್ಥಳದ ನಕ್ಷೆ",
  },

  gallery: {
    h2: "RG Orchids Gardenia ಗ್ಯಾಲರಿ",
    tabs: { all: "ಎಲ್ಲಾ", exterior: "ಹೊರಾಂಗಣ", amenities: "ಸೌಲಭ್ಯಗಳು", interiors: "ಒಳಾಂಗಣ" },
    captions: [
      "ಪ್ರಾಜೆಕ್ಟ್ ವಾಕ್‌ಥ್ರೂ",
      "ಟವರ್ ಎಲಿವೇಷನ್",
      "ಫ್ಲೋಟಿಂಗ್ ಬಾಲ್ಕನಿ",
      "ಕ್ಲಬ್‌ಹೌಸ್ ಈಜುಕೊಳ",
      "ಜಿಮ್",
      "ಥಿಯೇಟರ್",
      "ಮಾಡೆಲ್ ಫ್ಲಾಟ್: ಲಿವಿಂಗ್ ರೂಮ್",
      "ಮಾಡೆಲ್ ಫ್ಲಾಟ್: ಅಡುಗೆಮನೆ",
      "ಮಾಡೆಲ್ ಫ್ಲಾಟ್: ಬೆಡ್‌ರೂಮ್",
      "ಪ್ರಾಜೆಕ್ಟ್ ಹೊರನೋಟ",
      "ಟವರ್ ಮುಂಭಾಗ",
      "ಪ್ರವೇಶ ದ್ವಾರ",
    ],
    concept: "ಕಲ್ಪನಾತ್ಮಕ ಚಿತ್ರ",
    play: "ಪ್ಲೇ",
    view: "ನೋಡಿ",
    viewer: "ಗ್ಯಾಲರಿ",
  },

  faq: {
    h2: "ಸಾಮಾನ್ಯವಾಗಿ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
    items: [
      {
        q: "RG Orchids Gardenia ಎಲ್ಲಿದೆ?",
        a: "RG Orchids Gardenia ಉತ್ತರ ಬೆಂಗಳೂರಿನ ನಾಗವಾರದಲ್ಲಿ, ಮಾನ್ಯತಾ ಟೆಕ್ ಪಾರ್ಕ್‌ನ ಎದುರೇ ಇದೆ. ಕಾರ್ಲೆ ಟೌನ್ ಸೆಂಟರ್, ಮುಂಬರುವ ನಾಗವಾರ ಮೆಟ್ರೋ ನಿಲ್ದಾಣ, ಹೆಬ್ಬಾಳ ಫ್ಲೈಓವರ್ ಮತ್ತು ಔಟರ್ ರಿಂಗ್ ರೋಡ್ ಹತ್ತಿರದಲ್ಲಿವೆ.",
      },
      {
        q: "RG Orchids Gardenia ನಲ್ಲಿ 3 BHK ಬೆಲೆ ಎಷ್ಟು?",
        a: "3 BHK ಮನೆಗಳು ₹2.79 ಕೋಟಿಯಿಂದ ಆರಂಭ, ಪ್ರತಿ ಚ.ಅಡಿಗೆ ₹15,000. ಪ್ರತಿ ಮನೆಯ ಗಾತ್ರದ ಬೆಲೆ ಪಟ್ಟಿ ಪಡೆಯಲು ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ.",
      },
      {
        q: "ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳ ಗಾತ್ರ ಎಷ್ಟು?",
        a: "ಎಲ್ಲಾ ಮನೆಗಳೂ 3 BHK, 1,860 ರಿಂದ 2,900 ಚ.ಅಡಿ. RG ಇವುಗಳನ್ನು Villomes ಎಂದು ಕರೆಯುತ್ತದೆ: ವಿಲ್ಲಾದಷ್ಟು ದೊಡ್ಡ ಮನೆಗಳು.",
      },
      {
        q: "ಒಟ್ಟು ಎಷ್ಟು ಮನೆಗಳಿವೆ?",
        a: "2.7 ಎಕರೆಯಲ್ಲಿ 3 ಟವರ್‌ಗಳಲ್ಲಿ (ಬೇಸ್‌ಮೆಂಟ್ + ಗ್ರೌಂಡ್ + 10 ಮಹಡಿಗಳು) ಕೇವಲ 132 ಮನೆಗಳು. ಪ್ರತಿ ಮಹಡಿಗೆ 4 ಮನೆಗಳು ಮಾತ್ರ, ಹಂಚಿಕೆಯ ಗೋಡೆಗಳಿಲ್ಲ.",
      },
      {
        q: "ಯೋಜನೆಯಲ್ಲಿ ಯಾವ ಸೌಲಭ್ಯಗಳಿವೆ?",
        a: "16+ ಪ್ರೀಮಿಯಂ ಸೌಲಭ್ಯಗಳಿರುವ 11,000+ ಚ.ಅಡಿ ಕ್ಲಬ್‌ಹೌಸ್ (G+2): ಈಜುಕೊಳ, ಜಿಮ್, ಥಿಯೇಟರ್, ಪಾರ್ಟಿ ಹಾಲ್ ಮತ್ತು ಒಳಾಂಗಣ ಆಟಗಳು ಸೇರಿದಂತೆ. ಯೋಜನೆಯಲ್ಲಿ ಹೆಚ್ಚು ತೆರೆದ ಸ್ಥಳವೂ ಇದೆ.",
      },
      {
        q: "ಪ್ರತಿ ಮನೆಯಲ್ಲಿ ಏನೆಲ್ಲಾ ಸೇರಿದೆ?",
        a: "ಹೋಮ್ ಆಟೊಮೇಷನ್, ಸೆಂಟ್ರಲೈಸ್ಡ್ AC ಮತ್ತು ಮನೆಯಾದ್ಯಂತ ಫಾಲ್ಸ್ ಸೀಲಿಂಗ್, ಜೊತೆಗೆ 180° ನೋಟದ 12 × 12 ಅಡಿ ಫ್ಲೋಟಿಂಗ್ ಬಾಲ್ಕನಿ.",
      },
      {
        q: "RG Orchids Gardenia ಇಂಟೀರಿಯರ್ ಪೊಸೆಷನ್‌ಗೆ ಸಿದ್ಧವಿದೆಯೇ?",
        a: "ಹೌದು. ಮನೆಗಳು ಇಂಟೀರಿಯರ್ ಪೊಸೆಷನ್‌ಗೆ ಸಿದ್ಧವಾಗಿವೆ, ನೀವು ಒಳಾಂಗಣ ಕೆಲಸ ಆರಂಭಿಸಬಹುದು. ಸೂಚಿತ ಪೊಸೆಷನ್ ಏಪ್ರಿಲ್ 2027.",
      },
      {
        q: "RG Orchids Gardenia ನಲ್ಲಿ ಈಗಿನ ಆಫರ್ ಬೆಲೆ ಎಷ್ಟು?",
        a: "3 BHK ಮನೆಗಳು ಈಗ ₹2.79 ಕೋಟಿ*ಯಿಂದ ಆರಂಭ, ಪ್ರತಿ ಚ.ಅಡಿಗೆ ₹15,000. ಪ್ರತಿ ಮನೆಯ ಗಾತ್ರದ ಇತ್ತೀಚಿನ ಆಫರ್ ಬೆಲೆ ಪಡೆಯಲು ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ.",
      },
    ],
  },
};

export const DICT = { en, kn };
export const FAQS = en.faq.items; // English FAQs for Google (JSON-LD)
