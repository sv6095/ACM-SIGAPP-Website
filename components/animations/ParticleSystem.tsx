"use client";

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
}

interface ParticleSystemProps {
  count?: number;
  className?: string;
  color?: string;
  sizeRange?: [number, number];
  speedRange?: [number, number];
}

export default function ParticleSystem({
  count = 50,
  className = '',
  color = '#00e5ff',
  sizeRange = [1, 3],
  speedRange = [1, 3]
}: ParticleSystemProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * (sizeRange[1] - sizeRange[0]) + sizeRange[0],
          speed: Math.random() * (speedRange[1] - speedRange[0]) + speedRange[0],
          opacity: Math.random() * 0.5 + 0.1
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, [count, sizeRange, speedRange]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: color,
            opacity: particle.opacity
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, particle.opacity, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 3 + particle.speed,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
