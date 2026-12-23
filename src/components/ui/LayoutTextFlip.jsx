import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/* A fixed lead-in followed by a word that flips through a list, the box
   resizing smoothly around each word. Port of Aceternity's LayoutTextFlip. */
export default function LayoutTextFlip({ text, words, duration = 2800, className = '' }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), duration);
    return () => clearInterval(id);
  }, [words.length, duration]);

  return (
    <span className={`flip ${className}`}>
      {text && <motion.span layout="position" className="flip-lead">{text}</motion.span>}
      <motion.span layout className="flip-box" transition={{ type: 'spring', stiffness: 380, damping: 34 }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            className="flip-word"
            initial={{ y: -40, filter: 'blur(10px)', opacity: 0 }}
            animate={{ y: 0, filter: 'blur(0px)', opacity: 1 }}
            exit={{ y: 50, filter: 'blur(10px)', opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
}
