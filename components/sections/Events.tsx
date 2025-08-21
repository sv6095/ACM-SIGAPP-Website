"use client";

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import events from '@/content/events.json';
import { Calendar, Clock, MapPin, ArrowRight, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedText from '@/components/animations/AnimatedText';
import StaggeredReveal from '@/components/animations/StaggeredReveal';
import LiquidMorph from '@/components/animations/LiquidMorph';

export default function Events() {
  return (
    <section id="events" className="py-20 px-4 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 75%, #00e5ff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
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
              text="Upcoming Events & Workshops" 
              type="gradient" 
              className="text-5xl md:text-6xl"
              duration={1.5}
            />
          </motion.h2>
        </StaggeredReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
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
              <LiquidMorph intensity={10} speed={4}>
                <Card className="flex flex-col h-full group cursor-pointer relative overflow-hidden">
                  {/* Animated background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-purple/5 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Event type indicator */}
                  <motion.div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold bg-neon-cyan/20 text-neon-cyan"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                  >
                    {event.title.includes('Workshop') ? 'Workshop' : 'Event'}
                  </motion.div>

                  <div className="p-6 flex-grow relative z-10">
                    <motion.h3 
                      className="text-2xl font-bold text-neon-cyan mb-3 group-hover:text-white transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                      viewport={{ once: true }}
                    >
                      {event.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-gray-300 mb-6 leading-relaxed"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      {event.summary}
                    </motion.p>
                    
                    <div className="space-y-3 text-sm text-gray-400">
                      <motion.div 
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.6 }}
                        viewport={{ once: true }}
                      >
                        <Calendar className="w-4 h-4 text-neon-cyan" />
                        <span>{event.date}</span>
                      </motion.div>
                      
                      <motion.div 
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.7 }}
                        viewport={{ once: true }}
                      >
                        <Clock className="w-4 h-4 text-neon-cyan" />
                        <span>{event.time}</span>
                      </motion.div>
                      
                      <motion.div 
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.8 }}
                        viewport={{ once: true }}
                      >
                        <MapPin className="w-4 h-4 text-neon-cyan" />
                        <span>{event.location}</span>
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="p-6 pt-0 relative z-10">
                    <motion.a
                      href={event.cta}
                      className="block w-full"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button className="w-full group/btn relative overflow-hidden">
                        <span className="flex items-center gap-2">
                          Register Now
                          <motion.div
                            className="group-hover/btn:translate-x-1 transition-transform"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </motion.div>
                        </span>
                      </Button>
                    </motion.a>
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
          <div className="flex justify-center items-center gap-8 mb-8">
            <motion.div
              className="flex items-center gap-3 text-gray-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              viewport={{ once: true }}
            >
              <Users className="w-5 h-5 text-neon-cyan" />
              <span>Join 100+ Members</span>
            </motion.div>
            <motion.div
              className="flex items-center gap-3 text-gray-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              viewport={{ once: true }}
            >
              <Zap className="w-5 h-5 text-neon-purple" />
              <span>Learn Cutting-Edge Tech</span>
            </motion.div>
          </div>
          
          <motion.button
            className="px-8 py-3 bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Events
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
