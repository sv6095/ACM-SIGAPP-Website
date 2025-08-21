"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LogoProps {
  src?: string;
  alt: string;
  placeholder: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animated?: boolean;
  glow?: boolean;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-12 h-12 text-base',
  lg: 'w-16 h-16 text-lg',
  xl: 'w-24 h-24 text-xl'
};

export default function Logo({ 
  src, 
  alt, 
  placeholder, 
  size = 'md', 
  className = '',
  animated = false,
  glow = false
}: LogoProps) {
  // For now, always show placeholder since images don't exist yet
  // This prevents the image loading errors
  const showPlaceholder = true; // Change to false when you have actual images
  
  const LogoContent = () => (
    <>
      {!showPlaceholder && src ? (
        <Image
          src={src}
          alt={alt}
          width={size === 'sm' ? 32 : size === 'md' ? 48 : size === 'lg' ? 64 : 96}
          height={size === 'sm' ? 32 : size === 'md' ? 48 : size === 'lg' ? 64 : 96}
          className={cn(
            'object-contain',
            glow && 'filter drop-shadow-glow',
            className
          )}
        />
      ) : (
        <div 
          className={cn(
            'flex items-center justify-center font-bold tracking-tight',
            sizeClasses[size],
            glow && 'text-neon-cyan drop-shadow-glow',
            !glow && 'text-white',
            'bg-gradient-to-br from-surface to-bg border border-white/10 rounded-lg',
            className
          )}
        >
          {placeholder}
        </div>
      )}
    </>
  );

  if (animated) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <LogoContent />
      </motion.div>
    );
  }

  return <LogoContent />;
}
