"use client";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Domains', href: '#domains' },
  { name: 'Events', href: '#events' },
  { name: 'Team', href: '#team' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 md:px-8 h-16 md:h-20 glass"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <Link href="/" className="font-bold text-xl tracking-tighter">
          SRM ACM <span className="text-neon-cyan">SIGAPP</span>
        </Link>
      </motion.div>
      
      <nav className="hidden md:flex items-center gap-6">
        {navItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link 
              href={item.href} 
              className="text-sm hover:text-neon-cyan transition-colors relative group"
            >
              {item.name}
              <motion.div
                className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-cyan group-hover:w-full transition-all duration-300"
                whileHover={{ width: "100%" }}
              />
            </Link>
          </motion.div>
        ))}
      </nav>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Button asChild className="hidden md:block">
          <a href="#contact">Contact Us</a>
        </Button>
      </motion.div>

      {/* Mobile menu button */}
      <motion.button
        className="md:hidden p-2 text-neon-cyan hover:text-white transition-colors"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </motion.button>

      {/* Mobile menu */}
      {isMenuOpen && (
        <motion.div
          className="absolute top-full left-0 right-0 bg-surface/95 backdrop-blur-md border-t border-gray-800 md:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col p-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Link 
                  href={item.href} 
                  className="block text-sm hover:text-neon-cyan transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: navItems.length * 0.1 }}
            >
              <Button asChild className="w-full">
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                  Contact Us
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
