import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileHeart, HelpCircle, Sparkles, Smile, Music, Play, Pause, Compass } from 'lucide-react';
import { MEMORY_CAPSULES } from '../data/memories';
import { triggerAchievement } from '../components/AchievementSystem';
import { playClick } from '../utils/sound';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import FadeContent from '../components/reactbits/FadeContent';
import ShinyText from '../components/reactbits/ShinyText';
import BlurText from '../components/reactbits/BlurText';

const supportsDrag =
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

export function MemoryCapsules() {
  const [activeCapsuleId, setActiveCapsuleId] = useState(null);
  const [isPlayingNote, setIsPlayingNote] = useState(false);
  const [shakeCount, setShakeCount] = useState({});

  const openCapsule = (id) => {
    playClick();
    setActiveCapsuleId(id);
    setIsPlayingNote(false);
  };

  const closeCapsule = () => {
    playClick();
    setActiveCapsuleId(null);
    setIsPlayingNote(false);
  };

  // Easter Egg: Check drag shake speed
  const handleDrag = (id, event, info) => {
    const velocity = Math.abs(info.velocity.x) + Math.abs(info.velocity.y);
    if (velocity > 800) {
      setShakeCount(prev => {
        const count = (prev[id] || 0) + 1;
        if (count >= 3) {
          triggerAchievement('capsule-shake');
        }
        return { ...prev, [id]: count };
      });
    }
  };

  const currentCapsule = MEMORY_CAPSULES.find(c => c.id === activeCapsuleId);

  return (
    <section className="relative min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(244,114,182,0.14),transparent_30%),linear-gradient(135deg,#0f0a16_0%,#120d1a_55%,#09070d_100%)] py-20 px-4 flex flex-col items-center justify-center select-none overflow-hidden">
      <Aurora className="opacity-60" colorStops={['#f472b6', '#a855f7', '#38bdf8']} speed={0.9} intensity={0.35} />
      <Waves lineColor="#f472b6" waveSpeedX={0.008} waveSpeedY={0.004} waveAmpX={20} waveAmpY={10} xGap={10} yGap={30} className="opacity-50" />
      <div className="absolute top-[28%] left-[8%] w-80 h-80 rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute bottom-[15%] right-[8%] w-80 h-80 rounded-full bg-pink-500/10 blur-3xl" />

      {/* Title */}
      <div className="text-center mb-12 z-10">
        <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
          Aesha OS v22.0 • Emotional Care Package
        </span>
        <BlurText
          text="Memory Capsules"
          className="mt-1 text-3xl font-extrabold tracking-tight text-white md:text-5xl font-heading justify-center"
          delay={0.08}
          duration={0.8}
        />
        <p className="text-xs text-gray-300 mt-2 max-w-md mx-auto">
          <ShinyText text="Interactive envelopes for every mood. Drag or shake the cards to check underneath, or click to open the messages." shineColor="#f472b6" color="#d1d5db" speed={3.5} />
        </p>
      </div>


      {/* Capsules Flex Layout */}
      <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 z-10 px-4">
        {MEMORY_CAPSULES.map((cap, idx) => (
          <FadeContent key={cap.id} y={20} delay={idx * 0.08} duration={0.5}>
          <motion.div
            key={cap.id}
            drag={supportsDrag}
            dragConstraints={supportsDrag ? { left: 0, right: 0, top: 0, bottom: 0 } : undefined}
            onDrag={(e, info) => handleDrag(cap.id, e, info)}
            onClick={() => openCapsule(cap.id)}
            className="group relative h-48 md:h-56 glass rounded-2xl p-4 flex flex-col justify-between items-center text-center border-white/5 hover:border-pink-500/30 hover:shadow-pink-500/5 hover:shadow-2xl transition-all cursor-grab active:cursor-grabbing"
          >
            {/* Secret hidden sparkle behind card (revealed on shake) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-active:opacity-10 pointer-events-none transition-opacity">
              <span className="text-5xl">✨💗✨</span>
            </div>

            <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-xl border border-pink-500/20 group-hover:scale-110 transition-transform">
              {idx === 0 && '🥺'}
              {idx === 1 && '🍵'}
              {idx === 2 && '🛰️'}
              {idx === 3 && '🚀'}
              {idx === 4 && '🐶'}
            </div>

            <p className="text-xs md:text-sm font-bold font-heading text-white px-1 mt-3 leading-snug">
              {cap.label}
            </p>

            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-2 block border-t border-white/5 pt-2 w-full">
              Safe Open
            </span>
          </motion.div>
          </FadeContent>
        ))}
      </div>

      {/* Modal Dialog */}
      <AnimatePresence>
        {activeCapsuleId && currentCapsule && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] bg-black/85 backdrop-blur-md flex items-start md:items-center justify-center p-4 overflow-y-auto py-10"
            onClick={closeCapsule}
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-2xl glass-premium border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 relative shadow-2xl overflow-hidden my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Polaroid Frame */}
              <div className="w-full md:w-1/2 flex flex-col bg-white p-3 shadow-xl rounded-2xl rotate-[-2deg] self-center">
                <div className="w-full h-44 md:h-52 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={currentCapsule.media}
                    alt={currentCapsule.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="py-3 text-center text-gray-800 font-handwritten text-lg font-bold">
                  {currentCapsule.title}
                </div>
              </div>

              {/* Message Details */}
              <div className="flex-1 flex flex-col justify-between text-left">
                <div>
                  <h4 className="text-lg md:text-xl font-bold font-heading text-white">
                    {currentCapsule.title}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1 font-mono uppercase tracking-widest">
                    Aesha OS • Mood Filter Active
                  </p>

                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed mt-4 bg-white/5 p-4 rounded-2xl border border-white/5 shadow-inner max-h-[160px] overflow-y-auto pr-1">
                    {currentCapsule.message}
                  </p>
                </div>

                {/* Simulated Voice Note Audio Player */}
                <div className="mt-6 p-3 bg-purple-900/10 border border-purple-500/20 rounded-2xl flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      playClick();
                      setIsPlayingNote(!isPlayingNote);
                    }}
                    className="w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                  >
                    {isPlayingNote ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase font-bold text-purple-400 font-heading">Digital Voice Log</p>
                    <p className="text-xs text-white truncate font-medium mt-0.5">VoiceNote_Friend.wav</p>
                  </div>
                  {isPlayingNote && (
                    <div className="flex gap-1 shrink-0 h-4">
                      <span className="w-[2px] bg-pink-400 rounded-full animate-[pulse_0.6s_infinite]" />
                      <span className="w-[2px] bg-pink-400 rounded-full animate-[pulse_0.4s_infinite_0.2s]" />
                      <span className="w-[2px] bg-pink-400 rounded-full animate-[pulse_0.8s_infinite_0.4s]" />
                    </div>
                  )}
                </div>
              </div>

              {/* Close Button overlay */}
              <button
                onClick={closeCapsule}
                className="fixed top-4 right-4 md:absolute md:top-4 md:right-4 z-50 text-gray-400 hover:text-white text-lg w-8 h-8 rounded-full bg-[#0c0a0f]/80 md:bg-white/5 flex items-center justify-center hover:bg-white/10 border border-white/10 md:border-none shadow-lg md:shadow-none"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
export default MemoryCapsules;
