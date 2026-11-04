import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Code2, FileCode, BookOpen, Download } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AppsScriptModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'code' | 'html' | 'guide'>('code');
  const [copied, setCopied] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2500);
  };

  const downloadFile = (filename: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header Modal */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-blue-950 font-black flex items-center justify-center text-lg shadow">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">Paket Google Apps Script (Code.gs & Index.html)</h2>
              <p className="text-xs text-blue-200">
                Aplikasi SPPD & SPT SMPN 7 Sentani terintegrasi langsung dengan Google Spreadsheet
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigasi */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-5 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition flex items-center space-x-2 border-b-2 ${
              activeTab === 'code' 
                ? 'bg-white text-blue-900 border-blue-700 shadow-xs' 
                : 'text-slate-600 hover:text-slate-900 border-transparent'
            }`}
          >
            <FileCode className="w-4 h-4 text-emerald-600" />
            <span>Code.gs (Backend & Sheets)</span>
          </button>

          <button
            onClick={() => setActiveTab('html')}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition flex items-center space-x-2 border-b-2 ${
              activeTab === 'html' 
                ? 'bg-white text-blue-900 border-blue-700 shadow-xs' 
                : 'text-slate-600 hover:text-slate-900 border-transparent'
            }`}
          >
            <FileCode className="w-4 h-4 text-blue-600" />
            <span>Index.html (Frontend & Cetak)</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2 text-xs font-bold rounded-t-lg transition flex items-center space-x-2 border-b-2 ${
              activeTab === 'guide' 
                ? 'bg-white text-blue-900 border-blue-700 shadow-xs' 
                : 'text-slate-600 hover:text-slate-900 border-transparent'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>Petunjuk Pemasangan 3 Langkah</span>
          </button>
        </div>

        {/* Isi Tab Content */}
        <div className="flex-1 overflow-y-auto p-5 bg-slate-100">
          
          {/* TAB 1: Code.gs */}
          {activeTab === 'code' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-emerald-900">
                <div className="leading-relaxed">
                  <strong>Code.gs</strong> menangani fungsi server Web App (<code>doGet</code>), koneksi tabel spreadsheet <code>DATA_SPPD</code>, serta operasi Simpan, Ambil, dan Hapus data.
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      fetch('/src/appsscript/Code.gs')
                        .then(r => r.text())
                        .then(txt => copyToClipboard(txt, 'code'));
                    }}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold flex items-center space-x-1 shadow-xs transition"
                  >
                    {copied === 'code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'code' ? 'Tersalin!' : 'Salin Code.gs'}</span>
                  </button>
                  <button
                    onClick={() => {
                      fetch('/src/appsscript/Code.gs')
                        .then(r => r.text())
                        .then(txt => downloadFile('Code.gs', txt, 'text/plain'));
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-bold flex items-center space-x-1 shadow-xs transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh File</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <iframe 
                  src="/src/appsscript/Code.gs" 
                  className="w-full h-96 bg-slate-900 text-slate-100 rounded-xl p-2 font-mono text-xs border border-slate-300"
                  title="Code.gs Preview"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Index.html */}
          {activeTab === 'html' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-blue-50 border border-blue-200 p-3 rounded-xl text-xs text-blue-900">
                <div className="leading-relaxed">
                  <strong>Index.html</strong> adalah antarmuka web modern lengkap dengan Tailwind CSS, Font Awesome, live preview, kalkulasi uang harian & terbilang otomatis, serta cetak presisi 4 dokumen (SPT, SPPD Depan, SPPD Belakang, Rincian Biaya).
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      fetch('/src/appsscript/Index.html')
                        .then(r => r.text())
                        .then(txt => copyToClipboard(txt, 'html'));
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold flex items-center space-x-1 shadow-xs transition"
                  >
                    {copied === 'html' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied === 'html' ? 'Tersalin!' : 'Salin Index.html'}</span>
                  </button>
                  <button
                    onClick={() => {
                      fetch('/src/appsscript/Index.html')
                        .then(r => r.text())
                        .then(txt => downloadFile('Index.html', txt, 'text/html'));
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-bold flex items-center space-x-1 shadow-xs transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh File</span>
                  </button>
                </div>
              </div>

              <div className="relative">
                <iframe 
                  src="/src/appsscript/Index.html" 
                  className="w-full h-96 bg-slate-900 text-slate-100 rounded-xl p-2 font-mono text-xs border border-slate-300"
                  title="Index.html Preview"
                />
              </div>
            </div>
          )}

          {/* TAB 3: Petunjuk Pemasangan */}
          {activeTab === 'guide' && (
            <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4 text-xs text-slate-700 leading-relaxed">
              <h3 className="text-sm font-bold text-blue-950 flex items-center gap-1.5">
                <ExternalLink className="w-4 h-4 text-blue-600" />
                Langkah Cepat Memasang ke Google Spreadsheet Anda:
              </h3>

              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="w-6 h-6 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center flex-shrink-0 text-xs">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900">Buka Spreadsheet Baru</strong>
                    <p className="text-slate-600 mt-0.5">
                      Buka Google Sheets di browser (atau ketik <code>sheets.new</code> di bilah alamat). Beri judul dokumen, misalnya: <strong>DATABASE SPPD SMPN 7 SENTANI</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="w-6 h-6 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center flex-shrink-0 text-xs">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900">Buka Editor Apps Script & Tempel Kode</strong>
                    <p className="text-slate-600 mt-0.5">
                      Klik menu <strong>Extensions (Ekstensi)</strong> &gt; <strong>Apps Script</strong>.
                    </p>
                    <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-600 pl-1">
                      <li>Buka file <code>Code.gs</code>, hapus isinya dan paste kode dari tab <strong>Code.gs</strong> di atas.</li>
                      <li>Klik ikon <code>+</code> di sebelah kiri &gt; pilih <strong>HTML</strong>, beri nama <strong>Index</strong> (menjadi <code>Index.html</code>).</li>
                      <li>Paste seluruh kode dari tab <strong>Index.html</strong> ke dalamnya, lalu tekan <strong>Ctrl + S</strong> untuk menyimpan.</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="w-6 h-6 rounded-full bg-blue-900 text-white font-bold flex items-center justify-center flex-shrink-0 text-xs">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900">Deploy Menjadi Web App</strong>
                    <p className="text-slate-600 mt-0.5">
                      Klik tombol biru <strong>Deploy</strong> di pojok kanan atas &gt; pilih <strong>New deployment</strong>.
                    </p>
                    <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-600 pl-1">
                      <li>Pilih jenis deployment: <strong>Web app</strong>.</li>
                      <li><strong>Execute as:</strong> Me (email Anda).</li>
                      <li><strong>Who has access:</strong> Anyone (atau Anyone with Google account).</li>
                      <li>Klik <strong>Deploy</strong> &gt; Izinkan Akses akun Google &gt; Salin Web App URL yang disediakan.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
                💡 <strong>Catatan:</strong> Sheet bernama <code>DATA_SPPD</code> beserta seluruh judul kolom otomatis dibuatkan dan ditata rapi oleh script saat pertama kali dijalankan.
              </div>
            </div>
          )}
        </div>

        {/* Footer Modal */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500">File tersimpan di direktori <code>/src/appsscript/</code></span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
