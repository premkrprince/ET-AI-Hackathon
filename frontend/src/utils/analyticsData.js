export const threatTrendsData = [
  { timestamp: "08:00", scamCalls: 120, fraudTrans: 85, digitalArrests: 10 },
  { timestamp: "10:00", scamCalls: 240, fraudTrans: 160, digitalArrests: 25 },
  { timestamp: "12:00", scamCalls: 380, fraudTrans: 290, digitalArrests: 45 },
  { timestamp: "14:00", scamCalls: 310, fraudTrans: 220, digitalArrests: 35 },
  { timestamp: "16:00", scamCalls: 450, fraudTrans: 340, digitalArrests: 60 },
  { timestamp: "18:00", scamCalls: 520, fraudTrans: 410, digitalArrests: 75 }
];

export const threatDistributionData = [
  { name: "Scam Calls", value: 45, color: "#00F5FF" },
  { name: "Financial Fraud", value: 30, color: "#7B2EFF" },
  { name: "Fake Currency", value: 15, color: "#14F195" },
  { name: "Digital Arrests", value: 10, color: "#FF3366" }
];

export const modelConfidenceData = [
  { subject: "Whisper (Speech)", A: 98, B: 92, fullMark: 100 },
  { subject: "BERT (NLP)", A: 96, B: 88, fullMark: 100 },
  { subject: "YOLO (Vision)", A: 94, B: 95, fullMark: 100 },
  { subject: "Behavioral ML", A: 99, B: 90, fullMark: 100 },
  { subject: "RAG Factuality", A: 97, B: 94, fullMark: 100 }
];

export const nationalHeatmapSummary = [
  { region: "Zone-Alpha (West)", incidents: "4,821", load: "HIGH", status: "CRITICAL" },
  { region: "Zone-Beta (North)", incidents: "3,190", load: "NOMINAL", status: "STABLE" },
  { region: "Zone-Gamma (South)", incidents: "5,411", load: "MAXIMUM", status: "CRITICAL" },
  { region: "Zone-Delta (East)", incidents: "1,204", load: "MINIMAL", status: "STABLE" }
];
