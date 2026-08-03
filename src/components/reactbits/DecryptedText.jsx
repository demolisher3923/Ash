import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

export default function DecryptedText({
  text,
  className = '',
  encryptedClassName = '',
  animateOn = 'view',
  sequential = false,
  speed = 40
}) {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setRevealed(true);
      return;
    }

    const timer = window.setTimeout(() => setRevealed(true), 250);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  const characters = useMemo(() => Array.from(text), [text]);

  return (
    <motion.span
      initial={false}
      animate={{ opacity: 1 }}
      className={className}
    >
      {characters.map((char, index) => {
        const shouldReveal = revealed || animateOn === 'hover' || !sequential;
        const isVisible = shouldReveal && (sequential ? index < characters.length : true);
        return (
          <motion.span
            key={`${char}-${index}`}
            initial={{ opacity: 0, filter: 'blur(8px)' }}
            animate={{ opacity: isVisible ? 1 : 0, filter: isVisible ? 'blur(0px)' : 'blur(8px)' }}
            transition={{ duration: 0.18, delay: sequential ? index * 0.015 : 0, ease: 'easeOut' }}
            className={isVisible ? className : encryptedClassName}
          >
            {char}
          </motion.span>
        );
      })}
    </motion.span>
  );
}
