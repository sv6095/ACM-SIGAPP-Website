"use client";

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface RotatingTypewriterProps {
  prefix?: string;
  words: string[];
  className?: string;
  typingSpeedMs?: number;
  eraseSpeedMs?: number;
  holdAfterTypeMs?: number;
  pauseBetweenWordsMs?: number;
}

export default function RotatingTypewriter({
  prefix = 'Creating ',
  words,
  className = '',
  typingSpeedMs = 80,
  eraseSpeedMs = 40,
  holdAfterTypeMs = 1200,
  pauseBetweenWordsMs = 300
}: RotatingTypewriterProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const word = words[currentWordIndex] ?? '';

    const clearTimers = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    clearTimers();

    if (isTyping) {
      let charIndex = 0;
      intervalRef.current = window.setInterval(() => {
        charIndex += 1;
        setDisplayedText(word.slice(0, charIndex));
        if (charIndex >= word.length) {
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          intervalRef.current = null;
          timeoutRef.current = window.setTimeout(() => {
            setIsTyping(false);
          }, holdAfterTypeMs);
        }
      }, typingSpeedMs);
    } else {
      let charIndex = words[currentWordIndex]?.length ?? 0;
      intervalRef.current = window.setInterval(() => {
        charIndex -= 1;
        setDisplayedText((prev) => prev.slice(0, Math.max(0, charIndex)));
        if (charIndex <= 0) {
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          intervalRef.current = null;
          timeoutRef.current = window.setTimeout(() => {
            setCurrentWordIndex((idx) => (idx + 1) % words.length);
            setIsTyping(true);
          }, pauseBetweenWordsMs);
        }
      }, eraseSpeedMs);
    }

    return () => {
      clearTimers();
    };
  }, [currentWordIndex, isTyping, words, typingSpeedMs, eraseSpeedMs, holdAfterTypeMs, pauseBetweenWordsMs]);

  return (
    <span className={cn(className)}>
      <span>{prefix}</span>
      <span className="typewriter-text">{displayedText}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}


