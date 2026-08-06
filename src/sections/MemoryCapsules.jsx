import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { MEMORY_CAPSULES } from '../data/memories';
import { playClick } from '../utils/sound';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import FadeContent from '../components/reactbits/FadeContent';
import ShinyText from '../components/reactbits/ShinyText';
import BlurText from '../components/reactbits/BlurText';

const ANIMATION_CLASS = {
  'gentle-rain': 'capsule-rain',
  breathe: 'capsule-breathe',
  drift: 'capsule-drift',
  rise: 'capsule-rise',
  bounce: 'capsule-bounce',
  twinkle: 'capsule-twinkle'
};

const STAR_POSITIONS = [
  { top: '12%', left: '10%', size: 10 },
  { top: '30%', right: '12%', size: 8 },
  { bottom: '24%', left: '13%', size: 9 },
  { top: '58%', right: '9%', size: 7 },
  { bottom: '9%', right: '20%', size: 11 }
];

function Typewriter({ text }) {
  const [chars, setChars] = useState(0);
  const isDone = chars >= text.length;

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setChars(i);
      if (i >= text.length) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <p className="text-[13px] md:text-sm leading-relaxed text-[#4a4136]">
      {text.slice(0, chars)}
      {!isDone && (
        <span className="inline-block w-[2px] h-3.5 bg-pink-400/70 align-middle ml-0.5 animate-pulse" />
      )}
    </p>
  );
}

function CapsuleLetter({ cap, isOpen, onOpen, onClose }) {
  return (
    <div className="[perspective:1600px] h-[26rem] md:h-[28rem]">
      <motion.div
        initial={false}
        animate={{ rotateY: isOpen ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 110, damping: 20 }}
        onClick={() => {
          playClick();
          if (isOpen) onClose();
          else onOpen();
        }}
        role="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? `Close letter: ${cap.label}` : `Open letter: ${cap.label}`}
        className="relative w-full h-full cursor-pointer [transform-style:preserve-3d]"
      >
        {/* ─── Front: sealed letter ─── */}
        <div className="absolute inset-0 [backface-visibility:hidden] letter-paper rounded-[28px] overflow-hidden flex flex-col items-center justify-center p-6 text-center select-none">
          {/* washi tape */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-28 h-6 bg-pink-200/60 rotate-[-3deg] rounded-[3px] shadow-sm border border-white/40" />
          {/* corner fold */}
          <div className="absolute top-0 right-0 w-12 h-12 [clip-path:polygon(100%_0,100%_100%,0_0)] bg-[#ece3d0] border-b border-l border-[#e2d6bf]/70" />

          <span className="font-handwritten text-lg text-pink-500/80 mb-4">for Aesha</span>

          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500/10 via-white/40 to-purple-500/10 border border-[#eadfca] shadow-inner flex items-center justify-center text-4xl mb-5">
            <span className={ANIMATION_CLASS[cap.animation] || ''}>{cap.icon}</span>
          </div>

          <h3 className="font-heading font-bold text-lg md:text-xl text-[#3d352b] leading-snug px-2">
            {cap.label}
          </h3>
          <p className="text-xs text-[#7a6c58] mt-2 max-w-[15rem] leading-relaxed">
            {cap.subtitle}
          </p>

          <span className="mt-6 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#a08b6f]">
            <Mail className="w-3 h-3" />
            Open Letter
          </span>
        </div>

        {/* ─── Back: the letter ─── */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] letter-paper rounded-[28px] overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-0 p-6 md:p-7 flex flex-col">
            {/* softly twinkling background stars */}
            {cap.animation === 'twinkle' && (
              <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                {STAR_POSITIONS.map((s, i) => (
                  <span
                    key={i}
                    className="capsule-star absolute text-[#d9b45b]"
                    style={{
                      top: s.top,
                      left: s.left,
                      right: s.right,
                      fontSize: `${s.size}px`,
                      animationDelay: `${i * 0.7}s`
                    }}
                  >
                    ✦
                  </span>
                ))}
              </div>
            )}

            {/* floating doodle sticker */}
            <div className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-white/80 border border-[#eadfca] shadow-md flex items-center justify-center text-xl rotate-6 animate-[float_6s_ease-in-out_infinite]">
              {cap.doodle}
            </div>

            <div className="flex items-center gap-2 pr-14">
              <h4 className="font-handwritten text-2xl md:text-3xl text-pink-600 font-bold">
                A letter for you
              </h4>
            </div>

            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#a08b6f] mt-1">
              {cap.label}
            </span>

            <div className="flex-1 min-h-0 overflow-y-auto letter-scroll mt-4 pr-1">
              {isOpen && <Typewriter text={cap.message} />}
            </div>

            <div className="flex items-end justify-between gap-3 mt-5 pt-4 border-t border-[#ecdfc6]">
              <span className="font-handwritten text-2xl text-[#8a5a6e] leading-none">
                {cap.signOff}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playClick();
                  onClose();
                }}
                className="shrink-0 px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#7a6c58] border border-[#e0d3ba] hover:bg-[#f3ecdd] hover:text-[#5a4d3c] transition-colors cursor-pointer"
              >
                Seal letter
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function MemoryCapsules() {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="relative min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(244,114,182,0.12),transparent_30%),linear-gradient(135deg,#0f0a16_0%,#120d1a_55%,#09070d_100%)] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      <Aurora className="opacity-50" colorStops={['#f472b6', '#a855f7', '#38bdf8']} speed={0.9} intensity={0.3} />
      <Waves lineColor="#f472b6" waveSpeedX={0.008} waveSpeedY={0.004} waveAmpX={20} waveAmpY={10} xGap={10} yGap={30} className="opacity-40" />
      <div className="absolute top-[28%] left-[8%] w-80 h-80 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute bottom-[15%] right-[8%] w-80 h-80 rounded-full bg-pink-500/10 blur-3xl" />

      {/* Title */}
      <div className="text-center mb-14 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha v22.0 • Letters for Every Mood
        </span>
        <BlurText
          text="Letters for Every Mood"
          className="mt-1 text-3xl font-extrabold tracking-tight text-white md:text-5xl font-heading justify-center"
          delay={0.08}
          duration={0.8}
        />
        <p className="text-xs text-gray-300 mt-3 max-w-md mx-auto">
          <ShinyText text="A small drawer of letters, written ahead of time for the days you might need them. Open one whenever — they'll wait for you." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
        </p>
      </div>

      {/* Letters */}
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 z-10">
        {MEMORY_CAPSULES.map((cap, idx) => (
          <FadeContent key={cap.id} y={20} delay={idx * 0.08} duration={0.5}>
            <CapsuleLetter
              cap={cap}
              isOpen={openId === cap.id}
              onOpen={() => setOpenId(cap.id)}
              onClose={() => setOpenId(null)}
            />
          </FadeContent>
        ))}
      </div>
    </section>
  );
}
export default MemoryCapsules;
