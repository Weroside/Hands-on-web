# Bukti pengujian Pertemuan 11

FastAPI dijalankan di port 8000 dan halaman KRS di port 3000.

| Bukti | Hasil |
| --- | --- |
| [Swagger UI](01-swagger.jpeg) | Daftar endpoint di `/docs`. |
| [Beranda](02-beranda-200.jpeg) | Tombol **Execute** pada `GET /` menghasilkan HTTP 200 dan pesan bahwa API berjalan. |
| [Query SKS salah](03-query-sks-422.jpeg) | Swagger menampilkan HTTP 422 dan lokasi `["query","sks"]` ketika SKS diisi `tiga`. |
| [KRS sebelum CORS](07-krs-sebelum-cors.jpeg) | KRS menampilkan pesan gagal memuat saat middleware CORS dinonaktifkan sementara. |
| [KRS setelah CORS](04-krs-cors-aktif.jpeg) | Daftar mata kuliah tampil setelah CORS diaktifkan lagi. |
| [Validasi formulir](05-krs-validasi-sks-422.jpeg) | SKS 9 menampilkan pesan dari respons 422 di bawah kolom SKS. |
| [Tambah mata kuliah](06-krs-tambah-201.jpeg) | Mata kuliah Dasar Web tampil di daftar setelah formulir dikirim dengan SKS 3. |
| [Kode tidak ditemukan](08-detail-tidak-ditemukan.jpeg) | API mengembalikan pesan `Mata kuliah tidak ditemukan` untuk kode `IF25-99999`. |

Saat CORS dinonaktifkan sementara, Chrome mencatat bahwa respons tidak memiliki header `Access-Control-Allow-Origin`, lalu `fetch` gagal. Setelah CORS diaktifkan kembali, daftar muncul tanpa pesan error di Console. Lihat [catatan Console](console-cors.txt).
