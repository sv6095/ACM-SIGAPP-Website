"use client";
import { motion } from 'framer-motion';
import Logo from './logo';
import { cn } from '@/lib/utils';

interface LogoItem {
  id: string;
  src?: string;
  alt: string;
  placeholder: string;
  name: string;
}

interface LogoGridProps {
  logos: LogoItem[];
  title?: string;
  subtitle?: string;
  columns?: 2 | 3 | 4 | 5 | 6;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  glow?: boolean;
  className?: string;
}

const gridCols = {
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6'
};

export default function LogoGrid({
  logos,
  title,
  subtitle,
  columns = 4,
  size = 'md',
  animated = true,
  glow = false,
  className = ''
}: LogoGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className={cn('w-full', className)}>
      {(title || subtitle) && (
        <div className="text-center mb-8">
          {title && (
            <motion.h3 
              className="text-2xl font-bold mb-2"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {title}
            </motion.h3>
          )}
          {subtitle && (
            <motion.p 
              className="text-gray-400"
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      )}
      
      <motion.div
        className={cn(
          'grid gap-6 md:gap-8',
          gridCols[columns],
          'md:grid-cols-4 lg:grid-cols-6'
        )}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {logos.map((logo) => (
          <motion.div
            key={logo.id}
            variants={itemVariants}
            className="flex flex-col items-center text-center group"
          >
            <Logo
              src={logo.src}
              alt={logo.alt}
              placeholder={logo.placeholder}
              size={size}
              animated={animated}
              glow={glow}
              className="mb-3 group-hover:scale-110 transition-transform duration-300"
            />
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
              {logo.name}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
