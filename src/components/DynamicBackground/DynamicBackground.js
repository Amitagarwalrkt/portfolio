import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './DynamicBackground.css';

const DynamicBackground = () => {
  const { scrollYProgress } = useScroll();
  const [currentSection, setCurrentSection] = useState('home');

  // Transform scroll progress to background properties
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.1, 0.2, 0.15, 0.1]);
  const gradientAngle = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1.2]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects'];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getBackgroundGradient = () => {
    switch (currentSection) {
      case 'home':
        return 'linear-gradient(135deg, rgba(3, 70, 122, 0.1) 0%, rgba(131, 201, 255, 0.05) 50%, rgba(255, 255, 255, 0.02) 100%)';
      case 'about':
        return 'linear-gradient(225deg, rgba(131, 201, 255, 0.08) 0%, rgba(3, 70, 122, 0.06) 50%, rgba(255, 255, 255, 0.03) 100%)';
      case 'projects':
        return 'linear-gradient(315deg, rgba(255, 255, 255, 0.05) 0%, rgba(3, 70, 122, 0.08) 50%, rgba(131, 201, 255, 0.04) 100%)';
      default:
        return 'linear-gradient(135deg, rgba(3, 70, 122, 0.1) 0%, rgba(131, 201, 255, 0.05) 100%)';
    }
  };

  return (
    <motion.div
      className="dynamic-background"
      style={{
        background: getBackgroundGradient(),
        opacity: backgroundOpacity,
        scale,
      }}
    >
      {/* Floating geometric shapes */}
      <motion.div
        className="floating-shape shape-1"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="floating-shape shape-2"
        animate={{
          y: [0, 30, 0],
          x: [0, -15, 0],
          rotate: [0, -180, -360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      <motion.div
        className="floating-shape shape-3"
        animate={{
          y: [0, -25, 0],
          x: [0, 20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />

      {/* Animated gradient overlay */}
      <motion.div
        className="gradient-overlay"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(3, 70, 122, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 20%, rgba(131, 201, 255, 0.08) 0%, transparent 50%)',
            'radial-gradient(circle at 40% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(3, 70, 122, 0.1) 0%, transparent 50%)',
          ]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  );
};

export default DynamicBackground;