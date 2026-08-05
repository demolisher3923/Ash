import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Heart, Calendar } from 'lucide-react';
import { playClick } from '../utils/sound';
import confetti from 'canvas-confetti';
import Aurora from '../components/reactbits/Aurora';
import Waves from '../components/reactbits/Waves';
import BlurText from '../components/reactbits/BlurText';
import ShinyText from '../components/reactbits/ShinyText';

export function Hero() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [celebrated, setCelebrated] = useState(false);
  const heroRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const wasCountingRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date('2026-08-07T00:00:00+05:30');
      const difference = targetDate - new Date();
      let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      setCountdown(timeLeft);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  // Trigger falling confetti once when the "Birthday Boot" countdown actively
  // completes (never immediately after the hero/loading finishes).
  useEffect(() => {
    const isZero =
      countdown.days === 0 && countdown.hours === 0 && countdown.minutes === 0 && countdown.seconds === 0;

    if (isZero && wasCountingRef.current && !celebrated && confettiCanvasRef.current && heroRef.current) {
      setCelebrated(true);

      // create a confetti instance bound to the hero canvas
      const myConfetti = confetti.create(confettiCanvasRef.current, { resize: true, useWorker: true });

      const duration = 3000;
      const end = Date.now() + duration;

      function frame() {
        // spawn a moderate burst from a random horizontal position spanning the hero
        myConfetti({
          particleCount: 12,
          startVelocity: 20,
          gravity: 0.6,
          ticks: 200,
          spread: 120,
          origin: { x: Math.random(), y: Math.random() * 0.35 }
        });

        // also spawn some slower, larger pieces appearing across the middle area
        myConfetti({
          particleCount: 6,
          startVelocity: 6,
          gravity: 0.4,
          ticks: 300,
          spread: 160,
          origin: { x: Math.random(), y: 0.35 + Math.random() * 0.5 }
        });

        if (Date.now() < end) requestAnimationFrame(frame);
      }

      frame();
    }

    if (!isZero) {
      wasCountingRef.current = true;
    }
  }, [countdown, celebrated]);

  const handleStartJourney = () => {
    playClick();
    // Scroll to timeline section
    const nextSection = document.getElementById('timeline-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={heroRef} className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-16 px-4 select-none bg-[#0c0a0f]">
      {/* Confetti canvas overlay covering the hero */}
      <canvas ref={confettiCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-30" />
      {/* Primary Aurora Background FX */}
      <Aurora
        className="opacity-95"
        colorStops={['#f472b6', '#a855f7', '#38bdf8']}
        speed={1.1}
        amplitude={1.1}
        blend={0.6}
      />
      <Waves lineColor="#f472b6" waveSpeedX={0.008} waveSpeedY={0.004} waveAmpX={24} waveAmpY={14} xGap={10} yGap={28} className="opacity-50 pointer-events-none" />

      {/* Floating Sparkles & Light Orbs */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-12 left-[12%] w-3 h-3 bg-pink-400 rounded-full animate-float blur-[1px]" />
        <div className="absolute top-[35%] right-[12%] w-4 h-4 bg-purple-400 rounded-full animate-float-slow [animation-delay:2s] blur-[1px]" />
        <div className="absolute bottom-[22%] left-[18%] w-2.5 h-2.5 bg-sky-400 rounded-full animate-float [animation-delay:4s] blur-[1px]" />
        <div className="absolute bottom-16 right-[28%] w-3.5 h-3.5 bg-yellow-300 rounded-full animate-float-slow [animation-delay:1s] blur-[1px]" />
      </div>

      {/* Main Hero Container */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="w-full max-w-4xl text-center flex flex-col items-center gap-8 relative z-10"
      >
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/10 border border-white/15 rounded-full text-xs font-semibold text-purple-300 font-heading tracking-wide mb-2 backdrop-blur-md shadow-lg"
        >
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 animate-pulse" />
          <span>AESHA v22.0 • BEST FRIEND EDITION</span>
        </motion.div>

        <div className="space-y-4">
          <BlurText
            text="Hello, Aesha."
            className="justify-center text-4xl sm:text-5xl md:text-7xl font-extrabold font-heading tracking-tight leading-none text-white drop-shadow-2xl"
            delay={0.08}
            duration={0.8}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-xl text-gray-300 max-w-2xl font-light font-heading leading-relaxed px-4 md:px-0"
          >
            <ShinyText text="This isn’t just a birthday wish. It’s a collection of moments, memories, and little things that made our friendship unforgettable." className="text-inherit" shineColor="#f472b6" color="#d1d5db" speed={3.2} />
          </motion.p>
        </div>

        {/* Birthday Countdown widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex gap-2.5 sm:gap-4 p-3.5 sm:p-4 glass-premium border-white/15 rounded-2xl md:rounded-3xl shadow-2xl w-full max-w-md my-4 justify-around text-center items-center backdrop-blur-xl"
        >
          <div className="hidden sm:flex flex-col items-center">
            <Calendar className="w-5 h-5 text-pink-400 mb-1" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-heading">Birthday Boot</span>
          </div>

          <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />

          {/* Time fields */}
          <div className="flex gap-2 sm:gap-3">
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-extrabold font-heading text-white">{countdown.days}</span>
              <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">Days</span>
            </div>
            <span className="text-xl font-bold text-gray-600">:</span>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-extrabold font-heading text-white">{String(countdown.hours).padStart(2, '0')}</span>
              <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">Hrs</span>
            </div>
            <span className="text-xl font-bold text-gray-600">:</span>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-extrabold font-heading text-white">{String(countdown.minutes).padStart(2, '0')}</span>
              <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">Mins</span>
            </div>
            <span className="text-xl font-bold text-gray-600">:</span>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-extrabold font-heading text-pink-400">{String(countdown.seconds).padStart(2, '0')}</span>
              <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">Secs</span>
            </div>
          </div>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col items-center gap-4 mt-2"
        >
          <button
            onClick={handleStartJourney}
            className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold font-heading text-sm shadow-2xl hover:scale-105 active:scale-95 hover:shadow-pink-500/30 border border-white/20 transition-all flex items-center gap-2.5 cursor-pointer"
          >
            <span>Begin the Journey</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
          <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Scroll or Click to Boot memories</span>
        </motion.div>
      </motion.div>

      {/* Scroll down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-gray-500">Scroll</span>
        <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-pink-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
export default Hero;
