import { useState, useEffect } from 'react';
import { Sparkles, Calendar, GitBranch, Image, Heart, Lock, Mail, Film, Menu, X } from 'lucide-react';
import { playClick } from '../utils/sound';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'hero-section', label: 'Home', icon: Sparkles },
  { id: 'timeline-section', label: 'Timeline', icon: Calendar },
  { id: 'github-section', label: 'GitHub', icon: GitBranch },
  { id: 'gallery-section', label: 'Gallery', icon: Image },
  { id: 'capsules-section', label: 'Capsules', icon: Heart },
  { id: 'vault-section', label: 'Vault', icon: Lock },
  { id: 'letter-section', label: 'Letter', icon: Mail },
  { id: 'cake-section', label: 'Cake', icon: Heart },
  { id: 'montage-section', label: 'Wish', icon: Film }
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('hero-section');
  const [isOpen, setIsOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      // Simple scroll position checking to determine active section
      const scrollPosition = window.scrollY + 300;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    playClick();
    const el = document.getElementById(id);
    if (el && window.lenis) {
      window.lenis.scrollTo(el);
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: progressScaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[400] bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 shadow-[0_0_10px_rgba(244,114,182,0.6)]"
      />

      {/* Desktop Horizontal Navbar */}
      <div className="hidden md:block fixed top-6 left-1/2 -translate-x-1/2 z-[300] max-w-max select-none animate-[slideInTop_0.5s_cubic-bezier(0.16,1,0.3,1)]">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-[#0c0a0f]/60 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative p-2.5 rounded-full transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white scale-110 shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                
                {/* Tooltip */}
                <span className="absolute top-[135%] left-1/2 -translate-x-1/2 px-2.5 py-1 bg-black/90 border border-white/15 rounded-lg text-[9px] font-bold font-heading text-white whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity shadow-xl uppercase tracking-wider">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => {
          playClick();
          setIsOpen(!isOpen);
        }}
        className="md:hidden fixed top-5 right-5 z-[310] w-11 h-11 flex items-center justify-center rounded-full bg-[#0c0a0f]/80 backdrop-blur-xl border border-white/15 text-white shadow-xl cursor-pointer"
      >
        {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
      </button>

      {/* Mobile Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 z-[305] bg-[#0c0a0f]/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6 select-none"
          >
            {/* Header branding */}
            <div className="absolute top-6 left-6 flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-pink-400" />
              <span className="font-heading font-extrabold text-sm text-white tracking-wide uppercase">Aesha OS v22.0</span>
            </div>

            <div className="flex flex-col gap-2.5 w-full max-w-[280px] mt-10 max-h-[75vh] overflow-y-auto pr-1">
              {NAV_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleNavClick(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3.5 px-5 py-3 rounded-2xl border transition-all text-xs font-semibold font-heading cursor-pointer justify-start ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white border-white/20 shadow-lg scale-102'
                        : 'text-gray-300 bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-pink-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
