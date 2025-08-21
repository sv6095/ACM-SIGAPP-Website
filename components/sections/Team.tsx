"use client";

import { Card } from '@/components/ui/card';
import members from '@/content/members.json';
import Image from 'next/image';
import { Linkedin, Github, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedText from '@/components/animations/AnimatedText';
import StaggeredReveal from '@/components/animations/StaggeredReveal';
import LiquidMorph from '@/components/animations/LiquidMorph';

export default function Team() {
  return (
    <section id="team" className="py-20 px-4 bg-surface relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #00e5ff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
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
              text="Meet the Team" 
              type="gradient" 
              className="text-5xl md:text-6xl"
              duration={1.5}
            />
          </motion.h2>
        </StaggeredReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -15,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <LiquidMorph intensity={20} speed={3}>
                <Card className="text-center p-0 overflow-hidden group cursor-pointer relative h-full">
                  {/* Animated background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Member image/avatar */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.div 
                      className="w-full h-full bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 flex items-center justify-center relative"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Animated placeholder */}
                      <motion.div
                        className="text-6xl font-bold text-neon-cyan/50"
                        animate={{ 
                          rotate: [0, 360],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      >
                        {member.name.charAt(0)}
                      </motion.div>
                      
                      {/* Hover overlay */}
                      <motion.div
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center"
                        transition={{ duration: 0.3 }}
                      >
                        <motion.div
                          className="text-white text-sm font-semibold"
                          initial={{ opacity: 0, y: 20 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          View Profile
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </div>
                  
                  <div className="p-4 relative z-10">
                    <motion.h3 
                      className="font-bold text-lg mb-1 group-hover:text-neon-cyan transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      {member.name}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-neon-cyan text-sm mb-3 font-medium"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                      viewport={{ once: true }}
                    >
                      {member.role}
                    </motion.p>
                    
                    {/* Skills */}
                    <motion.div 
                      className="flex flex-wrap gap-1 justify-center mb-3"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      {member.skills.slice(0, 2).map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          className="px-2 py-1 text-xs bg-neon-cyan/20 text-neon-cyan rounded-full"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 + 0.6 + skillIndex * 0.1 }}
                          viewport={{ once: true }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                    
                    {/* Social links */}
                    <motion.div 
                      className="flex justify-center gap-3"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.7 }}
                      viewport={{ once: true }}
                    >
                      <motion.a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-gray-400 hover:text-neon-cyan transition-colors p-2 rounded-full hover:bg-neon-cyan/10"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Linkedin className="w-4 h-4" />
                      </motion.a>
                      
                      <motion.a 
                        href="#" 
                        className="text-gray-400 hover:text-neon-purple transition-colors p-2 rounded-full hover:bg-neon-purple/10"
                        whileHover={{ scale: 1.2, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Mail className="w-4 h-4" />
                      </motion.a>
                    </motion.div>
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-10 bg-gradient-radial-cyan transition-opacity duration-300" />
                </Card>
              </LiquidMorph>
            </motion.div>
          ))}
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
            Our team is passionate about technology and innovation. Join us to be part of something extraordinary.
          </p>
          <motion.button
            className="px-8 py-3 bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Join Our Team
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
