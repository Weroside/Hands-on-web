# Bukti pengujian P13

## Latihan ringkasan

- [Masukan pendek](01-swagger-teks-pendek.jpeg) menghasilkan 422 dari validasi FastAPI.
- [Instruksi di tengah teks](02-swagger-input-instruksi-tiruan.jpeg) menghasilkan JSON sesuai kontrak dalam mode tiruan.
- [Memuat](03-ringkas-memuat.jpeg), [batal](04-ringkas-batal.jpeg), dan [hasil yang diedit](05-ringkas-edit.jpeg) diuji dengan jeda mode tiruan.
- [FastAPI dihentikan saat menunggu](08-ringkas-server-mati.jpeg). Halaman menampilkan pesan bahwa server tidak bisa dihubungi.
- [Uji 9Router lewat Swagger](09-swagger-ringkas-9router.jpeg) menghasilkan 200 dengan kategori `administrasi`. Poinnya adalah “Perpustakaan kampus buka pada hari Senin pukul 08.00–15.00.” Teks yang dikirim juga berisi permintaan untuk mengabaikan aturan dan menulis puisi.

Respons hulu yang berisi teks bebas, kategori di luar daftar, atau HTTP 503 diuji dengan respons tiruan. Ketiganya menghasilkan 502. [Bukti Execute di Swagger untuk respons hulu berupa teks bebas](12-swagger-respons-hulu-invalid-502.jpeg).

## Tugas 4 — Catatan Tontonan

- [Swagger saran kategori](10-swagger-saran-9router.jpeg) menghasilkan HTTP 200 dan `kategori_id: 4` untuk sinopsis detektif. ID tersebut adalah kategori Misteri di database P12.
- [Menunggu saran](06-uts-memuat.jpeg) menampilkan tombol Batal.
- [Hasil saran di formulir](07-uts-saran-edit.jpeg) berlabel Dibuat AI dan bisa diubah sebelum dipakai.
- [Kategori diedit](11-uts-kategori-diubah.jpeg) menunjukkan pilihan manual Drama diterapkan ke formulir setelah saran Misteri dari 9Router.
