import React, { useState } from 'react';
import { GuruNgaji, Artikel } from '../types';
import NewsSection from './NewsSection';
import RegistrationForm from './RegistrationForm';
import PGNILogo from './PGNILogo';
import { ShieldAlert, LogIn, Search, CheckCircle, Clock, XCircle, Heart, MapPin, Award, Users, BookOpen, KeyRound, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LandingPageProps {
  articles: Artikel[];
  teachers: GuruNgaji[];
  onAddMandiriTeacher: (teacher: Omit<GuruNgaji, 'id' | 'createdAt' | 'status' | 'registrantKecamatan'>) => void;
  onLoginClick: () => void;
}

export default function LandingPage({
  articles,
  teachers,
  onAddMandiriTeacher,
  onLoginClick
}: LandingPageProps) {
  const [searchNik, setSearchNik] = useState('');
  const [searchResult, setSearchResult] = useState<GuruNgaji | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Stats Counters
  const countVerified = teachers.filter(t => t.status === 'Verified').length;
  const countAll = teachers.length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    const found = teachers.find(t => t.nik === searchNik.trim() || t.nama.toLowerCase() === searchNik.trim().toLowerCase());
    setSearchResult(found || null);
  };

  const slides = [
    {
      title: "Mulia Bersama Al-Qur'an",
      desc: "Portal Resmi Persatuan Guru Ngaji Indonesia (PGNI) Wilayah Kerja Provinsi Lampung. Wadah koordinasi, peningkatan kompetensi, dan perlindungan kesejahteraan guru mengaji."
    },
    {
      title: "Sertifikasi & Pendataan Digital",
      desc: "Memastikan seluruh guru mengaji di bumi Lampung terdaftar, terverifikasi, dan mendapatkan hak pembinaan berkala secara adil dan transparan."
    }
  ];

  return (
    <div className="space-y-12" id="landing-page-root">
      
      {/* Header / Navbar */}
      <header className="bg-emerald-900 text-white px-5 py-3 flex justify-between items-center shadow-md shrink-0 sticky top-0 z-40 rounded-xl border-b border-emerald-800" id="nav-bar">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-0.5 shadow-sm shrink-0">
            <PGNILogo className="w-8 h-8 shrink-0" showText={false} />
          </div>
          <div>
            <h1 className="text-xs md:text-sm font-bold leading-tight text-white uppercase tracking-tight">PGNI Provinsi Lampung</h1>
            <p className="text-[9px] text-emerald-200 uppercase tracking-widest font-semibold">Persatuan Guru Ngaji Indonesia</p>
          </div>
        </div>

        <button
          onClick={onLoginClick}
          className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 border border-emerald-600/50 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer text-white shadow-sm hover:shadow-emerald-950/25 hover:scale-102"
          id="btn-nav-login"
        >
          <KeyRound className="w-3.5 h-3.5 text-emerald-200" />
          Login Petugas
        </button>
      </header>

      {/* Hero Slide Section */}
      <div className="bg-gradient-to-br from-emerald-900 via-emerald-950 to-slate-950 rounded-2xl text-white p-6 md:p-10 relative overflow-hidden shadow-md border border-emerald-800/30" id="hero-slider">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(52,211,153,0.15),transparent)] pointer-events-none" />
        
        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-full text-[10px] font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            Bumi Ruwa Jurai
          </span>
          <h2 className="text-xl md:text-3xl font-extrabold tracking-tight leading-tight text-white">
            {slides[activeSlide].title}
          </h2>
          <p className="text-xs md:text-sm text-emerald-100/90 leading-relaxed font-sans">
            {slides[activeSlide].desc}
          </p>

          <div className="flex gap-2 pt-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${activeSlide === idx ? 'bg-emerald-400 w-6' : 'bg-white/30'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="stats-grid">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg shrink-0">
            <Users className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Guru Terdaftar</h3>
            <p className="text-xl font-extrabold text-slate-800 mt-0.5">{countAll}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg shrink-0">
            <CheckCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Lulus Verifikasi</h3>
            <p className="text-xl font-extrabold text-emerald-700 mt-0.5">{countVerified}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg shrink-0">
            <BookOpen className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Wilayah Cakupan</h3>
            <p className="text-xl font-extrabold text-emerald-700 mt-0.5">15 Kab / Kota</p>
          </div>
        </div>
      </div>

      {/* Public Search Lookup */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm" id="public-search">
        <div className="max-w-xl mx-auto space-y-4">
          <div className="text-center space-y-1">
            <h3 className="font-bold text-slate-800 text-sm">Cek Status Keanggotaan Guru Ngaji</h3>
            <p className="text-[11px] text-slate-500">Ketik 16 Digit NIK KTP atau Nama Lengkap Anda untuk verifikasi keanggotaan PGNI Lampung.</p>
          </div>

          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchNik}
                onChange={(e) => setSearchNik(e.target.value)}
                placeholder="Contoh: 1801011204850001 atau Ahmad"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent font-medium"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-emerald-100 cursor-pointer shrink-0"
            >
              Cari Data
            </button>
          </form>

          {/* Search Result Feedback */}
          <AnimatePresence mode="wait">
            {hasSearched && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="p-4 bg-white rounded-xl border border-gray-200 shadow-xs"
              >
                {searchResult ? (
                  <div className="flex gap-4 items-start">
                    <div className="w-14 h-16 bg-slate-100 rounded-lg border overflow-hidden shrink-0">
                      {searchResult.foto ? (
                        <img src={searchResult.foto} alt={searchResult.nama} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">Foto</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-gray-900 text-xs truncate leading-none">{searchResult.nama}</h4>
                        <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${searchResult.status === 'Verified' ? 'bg-emerald-50 text-emerald-700' : searchResult.status === 'Rejected' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
                          {searchResult.status === 'Verified' ? (
                            <>
                              <CheckCircle className="w-2.5 h-2.5" /> Terdaftar & Aktif
                            </>
                          ) : searchResult.status === 'Rejected' ? (
                            <>
                              <XCircle className="w-2.5 h-2.5" /> Ditolak
                            </>
                          ) : (
                            <>
                              <Clock className="w-2.5 h-2.5 animate-pulse" /> Pending Verifikasi
                            </>
                          )}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 font-mono">NIK: {searchResult.nik.slice(0, 4)}**********{searchResult.nik.slice(-2)}</p>
                      
                      <div className="text-[10px] text-gray-500 pt-1 space-y-0.5 grid grid-cols-2 gap-x-2">
                        <div>Kabupaten: <span className="font-semibold text-gray-700">{searchResult.kabupaten}</span></div>
                        <div>Kecamatan: <span className="font-semibold text-gray-700">{searchResult.kecamatan}</span></div>
                        <div className="col-span-2">Desa Tugas: <span className="font-semibold text-gray-700">{searchResult.desa}</span></div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2.5 items-start text-xs text-amber-800">
                    <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-950">Data Tidak Ditemukan</p>
                      <p className="text-[11px] text-gray-600 mt-0.5">
                        Nama atau NIK yang Anda masukkan belum terdaftar dalam sistem database PGNI Lampung. Silakan ajukan pendaftaran mandiri melalui form di bawah atau hubungi Pengurus Kecamatan setempat.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* News articles */}
      <NewsSection articles={articles} />

      {/* Self Registration Panel */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-150 shadow-xs" id="public-register">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">Formulir Pendaftaran Mandiri Guru Ngaji</h2>
            <p className="text-xs text-gray-500 max-w-lg mx-auto">
              Bagi Guru Ngaji di Provinsi Lampung yang belum terdaftar di PGNI, silakan lengkapi formulir pendaftaran digital di bawah ini.
            </p>
          </div>

          <div className="p-3 bg-amber-50 text-amber-800 border border-amber-100 rounded-xl text-xs flex gap-2 items-start max-w-2xl mx-auto">
            <Info className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Ketentuan:</strong> Pengajuan pendaftaran mandiri ini berstatus <strong className="text-amber-950">Pending</strong> secara default. Data akan divalidasi dan diaktifkan oleh pengurus Kecamatan wilayah mengajar masing-masing.
            </p>
          </div>

          <div className="border border-gray-100 rounded-2xl p-4 md:p-6 bg-slate-50/50">
            <RegistrationForm onSubmit={onAddMandiriTeacher} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 pt-8 pb-6 text-center text-xs text-gray-500 space-y-4" id="footer">
        <div className="flex flex-col items-center justify-center gap-2">
          <PGNILogo className="w-16 h-16 shrink-0" showText={false} />
          <div className="space-y-0.5">
            <p className="font-bold text-gray-800">Sekretariat Pengurus Wilayah PGNI Provinsi Lampung</p>
            <p className="text-[11px] text-gray-500">Jl. Soekarno Hatta No. 45, Rajabasa, Kota Bandar Lampung, Provinsi Lampung</p>
          </div>
        </div>
        <p className="text-[11px] text-gray-400">
          © {new Date().getFullYear()} Persatuan Guru Ngaji Indonesia Provinsi Lampung. Hak Cipta Dilindungi.
        </p>
      </footer>

    </div>
  );
}
