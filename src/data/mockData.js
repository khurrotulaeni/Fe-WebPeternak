export const dashboardStats = [
  { label: 'Pengguna Aktif', value: '1.240', sub: '+48 baru minggu ini' },
  { label: 'Mitra Peternak', value: '86', sub: '5 menunggu verifikasi' },
  { label: 'Pesanan Hari Ini', value: '34', sub: '12 belum diproses' },
  { label: 'Dana Escrow Tertahan', value: 'Rp 412 jt', sub: '8 siap dicairkan' },
];

export const trenTransaksi = [
  { label: 'Sen', value: 45 },
  { label: 'Sel', value: 68 },
  { label: 'Rab', value: 40 },
  { label: 'Kam', value: 85 },
  { label: 'Jum', value: 62 },
  { label: 'Sab', value: 95 },
  { label: 'Min', value: 78, active: true },
];

export const perluTindakan = [
  { count: 5, text: 'Verifikasi peternak baru', action: 'Tinjau', route: 'peternak' },
  { count: 14, text: 'Listing hewan menunggu moderasi', action: 'Tinjau', route: 'hewan' },
  { count: 8, text: 'Pencairan dana ke peternak', action: 'Proses', route: 'pembayaran' },
  { count: 3, text: 'Laporan pengaduan terbuka', action: 'Buka', route: 'pengaduan' },
  { count: 4, text: 'Hasil scan berstatus Perhatian', action: 'Lihat', route: 'scan' },
];

export const pesananList = [
  { id: '#QRB-0001', pembeli: 'Ahmad Fauzi', hewan: 'Sapi Limousin A1', peternak: 'Kandang Berkah Farm', total: 'Rp 24.500.000', bayar: 'Lunas', status: 'Baru' },
  { id: '#QRB-0002', pembeli: 'Siti Aminah', hewan: 'Domba Garut Super', peternak: 'Peternakan Al-Ikhlas', total: 'Rp 4.200.000', bayar: 'Lunas', status: 'Diproses' },
  { id: '#QRB-0003', pembeli: 'Budi Santoso', hewan: 'Sapi PO Jawa', peternak: 'Maju Jaya Ternak', total: 'Rp 21.000.000', bayar: 'Lunas', status: 'Dikirim' },
  { id: '#QRB-0004', pembeli: 'Rina Marlina', hewan: 'Kambing Etawa', peternak: 'Kandang Berkah Farm', total: 'Rp 3.800.000', bayar: 'Menunggu', status: 'Baru' },
  { id: '#QRB-0005', pembeli: 'Dedi Kurniawan', hewan: 'Sapi Brahman', peternak: 'Sumber Rejeki Farm', total: 'Rp 26.000.000', bayar: 'Lunas', status: 'Selesai' },
  { id: '#QRB-0006', pembeli: 'Hendra Wijaya', hewan: 'Domba Texel', peternak: 'Peternakan Al-Ikhlas', total: 'Rp 4.500.000', bayar: 'Gagal', status: 'Dibatalkan' },
];

export const pengirimanList = [
  { id: '#QRB-0001', hewan: 'Sapi Limousin A1', rute: 'Boyolali → Semarang', armada: 'H 8821 AB • Pak Joko', estimasi: '14:30 WIB', status: 'Lancar' },
  { id: '#QRB-0002', hewan: 'Domba Garut Super', rute: 'Garut → Bandung', armada: 'D 9012 XY • Mang Ujang', estimasi: '15:00 WIB', status: 'Lancar' },
  { id: '#QRB-0003', hewan: 'Sapi PO Jawa', rute: 'Brebes → Tegal', armada: 'G 1123 CD • Pak Slamet', estimasi: '16:15 WIB', status: 'Terlambat' },
  { id: '#QRB-0005', hewan: 'Sapi Brahman', rute: 'Magelang → Yogyakarta', armada: 'AA 4451 EF • Mas Bayu', estimasi: 'Tiba', status: 'Tiba' },
];

export const escrowList = [
  { id: '#TRX-0001', pesanan: '#QRB-0001', peternak: 'Kandang Berkah Farm', jumlah: 'Rp 24.500.000', metode: 'BSI VA', status: 'Tertahan' },
  { id: '#TRX-0002', pesanan: '#QRB-0002', peternak: 'Peternakan Al-Ikhlas', jumlah: 'Rp 4.200.000', metode: 'Mandiri VA', status: 'Siap Cair' },
  { id: '#TRX-0004', pesanan: '#QRB-0005', peternak: 'Sumber Rejeki Farm', jumlah: 'Rp 26.000.000', metode: 'BRI VA', status: 'Dicairkan' },
  { id: '#TRX-0005', pesanan: '#QRB-0007', peternak: 'Maju Jaya Ternak', jumlah: 'Rp 19.800.000', metode: 'BNI VA', status: 'Siap Cair' },
];

