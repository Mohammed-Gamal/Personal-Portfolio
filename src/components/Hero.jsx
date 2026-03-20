import { motion } from 'framer-motion';
import heroImg from '../assets/hero.png';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center px-8 max-w-7xl mx-auto pt-20">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="inline-block px-4 py-1 rounded-full bg-surface-container-high text-tertiary font-label text-xs uppercase tracking-widest mb-6 border border-tertiary/20">
            AI Researcher & Computer Scientist
          </div>
          <h1 className="font-headline text-6xl md:text-8xl font-extrabold tracking-tighter text-white mb-8 leading-[0.9]">
            Mohamed <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-secondary to-tertiary">Gamal.</span>
          </h1>
          <p className="font-body text-xl text-on-surface-variant max-w-xl mb-12">
            Bridging the gap between theory and innovation. Dedicated to pushing the boundaries of machine learning.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-md font-label text-sm uppercase tracking-widest hover:brightness-110 transition-all">
              View Projects
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-square glass-card rounded-full p-2 border border-white/10 overflow-hidden group">
            <img 
              src={heroImg} 
              className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700" 
              alt="Mohamed Gamal"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
