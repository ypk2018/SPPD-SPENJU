/**
 * ==========================================================================
 * SISTEM INFORMASI SPPD, SPT & KUITANSI DINAS - SMP NEGERI 7 SENTANI
 * GOOGLE APPS SCRIPT (Code.gs)
 * ==========================================================================
 * Penanganan Web App & Database Google Sheets
 * ==========================================================================
 */

var SHEET_NAME = 'DATA_SPPD';

/**
 * 1. Web App Entry Point
 * Menampilkan antarmuka HTML dari file bernama 'Index'
 */
function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Aplikasi SPPD & SPT Dinas - SMP Negeri 7 Sentani')
    .setFaviconUrl('https://ssl.gstatic.com/docs/spreadsheets/forms/favicon_qp2.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * 2. Helper include file jika dibutuhkan
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * 3. Inisialisasi Sheet Otomatis
 * Membuat sheet DATA_SPPD dan menyusun 31 kolom header resmi
 */
function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    var headers = [
      'ID',
      'Nomor Surat',
      'Tanggal Surat',
      'Nama Pemberi Perintah',
      'NIP Pemberi Perintah',
      'Jabatan Pemberi Perintah',
      'Nama Pegawai',
      'NIP Pegawai',
      'Pangkat / Golongan',
      'Jabatan Pegawai',
      'Maksud Perjalanan Dinas',
      'Alat Angkut',
      'Tempat Berangkat',
      'Tempat Tujuan',
      'Tanggal Berangkat',
      'Tanggal Kembali',
      'Lama (Hari)',
      'Beban Anggaran',
      'Mata Anggaran / Akun',
      'Uang Harian Satuan (Rp)',
      'Biaya Transport PP (Rp)',
      'Biaya Penginapan Satuan (Rp)',
      'Biaya Lainnya (Rp)',
      'Keterangan Biaya Lainnya',
      'Nama Bendahara',
      'NIP Bendahara',
      'Nama Pejabat Tujuan',
      'NIP Pejabat Tujuan',
      'Jabatan Pejabat Tujuan',
      'Total Biaya (Rp)',
      'Waktu Dibuat / Diperbarui'
    ];
    
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#1e3a8a')
               .setFontColor('#ffffff')
               .setFontWeight('bold')
               .setFontFamily('Arial')
               .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    
    for (var i = 1; i <= headers.length; i++) {
      sheet.autoResizeColumn(i);
    }
  }
  
  return sheet;
}

/**
 * 4. Helper Format Tanggal YYYY-MM-DD
 */
function formatDateToYMD(val) {
  if (!val) return '';
  if (val instanceof Date) {
    var y = val.getFullYear();
    var m = String(val.getMonth() + 1);
    if (m.length < 2) m = '0' + m;
    var d = String(val.getDate());
    if (d.length < 2) d = '0' + d;
    return y + '-' + m + '-' + d;
  }
  return String(val);
}

/**
 * 5. Ambil Daftar SPPD dari Sheet
 * Dipanggil oleh frontend melalui: google.script.run.getSppdList()
 */
