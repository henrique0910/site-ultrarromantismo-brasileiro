import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Skull } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const links = [
    { to: '/', label: 'Início' },
    { to: '/lord-byron', label: 'Lord Byron' },
    { to: '/alvares-de-azevedo', label: 'Álvares de Azevedo' },
    { to: '/casimiro-de-abreu', label: 'Casimiro de Abreu' },
    { to: '/caracteristicas', label: 'Características' },
    { to: '/comparacao', label: 'Comparação' },
    { to: '/galeria', label: 'Galeria' },
    { to: '/timeline', label: 'Linha do Tempo' },
    { to: '/curiosidades', label: 'Curiosidades' },
    { to: '/quiz', label: 'Quiz' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black-absolute/95 backdrop-blur-md border-b border-blood-red/30 shadow-lg shadow-blood-red/10' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Skull className="w-8 h-8 text-blood-red group-hover:text-crimson-red transition-colors" />
            </motion.div>
            <span className="text-xl font-title text-ghost-white group-hover:text-crimson-red transition-colors">
              Ultrarromantismo
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-md transition-all duration-200 hover:bg-blood-red/20 hover:text-crimson-red ${
                  location.pathname === link.to
                    ? 'text-crimson-red bg-blood-red/10 border border-blood-red/30'
                    : 'text-ghost-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-ghost-white hover:text-crimson-red hover:bg-blood-red/20 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-black-absolute/98 backdrop-blur-md border-t border-blood-red/30"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-4 py-3 rounded-md transition-all duration-200 hover:bg-blood-red/20 hover:text-crimson-red ${
                    location.pathname === link.to
                      ? 'text-crimson-red bg-blood-red/10 border border-blood-red/30'
                      : 'text-ghost-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
