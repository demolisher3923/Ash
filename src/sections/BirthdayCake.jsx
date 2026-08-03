import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CakeSlice, Sparkles, Hand, PocketKnife } from 'lucide-react';
import { playClick, playAchievement } from '../utils/sound';
import FadeContent from '../components/reactbits/FadeContent';
import ShinyText from '../components/reactbits/ShinyText';

const DRIP_PATH =
  'M0 3 H120 C114 3 112 11 110 11 C108 11 106 3 103 3 C100 3 98 16 95 16 C92 16 91 3 88 3 C84 3 82 8 80 8 C78 8 76 3 72 3 C68 3 66 13 63 13 C60 13 59 3 56 3 C52 3 50 6 48 6 C46 6 44 3 40 3 C36 3 34 9 31 9 C28 9 27 3 24 3 C20 3 18 14 15 14 C12 14 11 3 8 3 C6 3 4 3 0 3 Z';

const SPRINKLES = [
  { top: '18%', left: '20%', color: '#f472b6', rot: 25, w: 5, h: 12 },
  { top: '36%', left: '68%', color: '#38bdf8', rot: -35, w: 6, h: 13 },
  { top: '52%', left: '28%', color: '#a855f7', rot: 55, w: 5, h: 11 },
  { top: '70%', left: '52%', color: '#fbbf24', rot: -20, w: 6, h: 13 },
  { top: '24%', left: '84%', color: '#34d399', rot: 40, w: 5, h: 11 },
  { top: '62%', left: '12%', color: '#fb7185', rot: -50, w: 6, h: 12 }
];

const CANDLES = [
  { left: '40%', color: 'linear-gradient(180deg,#f9fafb,#d1d5db)', flame: '#fbbf24' },
  { left: '52%', color: 'linear-gradient(180deg,#fbcfe8,#ec4899)', flame: '#fb923c' },
  { left: '64%', color: 'linear-gradient(180deg,#e9d5ff,#a855f7)', flame: '#fbbf24' }
];

function Tier({ className, bodyClass, dripColor, children }) {
  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 rounded-2xl overflow-hidden border border-white/30 shadow-[0_12px_26px_rgba(0,0,0,0.35)] ${className}`}
    >
      <div className={`absolute inset-0 ${bodyClass}`} />
      <div className="absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-white/90 via-white/45 to-transparent" />
      <svg
        className="absolute top-0 inset-x-0 w-full h-[1.5rem]"
        viewBox="0 0 120 20"
        preserveAspectRatio="none"
      >
        <path d={DRIP_PATH} fill={dripColor} opacity="0.95" />
      </svg>
      {children}
    </div>
  );
}

const Flame = ({ color }) => (
  <div
    className="flame absolute -top-[1.2rem] left-1/2 w-[0.55rem] h-[1rem] rounded-full"
    style={{
      background: `radial-gradient(circle at 50% 68%, #fef9c3 0%, ${color} 45%, rgba(249,115,22,0.55) 72%, rgba(249,115,22,0) 100%)`,
      filter: 'drop-shadow(0 0 6px rgba(251,191,36,0.9))'
    }}
  />
);

const Candle = ({ candle }) => (
  <div
    className="absolute bottom-[12.8rem] w-2 h-7 rounded-[3px] border border-white/40 shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
    style={{ left: candle.left, background: candle.color, transform: 'translateX(-50%)' }}
  >
    <div className="absolute inset-x-0 top-[68%] h-2 rounded-full bg-white/25" />
    <Flame color={candle.flame} />
  </div>
);

