# PANDUAN DEPLOYMENT GOOGLE APPS SCRIPT (SPPD SMPN 7 SENTANI)

Aplikasi SPPD ini telah dipaketkan ke dalam dua file siap pakai:
1. **`Code.gs`** : Backend Google Apps Script (menangani Web App `doGet()`, integrasi sheet database `DATA_SPPD`, CRUD data, dan menu kustom).
2. **`Index.html`** : Frontend UI interaktif (Tailwind CSS, Font Awesome, editor formulir dinamis, live preview, kalkulasi otomatis uang harian & terbilang rupiah, serta cetak presisi 4 dokumen standar F4/Legal).

---

### Cara Memasang ke Google Spreadsheet:

1. Buka [Google Sheets](https://sheets.new) baru di Google Drive Anda.
2. Beri nama file Spreadsheet, misalnya: `DATABASE SPPD - SMP NEGERI 7 SENTANI`.
3. Klik menu **Extensions (Ekstensi)** > **Apps Script**.
4. Di editor Apps Script:
   - Buka file default **`Code.gs`**, hapus isinya dan tempel (*copy-paste*) seluruh kode dari file **`src/appsscript/Code.gs`**.
   - Klik tanda plus `+` di sebelah *Files* > pilih **HTML**, beri nama file **`Index`** (akan menjadi `Index.html`).
   - Tempel (*copy-paste*) seluruh kode dari file **`src/appsscript/Index.html`** ke dalamnya.
5. Klik ikon **Simpan (Save)** (ikon disket).

---

### Cara Publikasi Menjadi Web App:

1. Klik tombol biru **Deploy** di pojok kanan atas > pilih **New deployment**.
2. Klik ikon gerigi (Select type) > pilih **Web app**.
3. Isi konfigurasi:
   - **Description**: `Versi 1.0 SPPD SMPN 7 Sentani`
   - **Execute as**: `Me (email Anda)`
   - **Who has access**: `Anyone` (atau `Anyone with Google account` jika hanya untuk lingkungan sekolah).
4. Klik **Deploy**.
5. Berikan izin otorisasi (*Authorize access*) dengan memilih akun Google Anda.
6. Salin **Web app URL** yang muncul. URL ini adalah link aplikasi SPPD Anda yang siap dibagikan ke guru/staf sekolah!

---

### Fitur Unggulan dalam Versi Apps Script:
- **Tersimpan Otomatis ke Google Sheets**: Data tersimpan rapi di sheet bernama `DATA_SPPD`.
- **4 Dokumen Lengkap**:
  1. Surat Perintah Tugas (SPT)
  2. SPPD Lembar 1 (Halaman Depan)
  3. SPPD Lembar 2 (Halaman Belakang dengan Pejabat Tujuan & Pengesahan)
  4. Rincian Biaya & Kuitansi Riil (dilengkapi kalimat terbilang rupiah otomatis)
- **Cetak Presisi F4/Folio**: Ukuran cetak disesuaikan dengan standar administrasi Indonesia (215mm x 330mm).
