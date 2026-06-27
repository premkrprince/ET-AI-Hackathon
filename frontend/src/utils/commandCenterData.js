import { Shield, ShieldAlert, PhoneOff, Cpu, Activity, UserCheck, Clock, Zap } from 'lucide-react';

export const commandKpis = [
  {
    label: "ACTIVE SYSTEM INTERCEPTIONS",
    value: "14,892",
    change: "+12.4%",
    isPositive: true,
    icon: Shield,
    color: "#00F5FF",
    glowColor: "rgba(0, 245, 255, 0.15)"
  },
  {
    label: "SCAM CALL VECTORS NEUTRALIZED",
    value: "3,124",
    change: "+8.2%",
    isPositive: true,
    icon: PhoneOff,
    color: "#14F195",
    glowColor: "rgba(20, 241, 149, 0.15)"
  },
  {
    label: "EXTORTION THREATS MITIGATED",
    value: "841",
    change: "-4.1%",
    isPositive: true,
    icon: ShieldAlert,
    color: "#7B2EFF",
    glowColor: "rgba(123, 46, 255, 0.15)"
  },
  {
    label: "CRITICAL COMPLIANCE ACCURACY",
    value: "99.82%",
    change: "+0.04%",
    isPositive: true,
    icon: Cpu,
    color: "#00F5FF",
    glowColor: "rgba(0, 245, 255, 0.15)"
  }
];

export const recentSecOpsActivity = [
  { id: 1, timestamp: "14:42:19", source: "VOICE-AI-NODE-4", event: "Deepfake audio fingerprint match: Scammer ID #910A", status: "BLOCKED", type: "CRITICAL" },
  { id: 2, timestamp: "14:38:05", source: "RAG-LEGAL-ENGINE", event: "Parsed compliance matrix sync update // CERT-In Advisory v4.2", status: "SYNCED", type: "INFO" },
  { id: 3, timestamp: "14:31:52", source: "CV-CURRENCY-KIO", event: "Micro-printing pattern anomaly flagged at Terminal 8B", status: "FLAGGED", type: "WARNING" },
  { id: 4, timestamp: "14:20:11", source: "TRANS-BEHAVIOR-ML", event: "Multi-account velocity loop attempt neutralized successfully", status: "RESOLVED", type: "SUCCESS" }
];

export const quickCommandActions = [
  { title: "Initialize Threat Scan", desc: "Force multi-vector network heuristic sweeps", shortcut: "CTRL+ALT+S" },
  { title: "Audit RAG Guidelines", desc: "Inject updated legal/RBI data structures", shortcut: "CTRL+ALT+A" },
  { title: "Export SecOps Dossier", desc: "Compile structural forensic evidence bundle", shortcut: "CTRL+ALT+E" }
];
