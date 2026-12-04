// =========================================
// SWASTHYASETU MASTER DATA (STAGE 1 PROTOTYPE)
// =========================================

const DISTRICTS = {
  "Purba Bardhaman": ["Block Chowk", "Rampur", "Keshavpur", "Station Para"],
  "Birbhum": ["Bolpur Town", "Sriniketan", "Ilambazar", "Ahmadpur"],
  "Hooghly": ["Arambagh", "Tarakeswar", "Haripal", "Singur"]
};

const EMERGENCY_SYMPTOMS = [
  "Chest Pain / Breathing Trouble",
  "Heavy Bleeding / Accident",
  "Sudden Weakness / Stroke Signs"
];

// Maps everyday symptoms/keywords to required medical specializations
const SYMPTOM_SPECIALTY_MAP = {
  "Fever / Cold / Body Ache": {
    specialization: "General Medicine / General OPD",
    advice: "Stay hydrated, carry any ongoing medicine list, and check temperature before visiting."
  },
  "High BP / Diabetes Check": {
    specialization: "General Medicine / Internal Medicine",
    advice: "Carry previous BP/sugar logs. Keep 8–10 hours fasting if a blood sugar test is also planned."
  },
  "Child Fever / Vaccination": {
    specialization: "Pediatrics (Child Specialist)",
    advice: "Bring the child's MCP / Immunization Card and note exact fever duration."
  },
  "Stomach Pain / Acidity": {
    specialization: "General Medicine / Gastroenterology",
    advice: "Avoid spicy food/painkillers before checkup; note if pain occurs before or after meals."
  },
  "Bone / Joint / Back Pain": {
    specialization: "Orthopedics",
    advice: "Wear loose clothing for easy joint inspection and carry any prior X-ray films."
  }
};