function getSppdList() {
  try {
    var sheet = getOrCreateSheet();
    var data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) {
      var sample = createInitialSample();
      return [sample];
    }
    
    var records = [];
    for (var i = 1; i < data.length; i++) {
      var row = data[i];
      if (!row[0] && !row[1]) continue;
      
      var lamaHari = Number(row[16]) || 1;
      var uangHarian = Number(row[19]) || 0;
      var biayaTransport = Number(row[20]) || 0;
      var biayaPenginapan = Number(row[21]) || 0;
      var biayaLainnya = Number(row[22]) || 0;
      
      records.push({
        id: String(row[0] || 'sppd-' + new Date().getTime() + '-' + i),
        nomorSurat: String(row[1] || ''),
        tanggalSurat: formatDateToYMD(row[2]),
        pemberiPerintahNama: String(row[3] || 'Drs. Yohanis Wally, M.Pd.'),
        pemberiPerintahNip: String(row[4] || '19710412 199803 1 004'),
        pemberiPerintahJabatan: String(row[5] || 'Kepala Sekolah'),
        pegawaiNama: String(row[6] || ''),
        pegawaiNip: String(row[7] || ''),
        pegawaiPangkatGolongan: String(row[8] || ''),
        pegawaiJabatan: String(row[9] || 'Guru'),
        maksudPerjalanan: String(row[10] || ''),
        alatAngkut: String(row[11] || 'Kendaraan Darat / Umum'),
        tempatBerangkat: String(row[12] || 'Sentani, Kab. Jayapura'),
        tempatTujuan: String(row[13] || 'Dinas Pendidikan Kab. Jayapura'),
        tanggalBerangkat: formatDateToYMD(row[14]),
        tanggalKembali: formatDateToYMD(row[15]),
        lamaHari: lamaHari,
        bebanAnggaran: String(row[17] || 'DPA BOS Reguler'),
        mataAnggaran: String(row[18] || '5.1.02.04.01.0001'),
        uangHarian: uangHarian,
        biayaTransport: biayaTransport,
        biayaPenginapan: biayaPenginapan,
        biayaLainnya: biayaLainnya,
        keteranganBiayaLainnya: String(row[23] || ''),
        bendaharaNama: String(row[24] || 'Ruth Ohee, S.E.'),
        bendaharaNip: String(row[25] || '19820715 200801 2 011'),
        pejabatTujuanNama: String(row[26] || ''),
        pejabatTujuanNip: String(row[27] || ''),
        pejabatTujuanJabatan: String(row[28] || 'Kepala Instansi / Pejabat Yang Dituju')
      });
    }
    
    return records;
  } catch (err) {
    Logger.log('Error in getSppdList: ' + err.toString());
    throw new Error('Gagal membaca data dari Sheet: ' + err.message);
  }
}

/**
 * 6. Simpan atau Perbarui Data SPPD
 * Dipanggil oleh frontend melalui: google.script.run.saveSppd(record)
 */
function saveSppd(record) {
  try {
    var sheet = getOrCreateSheet();
    var data = sheet.getDataRange().getValues();
    
    if (!record.id) {
      record.id = 'sppd-' + new Date().getTime();
    }
    
    var lamaHari = Number(record.lamaHari) || 1;
    var uangHarian = Number(record.uangHarian) || 0;
    var biayaTransport = Number(record.biayaTransport) || 0;
    var biayaPenginapan = Number(record.biayaPenginapan) || 0;
    var biayaLainnya = Number(record.biayaLainnya) || 0;
    var malam = lamaHari > 1 ? lamaHari - 1 : 0;
    var totalBiaya = (uangHarian * lamaHari) + biayaTransport + (biayaPenginapan * malam) + biayaLainnya;
    
    var rowValues = [
      record.id,
      record.nomorSurat || '',
      record.tanggalSurat || '',
      record.pemberiPerintahNama || 'Drs. Yohanis Wally, M.Pd.',
      record.pemberiPerintahNip || '19710412 199803 1 004',
      record.pemberiPerintahJabatan || 'Kepala Sekolah',
      record.pegawaiNama || '',
      record.pegawaiNip || '',
      record.pegawaiPangkatGolongan || '',
      record.pegawaiJabatan || 'Guru',
      record.maksudPerjalanan || '',
      record.alatAngkut || 'Kendaraan Darat / Umum',
      record.tempatBerangkat || 'Sentani, Kab. Jayapura',
      record.tempatTujuan || '',
      record.tanggalBerangkat || '',
      record.tanggalKembali || '',
      lamaHari,
      record.bebanAnggaran || 'DPA BOS Reguler',
      record.mataAnggaran || '5.1.02.04.01.0001',
      uangHarian,
      biayaTransport,
      biayaPenginapan,
      biayaLainnya,
      record.keteranganBiayaLainnya || '',
      record.bendaharaNama || 'Ruth Ohee, S.E.',
      record.bendaharaNip || '19820715 200801 2 011',
      record.pejabatTujuanNama || '',
      record.pejabatTujuanNip || '',
      record.pejabatTujuanJabatan || 'Kepala Instansi / Pejabat Yang Dituju',
      totalBiaya,
      new Date().toLocaleString('id-ID')
    ];
    
    var rowIndex = -1;
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] == record.id) {
        rowIndex = i + 1;
        break;
      }
    }
    
    if (rowIndex > 0) {
      sheet.getRange(rowIndex, 1, 1, rowValues.length).setValues([rowValues]);
    } else {
      sheet.appendRow(rowValues);
    }
    
    return { success: true, message: 'Data berhasil disimpan ke Google Sheets!', id: record.id };
  } catch (err) {
    Logger.log('Error in saveSppd: ' + err.toString());
    return { success: false, message: 'Gagal menyimpan data: ' + err.message };
  }
}

