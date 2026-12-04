# MediRoute — Project Leaflet & Collaborative Draft

> **Status:** Open Draft (Open for Team Revision & Feedback)  
> **Initiative:** Seva First Innovation Challenge (SFIC) 2026 — Healthcare Theme  
> **Tagline:** *Right Doctor. Right Time. Right Lab. One Single Trip.*  
> **How to Contribute:** Edit directly, open a Pull Request, or log suggestions in the [Open Questions & Feedback Log](#7-open-questions--feedback-log) at the bottom.

---

## 1. What We Are Trying to Achieve

In rural and semi-urban India, healthcare access often breaks down not because doctors do not exist, but because **information, timing, and preparation are completely disconnected**.

**MediRoute** is a lightweight, mobile-friendly web application (PWA) designed to organize the entire healthcare journey of a rural block under one roof. Instead of acting as a simple urban booking directory, it connects **verified private doctor chambers, public PHCs, pathology labs, and free outreach health camps** into one coordinated network.

Our core mission is to achieve four measurable outcomes for every rural household:

1. **Eliminate Wasted Trips & Turn-Aways:** Ensure villagers know exactly which documents, health cards, and medical preparations (like fasting) they need *before* leaving home.
2. **End Blind 2-Hour Clinic Rushes:** Balance patient crowds across the day by showing live token progress or reliable historical rush-hour patterns—and redirecting patients when a clinic overflows.
3. **Stop Quack Maltreatment:** Make verified medical qualifications (`MBBS`, `MD`, `BAMS`, `BHMS`) and free government/NGO camps effortless to find in local languages.
4. **Close the Post-Visit Lab Gap:** Help patients immediately locate nearby pathology labs that actually perform their prescribed tests, with transparent pricing and 1-tap phone verification.

---

## 2. The Ground Reality We Are Solving

* **Turn-Aways at the Counter:** Villagers travel 15–30 km only to be sent back because they forgot their Aadhaar/Swasthya Sathi/Ayushman card, ate breakfast before a fasting blood test, or arrived on a day the visiting specialist was absent.
* **Severe Rush-Hour Bottlenecks:** Without visibility into clinic crowds, everyone floods chambers during morning or local market (*haat*) hours—waiting 2+ hours while afternoon slots sit empty.
* **Confusion After the Consultation:** Patients walk out of a doctor's chamber with a handwritten prescription and wander from shop to shop trying to find a lab that has the right machine or is still open for sample collection.
* **Invisible Free Health Camps:** Free government and private hospital outreach camps suffer from low turnout because village-level announcements rely on fragmented word-of-mouth.

---

## 3. How MediRoute Works (The 4 Core Pillars)

### Pillar 1: Pre-Visit Doctor & Camp Router (With "Bring This" Slip)
* **Simple Guided Entry:** A villager—or a local **ASHA worker** on their behalf—opens the web app and enters their **Symptom, Village, and Budget/Health Card** (`Swasthya Sathi`, `Ayushman PM-JAY`, or `Cash`).
* **Emergency First:** If symptoms indicate a life-threatening emergency (chest pain, heavy bleeding, stroke signs), the app immediately halts normal routing and displays a **108 Ambulance & Nearest 24×7 Emergency Hospital** alert.
* **Verified Care Only:** Filters out uncertified practitioners and recommends the best verified doctor chamber, public PHC, or upcoming free health camp based on distance, wait time, and affordability.
* **The "Bring This" Readiness Slip:** Generates a simple 3-line card (*Documents Required + Prep Instructions + Exact Cost*) saved directly to the phone so it remains readable even without internet on the road.

### Pillar 2: Zero-Friction Compounder Register & Live Token Tracker
* **Replaces the Ruled Paper Copy:** Rural compounders do not have time to type patient names or upload spreadsheets. Our app gives them a dead-simple digital register with just two actions:
  * **`[ + Add Walk-In ]`:** 1 tap assigns the next token number in 1 second (zero typing).
  * **`[ In ]` Toggle & Delay Reporting:** Placed next to each token number. When Token `#13` walks into the doctor's room, tapping **`[ In ]`** automatically marks `#12` as finished—handling out-of-order patients naturally,and lets staff broadcast live delay alerts (e.g., *Doctor delayed by 20 mins*)
* **3-Number Patient Tracker:** On the villager's phone, the screen shows only three clear numbers: **Ongoing Token (`#12`)**, **Your Token (`#18`)**, and **Estimated Wait Band (`~30–35 mins`)**.
* **Privacy-Safe Daily Summary:** At the end of the day, the compounder gets a 1-tap visual shift summary and an **`[ Export CSV ]`** option. **Zero patient names or phone numbers are stored**—only anonymized token counts and wait times, protecting both patient privacy and doctor comfort.

### Pillar 3: Post-Visit Pathology Lab Finder
* **Dedicated Tab + In-App Chatbot:** After seeing the doctor, the patient or ASHA worker opens the **"Find a Lab"** section or asks the in-app chatbot using **quick-tap test chips** (`Blood Sugar`, `CBC`, `Thyroid`, `ECG`, `X-Ray`, `Ultrasound`) or simple everyday words.
* **Actionable Lab Cards:** Instantly lists nearby verified labs that offer those exact tests, sorted by distance from the doctor's chamber—showing **full address, landmark, 1-tap call button, test price, and fasting/cutoff timings**.

### Pillar 4: Block Crowd Redirection & Camp Noticeboard
* **Active Overflow Redirection:** When a partner chamber's live queue exceeds a heavy-rush threshold (e.g., >90 minutes wait), the app flags it as **"Heavy Rush Today"** and gently guides new incoming patients to the next nearest verified chamber with a shorter wait.
* **Rural Camp Announcements:** Features a live noticeboard of upcoming free health camps and visiting specialists.

---

## 4. Built-In Safeguards (Designed for Rural Reality)

| Real-World Challenge | How MediRoute Handles It Automatically |
| :--- | :--- |
| **Compounder gets busy & stops tapping `[ In ]`** | **20-Minute Automatic Fallback:** If the live counter pauses for 20 minutes, the app seamlessly switches from *"Live Token ETA"* to *"Usual Wait Time"* based on past crowd patterns—never showing a frozen or false timer. |
| **Small clinics don't want to use any software** | **Works Without Clinic Software:** Non-partner chambers still display reliable *"Best Time to Visit"* badges built from quick 3-tap post-visit patient feedback and local *haat*-day rush patterns. |
| **Doctor cancels chamber unexpectedly** | **Morning 1-Tap Check-In:** A quick morning ping asks the compounder if the doctor is in today; if cancelled, the clinic is temporarily hidden and patients are rerouted. |
| **Elderly villagers with no smartphones** | **ASHA-Assisted Mode:** Designed so local ASHA workers, ANMs, and village pharmacy/CSC operators can look up clinics, book tokens, and play vernacular audio instructions on behalf of villagers. |
| **Messy handwritten prescriptions** | **Quick-Tap Chips & Everyday Terms:** Patients don't need to spell medical terms; common local words and abbreviations automatically map to the right lab tests. |
| **Patchy 2G/3G rural internet** | **Lightweight Web App (PWA):** Works directly in any mobile browser without heavy Play Store downloads and caches the "Bring This" slip for offline viewing. |
| **Medical & Legal Safety** | **Strict Routing Only:** The app never diagnoses diseases or prescribes medicine—it strictly connects symptoms to verified specialists and redirects emergencies to **108 Ambulance**. |

---

## 5. Phased Rollout & Technology Roadmap

We start lean with a zero-cost, reliable setup for initial screening, and progressively introduce advanced capabilities as government mentorship and funding unlock:

### Stage 1 — Screening & Prototype *(Current Phase | ₹0 Cost)*
* **Goal:** Prove the concept with a clean, clickable mobile web app grounded in 1 real rural block.
* **Tech:** Lightweight mobile web app (HTML/CSS/JS or React + Tailwind), free OpenStreetMap view, in-browser 1-click camp poster generator, local/free cloud database (Supabase) seeded with real block clinics/labs, and a Before-vs-After impact simulation.

### Stage 2 — Mentored Block Pilot *(Round 2 | 1 Full Block)*
* **Goal:** Live 3-month field deployment across 15–20 villages with local ASHA workers and partner chambers.
* **Tech:** Offline-first Progressive Web App (PWA) with Bengali/Hindi language toggle, real-time compounder `[ In ]` token syncing, automated 3-tap post-visit feedback collection, and morning 1-tap doctor availability check-ins.

### Stage 3 — District & State Scale *(Multi-Block Expansion)*
* **Goal:** Scale across West Bengal, Bihar, and Jharkhand with zero-friction public-private integration.
* **Tech:** Dedicated Android app wrapper, vernacular voice assistant (speak-to-route), **"Snap Prescription"** camera reader for instant lab matching, automated WhatsApp/SMS 48-hour village camp broadcasts, and integration with government ABDM hospital token systems.

---
```text
MediRoute/
├── index.html       # Home: District/locality selector, symptom triage, 108 emergency bypass & doctor router
├── queue.html       # Patient View: Live token status, doctor delay banners & estimated wait bands
├── labs.html        # Lab Finder: Distance-sorted pathology labs, test pricing, cutoffs & 1-tap calls
├── camps.html       # Outreach Noticeboard: District-filtered free medical camps & required documents
├── assistant.html   # Guided Helper: Plain-language symptom-to-specialist & lab-prep assistant
├── register.html    # Staff Portal (PIN-gated): Compounder walk-in token issuer, [In] toggle & CSV export
├── data.js          # Centralized Dataset: Districts, localities, clinics, queue state, labs & camps
├── style.css        # Unified Design System: Responsive layout, accessibility font scaling & SVG logo styles
└── README.md        # System documentation, architecture flowchart & engineering roadmap

## 6. Complete End-to-End System Flowchart

```text
================================================================================
                     MediRoute — COMPLETE SYSTEM FLOW
================================================================================

  [ START: VILLAGER OR ASHA WORKER OPENS WEB APP ]
  • Sets Global Text Size (+A / A / -A) & Selects District (saved in localStorage)
                         │
       ┌─────────────────┼──────────────────────┬───────────────────────┐
       ▼                 ▼                      ▼                       ▼
(A) FIND DOCTOR     (B) WAITING LINE       (C) FIND A LAB          (D) FREE CAMPS
  (index.html)        (queue.html)           (labs.html)             (camps.html)
       │                 │                      │                       │
       ▼                 │                      ▼                       ▼
Enters Locality,         │               Selects Locality &      Selects Locality;
Symptom & Budget         │               Prescribed Test         Sorts Govt/NGO Camps
       │                 │               (Sugar, CBC, ECG…)      by Village Distance
       ▼                 │                      │                       │
┌──────────────┐         │                      ▼                       ▼
│ RED-FLAG /   │         │               ┌──────────────┐        ┌──────────────┐
│ EMERGENCY?   │         │               │ LAB CARD     │        │ CAMP CARD    │
└──┬────────┬──┘         │               │ • Distance   │        │ • Date/Time  │
YES│        │NO          │               │ • Landmark   │        │ • Services   │
   ▼        ▼            │               │ • Exact Cost │        │ • Bring Docs │
[ 108 ]  Filters         │               │ • 1-Tap Call │        └──────────────┘
[ALERT]  Verified Docs   │               └──────────────┘
         (MBBS/MD/BAMS)  │
            │            │        ┌────────────────────────────────────────────┐
            ▼            │        │ (E) AI SYMPTOM HELPER (assistant.html)     │
    Checks Queue &       │        │ • Plain-language guidance for unclear      │
    Overflow Status      │        │   symptoms & pre-visit lab preparation     │
            │            │        └────────────────────────────────────────────┘
            ▼            │
┌─────────────────────┐  │
│ DOCTOR ROUTE CARD   │  │
│ • Fee & Qualifications │
│ • Required Docs/Prep│  │
│ • Live/Usual Wait   │──┘
└─────────────────────┘
            ▲
            │  (State Sync: Currently localStorage; Next: Firebase Realtime DB)
┌───────────┴──────────────────────────────────────────────────────────────────┐
│               (F) COMPOUNDER DIGITAL REGISTER (register.html)                │
│  1. Access Gate: Bottom-corner [Staff Login] PIN check (sessionStorage)      │
│  2. [ + Add Walk-In ]: 1 tap issues next token (Zero typing, Zero PII)       │
│  3. [ In ] Toggle & Delay Flag: Updates active token & broadcasts wait alert │
│  4. Shift Wrap-Up: Anonymized daily summary + [ Export CSV ]                 │
└──────────────────────────────────────────────────────────────────────────────┘

```

---

## Open Questions & Feedback Log

> **Team & Reviewers:** Please check off finalized decisions or add your comments below.

### Pending Decisions
- [ ] **Final Project Name:** Keep *MediRoute* or finalize an alternative?
- [ ] **Target Pilot Block:** Confirm the exact rural block & district 
- [ ] **Primary Language for Demo:** Bengali, Hindi, or Bilingual toggle?
- [ ] **Initial Test Chip List:** Finalize the top 15–20 pathology tests to seed in the Lab Finder.

###  7. Expected Improvements.
Collaborators are welcome to pick up any of the modular tasks below—each is scoped cleanly so contributors can ship practical improvements without over-engineering:

**Real-Time Multi-Device Queue Sync (Firebase Realtime Database)**

Goal: Sync live tokens and doctor delay updates across compounder and patient devices in real time while keeping static clinic/lab data local.

Rquirement: Frontend/full-stack contributors comfortable with event listeners and state synchronization.

**Offline Caching & Installable PWA (manifest.json + Service Worker)**

Goal: Cache static assets and recent clinic/camp data so users on unstable rural networks can still open key screens and readiness details offline.

Rquirements: web reliability, caching strategies, and mobile UX.

**Safer Staff Authentication & Role Boundaries**

Goal: Replace the client-side demo PIN gate with proper staff login and database write restrictions so patients stay strictly read-only while authorized staff update queues.

Rquirements: familiarity with auth flows and access control basics.

**Smarter Wait-Time Math & Queue Edge Cases**

Goal: Compute rolling average consultation times from recent token transitions (combined with doctor delay flags) and add clean handling for skipped/no-show tokens.

Rquirements: practical data logic and edge-case testing.

**Bilingual UI (Bengali / English) & District Data Expansion**

Goal: Add a lightweight language toggle for key labels/instructions and expand verified district clinic, lab, and camp entries in data.js.

Rquirements: Local contributors, translators, and domain researchers familiar with district healthcare facilities.

## Open Questions & Feedback Log

> **Team & Reviewers:** Feel free to add your comments below.
