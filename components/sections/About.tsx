"use client";

import { Card } from '@/components/ui/card';
import { Target, Eye, Rocket } from 'lucide-react';
import StaggeredReveal from '@/components/animations/StaggeredReveal';
import AnimatedText from '@/components/animations/AnimatedText';
import { motion } from 'framer-motion';

const coreValues = [
  { 
    icon: <Target className="w-8 h-8 text-neon-cyan" />, 
    title: 'Mission', 
    description: 'Empower students technically, foster a strong network, and bridge the gap between academia and industry.' 
  },
  { 
    icon: <Eye className="w-8 h-8 text-neon-cyan" />, 
    title: 'Vision', 
    description: 'To be the most dynamic, future-driven student tech community at SRMIST, producing innovators who solve real-world problems.' 
  },
  { 
    icon: <Rocket className="w-8 h-8 text-neon-cyan" />, 
    title: 'Motto', 
    description: '"Code. Connect. Conquer." Learn and innovate, build bridges between people and ideas, and lead change in tech.' 
  }
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #00e5ff 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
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
              text="Who We Are" 
              type="gradient" 
              className="text-5xl md:text-6xl"
              duration={1.5}
            />
          </motion.h2>
        </StaggeredReveal>

        <StaggeredReveal direction="up" staggerDelay={0.3}>
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="text-center gradient-border h-full group">
                  <motion.div 
                    className="flex justify-center mb-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {value.icon}
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2 text-neon-cyan group-hover:text-white transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </StaggeredReveal>
      </div>
    </section>
  );
}
