import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface GothicCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export function GothicCard({ children, className = '', hover = true, delay = 0 }: GothicCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -5, boxShadow: '0 10px 40px rgba(139, 0, 0, 0.3)' } : {}}
      className={`bg-dark-gray border-2 border-blood-red/30 rounded-lg p-6 transition-all duration-300 hover:border-crimson-red/50 ${className}`}
    >
      {children}
    </motion.div>
  );
}
