import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Heart, RotateCcw } from 'lucide-react';
import { setAmbientVolume, playAchievement, playClick } from '../utils/sound';
import confetti from 'canvas-confetti';
import Aurora from '../components/reactbits/Aurora';

const FINALE_LINES = [
  "Out of all the people in this world,",
  "I'm grateful our paths crossed.",
  "Thank you for every memory.",
  "Thank you for every laugh.",
  "Thank you for being you.",
  "Happy Birthday Aesha ❤️"
];

const BALLOONS = [
  { left: '6%', dur: 10, delay: 0, drift: 36, sway: 9, size: 'w-11 h-13', color: '#f472b6', dark: '#be185d' },
  { left: '18%', dur: 12, delay: 2, drift: -30, sway: -10, size: 'w-9 h-11', color: '#a855f7', dark: '#6b21a8' },
  { left: '30%', dur: 9, delay: 4, drift: 48, sway: 12, size: 'w-12 h-14', color: '#fbbf24', dark: '#b45309' },
  { left: '46%', dur: 13, delay: 1, drift: -42, sway: -8, size: 'w-10 h-12', color: '#38bdf8', dark: '#0369a1' },
  { left: '60%', dur: 10.5, delay: 3, drift: 30, sway: 10, size: 'w-12 h-14', color: '#34d399', dark: '#047857' },
  { left: '74%', dur: 11.5, delay: 0.5, drift: -34, sway: -11, size: 'w-9 h-11', color: '#fb7185', dark: '#be123c' },
  { left: '88%', dur: 9.5, delay: 5, drift: 40, sway: 9, size: 'w-11 h-13', color: '#c084fc', dark: '#7e22ce' }
];

function BalloonField() {
  const rise = () => -(window.innerHeight + 260);
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
      {BALLOONS.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute ${b.size}`}
          style={{ left: b.left, bottom: -170 }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: rise(),
            opacity: [0, 1, 1, 0],
            x: [0, b.drift, -b.drift, 0]
          }}
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' }}
        >
          <motion.div
            animate={{ rotate: [0, b.sway, 0, -b.sway, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            <div
              className="balloon w-full h-full"
              style={{
                background: `radial-gradient(circle at 32% 24%, rgba(255,255,255,0.9) 0%, ${b.color} 42%, ${b.dark} 100%)`
              }}
            >
              <span className="balloon-string" />
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

export function BirthdayFinale() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const [showButton, setShowButton] = useState(false);

  // Soften volume when finale enters view and fire massive explosions
  useEffect(() => {
    if (isInView) {
      setAmbientVolume(0.08); // quiet down background music

      // Trigger massive confetti cascades
      const end = Date.now() + 3 * 1000; // 3 seconds
      const colors = ['#f472b6', '#a855f7', '#fbbf24', '#38bdf8'];
      
      const frame = () => {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        } else {
          setShowButton(true);
          // Big celebratory burst
          confetti({
            particleCount: 180,
            spread: 130,
            startVelocity: 45,
            origin: { y: 0.4 },
            colors: colors
          });
          confetti({
            particleCount: 80,
            angle: 60,
            spread: 70,
            origin: { x: 0, y: 0.6 },
            colors: colors
          });
          confetti({
            particleCount: 80,
            angle: 120,
            spread: 70,
            origin: { x: 1, y: 0.6 },
            colors: colors
          });
        }
      };
      frame();
      playAchievement();
    } else {
      setAmbientVolume(0.5); // restore volume when leaving
      setShowButton(false);
    }
  }, [isInView]);

  // Canvas-based Fireworks Particle Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let fireworks = [];
    let particles = [];

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.tx = Math.random() * canvas.width;
        this.ty = Math.random() * (canvas.height * 0.5);
        this.speed = 4;
        this.angle = Math.atan2(this.ty - this.y, this.tx - this.x);
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.hue = Math.random() * 360;
        this.trail = [];
      }

      update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > 15) this.trail.shift();

        this.x += this.vx;
        this.y += this.vy;

        const dist = Math.hypot(this.tx - this.x, this.ty - this.y);
        if (dist < 6) {
          // Explode!
          explode(this.tx, this.ty, this.hue);
          return false;
        }
        return true;
      }

      draw() {
        ctx.save();
        ctx.strokeStyle = `hsla(${this.hue}, 100%, 70%, 0.6)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (this.trail.length > 0) {
          ctx.moveTo(this.trail[0].x, this.trail[0].y);
          for (let i = 1; i < this.trail.length; i++) {
            ctx.lineTo(this.trail[i].x, this.trail[i].y);
          }
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    class Particle {
      constructor(x, y, hue) {
        this.x = x;
        this.y = y;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 4 + 1;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.gravity = 0.08;
        this.alpha = 1.0;
        this.decay = Math.random() * 0.015 + 0.01;
        this.hue = hue;
      }

      update() {
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
        return this.alpha > 0;
      }

      draw() {
        ctx.save();
        ctx.fillStyle = `hsla(${this.hue}, 100%, 75%, ${this.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${this.hue}, 100%, 75%, 0.4)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const explode = (x, y, hue) => {
      const pCount = 60;
      for (let i = 0; i < pCount; i++) {
        particles.push(new Particle(x, y, hue));
      }
    };

    const loop = () => {
      // Semi-transparent black clear to create motion blur trails
      ctx.fillStyle = 'rgba(12, 10, 15, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Randomly spawn fireworks when active in viewport
      if (isInView && Math.random() < 0.05 && fireworks.length < 5) {
        fireworks.push(new Firework());
      }

      fireworks = fireworks.filter(f => {
        const keep = f.update();
        if (keep) f.draw();
        return keep;
      });

      particles = particles.filter(p => {
        const keep = p.update();
        if (keep) p.draw();
        return keep;
      });

      animationId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [isInView]);

  const handleReplay = () => {
    playClick();
    if (window.lenis) {
      window.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0c0a0f] py-20 px-4 select-none overflow-hidden"
    >
      {/* Climax balloon field */}
      {isInView && <BalloonField />}

      {/* Background Aurora FX */}
      <Aurora className="opacity-70" colorStops={['#f472b6', '#a855f7', '#fbbf24']} speed={0.9} intensity={0.45} />

      {/* Background Starry Sky Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />


      {/* Star overlay glows */}
      <div className="absolute top-10 right-10 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
      <div className="absolute bottom-20 left-12 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse [animation-delay:1.5s]" />

      {/* Climax Emotional Message */}
      <div className="w-full max-w-3xl text-center relative z-10 space-y-6 md:space-y-8 px-4">
        {isInView && (
          <div className="space-y-4 md:space-y-6">
            {FINALE_LINES.map((line, idx) => {
              const isLast = idx === FINALE_LINES.length - 1;
              return (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 1.0, delay: idx * 0.8 }}
                  className={`tracking-tight ${
                    isLast
                      ? 'text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-300 drop-shadow-2xl py-4 font-heading'
                      : 'text-lg md:text-2xl text-gray-300 font-light leading-relaxed'
                  }`}
                >
                  {line}
                </motion.p>
              );
            })}
          </div>
        )}

        {/* Replay Journey CTA */}
        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4 mt-12"
          >
            <button
              onClick={handleReplay}
              className="group px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-full font-bold font-heading text-xs shadow-xl hover:scale-105 active:scale-95 hover:shadow-purple-500/20 hover:shadow-2xl border border-white/10 transition-all flex items-center gap-2.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform" />
              <span>Replay Journey</span>
            </button>
            <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              Certified Best Friend Protocol Complete
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
            </span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
export default BirthdayFinale;
