// Sample Rural Block Data (Edit this file to match your chosen block)

const EMERGENCY_SYMPTOMS = [
  "Chest Pain / Breathing Trouble",
  "Heavy Bleeding / Accident",
  "Sudden Weakness / Stroke Signs"
];

const DOCTORS = [
  {
    id: "doc1",
    queueId: "block-chowk-seba",
    type: "Private Clinic",
    name: "Dr. A. Chatterjee (MBBS, MD)",
    specialty: "General Medicine",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Stomach Pain / Acidity"],
    clinic: "Block Chowk Seba Chamber",
    distances: { "Rampur": 2.5, "Keshavpur": 4.2, "Block Chowk": 0.4, "Station Para": 1.8 },
    fee: "₹200 (Cash)",
    acceptsCard: ["Cash"],
    isPartner: true,
    ongoingToken: 12,
    nextToken: 18,
    waitText: "~30–35 mins (Live Token)",
    usualWait: "~35–45 mins (Usual Chamber Wait)",
    docsNeeded: "Old prescriptions (if any)",
    prepNeeded: "No fasting required. Drink water normally."
  },
  {
    id: "doc2",
    queueId: "bphc-main",
    type: "Govt. Hospital / PHC",
    name: "Block Primary Health Centre (PHC)",
    specialty: "Govt. General OPD & Emergency",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Child Fever / Vaccination", "Stomach Pain / Acidity"],
    clinic: "BPHC Main Road",
    distances: { "Rampur": 4.0, "Keshavpur": 2.1, "Block Chowk": 1.5, "Station Para": 3.0 },
    fee: "₹0 (Free Govt. OPD)",
    acceptsCard: ["Swasthya Sathi", "PM-JAY", "Cash"],
    isPartner: false,
    ongoingToken: null,
    nextToken: null,
    waitText: "~20–30 mins (Usual Afternoon Wait)",
    usualWait: "~20–30 mins (Usual Afternoon Wait)",
    docsNeeded: "Govt. Photo ID + Swasthya Sathi / PM-JAY Card",
    prepNeeded: "Reach before 1:30 PM for OPD ticket counter."
  },
  {
    id: "doc3",
    queueId: "station-shishu",
    type: "Private Clinic",
    name: "Dr. S. Mondal (MBBS, DCH)",
    specialty: "Child Specialist",
    symptoms: ["Child Fever / Vaccination"],
    clinic: "Station Road Shishu Clinic",
    distances: { "Rampur": 3.2, "Keshavpur": 5.0, "Block Chowk": 1.2, "Station Para": 0.5 },
    fee: "₹250 (Cash)",
    acceptsCard: ["Cash"],
    isPartner: true,
    ongoingToken: 8,
    nextToken: 11,
    waitText: "~15–20 mins (Live Token)",
    usualWait: "~20–25 mins (Usual Child Clinic Wait)",
    docsNeeded: "Child Vaccination Card + Old Reports",
    prepNeeded: "Bring a list of current medicines."
  },
  {
    id: "doc4",
    queueId: "subdiv-hospital",
    type: "Sub-Divisional Hospital",
    name: "Sub-Divisional Govt. Hospital",
    specialty: "24×7 Multi-Specialty & Emergency",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Child Fever / Vaccination", "Stomach Pain / Acidity"],
    clinic: "Hospital More, Main Highway",
    distances: { "Rampur": 6.5, "Keshavpur": 5.8, "Block Chowk": 4.0, "Station Para": 4.5 },
    fee: "₹0 (Free Govt. Hospital)",
    acceptsCard: ["Swasthya Sathi", "PM-JAY", "Cash"],
    isPartner: false,
    ongoingToken: null,
    nextToken: null,
    waitText: "~45–60 mins (Usual Wait)",
    usualWait: "~45–60 mins (Usual Hospital OPD Wait)",
    docsNeeded: "Govt. Photo ID + Swasthya Sathi / PM-JAY Card",
    prepNeeded: "OPD registration closes at 2:00 PM; Emergency open 24×7."
  }
];

// =========================================
// PAGE 2 DATA: POST-VISIT PATHOLOGY LABS
// =========================================

// Maps messy prescription abbreviations & local words to standard test names
const TEST_SYNONYMS = {
  "sugar": "Blood Sugar",
  "fbs": "Blood Sugar",
  "ppbs": "Blood Sugar",
  "hba1c": "Blood Sugar",
  "diabetes": "Blood Sugar",
  "cbc": "CBC (Blood Count)",
  "blood count": "CBC (Blood Count)",
  "hb": "CBC (Blood Count)",
  "thyroid": "Thyroid (TSH)",
  "tsh": "Thyroid (TSH)",
  "t3": "Thyroid (TSH)",
  "t4": "Thyroid (TSH)",
  "ecg": "ECG",
  "heart": "ECG",
  "xray": "X-Ray",
  "x-ray": "X-Ray",
  "chest": "X-Ray",
  "usg": "Ultrasound (USG)",
  "ultrasound": "Ultrasound (USG)",
  "scan": "Ultrasound (USG)",
  "urine": "Urine Routine",
  "lft": "Liver (LFT)",
  "kft": "Kidney (KFT)"
};