function CakeWhole({ showCandles }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[130%] h-8 bg-amber-300/15 blur-2xl rounded-full" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[122%] h-5 rounded-[100%] bg-gradient-to-b from-white/50 via-white/20 to-white/5 border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.5)]" />
      <div className="absolute bottom-[0.45rem] left-1/2 -translate-x-1/2 w-[116%] h-2 rounded-[100%] bg-white/15" />

      <Tier
        className="bottom-1 w-[18.5rem] h-[4.9rem]"
        bodyClass="bg-gradient-to-b from-[#fff5f7] via-[#fbcfe8] to-[#f9a8d4]"
        dripColor="#fff1f2"
      />
      <Tier
        className="bottom-[5.7rem] w-[14.5rem] h-16"
        bodyClass="bg-gradient-to-b from-[#f6f1ff] via-[#ddd6fe] to-[#c4b5fd]"
        dripColor="#f3efff"
      >
        {SPRINKLES.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full shadow-sm"
            style={{
              top: s.top,
              left: s.left,
              width: s.w,
              height: s.h,
              background: s.color,
              transform: `rotate(${s.rot}deg)`
            }}
          />
        ))}
      </Tier>
      <Tier
        className="bottom-[9.6rem] w-[11rem] h-[3.8rem]"
        bodyClass="bg-gradient-to-b from-[#fefce8] via-[#fde68a] to-[#fbbf24]"
        dripColor="#fef3c7"
      />

      {showCandles && CANDLES.map((c, i) => <Candle key={i} candle={c} />)}
    </div>
  );
}

function CutCake() {
  return (
    <div className="absolute inset-0">
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '-46%' }}
        transition={{ type: 'spring', damping: 14, stiffness: 120 }}
        className="absolute inset-0"
        style={{ clipPath: 'inset(0 50% 0 0)' }}
      >
        <CakeWhole showCandles={false} />
        <div className="absolute inset-y-0 right-0 w-2.5 bg-[#fdf2f8] border-l-2 border-white/60" />
      </motion.div>

      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '46%' }}
        transition={{ type: 'spring', damping: 14, stiffness: 120 }}
        className="absolute inset-0"
        style={{ clipPath: 'inset(0 0 0 50%)' }}
      >
        <CakeWhole showCandles={false} />
        <div className="absolute inset-y-0 left-0 w-2.5 bg-[#fdf2f8] border-r-2 border-white/60" />
      </motion.div>

      {CANDLES.map((c, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 1, x: 0, rotate: 0 }}
          animate={{
            y: -90 - i * 22,
            opacity: 0,
            rotate: i % 2 ? 22 : -22,
            x: (i - 1) * 34
          }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute bottom-[12.8rem] w-2 h-7 rounded-[3px] border border-white/40"
          style={{ left: c.left, background: c.color, transform: 'translateX(-50%)' }}
        >
          <Flame color={c.flame} />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="absolute inset-y-[10%] left-1/2 -translate-x-1/2 w-[3px] rounded-full bg-gradient-to-b from-amber-200/90 via-white to-amber-200/90 shadow-[0_0_14px_rgba(251,191,36,0.85)]"
      />
    </div>
  );
}

const Knife = () => (
  <div className="relative h-16 w-10 flex flex-col items-center">
    <PocketKnife className="w-7 h-7 text-slate-100 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" />
    <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-white/60 to-transparent" />
  </div>
);

