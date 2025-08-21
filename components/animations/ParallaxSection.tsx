"use client";
import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  offset?: number;
}

export default function ParallaxSection({
  children,
  speed = 0.5,
  direction = 'up',
  className = '',
  offset = 0
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const getTransform = () => {
    switch (direction) {
      case 'up':
        return useTransform(scrollYProgress, [0, 1], [offset, -offset * speed]);
      case 'down':
        return useTransform(scrollYProgress, [0, 1], [-offset, offset * speed]);
      case 'left':
        return useTransform(scrollYProgress, [0, 1], [offset, -offset * speed]);
      case 'right':
        return useTransform(scrollYProgress, [0, 1], [-offset, offset * speed]);
      default:
        return useTransform(scrollYProgress, [0, 1], [0, 0]);
    }
  };

  const y = direction === 'up' || direction === 'down' ? getTransform() : 0;
  const x = direction === 'left' || direction === 'right' ? getTransform() : 0;

  return (
    <motion.div
      ref={ref}
      className={`parallax-section ${className}`}
      style={{
        y,
        x,
        willChange: 'transform'
      }}
    >
      {children}
    </motion.div>
  );
}
