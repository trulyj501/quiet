
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thought } from '../types';
import { Wind, Plus } from 'lucide-react';

interface Props {
  onComplete: (thoughts: Thought[]) => void;
}

const Step1Emptying: React.FC<Props> = ({ onComplete }) => {
  const [inputValue, setInputValue] = useState('');
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    if (inputValue.trim()) {
      const newThought: Thought = {
        id: Math.random().toString(36).substr(2, 9),
        text: inputValue.trim(),
      };
      setThoughts(prev => [newThought, ...prev]);
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Check isComposing to prevent issue with Korean IME where the last character is duplicated or remains
    if (e.key === 'Enter') {
      if (e.nativeEvent.isComposing) return;
      handleAdd();
    }
  };

  // Background color brightens as thoughts increase
  const bgBrightness = Math.min(thoughts.length * 5, 10);
  const bgColor = `rgb(${253 - bgBrightness}, ${253 - bgBrightness}, ${253 - bgBrightness})`;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center justify-center w-full h-full p-8"
      style={{ backgroundColor: bgColor }}
    >
      <div className="max-w-md w-full text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <h2 className="text-2xl font-light text-slate-500 mb-2 font-serif">비우기</h2>
          <p className="text-xl font-medium text-slate-700">지금 당신을 무겁게 하는 생각은 무엇인가요?</p>
        </motion.div>

        <div className="relative group">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent border-b border-slate-300 py-4 text-center text-2xl focus:outline-none focus:border-slate-500 transition-colors placeholder-slate-300"
            placeholder="마음 속 짐을 적어보세요"
          />
          <button 
            onClick={handleAdd}
            className="absolute right-0 bottom-4 text-slate-400 group-hover:text-slate-600 transition-colors"
          >
            <Plus size={24} />
          </button>
        </div>

        <div className="h-64 overflow-hidden relative">
          <AnimatePresence>
            {thoughts.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1 - (i * 0.2), y: -i * 20, scale: 1 - (i * 0.05) }}
                exit={{ opacity: 0, y: -100, transition: { duration: 0.8 } }}
                className="absolute inset-x-0 mx-auto text-lg text-slate-400 font-light"
              >
                {t.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {thoughts.length > 0 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onComplete(thoughts)}
            className="mt-12 px-10 py-3 rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all flex items-center gap-2 mx-auto"
          >
            <Wind size={18} />
            충분히 내뱉었습니다
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default Step1Emptying;
