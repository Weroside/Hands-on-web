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

## CRUD lewat Execute di Swagger

| Permintaan | Bukti |
| --- | --- |
| GET daftar dengan `sks=3&batas=2` | [200, daftar terfilter](09-swagger-daftar-filter.jpeg) |
| GET detail | [200, kode ditemukan](10-swagger-detail-200.jpeg) · [404, kode tidak ada](08-detail-tidak-ditemukan.jpeg) |
| POST | [201, data ditambah](15-swagger-tambah-201.jpeg) · [409, kode duplikat](16-swagger-duplikat-409.jpeg) |
| PUT | [200, SKS diubah](17-swagger-ubah-200.jpeg) · [404, kode tidak ada](18-swagger-ubah-404.jpeg) |
| DELETE | [204, respons kosong](19-swagger-hapus-204.jpeg) · [404, kode sudah terhapus](20-swagger-hapus-404.jpeg) |

Empat body salah diuji terpisah. Masing-masing menghasilkan 422 dengan `loc` dan `msg` pada respons.

- [Kolom nama hilang](11-swagger-nama-hilang.jpeg)
- [Format kode salah](12-swagger-kode-salah.jpeg)
- [SKS diisi teks](13-swagger-sks-teks.jpeg)
- [SKS diisi 9](14-swagger-sks-9.jpeg)
