import { motion, useReducedMotion } from 'framer-motion';

export default function Plasma({
  color = '#a855f7',
  speed = 0.6,
  opacity = 0.25,
  scale = 1,
  mouseInteractive = false,
  renderScale = 1,
  className = ''
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`pointer-events-none absolute inset-0 ${className}`}
      animate={reduceMotion ? undefined : { rotate: [0, 8, -6, 0], scale: [1, 1.04, 0.97, 1] }}
      transition={{ duration: speed * 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        background: `radial-gradient(circle, ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 0%, transparent 62%)`,
        transform: `scale(${scale})`,
        opacity: opacity,
        filter: `blur(${24 * renderScale}px)`
      }}
    />
  );
}