const DOCTORS = [
  {
    id: "doc1",
    queueId: "block-chowk-seba",
    district: "Purba Bardhaman",
    area: "Block Chowk",
    type: "Private Clinic",
    name: "Dr. A. Chatterjee (MBBS, MD)",
    specialty: "General Medicine",
    phone: "+919830044110",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Stomach Pain / Acidity"],
    clinic: "Block Chowk Seba Chamber",
    distances: { "Rampur": 2.5, "Keshavpur": 4.2, "Block Chowk": 0.4, "Station Para": 1.8 },
    fee: "₹200 (Cash)",
    acceptsCard: ["Cash"],
    isPartner: true,
    ongoingToken: 12,
    nextToken: 16,
    routineMinsPerPatient: 5,
    waitText: "~20–25 mins (Live Token)",
    usualWait: "~35–45 mins (Usual Chamber Wait)",
    docsNeeded: "Old prescriptions (if any)",
    prepNeeded: "No fasting required. Drink water normally."
  },
  {
    id: "doc2",
    queueId: "bphc-main",
    district: "Purba Bardhaman",
    area: "Keshavpur",
    type: "Govt. Hospital / PHC",
    name: "Block Primary Health Centre (PHC)",
    specialty: "Govt. General OPD & Emergency",
    phone: "+913210244500",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Child Fever / Vaccination", "Stomach Pain / Acidity", "Bone / Joint / Back Pain"],
    clinic: "BPHC Main Road",
    distances: { "Rampur": 4.0, "Keshavpur": 2.1, "Block Chowk": 1.5, "Station Para": 3.0 },
    fee: "₹0 (Free Govt. OPD)",
    acceptsCard: ["Swasthya Sathi", "PM-JAY", "Cash"],
    isPartner: false,
    ongoingToken: null,
    nextToken: null,
    routineMinsPerPatient: 5,
    waitText: "~20–30 mins (Usual Afternoon Wait)",
    usualWait: "~20–30 mins (Usual Afternoon Wait)",
    docsNeeded: "Govt. Photo ID + Swasthya Sathi / PM-JAY Card",
    prepNeeded: "Reach before 1:30 PM for OPD ticket counter."
  },
  {
    id: "doc3",
    queueId: "station-shishu",
    district: "Purba Bardhaman",
    area: "Station Para",
    type: "Private Clinic",
    name: "Dr. S. Mondal (MBBS, DCH)",
    specialty: "Pediatrics (Child Specialist)",
    phone: "+919434077881",
    symptoms: ["Child Fever / Vaccination", "Fever / Cold / Body Ache"],
    clinic: "Station Road Shishu Clinic",
    distances: { "Rampur": 3.2, "Keshavpur": 5.0, "Block Chowk": 1.2, "Station Para": 0.5 },
    fee: "₹250 (Cash)",
    acceptsCard: ["Cash"],
    isPartner: true,
    ongoingToken: 8,
    nextToken: 11,
    routineMinsPerPatient: 6,
    waitText: "~15–20 mins (Live Token)",
    usualWait: "~20–25 mins (Usual Child Clinic Wait)",
    docsNeeded: "Child Vaccination Card + Old Reports",
    prepNeeded: "Bring a list of current medicines."
  },
  {
    id: "doc4",
    queueId: "subdiv-hospital",
    district: "Purba Bardhaman",
    area: "Rampur",
    type: "Sub-Divisional Hospital",
    name: "Sub-Divisional Govt. Hospital",
    specialty: "24×7 Multi-Specialty & Orthopedics",
    phone: "+913210255900",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Child Fever / Vaccination", "Stomach Pain / Acidity", "Bone / Joint / Back Pain"],
    clinic: "Hospital More, Main Highway",
    distances: { "Rampur": 1.2, "Keshavpur": 5.8, "Block Chowk": 4.0, "Station Para": 4.5 },
    fee: "₹0 (Free Govt. Hospital)",
    acceptsCard: ["Swasthya Sathi", "PM-JAY", "Cash"],
    isPartner: false,
    ongoingToken: null,
    nextToken: null,
    routineMinsPerPatient: 5,
    waitText: "~45–60 mins (Usual Wait)",
    usualWait: "~45–60 mins (Usual Hospital OPD Wait)",
    docsNeeded: "Govt. Photo ID + Swasthya Sathi / PM-JAY Card",
    prepNeeded: "OPD registration closes at 2:00 PM; Emergency open 24×7."
  },
  {
    id: "doc5",
    queueId: "bolpur-seba",
    district: "Birbhum",
    area: "Bolpur Town",
    type: "Private Clinic",
    name: "Dr. P. Mukherjee (MBBS, MD)",
    specialty: "General Medicine & Diabetes",
    phone: "+919831122334",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Stomach Pain / Acidity"],
    clinic: "Chitra More Polyclinic, Bolpur",
    distances: { "Bolpur Town": 0.6, "Sriniketan": 3.1, "Ilambazar": 14.0, "Ahmadpur": 18.0 },
    fee: "₹250 (Cash)",
    acceptsCard: ["Cash"],
    isPartner: true,
    ongoingToken: 6,
    nextToken: 9,
    routineMinsPerPatient: 5,
    waitText: "~15 mins (Live Token)",
    usualWait: "~25–30 mins (Usual Wait)",
    docsNeeded: "Old prescriptions & sugar chart",
    prepNeeded: "Walk-in morning & evening slots."
  },
  {
    id: "doc6",
    queueId: "bolpur-sdh",
    district: "Birbhum",
    area: "Sriniketan",
    type: "Sub-Divisional Hospital",
    name: "Bolpur Sub-Divisional Hospital",
    specialty: "24×7 Govt. Multi-Specialty",
    phone: "+913463252202",
    symptoms: ["Fever / Cold / Body Ache", "High BP / Diabetes Check", "Child Fever / Vaccination", "Stomach Pain / Acidity", "Bone / Joint / Back Pain"],
    clinic: "Sriniketan Road, Bolpur",
    distances: { "Bolpur Town": 2.4, "Sriniketan": 1.1, "Ilambazar": 12.5, "Ahmadpur": 19.0 },
    fee: "₹0 (Free Govt. OPD)",
    acceptsCard: ["Swasthya Sathi", "PM-JAY", "Cash"],
    isPartner: false,
    ongoingToken: null,
    nextToken: null,
    routineMinsPerPatient: 5,
    waitText: "~35–50 mins (Usual Wait)",
    usualWait: "~35–50 mins (Usual Wait)",
    docsNeeded: "Govt. Photo ID + Swasthya Sathi / PM-JAY Card",
    prepNeeded: "Morning OPD ticket counter closes at 1:30 PM."
  },
  {
    id: "doc7",
    queueId: "arambagh-care",
    district: "Hooghly",
    area: "Arambagh",
    type: "Private Clinic",
    name: "Dr. K. Das (MBBS, MS Ortho)",
    specialty: "Orthopedics & General Care",
    phone: "+919836655443",
    symptoms: ["Bone / Joint / Back Pain", "Fever / Cold / Body Ache"],
    clinic: "Link Road Ortho & Polyclinic",
    distances: { "Arambagh": 0.7, "Tarakeswar": 16.0, "Haripal": 22.0, "Singur": 34.0 },
    fee: "₹300 (Cash)",
    acceptsCard: ["Cash"],
    isPartner: true,
    ongoingToken: 10,
    nextToken: 13,
    routineMinsPerPatient: 7,
    waitText: "~20 mins (Live Token)",
    usualWait: "~30 mins (Usual Wait)",
    docsNeeded: "Previous X-Ray / MRI reports",
    prepNeeded: "No fasting required."
  }
];

