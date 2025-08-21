"use client";

import { Card } from '@/components/ui/card';
import domains from '@/content/domains.json';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedText from '@/components/animations/AnimatedText';
import StaggeredReveal from '@/components/animations/StaggeredReveal';
import LiquidMorph from '@/components/animations/LiquidMorph';

type IconName = keyof typeof Icons;

export default function Domains() {
  const renderDomain = (domain: { name: string; icon: string }, index: number, category: string) => {
    const IconComponent = Icons[domain.icon as IconName] as React.ElementType;
    return (
      <motion.div
        key={domain.name}
        initial={{ opacity: 0, y: 50, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          duration: 0.8, 
          delay: index * 0.1,
          ease: "easeOut"
        }}
        viewport={{ once: true }}
        whileHover={{ 
          y: -10,
          scale: 1.05,
          transition: { duration: 0.3 }
        }}
      >
        <LiquidMorph intensity={15} speed={3}>
          <Card className="flex flex-col items-center justify-center p-6 text-center gradient-border h-full group cursor-pointer relative overflow-hidden">
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
            
            {/* Icon with floating animation */}
            <motion.div 
              className="flex justify-center mb-4 relative z-10"
              whileHover={{ 
                rotate: 360,
                scale: 1.2,
                transition: { duration: 0.6 }
              }}
            >
              {IconComponent && (
                <IconComponent className="w-12 h-12 text-neon-cyan group-hover:text-white transition-colors" />
              )}
            </motion.div>
            
            {/* Domain name with glow effect */}
            <h4 className="font-semibold text-lg relative z-10 group-hover:text-neon-cyan transition-colors">
              {domain.name}
            </h4>
            
            {/* Hover glow effect */}
            <div
              className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${
                category === 'technical' ? 'bg-gradient-radial-cyan' : 'bg-gradient-radial-purple'
              }`}
            />
          </Card>
        </LiquidMorph>
      </motion.div>
    );
  };

  return (
    <section id="domains" className="py-20 px-4 bg-surface relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 75% 75%, #a855f7 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container mx-auto relative z-10">
        <StaggeredReveal direction="up" staggerDelay={0.2}>
          <motion.h2 
            className="text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="Our Domains" 
              type="gradient" 
              className="text-5xl md:text-6xl"
              duration={1.5}
            />
          </motion.h2>
        </StaggeredReveal>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Technical Domains */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-semibold text-center mb-8 text-neon-cyan"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Technical Domains
            </motion.h3>
            <div className="grid grid-cols-2 gap-6">
              {domains.technical.map((domain, index) => renderDomain(domain, index, 'technical'))}
            </div>
          </motion.div>

          {/* Non-Technical Domains */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-semibold text-center mb-8 text-neon-purple"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Non-Technical Domains
            </motion.h3>
            <div className="grid grid-cols-2 gap-6">
              {domains.nonTechnical.map((domain, index) => renderDomain(domain, index, 'non-technical'))}
            </div>
          </motion.div>
        </div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Choose your domain and start your journey with us. Each domain offers unique opportunities to learn, grow, and make an impact.
          </p>
          <motion.button
            className="px-8 py-3 bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Join a Domain
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
