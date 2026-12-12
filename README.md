# Indonesian Tourism

Panduan wisata Sumatera Barat, DI Yogyakarta, Bali, dan Sulawesi Selatan untuk tugas Pemrograman Web. Website berisi delapan destinasi, delapan tradisi, delapan hotel, serta simulasi pemesanan kamar. Setiap entri memiliki foto asli, uraian, dan tautan sumber. Kredit fotografer dan lisensi tersedia lewat tautan **Sumber & kredit foto** di bagian bawah halaman.

## Menjalankan proyek

Ekstrak ZIP terlebih dahulu. Di dalam folder yang memuat `index.html`, jalankan `python -m http.server 8000` dan buka `http://localhost:8000`. Di Windows, perintah `py -m http.server 8000` juga dapat digunakan jika Python Launcher sudah tersedia. Proyek menggunakan HTML, CSS, dan JavaScript murni dan dapat dijalankan tanpa instalasi paket. Untuk melihat tampilan secara cepat, berkas `index.html` juga dapat dibuka langsung. Gunakan alamat localhost yang sama selama demo agar riwayat tersimpan konsisten.

## Contoh demo untuk presentasi

1. Buka **Destinasi → Jam Gadang → Lihat Hotel di Daerah Ini**. Filter akan menampilkan dua hotel di Sumatera Barat.
2. Pilih **Monopoli Hotel Bukittinggi → Pesan Kamar → Superior King**. Gunakan nama contoh dan pilih tanggal masuk mendatang serta tanggal keluar tiga hari kemudian.
3. Masukkan dua kamar dan empat tamu. Ringkasan harus menunjukkan **3 malam × 2 kamar × Rp500.000 = Rp3.000.000**.
4. Klik **Konfirmasi Pemesanan**, baca kode booking, lalu pilih **Cetak Bukti**. Dialog cetak browser dapat digunakan untuk menyimpan PDF.
5. Buka **Pesanan Saya** dan muat ulang halaman untuk menunjukkan bahwa riwayat masih tersedia. Pesanan hanya tersimpan pada perangkat, browser, dan alamat website tempat pemesanan dibuat.
6. Untuk menunjukkan validasi, coba ulangi dengan tanggal masuk dan keluar yang sama, nol kamar, atau jumlah tamu melebihi kapasitas. Formulir menampilkan kesalahan di dekat kolom yang harus diperbaiki.

Harga dan batas kapasitas kamar digunakan untuk simulasi akademik. Formulir tidak mengirim data pemesan ke hotel atau memproses pembayaran.

## Struktur dan fungsi

| Berkas | Peran |
| --- | --- |
| `index.html` | Struktur utama, menu, area konten, dan footer. |
| `assets/style.css` | Tata letak desktop dan HP, status fokus, serta gaya cetak. |
| `app.js` | `route()` memilih halaman berdasarkan hash URL. `listing()` memfilter data per daerah, `detail()` menampilkan informasi lengkap, dan `credits()` menyusun daftar sumber. |
| `booking.js` | `validateBooking()` memeriksa tanggal, jumlah kamar, dan kapasitas. `calculateStay()` menghitung malam dan total. `mountBooking()` memperbarui ringkasan, membuat kode booking, dan menyimpan pesanan. `readOrders()` memuat riwayat. `receiptPage()` merender bukti pemesanan. |
| `content.js` | Data destinasi dan kebudayaan, informasi kunjungan, dan sumber. |
| `hotels.js` | Data hotel, alamat, fasilitas, jam menginap, tipe kamar, tarif simulasi, dan sumber foto. |
| `photos.js` | Deskripsi, fotografer, halaman sumber, dan lisensi foto destinasi serta kebudayaan. |
| `assets/images/` | 24 foto lokal dalam format WebP. |

## Hosting

Versi daring proyek ini menggunakan ChatGPT Sites. Untuk menggunakan GitHub Pages melalui akun sendiri, unggah seluruh **isi folder proyek** ke akar repositori, sehingga `index.html` berada sejajar dengan `app.js` dan folder `assets`. Pada **Settings → Pages**, pilih **Deploy from a branch**, pilih branch **main** dan folder **/(root)**, lalu simpan. Buka alamat yang diberikan GitHub setelah publikasi selesai. Seluruh jalur berkas relatif dan navigasi menggunakan hash sehingga halaman detail dapat dibuka langsung.

## Sumber

Buka menu **Sumber & kredit foto** di footer. Setiap entri budaya dan destinasi menautkan sumber pembahasan. Setiap hotel menautkan situs resminya. Foto menyertakan nama fotografer, sumber asli, dan lisensi masing-masing. Beberapa gambar arsip memperlihatkan kondisi pada masa pengambilan foto.
