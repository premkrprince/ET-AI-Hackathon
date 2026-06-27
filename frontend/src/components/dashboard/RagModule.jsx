import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Send, Paperclip, Mic, Volume2, Copy, Download, Terminal, CornerDownLeft, Sparkles, Check } from 'lucide-react';
import { sampleSuggestions, mockAiResponsePayload } from '../../utils/ragData';

export default function RagModule() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Systems online. I am your RAG Knowledge Co-Pilot. Ingest files or query national legal directives, RBI compliance protocols, or threat signatures below.", citations: [] }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulated RAG Ingestion & Token Streaming Loop
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: mockAiResponsePayload.text,
        citations: mockAiResponsePayload.citations
      }]);
    }, 2000);
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSpeak = (text) => {
    const cleanText = text.replace(/[`#*\[\]]/g, ''); // Strip markdown syntax characters cleanly
    const utterance = new SpeechSynthesisUtterance(cleanText);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full h-[calc(100vh-140px)] flex flex-col font-['Inter'] relative z-10 text-white bg-[#050816]/30 border border-white/10 rounded-2xl overflow-hidden">
      
      {/* Top HUD Identification Bar */}
      <div className="p-4 bg-[#0B1120]/60 backdrop-blur-md border-b border-white/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#00F5FF]/10 border border-[#00F5FF]/30 flex items-center justify-center text-[#00F5FF]">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-1.5">
              SentinelX Knowledge Core
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#14F195]" />
            </h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Semantic Database Search: RAG_VECTOR_ACTIVE // LLM V4.2</p>
          </div>
        </div>
        <button 
          onClick={() => alert("Compiling Chat Context Payload... Exporting Markdown Transcript...")}
          className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-colors"
          title="Export Conversation Record"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Center Main Scroll View Container */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar bg-gradient-to-b from-transparent to-black/10">
        {messages.length === 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-4 pt-8">
            <div className="text-center space-y-2">
              <Sparkles className="w-6 h-6 text-[#7B2EFF] mx-auto animate-bounce" />
              <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest">Accelerate SecOps Investigations</h3>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {sampleSuggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(sug.prompt)}
                  className="p-4 bg-[#0B1120]/40 border border-white/5 hover:border-[#00F5FF]/30 rounded-xl text-left text-xs transition-all duration-300 group hover:bg-[#0B1120]/60"
                >
                  <span className="text-white font-bold block mb-1 group-hover:text-[#00F5FF] transition-colors">{sug.label}</span>
                  <p className="text-gray-400 font-medium leading-relaxed">{sug.prompt}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {messages.map((msg, idx) => {
          const isAi = msg.role === 'assistant';
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 max-w-4xl ${isAi ? 'mx-auto w-full' : 'ml-auto flex-row-reverse'}`}
            >
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 text-xs font-mono ${
                isAi ? 'bg-[#00F5FF]/10 border-[#00F5FF]/20 text-[#00F5FF]' : 'bg-[#7B2EFF]/10 border-[#7B2EFF]/20 text-[#7B2EFF]'
              }`}>
                {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              <div className={`p-4 rounded-2xl border relative group/msg ${
                isAi ? 'bg-[#0B1120]/30 border-white/5 w-full' : 'bg-[#7B2EFF]/10 border-[#7B2EFF]/20 text-gray-200'
              }`}>
                {/* Text Markdown Formatting Mock Rendering Block */}
                <div className="text-xs font-sans leading-relaxed space-y-3 whitespace-pre-wrap">
                  {msg.text}
                </div>

                {/* Document Resource Citations Array Footer */}
                {isAi && msg.citations?.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5">
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block">Verified Database Citations:</span>
                    {msg.citations.map((cite, cIdx) => (
                      <div key={cIdx} className="text-[10px] font-mono text-[#14F195] bg-[#14F195]/5 border border-[#14F195]/10 px-2 py-0.5 rounded w-max max-w-full truncate">
                        [REF-{cIdx + 1}] {cite}
                      </div>
                    ))}
                  </div>
                )}

                {/* Inline Interaction Toolbar Utilities */}
                <div className="absolute top-3 right-3 hidden group-hover/msg:flex items-center gap-1.5 bg-[#050816] border border-white/10 rounded-lg p-1 shadow-md z-20">
                  <button onClick={() => handleCopy(msg.text, idx)} className="p-1.5 text-gray-400 hover:text-white transition-colors" title="Copy Output Token">
                    {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-[#14F195]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button onClick={() => handleSpeak(msg.text)} className="p-1.5 text-gray-400 hover:text-white transition-colors" title="Synthesize Voice Feedback Output">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}

        {isTyping && (
          <div className="flex gap-4 max-w-4xl mx-auto w-full">
            <div className="w-8 h-8 rounded-lg bg-[#00F5FF]/10 border border-[#00F5FF]/20 flex items-center justify-center text-[#00F5FF]">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-[#0B1120]/30 border border-white/5 flex items-center gap-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.span 
                  key={i} 
                  animate={{ opacity: [0.3, 1, 0.3] }} 
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} 
                  className="w-1.5 h-1.5 rounded-full bg-[#00F5FF]" 
                />
              ))}
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Bottom Command Input Dock Panel */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md border-t border-white/10 shrink-0">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(input); }}
          className="relative max-w-4xl mx-auto flex items-center bg-black/40 border border-white/10 rounded-xl focus-within:border-[#00F5FF]/50 transition-colors pl-3 pr-2 py-2"
        >
          <button type="button" onClick={() => alert("Launching Ingest File Vectorizer System...")} className="p-2 text-gray-500 hover:text-[#00F5FF] transition-colors" title="Attach Telemetry PDF / Text Dossiers">
            <Paperclip className="w-4 h-4" />
          </button>
          
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Query legal circular indices or audit logs (e.g., 'Analyze section 43')..."
            className="w-full bg-transparent border-none outline-none text-xs text-gray-200 placeholder-gray-600 px-3"
          />
          
          <div className="flex items-center gap-1">
            <button type="button" className="p-2 text-gray-500 hover:text-[#7B2EFF] transition-colors" title="Listen Continuous Voice Ingestion Capture">
              <Mic className="w-4 h-4" />
            </button>
            <button type="submit" disabled={!input.trim()} className="p-2 bg-[#00F5FF] disabled:bg-white/5 text-[#050816] disabled:text-gray-600 rounded-lg transition-all font-bold">
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
        <div className="max-w-4xl mx-auto flex justify-between text-[9px] font-mono text-gray-600 mt-2 px-1">
          <span>SECURE_ENCLAVE_CHANNEL // ACTIVE</span>
          <span className="flex items-center gap-1"><CornerDownLeft className="w-2.5 h-2.5" /> ENTER to execute dispatch</span>
        </div>
      </div>

    </div>
  );
}
