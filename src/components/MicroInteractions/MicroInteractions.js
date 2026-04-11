import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './MicroInteractions.css';

const MicroInteractions = () => {
  useEffect(() => {
    // Add click ripple effect to buttons
    const addRippleEffect = (event) => {
      const button = event.currentTarget;
      const circle = document.createElement('span');
      const diameter = Math.max(button.clientWidth, button.clientHeight);
      const radius = diameter / 2;

      const rect = button.getBoundingClientRect();
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${event.clientX - rect.left - radius}px`;
      circle.style.top = `${event.clientY - rect.top - radius}px`;
      circle.classList.add('ripple-effect');

      const ripple = button.querySelector('.ripple-effect');
      if (ripple) {
        ripple.remove();
      }

      button.appendChild(circle);
    };

    // Add magnetic effect to buttons
    const addMagneticEffect = (event) => {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    };

    const removeMagneticEffect = (event) => {
      const button = event.currentTarget;
      button.style.transform = 'translate(0px, 0px)';
    };

    // Add event listeners
    const buttons = document.querySelectorAll('button, .btn-primary, .tech-icons, .project-card-view');
    const links = document.querySelectorAll('a');

    buttons.forEach(button => {
      button.addEventListener('click', addRippleEffect);
      button.addEventListener('mousemove', addMagneticEffect);
      button.addEventListener('mouseleave', removeMagneticEffect);
    });

    links.forEach(link => {
      link.addEventListener('mousemove', addMagneticEffect);
      link.addEventListener('mouseleave', removeMagneticEffect);
    });

    // Cleanup
    return () => {
      buttons.forEach(button => {
        button.removeEventListener('click', addRippleEffect);
        button.removeEventListener('mousemove', addMagneticEffect);
        button.removeEventListener('mouseleave', removeMagneticEffect);
      });

      links.forEach(link => {
        link.removeEventListener('mousemove', addMagneticEffect);
        link.removeEventListener('mouseleave', removeMagneticEffect);
      });
    };
  }, []);

  return (
    <>
      {/* Floating notification for special interactions */}
      <motion.div
        className="interaction-notification"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ✨ Interactive Elements
        </motion.div>
      </motion.div>

      {/* Success animation for form submissions or interactions */}
      <motion.div
        className="success-animation"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
      >
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🎯
        </motion.div>
      </motion.div>
    </>
  );
};

export default MicroInteractions;