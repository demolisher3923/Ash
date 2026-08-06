import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Counter from '../components/reactbits/Counter';

export function LoadingScreen({ onEnter }) {
  const [value, setValue] = useState(0);
  const [hasSettled, setHasSettled] = useState(false);
  const [isZooming, setIsZooming] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [scaleTarget, setScaleTarget] = useState(20);
  const counterRef = useRef(null);

  // If old memory data exists in localStorage, clear it and clear cookies.
  useEffect(() => {
    try {
      const keysToCheck = ['aesha_os_achievements', 'aesha_os_milestones'];
      const hasOld = keysToCheck.some(k => !!localStorage.getItem(k));
      if (hasOld) {
        keysToCheck.forEach(k => localStorage.removeItem(k));

        // clear all cookies (best-effort)
        const cookies = document.cookie.split(';').map(c => c.trim()).filter(Boolean);
        cookies.forEach(c => {
          const eqPos = c.indexOf('=');
          const name = eqPos > -1 ? c.substr(0, eqPos) : c;
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        });
      }
    } catch {
      // ignore in environments without storage or cookie access
    }
  }, []);

  useEffect(() => {
    let raf = null;
    const start = performance.now();
    const totalDuration = 3200; // ms (reduced)

    // phases used to create high -> low -> high -> settle patterns
    const phases = [
      { t0: 0.0, t1: 0.25, from: 0, to: 48 },
      { t0: 0.25, t1: 0.5, from: 48, to: 14 },
      { t0: 0.5, t1: 0.8, from: 14, to: 40 },
      { t0: 0.8, t1: 1.0, from: 40, to: 22 }
    ];

    function easeOutCubic(x) {
      return 1 - Math.pow(1 - x, 3);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / totalDuration, 1);

      // find active phase
      const phase = phases.find(p => progress >= p.t0 && progress <= p.t1) || phases[phases.length - 1];
      const localT = (progress - phase.t0) / (phase.t1 - phase.t0);
      const eased = easeOutCubic(Math.max(0, Math.min(1, localT)));
      // base value follows smooth interpolation
      const base = lerp(phase.from, phase.to, eased);
      // add a small gentle wobble for natural motion (reduced amplitude)
      const wobble = Math.sin(progress * Math.PI * 8) * (1 - progress) * 1.2;
      const current = Math.max(0, Math.round(base + wobble));

      setValue(current);

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        // final settle — freeze the display at 22 (no more rolling digits)
        setValue(22);
        setHasSettled(true);
        // Little pause on 22 so she can see the birthday, then zoom into the page
        setTimeout(() => {
          // compute a scale target that will fully cover the viewport on mobile/desktop
          try {
            const el = counterRef.current;
            if (el) {
              const rect = el.getBoundingClientRect();
              const scaleX = window.innerWidth / rect.width;
              const scaleY = window.innerHeight / rect.height;
              const computed = Math.max(scaleX, scaleY) * 1.15;
              setScaleTarget(Math.max(12, Math.min(40, computed)));
            }
          } catch {
            // fallback to default
            setScaleTarget(20);
          }

          setIsZooming(true);
          // reduce delay: call onEnter immediately so Hero mounts while overlay animates
          onEnter();
          // fade the black overlay out only after the zoom + flash complete
          setTimeout(() => setIsDone(true), 1500);
        }, 900);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onEnter]);

  return (
    <motion.div
      className="fixed inset-0 z-[500] bg-[#0c0a0f] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: isDone ? 0 : 1 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      style={{ pointerEvents: isZooming ? 'none' : 'auto' }}
    >
      <motion.div
        ref={counterRef}
        animate={isZooming ? { scale: scaleTarget, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.35, delay: 0.7 }
        }}
        style={{ willChange: 'transform, opacity', transformOrigin: 'center center' }}
      >
        {hasSettled ? (
          <span
            className="flex items-center justify-center text-white font-black leading-none"
            style={{ fontSize: 160, fontWeight: 900, gap: 8, fontVariantNumeric: 'tabular-nums' }}
          >
            <span>2</span>
            <span>2</span>
          </span>
        ) : (
          <Counter
            value={value}
            places={[10, 1]}
            fontSize={160}
            gap={8}
            textColor="white"
            fontWeight={900}
            containerStyle={{ display: 'block' }}
            counterStyle={{ textAlign: 'center' }}
          />
        )}
      </motion.div>

      {isZooming && (
        <motion.div
          className="absolute inset-0 z-[510] pointer-events-none bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1] }}
          transition={{ duration: 0.6, times: [0, 0.35, 1], delay: 0.7, ease: 'easeInOut' }}
        />
      )}
    </motion.div>
  );
}

export default LoadingScreen;
