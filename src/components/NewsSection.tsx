import React, { useState } from 'react';
import { Artikel } from '../types';
import { compressImage, formatBytes, CompressionResult } from '../utils/imageCompressor';
import { Newspaper, Calendar, User, Plus, FileText, Upload, Image as ImageIcon, X, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NewsSectionProps {
  articles: Artikel[];
  onAddArticle?: (article: Omit<Artikel, 'id' | 'createdAt' | 'author'>) => void;
  isAdmin?: boolean;
}

export default function NewsSection({ articles, onAddArticle, isAdmin = false }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<Artikel | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');
  const [foto, setFoto] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionStats, setCompressionStats] = useState<CompressionResult | null>(null);
  const [error, setError] = useState('');

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar (JPG, PNG)');
      return;
    }

    setError('');
    setIsCompressing(true);

    try {
      const result = await compressImage(file, 1024, 600); // larger for banner articles
      setFoto(result.base64);
      setCompressionStats(result);
    } catch (err: any) {
      console.error(err);
      setError('Gagal memproses gambar berita.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim()) return setError('Judul berita wajib diisi');
    if (!isi.trim()) return setError('Konten berita wajib diisi');
    if (!foto) return setError('Gambar berita wajib diunggah');

    if (onAddArticle) {
      onAddArticle({ judul, isi, foto });
    }

    // Reset Form
    setJudul('');
    setIsi('');
    setFoto('');
    setCompressionStats(null);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6" id="news-section">
      <div className="flex items-center justify-between border-b pb-3 border-slate-200">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-emerald-800" />
          <h2 className="text-sm font-bold text-slate-800 tracking-tight uppercase tracking-wider">Berita & Kegiatan PGNI</h2>
        </div>
        {isAdmin && onAddArticle && (
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
            id="btn-add-news"
          >
            <Plus className="w-4 h-4" />
            Tulis Berita
          </button>
        )}
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-500 text-xs font-medium">
          Belum ada artikel berita yang dipublikasikan.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="news-grid">
          {articles.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col h-full hover:-translate-y-0.5 duration-200"
              id={`news-card-${art.id}`}
            >
              {art.foto && (
                <div className="h-44 w-full bg-slate-100 relative overflow-hidden shrink-0">
                  <img src={art.foto} alt={art.judul} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              )}
              <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-600" />
                      {new Date(art.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 text-emerald-600" />
                      {art.author}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs md:text-sm tracking-tight line-clamp-2 hover:text-emerald-800 transition-colors">
                    {art.judul}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {art.isi}
                  </p>
                </div>
                <div className="flex items-center justify-between text-emerald-800 text-[11px] font-bold border-t border-slate-100 pt-2.5">
                  <span>Selengkapnya</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Article Detail Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto" id="news-reader-modal">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative border border-slate-100"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-3 right-3 p-1.5 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors z-10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {selectedArticle.foto && (
                <div className="h-64 w-full bg-slate-900 relative">
                  <img src={selectedArticle.foto} alt={selectedArticle.judul} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-3 text-[10px] opacity-85 mb-1 font-bold uppercase tracking-wider">
                      <span>{new Date(selectedArticle.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' })}</span>
                      <span>•</span>
                      <span>Oleh: {selectedArticle.author}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-extrabold tracking-tight text-white leading-tight">
                      {selectedArticle.judul}
                    </h3>
                  </div>
                </div>
              )}

              <div className="p-6 space-y-4">
                {!selectedArticle.foto && (
                  <div className="space-y-2 border-b pb-3">
                    <h3 className="text-sm md:text-base font-extrabold text-slate-900 tracking-tight leading-snug">
                      {selectedArticle.judul}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-bold uppercase tracking-wider">
                      <span>{new Date(selectedArticle.createdAt).toLocaleDateString('id-ID', { dateStyle: 'long' })}</span>
                      <span>•</span>
                      <span>Oleh: {selectedArticle.author}</span>
                    </div>
                  </div>
                )}
                
                {/* Paragraph Parser to render properly */}
                <div className="text-slate-600 text-xs leading-relaxed space-y-3.5 whitespace-pre-line font-normal">
                  {selectedArticle.isi}
                </div>

                <div className="border-t border-slate-100 pt-4 flex justify-end">
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    Tutup Artikel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add News Modal (Admin Only) */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50" id="add-news-modal">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 relative"
            >
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>

              <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-widest mb-4 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <FileText className="w-5 h-5 text-emerald-800" />
                Tulis Berita / Pengumuman Baru
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-lg text-xs" id="news-error">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Judul Berita</label>
                  <input
                    type="text"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    placeholder="Contoh: Kegiatan Koordinasi PGNI Lampung Utara"
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Isi Berita</label>
                  <textarea
                    value={isi}
                    onChange={(e) => setIsi(e.target.value)}
                    placeholder="Tulis detail kegiatan berita di sini..."
                    rows={6}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:border-transparent font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Banner Gambar Berita</label>
                  <div className="flex items-center gap-3 p-3 bg-emerald-50/40 border border-emerald-100 rounded-xl">
                    <div className="w-16 h-12 bg-slate-100 rounded border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                      {foto ? (
                        <img src={foto} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="news-banner-input"
                      />
                      <label
                        htmlFor="news-banner-input"
                        className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold shadow-sm transition-all"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Pilih Gambar
                      </label>
                      <p className="text-[10px] text-slate-500 mt-1 truncate">
                        {isCompressing ? 'Sedang mengompresi...' : 'Otomatis dikompresi untuk efisiensi'}
                      </p>
                    </div>
                  </div>

                  {compressionStats && (
                    <div className="mt-2 p-2 bg-emerald-50 border border-emerald-100 rounded-xl text-[10px] text-emerald-800 flex justify-between items-center">
                      <span className="font-bold">Kompresi Gambar Berita: {compressionStats.compressionPercentage}% Lebih Kecil</span>
                      <span className="font-bold">{formatBytes(compressionStats.compressedSize)}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isCompressing}
                    className="px-4 py-2 bg-emerald-850 hover:bg-emerald-900 text-white text-xs font-bold rounded-lg cursor-pointer disabled:bg-slate-300 disabled:text-slate-500 uppercase tracking-wider"
                  >
                    Publikasikan Berita
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