export function BirthdayCake({ onCakeCut }) {
  const sliceRef = useRef(null);
  const startXRef = useRef(0);
  const progressRef = useRef(0);

  const [isCut, setIsCut] = useState(false);
  const [isSwiping, setIsSwiping] = useState(false);
  const [cutProgress, setCutProgress] = useState(0);
  const [knifeCuts, setKnifeCuts] = useState(false);

  const clamp = (v) => Math.max(0, Math.min(1, v));

  const handlePointerDown = (e) => {
    if (isCut) return;
    setIsSwiping(true);
    startXRef.current = e.clientX;
    const rect = sliceRef.current?.getBoundingClientRect();
    if (rect) {
      const p = clamp((e.clientX - rect.left) / rect.width);
      progressRef.current = p;
      setCutProgress(p);
    }
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isSwiping || isCut) return;
    const rect = sliceRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = clamp((e.clientX - rect.left) / rect.width);
    progressRef.current = p;
    setCutProgress(p);
  };

  const handlePointerUp = (e) => {
    if (!isSwiping) return;
    setIsSwiping(false);
    const rect = sliceRef.current?.getBoundingClientRect();
    const travel = e.clientX - startXRef.current;
    const swiped = rect ? Math.abs(travel) >= rect.width * 0.3 : Math.abs(travel) >= 60;
    if (swiped) {
      performCut();
    } else {
      progressRef.current = 0;
      setCutProgress(0);
    }
  };

  const performCut = () => {
    if (isCut) return;

    playClick();
    setKnifeCuts(true);

    setTimeout(() => {
      setIsCut(true);
      confetti({
        particleCount: 100,
        spread: 75,
        startVelocity: 36,
        origin: { y: 0.5 },
        colors: ['#f472b6', '#a855f7', '#fbbf24', '#38bdf8']
      });
    }, 280);

    setTimeout(() => {
      playAchievement();
      onCakeCut?.();
    }, 950);
  };

  return (
    <section className="relative min-h-[80vh] bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.14),transparent_35%),linear-gradient(180deg,#140f1d_0%,#0c0a0f_70%,#09070d_100%)] px-4 py-20 flex items-center justify-center overflow-hidden select-none">
      <div className="absolute top-[20%] left-[16%] w-44 h-44 bg-amber-300/10 blur-3xl rounded-full" />
      <div className="absolute bottom-[12%] right-[14%] w-56 h-56 bg-pink-400/10 blur-3xl rounded-full" />

      <FadeContent y={30} duration={0.65} className="relative z-10 w-full max-w-2xl text-center">
        <span className="text-[10px] md:text-xs font-bold font-mono text-amber-300 tracking-widest uppercase">
          Aesha OS v22.0 • Celebration Trigger
        </span>
        <h2 className="mt-2 text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
          Birthday Cake Ritual
        </h2>
        <p className="mt-3 text-xs md:text-sm text-gray-300 max-w-xl mx-auto">
          <ShinyText text="Swipe across the cake to slice it and unlock your special birthday wish video." shineColor="#fbbf24" color="#d1d5db" speed={3.2} />
        </p>

        <div className="mt-10 flex items-center justify-center">
          <div
            ref={sliceRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative w-[20rem] h-[17.5rem] scale-[0.82] sm:scale-90 md:scale-100 ${
              isCut ? '' : 'cursor-grab active:cursor-grabbing'
            }`}
            style={{ touchAction: 'none' }}
          >
            <AnimatePresence mode="wait">
              {!isCut ? (
                <motion.div
                  key="cake-whole"
                  initial={{ opacity: 0, scale: 0.85, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.06 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0"
                >
                  <CakeWhole showCandles />

                  <motion.div
                    className="absolute top-[10%] bottom-[4%] w-[3px] rounded-full bg-gradient-to-b from-white/80 via-white/40 to-white/80 shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                    style={{ left: `${cutProgress * 100}%` }}
                    animate={{ opacity: isSwiping ? 0.85 : 0 }}
                  />

                  <div
                    className="absolute -top-6 z-30"
                    style={{ left: isSwiping || knifeCuts ? `${cutProgress * 100}%` : '50%' }}
                  >
                    <motion.div
                      className={!isSwiping && cutProgress === 0 && !knifeCuts ? 'knife-hint' : ''}
                      animate={
                        knifeCuts
                          ? { x: '-50%', y: 30, opacity: 0, rotate: 10 }
                          : { x: '-50%', y: 0, opacity: 1, rotate: isSwiping ? 8 : 0 }
                      }
                      transition={{ type: 'spring', damping: 16, stiffness: 200 }}
                    >
                      <Knife />
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="cake-cut"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 16, stiffness: 140 }}
                  className="absolute inset-0"
                >
                  <CutCake />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-4 text-[10px] md:text-xs font-mono uppercase tracking-widest text-pink-300/80 flex items-center justify-center gap-2">
          {!isCut ? (
            <>
              <Hand className="w-3.5 h-3.5" />
              Swipe across the cake to slice it
            </>
          ) : (
            <>
              <CakeSlice className="w-3.5 h-3.5 text-amber-200" />
              <span className="text-amber-200">Cake Cut Successful</span>
            </>
          )}
        </p>

        <button
          onClick={performCut}
          disabled={isCut}
          className={`mt-6 inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-heading font-bold text-xs border transition-all ${
            isCut
              ? 'bg-white/10 text-gray-300 border-white/10 cursor-default'
              : 'bg-gradient-to-r from-amber-400 to-pink-500 text-white border-white/20 hover:scale-105 active:scale-95 cursor-pointer'
          }`}
        >
          <PocketKnife className="w-4 h-4" />
          {isCut ? 'Cake Already Cut' : 'Cut Cake'}
          <Sparkles className="w-4 h-4" />
        </button>
      </FadeContent>
    </section>
  );
}

export default BirthdayCake;
