import React from 'react';
import { motion } from 'motion/react';
import { Quote, BookOpen, Star, Sparkles, Feather } from 'lucide-react';

export default function SchoolMessage() {
  return (
    <section
      id="pesan-sekolah"
      className="py-24 px-4 bg-transparent relative overflow-hidden z-10"
    >
      {/* Decorative ambient elements */}
      <div className="absolute top-1/2 left-0 w-24 h-24 bg-orange-100/10 dark:bg-orange-900/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-36 h-36 bg-amber-100/10 dark:bg-amber-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative max-w-3xl mx-auto p-8 sm:p-14 rounded-[2rem] bg-white/60 dark:bg-slate-900/60 border border-orange-500/10 dark:border-slate-800/40 backdrop-blur-xl shadow-2xl shadow-orange-500/5 overflow-hidden"
        >
          {/* Absolute background icons */}
          <div className="absolute -top-6 -left-6 text-orange-500/5 dark:text-orange-500/2 select-none opacity-40">
            <Quote className="w-24 h-24" />
          </div>

          <div className="flex flex-col items-center space-y-5">
            <div className="relative">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-500/15 dark:bg-orange-500/20 text-orange-500">
                <Feather className="w-6 h-6" />
               </div>
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-orange-500 animate-pulse" />
            </div>

            <span className="text-[10px] sm:text-xs font-bold tracking-widest text-orange-600 dark:text-orange-400 uppercase font-mono">
              Pesan Hangat Dewan Pendidik
            </span>

            <blockquote className="italic text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
              "Selamat kepada seluruh murid yang telah menyelesaikan pendidikan dasar. Semoga ilmu yang diperoleh menjadi bekal yang bermanfaat untuk meraih cita-cita dan kesuksesan di masa depan."
            </blockquote>

            <div className="h-[1px] w-12 bg-orange-500/40 rounded-full mt-4" />

            <div className="text-center">
              <span className="block font-bold text-slate-800 dark:text-white text-sm tracking-wide">
                Suryadi, S.Pd
              </span>
              <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                Kepala Sekolah UPT SD Negeri Rayung 4
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
