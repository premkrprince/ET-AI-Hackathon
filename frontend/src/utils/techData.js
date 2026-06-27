import { 
  BrainCircuit, Cpu, Network, MessageSquareText, 
  Mic, Eye, Bot, FileSearch, Link, 
  Database, Focus, AudioWaveform 
} from 'lucide-react';

export const technologies = [
  {
    name: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "#00F5FF",
    description: "Makes intelligent decisions using multiple AI systems.",
    useCases: ["Scam Detection", "Fraud Analysis", "Risk Scoring", "Crime Intelligence", "Threat Prediction"]
  },
  {
    name: "Machine Learning",
    icon: Cpu,
    color: "#7B2EFF",
    description: "Learns fraud patterns from historical data.",
    useCases: ["Fraud Classification", "Transaction Risk", "Behaviour Analysis", "Threat Prediction"]
  },
  {
    name: "Deep Learning",
    icon: Network,
    color: "#14F195",
    description: "Processes images, voice and complex patterns.",
    useCases: ["Fake Currency Detection", "Face Analysis", "Audio Analysis", "Vision Intelligence"]
  },
  {
    name: "Natural Language Processing",
    icon: MessageSquareText,
    color: "#00F5FF",
    description: "Understands and analyses human language.",
    useCases: ["Scam SMS Detection", "Complaint Analysis", "Threat Intelligence", "Chat Analysis"]
  },
  {
    name: "Speech AI",
    icon: Mic,
    color: "#7B2EFF",
    description: "Converts voice into actionable intelligence.",
    useCases: ["Scam Call Detection", "Voice Transcription", "Speaker Analysis", "Emotion Detection"]
  },
  {
    name: "Computer Vision",
    icon: Eye,
    color: "#14F195",
    description: "Understands visual information.",
    useCases: ["Fake Currency Detection", "Document Verification", "Face Detection", "CCTV Analysis"]
  },
  {
    name: "Large Language Models",
    icon: Bot,
    color: "#00F5FF",
    description: "Reason over complex cyber investigations.",
    useCases: ["AI Assistant", "Investigation Reports", "Citizen Support", "Threat Explanation"]
  },
  {
    name: "RAG",
    icon: FileSearch,
    color: "#7B2EFF",
    description: "Provides factual responses from trusted documents.",
    useCases: ["RBI Guidelines", "CERT-In Advisories", "Cyber Laws", "Fraud SOPs"]
  },
  {
    name: "LangChain",
    icon: Link,
    color: "#14F195",
    description: "Builds intelligent AI workflows.",
    useCases: ["Multi-Agent Systems", "Tool Calling", "RAG Pipelines", "Workflow Automation"]
  },
  {
    name: "Vector Database",
    icon: Database,
    color: "#00F5FF",
    description: "Stores semantic embeddings for intelligent retrieval.",
    useCases: ["Fast Search", "Document Matching", "Similar Scam Detection", "Knowledge Retrieval"]
  },
  {
    name: "YOLO",
    icon: Focus,
    color: "#7B2EFF",
    description: "Real-time object detection.",
    useCases: ["Fake Currency Detection", "Identity Verification", "CCTV Monitoring", "Suspicious Object Detection"]
  },
  {
    name: "Whisper",
    icon: AudioWaveform,
    color: "#14F195",
    description: "Speech-to-text AI.",
    useCases: ["Scam Call Transcription", "Voice Logs", "Audio Intelligence", "Investigation Support"]
  }
];

export const workflowPipeline = [
  "Voice", "Whisper", "NLP", "LLM", "RAG", 
  "LangChain", "Threat Detection", "Decision Engine", "Citizen Safety"
];
