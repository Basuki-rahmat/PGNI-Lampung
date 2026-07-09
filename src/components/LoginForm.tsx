import React, { useState } from 'react';
import { INITIAL_OFFICERS } from '../data/initialData';
import { PengurusKecamatan } from '../types';
import PGNILogo from './PGNILogo';
import { ShieldCheck, Lock, User, AlertCircle, ArrowLeft, Info, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginFormProps {
  onLoginSuccess: (officer: PengurusKecamatan) => void;
  onBackClick: () => void;
}

export default function LoginForm({ onLoginSuccess, onBackClick }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Username dan Password wajib diisi');
      return;
    }

    // Lookup local credentials
    const foundOfficer = INITIAL_OFFICERS.find(off => off.username === username.trim().toLowerCase());
    
    // Simple password rule for our client-side prototype:
    // password matches either `password` or `<username>123`
    const isValidPassword = password === 'password' || password === `${username.trim().toLowerCase()}123`;

    if (foundOfficer && isValidPassword) {
      onLoginSuccess(foundOfficer);
    } else {
      setError('Username atau Password salah. Silakan periksa kembali atau gunakan akun demo di bawah.');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden" id="login-form-root">
      
      {/* Back Button and Branding */}
      <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-emerald-950/25">
        <button
          onClick={onBackClick}
          className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer flex items-center gap-1 text-[11px] font-bold"
          id="btn-back-to-landing"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Kembali
        </button>
        <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest font-sans">PORTAL PETUGAS</span>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        
        {/* Brand Logo and Title */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center p-0.5 shadow-sm mx-auto border border-slate-200">
            <PGNILogo className="w-12 h-12" showText={false} />
          </div>
          <h2 className="text-sm font-extrabold text-slate-800 tracking-tight leading-snug">
            Masuk Sistem Informasi PGNI
          </h2>
          <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed">
            Halaman khusus Pengurus Kecamatan & Pengurus Provinsi PGNI Lampung untuk verifikasi dan registrasi guru ngaji.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-rose-50 text-rose-800 border border-rose-150 rounded-lg text-xs flex gap-2 items-start" id="login-error">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Username Petugas</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: natar atau provinsi"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent font-medium"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kata Sandi / Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent font-medium"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-emerald-850 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs transition-all shadow-md shadow-emerald-100 cursor-pointer flex items-center justify-center gap-1.5 uppercase tracking-wider"
            id="btn-login-submit"
          >
            <ShieldCheck className="w-4 h-4" />
            Masuk Sekarang
          </button>
        </form>

        {/* Demo Accounts Guideline Box */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs" id="demo-guide-box">
          <p className="font-bold text-slate-800 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            Akun Percobaan (Demo Accounts):
          </p>
          <div className="space-y-2 text-[11px] text-slate-600 font-mono bg-white p-2.5 rounded-lg border border-slate-250">
            <div>
              <span className="font-bold text-emerald-800">1. Admin Provinsi</span>
              <p className="pl-3 mt-0.5">Username: <span className="bg-slate-100 px-1 py-0.2 rounded font-bold text-slate-800">provinsi</span></p>
              <p className="pl-3">Password: <span className="bg-slate-100 px-1 py-0.2 rounded font-bold text-slate-800">password</span></p>
              <p className="pl-3 text-[10px] text-slate-400 italic font-sans">(Bisa menyetujui / menolak status pendaftaran mandiri)</p>
            </div>
            <div className="border-t border-slate-100 pt-1.5">
              <span className="font-bold text-emerald-800">2. Petugas Kec. Natar</span>
              <p className="pl-3 mt-0.5">Username: <span className="bg-slate-100 px-1 py-0.2 rounded font-bold text-slate-800">natar</span></p>
              <p className="pl-3">Password: <span className="bg-slate-100 px-1 py-0.2 rounded font-bold text-slate-800">password</span></p>
            </div>
            <div className="border-t border-slate-100 pt-1.5">
              <span className="font-bold text-emerald-800">3. Petugas Kec. Kemiling</span>
              <p className="pl-3 mt-0.5">Username: <span className="bg-slate-100 px-1 py-0.2 rounded font-bold text-slate-800">kemiling</span></p>
              <p className="pl-3">Password: <span className="bg-slate-100 px-1 py-0.2 rounded font-bold text-slate-800">password</span></p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
