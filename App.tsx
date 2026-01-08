
import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppStep, Thought, Reflection, VerseData } from './types';
import Step1Emptying from './components/Step1Emptying';
import Step2Staying from './components/Step2Staying';
import Step3Connecting from './components/Step3Connecting';
import Step4Afterglow from './components/Step4Afterglow';
import { fetchDailyVerse } from './services/geminiService';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.EMPTYING);
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [verse, setVerse] = useState<VerseData | null>(null);
  const [reflection, setReflection] = useState<Reflection | null>(null);
  const [history, setHistory] = useState<Reflection[]>([]);

  // Load verse on mount
  useEffect(() => {
    const loadVerse = async () => {
      const v = await fetchDailyVerse();
      setVerse(v);
    };
    loadVerse();
  }, []);

  const handleFinishEmptying = (finalThoughts: Thought[]) => {
    setThoughts(finalThoughts);
    setCurrentStep(AppStep.STAYING);
  };

  const handleFinishStaying = () => {
    setCurrentStep(AppStep.CONNECTING);
  };

  const handleFinishConnecting = (newReflection: Reflection) => {
    setReflection(newReflection);
    setHistory(prev => [newReflection, ...prev]);
    setCurrentStep(AppStep.AFTERGLOW);
  };

  const handleRestart = () => {
    setThoughts([]);
    setReflection(null);
    setCurrentStep(AppStep.EMPTYING);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#fdfdfd] text-slate-800">
      <AnimatePresence mode="wait">
        {currentStep === AppStep.EMPTYING && (
          <Step1Emptying 
            key="step1"
            onComplete={handleFinishEmptying} 
          />
        )}

        {currentStep === AppStep.STAYING && verse && (
          <Step2Staying 
            key="step2"
            verse={verse} 
            onComplete={handleFinishStaying} 
          />
        )}

        {currentStep === AppStep.CONNECTING && verse && (
          <Step3Connecting 
            key="step3"
            thoughts={thoughts}
            verse={verse}
            onComplete={handleFinishConnecting}
          />
        )}

        {currentStep === AppStep.AFTERGLOW && reflection && (
          <Step4Afterglow 
            key="step4"
            reflection={reflection}
            history={history}
            onRestart={handleRestart}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