// =========================================
// PAGE 2 DATA: POST-VISIT PATHOLOGY LABS
// =========================================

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
    district: "Purba Bardhaman",
    area: "Block Chowk",
    name: "Jeevan Rekha Pathology & Diagnostics",
    type: "Verified Private Lab",
    address: "Opposite Block Chowk Bus Stand, Near SBI ATM",
    phone: "+919830011223",
    homeCollection: "Available (7:00 AM – 11:00 AM, +₹50)",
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
    district: "Purba Bardhaman",
    area: "Keshavpur",
    name: "Block Primary Health Centre (BPHC) Lab",
    type: "Free Govt. Pathology",
    address: "BPHC Main Road, Ground Floor Room 4",
    phone: "+913210244556",
    homeCollection: "Not Available (Walk-in Counter Only)",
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
    district: "Purba Bardhaman",
    area: "Station Para",
    name: "Station Road Digital X-Ray & Scan Centre",
    type: "Verified Imaging & Lab",
    address: "Station Para More, Above Roy Medical Hall",
    phone: "+919434099887",
    homeCollection: "Available for Blood Tests Only (8:00 AM – 10:30 AM)",
    distances: { "Rampur": 3.1, "Keshavpur": 4.9, "Block Chowk": 1.1, "Station Para": 0.3 },
    timings: "8:00 AM – 8:00 PM (Open Today)",
    tests: {
      "ECG": { price: "₹200", prep: "No fasting needed. Report in 15 mins." },
      "X-Ray": { price: "₹300", prep: "No fasting needed. Bring prescription." },
      "Ultrasound (USG)": { price: "₹750", prep: "Drink 4 glasses of water 1 hr before scan." },
      "Blood Sugar": { price: "₹90", prep: "Fasting required (before 11:00 AM)." },
      "Kidney (KFT)": { price: "₹480", prep: "No strict fasting needed." }
    }
  },
  {
    id: "lab4",
    district: "Birbhum",
    area: "Bolpur Town",
    name: "Santiniketan Diagnostic & Pathology",
    type: "Verified Private Lab",
    address: "Nichupatty Road, Bolpur",
    phone: "+919434112299",
    homeCollection: "Available (6:30 AM – 11:00 AM, Free within 3 km)",
    distances: { "Bolpur Town": 0.4, "Sriniketan": 2.9, "Ilambazar": 13.5, "Ahmadpur": 18.2 },
    timings: "6:30 AM – 8:00 PM (Open Today)",
    tests: {
      "Blood Sugar": { price: "₹90", prep: "Fasting required before 11:00 AM." },
      "CBC (Blood Count)": { price: "₹240", prep: "No fasting required." },
      "Thyroid (TSH)": { price: "₹360", prep: "Morning sample preferred." },
      "ECG": { price: "₹220", prep: "Walk-in anytime." }
    }
  }
];

// =========================================
// PAGE 4 DATA: FREE HEALTH CAMPS
// =========================================

const CAMPS = [
  {
    id: "camp1",
    district: "Purba Bardhaman",
    title: "Free Eye, Cataract & Blood Sugar Screening Camp",
    organizer: "Block Health Mission & Lions Eye Care",
    date: "Sunday, 6 Dec 2026",
    time: "9:00 AM – 2:00 PM",
    location: "Block Panchayat Ground, Near Main Chowk",
    villageDistance: { "Rampur": 2.6, "Keshavpur": 4.3, "Block Chowk": 0.3, "Station Para": 1.9 },
    services: "Vision check, cataract screening, random blood sugar test, free reading glasses for eligible seniors",
    bringItems: "Photo ID, old spectacles/prescriptions (if any), and Swasthya Sathi / PM-JAY card if available"
  },
  {
    id: "camp2",
    district: "Purba Bardhaman",
    title: "Maternal, Child Health & Vaccination Outreach",
    organizer: "Block PHC & ASHA Field Team",
    date: "Wednesday, 9 Dec 2026",
    time: "10:00 AM – 3:00 PM",
    location: "Station Para Community Hall",
    villageDistance: { "Rampur": 3.4, "Keshavpur": 5.1, "Block Chowk": 1.3, "Station Para": 0.2 },
    services: "Antenatal checkups, routine child immunization, anemia check, nutrition guidance",
    bringItems: "MCP / Vaccination card, Mother-Child health record, and past test slips"
  },
  {
    id: "camp3",
    district: "Birbhum",
    title: "Free Rural Heart, BP & Diabetes Checkup Camp",
    organizer: "Bolpur Sub-Divisional Health Outreach",
    date: "Sunday, 13 Dec 2026",
    time: "9:30 AM – 2:30 PM",
    location: "Sriniketan Community Ground",
    villageDistance: { "Bolpur Town": 2.5, "Sriniketan": 0.4, "Ilambazar": 12.0, "Ahmadpur": 18.5 },
    services: "Free BP & ECG screening, fasting blood sugar, free generic medicines",
    bringItems: "Govt. Photo ID and old medical prescriptions"
  }
];