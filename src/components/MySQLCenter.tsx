import React, { useState } from 'react';
import { generateSQLSchema, generateSQLDump, downloadSQLFile } from '../utils/sqlExporter';
import { GuruNgaji, Artikel } from '../types';
import { Database, Download, FileCode, Check, AlertCircle, Copy, Info } from 'lucide-react';

interface MySQLCenterProps {
  guruList: GuruNgaji[];
  artikelList: Artikel[];
}

export default function MySQLCenter({ guruList, artikelList }: MySQLCenterProps) {
  const [activeTab, setActiveTab] = useState<'schema' | 'dump' | 'guide'>('schema');
  const [copied, setCopied] = useState(false);

  const schemaSql = generateSQLSchema();
  const dumpSql = generateSQLDump(guruList, artikelList);
  const activeSql = activeTab === 'schema' ? schemaSql : dumpSql;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = activeTab === 'schema' ? 'pgni_lampung_schema.sql' : 'pgni_lampung_dump.sql';
    downloadSQLFile(filename, activeSql);
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden" id="mysql-center">
      {/* Header */}
      <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-emerald-900/30">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" />
          <div>
            <h2 className="font-bold text-xs md:text-sm tracking-wide text-white">Pusat Integrasi MySQL (Hosting-Ready)</h2>
            <p className="text-[10px] text-slate-400">Hubungkan data web statis dengan database server MySQL Anda</p>
          </div>
        </div>
        <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-bold">
          MariaDB/MySQL v5.7+
        </div>
      </div>

      {/* Info Warning */}
      <div className="p-3.5 bg-emerald-50/30 text-slate-800 border-b border-emerald-100 text-xs flex gap-2.5 items-start">
        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-emerald-950">Aplikasi Bisa Di-upload Ke Hosting Tanpa Database Server!</p>
          <p className="text-[11px] leading-relaxed text-slate-600">
            Aplikasi ini didesain agar dapat langsung diunggah ke cPanel / GitHub Pages sebagai static web (HTML/JS) tanpa memerlukan setup VPS/Node.js/Database yang rumit di awal. Data tersimpan aman di <strong className="text-slate-800">LocalStorage browser</strong>. Anda dapat mengunduh script MySQL di bawah kapan saja untuk dimasukkan ke database server Anda.
          </p>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b text-xs font-bold bg-slate-50 border-slate-200">
        <button
          onClick={() => setActiveTab('schema')}
          className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${activeTab === 'schema' ? 'border-emerald-600 text-emerald-800 bg-white font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          Structure (DDL Schema)
        </button>
        <button
          onClick={() => setActiveTab('dump')}
          className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${activeTab === 'dump' ? 'border-emerald-600 text-emerald-800 bg-white font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          Data Dump ({guruList.length + artikelList.length} Records)
        </button>
        <button
          onClick={() => setActiveTab('guide')}
          className={`flex-1 py-3 text-center border-b-2 transition-all cursor-pointer ${activeTab === 'guide' ? 'border-emerald-600 text-emerald-800 bg-white font-extrabold' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          Panduan Upload Hosting
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'guide' ? (
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed" id="mysql-hosting-guide">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" />
              Langkah Upload Web ke Hosting (cPanel / Shared Hosting)
            </h3>
            
            <ol className="list-decimal list-inside space-y-3 pl-1">
              <li>
                <strong className="text-slate-900">Build Project React:</strong> Run perintah <code className="bg-slate-100 px-1 py-0.5 rounded text-rose-600 font-mono">npm run build</code> di PC lokal Anda. Hasil kompilasi berupa folder <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">dist/</code> siap diunggah.
              </li>
              <li>
                <strong className="text-slate-900">Zip & Upload ke cPanel:</strong> Kompres isi folder <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">dist/</code> menjadi format <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">.zip</code>. Upload berkas tersebut ke directory <code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">public_html</code> domain hosting Anda via File Manager cPanel, lalu klik <code className="bg-slate-100 px-1 py-0.5 font-semibold text-slate-800">Extract</code>.
              </li>
              <li>
                <strong className="text-slate-900">Setup Database MySQL (Opsional):</strong> 
                <ul className="list-disc list-inside pl-4 mt-1 space-y-1 text-slate-600">
                  <li>Buka menu <strong className="text-slate-800">MySQL Database Wizard</strong> di cPanel untuk membuat database baru (misalnya <code className="bg-slate-50 font-mono">user_pgnilampung</code>).</li>
                  <li>Buka <strong className="text-slate-800">phpMyAdmin</strong>, pilih database yang telah Anda buat tersebut.</li>
                  <li>Klik tab <strong className="text-slate-800">Import</strong>, pilih file SQL yang telah Anda unduh dari halaman ini, lalu tekan <strong className="text-slate-800">Go / Kirim</strong>.</li>
                </ul>
              </li>
              <li>
                <strong className="text-slate-900">Aplikasi Siap Diakses:</strong> Tanpa database eksternal terhubung pun, web Anda dapat diakses dan digunakan sepenuhnya oleh para pengurus kecamatan karena menggunakan teknologi <strong className="text-emerald-700 font-semibold">Local Storage modern</strong> yang disinkronkan secara mulus.
              </li>
            </ol>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 mt-2">
              <p className="font-bold text-slate-800 mb-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-slate-600" />
                Catatan Ekspor Data:
              </p>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Gambar dan foto dikompresi otomatis menjadi format <strong className="text-slate-800">Base64 Text (LONGTEXT)</strong>. Ini menjamin foto-foto guru ngaji tetap tersimpan utuh di dalam file backup MySQL tunggal tanpa perlu mengunduh file gambar fisik secara terpisah!
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                {activeTab === 'schema' ? 'File: pgni_lampung_schema.sql' : 'File: pgni_lampung_dump.sql'}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  {copied ? 'Tersalin!' : 'Salin SQL'}
                </button>
                <button
                  onClick={handleDownload}
                  className="px-3.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Download className="w-3 h-3" />
                  Unduh File .sql
                </button>
              </div>
            </div>

            <div className="relative">
              <pre className="p-3 bg-slate-900 text-slate-300 font-mono text-[10px] rounded-lg overflow-x-auto max-h-60 border border-slate-800 leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
                <code>{activeSql}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
