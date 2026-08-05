import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { TIMELINE_MILESTONES } from '../data/memories';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import BlurText from '../components/reactbits/BlurText';
import DecryptedText from '../components/reactbits/DecryptedText';
import FadeContent from '../components/reactbits/FadeContent';
import ShinyText from '../components/reactbits/ShinyText';

const CARD_WIDTH = 320;
const CARD_GAP = 48;
const STEP = CARD_WIDTH + CARD_GAP;
const PER_STEP_VH = 80;

function MemoryModal({ milestone, onClose }) {
  useEffect(() => {
    if (!milestone) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [milestone, onClose]);

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          key="memory-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[500] flex items-center justify-center overflow-y-auto bg-black/85 backdrop-blur-xl p-4 py-10"
          onClick={onClose}
        >
          <Aurora className="opacity-70" colorStops={['#a855f7', '#f472b6', '#38bdf8']} speed={0.7} amplitude={0.8} />

          <motion.div
            initial={{ scale: 0.92, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 30, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl glass-premium border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close memory"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"
            >
              ✕
            </button>

            <div className="text-center">
              <DecryptedText
                text={`Chapter ${String(milestone.id).padStart(2, '0')} • ${milestone.date}`}
                className="text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest text-pink-400"
                sequential
                speed={30}
              />
              <BlurText
                text={milestone.title}
                className="mt-3 text-2xl md:text-4xl font-extrabold font-heading text-white tracking-tight leading-tight"
              />
              <div className="mt-5 mx-auto h-px w-16 bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 rounded-full" />
              <FadeContent className="mt-6">
                <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                  {milestone.description}
                </p>
              </FadeContent>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MilestoneCard({ milestone, index, count, isActive, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(milestone)}
      animate={{ opacity: isActive ? 1 : 0.45, scale: isActive ? 1 : 0.96 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`group w-full cursor-pointer rounded-2xl p-4 border text-left transition-colors duration-500 ${
        isActive ? 'glass-premium border-pink-500/30 shadow-2xl' : 'glass border-white/5 hover:border-pink-500/25'
      }`}
    >
      <span className={`text-[9px] md:text-[10px] font-mono font-bold tracking-wide uppercase transition-colors duration-500 ${isActive ? 'text-pink-400' : 'text-gray-500'}`}>
        Step {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} • {milestone.date}
      </span>
      <h3 className={`mt-1.5 text-base md:text-lg font-heading font-bold leading-snug transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
        {milestone.title}
      </h3>
      <p className={`mt-1.5 text-[11px] md:text-xs leading-relaxed line-clamp-2 transition-colors duration-500 ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
        {milestone.short || milestone.description}
      </p>
      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold font-mono uppercase tracking-wider text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity">
        Read memory →
      </span>
    </motion.button>
  );
}

function MobileMilestoneCard({ milestone, index, count, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(milestone)}
      className="group w-full cursor-pointer glass rounded-2xl p-4 border border-white/10 shadow-lg text-left hover:border-pink-500/30 transition-colors"
    >
      <span className="text-[9px] font-mono font-bold tracking-wide uppercase text-pink-400">
        Step {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} • {milestone.date}
      </span>
      <h3 className="mt-1 text-sm font-heading font-bold leading-snug text-white">
        {milestone.title}
      </h3>
      <p className="mt-1 text-[11px] leading-relaxed text-gray-400 line-clamp-2">
        {milestone.short || milestone.description}
      </p>
      <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold font-mono uppercase tracking-wider text-pink-400">
        Read full memory →
      </span>
    </motion.button>
  );
}

export function Timeline() {
  const [milestones, setMilestones] = useState(() => {
    try {
      const saved = localStorage.getItem('aesha_os_milestones');
      if (saved) return JSON.parse(saved);
      localStorage.setItem('aesha_os_milestones', JSON.stringify(TIMELINE_MILESTONES));
      return TIMELINE_MILESTONES;
    } catch {
      return TIMELINE_MILESTONES;
    }
  });
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const desktopRef = useRef(null);
  const mobileRef = useRef(null);
  const mobileDotPositions = useRef([]);
  const n = milestones.length;

  useEffect(() => {
    const onReload = () => {
      const saved = localStorage.getItem('aesha_os_milestones');
      if (saved) {
        setMilestones(JSON.parse(saved));
      }
    };
    window.addEventListener('reload-milestones', onReload);
    return () => {
      window.removeEventListener('reload-milestones', onReload);
    };
  }, []);

  // Measure each mobile dot's position along the rail so dots light up
  // exactly when the fill line reaches them (cards have uneven heights).
  useEffect(() => {
    const measure = () => {
      const container = mobileRef.current;
      if (!container) return;
      const total = container.offsetHeight;
      const dots = container.querySelectorAll('[data-milestone-dot]');
      mobileDotPositions.current = Array.from(dots).map((el) =>
        total > 0 ? el.offsetTop / total : 0
      );
    };
    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [n]);

  const { scrollYProgress } = useScroll({
    target: desktopRef,
    offset: ['start start', 'end end']
  });

  // Mobile: vertical line fill + dot highlight driven directly by scroll (no per-tick state)
  const { scrollYProgress: mobileProgress } = useScroll({
    target: mobileRef,
    offset: ['start 75%', 'end 55%']
  });
  const mobileLineFill = useTransform(mobileProgress, [0, 1], [0, 1]);

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -(Math.max(n - 1, 0) * STEP)]);
  // Motion value drives the progress line directly — no React state on every scroll tick
  const progressFill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (n === 0) return;
    const rawProgress = v * (n - 1);
    const idx = Math.min(n - 1, Math.max(0, Math.floor(rawProgress + 0.0001)));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  useMotionValueEvent(mobileProgress, 'change', (v) => {
    if (n === 0) return;
    const positions = mobileDotPositions.current;
    let idx = 0;
    if (positions.length === n) {
      for (let i = 0; i < n; i++) {
        if (v >= positions[i]) idx = i;
      }
    } else {
      const rawProgress = v * (n - 1);
      idx = Math.min(n - 1, Math.max(0, Math.floor(rawProgress + 0.0001)));
    }
    if (idx !== mobileActiveIdx) setMobileActiveIdx(idx);
  });

  if (n === 0) return null;

  return (
    <section className="relative w-full bg-[#0c0a0f] select-none">
      {/* Background FX */}
      <Aurora className="opacity-50 pointer-events-none" colorStops={['#a855f7', '#f472b6', '#38bdf8']} speed={0.8} amplitude={0.6} />
      <Waves lineColor="#a855f7" waveSpeedX={0.008} waveSpeedY={0.004} waveAmpX={20} waveAmpY={10} xGap={10} yGap={30} className="opacity-30 pointer-events-none" />

      {/* Desktop: pinned horizontal timeline (sticky viewport + scroll-linked transforms) */}
      <div
        ref={desktopRef}
        style={{ height: `${n * PER_STEP_VH}vh` }}
        className="relative hidden md:block"
      >
        <div className="sticky top-0 h-screen flex flex-col overflow-hidden">
          {/* Header */}
          <div className="relative z-20 pt-8 md:pt-10 text-center px-4">
            <span className="text-[9px] md:text-[10px] font-bold font-mono text-purple-400 tracking-widest uppercase">
              Aesha v22.0 • Friendship Chronicle
            </span>
            <BlurText
              text="Friendship Chronicle"
              className="mt-1 text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-none"
              delay={0.08}
              duration={0.8}
            />
            <p className="text-xs md:text-sm text-gray-300 mt-3 max-w-xl mx-auto font-sans leading-relaxed">
              <ShinyText text="Scroll to travel through time. Tap any memory to relive it in full." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
            </p>
          </div>

          {/* Timeline track area */}
          <div className="relative flex-1 overflow-hidden">
            {/* Base line */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 z-0" />

            {/* Progress fill line (transform-driven, no re-renders) */}
            <motion.div
              style={{ scaleX: progressFill }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] origin-left bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 z-10 shadow-[0_0_12px_rgba(244,114,182,0.7)]"
            />

            {/* Horizontal moving track */}
            <motion.div
              style={{ x: trackX, gap: CARD_GAP }}
              className="absolute top-0 bottom-0 left-0 flex pl-[calc(50vw-160px)] pr-[50vw]"
            >
              {milestones.map((m, i) => {
                const isActive = i === activeIdx;
                const isDone = i < activeIdx;
                const isAbove = i % 2 === 0;

                return (
                  <div
                    key={m.id}
                    style={{ width: CARD_WIDTH }}
                    className="shrink-0 relative h-full flex flex-col items-center"
                  >
                    {/* Top half: cards above the line */}
                    <div className={`w-full flex-1 min-h-0 flex items-end justify-center px-4 pb-7 ${isAbove ? '' : 'pointer-events-none opacity-0'}`}>
                      {isAbove && <MilestoneCard milestone={m} index={i} count={n} isActive={isActive} onOpen={setSelectedMilestone} />}
                    </div>

                    {/* Node dot on the line */}
                    <div
                      className={`relative z-20 w-5 h-5 rounded-full border-2 shrink-0 transition-all duration-500 ${
                        isActive
                          ? 'bg-pink-500 border-pink-200 scale-125 shadow-[0_0_18px_rgba(244,114,182,0.9)]'
                          : isDone
                            ? 'bg-purple-500 border-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.7)]'
                            : 'bg-[#0c0a0f] border-purple-500/40'
                      }`}
                    />

                    {/* Bottom half: cards below the line */}
                    <div className={`w-full flex-1 min-h-0 flex items-start justify-center px-4 pt-7 ${isAbove ? 'pointer-events-none opacity-0' : ''}`}>
                      {!isAbove && <MilestoneCard milestone={m} index={i} count={n} isActive={isActive} onOpen={setSelectedMilestone} />}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Bottom step indicators */}
          <div className="relative z-20 flex items-center justify-center gap-2.5 pb-12">
            {milestones.map((m, i) => (
              <div
                key={m.id}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === activeIdx
                    ? 'w-8 bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_8px_rgba(244,114,182,0.6)]'
                    : i < activeIdx
                      ? 'w-3 bg-purple-500/60'
                      : 'w-3 bg-white/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: vertical timeline (plain document flow + scroll-driven line/dots) */}
      <div className="md:hidden relative px-5 pt-20 pb-24">
        <div className="text-center mb-12">
          <span className="text-[9px] font-bold font-mono text-purple-400 tracking-widest uppercase">
            Aesha v22.0 • Friendship Chronicle
          </span>
          <h2 className="mt-2 text-3xl font-extrabold font-heading text-white tracking-tight leading-none">
            Friendship Chronicle
          </h2>
          <p className="text-xs text-gray-300 mt-3 leading-relaxed">
            <ShinyText text="Every milestone lights up as you scroll. Tap one to relive it in full." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
          </p>
        </div>

        <div ref={mobileRef} className="relative max-w-xl mx-auto">
          {/* Vertical rail */}
          <div className="absolute left-[1.35rem] top-1 bottom-1 w-[2px] -translate-x-1/2 bg-white/10 rounded-full" />

          {/* Progress fill line (transform-driven, no re-renders) */}
          <motion.div
            style={{ scaleY: mobileLineFill }}
            className="absolute left-[1.35rem] top-1 bottom-1 w-[2px] -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-pink-500 via-purple-500 to-sky-400 shadow-[0_0_12px_rgba(244,114,182,0.7)]"
          />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={m.id} className="relative grid grid-cols-[2.75rem_1fr] gap-2">
                {/* Node dot */}
                <span
                  data-milestone-dot
                  className={`justify-self-center mt-5 w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                    i < mobileActiveIdx
                      ? 'bg-purple-500 border-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.7)]'
                      : i === mobileActiveIdx
                        ? 'bg-pink-500 border-pink-200 scale-125 shadow-[0_0_16px_rgba(244,114,182,0.9)]'
                        : 'bg-[#0c0a0f] border-purple-500/40'
                  }`}
                />
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <MobileMilestoneCard milestone={m} index={i} count={n} onOpen={setSelectedMilestone} />
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen memory reveal */}
      <MemoryModal milestone={selectedMilestone} onClose={() => setSelectedMilestone(null)} />
    </section>
  );
}

export default Timeline;
