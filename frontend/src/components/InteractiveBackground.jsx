import React from 'react';
import { motion } from 'framer-motion';

const Blob = ({ color, size, top, left, duration }) => (
  <motion.div
    animate={{
      x: [0, 50, -50, 0],
      y: [0, -50, 50, 0],
      scale: [1, 1.2, 0.8, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      filter: 'blur(100px)',
      opacity: 0.25,
      zIndex: -1,
      top,
      left
    }}
  />
);

const InteractiveBackground = () => (
  <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: -1, overflow: 'hidden' }}>
    <Blob color="#D8F3DC" size="600px" top="-10%" left="-10%" duration={20} />
    <Blob color="#F4A261" size="500px" top="60%" left="70%" duration={25} />
    <Blob color="#40916C" size="400px" top="20%" left="60%" duration={18} />
    <Blob color="#A4CCAB" size="550px" top="70%" left="-5%" duration={22} />
  </div>
);

export default InteractiveBackground;
