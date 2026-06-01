import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light'; // Default to light mode (fresh, elegant blue/white colors as requested)
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <motion.button
      id="theme-toggle-btn"
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      className="p-2.5 rounded-xl border border-gray-200/80 bg-white/50 text-gray-700 backdrop-blur-md shadow-sm transition-colors hover:bg-white dark:border-gray-800 dark:bg-slate-900/50 dark:text-gray-300 dark:hover:bg-slate-900"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 text-indigo-600 transition-colors" />
      ) : (
        <Sun className="w-5 h-5 text-amber-400 transition-colors" />
      )}
    </motion.button>
  );
}
