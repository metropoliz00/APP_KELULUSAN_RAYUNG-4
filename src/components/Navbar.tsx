import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, BookOpen, GraduationCap, Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { title: 'Beranda', icon: GraduationCap, targetId: 'hero' },
    { title: 'Cek Kelulusan', icon: Award, targetId: 'cek-kelulusan' },
    { title: 'Pesan Sekolah', icon: BookOpen, targetId: 'pesan-sekolah' }
  ];

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3.5 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-gray-100 dark:border-slate-900 shadow-md'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo and Name */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-orange-600 via-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/20">
                <GraduationCap className="w-6 h-6 text-white" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full border-2 border-white dark:border-slate-950 animate-ping" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white dark:border-slate-950" />
              </div>
              <div>
                <span className="block font-bold text-[15px] sm:text-base leading-none tracking-tight text-slate-800 dark:text-white">
                  UPT SDN RAYUNG 4
                </span>
                <span className="block font-medium text-[11px] sm:text-xs text-orange-600 dark:text-orange-400 mt-0.5 font-mono">
                  Kec. Senori, Tuban
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-6">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.targetId}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(item.targetId)}
                    className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-orange-600 dark:text-slate-300 dark:hover:text-orange-400 transition-colors pointer-events-auto cursor-pointer"
                  >
                    <item.icon className="w-4 h-4 text-orange-500" />
                    {item.title}
                  </motion.button>
                ))}
              </div>

              <div className="h-5 w-[1px] bg-gray-200 dark:bg-slate-800" />

              <div className="flex items-center gap-4">
                <ThemeToggle />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('cek-kelulusan')}
                  className="flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-orange-600 via-amber-550 to-orange-500 hover:brightness-105 active:scale-95 text-white shadow-md shadow-orange-500/15 transition-all font-sans cursor-pointer"
                >
                  Cek Hasil <ArrowUpRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-3">
              <ThemeToggle />
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl border border-gray-200 bg-white/50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed top-[72px] left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-gray-100 dark:border-slate-900 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3.5">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.targetId}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => scrollToSection(item.targetId)}
                  className="flex items-center gap-3.5 w-full px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 font-medium text-[15px] transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-orange-50 dark:bg-orange-500/10 text-orange-500">
                    <item.icon className="w-4.5 h-4.5" />
                  </div>
                  {item.title}
                </motion.button>
              ))}

              <div className="pt-2 border-t border-gray-100 dark:border-slate-800">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection('cek-kelulusan')}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 hover:brightness-105 text-white font-bold text-sm shadow-md shadow-orange-500/15"
                >
                  Cek Hasil Sekarang <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
