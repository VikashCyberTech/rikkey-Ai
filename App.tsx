import React, { useState, useEffect, useRef } from 'react';
import { Message, MessageRole, FileItem, SystemState, GroundingChunk } from './types';
import { geminiService } from './services/geminiService';
import { VoiceVisualizer } from './components/VoiceVisualizer';
import { Terminal } from './components/Terminal';
import { 
  MicrophoneIcon, 
  PaperAirplaneIcon, 
  CpuChipIcon, 
  FolderIcon, 
  SpeakerWaveIcon, 
  SunIcon, 
  WifiIcon, 
  MusicalNoteIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  CameraIcon,
  XMarkIcon,
  DocumentIcon,
  GlobeAltIcon,
  CalculatorIcon,
  SparklesIcon,
  SignalIcon,
  BoltIcon,
  CommandLineIcon,
  BugAntIcon,
  EyeIcon,
  ClipboardDocumentCheckIcon
} from '@heroicons/react/24/outline';

// --- Constants ---
const getInitialFiles = (): FileItem[] => {
  const mem = localStorage.getItem('rikkey_memory');
  const memContent = mem ? `Persistent Memory Bank:\n${JSON.stringify(JSON.parse(mem), null, 2)}` : 'Neural pathways active. Memory empty.';

  return [
    { name: 'home', type: 'folder', path: '/home', children: [
      { name: 'documents', type: 'folder', path: '/home/documents', children: [
        { name: 'vikas_specs.txt', type: 'file', path: '/home/documents/vikas_specs.txt', content: 'Rikkey 5.0 Architect: VikasCyberTech\nCore: Gemini 2.5\nModules: Vision, Web Search, Memory' }
      ]},
      { name: 'exploits', type: 'folder', path: '/home/exploits', children: [] },
      { name: 'memory_dump.log', type: 'file', path: '/home/memory_dump.log', content: memContent }
    ]},
    { name: 'system', type: 'folder', path: '/system', children: [] }
  ];
};

const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const steps = [
      () => setStep(1),
      () => setStep(2),
      () => setStep(3),
      () => onComplete()
    ];
    
    steps.forEach((fn, i) => setTimeout(fn, 1000 * (i + 1)));
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center font-mono text-neon-blue bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
      <div className="relative">
        <div className="absolute -inset-1 bg-neon-blue rounded-lg blur opacity-30 animate-pulse"></div>
        <div className="relative text-5xl font-bold mb-4 tracking-tighter">RIKKEY OS <span className="text-white text-lg">RED TEAM</span></div>
      </div>
      <div className="text-sm text-gray-400 mb-8">ESTABLISHING SECURE ENCRYPTED UPLINK...</div>
      
      <div className="w-80 h-2 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
        <div 
          className="h-full bg-gradient-to-r from-red-600 via-neon-blue to-red-600 transition-all duration-1000 ease-linear shadow-[0_0_15px_#ff0000]"
          style={{ width: `${step * 33}%` }}
        />
      </div>
      <div className="mt-4 font-mono text-xs text-neon-purple animate-pulse">
        {step === 0 && "> INITIALIZING KERNEL..."}
        {step === 1 && "> LOADING OFFENSIVE SECURITY MODULES..."}
        {step === 2 && "> CONNECTING TO GLOBAL EXPLOIT DB..."}
        {step === 3 && "> SYSTEMS ONLINE. READY FOR TASKING."}
      </div>
      <div className="absolute bottom-10 text-[10px] text-gray-600">CREATED BY VIKASCYBERTECH</div>
    </div>
  );
};

