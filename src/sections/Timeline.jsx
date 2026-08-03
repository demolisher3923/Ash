import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { TIMELINE_MILESTONES } from '../data/memories';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';

const CARD_WIDTH = 320;
const CARD_GAP = 48;
const STEP = CARD_WIDTH + CARD_GAP;
const PER_STEP_VH = 80;

function MilestoneCard({ milestone, index, count, isActive }) {
  return (
    <motion.div
      animate={{ opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.96 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`w-full rounded-2xl p-5 border transition-colors duration-500 ${
        isActive ? 'glass-premium border-pink-500/30 shadow-2xl' : 'glass border-white/5'
      }`}
    >
      <span className={`text-[9px] md:text-[10px] font-mono font-bold tracking-wide uppercase transition-colors duration-500 ${isActive ? 'text-pink-400' : 'text-gray-500'}`}>
        Step {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} • {milestone.date}
      </span>
      <h3 className={`mt-1.5 text-base md:text-lg font-heading font-bold leading-snug transition-colors duration-500 ${isActive ? 'text-white' : 'text-gray-400'}`}>
        {milestone.title}
      </h3>
      <p className={`mt-2 text-[11px] md:text-xs leading-relaxed transition-colors duration-500 ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
        {milestone.description}
      </p>
    </motion.div>
  );
}

function MobileMilestoneCard({ milestone, index, count }) {
  return (
    <div className="glass w-full rounded-2xl p-4 border border-white/10 shadow-lg">
      <span className="text-[9px] font-mono font-bold tracking-wide uppercase text-pink-400">
        Step {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} • {milestone.date}
      </span>
      <h3 className="mt-1.5 text-sm font-heading font-bold leading-snug text-white">
        {milestone.title}
      </h3>
      <p className="mt-2 text-[11px] leading-relaxed text-gray-300">
        {milestone.description}
      </p>
    </div>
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
  const [viewportH, setViewportH] = useState(0);
  const desktopRef = useRef(null);
  const n = milestones.length;

  useEffect(() => {
    const update = () => setViewportH(window.innerHeight);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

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

  const { scrollYProgress } = useScroll({
    target: desktopRef,
    offset: ['start start', 'end end']
  });

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -(Math.max(n - 1, 0) * STEP)]);
  const sectionTravelPx = Math.max(0, (n * PER_STEP_VH * viewportH) / 100 - viewportH);
  const pinY = useTransform(scrollYProgress, [0, 1], [0, sectionTravelPx]);
  // Motion value drives the progress line directly — no React state on every scroll tick
  const progressFill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (n === 0) return;
    const rawProgress = v * (n - 1);
    const idx = Math.min(n - 1, Math.max(0, Math.floor(rawProgress + 0.0001)));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  if (n === 0) return null;

  return (
    <section className="relative w-full bg-[#0c0a0f] select-none">
      {/* Background FX */}
      <Aurora className="opacity-50 pointer-events-none" colorStops={['#a855f7', '#f472b6', '#38bdf8']} speed={0.8} amplitude={0.6} />
      <Waves lineColor="#a855f7" waveSpeedX={0.008} waveSpeedY={0.004} waveAmpX={20} waveAmpY={10} xGap={10} yGap={30} className="opacity-30 pointer-events-none" />

      {/* Desktop: pinned horizontal timeline (scroll-linked transforms, no state churn) */}
      <div
        ref={desktopRef}
        style={{ height: `${n * PER_STEP_VH}vh` }}
        className="relative hidden md:block"
      >
        <motion.div
          style={{ y: pinY }}
          className="absolute top-0 left-0 right-0 h-screen flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="relative z-20 pt-10 md:pt-14 text-center px-4">
            <span className="text-[9px] md:text-[10px] font-bold font-mono text-purple-400 tracking-widest uppercase">
              Aesha OS v22.0 • Friendship Chronicle
            </span>
            <BlurText
              text="Friendship Chronicle"
              className="mt-1 text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-none"
              delay={0.08}
              duration={0.8}
            />
            <p className="text-xs md:text-sm text-gray-300 mt-4 max-w-xl mx-auto font-sans leading-relaxed">
              <ShinyText text="Scroll to travel through time. Every milestone lights up as you visit it." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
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
                      {isAbove && <MilestoneCard milestone={m} index={i} count={n} isActive={isActive} />}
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
                      {!isAbove && <MilestoneCard milestone={m} index={i} count={n} isActive={isActive} />}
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
        </motion.div>
      </div>

      {/* Mobile: vertical timeline (plain document flow + IO-driven reveals = no scroll lag) */}
      <div className="md:hidden relative px-5 pt-20 pb-24">
        <div className="text-center mb-12">
          <span className="text-[9px] font-bold font-mono text-purple-400 tracking-widest uppercase">
            Aesha OS v22.0 • Friendship Chronicle
          </span>
          <h2 className="mt-2 text-3xl font-extrabold font-heading text-white tracking-tight leading-none">
            Friendship Chronicle
          </h2>
          <p className="text-xs text-gray-300 mt-3 leading-relaxed">
            <ShinyText text="Every milestone lights up as you scroll past it." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
          </p>
        </div>

        <div className="relative max-w-xl mx-auto">
          {/* Vertical rail */}
          <div className="absolute left-[1.35rem] top-1 bottom-1 w-[2px] -translate-x-1/2 bg-white/10 rounded-full" />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={m.id} className="relative grid grid-cols-[2.75rem_1fr] gap-2">
                {/* Node dot */}
                <span className="justify-self-center mt-5 w-4 h-4 rounded-full border-2 border-pink-300 bg-gradient-to-b from-pink-400 to-purple-500 shadow-[0_0_12px_rgba(244,114,182,0.7)]" />
                <MobileMilestoneCard milestone={m} index={i} count={n} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
