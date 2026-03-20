import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Background from './components/Background';

function App() {
  return (
    <div className="relative text-on-surface font-body selection:bg-primary/30">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Skills />
        <Contact />
      </main>
      <footer className="py-12 border-t border-white/5 bg-surface text-center">
        <p className="text-slate-500 font-label text-[10px] uppercase tracking-widest">
          © 2026 Mohamed Gamal. Built with React & Three.js
        </p>
      </footer>
    </div>
  );
}

export default App;
