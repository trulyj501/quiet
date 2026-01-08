
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reflection } from '../types';
import { LayoutGrid, RefreshCw } from 'lucide-react';

interface Props {
  reflection: Reflection;
  history: Reflection[];
  onRestart: () => void;
}

const Step4Afterglow: React.FC<Props> = ({ reflection, history, onRestart }) => {
  const [showHistory, setShowHistory] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Initial 5-second silence for "Afterglow"
    const timer = setTimeout(() => {
      setIsFading(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative w-full h-full bg-[#fdfdfd] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {!showHistory ? (
          <motion.div
            key="afterglow-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-full p-8"
          >
             <motion.div
               animate={{ opacity: isFading ? 0.3 : 1 }}
               transition={{ duration: 3 }}
               className="text-center space-y-16 max-w-xl"
             >
                {/* Visual Arch Structure */}
                <div className="relative h-48 w-full flex items-center justify-center">
                   <motion.div
                     initial={{ pathLength: 0 }}
                     animate={{ pathLength: 1 }}
                     className="absolute"
                   >
                     <svg width="400" height="150" viewBox="0 0 400 150">
                        <path 
                          d="M 50,140 C 50,20 350,20 350,140" 
                          fill="none" 
                          stroke="#1e293b" 
                          strokeWidth="3" 
                        />
                     </svg>
                   </motion.div>
                   <div className="z-10 text-slate-800 font-medium tracking-wide">
                     오늘의 정렬
                   </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xl font-light text-slate-600">"{reflection.thought}"</p>
                  <p className="text-slate-300 font-serif">was connected with</p>
                  <p className="text-lg font-serif italic text-slate-500">"{reflection.verse.substring(0, 40)}..."</p>
                </div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 2 }}
                  className="text-slate-400 font-light italic"
                >
                  오늘 하루, 이 마음의 아치를 기억하세요.
                </motion.p>
             </motion.div>

             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isFading ? 1 : 0 }}
                className="absolute bottom-16 flex gap-8"
             >
                <button 
                  onClick={() => setShowHistory(true)}
                  className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors"
                >
                  <LayoutGrid size={18} />
                  영혼의 탑
                </button>
                <button 
                  onClick={onRestart}
                  className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors"
                >
                  <RefreshCw size={18} />
                  다시 비우기
                </button>
             </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="tower-view"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center h-full pt-24 pb-12 px-8"
          >
            <h2 className="text-2xl font-light text-slate-800 mb-12">영혼의 탑</h2>
            
            <div className="flex-1 w-full max-w-lg overflow-y-auto space-y-4 pr-2">
              {history.map((h, i) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-full bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-16 h-8 relative">
                     <svg viewBox="0 0 100 50">
                        <path d="M 10,45 C 10,10 90,10 90,45" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                     </svg>
                  </div>
                  <p className="text-sm font-medium text-slate-600">{h.thought}</p>
                  <p className="text-xs text-slate-400 font-serif italic">{new Date(h.timestamp).toLocaleDateString()}</p>
                </motion.div>
              ))}
            </div>

            <button 
              onClick={() => setShowHistory(false)}
              className="mt-12 text-slate-400 hover:text-slate-800 text-sm underline underline-offset-4"
            >
              닫기
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Step4Afterglow;
