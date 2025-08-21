"use client";
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

// Custom text animation functions
const animateText = (element: HTMLElement, text: string, duration: number, delay: number) => {
  const chars = text.split('');
  element.innerHTML = '';
  
  chars.forEach((char, index) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.opacity = '0';
    span.style.transform = 'translateY(20px)';
    element.appendChild(span);
    
    gsap.to(span, {
      opacity: 1,
      y: 0,
      duration: 0.1,
      delay: delay + (index * 0.05),
      ease: "power2.out"
    });
  });
};

interface AnimatedTextProps {
  text: string;
  type?: 'scramble' | 'typewriter' | 'fade' | 'slide' | 'glitch' | 'gradient' | 'split';
  className?: string;
  delay?: number;
  duration?: number;
  speed?: number;
  repeat?: boolean;
}

export default function AnimatedText({ 
  text, 
  type = 'fade', 
  className = '', 
  delay = 0, 
  duration = 0.5,
  speed = 0.05,
  repeat = false
}: AnimatedTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!textRef.current) return;

    const element = textRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!textRef.current || !isVisible) return;

    const element = textRef.current;

    switch (type) {
      case 'scramble':
        animateText(element, text, duration, delay);
        break;

      case 'typewriter':
        // Proper typewriter effect with blinking cursor
        element.innerHTML = `<span class="typewriter-text"></span><span class="typewriter-cursor">|</span>`;
        const textSpan = element.querySelector('.typewriter-text') as HTMLElement | null;
        if (!textSpan) break;

        const startTyping = () => {
          let index = 0;
          const speedMs = Math.max(20, speed * 1000);
          const intervalId = window.setInterval(() => {
            textSpan.textContent = text.slice(0, index);
            index += 1;
            if (index > text.length) {
              if (repeat) {
                index = 0;
              } else {
                window.clearInterval(intervalId);
              }
            }
          }, speedMs);

          // Cleanup on unmount
          return () => window.clearInterval(intervalId);
        };

        let cleanupFn: (() => void) | undefined;
        const timeoutId = window.setTimeout(() => {
          cleanupFn = startTyping();
        }, delay * 1000);

        return () => {
          window.clearTimeout(timeoutId);
          if (cleanupFn) cleanupFn();
        };
        
        break;

      case 'glitch':
        // Create glitch effect with multiple spans
        const chars = text.split('');
        element.innerHTML = chars.map(char => 
          `<span class="glitch-char" data-text="${char}">${char}</span>`
        ).join('');
        
        gsap.to(element.querySelectorAll('.glitch-char'), {
          duration: 0.1,
          delay: delay,
          stagger: speed,
          ease: "power2.inOut",
          onComplete: () => {
            // Add glitch animation
            gsap.to(element, {
              duration: 0.1,
              repeat: repeat ? 5 : 0,
              repeatDelay: 2,
              ease: "none",
              onRepeat: () => {
                element.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
                element.style.textShadow = `2px 0 ${Math.random() > 0.5 ? '#ff0000' : '#00ffff'}`;
              },
              onComplete: () => {
                element.style.transform = 'translate(0, 0)';
                element.style.textShadow = 'none';
              }
            });
          }
        });
        break;

      case 'gradient':
        element.innerHTML = `<span class="gradient-text">${text}</span>`;
        gsap.fromTo(element.querySelector('.gradient-text'),
          { 
            backgroundPosition: '0% 50%',
            opacity: 0,
            y: 20
          },
          {
            duration: duration,
            delay: delay,
            backgroundPosition: '100% 50%',
            opacity: 1,
            y: 0,
            ease: "power2.out"
          }
        );
        break;

      case 'split':
        const words = text.split(' ');
        element.innerHTML = words.map(word => 
          `<span class="split-word">${word}</span>`
        ).join(' ');
        
        gsap.fromTo(element.querySelectorAll('.split-word'),
          { 
            opacity: 0,
            y: 50,
            rotationX: -90
          },
          {
            duration: duration,
            delay: delay,
            opacity: 1,
            y: 0,
            rotationX: 0,
            stagger: 0.1,
            ease: "back.out(1.7)"
          }
        );
        break;

      case 'slide':
        element.textContent = text;
        gsap.fromTo(element,
          { 
            y: 50, 
            opacity: 0
          },
          {
            duration: duration,
            delay: delay,
            y: 0,
            opacity: 1,
            ease: "power2.out"
          }
        );
        break;

      default: // fade
        gsap.fromTo(element,
          { opacity: 0, y: 20, scale: 0.95 },
          {
            duration: duration,
            delay: delay,
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power2.out"
          }
        );
    }
  }, [text, type, delay, duration, speed, repeat, isVisible]);

  return (
    <motion.span
      ref={textRef}
      className={`${className} ${type === 'gradient' ? 'gradient-text-container' : ''}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {type === 'fade' ? text : ''}
    </motion.span>
  );
}
