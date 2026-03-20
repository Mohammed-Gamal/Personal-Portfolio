import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle background blur on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
        ? 'bg-surface/80 backdrop-blur-xl shadow-lg border-b border-white/5' 
        : 'bg-transparent'
      }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-20">
        {/* Logo */}
        <div className="text-xl font-bold tracking-tighter text-white bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-headline">
          Mohamed Gamal
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 font-label text-xs uppercase tracking-widest">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-300 hover:text-primary transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <span className="material-symbols-outlined text-slate-300 hover:bg-white/10 p-2 rounded-full cursor-pointer transition-all">
            mail
          </span>
          <span className="material-symbols-outlined text-slate-300 hover:bg-white/10 p-2 rounded-full cursor-pointer transition-all">
            account_circle
          </span>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden lg:block bg-gradient-to-r from-primary to-secondary text-surface font-label text-[10px] uppercase tracking-widest px-6 py-2.5 rounded-md font-bold"
          >
            Download CV
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
