# Bukti pengujian P12

- [Swagger UI](01-swagger-p12.jpeg) menampilkan endpoint KRS dan koleksi.
- [POST mata kuliah](02-matkul-post-201.jpeg) membalas 201 untuk kode `IF25-22951`.
- [Item sebelum restart](03-item-sebelum-restart.jpeg) menampilkan tontonan uji ID 13 yang dibuat lewat formulir UTS.
- [Item sesudah restart](04-item-setelah-restart.jpeg) menampilkan tontonan yang sama ketika halaman dimuat ulang setelah proses API diganti.
- [Mata kuliah sesudah restart](05-matkul-setelah-restart.jpeg) menampilkan HTTP 200 di Swagger dengan kode `IF25-22951` dan ID 11 yang sama.
- [Keluaran query.sql](06-keluaran-query-sql.jpeg) menampilkan KRS semester 3 dan total di atas 6 SKS. Richard dan Rani masing-masing memiliki 9 SKS.
- [Keluaran SQLAlchemy dan Alembic](07-keluaran-transaksi-alembic.jpeg) menunjukkan bahwa data yang di-commit masih ada di sesi baru, data tanpa commit tidak tersimpan, dan migrasi aktif adalah `0003 (head)`.

Pengujian menggunakan FastAPI pada port 8012 dan Vite pada port 5173. Proses FastAPI dihentikan lalu dimulai lagi, sementara PostgreSQL tetap berjalan.

## CRUD item lewat Swagger

Satu item uji dibuat, dibaca, diubah, lalu dihapus melalui tombol **Execute**.

- [POST 201](08-swagger-item-tambah-201.jpeg) menyimpan item dengan rating 7.
- [GET 200](09-swagger-item-detail-200.jpeg) membaca detail item.
- [PUT 200](10-swagger-item-ubah-200.jpeg) mengubah rating menjadi 8.
- [DELETE 204](11-swagger-item-hapus-204.jpeg) menghapus item tanpa isi respons.
- [GET 404](12-swagger-item-404.jpeg) memastikan item sudah terhapus.
