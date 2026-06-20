import { useState, useEffect } from 'react';
import Model3D from './components/Model3D';
import Textbook from './components/Textbook';
import InspectionPanel from './components/InspectionPanel';
import { useAppStore } from './store/useAppStore';
import { Info, MousePointer2, ZoomIn, Layers, BookOpen, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const LEGEND_ITEMS = [
  { color: '#d4ccbe', label: 'Column' },
  { color: '#cc2828', label: 'Vertical Rebar' },
  { color: '#28aa38', label: 'Lateral Ties' },
  { color: '#c88828', label: 'Beam' },
  { color: '#d49030', label: 'Floor Slab' },
  { color: '#a86820', label: 'Staircase' },
  { color: '#b8b0a0', label: 'Footing' },
];

const FILTERS = ['All', 'Footing', 'Column', 'Beam', 'Slab', 'Stair'];

export default function App() {
  const { activeFilter, setActiveFilter, selectedMember, isExploded, toggleExplode, resetAll } = useAppStore();
  const [isMobile, setIsMobile] = useState(false);
  const [isTextbookOpen, setIsTextbookOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-[#f0ebe0] overflow-hidden select-none">
      {/* 3D Canvas Background (Takes up 100vw x 100vh) */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Model3D />
      </div>

      {/* Floating Top-Left Header / Title Card */}
      <header className="absolute top-4 left-4 z-20 bg-[#fbf9f5]/90 border border-[#d8cebb] rounded-xl p-3 md:p-4 flex flex-col justify-start backdrop-blur-md max-w-[280px] md:max-w-xs shadow-md">
        <div className="flex items-center gap-2.5">
          {/* On Mobile, show a header toggle button for Textbook */}
          {isMobile && (
            <button
              onClick={() => setIsTextbookOpen(!isTextbookOpen)}
              className="p-2 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg hover:bg-black transition-all"
              title="Open Textbook"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          )}
          <div>
            <h1 className="text-xs md:text-sm font-bold text-[#3a2a1a] tracking-tight">
              RCC Building — 3D Structural Model
            </h1>
            <p className="text-[9px] text-[#9a7a58] font-bold tracking-wider uppercase mt-0.5 flex items-center gap-1">
              <Info className="w-2.5 h-2.5" /> IS 456:2000 Standard
            </p>
          </div>
        </div>
        <div className="hidden md:flex flex-col gap-1.5 mt-2.5 border-t border-[#d8cebb]/60 pt-2 text-[10px] text-[#8a6a50]">
          <span className="flex items-center gap-1.5">
            <MousePointer2 className="w-3 h-3 text-[#7a4820]" /> Drag to rotate / orbit scene
          </span>
          <span className="flex items-center gap-1.5">
            <ZoomIn className="w-3 h-3 text-[#7a4820]" /> Scroll to dynamic zoom view
          </span>
        </div>
      </header>

      {/* Desktop Floating Icon to toggle sidebar */}
      {!isMobile && (
        <button
          onClick={() => setIsTextbookOpen(!isTextbookOpen)}
          className="fixed top-36 left-4 z-30 flex items-center gap-2 p-3 bg-white/95 border border-[#cdc0aa] text-[#3a2a1a] rounded-full shadow-lg hover:bg-[#3a2a1a] hover:text-white transition-all duration-200 group active:scale-95 cursor-pointer"
          title="Toggle Textbook Panel"
        >
          <BookOpen className="w-5 h-5 text-[#7a4820] group-hover:text-inherit transition-colors" />
          <span className="text-xs font-bold tracking-tight pr-1">Read Textbook</span>
        </button>
      )}

      {/* Collapsible slide-in left drawer */}
      <aside
        className={`fixed top-0 left-0 h-screen w-screen z-50 shadow-2xl transition-transform duration-300 ease-in-out border-r border-[#d8cebb] backdrop-blur-md flex flex-col ${
          isTextbookOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          backgroundColor: 'rgba(248, 244, 238, 0.99)',
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Drawer Title Block */}
        <div className="border-b border-[#d8cebb] bg-[#f5f0e8]/50">
          <div className="max-w-4xl mx-auto w-full px-6 sm:px-10 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#7a4820]" />
              <span className="font-bold text-[#3a2a1a] text-base tracking-tight font-serif">Structural Textbook</span>
            </div>
            <button
              onClick={() => setIsTextbookOpen(false)}
              className="p-1.5 hover:bg-[#d8cebb] rounded-full transition-colors text-[#5a4030] cursor-pointer flex items-center justify-center"
              aria-label="Close textbook"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drawer Interactive Content */}
        <div className="flex-1 overflow-hidden">
          <Textbook />
        </div>
      </aside>

      {/* Dim overlay background when textbook is open (Mobile only dismissal) */}
      {isTextbookOpen && isMobile && (
        <div
          onClick={() => setIsTextbookOpen(false)}
          className="fixed inset-0 bg-black/30 z-45 transition-opacity duration-300"
        />
      )}

      {/* Floating Top-Right Controls widgets (UI buttons: filters, explode, reset) */}
      <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2.5 max-w-[calc(100vw-32px)]">
        {/* Filter Pills list */}
        <div className="bg-[#fbf9f5]/90 border border-[#cdc0aa] p-1.5 rounded-2xl md:rounded-full backdrop-blur-md shadow-md flex items-center gap-1 overflow-x-auto max-w-full custom-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1 text-[10px] md:text-xs font-bold rounded-full transition-all duration-150 whitespace-nowrap cursor-pointer ${
                activeFilter === f
                  ? 'bg-[#3a2a1a] text-[#f5f0e8]'
                  : 'text-[#6a4c2e] hover:bg-white/60 hover:text-[#3a2a1a]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Action controls (Explode & Reset) */}
        <div className="flex gap-2">
          <button
            onClick={toggleExplode}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg border shadow-md transition-all duration-205 cursor-pointer ${
              isExploded
                ? 'bg-[#cc2828] text-white border-[#cc2828] hover:bg-red-700'
                : 'bg-white/90 text-[#3a2a1a] border-[#cdc0aa] hover:bg-white'
            }`}
          >
            <span className="text-xs">{isExploded ? '🔗' : '💥'}</span>
            <span>{isExploded ? 'Assemble Model' : 'Explode View'}</span>
          </button>

          <button
            onClick={resetAll}
            className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg border border-[#cdc0aa] bg-white/90 text-[#3a2a1a] hover:bg-white shadow-md transition-all cursor-pointer"
          >
            <span>🔄</span>
            <span>Reset Model</span>
          </button>
        </div>
      </div>

      {/* Legend Widget Overlay */}
      <div className="absolute top-44 left-4 z-10 bg-[#fbf9f5]/85 p-3 rounded-xl border border-[#cdc0aa] backdrop-blur-sm shadow-md space-y-1.5 max-w-[125px] hidden sm:block">
         <h4 className="text-[9px] font-bold text-[#9a7a58] uppercase tracking-wider mb-1 border-b border-[#d8cebb] pb-1 flex items-center gap-1">
           <Layers className="w-3.5 h-3.5" /> Legend
         </h4>
         {LEGEND_ITEMS.map((item) => (
           <div key={item.label} className="flex items-center gap-1.5">
             <div
               className="w-2.5 h-2.5 rounded-sm border border-black/10 shrink-0"
               style={{ backgroundColor: item.color }}
             />
             <span className="text-[9px] text-[#5a4030] font-bold tracking-tight">{item.label}</span>
           </div>
         ))}
      </div>

      {/* Bottom hint Banner */}
      {!selectedMember && (
        <footer className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 bg-[#3a2a1a]/95 text-[#f5f0e8] px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2 whitespace-nowrap border border-[#6a543d]">
          <MousePointer2 className="w-3.5 h-3.5 text-[#e5d4bc] animate-pulse" />
          <span className="text-[9px] font-bold uppercase tracking-wider">Click any structural member to inspect details</span>
        </footer>
      )}

      {/* --- CORE SYSTEM SIGNATURE BY ALGHI --- */}
      <div className="absolute bottom-4 right-4 z-30 pointer-events-none select-none flex items-center gap-2.5 bg-slate-950/40 backdrop-blur-sm px-3 py-1.5 rounded-md border border-white/5 shadow-sm">
        {/* System Status Blinking Dot */}
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/75 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        </span>
        
        {/* Signature Text with Constant Blinking Pulse */}
        <span className="font-mono text-[11px] tracking-widest text-white/50 uppercase">
          <span className="text-white font-bold animate-[pulse_1.8s_infinite] tracking-wider">ALGHI</span>
        </span>
      </div>

      {/* Selected member overlay details slide-in Panel */}
      <AnimatePresence>
        <InspectionPanel />
      </AnimatePresence>
    </div>
  );
}
