export const sampleSuggestions = [
  { label: "Analyze RBI Cyber Circular", prompt: "Summarize the latest RBI guidelines on limiting customer liability in unauthorized electronic banking transactions." },
  { label: "Draft Financial Fraud FIR", prompt: "Draft a standard police complaint dossier report for an immediate UPI multi-staging phishing scam." },
  { label: "Digital Arrest Defense Checklist", prompt: "What are the active CERT-In protocols and defensive SOP steps a citizen should follow during a fake law enforcement call?" }
];

export const mockAiResponsePayload = {
  text: `### SECURE DISPATCH: RAG INTEL OVERVIEW

Based on **RBI Circular Section 6(b)** and recent **CERT-In Advisories**, here is the actionable incident validation playbook:

1. **Zero Customer Liability Window:** If a citizen reports unauthorized electronic transaction logs within **3 working days**, the zero-liability clause is triggered automatically.
2. **Immediate Freeze Vectors:** Banks must establish containment routes over suspect account nodes instantly upon receiving the forensic hash parameter token.

\`\`\`json
{
  "protocol": "BNS_SEC_43",
  "action": "FREEZE_RESERVE_HOLD",
  "target_vpa": "extortionist@vpa"
}
\`\`\`

Ensure you package all dynamic evidence arrays using absolute forensic hashing before routing reports directly to district cyber coordination cells.`,
  citations: ["RBI/2017-18/15 DBR.No.Leg.BC.78/09.07.005/2017-18", "CERT-In Cyber Incident Vulnerability Report v4.9"]
};
