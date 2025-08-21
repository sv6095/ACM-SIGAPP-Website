"use client";
import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';

interface MagneticProps {
  children: React.ReactElement;
  strength?: number;
  scale?: number;
  rotation?: number;
  className?: string;
}

export default function Magnetic({ 
  children, 
  strength = 0.3, 
  scale = 1.1, 
  rotation = 5,
  className = ''
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  
  const rotateX = useTransform(springY, [-100, 100], [rotation, -rotation]);
  const rotateY = useTransform(springX, [-100, 100], [-rotation, rotation]);
  const scaleValue = useSpring(isHovered ? scale : 1, springConfig);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    x.set(distanceX * strength);
    y.set(distanceY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Add floating animation when not hovered
  useEffect(() => {
    if (!isHovered && ref.current) {
      const floatAnimation = () => {
        gsap.to(ref.current, {
          y: -5,
          duration: 2,
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
      };
      
      floatAnimation();
    }
  }, [isHovered]);

  return (
    <motion.div
      ref={ref}
      className={`magnetic-container ${className}`}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        x: springX,
        y: springY,
        rotateX,
        rotateY,
        scale: scaleValue,
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
      whileHover={{
        filter: 'brightness(1.1) contrast(1.1)',
        transition: { duration: 0.2 }
      }}
    >
      <motion.div
        style={{
          transform: 'translateZ(50px)',
          transformStyle: 'preserve-3d'
        }}
      >
        {children}
      </motion.div>
      
      {/* Glow effect */}
      <motion.div
        className="magnetic-glow"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 'inherit',
          background: 'radial-gradient(circle, rgba(0,229,255,0.1) 0%, transparent 70%)',
          opacity: 0,
          scale: 0.8,
          zIndex: -1
        }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.2 : 0.8
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
