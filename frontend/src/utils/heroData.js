import { PhoneOff, Mic, Banknote, Brain } from 'lucide-react';

export const typewriterPhrases = [
  "Protecting Citizens...",
  "Detecting Fraud...",
  "Stopping Cyber Crime...",
  "AI Never Sleeps..."
];

export const trustIndicators = [
  "Real-Time Detection",
  "AI Powered",
  "Government Ready",
  "24x7 Monitoring"
];

export const floatingCardsData = [
  {
    id: 1,
    title: "Scam Call Detected",
    value: "Risk Score: 98%",
    icon: PhoneOff,
    color: "text-[#ff3366]",
    borderColor: "border-[#ff3366]/30",
    position: "top-10 -left-15 lg:-left-30",
    delay: 0
  },
  {
    id: 2,
    title: "Voice Analysis",
    value: "Authenticity: Verified",
    icon: Mic,
    color: "text-[#00F5FF]",
    borderColor: "border-[#00F5FF]/30",
    position: "bottom-32 -left-4 lg:-left-12",
    delay: 1.5
  },
  {
    id: 3,
    title: "Fake Currency",
    value: "Identified in Scan",
    icon: Banknote,
    color: "text-[#7B2EFF]",
    borderColor: "border-[#7B2EFF]/30",
    position: "top-32 -right-4 lg:-right-12",
    delay: 0.7
  },
  {
    id: 4,
    title: "AI Confidence",
    value: "99.8% Accuracy",
    icon: Brain,
    color: "text-[#14F195]",
    borderColor: "border-[#14F195]/30",
    position: "bottom-10 right-0 lg:-right-8",
    delay: 2.2
  }
];
