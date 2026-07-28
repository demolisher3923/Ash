import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playBoot, playClick } from '../utils/sound';

const BOOT_LOGS = [
  "Loading Friendship Database v22.0...",
  "Mounting memories partition...",
  "Loading happiness generator engine...",
  "Caching funny moments & inside jokes...",
  "Establishing secure connection to best friend network...",
  "Initializing birthday memory interface...",
  "Loading surprise interaction modules...",
  "Optimizing cinematic scroll controllers...",
  "Synchronizing heart rates & memory capsules...",
  "Aesha OS v22.0 compiled successfully."
];

export function LoadingScreen({ onEnter }) {
  const [progress, setProgress] = useState(0);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const logsContainerRef = useRef(null);

  // Auto-scroll logs
  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [currentLogIdx]);

  // Loading Counter Simulation
  useEffect(() => {
    let logTimer;
    let progressTimer;

    // Simulate logs changing
    const cycleLogs = () => {
      logTimer = setInterval(() => {
        setCurrentLogIdx(prev => {
          if (prev < BOOT_LOGS.length - 1) {
            return prev + 1;
          }
          clearInterval(logTimer);
          return prev;
        });
      }, 350);
    };

    // Simulate progress bar loading
    progressTimer = setInterval(() => {
      setProgress(prev => {
        const step = Math.floor(Math.random() * 8) + 2;
        const next = prev + step;
        if (next >= 100) {
          clearInterval(progressTimer);
          setIsDone(true);
          return 100;
        }
        return next;
      });
    }, 120);

    cycleLogs();

    return () => {
      clearInterval(logTimer);
      clearInterval(progressTimer);
    };
  }, []);

  const handleLaunch = () => {
    playBoot();
    setHasEntered(true);
    // Let fadeout animation complete before triggering layout state update
    setTimeout(() => {
      onEnter();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[500] bg-[#0c0a0f] flex flex-col items-center justify-center p-6"
        >
          {/* Futuristic Background Lights */}
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-glow [animation-delay:4s]" />

          <div className="w-full max-w-lg flex flex-col gap-6 relative">
            {/* Header OS Label */}
            <div className="flex justify-between items-center text-xs font-semibold text-gray-500 font-heading">
              <span>SYSTEM INITIALIZATION</span>
              <span>AESHA_OS_BOOT_LOG</span>
            </div>

            {/* Terminal Boot Log */}
            <div
              ref={logsContainerRef}
              className="h-44 glass rounded-2xl p-4 overflow-y-auto font-mono text-[10px] md:text-xs text-purple-300/80 space-y-1.5 border-white/5 scrollbar-thin select-none"
            >
              {BOOT_LOGS.slice(0, currentLogIdx + 1).map((log, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-pink-500/60 font-bold">&gt;&gt;</span>
                  <span className={idx === BOOT_LOGS.length - 1 ? "text-emerald-400 font-bold" : ""}>
                    {log}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress Bar & Percent Info */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between text-sm font-semibold font-heading">
                <span className="text-gray-300">
                  {isDone ? "Aesha OS Ready to Launch" : "Synchronizing Friendship Variables..."}
                </span>
                <span className="text-pink-400 font-bold">{progress}%</span>
              </div>

              {/* Bar */}
              <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-[2px]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Launch Overlay Action */}
            <div className="h-16 flex items-center justify-center">
              <AnimatePresence>
                {isDone && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <button
                      onClick={handleLaunch}
                      className="px-8 py-3.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-full font-bold font-heading text-sm shadow-2xl hover:scale-105 active:scale-95 hover:shadow-purple-500/20 hover:shadow-2xl border border-white/20 transition-all cursor-pointer"
                    >
                      Welcome Back, Aesha ❤️
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Core Footer */}
          <div className="absolute bottom-6 text-[10px] text-gray-600 font-mono select-none">
            AESHA OS v22.0 © 2026. ALL MEMORIES RESERVED.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export default LoadingScreen;
