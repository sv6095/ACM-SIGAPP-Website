"use client";

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LiquidMorphProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  speed?: number;
}

export default function LiquidMorph({ 
  children, 
  className = '', 
  intensity = 20, 
  speed = 2 
}: LiquidMorphProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      ref={ref}
      className={`liquid-morph ${className}`}
      animate={{
        borderRadius: [
          `${50}% ${50}% ${50}% ${50}%`,
          `${50 + intensity * mousePosition.x}% ${50 - intensity * mousePosition.y}% ${50 + intensity * (1 - mousePosition.x)}% ${50 - intensity * (1 - mousePosition.y)}%`,
          `${50}% ${50}% ${50}% ${50}%`
        ]
      }}
      transition={{
        duration: speed,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      style={{
        background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(0, 229, 255, 0.1), transparent)`
      }}
    >
      {children}
    </motion.div>
  );
}
