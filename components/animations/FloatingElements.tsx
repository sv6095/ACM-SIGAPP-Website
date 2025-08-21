"use client";
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface FloatingElement {
  id: string;
  element: React.ReactNode;
  x: number;
  y: number;
  delay: number;
  duration: number;
  size: 'small' | 'medium' | 'large';
}

interface FloatingElementsProps {
  elements: FloatingElement[];
  className?: string;
}

export default function FloatingElements({ elements, className = '' }: FloatingElementsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'small':
        return 'w-2 h-2';
      case 'medium':
        return 'w-4 h-4';
      case 'large':
        return 'w-6 h-6';
      default:
        return 'w-3 h-3';
    }
  };

  const floatingVariants = {
    animate: (custom: { delay: number; duration: number }) => ({
      y: [-20, 20, -20],
      x: [-10, 10, -10],
      rotate: [0, 180, 360],
      transition: {
        duration: custom.duration,
        delay: custom.delay,
        repeat: Infinity,
        ease: "easeInOut"
      }
    })
  };

  return (
    <div 
      ref={containerRef}
      className={`floating-elements-container absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute ${getSizeClasses(element.size)}`}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
          custom={{ delay: element.delay, duration: element.duration }}
          variants={floatingVariants}
          animate="animate"
        >
          {element.element}
        </motion.div>
      ))}
    </div>
  );
}

// Predefined floating elements for different sections
export const TechFloatingElements: FloatingElement[] = [
  {
    id: 'code-1',
    element: <div className="w-full h-full bg-neon-cyan/20 rounded-full blur-sm" />,
    x: 10,
    y: 20,
    delay: 0,
    duration: 6,
    size: 'small'
  },
  {
    id: 'code-2',
    element: <div className="w-full h-full bg-neon-purple/20 rounded-full blur-sm" />,
    x: 85,
    y: 60,
    delay: 2,
    duration: 8,
    size: 'medium'
  },
  {
    id: 'code-3',
    element: <div className="w-full h-full bg-neon-cyan/15 rounded-full blur-sm" />,
    x: 70,
    y: 10,
    delay: 4,
    duration: 7,
    size: 'small'
  },
  {
    id: 'code-4',
    element: <div className="w-full h-full bg-neon-purple/15 rounded-full blur-sm" />,
    x: 20,
    y: 80,
    delay: 1,
    duration: 9,
    size: 'large'
  }
];

export const HeroFloatingElements: FloatingElement[] = [
  {
    id: 'hero-1',
    element: <div className="w-full h-full bg-gradient-to-r from-neon-cyan/30 to-neon-purple/30 rounded-full blur-md" />,
    x: 15,
    y: 30,
    delay: 0,
    duration: 10,
    size: 'large'
  },
  {
    id: 'hero-2',
    element: <div className="w-full h-full bg-neon-cyan/20 rounded-full blur-sm" />,
    x: 80,
    y: 70,
    delay: 3,
    duration: 8,
    size: 'medium'
  },
  {
    id: 'hero-3',
    element: <div className="w-full h-full bg-neon-purple/25 rounded-full blur-sm" />,
    x: 60,
    y: 15,
    delay: 6,
    duration: 12,
    size: 'small'
  }
];
