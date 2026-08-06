import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { setAmbientVolume, playAchievement, playClick } from '../utils/sound';
import confetti from 'canvas-confetti';
import Aurora from '../components/reactbits/Aurora';

const EYEBROW = 'Aesha v22.0 • The Final Page';
const TITLE = 'Before the Last Page';
const INTRO = "This is the last page, but not the end. Just a few things I want you to remember before you go.";

const THANK_YOU_LINES = [
  'Thank you for turning ordinary days into something worth remembering.',
  'Thank you for laughing at my jokes before I even finished them.',
  'Thank you for the quiet support you never made a big deal of.',
  'Thank you for celebrating my wins like they were yours.',
  'Thank you for the honesty, the patience, and the warmth in between.',
  'Thank you for showing up, even on the days that were hard.',
  'Thank you for being the friend I didn\u2019t know I was hoping for.',
  'Thank you for making this chapter one I never want to close.'
];

const FINAL_WISH =
  "Aesha, here is the wish I've saved for the very end. May your 22nd year be gentle when it needs to be and exciting when you're ready for it. May you stay healthy, laugh often, and sleep well. May the work you love come back to you with success, and may every door you've been quietly hoping for finally open. May you find peace on the heavy days and courage on the big ones. May this year hand you beautiful memories \u2014 and may you make a few you'll look back on and smile at. Whatever comes next, I hope you step into it knowing you're more than ready. Happy birthday, Aesha.";

const CLOSING_QUOTE =
  "Friendship isn't a story that ends. It's one that keeps writing itself.";
const SIGN_OFF = 'With lots of appreciation,';
const SIGN_NAME = 'Ajay \u2764\ufe0f';
const FINAL_LINE = 'The best part of our story is still unwritten.';

const STAR_PARTICLES = [
  { top: '14%', left: '12%', size: 3, delay: '0s' },
  { top: '22%', right: '18%', size: 2, delay: '1.2s' },
  { top: '38%', left: '8%', size: 2, delay: '2s' },
  { top: '46%', right: '10%', size: 3, delay: '0.6s' },
  { top: '60%', left: '16%', size: 2, delay: '2.6s' },
  { top: '70%', right: '22%', size: 3, delay: '1.6s' },
  { top: '82%', left: '10%', size: 2, delay: '0.9s' },
  { top: '90%', right: '12%', size: 2, delay: '2.2s' },
  { top: '30%', left: '88%', size: 2, delay: '3s' },
  { top: '78%', left: '88%', size: 3, delay: '1s' }
];

const FADE_UP = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: 'easeOut' }
  }
};

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  return (
    <motion.div
      ref={ref}
      variants={FADE_UP}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ThankYouLines() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.35 } }
  };
  const item = {
    hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };
  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className="mt-12 space-y-3.5"
    >
      {THANK_YOU_LINES.map((line, i) => (
        <motion.div key={i} variants={item} className="flex items-center justify-center gap-2.5">
          <Heart className="w-3 h-3 fill-pink-500 text-pink-500 shrink-0" />
          <span className="text-sm md:text-base text-gray-200 font-light">{line}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}

function WishReveal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const words = FINAL_WISH.split(' ');
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.025, delayChildren: 0.15 } }
  };
  const word = {
    hidden: { opacity: 0, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.45 }
    }
  };
  return (
    <motion.p
      ref={ref}
      variants={container}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className="text-base md:text-lg text-gray-200 font-light leading-relaxed max-w-xl mx-auto"
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block mr-[0.28em]">
          {w}
        </motion.span>
      ))}
    </motion.p>
  );
}

export function BirthdayFinale() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const [closing, setClosing] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  // Quiet the ambient music while this closing chapter is on screen
  useEffect(() => {
    setAmbientVolume(isInView ? 0.08 : 0.5);
  }, [isInView]);

  // Gentle confetti as the final line settles in
  useEffect(() => {
    if (!showFinal) return;
    const t = setTimeout(() => {
      playAchievement();
      confetti({
        particleCount: 60,
        spread: 90,
        startVelocity: 30,
        origin: { y: 0.4 },
        colors: ['#f472b6', '#a855f7', '#fbbf24', '#ffffff']
      });
    }, 700);
    return () => clearTimeout(t);
  }, [showFinal]);

  const handleCloseBook = () => {
    playClick();
    setClosing(true);
    setTimeout(() => setShowFinal(true), 900);
  };

  const handleReplay = () => {
    playClick();
    setShowFinal(false);
    setClosing(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full flex flex-col items-center justify-center bg-[#0c0a0f] py-28 px-4 select-none overflow-hidden"
    >
      {/* Soft background */}
      <Aurora className="opacity-40" colorStops={['#f472b6', '#a855f7', '#fbbf24']} speed={0.9} intensity={0.35} />
      {STAR_PARTICLES.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/40 animate-[float_7s_ease-in-out_infinite]"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
            animationDelay: s.delay
          }}
        />
      ))}

      {/* Content */}
      <motion.div
        animate={{ opacity: closing ? 0 : 1, scale: closing ? 0.97 : 1 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="relative z-10 w-full max-w-2xl text-center"
      >
        <Reveal>
          <span className="text-[10px] md:text-xs font-bold font-mono text-pink-400 tracking-widest uppercase">
            {EYEBROW}
          </span>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-3 font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            {TITLE}
          </h2>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-5 text-sm md:text-base text-gray-400 font-light leading-relaxed max-w-md mx-auto">
            {INTRO}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-14 text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500">
            A Few Thank Yous
          </p>
        </Reveal>
        <ThankYouLines />

        <Reveal delay={0.1}>
          <div className="my-14 h-px w-40 mx-auto bg-gradient-to-r from-transparent via-pink-400/40 to-transparent" />
        </Reveal>

        <WishReveal />

        <Reveal delay={0.15}>
          <blockquote className="mt-14 font-handwritten text-2xl md:text-3xl text-pink-300 leading-relaxed">
            &ldquo;{CLOSING_QUOTE}&rdquo;
          </blockquote>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 space-y-1.5">
            <p className="font-handwritten text-xl text-gray-400">{SIGN_OFF}</p>
            <p className="font-handwritten text-3xl md:text-4xl font-bold text-pink-400">{SIGN_NAME}</p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <button
            onClick={handleCloseBook}
            className="mt-16 inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-pink-300/25 bg-pink-500/10 text-pink-200 text-xs font-bold font-heading tracking-wide hover:bg-pink-500/20 hover:border-pink-300/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
            Close the Book
          </button>
        </Reveal>
      </motion.div>

      {/* Final screen — one sentence, centered */}
      {showFinal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[500] bg-[#0c0a0f] flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="absolute w-80 h-80 rounded-full bg-pink-500/10 blur-3xl" />
          <div className="absolute w-52 h-52 rounded-full bg-purple-500/10 blur-3xl -translate-x-24" />
          <motion.p
            initial={{ opacity: 0, filter: 'blur(14px)', scale: 0.98 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="relative font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-snug max-w-2xl"
          >
            {FINAL_LINE}
          </motion.p>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            onClick={handleReplay}
            className="relative mt-12 inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-500 hover:text-pink-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Replay the journey
          </motion.button>
        </motion.div>
      )}
    </section>
  );
}
export default BirthdayFinale;
