
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { TRANSLATIONS, INITIAL_HOTSPOTS, INITIAL_SENSORS, INITIAL_REPORTS } from './data/simulatedData.js';

// SVG Icons
const Icon = ({ name, className = "w-5 h-5", ...props }) => {
  const icons = {
    shield: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
    dashboard: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />,
    map: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />,
    brain: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />,
    bell: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />,
    priority: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />,
    report: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />,
    sensor: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />,
    weather: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />,
    wifi: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />,
    wifiOff: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3l18 18M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M5.636 5.636a9.97 9.97 0 00-4.242 3.757m18.364 0c-.812-.812-1.728-1.488-2.722-2.02M1.394 9.393a15.42 15.42 0 013.256-2.52" />,
    play: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    rotate: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />,
    check: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />,
    alert: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    users: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />,
    truck: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 17a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4zM4 9h9l3 4v4H4V9zm9 0V5H2v12h2" />,
    layers: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />,
    camera: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9zM15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
      {icons[name] || icons.shield}
    </svg>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [lang, setLang] = useState("en");
  const [isOffline, setIsOffline] = useState(false);
  const [hotspots, setHotspots] = useState(INITIAL_HOTSPOTS);
  const [sensors, setSensors] = useState(INITIAL_SENSORS);
  const [fieldReports, setFieldReports] = useState(INITIAL_REPORTS);
  const [selectedHotspot, setSelectedHotspot] = useState(INITIAL_HOTSPOTS[0]);
  const [syncQueueCount, setSyncQueueCount] = useState(0);
  const [showSyncToast, setShowSyncToast] = useState(false);
  const [alertFilter, setAlertFilter] = useState("ALL");
  
  // Sliders
  const [simRainfall, setSimRainfall] = useState(138);
  const [simMoisture, setSimMoisture] = useState(86);
  const [simSlope, setSimSlope] = useState(48);
  const [simFault, setSimFault] = useState(82);
  const [simHistory, setSimHistory] = useState(75);
  const [simDisplacement, setSimDisplacement] = useState(4.8);

  const [scenarioStage, setScenarioStage] = useState(0);
  const [scenarioRunning, setScenarioRunning] = useState(false);
  const [liveFeed, setLiveFeed] = useState([
    { time: "08:42", text: "High rainfall detected in Teesta Basin (>35mm/hr)", type: "warning" },
    { time: "08:47", text: "Soil moisture threshold (75%) crossed at SN-SK-01 (86.2%)", type: "critical" },
    { time: "08:51", text: "AI Risk Prediction escalated to CRITICAL for NH-10 Corridor (Risk: 89)", type: "critical" },
    { time: "08:53", text: "District Early Warning broadcast dispatched to SDRF Pakyong & BRO", type: "info" }
  ]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const calculateRisk = (rain, moist, slope, fault, hist, disp) => {
    const wRain = 0.32 * (rain / 200) * 100;
    const wMoist = 0.28 * (moist / 100) * 100;
    const wSlope = 0.18 * (slope / 60) * 100;
    const wFault = 0.10 * (fault / 100) * 100;
    const wHist = 0.07 * (hist / 100) * 100;
    const wDisp = 0.05 * Math.min(disp / 10, 1) * 100;
    let boost = (rain > 100 && moist > 75) ? 8.5 : 0;
    return Math.min(Math.round(wRain + wMoist + wSlope + wFault + wHist + wDisp + boost), 100);
  };

  const computedAiRisk = useMemo(() => calculateRisk(simRainfall, simMoisture, simSlope, simFault, simHistory, simDisplacement), [simRainfall, simMoisture, simSlope, simFault, simHistory, simDisplacement]);
  const computedAiLevel = computedAiRisk >= 76 ? "CRITICAL" : computedAiRisk >= 51 ? "HIGH" : computedAiRisk >= 26 ? "MODERATE" : "LOW";

  return (
    <div className="flex flex-col min-h-screen bg-[#0b0f17] text-slate-100 font-sans">
      {/* Top Header */}
      <header className="bg-[#111827] border-b border-[#233249] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center shadow-lg border border-blue-400/30">
            <Icon name="shield" className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-white flex items-center gap-2">
              {t.appTitle}
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                NER Command v2.6
              </span>
            </h1>
            <p className="text-xs text-slate-400">{t.subTitle} • <span className="text-amber-400 font-mono">{t.team}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setScenarioStage(prev => (prev % 5) + 1)}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 shadow"
          >
            <Icon name="play" className="w-4 h-4" />
            <span>{scenarioStage > 0 ? `Stage ${scenarioStage}/5 Active` : 'Demo Scenario'}</span>
          </button>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="bg-[#182234] text-xs text-slate-200 border border-[#233249] rounded-lg px-2.5 py-1.5 focus:outline-none"
          >
            <option value="en">English (EN)</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="as">অসমীয়া (Assamese)</option>
          </select>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-[#111827] border-r border-[#233249] p-3 space-y-1">
          {[
            { id: "dashboard", label: t.dashboard, icon: "dashboard" },
            { id: "priority", label: t.responsePriority, icon: "priority", badge: "USP" },
            { id: "ai", label: t.aiPrediction, icon: "brain" },
            { id: "alerts", label: t.alerts, icon: "bell" },
            { id: "reports", label: t.fieldReports, icon: "report" },
            { id: "sensors", label: t.sensorMonitoring, icon: "sensor" },
            { id: "weather", label: t.weatherIntel, icon: "weather" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold ${
                activeTab === item.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon name={item.icon} className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
              {item.badge && <span className="text-[10px] font-bold bg-amber-400 text-black px-1.5 py-0.5 rounded">{item.badge}</span>}
            </button>
          ))}
        </aside>

        {/* View Content */}
        <main className="flex-1 overflow-y-auto p-5">
          <div className="bg-[#182234] border border-[#233249] rounded-xl p-5 shadow-xl space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Icon name="priority" className="w-5 h-5 text-amber-400" />
              {t.whereToActFirst} — Response Priority Ranking
            </h2>
            <p className="text-xs text-slate-300">{t.uspTagline}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-[#233249]">
                    <th className="pb-2 font-bold">RANK</th>
                    <th className="pb-2 font-bold">HOTSPOT / CORRIDOR</th>
                    <th className="pb-2 font-bold">STATE</th>
                    <th className="pb-2 font-bold">RISK</th>
                    <th className="pb-2 font-bold">POPULATION</th>
                    <th className="pb-2 font-bold">PRIORITY SCORE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#233249]/60">
                  {hotspots.map((h, i) => (
                    <tr key={h.id} className="hover:bg-slate-800/40">
                      <td className="py-2.5 font-bold font-mono text-amber-400">#{i + 1}</td>
                      <td className="py-2.5 font-semibold text-white">{h.name}</td>
                      <td className="py-2.5 text-slate-400">{h.state}</td>
                      <td className="py-2.5 font-mono text-rose-400 font-bold">{h.riskScore}/100</td>
                      <td className="py-2.5 font-mono text-slate-300">{h.population.toLocaleString()}</td>
                      <td className="py-2.5 font-mono font-black text-amber-300">{h.priorityScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

