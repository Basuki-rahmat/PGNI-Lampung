import React, { useState, useEffect } from 'react';
import { LAMPUNG_DATA, BANK_LIST, TEMPAT_MENGAJAR_LIST } from '../data/lampungData';
import { compressImage, formatBytes, CompressionResult } from '../utils/imageCompressor';
import { GuruNgaji } from '../types';
import { Camera, Check, AlertCircle, FileText, Upload, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface RegistrationFormProps {
  onSubmit: (teacherData: Omit<GuruNgaji, 'id' | 'createdAt' | 'status' | 'registrantKecamatan'> & { foto: string }) => void;
  defaultKabupaten?: string;
  defaultKecamatan?: string;
  isOfficerMode?: boolean;
}

export default function RegistrationForm({ onSubmit, defaultKabupaten = "", defaultKecamatan = "", isOfficerMode = false }: RegistrationFormProps) {
  const [nama, setNama] = useState('');
  const [nik, setNik] = useState('');
  const [kabupaten, setKabupaten] = useState(defaultKabupaten);
  const [kecamatan, setKecamatan] = useState(defaultKecamatan);
  const [desa, setDesa] = useState('');
  const [tempatMengajar, setTempatMengajar] = useState('');
  const [namaBank, setNamaBank] = useState('');
  const [noRek, setNoRek] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [compressionStats, setCompressionStats] = useState<CompressionResult | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Filtered kecamatan based on selected kabupaten
  const selectedKabData = LAMPUNG_DATA.find(k => k.nama === kabupaten);
  const kecamatanList = selectedKabData ? selectedKabData.kecamatanList : [];

  // Filtered desa based on selected kecamatan
  const selectedKecData = kecamatanList.find(k => k.nama === kecamatan);
  const desaList = selectedKecData ? selectedKecData.desaList : [];

  // Handle cascading dropdown updates
  useEffect(() => {
    if (defaultKabupaten) {
      setKabupaten(defaultKabupaten);
    }
  }, [defaultKabupaten]);

  useEffect(() => {
    if (defaultKecamatan) {
      setKecamatan(defaultKecamatan);
    }
  }, [defaultKecamatan]);

  const handleKabupatenChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setKabupaten(e.target.value);
    setKecamatan('');
    setDesa('');
  };

  const handleKecamatanChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setKecamatan(e.target.value);
    setDesa('');
  };

  // NIK Validation & Formatting (Only digits, max 16 characters)
  const handleNikChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // digit-only
    if (value.length <= 16) {
      setNik(value);
    }
  };

  // Image Upload with Auto-Compression
  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar (JPG, PNG, dll)');
      return;
    }

    setError('');
    setIsCompressing(true);
    setPhotoFile(file);

    try {
      // Compressing image automatically
      const result = await compressImage(file, 800, 800);
      setCompressionStats(result);
      setPhotoPreview(result.base64);
    } catch (err: any) {
      console.error(err);
      setError('Gagal mengompres gambar. Coba gambar lain.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Field Validations
    if (!nama.trim()) return setError('Nama lengkap wajib diisi');
    if (nik.length !== 16) return setError('NIK harus tepat 16 digit');
    if (!kabupaten) return setError('Kabupaten/Kota wajib dipilih');
    if (!kecamatan) return setError('Kecamatan wajib dipilih');
    if (!desa.trim()) return setError('Desa/Kelurahan wajib diisi atau dipilih');
    if (!tempatMengajar) return setError('Tempat mengajar wajib dipilih');
    if (!namaBank) return setError('Nama Bank wajib dipilih');
    if (!noRek.trim()) return setError('Nomor Rekening wajib diisi');
    if (!photoPreview) return setError('Foto Guru Ngaji wajib diunggah');

    // Submit Callback
    onSubmit({
      nama,
      nik,
      kabupaten,
      kecamatan,
      desa,
      tempatMengajar,
      namaBank,
      noRek,
      foto: photoPreview
    });

    setSuccess(true);
    
    // Reset form states if client-only registration
    if (!isOfficerMode) {
      setNama('');
      setNik('');
      setDesa('');
      setTempatMengajar('');
      setNamaBank('');
      setNoRek('');
      setPhotoFile(null);
      setPhotoPreview('');
      setCompressionStats(null);
    }

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6" id="registration-form">
      {error && (
        <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-lg flex items-start gap-2 text-xs" id="form-error">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl flex items-start gap-2 text-xs" id="form-success">
          <Check className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
          <div>
            <p className="font-bold text-emerald-900">Registrasi Berhasil Terkirim!</p>
            <p className="text-emerald-700 mt-0.5">
              {isOfficerMode 
                ? 'Data guru ngaji telah berhasil disimpan ke database regional.' 
                : 'Data guru ngaji berhasil diajukan untuk verifikasi oleh pengurus kecamatan.'}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side: Personal Data & Location */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-800 border-b pb-1.5 border-emerald-100">1. Identitas Guru Ngaji</h3>
          
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Nama Lengkap (Sesuai KTP)</label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Ust. Ahmad Sanusi"
              className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
              id="input-nama"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Nomor Induk Kependudukan (NIK)</label>
            <input
              type="text"
              value={nik}
              onChange={handleNikChange}
              placeholder="16 Digit NIK KTP Lampung"
              className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
              id="input-nik"
              required
            />
            <p className="text-[10px] text-slate-500 mt-1 flex justify-between">
              <span>Masukkan angka saja</span>
              <span className={nik.length === 16 ? "text-emerald-600 font-bold" : "text-slate-500"}>
                {nik.length}/16 Karakter
              </span>
            </p>
          </div>

          <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-800 border-b pb-1.5 border-emerald-100 pt-2">2. Alamat Tugas / Mengajar</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Kabupaten / Kota</label>
              <select
                value={kabupaten}
                onChange={handleKabupatenChange}
                disabled={isOfficerMode && !!defaultKabupaten}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent disabled:bg-slate-100 disabled:text-slate-500 font-medium"
                id="select-kabupaten"
                required
              >
                <option value="">-- Pilih Kabupaten --</option>
                {LAMPUNG_DATA.map(kab => (
                  <option key={kab.nama} value={kab.nama}>{kab.nama}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Kecamatan</label>
              <select
                value={kecamatan}
                onChange={handleKecamatanChange}
                disabled={(isOfficerMode && !!defaultKecamatan) || !kabupaten}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent disabled:bg-slate-100 disabled:text-slate-500 font-medium"
                id="select-kecamatan"
                required
              >
                <option value="">-- Pilih Kecamatan --</option>
                {kecamatanList.map(kec => (
                  <option key={kec.nama} value={kec.nama}>{kec.nama}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Desa / Kelurahan</label>
            {desaList.length > 0 ? (
              <div className="relative">
                <input
                  type="text"
                  list="desa-options"
                  value={desa}
                  onChange={(e) => setDesa(e.target.value)}
                  placeholder="Pilih atau ketik Desa/Kelurahan"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
                  id="input-desa"
                  required
                />
                <datalist id="desa-options">
                  {desaList.map(ds => (
                    <option key={ds} value={ds} />
                  ))}
                </datalist>
              </div>
            ) : (
              <input
                type="text"
                value={desa}
                onChange={(e) => setDesa(e.target.value)}
                placeholder="Masukkan Desa/Kelurahan tugas"
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
                disabled={!kecamatan}
                required
              />
            )}
            <p className="text-[10px] text-slate-500 mt-1">
              Ketik nama desa jika tidak tercantum di daftar rekomendasi
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Tempat / Lembaga Mengajar</label>
            <select
              value={tempatMengajar}
              onChange={(e) => setTempatMengajar(e.target.value)}
              className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
              id="select-tempat-mengajar"
              required
            >
              <option value="">-- Pilih Lembaga --</option>
              {TEMPAT_MENGAJAR_LIST.map(tempat => (
                <option key={tempat} value={tempat}>{tempat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Side: Banking, Photo & Auto Compression */}
        <div className="space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-800 border-b pb-1.5 border-emerald-100 mb-4">3. Data Rekening Insentif</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nama Bank Penerima</label>
                <select
                  value={namaBank}
                  onChange={(e) => setNamaBank(e.target.value)}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
                  id="select-bank"
                  required
                >
                  <option value="">-- Pilih Bank --</option>
                  {BANK_LIST.map(bank => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nomor Rekening</label>
                <input
                  type="text"
                  value={noRek}
                  onChange={(e) => setNoRek(e.target.value.replace(/\D/g, ''))} // numeric only
                  placeholder="Contoh: 11204850001"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent transition-all font-medium"
                  id="input-norek"
                  required
                />
              </div>
            </div>

            <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-800 border-b pb-1.5 border-emerald-100 mb-4 pt-1">4. Unggah Foto Guru Ngaji</h3>

            <div className="space-y-3">
              <label className="block text-xs font-medium text-slate-700">Foto KTP/Setengah Badan (Disarankan berpakaian rapi/syari)</label>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-emerald-50/40 p-4 rounded-xl border border-emerald-100">
                <div className="relative w-28 h-32 bg-slate-50 rounded-lg border-2 border-dashed border-emerald-200 flex items-center justify-center overflow-hidden shrink-0">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Foto Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-8 h-8 text-emerald-400" />
                  )}
                  {isCompressing && (
                    <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white text-xs gap-1">
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Kompresi...</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 w-full text-center sm:text-left space-y-2">
                  <div className="relative inline-block w-full">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                      id="photo-upload-input"
                    />
                    <label
                      htmlFor="photo-upload-input"
                      className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all w-full sm:w-auto shadow-sm cursor-pointer hover:scale-102"
                    >
                      <Upload className="w-4 h-4" />
                      Pilih Foto Guru
                    </label>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Sistem otomatis mengompresi gambar untuk menghemat ruang hosting cPanel Anda.
                  </p>

                  {/* Auto-Compression Stats Display */}
                  {compressionStats && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl text-[10px] text-emerald-800 space-y-1"
                    >
                      <p className="font-bold flex items-center gap-1 text-emerald-900">
                        <Check className="w-3.5 h-3.5" />
                        Kompresor Foto Otomatis Aktif!
                      </p>
                      <div className="grid grid-cols-2 gap-x-2 text-slate-600">
                        <div>Ukuran Asli: <span className="font-medium text-slate-800">{formatBytes(compressionStats.originalSize)}</span></div>
                        <div>Ukuran Baru: <span className="font-semibold text-emerald-700">{formatBytes(compressionStats.compressedSize)}</span></div>
                        <div className="col-span-2 text-emerald-600 font-bold mt-0.5">
                          Menghemat penyimpanan sebesar {compressionStats.compressionPercentage}%!
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isCompressing}
              className="w-full py-3 bg-emerald-850 hover:bg-emerald-900 text-white font-bold rounded-lg text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed uppercase tracking-wider"
              id="btn-submit-registration"
            >
              <FileText className="w-4 h-4" />
              {isOfficerMode ? 'Daftarkan Guru Ngaji Baru' : 'Kirim Registrasi Mandiri'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
