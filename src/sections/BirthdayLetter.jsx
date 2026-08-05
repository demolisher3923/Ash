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
  "Dear Aesha,",
  "Happy 22nd Birthday! 🎉",
  "There are some people who quietly become an important part of your life without you ever realizing when it happened. I’m really glad you’re one of those people for me.",
  "Thank you for being the kind, genuine, and thoughtful person you are. Thank you for every smile, every conversation, every bit of encouragement, and for making life’s ordinary moments feel a little brighter.",
  "As you step into this new year of your life, I hope it brings you everything you’ve been working towards. May you always have reasons to smile, the courage to chase your dreams, and people around you who appreciate you for exactly who you are.",
  "This little website is my way of celebrating you and reminding you how much you’re appreciated. I hope it makes you smile, even if just for a few minutes.",
  "Happy 22nd Birthday, Aesha. Wishing you a year filled with happiness, success, good health, and beautiful new memories.",
  "Take care, keep shining, and never stop being the wonderful person you are.",
  "With lots of appreciation,",
  "Ajay 💗"
];

const LETTER_GIFS = ['21416138', '14038756', '25064044'];

const LETTER_STICKERS = [
  { gif: 0, top: '7%', left: '2.5%', rotate: -12, revealAfter: 2, aspect: 1.08475 },
  { gif: 1, top: '30%', right: '2.5%', rotate: 9, revealAfter: 4, aspect: 1 },
  { gif: 2, bottom: '9%', right: '3%', rotate: -8, revealAfter: 6, aspect: 1.07023 }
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

  // Load Tenor embed script once so tenor embed divs render as GIFs
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const EXISTING = document.querySelector('script[src="https://tenor.com/embed.js"]');
    if (EXISTING) return;
    const s = document.createElement('script');
    s.src = 'https://tenor.com/embed.js';
    s.async = true;
    document.body.appendChild(s);
    // don't remove script on unmount to avoid breaking other embeds
  }, []);

  return (
    <section className="relative min-h-screen bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.16),transparent_30%),linear-gradient(135deg,#140f1d_0%,#0c0a0f_60%,#09070d_100%)] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      <Aurora className="opacity-65" colorStops={['#f472b6', '#a855f7', '#38bdf8']} speed={0.7} intensity={0.4} />
      <Waves lineColor="#f472b6" waveSpeedX={0.006} waveSpeedY={0.003} waveAmpX={16} waveAmpY={8} xGap={12} yGap={34} className="opacity-50" />
      <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-pink-500/8 rounded-full blur-3xl" />
      <div className="absolute bottom-[8%] right-[8%] w-[280px] h-[280px] bg-purple-500/8 rounded-full blur-3xl" />

      {/* Title */}
      <FadeContent y={24} duration={0.6} className="text-center mb-10 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha v22.0 • The Core Module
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
                    className="absolute z-20 w-20 h-20 md:w-24 md:h-24 rounded-md border-2 border-white/80 bg-white p-0.5 shadow-lg overflow-hidden"
                    style={{
                      top: sticker.top,
                      left: sticker.left,
                      right: sticker.right,
                      bottom: sticker.bottom
                    }}
                  >
                    <div
                      className="tenor-gif-embed w-full h-full"
                      data-postid={LETTER_GIFS[sticker.gif]}
                      data-share-method="host"
                      data-aspect-ratio={sticker.aspect}
                      data-width="100%"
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