const LABS = [
  {
    id: "lab1",
    name: "Jeevan Rekha Pathology & Diagnostics",
    type: "Verified Private Lab",
    address: "Opposite Block Chowk Bus Stand, Near SBI ATM",
    phone: "+919830011223",
    distances: { "Rampur": 2.4, "Keshavpur": 4.1, "Block Chowk": 0.2, "Station Para": 1.6 },
    timings: "7:00 AM – 7:00 PM (Open Today)",
    tests: {
      "Blood Sugar": { price: "₹80", prep: "Fasting required (reach before 11:00 AM)" },
      "CBC (Blood Count)": { price: "₹250", prep: "No fasting needed. Walk-in anytime." },
      "Thyroid (TSH)": { price: "₹350", prep: "Morning sample preferred." },
      "Urine Routine": { price: "₹100", prep: "Clean morning sample preferred." },
      "Liver (LFT)": { price: "₹450", prep: "8–10 hours fasting required." }
    }
  },
  {
    id: "lab2",
    name: "Block Primary Health Centre (BPHC) Lab",
    type: "Free Govt. Pathology",
    address: "BPHC Main Road, Ground Floor Room 4",
    phone: "+913210244556",
    distances: { "Rampur": 4.0, "Keshavpur": 2.1, "Block Chowk": 1.5, "Station Para": 3.0 },
    timings: "9:00 AM – 1:30 PM (Sample Cutoff: 12:30 PM)",
    tests: {
      "Blood Sugar": { price: "₹0 (Free)", prep: "Fasting required. Bring Govt. OPD slip." },
      "CBC (Blood Count)": { price: "₹0 (Free)", prep: "Bring Govt. OPD slip before 12:30 PM." },
      "Urine Routine": { price: "₹0 (Free)", prep: "Bring Govt. OPD slip." }
    }
  },
  {
    id: "lab3",
    name: "Station Road Digital X-Ray & Scan Centre",
    type: "Verified Imaging & Lab",
    address: "Station Para More, Above Roy Medical Hall",
    phone: "+919434099887",
    distances: { "Rampur": 3.1, "Keshavpur": 4.9, "Block Chowk": 1.1, "Station Para": 0.3 },
    timings: "8:00 AM – 8:00 PM (Open Today)",
    tests: {
      "ECG": { price: "₹200", prep: "No fasting needed. Report in 15 mins." },
      "X-Ray": { price: "₹300", prep: "No fasting needed. Bring prescription." },
      "Ultrasound (USG)": { price: "₹750", prep: "Drink 4 glasses of water 1 hr before scan." },
      "Blood Sugar": { price: "₹90", prep: "Fasting required (before 11:00 AM)." },
      "Kidney (KFT)": { price: "₹480", prep: "No strict fasting needed." }
    }
  }
];
// =========================================
// PAGE 4 DATA: FREE HEALTH CAMPS
// =========================================

const CAMPS = [
  {
    id: "camp1",
    title: "Free Eye, Cataract & Blood Sugar Screening Camp",
    organizer: "Block Health Mission & Lions Eye Care",
    date: "Sunday, 6 Dec 2026",
    time: "9:00 AM – 2:00 PM",
    location: "Block Panchayat Ground, Near Main Chowk",
    villageDistance: { "Rampur": 2.6, "Keshavpur": 4.3, "Block Chowk": 0.3, "Station Para": 1.9 },
    services: "Vision check, cataract screening, random blood sugar test, free reading glasses for eligible seniors",
    bringItems: "Photo ID, old spectacles/prescriptions (if any), and Swasthya Sathi / PM-JAY card if available",
    posterHindi: "निःशुल्क नेत्र व शुगर जांच शिविर • रविवार सुबह 9 बजे से दोपहर 2 बजे तक • ब्लॉक पंचायत ग्राउंड",
    posterBengali: "বিনামূল্যে চোখ ও সুগার পরীক্ষা শিবির • রবিবার সকাল ৯টা থেকে দুপুর ২টা • ব্লক পঞ্চায়েত মাঠ"
  },
  {
    id: "camp2",
    title: "Maternal, Child Health & Vaccination Outreach",
    organizer: "Block PHC & ASHA Field Team",
    date: "Wednesday, 9 Dec 2026",
    time: "10:00 AM – 3:00 PM",
    location: "Station Para Community Hall",
    villageDistance: { "Rampur": 3.4, "Keshavpur": 5.1, "Block Chowk": 1.3, "Station Para": 0.2 },
    services: "Antenatal checkups, routine child immunization, anemia check, nutrition guidance",
    bringItems: "MCP / Vaccination card, Mother-Child health record, and past test slips",
    posterHindi: "मातृ, शिशु स्वास्थ्य व टीकाकरण शिविर • बुधवार सुबह 10 बजे से दोपहर 3 बजे तक • स्टेशन पारा हॉल",
    posterBengali: "মা ও শিশু স্বাস্থ্য এবং টিকাকরণ শিবির • বুধবার সকাল ১০টা থেকে দুপুর ৩টা • স্টেশন পাড়া হল"
  }
];