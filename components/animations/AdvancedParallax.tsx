"use client";
import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ParallaxLayer {
  id: string;
  element: React.ReactNode;
  speed: number;
  direction?: 'horizontal' | 'vertical' | 'diagonal';
  angle?: number;
  depth?: number;
  opacity?: number;
  scale?: number;
  blur?: number;
  className?: string;
}

interface AdvancedParallaxProps {
  layers: ParallaxLayer[];
  height?: string;
  className?: string;
  perspective?: number;
  enableMouse?: boolean;
  enableScroll?: boolean;
  children?: React.ReactNode;
}

export default function AdvancedParallax({
  layers,
  height = '100vh',
  className = '',
  perspective = 1000,
  enableMouse = true,
  enableScroll = true,
  children
}: AdvancedParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const smoothScrollY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (!enableMouse) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enableMouse]);

  const renderLayer = (layer: ParallaxLayer, index: number) => {
    const baseTransform = enableScroll ? smoothScrollY : 0;
    const mouseTransform = enableMouse ? mousePosition : { x: 0, y: 0 };

    let transformX = 0;
    let transformY = 0;
    let transformZ = 0;
    let transformRotateX = 0;
    let transformRotateY = 0;

    // Calculate transforms based on direction and speed
    switch (layer.direction) {
      case 'horizontal':
        transformX = layer.speed * 100 * (mouseTransform.x - 0.5);
        break;
      case 'vertical':
        transformY = layer.speed * 100 * (mouseTransform.y - 0.5);
        break;
      case 'diagonal':
        transformX = layer.speed * 50 * (mouseTransform.x - 0.5);
        transformY = layer.speed * 50 * (mouseTransform.y - 0.5);
        break;
      default:
        transformX = layer.speed * 30 * (mouseTransform.x - 0.5);
        transformY = layer.speed * 30 * (mouseTransform.y - 0.5);
    }

    // Add scroll-based parallax
    if (enableScroll) {
      transformY += layer.speed * 200 * baseTransform;
      transformZ = (layer.depth || 0) * baseTransform;
    }

    // Add rotation effects
    if (layer.angle) {
      transformRotateX = layer.angle * (mouseTransform.y - 0.5);
      transformRotateY = layer.angle * (mouseTransform.x - 0.5);
    }

    return (
      <motion.div
        key={layer.id}
        className={cn(
          'absolute inset-0 pointer-events-none',
          layer.className
        )}
        style={{
          transformStyle: 'preserve-3d',
          zIndex: index,
          opacity: layer.opacity ?? 1,
          scale: layer.scale ?? 1,
          filter: layer.blur ? `blur(${layer.blur}px)` : 'none'
        }}
        animate={{
          x: transformX,
          y: transformY,
          z: transformZ,
          rotateX: transformRotateX,
          rotateY: transformRotateY
        }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 30,
          mass: 0.5
        }}
      >
        {layer.element}
      </motion.div>
    );
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative overflow-hidden pointer-events-none z-0',
        className
      )}
      style={{
        height,
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d'
      }}
    >
      {/* Parallax layers */}
      {layers.map((layer, index) => renderLayer(layer, index))}
      
      {/* Content layer */}
      <motion.div
        className="relative z-10 h-full flex items-center justify-center pointer-events-auto"
        style={{
          transformStyle: 'preserve-3d'
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Predefined parallax layer configurations
export const createParallaxLayers = {
  hero: (): ParallaxLayer[] => [
    {
      id: 'background-gradient',
      element: (
        <div className="absolute inset-0 bg-gradient-to-br from-bg via-surface to-bg opacity-90" />
      ),
      speed: 0.05,
      direction: 'vertical',
      depth: -100
    },
    {
      id: 'grid-pattern',
      element: (
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 229, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      ),
      speed: 0.15,
      direction: 'diagonal',
      depth: -50
    },
    {
      id: 'floating-particles',
      element: (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-neon-cyan rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${6 + Math.random() * 4}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      ),
      speed: 0.2,
      direction: 'horizontal',
      depth: 50
    },
    {
      id: 'glow-orbs',
      element: (
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-neon-cyan/20 rounded-full blur-xl" />
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-neon-purple/20 rounded-full blur-xl" />
        </div>
      ),
      speed: 0.1,
      direction: 'diagonal',
      depth: 25
    }
  ],
  
  tech: (): ParallaxLayer[] => [
    {
      id: 'tech-background',
      element: (
        <div className="absolute inset-0 bg-gradient-to-r from-surface to-bg" />
      ),
      speed: 0.1,
      direction: 'vertical'
    },
    {
      id: 'code-pattern',
      element: (
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 text-neon-cyan font-mono text-xs">
            {'{'} code {'}'}
          </div>
          <div className="absolute top-20 right-20 text-neon-purple font-mono text-xs">
            function() {'{'}
          </div>
        </div>
      ),
      speed: 0.4,
      direction: 'horizontal',
      depth: -30
    }
  ]
};
