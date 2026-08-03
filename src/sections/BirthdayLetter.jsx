import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import { setAmbientVolume, playClick, playAchievement } from '../utils/sound';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';
import FadeContent from '../components/reactbits/FadeContent';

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

const LETTER_GIFS = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2hzaTRmc2N5N3N0NmdqN2Y0ZXh5d3owM2xwODJjdG8xYWVob2R0aCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MDJ9IbxxvDUQM/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHlna2JhaXdhM2N3eTF2cW5jMm9ydzExZWo4Z3Fsa3NsYWRjaG5sNyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l0HlBO7eyXzSZkJri/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGV4a2hpd2J5MnZmYnhhYnBoNnhiY2prY3RxdnY4YzB4MnJlcHZtdSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3oriO0OEd9QIDdllqo/giphy.gif'
];

const LETTER_STICKERS = [
  { gif: 0, top: '7%', left: '2.5%', rotate: -12, revealAfter: 2 },
  { gif: 1, top: '30%', right: '2.5%', rotate: 9, revealAfter: 4 },
  { gif: 2, bottom: '9%', right: '3%', rotate: -8, revealAfter: 6 }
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
    }, 450);
  };

  // Line-by-line typewriter timing
  useEffect(() => {
    if (!isOpen) return;
    if (revealedCount >= LETTER_PARAGRAPHS.length) return;

    const timer = setTimeout(() => {
      setRevealedCount(prev => prev + 1);
    }, 1200);

    return () => clearTimeout(timer);
  }, [isOpen, revealedCount]);

  return (
    <section className="relative min-h-screen bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.16),transparent_30%),linear-gradient(135deg,#140f1d_0%,#0c0a0f_60%,#09070d_100%)] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      <Aurora className="opacity-65" colorStops={['#f472b6', '#a855f7', '#38bdf8']} speed={0.7} intensity={0.4} />
      <Waves lineColor="#f472b6" waveSpeedX={0.006} waveSpeedY={0.003} waveAmpX={16} waveAmpY={8} xGap={12} yGap={34} className="opacity-50" />
      <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-pink-500/8 rounded-full blur-3xl" />
      <div className="absolute bottom-[8%] right-[8%] w-[280px] h-[280px] bg-purple-500/8 rounded-full blur-3xl" />

      {/* Title */}
      <FadeContent y={24} duration={0.6} className="text-center mb-10 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha OS v22.0 • The Core Module
        </span>
        <BlurText
          text="A Personal Letter"
          className="mt-1 text-3xl font-extrabold tracking-tight text-white md:text-5xl font-heading justify-center"
          delay={0.08}
          duration={0.8}
        />
        <p className="text-xs text-gray-300 mt-2 max-w-md mx-auto">
          <ShinyText text="Click the envelope below to open the heartfelt letter written specifically for your birthday." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
        </p>
      </FadeContent>


      {/* 3D Envelope Container */}
      <FadeContent y={40} duration={0.7} className="w-full max-w-xl flex flex-col items-center justify-center relative min-h-[400px] z-10">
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
              transition={{ type: 'spring', damping: 18, stiffness: 130 }}
              className="relative w-full max-w-4xl notebook-paper rounded-3xl text-left border border-gray-200/50 shadow-2xl overflow-hidden"
            >
              {/* Floating Heart Sticker top right */}
              <div className="absolute top-4 right-4 text-pink-500 animate-pulse">
                <Heart className="w-5 h-5 fill-pink-500" />
              </div>

              {/* Random sticker stamps */}
              {LETTER_STICKERS.map((sticker, idx) => {
                const isVisible = revealedCount >= sticker.revealAfter;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.85, rotate: sticker.rotate - 4 }}
                    animate={isVisible ? { opacity: 1, scale: 1, rotate: sticker.rotate } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="absolute z-20 w-20 h-20 md:w-24 md:h-24 rounded-md border-2 border-white/80 bg-white p-0.5 shadow-lg"
                    style={{
                      top: sticker.top,
                      left: sticker.left,
                      right: sticker.right,
                      bottom: sticker.bottom
                    }}
                  >
                    <img
                      src={LETTER_GIFS[sticker.gif]}
                      alt={`Replaceable sticker stamp ${idx + 1}`}
                      className="w-full h-full rounded-[4px] object-cover"
                      loading="lazy"
                    />
                  </motion.div>
                );
              })}

              {/* Text content layout */}
              <div className="relative z-30 px-16 md:px-20 py-2 space-y-6 text-gray-800 text-sm md:text-base leading-relaxed">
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
      </FadeContent>
    </section>
  );
}
export default BirthdayLetter;
