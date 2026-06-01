import React from 'react';
import { GraduationCap, MapPin, Phone, MessageSquare, Compass, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-50/80 text-slate-600 dark:bg-slate-950/70 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-900/60 backdrop-blur-xl z-10 overflow-hidden">
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#ffedd5,transparent)] dark:bg-[radial-gradient(circle_at_bottom,#1e293b,transparent)] opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pb-10 border-b border-slate-200/80 dark:border-slate-800">
          {/* Logo brand and name column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/10">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-sm tracking-tight text-slate-800 dark:text-white uppercase">
                  UPT SDN RAYUNG 4
                </span>
                <span className="block font-medium text-[11px] text-orange-600 dark:text-orange-400 mt-0.5">
                  Kecamatan Senori, Kabupaten Tuban
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans mt-2">
              Lembaga pendidikan dasar negeri berkomitmen untuk mendidik generasi muda berkarakter luhur, cerdas, berprestasi, ramah lingkungan, dan bertaqwa kepada Tuhan Yang Maha Esa.
            </p>
          </div>

          {/* Quick links & metadata */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 font-mono">
              KONTAK PENGADUAN / HELPLINE
            </span>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>Rayung, Kec. Senori, Kabupaten Tuban, Jawa Timur 62365</span>
              </li>
            </ul>
          </div>

          {/* Location / credentials Map badge placeholder */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 font-mono">
              INFORMASI AKADEMIK
            </span>
            <div className="p-4 rounded-xl bg-white/70 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-850 flex items-start gap-3">
              <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-600 dark:text-orange-400 shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <span className="block font-semibold text-slate-800 dark:text-slate-200">NPSN: 20504761</span>
                <span className="block text-slate-500 dark:text-slate-400 mt-0.5">Akreditasi: Baik</span>
                <span className="block text-slate-500 dark:text-slate-400">Tahun Ajaran: 2025/2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower row metadata and signature */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-4">
            <span>© {currentYear} UPT SD Negeri Rayung 4. All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-1 bg-white/65 dark:bg-slate-900/40 px-3.5 py-1.5 rounded-full border border-slate-200/60 dark:border-slate-800/45 shadow-sm tracking-wider font-mono text-[10px]">
            <span>Crafted By</span>
            <span className="font-bold text-orange-600 dark:text-orange-400">Iin Anis</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
