# Praktikum Pengembangan Aplikasi Web

| Identitas | Keterangan |
| --- | --- |
| Nama | Richard Halim |
| NIM | 124140084 |
| Kelas | RA |

| Pertemuan | Materi | Bukti |
| --- | --- | --- |
| 11 | [FastAPI dan KRS](pert%2011/README.md) | [Tangkapan layar dan catatan Console](pert%2011/docs/README.md) |
| 12 | [PostgreSQL, SQLAlchemy, Alembic, dan website UTS](pert%2012/README.md) | [Tangkapan layar](pert%2012/docs/README.md) · [PDF Tugas 3](pert%2012/124140084_TUGAS3_PEMWEB.pdf) |
| 13 | [AI dan saran kategori Catatan Tontonan](pert%2013/README.md) | [Tangkapan layar](pert%2013/docs/README.md) · [PDF Tugas 4](pert%2013/124140084_TUGAS4_PEMWEB.pdf) |

## Cara menjalankan

Perintah di bawah memakai PowerShell. Mulai dari folder utama repo untuk setiap terminal baru. Siapkan Python dan Node.js, lalu siapkan PostgreSQL untuk P12 dan website UTS P13.

### P11 — FastAPI dan KRS

Jalankan API di terminal pertama.

```powershell
cd "pert 11/starter"
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --port 8000
```

Jalankan halaman KRS di terminal kedua.

```powershell
cd "pert 11/krs"
npm.cmd install
npm.cmd run dev -- --port 3000
```

Buka Swagger di `http://localhost:8000/docs` dan KRS di `http://localhost:3000`. Data P11 disimpan sementara di list Python.

### P12 — PostgreSQL dan website UTS

Jalankan PostgreSQL. Dari `pert 12/starter`, buat `krs_124140084`, jalankan `schema.sql`, `seed.sql`, dan `query.sql`, lalu isi `DATABASE_URL` di `.env`. Ikuti perintah [persiapan database P12](pert%2012/README.md#menyiapkan-basis-data) untuk memasang dependensi, menjalankan migrasi, dan mengisi data koleksi.

Setelah persiapan, jalankan API P12 di port 8012 agar P11 bisa tetap berjalan di port 8000.

```powershell
cd "pert 12/starter"
.\.venv\Scripts\python.exe -m uvicorn app.main:app --port 8012
```

Jalankan website Catatan Tontonan di terminal lain.

```powershell
cd "pert 12/uts"
npm.cmd ci
$env:VITE_API_URL = "http://localhost:8012"
npm.cmd run dev -- --port 5173 --strictPort
```

Buka Swagger di `http://localhost:8012/docs` dan website UTS di `http://localhost:5173`. Untuk memakai halaman KRS P11 dengan API P12, hentikan API P11 dan jalankan API P12 pada port 8000.

### P13 — Ringkasan dan saran kategori AI

Siapkan database P12 terlebih dahulu. Di `pert 13/starter`, isi `.env` dari `.env.example`, termasuk `DATABASE_URL` yang sama dengan P12. Untuk 9Router sungguhan, nyalakan 9Router dan isi `LLM_BASE_URL`, `LLM_MODEL`, dan `LLM_API_KEY`, lalu pilih `LLM_MODE=sungguhan`. Untuk latihan tanpa akses model, pakai `LLM_MODE=tiruan`. Simpan kredensial di `.env` lokal.

```powershell
cd "pert 13/starter"
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --port 8013
```

Swagger tersedia di `http://localhost:8013/docs`. Jika hanya ingin mencoba ringkasan tanpa database, jalankan `main:app` sebagai target Uvicorn.

Jalankan salah satu atau kedua antarmuka berikut di terminal terpisah.

| Antarmuka | Folder | Perintah setelah `npm.cmd ci` | Alamat |
| --- | --- | --- | --- |
| Ringkas pengumuman | `pert 13/starter/web` | `npm.cmd run dev -- --port 3013` | `http://localhost:3013/ringkas` |
| Saran kategori di website UTS | `pert 13/uts` | `npm.cmd run dev -- --port 5174 --strictPort` | `http://localhost:5174/tambah` |
