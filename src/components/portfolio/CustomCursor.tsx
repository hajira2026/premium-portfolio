'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [cursorText, setCursorText] = useState('');
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Smooth spring animation for cursor following
  const springConfig = { damping: 30, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Smooth cursor movement
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Hover detection for interactive elements
    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest('a, button, .hoverable, [data-cursor-hover]');
      
      if (hoverable) {
        setIsHovering(true);
        // Check for custom cursor text
        const customText = hoverable.getAttribute('data-cursor-text');
        if (customText) {
          setCursorText(customText);
        }
      }
    };

    const handleHoverEnd = () => {
      setIsHovering(false);
      setCursorText('');
    };

    if (!isMobile) {
      document.addEventListener('mousemove', moveCursor);
      document.addEventListener('mouseenter', handleMouseEnter);
      document.addEventListener('mouseleave', handleMouseLeave);
      document.addEventListener('mouseover', handleHoverStart);
      document.addEventListener('mouseout', handleHoverEnd);
      document.body.classList.add('custom-cursor-active');
    }

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleHoverStart);
      document.removeEventListener('mouseout', handleHoverEnd);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', checkMobile);
    };
  }, [cursorX, cursorY, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Main cursor - outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 1.8 : 1,
            opacity: isVisible ? 0.5 : 0,
          }}
          transition={{ 
            type: 'spring',
            damping: 20,
            stiffness: 300,
            mass: 0.8
          }}
          className="w-10 h-10 rounded-full border border-white/30"
          style={{
            boxShadow: '0 0 20px rgba(255, 42, 42, 0.2)',
          }}
        />
      </motion.div>

      {/* Core cursor dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 0 : 1,
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ 
            type: 'spring',
            damping: 20,
            stiffness: 400,
          }}
          className="relative"
        >
          <div 
            className="w-2 h-2 rounded-full bg-white"
            style={{
              boxShadow: '0 0 10px #ff2a2a, 0 0 20px rgba(255, 42, 42, 0.3)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Hover state - text or icon */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10001] flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isHovering ? 1 : 0,
            opacity: isHovering ? 1 : 0,
          }}
          transition={{ 
            type: 'spring',
            damping: 15,
            stiffness: 400,
          }}
          className="px-3 py-1.5 rounded-full bg-[#ff2a2a] text-white text-xs font-medium"
        >
          {cursorText || 'View'}
        </motion.div>
      </motion.div>

      {/* Magnetic effect trail */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 2.5 : 1.5,
            opacity: isVisible ? 0.15 : 0,
          }}
          transition={{ 
            type: 'spring',
            damping: 30,
            stiffness: 200,
          }}
          className="w-20 h-20 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 42, 42, 0.3) 0%, transparent 70%)',
          }}
        />
      </motion.div>
    </>
  );
}
