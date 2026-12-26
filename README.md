# 🛡️ LANDGUARD AI
### AI-Based Landslide Early Warning & Impact-Driven Response Priority System for NER
**Team TerrAIn | Smart India Hackathon 2026 | Problem Statement: SIH26001**
**Theme:** Disaster Management | **Category:** Software

---

## 📌 Executive Summary & Core USP

Traditional landslide warning systems stop at predicting **where a hazard might occur**. In the complex terrain of India's North Eastern Region (NER), this leads to **response paralysis** because emergency services don't know where to dispatch limited teams first.

**LANDGUARD AI solves this with our Core USP:**

$$\mathbf{Risk\ Score} \times \mathbf{Population\ Exposure} \times \mathbf{Critical\ Infrastructure} \longrightarrow \mathbf{Response\ Priority\ Score} \longrightarrow \mathbf{\text{"WHERE TO ACT FIRST?"}}$$

---

## 🚀 Instant Zero-Setup Launch

### Option 1: Instant Single-File Run (Recommended for Demo)
Double click or open **`index.html`** in any modern web browser (Chrome, Edge, Firefox, Brave).
- Zero dependencies to install
- Embedded React 18, Tailwind CSS, Leaflet GIS, and Simulation Engine
- Instant local execution

### Option 2: Vite + React Node.js Workflow
```bash
# Navigate to project directory
cd "C:\Users\NAVYA\.gemini\antigravity\scratch\landguard-ai"

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🖥️ Command Center Modules Overview

| # | Module | Core Functionality |
|---|---|---|
| **1** | **Executive Dashboard** | Regional alert status, 4 KPI cards, rainfall & risk trends, autonomous activity stream. |
| **2** | **Live GIS Risk Map** | Interactive Leaflet GIS mapping NER hotspots (Sikkim NH-10, Haflong Rail, Tawang Highway, Cherrapunji, Kohima, Noney) with pulsing radar rings, layer filters, and inspection drawer. |
| **3** | **AI Risk Prediction** | Multi-factor ML simulator with 6 geomechanical sliders, real-time risk gauge, and SHAP feature explainability. |
| **4** | **Alerts & Escalation** | Multi-tier CAP alerts (Critical/High/Mod/Low) with SOPs, recipient matrix, and Acknowledge/Escalate/Dispatch actions. |
| **5** | **Response Priority** | **MAIN USP**: Dynamic decision calculus ranking locations to identify **WHERE TO ACT FIRST**. |
| **6** | **Field & Citizen Reports** | Geo-tagged crowdsourcing with mock photo upload, status lifecycle (`PENDING` $\to$ `VERIFIED` $\to$ `DISPATCHED`), and offline caching. |
| **7** | **Sensor Telemetry** | IoT station monitoring (Pore pressure, Tilt MEMS, Rain gauge, Acoustic displacement) with threshold breach triggers. |
| **8** | **Weather Intelligence** | Monsoon Doppler simulation, 24h/72h rainfall matrix, soil saturation tracking, and IMD advisories. |

---

## 🎯 3-Minute SIH Judge Demonstration Script

### Step 1: Set the Context (30 seconds)
> *"Namaste Judges. In the North Eastern Region, heavy monsoons cause hundreds of landslides annually. When 10 landslides trigger simultaneously across Sikkim and Assam, disaster authorities face a critical dilemma: **Where do we send NDRF first?** This is LANDGUARD AI."*

### Step 2: Live GIS & USP Demo (60 seconds)
1. Navigate to **`Live GIS Risk Map`**:
   - Point out the pulsing red radar ring on **NH-10 Corridor (Rangpo - Singtam)**.
   - Click the marker: Show how the right panel explains the trigger (138.5mm rain, 86.2% soil moisture, sheared quartzite).
2. Switch to **`Response Priority`** (**CORE USP**):
   - Highlight the table: *"Notice that even though Aizawl has a higher population (24,000), NH-10 Corridor is ranked **#1 Priority** because it is Sikkim's sole lifeline highway carrying food, fuel, and medical supplies."*

### Step 3: Run the "Heavy Rainfall Event" Simulation (60 seconds)
1. Click the **`Demo Scenario`** button on the top bar.
2. Walk the judges through the 5 stages as they unfold:
   - **Stage 1 (Overcast):** Baseline green metrics.
   - **Stage 2 (Cloudburst):** Rainfall exceeds 140mm in Teesta Basin.
   - **Stage 3 (Sensor Breach):** Inclinometer and TDR sensor breach thresholds.
   - **Stage 4 (AI Prediction):** AI engine escalates NH-10 to Critical (96/100).
   - **Stage 5 (Automated Dispatch):** Priority engine automatically triggers NDRF dispatch and multilingual alerts!

### Step 4: Multilingual Alerts & Offline Resiliency (30 seconds)
1. Switch the language dropdown to **`हिन्दी (Hindi)`** or **`অসমীয়া (Assamese)`** to show localized CAP alerts.
2. Toggle **`Offline Mode`**: Submit a field report, show that it is saved locally in `localStorage`, and toggle back to **`Online`** to watch the real-time sync toast notification!

---

## 📂 Project Structure

```
landguard-ai/
├── index.html                  # ⚡ Self-contained standalone Single-File Web App
├── package.json                # Project dependencies & npm scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS theme configuration
├── README.md                   # Documentation & SIH presentation guide
└── src/
    ├── main.jsx                # React root entrypoint
    ├── App.jsx                 # Main application shell
    └── data/
        └── simulatedData.js    # NER simulated datasets & multilingual translations
```

---

## ⚠️ Important Disclaimer
This project is an advanced demonstration prototype developed for **Smart India Hackathon 2026 (SIH26001)**. All geospatial telemetry, sensor pings, and weather metrics are simulated realistic scenarios for demonstration purposes.
