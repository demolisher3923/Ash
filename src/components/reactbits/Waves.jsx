import { motion } from 'framer-motion';

export default function Waves({
  lineColor = '#f472b6',
  waveSpeedX = 0.006,
  waveSpeedY = 0.003,
  waveAmpX = 18,
  waveAmpY = 10,
  xGap = 16,
  yGap = 28,
  className = ''
}) {
  const waves = Array.from({ length: 5 }, (_, index) => ({
    id: index,
    top: 10 + index * 12,
    height: 28 + index * 8,
    delay: index * 0.14
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {waves.map((wave) => (
        <motion.div
          key={wave.id}
          className="absolute left-[-10%] right-[-10%] rounded-full border"
          style={{
            top: `${wave.top}%`,
            height: `${wave.height}%`,
            borderColor: `${lineColor}33`,
            borderWidth: 1,
            opacity: 0.65 - wave.id * 0.08
          }}
          animate={{ x: [0, 18, -12, 0], y: [0, -10, 8, 0], scale: [1, 1.02, 0.99, 1] }}
          transition={{ duration: 8 + wave.id * 1.2, repeat: Infinity, delay: wave.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
