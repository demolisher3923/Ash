import { motion } from 'framer-motion';

export default function ShinyText({ text, className = '', color = '#ffffff', shineColor = '#f472b6', speed = 2.5 }) {
  return (
    <motion.span
      animate={{ backgroundPosition: ['0% 50%', '200% 50%'] }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      className={`inline-block ${className}`}
      style={{
        color,
        backgroundImage: `linear-gradient(110deg, ${color} 0%, ${shineColor} 50%, ${color} 100%)`,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundSize: '220% 100%'
      }}
    >
      {text}
    </motion.span>
  );
}
