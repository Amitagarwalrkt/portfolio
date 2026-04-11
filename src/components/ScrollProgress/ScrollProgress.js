import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import './ScrollProgress.css';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      setScrollPercentage(Math.round(latest * 100));
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <>
      {/* Progress Bar */}
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
      />

      {/* Progress Indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="progress-text">{scrollPercentage}%</div>
        <motion.div
          className="progress-circle"
          animate={{
            scale: scrollPercentage === 100 ? [1, 1.2, 1] : 1,
            rotate: scrollPercentage === 100 ? 360 : 0,
          }}
          transition={{
            scale: { duration: 0.3 },
            rotate: { duration: 0.5 }
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20">
            <motion.path
              d="M10 2 L10 10 L16 10"
              stroke="var(--clr-primary)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: scrollYProgress.get() }}
              transition={{ duration: 0.5 }}
            />
          </svg>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ScrollProgress;