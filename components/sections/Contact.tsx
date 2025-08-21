"use client";

import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Mail, MapPin, Send, ArrowUp } from "lucide-react";
import { motion } from 'framer-motion';
import AnimatedText from '@/components/animations/AnimatedText';
import StaggeredReveal from '@/components/animations/StaggeredReveal';
import LiquidMorph from '@/components/animations/LiquidMorph';
import Logo from '@/components/ui/logo';

export default function Contact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="py-20 px-4 text-center relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 75% 25%, #a855f7 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container mx-auto relative z-10">
        <StaggeredReveal direction="up" staggerDelay={0.2}>
          <motion.h2 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <AnimatedText 
              text="Get In Touch" 
              type="gradient" 
              className="text-5xl md:text-6xl"
              duration={1.5}
            />
          </motion.h2>
        </StaggeredReveal>

        <motion.p 
          className="text-gray-300 mb-12 max-w-2xl mx-auto text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Have questions or want to collaborate? Follow our socials or drop us a line. We're always excited to connect with new people.
        </motion.p>

        {/* Institution Logos */}
        <motion.div 
          className="flex justify-center items-center gap-8 mb-12 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Logo
            src="/logos/institutions/srm-logo.png"
            alt="SRM IST Logo"
            placeholder="SRM"
            size="lg"
            animated={true}
            glow={false}
          />
          <Logo
            src="/logos/institutions/acm-logo.png"
            alt="ACM Logo"
            placeholder="ACM"
            size="lg"
            animated={true}
            glow={false}
          />
          <Logo
            src="/logos/clubs/sigapp-logo.png"
            alt="ACM SIGAPP Logo"
            placeholder="SIGAPP"
            size="lg"
            animated={true}
            glow={false}
          />
          <Logo
            src="/logos/institutions/nwc-logo.png"
            alt="NWC Logo"
            placeholder="NWC"
            size="lg"
            animated={true}
            glow={false}
          />
          <Logo
            src="/logos/institutions/school-of-computing-logo.png"
            alt="School of Computing Logo"
            placeholder="SoC"
            size="lg"
            animated={true}
            glow={false}
          />
        </motion.div>

        {/* Contact methods */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          {[
            { icon: Mail, label: "Email", value: "srmacmsigapp@gmail.com", href: "mailto:srmacmsigapp@gmail.com" },
            { icon: MapPin, label: "Location", value: "SRM Institute of Science and Technology", href: "#" }
          ].map((contact, index) => (
            <motion.div
              key={contact.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <LiquidMorph intensity={15} speed={3}>
                <div className="p-6 glass rounded-lg group cursor-pointer relative overflow-hidden">
                  <motion.div
                    className="flex flex-col items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="p-3 rounded-full bg-neon-cyan/20 text-neon-cyan"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <contact.icon className="w-6 h-6" />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{contact.label}</h3>
                      <a 
                        href={contact.href} 
                        className="text-gray-300 hover:text-neon-cyan transition-colors text-sm"
                      >
                        {contact.value}
                      </a>
                    </div>
                  </motion.div>
                </div>
              </LiquidMorph>
            </motion.div>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div 
          className="flex justify-center items-center gap-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          {[
            { icon: Instagram, href: "https://www.instagram.com/srmacmsigapp", label: "Instagram" },
            { icon: Linkedin, href: "https://www.linkedin.com/company/srm-acm-sigapp", label: "LinkedIn" }
          ].map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full glass text-gray-400 hover:text-white transition-colors group relative overflow-hidden"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple opacity-0 group-hover:opacity-20 rounded-full"
                transition={{ duration: 0.3 }}
              />
              <social.icon size={28} className="relative z-10" />
            </motion.a>
          ))}
        </motion.div>

        {/* Newsletter signup */}
        <motion.div
          className="max-w-md mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          viewport={{ once: true }}
        >
          <LiquidMorph intensity={10} speed={4}>
            <div className="p-6 glass rounded-lg">
              <h3 className="text-xl font-semibold mb-3 text-neon-cyan">Stay Updated</h3>
              <p className="text-gray-300 text-sm mb-4">Get notified about our latest events and workshops</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 bg-surface/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-neon-cyan"
                />
                <motion.button
                  className="px-4 py-2 bg-neon-cyan text-bg rounded-lg hover:bg-neon-cyan/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </LiquidMorph>
        </motion.div>

        {/* Footer info */}
        <motion.div
          className="border-t border-gray-800 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-500 mb-2">
            © {new Date().getFullYear()} SRM ACM SIGAPP. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-600">
            Contact: srmacmsigapp@gmail.com
          </p>
        </motion.div>

        {/* Scroll to top button */}
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-neon-cyan text-bg rounded-full shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 z-50"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
}
