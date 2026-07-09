import React, { useState } from 'react';
import { GuruNgaji, Artikel, PengurusKecamatan } from '../types';
import RegistrationForm from './RegistrationForm';
import MySQLCenter from './MySQLCenter';
import { Users, FileCheck, Hourglass, Plus, LogOut, Search, MapPin, Building, ShieldCheck, Database, Check, X, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface OfficerDashboardProps {
  currentOfficer: PengurusKecamatan;
  guruList: GuruNgaji[];
  artikelList: Artikel[];
  onAddTeacher: (teacher: Omit<GuruNgaji, 'id' | 'createdAt' | 'status' | 'registrantKecamatan'>) => void;
  onUpdateStatus: (id: string, status: 'Verified' | 'Rejected') => void;
  onLogout: () => void;
}

export default function OfficerDashboard({
  currentOfficer,
  guruList,
  artikelList,
  onAddTeacher,
  onUpdateStatus,
  onLogout
}: OfficerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'list' | 'add' | 'db'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const isProvinsi = currentOfficer.role === 'provinsi';

  // Filter list based on officer jurisdiction
  const filteredGuru = guruList.filter(guru => {
    // 1. Check role access boundaries
    if (!isProvinsi) {
      if (guru.registrantKecamatan !== currentOfficer.username) {
        return false;
      }
    }

    // 2. Search query check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = guru.nama.toLowerCase().includes(q);
      const matchNik = guru.nik.includes(q);
      const matchDesa = guru.desa.toLowerCase().includes(q);
      if (!matchName && !matchNik && !matchDesa) return false;
    }

    // 3. Status query check
    if (statusFilter !== 'all' && guru.status !== statusFilter) {
      return false;
    }

    return true;
  });

  // Calculate statistic widgets
  const statsTotal = filteredGuru.length;
  const statsVerified = filteredGuru.filter(g => g.status === 'Verified').length;
  const statsPending = filteredGuru.filter(g => g.status === 'Pending').length;

  return (
    <div className="space-y-6" id="officer-dashboard">
      {/* Officer Header Info */}
      <div className="p-5 bg-gradient-to-r from-emerald-900 via-emerald-950 to-slate-900 rounded-2xl text-white shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-emerald-850/40">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-emerald-800/80 rounded-full border border-emerald-700/50 shrink-0">
            <ShieldCheck className="w-6 h-6 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm md:text-base leading-tight">{currentOfficer.namaLengkap}</h2>
              <span className={`px-2 py-0.5 text-[8px] tracking-wider rounded-full font-bold uppercase ${isProvinsi ? 'bg-amber-400 text-slate-950' : 'bg-emerald-500 text-slate-950'}`}>
                {isProvinsi ? 'Admin Provinsi' : 'Petugas Kecamatan'}
              </span>
            </div>
            <p className="text-[10px] text-emerald-200 mt-1.5 flex items-center gap-1.5 flex-wrap">
              <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>{currentOfficer.kabupaten}</span>
              {!isProvinsi && (
                <>
                  <span className="text-emerald-500">•</span>
                  <span>Kec. {currentOfficer.kecamatan}</span>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-rose-600/10 hover:bg-rose-600/25 text-rose-200 hover:text-white border border-rose-500/20 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            id="btn-logout"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar Sistem
          </button>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-3 gap-3" id="dashboard-stats">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg hidden sm:block shrink-0">
            <Users className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Guru</p>
            <p className="text-lg font-extrabold text-slate-800">{statsTotal}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg hidden sm:block shrink-0">
            <FileCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Terverifikasi</p>
            <p className="text-lg font-extrabold text-emerald-700">{statsVerified}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-2.5 bg-amber-50 text-amber-800 rounded-lg hidden sm:block shrink-0">
            <Hourglass className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Tertunda</p>
            <p className="text-lg font-extrabold text-amber-700">{statsPending}</p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border border-slate-200 text-xs font-bold bg-slate-100 rounded-xl p-1 shadow-sm">
        <button
          onClick={() => setActiveTab('list')}
          className={`flex-1 py-2.5 text-center rounded-lg transition-all cursor-pointer ${activeTab === 'list' ? 'bg-white text-emerald-900 shadow-sm font-extrabold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Daftar Guru Ngaji ({filteredGuru.length})
        </button>
        <button
          onClick={() => setActiveTab('add')}
          className={`flex-1 py-2.5 text-center rounded-lg transition-all cursor-pointer ${activeTab === 'add' ? 'bg-white text-emerald-900 shadow-sm font-extrabold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Registrasi Baru
        </button>
        <button
          onClick={() => setActiveTab('db')}
          className={`flex-1 py-2.5 text-center rounded-lg transition-all cursor-pointer ${activeTab === 'db' ? 'bg-white text-emerald-900 shadow-sm font-extrabold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Ekspor MySQL SQL
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === 'add' ? (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm" id="dashboard-add-panel">
          <div className="border-b border-slate-100 pb-3 mb-6">
            <h3 className="text-sm font-bold text-slate-800">Pendaftaran Guru Ngaji Wilayah Kerja</h3>
            <p className="text-[11px] text-slate-500 mt-1">Registrasikan guru ngaji baru yang bertugas di wilayah kabupaten / kecamatan Anda.</p>
          </div>
          <RegistrationForm
            onSubmit={(data) => {
              onAddTeacher(data);
              setActiveTab('list');
            }}
            defaultKabupaten={currentOfficer.kabupaten}
            defaultKecamatan={isProvinsi ? "" : currentOfficer.kecamatan}
            isOfficerMode={true}
          />
        </div>
      ) : activeTab === 'db' ? (
        <div id="dashboard-db-panel">
          <MySQLCenter guruList={guruList} artikelList={artikelList} />
        </div>
      ) : (
        <div className="space-y-4" id="dashboard-list-panel">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari Nama, NIK, atau Desa..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
              />
            </div>
            
            {/* Status Filter */}
            <div className="w-full sm:w-44 shrink-0">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent font-medium"
              >
                <option value="all">Semua Status</option>
                <option value="Verified">Terverifikasi</option>
                <option value="Pending">Tertunda</option>
                <option value="Rejected">Ditolak</option>
              </select>
            </div>
          </div>

          {/* Teachers Responsive Table / List View */}
          {filteredGuru.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200 shadow-sm text-slate-500 text-xs">
              <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p>Tidak ada data guru ngaji yang sesuai kriteria pencarian.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" id="teachers-grid">
              {filteredGuru.map((guru) => (
                <div key={guru.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex gap-3.5 relative overflow-hidden group">
                  {/* Status Indicator top-right corner */}
                  <span className={`absolute top-3 right-3 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${guru.status === 'Verified' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : guru.status === 'Rejected' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                    {guru.status === 'Verified' ? 'Verified' : guru.status === 'Rejected' ? 'Ditolak' : 'Pending'}
                  </span>

                  {/* Photo Avatar */}
                  <div className="w-16 h-20 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden shrink-0">
                    {guru.foto ? (
                      <img src={guru.foto} alt={guru.nama} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                        <Users className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  {/* Info details */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-bold text-slate-950 text-xs truncate leading-snug pr-12">{guru.nama}</h4>
                    <p className="text-[10px] text-slate-500 font-mono tracking-wider">NIK: {guru.nik}</p>
                    
                    <div className="text-[10px] text-slate-500 space-y-0.5">
                      <p className="truncate flex items-center gap-1 font-medium">
                        <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>Desa {guru.desa}, {guru.kecamatan}</span>
                      </p>
                      <p className="truncate flex items-center gap-1 font-medium">
                        <Building className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{guru.tempatMengajar}</span>
                      </p>
                      <p className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded inline-block mt-1">
                        {guru.namaBank} ({guru.noRek})
                      </p>
                    </div>

                    {/* Action buttons (Provinsi verification panel) */}
                    {isProvinsi && guru.status === 'Pending' && (
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100 mt-2">
                        <button
                          onClick={() => onUpdateStatus(guru.id, 'Verified')}
                          className="flex-1 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[9px] font-bold flex items-center justify-center gap-0.5 cursor-pointer shadow-sm shadow-emerald-100 transition-all"
                        >
                          <Check className="w-3 h-3" />
                          Setujui
                        </button>
                        <button
                          onClick={() => onUpdateStatus(guru.id, 'Rejected')}
                          className="flex-1 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[9px] font-bold flex items-center justify-center gap-0.5 cursor-pointer shadow-sm shadow-rose-100 transition-all"
                        >
                          <X className="w-3 h-3" />
                          Tolak
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
