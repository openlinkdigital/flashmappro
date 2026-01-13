import React, { useState, useEffect, useRef } from 'react';

// --- ICONS (Inline SVGs to remove external dependencies) ---
// Added default width/height as fallback
const IconBase = ({ children, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    width="24"
    height="24"
  >
    {children}
  </svg>
);

const Car = (p) => (
  <IconBase {...p}>
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </IconBase>
);
const Zap = (p) => (
  <IconBase {...p}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </IconBase>
);
const Activity = (p) => (
  <IconBase {...p}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </IconBase>
);
const Settings = (p) => (
  <IconBase {...p}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.35a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </IconBase>
);
const Terminal = (p) => (
  <IconBase {...p}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </IconBase>
);
const Cpu = (p) => (
  <IconBase {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="14" x2="23" y2="14" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="14" x2="4" y2="14" />
  </IconBase>
);
const AlertTriangle = (p) => (
  <IconBase {...p}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </IconBase>
);
const CheckCircle = (p) => (
  <IconBase {...p}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </IconBase>
);
const Download = (p) => (
  <IconBase {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </IconBase>
);
const Upload = (p) => (
  <IconBase {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </IconBase>
);
const Gauge = (p) => (
  <IconBase {...p}>
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </IconBase>
);
const Power = (p) => (
  <IconBase {...p}>
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
    <line x1="12" y1="2" x2="12" y2="12" />
  </IconBase>
);
const Info = (p) => (
  <IconBase {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </IconBase>
);
const Sparkles = (p) => (
  <IconBase {...p}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </IconBase>
);
const MessageSquare = (p) => (
  <IconBase {...p}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </IconBase>
);
const Send = (p) => (
  <IconBase {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </IconBase>
);
const X = (p) => (
  <IconBase {...p}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </IconBase>
);
const Loader = (p) => (
  <IconBase {...p}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </IconBase>
);

// --- MOCK DATABASE ---
const CAR_DATABASE = {
  Audi: {
    'A3 8V': {
      '1.8 TFSI': {
        stock: { bhp: 180, nm: 250 },
        stage1: { bhp: 220, nm: 320 },
        stage2: { bhp: 245, nm: 370 },
      },
      '2.0 TDI': {
        stock: { bhp: 150, nm: 340 },
        stage1: { bhp: 190, nm: 420 },
        stage2: { bhp: 205, nm: 450 },
      },
      S3: {
        stock: { bhp: 300, nm: 380 },
        stage1: { bhp: 360, nm: 480 },
        stage2: { bhp: 390, nm: 510 },
      },
    },
    'A4 B9': {
      '2.0 TFSI': {
        stock: { bhp: 190, nm: 320 },
        stage1: { bhp: 250, nm: 400 },
        stage2: { bhp: 270, nm: 440 },
      },
      '3.0 TDI': {
        stock: { bhp: 272, nm: 600 },
        stage1: { bhp: 320, nm: 700 },
        stage2: { bhp: 340, nm: 750 },
      },
    },
  },
  BMW: {
    '3 Series F30': {
      '320d': {
        stock: { bhp: 184, nm: 380 },
        stage1: { bhp: 225, nm: 460 },
        stage2: { bhp: 240, nm: 490 },
      },
      '328i': {
        stock: { bhp: 245, nm: 350 },
        stage1: { bhp: 290, nm: 440 },
        stage2: { bhp: 310, nm: 470 },
      },
      '335i': {
        stock: { bhp: 306, nm: 400 },
        stage1: { bhp: 360, nm: 520 },
        stage2: { bhp: 390, nm: 560 },
      },
    },
    'M4 F82': {
      Competition: {
        stock: { bhp: 450, nm: 550 },
        stage1: { bhp: 520, nm: 680 },
        stage2: { bhp: 560, nm: 740 },
      },
    },
  },
  Volkswagen: {
    'Golf MK7': {
      GTI: {
        stock: { bhp: 220, nm: 350 },
        stage1: { bhp: 300, nm: 450 },
        stage2: { bhp: 330, nm: 490 },
      },
      R: {
        stock: { bhp: 300, nm: 380 },
        stage1: { bhp: 360, nm: 480 },
        stage2: { bhp: 390, nm: 520 },
      },
      '2.0 TDI': {
        stock: { bhp: 150, nm: 340 },
        stage1: { bhp: 195, nm: 410 },
        stage2: { bhp: 210, nm: 440 },
      },
    },
  },
};

// --- GEMINI API HELPER ---
const callGemini = async (prompt, systemInstruction = '') => {
  const apiKey = ''; // Set by runtime environment
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: systemInstruction }] },
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    const data = await response.json();
    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      'No response generated.'
    );
  } catch (error) {
    console.error('Gemini API Failed:', error);
    return 'AI Service Unavailable. Please try again later.';
  }
};

// --- COMPONENTS ---

// 1. Simple Gauge Component
const StatCard = ({ title, value, unit, gain, color, icon: Icon }) => (
  <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center justify-between shadow-lg">
    <div>
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-white">{value}</h3>
        <span className="text-slate-500 text-sm">{unit}</span>
      </div>
      {gain > 0 && (
        <p className={`text-xs font-bold mt-1 ${color}`}>
          +{gain} {unit} Gain
        </p>
      )}
    </div>
    <div
      className={`p-3 rounded-full bg-opacity-20 ${color.replace(
        'text-',
        'bg-'
      )}`}
    >
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
  </div>
);

// 2. Dyno Graph Component
const DynoGraph = ({ vehicleData, activeStage }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Grid
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      let y = (height / 5) * i + 20;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    if (!vehicleData) return;

    // Helper to draw line
    const drawLine = (startVal, endVal, color, dash = []) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.setLineDash(dash);

      // Simple quadratic curve simulation for torque/power
      ctx.moveTo(0, height - 20); // 0 RPM

      // Mid range peak
      const peakX = width * 0.6;
      const peakY = height - (endVal / 600) * height; // Scaling factor

      // End RPM
      const endX = width;
      const endY = height - (endVal / 700) * height;

      ctx.quadraticCurveTo(peakX, peakY, endX, endY);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    // Draw Stock (Ghost)
    drawLine(0, vehicleData.stock.bhp, '#64748b', [5, 5]); // Slate-500

    // Draw Active
    const currentStats =
      vehicleData[activeStage.replace(' ', '').toLowerCase()];
    if (currentStats) {
      drawLine(0, currentStats.bhp, '#22c55e'); // Green-500
    }
  }, [vehicleData, activeStage]);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 h-full relative overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Activity className="w-4 h-4 text-green-500" />
          Dyno Simulation
        </h3>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-3 h-1 bg-slate-500 rounded-full border border-slate-400 border-dashed"></span>{' '}
            Stock
          </span>
          <span className="flex items-center gap-1 text-white">
            <span className="w-3 h-1 bg-green-500 rounded-full"></span> Tuned
          </span>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={400}
        height={200}
        className="w-full h-48"
      />
      <div className="flex justify-between text-slate-500 text-xs mt-2 px-1">
        <span>1000 RPM</span>
        <span>7000 RPM</span>
      </div>
    </div>
  );
};

