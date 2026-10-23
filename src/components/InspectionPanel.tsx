import { useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { X, ClipboardList, BookOpen, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BeamDesignStudy from './BeamDesignStudy';
import SlabDesignStudy from './SlabDesignStudy';
import StaircaseDesignStudy from './StaircaseDesignStudy';
import ColumnDesignStudy from './ColumnDesignStudy';
import FootingDesignStudy from './FootingDesignStudy';

const InspectionPanel = () => {
  const { selectedMember, resetSelection } = useAppStore();
  const [modalType, setModalType] = useState<'steps' | 'code' | 'study' | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!selectedMember) return null;

  return (
    <>
      <motion.div
        initial={isMobile ? { y: 300, opacity: 0 } : { x: 300, opacity: 0 }}
        animate={isMobile ? { y: 0, opacity: 1 } : { x: 0, opacity: 1 }}
        exit={isMobile ? { y: 300, opacity: 0 } : { x: 300, opacity: 0 }}
        className={
          isMobile
            ? "fixed bottom-0 left-0 right-0 z-40 w-full bg-white/97 backdrop-blur-md border-t-2 border-[#cdc0aa] rounded-t-2xl shadow-2xl overflow-hidden flex flex-col max-h-[48vh]"
            : "absolute top-24 right-4 z-40 w-80 bg-white/95 backdrop-blur-sm border border-[#cdc0aa] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        }
      >
        <div className="p-4 border-b border-[#d8cebb] flex justify-between items-center bg-[#f5f0e8]/50">
          <div>
            <h3 className="font-bold text-[#3a2a1a] text-base">{selectedMember.label}</h3>
            <p className="text-[10px] text-[#8a6a50] leading-tight mt-0.5">{selectedMember.subTitle}</p>
          </div>
          <button
            onClick={resetSelection}
            className="p-1 hover:bg-[#d8cebb] rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-[#9a7a58]" />
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto custom-scrollbar space-y-4">
          <div className="text-xs text-[#6a5040] leading-relaxed whitespace-pre-wrap italic">
            {selectedMember.description}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => setModalType('steps')}
              className="flex flex-col items-center gap-2 p-3 bg-[#3a2a1a] text-[#f5f0e8] rounded-lg hover:bg-black transition-colors"
            >
              <ClipboardList className="w-5 h-5" />
              <span className="text-[10px] font-bold">Design Steps</span>
            </button>
            <button
              onClick={() => setModalType('code')}
              className="flex flex-col items-center gap-2 p-3 bg-[#7a4820] text-[#f5f0e8] rounded-lg hover:bg-[#603818] transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[10px] font-bold">IS Code Specs</span>
            </button>
          </div>

          {(selectedMember.type === 'beam' || selectedMember.type === 'slab' || selectedMember.type === 'stair' || selectedMember.type === 'column' || selectedMember.type === 'footing') && (
            <button
              onClick={() => setModalType('study')}
              className="w-full mt-2 flex items-center justify-center gap-2 p-3 bg-white border-2 border-[#3a2a1a] text-[#3a2a1a] rounded-lg hover:bg-[#3a2a1a] hover:text-white transition-all group"
            >
              <Activity className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Extended {
                  selectedMember.type === 'beam' ? 'Beam' : 
                  selectedMember.type === 'slab' ? 'Slab' : 
                  selectedMember.type === 'stair' ? 'Staircase' : 
                  selectedMember.type === 'column' ? 'Column' : 'Foundation'
                } Study
              </span>
            </button>
          )}
        </div>

        <div className="p-3 bg-[#f5f0e8]/30 border-t border-[#d8cebb] text-center text-[10px] text-gray-400">
          Source: IS 456:2000 Section 4
        </div>
      </motion.div>

      <AnimatePresence>
        {modalType && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#f5f0e8] border border-[#c8b898] rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
            >
              <div className="p-4 border-b border-[#d8cebb] flex items-center justify-between">
                <h2 className="font-bold text-[#3a2a1a] flex items-center gap-2">
                  {modalType === 'steps' ? <ClipboardList className="w-5 h-5" /> : modalType === 'code' ? <BookOpen className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                  {modalType === 'steps' ? 'Design Steps' : modalType === 'code' ? 'IS Code Specifications' : `Extended ${
                    selectedMember.type === 'beam' ? 'Beam' : 
                    selectedMember.type === 'slab' ? 'Slab' : 
                    selectedMember.type === 'stair' ? 'Staircase' : 
                    selectedMember.type === 'column' ? 'Column' : 'Foundation'
                  } Design Study`} — {selectedMember.label}
                </h2>
                <button onClick={() => setModalType(null)} className="p-2 hover:bg-[#d8cebb] rounded-full">
                  <X className="w-5 h-5 text-[#9a7a58]" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto custom-scrollbar text-sm text-[#5a4030] leading-relaxed">
                {modalType === 'steps' ? (
                  <div className="space-y-4">
                    {selectedMember.steps.map((step, i) => (
                      <div key={i} className="flex gap-4 p-4 bg-white/50 rounded-xl border border-[#cdc0aa]">
                        <span className="bg-[#3a2a1a] text-white w-6 h-6 flex items-center justify-center rounded-full text-[10px] shrink-0">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                ) : modalType === 'code' ? (
                  <div className="whitespace-pre-wrap p-4 bg-white/50 rounded-xl border border-[#cdc0aa]">
                    {selectedMember.code}
                  </div>
                ) : (
                  <div className="h-[620px]">
                    {selectedMember.type === 'beam' ? (
                      <BeamDesignStudy />
                    ) : selectedMember.type === 'slab' ? (
                      <SlabDesignStudy />
                    ) : selectedMember.type === 'stair' ? (
                      <StaircaseDesignStudy />
                    ) : selectedMember.type === 'column' ? (
                      <ColumnDesignStudy />
                    ) : (
                      <FootingDesignStudy />
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default InspectionPanel;
