import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, AlertTriangle, Printer, Search, GraduationCap, X, CheckCircle, RefreshCw, Smartphone, User, FileText, UserCheck, Check, HelpCircle, ShieldAlert, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Student } from '../types';
import { STUDENTS_DATA } from '../data';

interface CekKelulusanProps {
  bypassCountdown: boolean;
}

export default function CekKelulusan({ bypassCountdown }: CekKelulusanProps) {
  const [searchInput, setSearchInput] = useState('');
  const [errorInput, setErrorInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<Student | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [notFoundQuery, setNotFoundQuery] = useState('');
  const [showSecurityGuide, setShowSecurityGuide] = useState(true);

  const targetDate = new Date('2026-06-02T10:00:00+07:00');
  const [isUnlocked, setIsUnlocked] = useState(bypassCountdown);

  useEffect(() => {
    const checkUnlock = () => {
      if (bypassCountdown) {
        setIsUnlocked(true);
        return;
      }
      const now = new Date().getTime();
      if (now >= targetDate.getTime()) {
        setIsUnlocked(true);
      } else {
        setIsUnlocked(false);
      }
    };

    checkUnlock();
    const interval = setInterval(checkUnlock, 1000);
    return () => clearInterval(interval);
  }, [bypassCountdown]);

  // Loading process sub-steps simulation
  const loadingMessages = [
    'Menghubungkan ke pangkalan data sekolah...',
    'Melakukan otentikasi identitas...',
    'Mengecek status kelulusan Tahun Ajaran 2025/2026...',
    'Mempersiapkan Kartu Keterangan Kelulusan...'
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading) {
      setLoadingStep(0);
      const interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < loadingMessages.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 500);

      return () => clearInterval(interval);
    }
  }, [isLoading]);

  const triggerConfetti = () => {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    // Left explosion
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.1, y: 0.6 },
      colors: ['#4F8EF7', '#A8D5BA', '#FFD700', '#FFB347', '#FFF']
    });

    // Right explosion
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.9, y: 0.6 },
      colors: ['#4F8EF7', '#A8D5BA', '#FFD700', '#FFB347', '#FFF']
    });

    // Center rain
    const interval = setInterval(() => {
      if (Date.now() > end) {
        return clearInterval(interval);
      }
      confetti({
        particleCount: 30,
        startVelocity: 30,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#4F8EF7', '#FFD700', '#FFB347', '#FFF']
      });
    }, 200);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isUnlocked) {
      setErrorInput('Maaf, hasil kelulusan belum resmi dirilis.');
      return;
    }

    const cleanInput = searchInput.trim();
    if (!cleanInput) {
      setErrorInput('Harap masukkan nomor NISN / Nomor Induk yang valid.');
      return;
    }

    // Validation check: NISN must be 10 digits, or Student ID must be 4 digits
    if (cleanInput.length !== 10 && cleanInput.length !== 4) {
      setErrorInput('NISN harus bernilai 10 digit angka atau Nomor Induk 4 digit angka.');
      return;
    }

    if (!/^\d+$/.test(cleanInput)) {
      setErrorInput('Kolom isian hanya boleh menggunakan karakter angka.');
      return;
    }

    setErrorInput('');
    setIsLoading(true);
    setHasSearched(false);
    setResult(null);

    // Realistic simulation of database lookup
    setTimeout(() => {
      const match = STUDENTS_DATA.find(
        (student) =>
          student.nisn === cleanInput || student.ni === cleanInput
      );

      setIsLoading(false);
      setHasSearched(true);
      if (match) {
        setResult(match);
        setTimeout(() => {
          triggerConfetti();
        }, 150);
      } else {
        setNotFoundQuery(cleanInput);
        setResult(null);
      }
    }, 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  const resetSearch = () => {
    setSearchInput('');
    setResult(null);
    setHasSearched(false);
    setErrorInput('');
  };

  const exampleNISN = STUDENTS_DATA[0].nisn; // e.g. "3138426342" (ALLIN ADELLIA)
  const exampleNI = STUDENTS_DATA[0].ni; // e.g. "2086"

  return (
    <section
      id="cek-kelulusan"
      className="py-24 px-4 bg-transparent relative z-10"
    >
      {/* Container limits */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400 font-mono bg-orange-100/10 dark:bg-orange-500/10 px-3 py-1.5 rounded-full">
            Loket Pengumuman
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white mt-3 tracking-tight">
            Periksa Hasil UPT SDN Rayung 4
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2 max-w-lg mx-auto">
            Masukkan Nomor Induk Siswa Nasional (NISN) berisi 10 digit atau Nomor Induk (NI) berisi 4 digit untuk memvalidasi kelulusan.
          </p>
        </div>

        {/* Locked Overlay state */}
        {!isUnlocked ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 sm:p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-red-100 dark:border-red-950/40 shadow-xl max-w-xl mx-auto flex flex-col items-center space-y-4"
          >
            <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-950/50 flex items-center justify-center text-red-500 border border-red-100 dark:border-red-900/40">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Sistem Pengumuman Terkunci
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Formulir cek kelulusan dikunci untuk umum sampai tanggal perilisan yang ditentukan oleh Dewan Guru Kepala Sekolah.
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-8 print:space-y-0">
            {/* NISN Search Card */}
            <motion.div
              layoutId="search-card"
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="p-6 sm:p-8 rounded-3xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-slate-800/40 backdrop-blur-xl shadow-2xl shadow-orange-500/5 max-w-xl mx-auto print:hidden"
            >
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="flex flex-col space-y-2">
                  <label htmlFor="nisn" className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Siswa NISN / Nomor Induk
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                      <Search className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      id="nisn-input"
                      value={searchInput}
                      onChange={(e) => {
                        setSearchInput(e.target.value);
                        if (errorInput) setErrorInput('');
                      }}
                      placeholder="Masukkan 10-digit NISN atau 4-digit NI"
                      maxLength={10}
                      disabled={isLoading}
                      className={`w-full pl-11 pr-4 py-3.5 rounded-2xl bg-gray-50/50 focus:bg-white dark:bg-slate-950/50 dark:focus:bg-slate-950 text-slate-800 dark:text-white border outline-none font-medium tracking-wide text-sm sm:text-base sm:tracking-widest transition-all ${
                        errorInput
                          ? 'border-red-400 dark:border-red-500/60 ring-2 ring-red-100 dark:ring-red-950/50'
                          : 'border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 dark:border-slate-850 dark:focus:border-orange-500/60'
                      }`}
                    />
                  </div>
                </div>

                {/* Error Banner */}
                <AnimatePresence>
                  {errorInput && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-950/20 border border-red-100/60 dark:border-red-900/40 px-3.5 py-2.5 rounded-xl flex items-center gap-2"
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{errorInput}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button with glow and ripple effects */}
                <motion.button
                  type="submit"
                  id="submit-check-btn"
                  disabled={isLoading}
                  whileHover={{ scale: isLoading ? 1 : 1.02 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                  className="w-full relative py-4 rounded-2xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:brightness-105 font-bold text-sm sm:text-base text-white shadow-lg shadow-orange-500/15 transition-all font-sans cursor-pointer overflow-hidden flex items-center justify-center gap-3 active:scale-95 disabled:opacity-85"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Memproses Data...</span>
                    </>
                  ) : (
                    <>
                      <Award className="w-5 h-5 text-white animate-pulse" />
                      <span>CEK HASIL KELULUSAN</span>
                    </>
                  )}
                </motion.button>
              </form>


            </motion.div>

            {/* Google Safe Browsing / Vercel Red Screen Warning Solution Guide */}
            {!result && !isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl mx-auto p-5 sm:p-6 rounded-3xl bg-amber-50/70 dark:bg-slate-900/50 border border-amber-200/60 dark:border-slate-800/85 backdrop-blur-xl shadow-xl space-y-4 print:hidden"
              >
                <div className="flex items-center justify-between border-b border-amber-200/40 dark:border-slate-800/60 pb-3">
                  <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-sans">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <span className="text-[10px] sm:text-xs font-black tracking-wider uppercase font-mono">
                      Solusi Mengatasi Layar Merah (Safe Browsing)
                    </span>
                  </div>
                  <button
                    onClick={() => setShowSecurityGuide(!showSecurityGuide)}
                    className="text-xs font-bold text-amber-700 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300 font-sans cursor-pointer underline flex items-center gap-1"
                  >
                    {showSecurityGuide ? "Sembunyikan" : "Tampilkan Panduan"}
                  </button>
                </div>

                <AnimatePresence>
                  {showSecurityGuide && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden space-y-3.5 text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed"
                    >
                      <p className="bg-white/80 dark:bg-slate-950/50 p-3 rounded-xl border border-amber-500/10 font-medium">
                        🚨 <strong className="text-amber-800 dark:text-amber-400">PENTING BAGI SEKOLAH / PENGEMBANG:</strong> Google secara otomatis menandai subdomain gratisan <code className="font-mono text-[10px] bg-gray-100 dark:bg-slate-900 px-1 py-0.5 rounded text-amber-700">.vercel.app</code> sebagai <span className="underline italic">"Dangerous Site"</span> karena mendeteksi formulir pencarian nomor identitas (NISN) yang sering salah diidentifikasi sebagai formulir pancingan akun (phishing). Situs ini <strong className="text-orange-600 dark:text-orange-400">100% aman dan resmi</strong>, bebas dari pencurian kata sandi maupun data pembayaran.
                      </p>

                      <div className="space-y-4">
                        {/* Option 1: For Parents/Visitors */}
                        <div className="bg-amber-100/10 dark:bg-slate-950/20 p-3.5 rounded-2xl border border-amber-500/10">
                          <span className="block font-bold text-slate-800 dark:text-white uppercase tracking-wide text-[11px] mb-1 font-mono">
                            👨‍👩‍👧‍👦 UNTUK WALI MURID & PENGUNJUNG:
                          </span>
                          <span className="block text-slate-600 dark:text-slate-350">
                            Jika Anda melihat layar merah bertuliskan <strong>"Dangerous site" / "Situs berbahaya"</strong> pada peramban Chrome:
                          </span>
                          <ol className="list-decimal pl-4.5 mt-2 space-y-1">
                            <li>Klik tombol <strong className="bg-white dark:bg-slate-950 px-1.5 py-0.5 rounded border border-gray-250 dark:border-slate-800 text-slate-800 dark:text-white">"Details" / "Detail"</strong> di bagian kiri bawah halaman merah tersebut.</li>
                            <li>Klik tautan <strong className="text-orange-600 dark:text-orange-400 underline cursor-pointer">"visit this unsafe site" / "kunjungi situs yang tidak aman ini"</strong> untuk melanjutkan.</li>
                            <li>Situs akan terbuka dengan normal, aman, dan data kelulusan murid siap diakses tanpa risiko apa pun.</li>
                          </ol>
                        </div>

                        {/* Option 2: For Administrators/Developers */}
                        <div className="bg-white/40 dark:bg-slate-950/10 p-3.5 rounded-2xl border border-gray-200/50 dark:border-slate-800/50">
                          <span className="block font-bold text-slate-800 dark:text-white uppercase tracking-wide text-[11px] mb-1 font-mono">
                            School Admin UNTUK ADMIN SEKOLAH & PENDIDIK (HAPUS PERMANEN):
                          </span>
                          <p className="mb-2">
                            Untuk menghapus layar merah secara permanen, lakukan 2 alternatif berikut:
                          </p>
                          <div className="space-y-2">
                            <div className="p-2.5 rounded-xl bg-orange-500/5 border border-orange-500/10">
                              <span className="block font-bold text-orange-600 dark:text-orange-400">1. Hubungkan Custom Domain Resmi (Sangat Direkomendasikan):</span>
                              <span className="block text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                                Belilah domain sekolah resmi (<strong className="font-mono">.sch.id</strong> atau <strong className="font-mono">.id</strong>) lalu hubungkan ke Vercel Settings. Google mendeteksi otomatis kepemilikan domain institusi tepercaya, sehingga layar merah tersebut akan hilang secara otomatis tanpa proses banding yang rumit.
                              </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-orange-500/5 border border-orange-500/10">
                              <span className="block font-bold text-orange-600 dark:text-orange-400">2. Laporkan Salah Deteksi ke Google (Banding Tanpa Domain):</span>
                              <span className="block text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">
                                Kirimkan pengaduan langsung ke tim Google Safe Browsing untuk mendaftarkan situs vercel Anda sebagai aman (False Positive). Google biasanya akan meninjau dan membuka blokir permanen dalam waktu 1-4 jam.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons row */}
                      <div className="flex flex-wrap gap-2.5 pt-1.5 justify-end">
                        <a
                          href="https://vercel.com/docs/projects/domains"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 font-bold text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-850 dark:hover:bg-slate-800 dark:text-slate-200 rounded-xl transition-all cursor-pointer flex items-center gap-1 border border-gray-200 dark:border-slate-800"
                        >
                          Atur Domain di Vercel
                        </a>
                        <a
                          href="https://safebrowsing.google.com/safebrowsing/report_error/?hl=id"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 font-bold text-[11px] bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-all shadow-md shadow-orange-500/15 cursor-pointer flex items-center gap-1.5"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Ajukan Banding ke Google
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Simulated Multi-stage Loading Skeleton Container */}
            <AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-slate-800/40 backdrop-blur-xl shadow-2xl shadow-orange-500/5 flex flex-col justify-center items-center text-center space-y-6"
                >
                  {/* Outer circle layout skeleton */}
                  <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-orange-50/50 dark:bg-orange-500/10 border border-orange-500/20">
                    <RefreshCw className="w-9 h-9 text-orange-500 animate-spin" />
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-orange-500 animate-ping" />
                  </div>

                  <div className="space-y-2.5 w-full">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">
                      Mengecek Database Keanggotaan Siswa
                    </p>

                    {/* Progress tracking indicator */}
                    <div className="w-full max-w-xs mx-auto bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: '5%' }}
                        animate={{ width: `${(loadingStep + 1) * 25}%` }}
                        transition={{ duration: 0.3 }}
                        className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 h-full"
                      />
                    </div>

                    <div className="h-6 overflow-hidden relative">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={loadingStep}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          className="block text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 font-sans"
                        >
                          {loadingMessages[loadingStep]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results Rendering Card */}
            <AnimatePresence mode="wait">
              {hasSearched && !isLoading && (
                <div id="results-display-area" className="w-full max-w-3xl mx-auto">
                  {result ? (
                    /* PASSED STATE Layout: Beautiful Official Grad Certificate card */
                    <motion.div
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -30, scale: 0.95 }}
                      transition={{ type: 'spring', damping: 20 }}
                      className="relative p-6 sm:p-12 rounded-[2.5rem] bg-white dark:bg-[#0f172a] border-[8px] border-dashed border-double border-gray-100 dark:border-slate-800 ring-1 ring-gray-200/50 dark:ring-slate-800/80 shadow-2xl overflow-hidden print:border-none print:shadow-none print:bg-white print:text-black"
                    >
                      {/* Decorative Badge Background Ribbon overlay for certificate UI */}
                      <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-orange-500/10 dark:bg-orange-500/5 pointer-events-none" />
                      <div className="absolute -bottom-16 -left-16 w-52 h-52 rounded-full bg-amber-500/10 dark:bg-amber-500/5 pointer-events-none" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[50%] bg-orange-500/5 dark:bg-orange-500/2 pointer-events-none -rotate-12 select-none" />

                      {/* Print Instructions Header */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200/60 dark:border-slate-800/80 print:hidden">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-orange-500" />
                          <span className="text-xs font-bold font-mono uppercase tracking-wider text-orange-600 dark:text-orange-400">
                            Pengumuman Ditemukan
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handlePrint}
                            className="flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs text-orange-600 bg-orange-500/10 dark:bg-orange-500/20 hover:bg-orange-500/15 border border-orange-500/20 rounded-xl transition-all cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5 text-orange-500" /> Cetak Kartu
                          </motion.button>
                          <button
                            onClick={resetSearch}
                            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                            aria-label="Cari kembali"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Official Certificate Style Render */}
                      <div className="font-sans text-center text-slate-800 dark:text-slate-200 print:text-black">
                        {/* Certificate Header logo & department info */}
                        <div className="border-b-4 border-double border-slate-800 dark:border-slate-700 pb-4 mb-6 relative">
                          <span className="block text-xs font-extrabold uppercase tracking-widest text-orange-600 dark:text-orange-450 font-mono leading-none">
                            PEMERINTAH KABUPATEN TUBAN
                          </span>
                          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                            DINAS PENDIDIKAN
                          </span>
                          <h3 className="block text-sm sm:text-base font-black uppercase text-slate-800 dark:text-white mt-1 leading-snug">
                            UPT SD NEGERI RAYUNG 4
                          </h3>
                          <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 leading-none">
                            Kecamatan Senori, Kabupaten Tuban, Jawa Timur
                          </span>
                        </div>

                        <div className="space-y-6 my-6 relative z-10">
                          <div>
                            <span className="block italic text-xs font-serif text-slate-500 dark:text-slate-400">
                              Surat Keterangan Pengumuman Kelulusan
                            </span>
                            <h4 className="text-lg sm:text-xl font-bold uppercase tracking-widest text-slate-800 dark:text-white font-mono mt-1">
                              KARTU HASIL KELULUSAN
                            </h4>
                            <span className="block text-[10px] sm:text-xs font-medium text-slate-400 dark:text-slate-500 font-mono mt-0.5">
                              NOMOR: 421.2/027/414.101.128/2026
                            </span>
                          </div>

                          <span className="block text-xs max-w-md mx-auto text-slate-600 dark:text-slate-400 px-4">
                            Kepala Sekolah UPT SD Negeri Rayung 4 menerangkan dengan ini menyatakan bahwa murid yang namanya terlampir di bawah:
                          </span>

                          {/* Student Details Grid */}
                          <div className="max-w-md mx-auto bg-gray-50/70 dark:bg-slate-900/40 p-5 rounded-2xl border border-gray-100 dark:border-slate-850 space-y-3.5 text-left text-xs sm:text-sm shadow-inner relative overflow-hidden">
                            <div className="grid grid-cols-3 gap-2 py-0.5">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 font-sans">NAMA LENGKAP:</span>
                              <span className="col-span-2 font-bold text-slate-900 dark:text-white font-mono">{result.name}</span>
                            </div>
                            <div className="w-full h-[1px] bg-slate-200/50 dark:bg-slate-800/50" />
                            <div className="grid grid-cols-3 gap-2 py-0.5">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 font-sans">NISN:</span>
                              <span className="col-span-2 font-semibold text-slate-800 dark:text-slate-200 font-mono tracking-widest">{result.nisn}</span>
                            </div>
                            <div className="w-full h-[1px] bg-slate-200/50 dark:bg-slate-800/50" />
                            <div className="grid grid-cols-3 gap-2 py-0.5">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 font-sans">NOMOR INDUK:</span>
                              <span className="col-span-2 font-semibold text-slate-850 dark:text-slate-200 font-mono">{result.ni}</span>
                            </div>
                            <div className="w-full h-[1px] bg-slate-200/50 dark:bg-slate-800/50" />
                            <div className="grid grid-cols-3 gap-2 py-0.5">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 font-sans">TTL:</span>
                              <span className="col-span-2 font-medium text-slate-800 dark:text-gray-300">{result.birthDetail}</span>
                            </div>
                            <div className="w-full h-[1px] bg-slate-200/50 dark:bg-slate-800/50" />
                            <div className="grid grid-cols-3 gap-2 py-0.5">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 font-sans">ORANG TUA/WALI:</span>
                              <span className="col-span-2 font-medium text-slate-800 dark:text-gray-300 uppercase">{result.parentName}</span>
                            </div>
                            <div className="w-full h-[1px] bg-slate-200/50 dark:bg-slate-800/50" />
                            <div className="grid grid-cols-3 gap-2 py-0.5">
                              <span className="font-semibold text-slate-500 dark:text-slate-400 font-sans">KELAS / SEKOLAH:</span>
                              <span className="col-span-2 font-semibold text-orange-600">{result.kelas} - UPT SDN Rayung 4</span>
                            </div>
                          </div>

                          {/* Graduation Status Stamp Box */}
                          <div className="my-8 relative inline-block py-1">
                            <motion.div
                              initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                              animate={{ scale: 1, rotate: [-2, 2, -2], opacity: 1 }}
                              transition={{ duration: 0.5, delay: 0.3 }}
                              className="px-8 py-4 border-4 border-double border-orange-500 dark:border-orange-500/70 rounded-2xl bg-orange-50/50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 font-black tracking-widest text-lg sm:text-2xl font-mono uppercase shadow-md relative overflow-hidden"
                            >
                              <div className="absolute top-0 right-0 p-1 font-sans text-[8px] opacity-20">CERTIFICATE PASSED</div>
                              🎉 LULUS 🎉
                            </motion.div>
                          </div>

                          <div className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto space-y-1">
                            <p>Status Kelulusan dikalkulasi berdasarkan pemenuhan kriteria kompetensi, nilai ujian sekolah harian, dan pertimbangan dewan pendidik.</p>
                          </div>
                        </div>

                        {/* Signatures region for certification realism */}
                        <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-gray-100 dark:border-slate-800/60 text-left text-xs text-slate-500 dark:text-slate-400 font-medium">
                          <div>
                            <span className="block italic">Guru Kelas VI:</span>
                            <div className="h-16 flex items-end">
                              {/* Vector Signature Placeholder */}
                              <svg className="w-24 h-10 text-orange-400/50 dark:text-orange-500/30" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M10 25 C20 15, 30 10, 45 35 C55 45, 65 25, 85 20" />
                              </svg>
                            </div>
                            <span className="block font-bold text-slate-800 dark:text-white mt-1">Iin Anis Lestari, S.Pd</span>
                            <span className="block font-mono text-[10px]">NIP. 199309052020122017</span>
                          </div>

                          <div className="text-right">
                            <span className="block">Tuban, 2 Juni 2026</span>
                            <span className="block italic">Kepala Sekolah:</span>
                            <div className="h-16 flex items-end justify-end relative">
                              {/* Gold Badge Stamp vector graphic overlaid */}
                              <div className="absolute right-12 w-14 h-14 bg-amber-500/10 rounded-full border border-amber-500/35 flex items-center justify-center text-amber-600/75 pointer-events-none -rotate-12">
                                <Award className="w-7 h-7" />
                              </div>
                              <svg className="w-24 h-10 text-blue-400/50 dark:text-blue-500/30 -mr-2" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M15 30 Q35 5 55 35 Q75 10 90 25" />
                              </svg>
                            </div>
                            <span className="block font-bold text-slate-800 dark:text-white mt-1">Suryadi, S.Pd</span>
                            <span className="block font-mono text-[10px]">NIP. 198010012008011022</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    /* ERROR/WARNING: Data Student cannot be found */
                    <motion.div
                      initial={{ opacity: 0, y: 35 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-8 rounded-3xl bg-amber-50/50 dark:bg-slate-900/40 border border-amber-200/60 dark:border-amber-950/40 text-left max-w-xl mx-auto shadow-xl space-y-4 relative overflow-hidden"
                    >
                      {/* Accent glow on warning card */}
                      <div className="absolute top-0 left-0 w-2 h-full bg-amber-500" />

                      <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0 border border-amber-500/20">
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <h3 className="text-base font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wide font-mono">
                            Data Tidak Ditemukan
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                            Kombinasi input identitas <code className="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 font-mono font-bold">{notFoundQuery}</code> tidak terdaftar pada pangkalan kelulusan UPT SD Negeri Rayung 4 tahun ini.
                          </p>
                        </div>
                      </div>

                      <div className="pl-0 sm:pl-16 space-y-3">
                        <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 leading-relaxed">
                          <span className="block font-semibold text-slate-700 dark:text-slate-350">Silakan ikuti instruksi berikut:</span>
                          <ul className="list-disc pl-4 space-y-1">
                            <li>Periksa kembali angka NISN Anda (biasanya berjumlah 10 digit angka).</li>
                            <li>Periksa kembali angka Nomor Induk Anda (biasanya berjumlah 4 digit angka).</li>
                            <li>Pastikan Anda tidak memasukkan spasi, huruf alfabet, atau tanda hubung.</li>
                          </ul>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-2">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              setSearchInput('');
                              setHasSearched(false);
                            }}
                            className="px-4 py-2 text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-850 dark:bg-slate-800 dark:text-amber-400 rounded-xl transition-colors cursor-pointer"
                          >
                            Coba Isian Baru
                          </motion.button>
                          <a
                            href="https://wa.me/628123456789" // Dummy WhatsApp school helpline representation
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 text-xs font-bold bg-white border border-gray-200 hover:bg-gray-50 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-300 rounded-xl transition-all flex items-center gap-1"
                          >
                            Hubungi Panitia <Smartphone className="w-3.5 h-3.5 text-blue-500" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
