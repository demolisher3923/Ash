import { motion } from 'framer-motion';

export default function BlurText({ text, className = '', delay = 0.06, duration = 0.7 }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {text}
    </motion.h2>
  );
}
