import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { setAmbientVolume, playClick, playAchievement } from '../utils/sound';

const LETTER_PARAGRAPHS = [
  "Dearest Aesha,",
  "Happy 23rd Birthday! 🎂✨",
  "If friendship was a software application, ours would have compiled successfully on day one without a single compiler error. You are, without a doubt, the most reliable, empathetic, and laughter-inducing framework in my life.",
  "Looking back at our timeline, from coffee shop talks to late-night overthinking sessions, I realize how incredibly lucky I am to have a best friend who shares the exact same sarcastic humor and chaotic energy. You make life feel lighter, warmer, and so much funnier.",
  "No matter how busy life gets, or what bugs we have to debug in our personal lives, know that I am always in your corner, cheering you on. You are capable of accomplishing anything you set your mind to, and I can't wait to see you conquer this next year.",
  "Thank you for the inside jokes, the memes, the quiet beach talks, and simply for being you.",
  "With all my love and gratitude,",
  "Your Best Friend ❤️"
];

export function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);

  const handleOpenEnvelope = () => {
    playClick();
    setIsOpen(true);
    
    // Soften ambient music volume for an emotional atmosphere
    setAmbientVolume(0.12);

    // Slowly reveal lines
    setTimeout(() => {
      playAchievement();
    }, 800);
  };

  // Line-by-line typewriter timing
  useEffect(() => {
    if (!isOpen) return;
    if (revealedCount >= LETTER_PARAGRAPHS.length) return;

    const timer = setTimeout(() => {
      setRevealedCount(prev => prev + 1);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isOpen, revealedCount]);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#120f1c] to-[#0c0a0f] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      
      {/* Background Soft Purple Glow */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-3xl animate-glow" />

      {/* Title */}
      <div className="text-center mb-10 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha OS v23.0 • The Core Module
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight mt-1">
          A Personal Letter
        </h2>
        <p className="text-xs text-gray-400 mt-2 max-w-md mx-auto">
          Click the envelope below to open the heartfelt letter written specifically for your birthday.
        </p>
      </div>

      {/* 3D Envelope Container */}
      <div className="w-full max-w-xl flex flex-col items-center justify-center relative min-h-[400px] z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Envelope Sealed */
            <motion.div
              key="envelope"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={handleOpenEnvelope}
              className="w-72 h-52 md:w-80 md:h-56 bg-gradient-to-br from-pink-400 to-purple-600 rounded-2xl border border-white/20 shadow-2xl flex flex-col items-center justify-center cursor-pointer group hover:scale-[1.03] transition-transform active:scale-95"
            >
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-white fill-white/10" />
              </div>
              <p className="text-xs text-white font-bold font-heading uppercase tracking-widest mt-4">
                Open Letter
              </p>
              <span className="text-[9px] text-pink-200 mt-1 font-mono">Click to break seal</span>
            </motion.div>
          ) : (
            /* Unfolded Notebook Paper Letter */
            <motion.div
              key="letter"
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="w-full max-w-lg notebook-paper rounded-3xl text-left border border-gray-200/50 shadow-2xl overflow-hidden"
            >
              {/* Floating Heart Sticker top right */}
              <div className="absolute top-4 right-4 text-pink-500 animate-pulse">
                <Heart className="w-5 h-5 fill-pink-500" />
              </div>

              {/* Text content layout */}
              <div className="space-y-6 text-gray-800 text-sm md:text-base leading-relaxed">
                {LETTER_PARAGRAPHS.map((para, idx) => {
                  const isRevealed = idx < revealedCount;
                  const isSignature = idx >= LETTER_PARAGRAPHS.length - 2;

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0 }}
                      transition={{ duration: 1.2 }}
                      className={`${
                        isSignature
                          ? 'font-handwritten text-xl md:text-3xl text-pink-600 font-bold tracking-wide mt-4'
                          : ''
                      } ${idx === 0 ? 'font-bold text-base md:text-lg' : ''}`}
                    >
                      {isRevealed && para}
                    </motion.div>
                  );
                })}
              </div>

              {/* Floating close action button */}
              {revealedCount >= LETTER_PARAGRAPHS.length && (
                <button
                  onClick={() => {
                    playClick();
                    setIsOpen(false);
                    setRevealedCount(0);
                    // restore ambient volume
                    setAmbientVolume(0.5);
                  }}
                  className="mt-8 px-4 py-2 border border-gray-300 hover:bg-gray-100 font-bold font-heading rounded-full text-xs text-gray-500 transition-colors flex items-center justify-center mx-auto cursor-pointer"
                >
                  Seal Letter
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
export default BirthdayLetter;