/**
 * 7. Hapus Data SPPD berdasarkan ID
 * Dipanggil oleh frontend melalui: google.script.run.deleteSppd(id)
 */
function deleteSppd(id) {
  try {
    var sheet = getOrCreateSheet();
    var data = sheet.getDataRange().getValues();
    
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] == id) {
        sheet.deleteRow(i + 1);
        return { success: true, message: 'Data berhasil dihapus dari Google Sheets!' };
      }
    }
    return { success: false, message: 'Data dengan ID tersebut tidak ditemukan.' };
  } catch (err) {
    Logger.log('Error in deleteSppd: ' + err.toString());
    return { success: false, message: 'Gagal menghapus data: ' + err.message };
  }
}

/**
 * 8. Buat Data Sampel Awal Otomatis
 * Dapat dijalankan manual di editor Apps Script untuk menguji koneksi Sheet
 */
function createInitialSample() {
  var sample = {
    id: 'sppd-001',
    nomorSurat: '094/045/SMPN7/2026',
    tanggalSurat: '2026-09-15',
    pemberiPerintahNama: 'Drs. Yohanis Wally, M.Pd.',
    pemberiPerintahNip: '19710412 199803 1 004',
    pemberiPerintahJabatan: 'Kepala Sekolah',
    pegawaiNama: 'Maikel Wally, S.Pd., Gr.',
    pegawaiNip: '19880521 201104 1 002',
    pegawaiPangkatGolongan: 'Penata Muda Tk. I / III/b',
    pegawaiJabatan: 'Guru Ahli Pertama / Operator Dapodik',
    maksudPerjalanan: 'Konsultasi dan sinkronisasi data Dapodik serta verifikasi usulan BOS Kinerja ke Kantor Dinas Pendidikan Kabupaten Jayapura',
    alatAngkut: 'Kendaraan Roda Dua / Mobil Dinas',
    tempatBerangkat: 'Sentani, Kab. Jayapura',
    tempatTujuan: 'Dinas Pendidikan Kab. Jayapura, Gunung Merah Sentani',
    tanggalBerangkat: '2026-09-18',
    tanggalKembali: '2026-09-18',
    lamaHari: 1,
    bebanAnggaran: 'DPA BOS Reguler SMP Negeri 7 Sentani',
    mataAnggaran: '5.1.02.04.01.0001',
    uangHarian: 180000,
    biayaTransport: 150000,
    biayaPenginapan: 0,
    biayaLainnya: 50000,
    keteranganBiayaLainnya: 'Fotokopi berkas & materai pelaporan',
    bendaharaNama: 'Ruth Ohee, S.E.',
    bendaharaNip: '19820715 200801 2 011',
    pejabatTujuanNama: 'Eqberth C. Kopeuw, S.Pd., M.Pd.',
    pejabatTujuanNip: '19740510 199903 1 007',
    pejabatTujuanJabatan: 'Kepala Dinas Pendidikan Kab. Jayapura'
  };
  
  saveSppd(sample);
  return sample;
}

/**
 * 9. Menu Khusus di Google Sheets
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🚀 SPPD SMPN 7')
    .addItem('Sinkronisasi Tabel Database', 'getOrCreateSheet')
    .addItem('Buat Data Sampel', 'createInitialSample')
    .addToUi();
}
