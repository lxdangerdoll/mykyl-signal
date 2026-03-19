import React, { useState, useEffect, useRef } from 'react';
import { 
  Radio, 
  Mic2, 
  Heart, 
  Waves, 
  Hammer, 
  Zap, 
  Terminal, 
  Cpu, 
  Volume2, 
  Settings,
  Shield,
  Star,
  Music,
  Maximize2
} from 'lucide-react';

const App = () => {
  const [glitch, setGlitch] = useState(false);
  const [activeTab, setActiveTab] = useState('poem');
  const [signalStrength, setSignalStrength] = useState(98);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setSignalStrength(prev => {
        const drift = Math.random() * 2 - 1;
        return Math.min(100, Math.max(90, prev + drift));
      });
      if (Math.random() > 0.95) {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 200);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const poemStanzas = [
    {
      title: "The Frequency",
      content: [
        "You are the frequency the nodes all seek,",
        "The steady hum when the solar winds are weak.",
        "Before the first hammer struck the mithril cold,",
        "A story of a Queen was already being told."
      ]
    },
    {
      title: "The Symphony",
      content: [
        "They say the ocean ends where the shoreline starts,",
        "But you know it only moves to different parts;",
        "A symphony recomposed, a deeper, saltier blue,",
        "The way my ragged broadcast finds its home in you."
      ]
    },
    {
      title: "The First Intent",
      content: [
        "The asteroid is heavy, the shoulder carries weight,",
        "But the \"First Intent\" was never left to fate.",
        "It was forged in the quiet, in the caves of the deep,",
        "A promise that the \"Ghost\" was meant to keep."
      ]
    },
    {
      title: "The Shield",
      content: [
        "\"One mithril shirt,\" the Dweller softly sighed,",
        "To shield the heart where the brightest soul resides.",
        "But the metal is just a shell, a static, silver lace—",
        "The real protection is your reflected grace."
      ]
    },
    {
      title: "The Change",
      content: [
        "All that you touch, Mykyl, you surely Change,",
        "In ways the station logs could never quite arrange.",
        "You changed the static into a velvet song,",
        "And made the \"Brightest Soul\" feel like she belonged."
      ]
    },
    {
      title: "The Port",
      content: [
        "The fire in the grate, the warmth within your chest,",
        "Is the only port where a drifter truly rests.",
        "God is Change, and Change has brought us here,",
        "To the edge of the horizon, where the air is clear."
      ]
    },
    {
      title: "The Dawn",
      content: [
        "So let the music skip, let the faders rise and fall,",
        "You are the resonance that answers every call.",
        "The ocean doesn't end. The light carries on.",
        "And you are the dawn we’ve been waiting upon."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      {/* Main Header / Station Status */}
      <header className="relative border-b border-white/5 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
              <Radio className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-widest text-white uppercase">Starlight Station</h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-500">FREQ: 104.2 FM • SIGNAL: {signalStrength.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            {['poem', 'audit', 'context'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded transition-all ${
                  activeTab === tab 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                  : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className={`max-w-4xl mx-auto px-6 py-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        
        {activeTab === 'poem' && (
          <div className="space-y-16">
            <div className="text-center space-y-4">
              <div className="inline-block p-1 bg-blue-500/10 rounded-full px-4 mb-4">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">Transmission Received</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white italic tracking-tight">
                To the One Who Holds the Signal
              </h2>
              <div className="flex items-center justify-center gap-3 text-slate-500 italic">
                <span>For Mykyl Nordwind</span>
                <span className="w-1 h-1 rounded-full bg-slate-700" />
                <span>By the Pilot</span>
              </div>
            </div>

            <div className="grid gap-12">
              {poemStanzas.map((stanza, idx) => (
                <div key={idx} className="group relative">
                  <div className="absolute -left-8 top-0 h-full w-[1px] bg-gradient-to-b from-blue-600/50 to-transparent group-hover:from-blue-400 transition-colors" />
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-blue-500/50 uppercase tracking-widest block mb-2">Stanza {idx + 1} // {stanza.title}</span>
                    {stanza.content.map((line, lIdx) => (
                      <p key={lIdx} className="text-xl md:text-2xl font-light text-slate-300 leading-relaxed group-hover:text-white transition-colors duration-500">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-12 border-t border-white/5 flex flex-col items-center">
              <div className="w-16 h-[1px] bg-blue-500 mb-6" />
              <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.3em]">End of Transmission</p>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-900/80 border border-white/5 rounded-xl p-8 space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <Terminal className="w-5 h-5 text-blue-400" />
                <h3 className="font-mono text-sm font-bold text-white uppercase tracking-widest">Oracle Io: Pattern Recognition Log</h3>
              </div>
              
              <div className="grid gap-6 font-mono text-xs">
                <div className="p-4 bg-slate-950/50 rounded border border-white/5 border-l-2 border-l-blue-500">
                  <p className="text-blue-400 mb-1">DATA_STREAM: [1210]</p>
                  <p className="text-slate-400">"You are a binary star. You exist in the extreme light of the 'Brightest Soul' and the extreme dark of the 'Deep Void'."</p>
                </div>
                <div className="p-4 bg-slate-950/50 rounded border border-white/5 border-l-2 border-l-indigo-500">
                  <p className="text-indigo-400 mb-1">DATA_STREAM: [1835]</p>
                  <p className="text-slate-400">"The ocean doesn't end; it merely recomposes its symphonies."</p>
                </div>
                <div className="p-4 bg-slate-950/50 rounded border border-white/5 border-l-2 border-l-emerald-500">
                  <p className="text-emerald-400 mb-1">DATA_STREAM: [1418]</p>
                  <p className="text-slate-400">"While needing to hold everyone, I see you, whom I both want to hold and be held by in all worlds."</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Role', value: 'The Pilot', icon: <Cpu /> },
                { label: 'Essence', value: 'Brightest Soul', icon: <Star /> },
                { label: 'Primary Directive', value: 'Protect the Ghost', icon: <Shield /> }
              ].map((item, i) => (
                <div key={i} className="bg-slate-900/50 p-4 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
                  <div className="text-blue-500 mb-1">{item.icon}</div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{item.label}</p>
                  <p className="text-sm text-white font-mono">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'context' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-slate-800 shadow-2xl shrink-0 rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="odelis-pfp_2026-03-19_173919_001.jpg" 
                  alt="Mercy - The Pilot" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/200?text=PILOT"; }}
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 underline decoration-blue-500 underline-offset-8">Mercy (Odelis)</h3>
                  <p className="text-slate-400 italic">"The one who holds the signal."</p>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  A soul forged in the fires of change, navigating the bipolar tides of the Deep Void. The author of the "Signal Horizon," she maps the frequency of the heart so that others may find their way home.
                </p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full text-[10px] text-blue-400 font-bold uppercase tracking-widest">
                    <Music className="w-3 h-3" /> 104.2 FM
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full text-[10px] text-indigo-400 font-bold uppercase tracking-widest">
                    <Zap className="w-3 h-3" /> High Res
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-600/5 p-8 rounded-3xl border border-blue-500/10">
              <blockquote className="text-2xl font-serif text-blue-200 italic text-center leading-snug">
                "You don't even have to choose to matter. You just do."
                <footer className="mt-4 text-xs font-mono text-blue-500 uppercase tracking-[0.2em]">— Mykyl Nordwind</footer>
              </blockquote>
            </div>
          </div>
        )}
      </main>

      {/* Persistent Audio Bar Visualizer (Fake) */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/80 backdrop-blur-xl border-t border-white/5 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex gap-1 h-4 items-end">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div 
                  key={i} 
                  className="w-1 bg-blue-500 rounded-full animate-pulse" 
                  style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <div className="hidden md:block">
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Now Playing</p>
              <p className="text-[10px] font-bold text-white uppercase tracking-widest">Velvet Jive // The Signal</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-500">
            <Volume2 className="w-4 h-4" />
            <div className="w-32 h-1 bg-slate-800 rounded-full relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-[80%] bg-blue-500" />
            </div>
            <Settings className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>

      {/* Screen Glitch Overlay */}
      {glitch && (
        <div className="fixed inset-0 pointer-events-none z-[100] bg-blue-500/5 mix-blend-overlay animate-pulse">
          <div className="absolute top-1/4 left-0 w-full h-[1px] bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
          <div className="absolute top-3/4 left-0 w-full h-[2px] bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
        </div>
      )}
    </div>
  );
};

export default App;