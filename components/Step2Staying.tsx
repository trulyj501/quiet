
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { VerseData } from '../types';
import { ArrowDown } from 'lucide-react';

interface Props {
  verse: VerseData;
  onComplete: () => void;
}

const Step2Staying: React.FC<Props> = ({ verse, onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  // Rhythmic resistance: we use a spring for a "viscous" feel
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 100,
  });

  // Splitting the verse text into parts for "slow reveal"
  const sentences = verse.text.split('. ').map(s => s.endsWith('.') ? s : s + '.');

  const [hasReachedBottom, setHasReachedBottom] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest > 0.98) setHasReachedBottom(true);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col w-full h-full bg-[#fafafa]"
    >
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-100 z-50">
        <motion.div 
          className="h-full bg-slate-300" 
          style={{ scaleX: smoothProgress, originX: 0 }} 
        />
      </div>

      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none' }}
      >
        {/* Intro Spacing */}
        <div className="h-[40vh] flex flex-col items-center justify-end pb-20 opacity-40">
           <p className="text-sm tracking-widest uppercase font-light">머물기</p>
           <motion.div 
             animate={{ y: [0, 5, 0] }} 
             transition={{ repeat: Infinity, duration: 2 }}
             className="mt-4"
           >
             <ArrowDown size={16} />
           </motion.div>
        </div>

        {sentences.map((sentence, idx) => (
           <div 
             key={idx}
             className="h-[80vh] flex items-center justify-center p-12 snap-center"
           >
             <SentenceView 
               text={sentence} 
               index={idx} 
               progress={smoothProgress} 
               total={sentences.length} 
             />
           </div>
        ))}

        <div className="h-[80vh] flex flex-col items-center justify-center p-12 snap-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center space-y-8"
          >
            <p className="text-lg font-serif italic text-slate-400">{verse.reference}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="px-10 py-3 rounded-full bg-slate-800 text-white font-light tracking-wide shadow-lg hover:bg-slate-700 transition-all"
            >
              말씀을 마음 깊이 담았습니다
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const SentenceView: React.FC<{ text: string, index: number, progress: any, total: number }> = ({ text, index, progress, total }) => {
  const start = index / total;
  const end = (index + 1) / total;
  
  const opacity = useTransform(progress, [start - 0.1, start, end - 0.05, end + 0.05], [0, 1, 1, 0.2]);
  const scale = useTransform(progress, [start - 0.1, start, end], [0.95, 1, 1.02]);
  const blur = useTransform(progress, [start - 0.1, start, end], ["4px", "0px", "0px"]);

  return (
    <motion.h1 
      style={{ opacity, scale, filter: `blur(${blur})` }}
      className="text-3xl md:text-4xl font-serif text-center leading-relaxed text-slate-800 max-w-2xl px-4"
    >
      {text}
    </motion.h1>
  );
};

export default Step2Staying;
