# Pertemuan 12 — PostgreSQL

Richard Halim · 124140084 · RA

## Menyiapkan basis data

Buka PowerShell di `pert 12/starter`. Ganti `pengguna` dengan akun PostgreSQL lokal yang memiliki izin membuat basis data. Sesuaikan port bila diperlukan.

```powershell
createdb -h localhost -U pengguna krs_124140084
psql -h localhost -U pengguna -d krs_124140084 -v ON_ERROR_STOP=1 -f schema.sql
psql -h localhost -U pengguna -d krs_124140084 -v ON_ERROR_STOP=1 -f seed.sql
psql -h localhost -U pengguna -d krs_124140084 -v ON_ERROR_STOP=1 -f query.sql

python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Isi `DATABASE_URL` di `.env` dengan kredensial lokal. Gunakan format `postgresql+psycopg`. Jika password berisi karakter khusus URL, gunakan percent encoding.

```powershell
.\.venv\Scripts\python.exe -m alembic stamp 0001
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe seed_koleksi.py
.\.venv\Scripts\fastapi.exe dev app/main.py
```

`stamp 0001` dipakai sekali jika tabel `matkul` sudah dibuat oleh `schema.sql`. Pada basis data uji yang kosong, `alembic upgrade head` langsung membuat tabel `matkul`, `kategori`, dan `item`. Tabel `mahasiswa` dan `krs` berasal dari `schema.sql`.

API tersedia di `http://localhost:8000/docs`. Halaman KRS P11 bisa memakai API ini dengan alamat yang sama. Untuk website UTS, buka terminal kedua di `pert 12/uts`.

```powershell
npm.cmd ci
npm.cmd run dev
```

Buka `http://localhost:5173`. Jika port API diganti, set `VITE_API_URL` ke alamat API sebelum menjalankan Vite.

## Ringkasan jawaban

1. **PostgreSQL.** `krs_124140084` memakai tabel dari starter. [query.sql](starter/query.sql) menambah Richard Halim dan tiga pilihan semester 3, menampilkan KRS dari tiga tabel, serta menyaring total SKS di atas 6. Hasil rekap menampilkan Richard dan Rani dengan 9 SKS. Jumlah pilihan dan ambang mengikuti soal video yang diberikan.
2. **SQLAlchemy.** `database.py` membuka sesi per permintaan dan `Matkul` memetakan tabel `matkul`. Jalankan `python coba.py` untuk melihat mata kuliah 3 SKS urut nama. Jalankan `python coba.py tambah` dua kali. Kode `IF25-22901` tetap ada karena transaksi di-commit. Jalankan `python coba.py tanpa-commit` untuk mencoba kode baru `IF25-22902`. Setelah sesi ditutup, kode itu tidak ada karena transaksinya dibatalkan.
3. **Alembic dan API KRS.** Migrasi `0001` membuat tabel `matkul` dan `0002` menambahkan `deskripsi` yang boleh kosong. API P12 membaca dan menulis data ke PostgreSQL. POST berhasil memberi 201 dan kode duplikat memberi 409. PUT dan DELETE mengembalikan 404 bila kode tidak ada.
4. **Koleksi tontonan UTS.** Migrasi `0003` membuat relasi satu kategori ke banyak item. API menyediakan daftar kategori dan CRUD item. Website memakai fetch untuk memuat data dan menjalankan tambah, ubah, serta hapus. Data awal diambil dari koleksi JSON UTS melalui script seed.

## Bukti dan tautan commit

[PDF Tugas 3](124140084_TUGAS3_PEMWEB.pdf) memuat diagram tabel, tangkapan layar Swagger, dan bukti data setelah FastAPI dijalankan kembali. Tangkapan layar asli tersedia di [docs](docs/README.md).

| Bagian | Commit |
| --- | --- |
| 1 | [Skema dan query KRS](https://github.com/Weroside/Hands-on-web/commit/ba9b0a7705c17df59c8a91a9f474783011465677) |
| 2 | [Model dan transaksi SQLAlchemy](https://github.com/Weroside/Hands-on-web/commit/a4c04bdd11d5ced27fadee454c63a1d2ab0173ba) |
| 3 | [Migrasi dan API KRS](https://github.com/Weroside/Hands-on-web/commit/62858c3bbc19281bb1164ab20a3a82a7e75e8b1e) |
| 4 | [Rancangan tabel](https://github.com/Weroside/Hands-on-web/commit/da2869abdc04028d524d80aca2871e30f5e5688d), [API koleksi](https://github.com/Weroside/Hands-on-web/commit/a4d5394f3507f240dab2dbf3e232ce1714f1ac97), [seed](https://github.com/Weroside/Hands-on-web/commit/e64815efd6ceab8192d05431b1d66585221ade33), [fetch di website UTS](https://github.com/Weroside/Hands-on-web/commit/447598df158a52c8be423f7c0562085e94ec5852) |
