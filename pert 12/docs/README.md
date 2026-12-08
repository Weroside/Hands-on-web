# Bukti pengujian P12

- [Swagger UI](01-swagger-p12.jpeg) menampilkan endpoint KRS dan koleksi.
- [POST mata kuliah](02-matkul-post-201.jpeg) membalas 201 untuk kode `IF25-22951`.
- [Item sebelum restart](03-item-sebelum-restart.jpeg) menampilkan tontonan uji ID 13 yang dibuat lewat formulir UTS.
- [Item sesudah restart](04-item-setelah-restart.jpeg) menampilkan tontonan yang sama ketika halaman dimuat ulang setelah proses API diganti.
- [Mata kuliah sesudah restart](05-matkul-setelah-restart.jpeg) menampilkan HTTP 200 di Swagger dengan kode `IF25-22951` dan ID 11 yang sama.

Pengujian menggunakan FastAPI pada port 8012 dan Vite pada port 5173. Proses FastAPI dihentikan lalu dimulai lagi, sementara PostgreSQL tetap berjalan.
