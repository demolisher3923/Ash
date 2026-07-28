import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Heart, Calendar } from 'lucide-react';
import { playClick } from '../utils/sound';
import confetti from 'canvas-confetti';
import { TextGenerateEffect } from '../components/ui/text-generate-effect';
import { BackgroundBeams } from '../components/ui/background-beams';

export function Hero() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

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

  const handleStartJourney = () => {
    playClick();
    
    // Massive confetti spray
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    // Scroll to timeline section
    const nextSection = document.getElementById('timeline-section');
    if (nextSection && window.lenis) {
      window.lenis.scrollTo(nextSection);
    } else if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-16 px-4 select-none">
      {/* Aceternity BackgroundBeams */}
      <BackgroundBeams />
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-[10%] w-2.5 h-2.5 bg-pink-400 rounded-full animate-float" />
        <div className="absolute top-[40%] right-[15%] w-3.5 h-3.5 bg-purple-400 rounded-full animate-float-slow [animation-delay:2s]" />
        <div className="absolute bottom-[20%] left-[20%] w-2 h-2 bg-light-blue rounded-full animate-float [animation-delay:4s]" />
        <div className="absolute bottom-12 right-[30%] w-3 h-3 bg-yellow-300 rounded-full animate-float-slow [animation-delay:1s]" />
      </div>

      {/* Main Container */}
      <div className="w-full max-w-4xl text-center flex flex-col items-center gap-8 relative z-10">
        
        {/* Apple style badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-purple-300 font-heading tracking-wide mb-2"
        >
          <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
          <span>AESHA OS v22.0 • BEST FRIEND EDITION</span>
        </motion.div>

        {/* Immersive Launch Titles — Aceternity TextGenerateEffect */}
        <div className="space-y-4">
          <TextGenerateEffect
            words="Aesha OS v22.0"
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold font-heading tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-200 drop-shadow-lg"
            duration={0.8}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-xl text-gray-300 max-w-2xl font-light font-heading leading-relaxed px-4 md:px-0"
          >
            The most beautiful, loyal, and loved person ever created has successfully launched and compiled.
          </motion.p>
        </div>

        {/* Birthday Countdown widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex gap-4 p-4 glass border-white/10 rounded-2xl md:rounded-3xl shadow-xl w-full max-w-md my-4 justify-around text-center items-center"
        >
          <div className="flex flex-col items-center">
            <Calendar className="w-5 h-5 text-pink-400 mb-1" />
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-heading">Birthday Boot</span>
          </div>
          
          <div className="h-8 w-[1px] bg-white/10" />

          {/* Time fields */}
          <div className="flex gap-3">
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
            className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold font-heading text-sm shadow-xl hover:scale-105 active:scale-95 hover:shadow-pink-500/20 hover:shadow-2xl border border-white/10 transition-all flex items-center gap-2.5 cursor-pointer"
          >
            <span>Start The Journey</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
          <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Scroll or Click to Boot memories</span>
        </motion.div>
      </div>
    </section>
  );
}
export default Hero;