export const scanList = [
  { waktu: '10 Des, 13:20', hewan: 'Sapi Limousin A1', peternak: 'Kandang Berkah Farm', skor: 96, kesimpulan: 'Sehat' },
  { waktu: '10 Des, 12:45', hewan: 'Domba Garut Super', peternak: 'Peternakan Al-Ikhlas', skor: 92, kesimpulan: 'Sehat' },
  { waktu: '10 Des, 11:10', hewan: 'Kambing Jawa Randu', peternak: 'Tani Makmur', skor: 68, kesimpulan: 'Perhatian' },
  { waktu: '10 Des, 09:50', hewan: 'Sapi Simmental', peternak: 'Sumber Rejeki Farm', skor: 94, kesimpulan: 'Sehat' },
];

export const penggunaList = [
  { nama: 'Ahmad Fauzi', kontak: 'ahmad@email.com', peran: 'Pembeli', bergabung: '12 Okt 2026', pesanan: 3, status: 'Aktif' },
  { nama: 'H. Sulaiman', kontak: '0812-3456-7890', peran: 'Peternak', bergabung: '05 Sep 2026', pesanan: 42, status: 'Aktif' },
  { nama: 'Akun Spam 01', kontak: 'spam@test.com', peran: 'Pembeli', bergabung: '01 Des 2026', pesanan: 0, status: 'Diblokir' },
  { nama: 'Kandang Berkah', kontak: 'berkah@farm.id', peran: 'Peternak', bergabung: '08 Des 2026', pesanan: 0, status: 'Menunggu' },
];

export const mitraList = [
  { id: 1, kandang: 'Berkah Farm', pemilik: 'H. Ahmad Yani', lokasi: 'Tegal, Jawa Tengah', diajukan: '08 Des 2026', status: 'Menunggu' },
  { id: 2, kandang: 'Al-Barokah Ternak', pemilik: 'Ust. Ridwan', lokasi: 'Brebes, Jawa Tengah', diajukan: '07 Des 2026', status: 'Menunggu' },
  { id: 3, kandang: 'Sumber Rejeki', pemilik: 'Bambang S.', lokasi: 'Boyolali, Jawa Tengah', diajukan: '01 Des 2026', status: 'Terverifikasi' },
  { id: 4, kandang: 'Maju Bersama', pemilik: 'Darto', lokasi: 'Pemalang, Jawa Tengah', diajukan: '29 Nov 2026', status: 'Revisi' },
];

export const hewanList = [
  { nama: 'Sapi Limousin Super', peternak: 'Berkah Farm', jenis: 'Sapi', bobot: '480 kg', harga: 'Rp 24.500.000', skkh: 'Ada', status: 'Menunggu' },
  { nama: 'Domba Garut Tanduk', peternak: 'Al-Ikhlas', jenis: 'Domba', bobot: '45 kg', harga: 'Rp 4.200.000', skkh: 'Ada', status: 'Disetujui' },
  { nama: 'Kambing Kacang', peternak: 'Tani Makmur', jenis: 'Kambing', bobot: '32 kg', harga: 'Rp 2.800.000', skkh: 'Belum', status: 'Menunggu' },
  { nama: 'Kerbau Lokal', peternak: 'Sumber Rejeki', jenis: 'Kerbau', bobot: '420 kg', harga: 'Rp 22.000.000', skkh: 'Ada', status: 'Ditolak' },
];

export const kontenList = [
  { id: 1, judul: 'Hadits: 4 Cacat Fisik yang Menggugurkan Sahnya Kurban', kategori: 'Syarat Hewan', rujukan: 'HR. Abu Dawud & Tirmidzi', status: 'Terbit' },
  { id: 2, judul: 'Tata Cara Penyembelihan Qurban Sesuai Sunnah', kategori: 'Penyembelihan', rujukan: 'Shahih Muslim', status: 'Draft' },
  { id: 3, judul: 'Akad Jual Beli & Ketentuan Transaksi Online', kategori: 'Transaksi', rujukan: 'Fatwa DSN-MUI', status: 'Terbit' },
  { id: 4, judul: 'Pembagian Daging Qurban untuk Shohibul Qurban', kategori: 'Ketentuan', rujukan: 'Kitab Al-Majmu', status: 'Draft' },
];

export const pengaduanList = [
  {
    id: 1,
    pelapor: 'Ahmad Fauzi',
    jenis: 'Dugaan penipuan',
    dilaporkan: 'Kandang Xyz',
    status: 'Terbuka',
    pesanPembeli: 'Penjual meminta transfer DP langsung di luar rekening bersama aplikasi.',
    balasanPenjual: 'Biar cepat diproses pak, kalau lewat aplikasi lama cairnya.',
  },
  {
    id: 2,
    pelapor: 'Siti Aminah',
    jenis: 'Hewan tidak sesuai',
    dilaporkan: 'Peternakan ABC',
    status: 'Ditinjau',
    pesanPembeli: 'Bobot sapi yang datang terlihat jauh lebih kecil dari foto katalog.',
    balasanPenjual: 'Itu foto bulan lalu bu, tapi timbangannya masih masuk kategori.',
  },
];