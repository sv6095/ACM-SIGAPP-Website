"use client";

import { Button } from '@/components/ui/button';
import Magnetic from '@/components/animations/Magnetic';
import AnimatedText from '@/components/animations/AnimatedText';
import AdvancedParallax, { createParallaxLayers } from '@/components/animations/AdvancedParallax';
import { motion } from 'framer-motion';
import { Code, Cpu, Zap, Globe } from 'lucide-react';
import RotatingTypewriter from '@/components/animations/RotatingTypewriter';

export default function Hero() {
  return (
    <AdvancedParallax 
      layers={createParallaxLayers.hero()}
      className="min-h-screen"
      perspective={1200}
      enableMouse={true}
      enableScroll={true}
    >
      <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center text-center px-4">
        {/* Subtle Aurora Shimmer (no text) */}
        <motion.div
          className="absolute top-8 left-0 right-0 z-20 pointer-events-none"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative mx-auto max-w-6xl h-10">
            <motion.div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2"
              style={{
                background: 'linear-gradient(90deg, rgba(0,229,255,0), rgba(0,229,255,0.5), rgba(0,229,255,0))',
                backgroundSize: '200% 100%',
                filter: 'blur(8px)'
              }}
              animate={{ backgroundPositionX: ['0%', '100%', '0%'] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2"
              style={{
                background: 'linear-gradient(90deg, rgba(168,85,247,0), rgba(168,85,247,0.35), rgba(168,85,247,0))',
                backgroundSize: '200% 100%',
                filter: 'blur(12px)'
              }}
              animate={{ backgroundPositionX: ['100%', '0%', '100%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </motion.div>

        <div className="relative z-10 max-w-6xl">
          {/* ACM-SIGAPP Logo Animation */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "backOut" }}
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <motion.div
                className="text-4xl md:text-6xl font-bold text-white"
                animate={{ 
                  filter: [
                    "drop-shadow(0 0 20px rgba(0, 229, 255, 0.5))",
                    "drop-shadow(0 0 40px rgba(0, 229, 255, 0.8))",
                    "drop-shadow(0 0 20px rgba(0, 229, 255, 0.5))"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ACM
              </motion.div>
              <motion.div
                className="text-4xl md:text-6xl font-bold text-neon-cyan"
                animate={{ 
                  filter: [
                    "drop-shadow(0 0 20px rgba(168, 85, 247, 0.5))",
                    "drop-shadow(0 0 40px rgba(168, 85, 247, 0.8))",
                    "drop-shadow(0 0 20px rgba(168, 85, 247, 0.5))"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                SIGAPP
              </motion.div>
            </div>
            
            {/* Animated subtitle */}
            <motion.div
              className="text-lg md:text-xl text-gray-400 font-mono"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Special Interest Group on Applied Computing
            </motion.div>
          </motion.div>

          {/* Main headline with animated text */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="font-bold tracking-tighter mb-4 whitespace-nowrap text-[clamp(24px,6vw,64px)]">
              <span>Connecting Minds, </span>
              <RotatingTypewriter
                prefix="Creating "
                words={["Innovation", "Solutions", "Change"]}
                className="inline"
                typingSpeedMs={80}
                eraseSpeedMs={40}
                holdAfterTypeMs={1000}
                pauseBetweenWordsMs={250}
              />
            </div>
          </motion.div>

          <motion.p 
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            We are SRM's Special Interest Group on Applied Computing—a community dedicated to transforming code into real-world, impactful solutions.
          </motion.p>

          {/* Tech badges */}
          <motion.div
            className="flex justify-center items-center gap-6 mb-16 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            {[
              { icon: Code, label: "Web Dev" },
              { icon: Cpu, label: "AI/ML" },
              { icon: Zap, label: "Gen-AI" },
              { icon: Globe, label: "AR/VR" }
            ].map((tech, index) => (
              <motion.div
                key={tech.label}
                className="flex items-center gap-2 px-4 py-2 glass rounded-full"
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
              >
                <tech.icon className="w-4 h-4 text-neon-cyan" />
                <span className="text-sm font-medium">{tech.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-6 relative z-50"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
          >
            <Magnetic strength={0.4} scale={1.05}>
              <Button size="lg" className="btn-magnetic group" asChild>
                <a href="#events" className="flex items-center gap-2">
                  <span>Explore Events</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </a>
              </Button>
            </Magnetic>
            <Magnetic strength={0.4} scale={1.05}>
              <Button size="lg" variant="outline" className="btn-magnetic group" asChild>
                <a href="https://forms.gle/your-recruitment-form" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <span>Apply Now</span>
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    ⚡
                  </motion.div>
                </a>
              </Button>
            </Magnetic>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex justify-center">
              <motion.div 
                className="w-1 h-3 bg-neon-cyan rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </AdvancedParallax>
  );
}
