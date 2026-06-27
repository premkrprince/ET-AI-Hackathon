export const sampleCurrencyAnalysis = {
  serialNumber: "7AL 492015",
  denomination: "?2000",
  confidenceScore: 98.6,
  status: "COUNTERFEIT",
  ocrDetails: {
    extractedText: "RESERVE BANK OF INDIA // TWO THOUSAND RUPEES 7AL 492015",
    matchConfidence: "99.2%"
  },
  anomalies: [
    { id: 1, element: "Bleed Lines", issue: "Incorrect spacing interval (Micro-print blur)", severity: "CRITICAL" },
    { id: 2, element: "Latent Image", issue: "Refractive index fallback (Static opacity match)", severity: "HIGH" },
    { id: 3, element: "Devanagari Typography", issue: "Sub-pixel geometry alignment variance", severity: "LOW" }
  ],
  boundingBoxes: [
    { label: "Watermark Fail", top: "25%", left: "10%", width: "20%", height: "45%", color: "border-red-500" },
    { label: "Serial OCR", top: "75%", left: "65%", width: "30%", height: "15%", color: "border-[#00F5FF]" },
    { label: "Security Thread", top: "5%", left: "42%", width: "4%", height: "90%", color: "border-red-500" }
  ]
};
