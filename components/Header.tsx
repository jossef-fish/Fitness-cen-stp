
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
      scrolled ? 'py-4 bg-black/40 backdrop-blur-3xl border-b border-white/5' : 'py-10 bg-transparent'
    }`}>
      <nav className="max-w-[1800px] mx-auto px-8 sm:px-12">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-4 group relative">
            <motion.div 
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-orange-600 p-2.5 rounded-2xl text-white shadow-[0_0_30px_rgba(255,95,31,0.4)]"
            >
              <Dumbbell size={22} />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-black font-oswald text-white tracking-[-0.02em] leading-none">THE FITNESS CENTER</span>
              <span className="text-[9px] font-black text-orange-600 uppercase tracking-[0.4em] opacity-80">SITAPUR PREMIA</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-500 relative group ${
                  isActive(link.path) ? 'text-orange-500' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.name}
                <motion.span 
                  initial={false}
                  animate={{ width: isActive(link.path) ? "100%" : "0%" }}
                  className="absolute -bottom-2 left-0 h-[1.5px] bg-orange-600"
                />
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="relative overflow-hidden group bg-white text-black px-10 py-4 rounded-full text-[11px] font-black uppercase tracking-widest transition-all hover:bg-orange-600 hover:text-white"
            >
              <span className="relative z-10">FREE EVOLUTION</span>
              <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-white p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-[101] flex flex-col justify-center items-center px-8"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-10 right-10 text-white"><X size={40} /></button>
            <div className="flex flex-col space-y-12 text-center">
              {navLinks.map((link, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.path}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-5xl font-black font-oswald text-white hover:text-orange-600 transition-colors tracking-tighter"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-orange-600 text-white px-16 py-6 rounded-full font-black text-xl tracking-tighter shadow-2xl"
              >
                JOIN THE ELITE
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
