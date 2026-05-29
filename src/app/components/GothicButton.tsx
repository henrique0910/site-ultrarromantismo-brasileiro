import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface GothicButtonProps {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function GothicButton({
  children,
  to,
  onClick,
  variant = 'primary',
  className = ''
}: GothicButtonProps) {
  const baseClasses = `
    inline-block px-8 py-4 rounded-md font-title tracking-wider
    transition-all duration-300 relative overflow-hidden group
    ${variant === 'primary'
      ? 'bg-blood-red hover:bg-crimson-red text-ghost-white border-2 border-blood-red hover:border-crimson-red shadow-lg shadow-blood-red/20 hover:shadow-crimson-red/40'
      : 'bg-transparent border-2 border-blood-red hover:border-crimson-red text-ghost-white hover:bg-blood-red/10'
    }
    ${className}
  `;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-crimson-red/20"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.5 }}
      />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}
