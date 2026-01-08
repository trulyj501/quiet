
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thought, VerseData, Reflection } from '../types';
import { Link2 } from 'lucide-react';

interface Props {
  thoughts: Thought[];
  verse: VerseData;
  onComplete: (reflection: Reflection) => void;
}

const Step3Connecting: React.FC<Props> = ({ thoughts, verse, onComplete }) => {
  const [selectedThought, setSelectedThought] = useState<Thought | null>(null);
  const [reflectionText, setReflectionText] = useState('');
  const [isLinked, setIsLinked] = useState(false);

  const handleDrop = () => {
    setIsLinked(true);
    // Haptic simulation if available
    if (window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
  };

  const handleSubmit = () => {
    if (selectedThought && reflectionText.trim()) {
      onComplete({
        id: Math.random().toString(36).substr(2, 9),
        thought: selectedThought.text,
        verse: verse.text,
        note: reflectionText,
        timestamp: Date.now()
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col w-full h-full bg-white p-6 items-center justify-center overflow-hidden"
    >
      <div className="max-w-2xl w-full flex flex-col h-full space-y-8">
        <header className="text-center pt-8">
          <p className="text-xs tracking-widest text-slate-400 uppercase mb-2">연결하기</p>
          <h2 className="text-lg font-medium text-slate-600">당신의 고민을 말씀 위에 올려놓으세요</h2>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center relative">
          {/* The Verse Area (Target) */}
          <div className="relative w-full text-center p-12 border border-slate-50 rounded-[4rem] bg-slate-50/30 flex flex-col items-center justify-center min-h-[300px]">
            <AnimatePresence>
              {isLinked && (
                <motion.svg
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 300"
                >
                   <motion.path
                     d="M 50,250 C 50,100 350,100 350,250"
                     fill="transparent"
                     stroke="#cbd5e1"
                     strokeWidth="2"
                     strokeDasharray="5 5"
                   />
                </motion.svg>
              )}
            </AnimatePresence>

            <div className="z-10 px-8">
               <p className="text-xl font-serif text-slate-700 leading-relaxed italic">
                 "{verse.text}"
               </p>
               <p className="mt-4 text-sm text-slate-400">{verse.reference}</p>
            </div>

            {/* If linked, show the reflection input */}
            <AnimatePresence>
              {isLinked && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-12 w-full z-10"
                >
                  <textarea
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="오늘의 연결을 기록으로 남겨보세요..."
                    className="w-full h-32 bg-white border border-slate-200 rounded-2xl p-4 text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-300 transition-all resize-none shadow-sm"
                  />
                  <button
                    disabled={!reflectionText.trim()}
                    onClick={handleSubmit}
                    className={`mt-6 w-full py-4 rounded-xl font-medium transition-all ${
                      reflectionText.trim() 
                        ? 'bg-slate-800 text-white shadow-lg hover:bg-slate-700' 
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    마음의 아치 완성하기
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Draggable Thoughts */}
          <div className="mt-12 w-full">
            <AnimatePresence>
              {!isLinked && (
                <div className="flex flex-wrap justify-center gap-3">
                  {thoughts.map((t) => (
                    <motion.div
                      key={t.id}
                      drag
                      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                      dragElastic={0.8}
                      onDragEnd={(e, info) => {
                        // Very basic collision detection: if moved up significantly
                        if (info.point.y < window.innerHeight / 2) {
                          setSelectedThought(t);
                          handleDrop();
                        }
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileDrag={{ scale: 1.1, zIndex: 50, cursor: 'grabbing' }}
                      className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-600 shadow-sm cursor-grab active:cursor-grabbing flex items-center gap-2"
                    >
                      <div className="w-2 h-2 rounded-full bg-slate-200" />
                      {t.text}
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>
          
          {!isLinked && (
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="mt-8 text-slate-300 text-xs flex items-center gap-2"
             >
               <Link2 size={12} />
               고민을 들어 말씀 위로 올려보세요
             </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Step3Connecting;
