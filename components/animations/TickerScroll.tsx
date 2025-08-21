"use client";
import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TickerItem {
  id: string;
  content: string;
  type?: 'event' | 'update' | 'sponsor' | 'achievement';
  priority?: 'high' | 'medium' | 'low';
  link?: string;
}

interface TickerScrollProps {
  items: TickerItem[];
  direction?: 'left' | 'right';
  speed?: 'slow' | 'normal' | 'fast';
  pauseOnHover?: boolean;
  className?: string;
  variant?: 'horizontal' | 'vertical' | 'marquee';
  showIndicators?: boolean;
  autoPlay?: boolean;
}

const speedValues = {
  slow: 50,
  normal: 30,
  fast: 15
};

const typeColors = {
  event: 'text-neon-cyan',
  update: 'text-neon-purple',
  sponsor: 'text-yellow-400',
  achievement: 'text-green-400'
};

const priorityStyles = {
  high: 'font-bold text-lg',
  medium: 'font-semibold text-base',
  low: 'font-normal text-sm'
};

export default function TickerScroll({
  items,
  direction = 'left',
  speed = 'normal',
  pauseOnHover = true,
  className = '',
  variant = 'horizontal',
  showIndicators = true,
  autoPlay = true
}: TickerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const controls = useAnimation();

  const duration = speedValues[speed];

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      if (!isHovered) {
        setCurrentIndex((prev) => (prev + 1) % items.length);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered, items.length, autoPlay]);

  useEffect(() => {
    if (variant === 'marquee') {
      controls.start({
        x: direction === 'left' ? '-100%' : '100%',
        transition: {
          duration: duration,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop'
        }
      });
    }
  }, [controls, direction, duration, variant]);

  const renderItem = (item: TickerItem, index: number) => (
    <motion.div
      key={`${item.id}-${index}`}
      className={cn(
        'flex items-center gap-4 px-6 py-3 glass rounded-lg mx-2',
        'min-w-max whitespace-nowrap',
        typeColors[item.type || 'update'],
        priorityStyles[item.priority || 'medium']
      )}
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Type indicator */}
      <div className={cn(
        'w-2 h-2 rounded-full',
        item.type === 'event' && 'bg-neon-cyan',
        item.type === 'update' && 'bg-neon-purple',
        item.type === 'sponsor' && 'bg-yellow-400',
        item.type === 'achievement' && 'bg-green-400'
      )} />
      
      {/* Content */}
      <span className="truncate">{item.content}</span>
      
      {/* Priority indicator */}
      {item.priority === 'high' && (
        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
          URGENT
        </span>
      )}
    </motion.div>
  );

  if (variant === 'marquee') {
    return (
      <div 
        ref={containerRef}
        className={cn(
          'relative overflow-hidden',
          className
        )}
        onMouseEnter={() => pauseOnHover && setIsHovered(true)}
        onMouseLeave={() => pauseOnHover && setIsHovered(false)}
      >
        <motion.div
          className="flex items-center"
          animate={controls}
          style={{
            width: 'max-content',
            display: 'flex'
          }}
        >
          {/* Duplicate items for seamless loop */}
          {[...items, ...items].map((item, index) => renderItem(item, index))}
        </motion.div>
      </div>
    );
  }

  if (variant === 'vertical') {
    return (
      <div 
        ref={containerRef}
        className={cn(
          'relative overflow-hidden h-16',
          className
        )}
        onMouseEnter={() => pauseOnHover && setIsHovered(true)}
        onMouseLeave={() => pauseOnHover && setIsHovered(false)}
      >
        <motion.div
          className="flex flex-col"
          animate={{
            y: isHovered ? 0 : -currentIndex * 64
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {items.map((item, index) => (
            <div key={item.id} className="h-16 flex items-center">
              {renderItem(item, index)}
            </div>
          ))}
        </motion.div>
        
        {showIndicators && (
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex flex-col gap-1">
            {items.map((_, index) => (
              <div
                key={index}
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  index === currentIndex ? 'bg-neon-cyan' : 'bg-gray-600'
                )}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Horizontal variant
  return (
    <div 
      ref={containerRef}
      className={cn(
        'relative overflow-hidden',
        className
      )}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      <motion.div
        className="flex items-center"
        animate={{
          x: isHovered ? 0 : direction === 'left' ? -currentIndex * 300 : currentIndex * 300
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {items.map((item, index) => renderItem(item, index))}
      </motion.div>
      
      {showIndicators && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
          {items.map((_, index) => (
            <div
              key={index}
              className={cn(
                'w-2 h-2 rounded-full transition-colors cursor-pointer',
                index === currentIndex ? 'bg-neon-cyan' : 'bg-gray-600'
              )}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