// --- Code Block Component ---
const CodeBlock: React.FC<{ language: string; code: string }> = ({ language, code }) => {
    const [copied, setCopied] = useState(false);
  
    const handleCopy = () => {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
  
    return (
      <div className="my-4 rounded-lg overflow-hidden border border-gray-700 bg-[#1e1e1e] font-mono text-xs shadow-lg">
        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-gray-700">
          <span className="text-gray-400 uppercase font-bold">{language || 'CODE'}</span>
          <button 
            onClick={handleCopy} 
            className={`flex items-center space-x-1 ${copied ? 'text-green-400' : 'text-gray-400 hover:text-white'} transition-colors`}
          >
             <ClipboardDocumentCheckIcon className="w-4 h-4" />
             <span>{copied ? 'COPIED' : 'COPY'}</span>
          </button>
        </div>
        <div className="p-4 overflow-x-auto text-green-400">
          <pre>{code}</pre>
        </div>
      </div>
    );
};

// --- Message Parser ---
const ParsedMessage = ({ text }: { text: string }) => {
    const parts = text.split(/```(\w+)?\n([\s\S]*?)```/g);
    
    return (
      <div className="space-y-2">
        {parts.map((part, index) => {
          // If index % 3 === 0, it's text. 
          // If index % 3 === 1, it's language. 
          // If index % 3 === 2, it's code.
          if (index % 3 === 0) {
             if (!part.trim()) return null;
             return <p key={index} className="whitespace-pre-wrap">{part}</p>;
          }
          if (index % 3 === 1) return null; // Skip language tag, handled in next step
          
          const language = parts[index - 1] || '';
          return <CodeBlock key={index} language={language} code={part} />;
        })}
      </div>
    );
};

const App: React.FC = () => {
  const [booted, setBooted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: MessageRole.MODEL, text: 'Red Team System Online. Offensive protocols loaded. Bataiye, aaj kis target ka security audit ya penetration testing karna hai?', timestamp: new Date() }
  ]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [systemLogs, setSystemLogs] = useState<string[]>(['Kernel loaded successfully.']);
  const [cameraActive, setCameraActive] = useState(false);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  
  // Simulated System State
  const [systemState, setSystemState] = useState<SystemState>({
    volume: 65,
    brightness: 80,
    wifi: true,
    bluetooth: true,
    holographicMode: true, // Default to true for "Advance UI"
    isPlayingMusic: false,
    currentSong: null,
    isAuthenticated: false,
    userName: 'Guest',
    networkLatency: 24,
    isOnline: true
  });

  const [files, setFiles] = useState<FileItem[]>(getInitialFiles());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // --- Helpers ---
  const addLog = (log: string) => {
    setSystemLogs(prev => [...prev.slice(-49), log]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Network Simulation
  useEffect(() => {
     const interval = setInterval(() => {
         setSystemState(prev => ({
             ...prev,
             networkLatency: Math.floor(Math.random() * 30) + 10
         }));
     }, 2000);
     return () => clearInterval(interval);
  }, []);

  // --- Voice Loading Logic ---
  useEffect(() => {
    const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
            setAvailableVoices(voices);
            addLog(`Audio Driver: Loaded ${voices.length} voice profiles.`);
        }
    };
    
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const speakText = (text: string) => {
    window.speechSynthesis.cancel(); 

    // Filter out code blocks for speech
    const cleanText = text.replace(/```[\s\S]*?```/g, "Code block generated.");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    let preferredVoice = availableVoices.find(v => v.name.includes('Google हिन्दी') || v.name.includes('Google Hindi'));
    if (!preferredVoice) {
        preferredVoice = availableVoices.find(v => v.name.includes('Zira') || v.name.includes('Samantha') || v.name.toLowerCase().includes('female'));
    }

    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }

    utterance.pitch = 1.0; 
    utterance.rate = 1.0;
    utterance.volume = 1.0;

    window.speechSynthesis.speak(utterance);
  };

  // --- Initial Gemini Setup ---
  useEffect(() => {
    if (booted) {
      try {
        geminiService.startChat(systemState);
        addLog('Gemini 2.5 Core: Connected via Encrypted Tunnel');
        setTimeout(() => speakText(messages[0].text), 1000);
      } catch (e) {
        addLog('Gemini Core: Connection Failed');
      }
    }
  }, [booted]);

  // --- Camera Logic ---
  const startCamera = async () => {
    try {
      setCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      addLog('Visual Sensor: Activated');
    } catch (err) {
      addLog('Visual Sensor: Access Denied');
      setCameraActive(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setPendingImage(dataUrl);
      stopCamera();
      addLog('Image captured to buffer.');
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    setCameraActive(false);
  };

  const clearImage = () => setPendingImage(null);

  // --- Tool Implementations ---
  const handleControlSystem = async (args: any) => {
    addLog(`SYS_CTRL: ${JSON.stringify(args)}`);
    setSystemState(prev => {
      const newState = { ...prev };
      if (args.volume !== undefined) newState.volume = args.volume;
      if (args.brightness !== undefined) newState.brightness = args.brightness;
      if (args.wifi !== undefined) newState.wifi = args.wifi;
      if (args.holographicMode !== undefined) newState.holographicMode = args.holographicMode;
      if (args.playMusic !== undefined) {
        newState.isPlayingMusic = args.playMusic;
        if (args.playMusic && args.songName) newState.currentSong = args.songName;
        if (!args.playMusic) newState.currentSong = null;
      }
      return newState;
    });
    return "Hardware parameters adjusted successfully.";
  };

  const handleFileOperation = async (args: any) => {
    addLog(`FS_OP: ${args.operation} -> ${args.path}`);
    if (args.operation === 'list') {
        return JSON.stringify(files);
    }
    if (args.operation === 'create_file') {
        setFiles(prev => {
            const newFiles = [...prev];
            const home = newFiles.find(f => f.name === 'home');
            if (home && home.children) {
                home.children.push({
                    name: args.path.split('/').pop() || 'newfile',
                    type: 'file',
                    path: args.path,
                    content: args.content || ''
                });
            }
            return newFiles;
        });
        return `File created: ${args.path}`;
    }
    if (args.operation === 'delete') {
        return `File deleted: ${args.path} (Simulated)`;
    }
    return `FS Task ${args.operation} queued.`;
  };

  const handleIdentity = async (args: any) => {
    addLog(`SEC_CORE: ${args.action.toUpperCase()} Protocol Initiated`);
    await new Promise(r => setTimeout(r, 1500));
    if (args.action === 'verify') {
      setSystemState(prev => ({ ...prev, isAuthenticated: true, userName: 'VikasCyberTech Admin' }));
      return "Biometric Match: 99.9%. Welcome, Developer.";
    }
    return "Protocol Complete.";
  };

  // --- Message Handling ---
  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || inputText;
    if ((!textToSend.trim() && !pendingImage) || isProcessing) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      text: textToSend,
      timestamp: new Date(),
      image: pendingImage || undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setPendingImage(null); 
    setIsProcessing(true);
    addLog(`Sending Data Packet...`);

    try {
      const response = await geminiService.sendMessage(
        userMsg.text || (userMsg.image ? "Analyze this image." : ""), 
        userMsg.image,
        async (name, args) => {
          if (name === 'controlSystem') return await handleControlSystem(args);
          if (name === 'fileOperation') return await handleFileOperation(args);
          if (name === 'verifyIdentity') return await handleIdentity(args);
          return "Tool error: Unknown function signature.";
        }
      );

      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.MODEL,
        text: response.text,
        groundingChunks: response.groundingChunks,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, modelMsg]);
      addLog(`Data Received: ${response.groundingChunks ? 'WEB_SOURCE' : 'LOCAL_CACHE'}`);
      
      speakText(response.text);

    } catch (error) {
      addLog(`CRITICAL: ${error}`);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: MessageRole.SYSTEM, text: "Connection interruption.", timestamp: new Date() }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSendMessage();
  };

  const quickAction = (action: string) => {
      let prompt = "";
      switch(action) {
          case 'recon': prompt = "Target 'example.com' ke liye ek advanced Python Reconnaissance script likho jo subdomains aur open ports scan kare."; break;
          case 'vuln': prompt = "SQL Injection vulnerability kaise check karte hain? Ek educational Python script do jo vulnerability detect kare."; break;
          case 'phish': prompt = "Educational purpose ke liye ek Phishing awareness simulation ka Python code likho jo user se credentials le aur log kare (Localhost only)."; break;
          case 'payload': prompt = "Windows ke liye ek harmless PowerShell payload banao jo sirf 'Hello World' popup kare, for testing detection systems."; break;
      }
      handleSendMessage(prompt);
  };

  if (!booted) return <BootSequence onComplete={() => setBooted(true)} />;

  // Dynamic Theme Classes
  const bgClass = 'bg-[#050510]';
  const panelClass = systemState.holographicMode 
    ? 'bg-black/40 backdrop-blur-xl border-neon-blue/20 shadow-[0_0_40px_rgba(0,243,255,0.05)]' 
    : 'bg-[#0f0f1f] border-gray-800';

  return (
    <div className={`min-h-screen ${bgClass} text-gray-200 flex flex-col md:flex-row overflow-hidden font-sans relative`}>
      {/* Background Grid Animation */}
      {systemState.holographicMode && (
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
               style={{
                   backgroundImage: 'linear-gradient(rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.1) 1px, transparent 1px)',
                   backgroundSize: '40px 40px'
               }}
          />
      )}

      {/* LEFT PANEL: Chat Interface */}
      <div className="flex-1 flex flex-col relative h-screen md:h-auto md:w-2/3 border-r border-gray-800/50 z-10">
        
        {/* HUD Header */}
        <div className={`h-20 flex items-center px-6 border-b border-gray-800/50 justify-between ${systemState.holographicMode ? 'bg-black/60 backdrop-blur-md' : 'bg-panel-bg'}`}>
          <div className="flex items-center">
             <div className="relative mr-4">
                 <div className="absolute inset-0 bg-neon-blue blur-lg opacity-40 animate-pulse"></div>
                 <CpuChipIcon className="w-8 h-8 text-neon-blue relative z-10" />
             </div>
             <div>
               <h1 className="text-2xl font-black italic tracking-widest text-white">RIKKEY <span className="text-red-500 text-sm">RED TEAM</span></h1>
               <div className="flex items-center space-x-2 text-[9px] text-neon-blue font-mono tracking-widest">
                  <span className="animate-pulse text-red-500">● OFFENSIVE MODE</span>
                  <span>|</span>
                  <span>V.5.0</span>
                  <span>|</span>
                  <span>VIKASCYBERTECH</span>
               </div>
             </div>
          </div>

          {/* Network Visualizer */}
          <div className="hidden md:flex flex-col items-end font-mono text-xs">
              <div className="flex items-center text-neon-blue space-x-2 mb-1">
                  <span className="text-[10px] opacity-70">UPLINK</span>
                  <div className="flex space-x-0.5">
                      {[1,2,3,4].map(i => (
                          <div key={i} className={`w-1 h-3 bg-neon-blue ${systemState.isOnline ? 'animate-pulse' : 'opacity-20'}`} style={{animationDelay: `${i*0.1}s`}}></div>
                      ))}
                  </div>
              </div>
              <div className="text-gray-400 text-[10px]">LATENCY: {systemState.networkLatency}ms</div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth pb-32 scrollbar-thin scrollbar-thumb-neon-blue/20">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === MessageRole.USER ? 'items-end' : 'items-start'}`}>
              <div className="flex items-end max-w-[95%] md:max-w-[85%]">
                 {/* Avatar for Model */}
                 {msg.role !== MessageRole.USER && (
                     <div className="w-8 h-8 rounded-full bg-red-900/20 border border-red-500/50 flex items-center justify-center mr-3 mb-4 shadow-[0_0_10px_#ff0000]">
                         <BoltIcon className="w-4 h-4 text-red-500" />
                     </div>
                 )}
                 
                 <div 
                    className={`p-5 rounded-2xl relative overflow-hidden transition-all ${
                    msg.role === MessageRole.USER 
                        ? 'bg-gradient-to-br from-neon-blue/20 to-purple-500/10 border border-neon-blue/30 text-white rounded-tr-none' 
                        : 'bg-black/40 border border-gray-700/50 backdrop-blur-md text-gray-100 rounded-tl-none shadow-lg w-full'
                    }`}
                 >
                    {/* Image Display */}
                    {msg.image && (
                    <img src={msg.image} alt="User upload" className="max-w-xs rounded-lg mb-3 border border-gray-700" />
                    )}
                    
                    {/* Text & Code Rendering */}
                    <div className="text-sm leading-relaxed font-sans">
                        <ParsedMessage text={msg.text} />
                    </div>
                    
                    {/* Rich Grounding Cards */}
                    {msg.groundingChunks && msg.groundingChunks.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-white/10">
                            <div className="flex items-center text-neon-blue mb-3 text-xs tracking-widest font-bold">
                                <GlobeAltIcon className="w-3 h-3 mr-2 animate-spin-slow" />
                                INTEL SOURCES
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                                {msg.groundingChunks.map((chunk, i) => chunk.web?.uri && (
                                    <a 
                                        key={i} 
                                        href={chunk.web.uri} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center p-2 bg-black/40 hover:bg-neon-blue/10 border border-gray-800 hover:border-neon-blue/50 rounded-lg transition-all group"
                                    >
                                        <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center mr-3 group-hover:bg-neon-blue/20 text-xs font-bold text-gray-500 group-hover:text-neon-blue">
                                            {i+1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-xs font-bold text-gray-300 truncate group-hover:text-white">{chunk.web.title}</div>
                                            <div className="text-[10px] text-gray-500 truncate">{new URL(chunk.web.uri).hostname}</div>
                                        </div>
                                        <div className="text-neon-blue opacity-0 group-hover:opacity-100 text-[10px]">OPEN &rarr;</div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                 </div>
              </div>
              <span className="text-[9px] opacity-30 mt-1 font-mono px-12">
                  {msg.role === MessageRole.USER ? 'YOU' : 'RED TEAM CORE'} • {msg.timestamp.toLocaleTimeString()}
              </span>
            </div>
          ))}
          
          {/* Processing Indicator */}
          {isProcessing && (
              <div className="flex items-center space-x-2 text-neon-blue text-xs font-mono animate-pulse pl-12">
                  <div className="w-2 h-2 bg-neon-blue rounded-full"></div>
                  <span>GENERATING EXPLOIT DATA...</span>
              </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Camera Overlay */}
        {cameraActive && (
          <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center backdrop-blur-sm">
            <div className="relative">
                <video ref={videoRef} autoPlay playsInline className="w-full max-w-lg rounded-lg border-2 border-neon-blue shadow-[0_0_50px_#00f3ff]" />
                <div className="absolute inset-0 border-[40px] border-black/50 pointer-events-none"></div>
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-neon-blue"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-neon-blue"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-neon-blue"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-neon-blue"></div>
            </div>
            <div className="flex gap-4 mt-8">
              <button onClick={captureImage} className="bg-neon-blue text-black px-8 py-3 rounded font-bold hover:bg-white transition tracking-widest text-sm">CAPTURE FRAME</button>
              <button onClick={stopCamera} className="bg-transparent border border-red-500 text-red-500 px-8 py-3 rounded font-bold hover:bg-red-500/20 transition tracking-widest text-sm">ABORT</button>
            </div>
          </div>
        )}

        {/* Pending Image Preview */}
        {pendingImage && (
          <div className="absolute bottom-24 left-6 z-30 bg-black/80 border border-neon-blue rounded-lg p-2 shadow-[0_0_20px_rgba(0,243,255,0.2)] flex items-start backdrop-blur">
             <img src={pendingImage} className="h-24 w-auto rounded" alt="Preview" />
             <button onClick={clearImage} className="ml-2 text-red-500 hover:text-white"><XMarkIcon className="w-5 h-5"/></button>
          </div>
        )}

        {/* Voice Visualizer */}
        {(isListening || isProcessing) && (
           <div className="absolute bottom-24 right-0 w-full px-12 pointer-events-none opacity-60">
              <VoiceVisualizer isActive={isListening} isThinking={isProcessing} />
           </div>
        )}

        {/* Input Bar */}
        <div className={`p-4 border-t border-gray-800/50 ${systemState.holographicMode ? 'bg-black/80' : 'bg-panel-bg'}`}>
          <div className="flex items-center space-x-4 max-w-5xl mx-auto">
            <button 
              onClick={startCamera}
              className="p-3 text-neon-purple rounded-xl border border-gray-800 hover:border-neon-purple/50 hover:bg-neon-purple/10 transition-all"
            >
              <CameraIcon className="w-5 h-5" />
            </button>

            <button 
              onClick={() => setIsListening(!isListening)}
              className={`p-3 rounded-xl transition-all border ${isListening ? 'bg-red-500 text-white border-red-500 animate-pulse' : 'border-gray-800 text-neon-blue hover:border-neon-blue/50 hover:bg-neon-blue/10'}`}
            >
              <MicrophoneIcon className="w-5 h-5" />
            </button>
            
            <div className="flex-1 relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? "Listening..." : "Execute command (e.g. 'Write a Python port scanner')"}
                className="relative w-full bg-black border border-gray-800 rounded-xl py-4 px-6 focus:outline-none focus:border-neon-blue/50 text-gray-200 placeholder-gray-600 transition-all font-mono text-sm"
                disabled={isProcessing}
              />
            </div>
            
            <button 
              onClick={() => handleSendMessage()}
              disabled={isProcessing || (!inputText.trim() && !pendingImage)}
              className="p-4 bg-neon-blue text-black rounded-xl hover:bg-white hover:scale-105 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(0,243,255,0.4)]"
            >
              <PaperAirplaneIcon className="w-5 h-5 transform -rotate-45" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: System Dashboard */}
      <div className={`w-full md:w-[350px] p-6 flex flex-col space-y-6 border-l border-gray-800/50 overflow-y-auto h-[300px] md:h-auto z-20 ${panelClass}`}>
        
        {/* User Identity Card */}
        <div className="relative rounded-2xl p-6 border border-gray-700/50 overflow-hidden bg-gradient-to-b from-gray-800/50 to-black/50">
          <div className="flex items-center space-x-4 relative z-10">
             <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${systemState.isAuthenticated ? 'border-neon-blue shadow-[0_0_10px_#00f3ff]' : 'border-red-500'}`}>
                {systemState.isAuthenticated ? <ShieldCheckIcon className="w-6 h-6 text-neon-blue" /> : <LockClosedIcon className="w-6 h-6 text-red-500" />}
             </div>
             <div>
                <div className="text-white font-bold tracking-wider">{systemState.userName}</div>
                <div className="text-[10px] text-gray-400 font-mono">ID: 8473-X92 • ADMIN</div>
             </div>
          </div>
          {/* Scanning effect */}
          <div className="absolute top-0 left-0 w-full h-1 bg-neon-blue/50 blur-sm animate-[scan_3s_ease-in-out_infinite]"></div>
        </div>

        {/* RED TEAM TOOLKIT */}
        <div className="space-y-4">
           <h3 className="text-[10px] font-mono text-red-500 uppercase tracking-widest border-b border-red-900/30 pb-2 flex items-center">
             <CommandLineIcon className="w-3 h-3 mr-2" />
             Red Team Toolkit
           </h3>
           <div className="grid grid-cols-2 gap-2">
              <button onClick={() => quickAction('recon')} className="p-3 bg-red-900/10 border border-red-500/30 hover:bg-red-500/20 rounded flex flex-col items-center justify-center text-xs text-red-400 hover:text-white transition-all">
                  <EyeIcon className="w-5 h-5 mb-1" />
                  RECONNAISSANCE
              </button>
              <button onClick={() => quickAction('vuln')} className="p-3 bg-red-900/10 border border-red-500/30 hover:bg-red-500/20 rounded flex flex-col items-center justify-center text-xs text-red-400 hover:text-white transition-all">
                  <BugAntIcon className="w-5 h-5 mb-1" />
                  VULN SCANNER
              </button>
              <button onClick={() => quickAction('phish')} className="p-3 bg-red-900/10 border border-red-500/30 hover:bg-red-500/20 rounded flex flex-col items-center justify-center text-xs text-red-400 hover:text-white transition-all">
                  <GlobeAltIcon className="w-5 h-5 mb-1" />
                  PHISHING SIM
              </button>
              <button onClick={() => quickAction('payload')} className="p-3 bg-red-900/10 border border-red-500/30 hover:bg-red-500/20 rounded flex flex-col items-center justify-center text-xs text-red-400 hover:text-white transition-all">
                  <BoltIcon className="w-5 h-5 mb-1" />
                  GEN PAYLOAD
              </button>
           </div>
        </div>

        {/* Hardware Status */}
        <div className="space-y-4">
           <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest border-b border-gray-800 pb-2">Hardware</h3>
           
           {/* Volume */}
           <div className="bg-black/40 p-3 rounded-lg border border-gray-800">
             <div className="flex justify-between text-xs text-gray-400 mb-2">
               <span className="flex items-center"><SpeakerWaveIcon className="w-3 h-3 mr-2 text-purple-400"/> Audio</span>
               <span className="font-mono text-purple-400">{systemState.volume}%</span>
             </div>
             <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 shadow-[0_0_10px_#a855f7]" style={{ width: `${systemState.volume}%` }}></div>
             </div>
           </div>

           {/* Brightness */}
           <div className="bg-black/40 p-3 rounded-lg border border-gray-800">
             <div className="flex justify-between text-xs text-gray-400 mb-2">
               <span className="flex items-center"><SunIcon className="w-3 h-3 mr-2 text-yellow-400"/> Display</span>
               <span className="font-mono text-yellow-400">{systemState.brightness}%</span>
             </div>
             <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 shadow-[0_0_10px_#facc15]" style={{ width: `${systemState.brightness}%` }}></div>
             </div>
           </div>
        </div>

        {/* Connectivity Grid */}
        <div className="grid grid-cols-2 gap-3">
             <div className={`p-3 rounded-lg border flex flex-col items-center justify-center space-y-2 transition-all ${systemState.wifi ? 'bg-neon-blue/10 border-neon-blue/30 text-neon-blue' : 'bg-black border-gray-800 text-gray-600'}`}>
                <WifiIcon className="w-5 h-5" />
                <span className="text-[10px] font-bold">WIFI: ON</span>
             </div>
             <div className={`p-3 rounded-lg border flex flex-col items-center justify-center space-y-2 transition-all ${systemState.isOnline ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-black border-gray-800 text-gray-600'}`}>
                <SignalIcon className="w-5 h-5" />
                <span className="text-[10px] font-bold">NET: LIVE</span>
             </div>
        </div>

        {/* Memory/File System */}
        <div className="flex-1 bg-black/40 rounded-xl border border-gray-800/50 p-4 flex flex-col min-h-[200px]">
           <h3 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-4">Neural File System</h3>
           <div className="space-y-2 overflow-y-auto flex-1 text-xs font-mono">
              {files[0].children?.map((item, idx) => (
                <div key={idx} className="flex items-center text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded cursor-pointer transition">
                  {item.type === 'folder' ? (
                     <FolderIcon className="w-4 h-4 mr-2 text-yellow-600" />
                  ) : (
                     <DocumentIcon className="w-4 h-4 mr-2 text-blue-400" />
                  )}
                  {item.name}
                </div>
              ))}
           </div>
        </div>

        {/* Terminal */}
        <Terminal logs={systemLogs} />
        
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default App;