// 3. Terminal/Log Component
const ConsoleLog = ({ logs }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div
      className="bg-slate-950 rounded-lg p-4 font-mono text-xs h-64 overflow-y-auto border border-slate-800 shadow-inner"
      ref={scrollRef}
    >
      {logs.length === 0 ? (
        <span className="text-slate-600">Waiting for ECU connection...</span>
      ) : (
        logs.map((log, i) => (
          <div
            key={i}
            className={`mb-1 ${
              log.type === 'error'
                ? 'text-red-500'
                : log.type === 'success'
                ? 'text-green-500'
                : 'text-slate-300'
            }`}
          >
            <span className="text-slate-600 mr-2">[{log.time}]</span>
            {log.msg}
          </div>
        ))
      )}
    </div>
  );
};

// 4. AI Chat Component
const AiChat = ({ carContext, onClose }) => {
  const [messages, setMessages] = useState([
    {
      role: 'model',
      text: `Hi! I'm your AI Tuning Expert. I see you're looking at the ${carContext.make} ${carContext.model} (${carContext.engine}). Ask me anything about reliability, hardware requirements, or driving feel!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const systemPrompt = `You are a professional automotive tuner and mechanic. 
    The user is looking at a: ${carContext.make} ${carContext.model} ${carContext.engine}.
    Current Stage: ${carContext.stage}.
    Be technical but accessible. Keep answers concise (under 3 sentences unless detailed explanation asked).
    Warn about safety if necessary. Use emojis sparingly.`;

    const responseText = await callGemini(input, systemPrompt);

    setMessages((prev) => [...prev, { role: 'model', text: responseText }]);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md h-[600px] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500/20 rounded-full">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="font-bold text-white">Ask the Tuner</h3>
              <p className="text-xs text-slate-400">Powered by Gemini AI</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white rounded-tr-sm'
                    : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-2 items-center">
                <Loader className="w-4 h-4 text-indigo-400 animate-spin" />
                <span className="text-xs text-slate-400">
                  Analyzing engine data...
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-slate-800 border-t border-slate-700 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="E.g. Is the clutch strong enough?"
            className="flex-1 bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-500"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white p-2 rounded-xl transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---
export default function CarRemappingApp() {
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedEngine, setSelectedEngine] = useState('');

  const [stage, setStage] = useState('Stock');
  const [flashProgress, setFlashProgress] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [logs, setLogs] = useState([]);
  const [ecuStatus, setEcuStatus] = useState('DISCONNECTED'); // DISCONNECTED, CONNECTED, WRITING, VERIFYING

  // AI States
  const [showAiChat, setShowAiChat] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // AUTOMATIC TAILWIND INJECTION & STYLE FIXES
  useEffect(() => {
    // 1. Immediate style fallback (Dark Mode background)
    // This makes it look "right" even before Tailwind loads
    document.body.style.backgroundColor = '#0f172a'; // slate-900
    document.body.style.color = '#cbd5e1'; // slate-300
    document.body.style.margin = '0';
    document.body.style.fontFamily = 'system-ui, -apple-system, sans-serif';

    // 2. Inject Tailwind CSS from CDN
    const existingScript = document.querySelector('script[src*="tailwindcss"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://cdn.tailwindcss.com';
      // Add a simple config to ensure specific colors used (like slate-950) are available
      script.onload = () => {
        if (window.tailwind) {
          window.tailwind.config = {
            theme: {
              extend: {
                colors: {
                  slate: {
                    900: '#0f172a',
                    950: '#020617',
                  },
                },
              },
            },
          };
        }
      };
      document.head.appendChild(script);
    }
  }, []);

  const vehicleData = selectedEngine
    ? CAR_DATABASE[selectedMake][selectedModel][selectedEngine]
    : null;

  // Helpers
  const addLog = (msg, type = 'info') => {
    const time = new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    setLogs((prev) => [...prev, { time, msg, type }]);
  };

  const resetSelection = () => {
    setSelectedModel('');
    setSelectedEngine('');
    setStage('Stock');
    setLogs([]);
    setFlashProgress(0);
    setEcuStatus('DISCONNECTED');
    setAiAnalysis(null);
  };

  // Generate AI Analysis
  const generateAiAnalysis = async () => {
    if (!vehicleData || isAnalyzing) return;
    setIsAnalyzing(true);
    setAiAnalysis(null);

    const prompt = `
      Act as an expert automotive engineer.
      Vehicle: ${selectedMake} ${selectedModel} ${selectedEngine}.
      Tuning Stage: ${stage}.
      
      Stock Stats: ${vehicleData.stock.bhp} BHP, ${vehicleData.stock.nm} Nm.
      New Stats: ${
        vehicleData[stage.replace(' ', '').toLowerCase()]?.bhp
      } BHP, ${vehicleData[stage.replace(' ', '').toLowerCase()]?.nm} Nm.

      Provide a 3 bullet point summary (keep it short):
      1. How the driving feel changes (throttle response, torque band).
      2. One specific mechanical concern or maintenance tip for this specific engine platform.
      3. A "Tuner's Verdict" rating (e.g., "Highly Recommended" or "Caution Advised") with a brief reason.
      
      Output formatting: Use plain text with bullet points.
    `;

    const result = await callGemini(prompt);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  // Simulation Logic
  const startFlash = async (targetStage) => {
    if (isFlashing || !vehicleData) return;
    if (targetStage === 'Stock' && stage === 'Stock') return;

    setIsFlashing(true);
    setFlashProgress(0);
    setLogs([]);
    setAiAnalysis(null); // Clear old analysis
    setEcuStatus('CONNECTING');

    const steps = [
      { msg: 'Initializing OBD-II Interface...', time: 800 },
      {
        msg: 'Protocol ISO 15765-4 CAN (11 bit ID, 500 Kbaud) identified.',
        time: 1500,
      },
      { msg: 'Security Access: Key granted.', time: 2200 },
      { msg: `Reading ECU Info: ${selectedMake} Bosch EDC17...`, time: 3000 },
      { msg: 'Backup created: backup_001.bin', time: 3500 },
      { msg: `Preparing ${targetStage} Map Data...`, time: 4200 },
      { msg: 'Erasing flash memory sector 4...', time: 5000 },
      { msg: 'Writing new map data...', time: 6000, action: 'write' },
      { msg: 'Verifying checksums...', time: 9000 },
      { msg: 'ECU Reset initiated.', time: 10000 },
      {
        msg: 'Process Complete. Ignition Cycle Required.',
        time: 11000,
        type: 'success',
      },
    ];

    let startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentStep = steps.find((s) => !s.done && elapsed > s.time);

      if (currentStep) {
        currentStep.done = true;
        addLog(currentStep.msg, currentStep.type);
        if (currentStep.msg.includes('Reading')) setEcuStatus('CONNECTED');
        if (currentStep.msg.includes('Writing')) setEcuStatus('WRITING');
        if (currentStep.msg.includes('Verifying')) setEcuStatus('VERIFYING');
      }

      if (elapsed < 11000) {
        setFlashProgress(Math.min((elapsed / 11000) * 100, 100));
      } else {
        clearInterval(interval);
        setFlashProgress(100);
        setIsFlashing(false);
        setStage(targetStage);
        setEcuStatus('CONNECTED');
      }
    }, 100);
  };

  const getStats = () => {
    if (!vehicleData) return { bhp: 0, nm: 0, gainBhp: 0, gainNm: 0 };
    const current = vehicleData[stage.replace(' ', '').toLowerCase()];
    const stock = vehicleData.stock;
    return {
      bhp: current.bhp,
      nm: current.nm,
      gainBhp: current.bhp - stock.bhp,
      gainNm: current.nm - stock.nm,
    };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-green-500 selection:text-slate-900 pb-10">
      {/* AI Chat Modal */}
      {showAiChat && (
        <AiChat
          carContext={{
            make: selectedMake,
            model: selectedModel,
            engine: selectedEngine,
            stage,
          }}
          onClose={() => setShowAiChat(false)}
        />
      )}

      {/* Header */}
      <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-2 rounded-lg text-slate-950">
              <Cpu className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              FlashMap<span className="text-green-500">Pro</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 text-sm px-3 py-1 rounded-full border ${
                ecuStatus === 'DISCONNECTED'
                  ? 'border-slate-700 bg-slate-800 text-slate-500'
                  : 'border-green-900 bg-green-900/20 text-green-400'
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  ecuStatus === 'DISCONNECTED'
                    ? 'bg-slate-500'
                    : 'bg-green-500 animate-pulse'
                }`}
              ></div>
              {ecuStatus}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Controls */}
        <div className="lg:col-span-4 space-y-6">
          {/* Vehicle Selector */}
          <section className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4 text-white">
              <Car className="w-5 h-5 text-green-500" />
              <h2 className="font-semibold">Vehicle Selection</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Make
                </label>
                <select
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-colors"
                  value={selectedMake}
                  onChange={(e) => {
                    setSelectedMake(e.target.value);
                    resetSelection();
                  }}
                  disabled={isFlashing}
                >
                  <option value="">Select Make</option>
                  {Object.keys(CAR_DATABASE).map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Model
                </label>
                <select
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none disabled:opacity-50"
                  value={selectedModel}
                  onChange={(e) => {
                    setSelectedModel(e.target.value);
                    setSelectedEngine('');
                    setStage('Stock');
                  }}
                  disabled={!selectedMake || isFlashing}
                >
                  <option value="">Select Model</option>
                  {selectedMake &&
                    Object.keys(CAR_DATABASE[selectedMake]).map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Engine / ECU
                </label>
                <select
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none disabled:opacity-50"
                  value={selectedEngine}
                  onChange={(e) => {
                    setSelectedEngine(e.target.value);
                    setStage('Stock');
                    addLog('Vehicle identified. Ready to scan.');
                    setEcuStatus('CONNECTED');
                  }}
                  disabled={!selectedModel || isFlashing}
                >
                  <option value="">Select Engine</option>
                  {selectedModel &&
                    Object.keys(CAR_DATABASE[selectedMake][selectedModel]).map(
                      (e) => (
                        <option key={e} value={e}>
                          {e}
                        </option>
                      )
                    )}
                </select>
              </div>
            </div>
          </section>

          {/* Tuning Options */}
          <section className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-4 text-white">
              <Settings className="w-5 h-5 text-green-500" />
              <h2 className="font-semibold">Map Configuration</h2>
            </div>

            <div className="space-y-3">
              {['Stock', 'Stage 1', 'Stage 2'].map((s) => (
                <button
                  key={s}
                  onClick={() => !isFlashing && startFlash(s)}
                  disabled={!selectedEngine || isFlashing || stage === s}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                    stage === s
                      ? 'bg-green-500/10 border-green-500 text-green-400 ring-1 ring-green-500'
                      : 'bg-slate-900 border-slate-700 hover:border-slate-500 text-slate-400'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <span className="font-medium">{s}</span>
                  {stage === s && <CheckCircle className="w-4 h-4" />}
                </button>
              ))}
            </div>

            {selectedEngine && (
              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg flex gap-3">
                <Info className="w-5 h-5 text-blue-400 shrink-0" />
                <p className="text-xs text-blue-300">
                  Stage 2 requires hardware modifications (Intake, Downpipe).
                  Ensure parts are installed before flashing.
                </p>
              </div>
            )}
          </section>

          {/* NEW: AI Assistant Card */}
          <section className="bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-500/30 rounded-xl p-5 shadow-lg">
            <div className="flex items-center gap-2 mb-3 text-white">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h2 className="font-semibold">AI Tuner Support</h2>
            </div>
            <p className="text-xs text-indigo-200 mb-4">
              Have questions about this engine or the reliability of this tune?
              Ask our AI expert.
            </p>
            <button
              onClick={() => setShowAiChat(true)}
              disabled={!selectedEngine}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:opacity-50 text-white p-3 rounded-lg flex items-center justify-center gap-2 transition-all font-medium text-sm shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              Ask the Tuner
            </button>
          </section>
        </div>

        {/* RIGHT COLUMN: Dashboard & Console */}
        <div className="lg:col-span-8 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StatCard
              title="Horsepower"
              value={stats.bhp}
              unit="BHP"
              gain={stats.gainBhp}
              color="text-green-400"
              icon={Power}
            />
            <StatCard
              title="Torque"
              value={stats.nm}
              unit="Nm"
              gain={stats.gainNm}
              color="text-blue-400"
              icon={Gauge}
            />
          </div>

          {/* Visualization */}
          <DynoGraph vehicleData={vehicleData} activeStage={stage} />

          {/* NEW: AI Tune Analysis */}
          {stage !== 'Stock' && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg transition-all animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <h2 className="font-semibold">Tune Analyst Report ✨</h2>
                </div>
                {!aiAnalysis && !isAnalyzing && (
                  <button
                    onClick={generateAiAnalysis}
                    className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" /> Generate Report
                  </button>
                )}
              </div>

              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center py-6 text-slate-400 gap-3">
                  <Loader className="w-6 h-6 animate-spin text-indigo-500" />
                  <span className="text-sm">
                    Analyzing map data with Gemini...
                  </span>
                </div>
              ) : aiAnalysis ? (
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {aiAnalysis}
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={generateAiAnalysis}
                      className="text-xs text-indigo-400 hover:text-indigo-300 underline"
                    >
                      Regenerate
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-slate-500 text-center py-4 bg-slate-900/30 rounded-lg border border-dashed border-slate-700">
                  Generate an AI report to see expected driving dynamics and
                  reliability concerns for this Stage{' '}
                  {stage.replace('Stage ', '')} tune.
                </div>
              )}
            </div>
          )}

          {/* Terminal / Flashing Progress */}
          <section className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg flex flex-col">
            <div className="bg-slate-950 p-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400">
                <Terminal className="w-4 h-4" />
                <span className="text-xs font-mono uppercase tracking-wider">
                  ECU Communication Log
                </span>
              </div>
              {isFlashing && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-400 animate-pulse">
                    FLASHING... DO NOT DISCONNECT
                  </span>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {isFlashing && (
              <div className="h-1 w-full bg-slate-900">
                <div
                  className="h-full bg-gradient-to-r from-green-600 to-green-400 transition-all duration-300 ease-out"
                  style={{ width: `${flashProgress}%` }}
                ></div>
              </div>
            )}

            <div className="p-4 bg-slate-900">
              <ConsoleLog logs={logs} />
            </div>

            <div className="p-3 bg-slate-950 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500">
              <div className="flex gap-4">
                <span className="flex items-center gap-1">
                  <Upload className="w-3 h-3" /> Write:{' '}
                  {isFlashing ? Math.round(flashProgress) + '%' : 'Ready'}
                </span>
                <span className="flex items-center gap-1">
                  <Download className="w-3 h-3" /> Read: Ready
                </span>
              </div>
              <span>Protocol: OBD-II CAN</span>
            </div>
          </section>

          {/* Legal Disclaimer */}
          <div className="flex gap-3 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg text-yellow-600/80 text-xs">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p>
              <strong>SIMULATION MODE:</strong> This is a demonstration
              interface. No actual connection to a vehicle is present. Real ECU
              remapping carries significant risks including engine damage and
              warranty voiding. Always use professional certified tools (Kess,
              Autotuner, bFlash) for actual vehicle tuning.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}