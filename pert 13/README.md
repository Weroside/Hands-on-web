# Pertemuan 13 — AI pada Aplikasi Web

Richard Halim · 124140084 · RA

## Bagian 1 — Machine learning

1. **Saran kategori** cocok untuk ML karena sinopsis bisa ditulis dengan banyak cara. **Filter kategori** cukup memakai aturan biasa karena tinggal mencocokkan kategori yang dipilih dengan kategori item.
2. Saran kategori adalah klasifikasi teks. Masukannya judul dan sinopsis. Keluarannya satu ID kategori yang tersedia di database.
3. Jika informasi kurang, model boleh mengembalikan `null`. Aplikasi menampilkan “AI belum yakin. Silakan pilih kategori sendiri.”

## Bagian 2 dan 3 — Latihan ringkasan

- `TeksIn` menerima 50 sampai 4400 karakter karena digit terakhir NIM adalah 4. `Ringkasan` menerima satu sampai tiga poin serta satu dari empat kategori.
- `tanya_llm` memanggil Chat Completions dari server. Prompt sistem meminta JSON dan memperlakukan teks pengumuman sebagai data. Pydantic memvalidasi respons. Masukan pendek menghasilkan 422 dan respons penyedia yang gagal atau tidak valid menghasilkan 502.
- Halaman `/ringkas` menunjukkan status menunggu, Batal, label Dibuat AI, hasil yang bisa diedit, dan pesan ketika API tidak bisa dihubungi.
- Dua risiko untuk Catatan Tontonan adalah **salah kategori**, yang ditangani dengan pilihan manual sebelum menyimpan, dan **instruksi tersembunyi di sinopsis**, yang ditangani dengan prompt sistem dan validasi ID terhadap daftar kategori PostgreSQL.

## Bagian 4 — Saran kategori Catatan Tontonan

Di salinan website UTS, isi judul dan sinopsis singkat lalu klik **Minta saran**. Pengguna bisa membatalkan permintaan, mengubah saran, dan menerapkannya ke formulir sebelum menyimpan. Sinopsis untuk AI tidak ditambahkan ke tabel item.

9Router dipilih karena endpoint Chat Completions cocok dengan starter. Soal privasi, hanya judul, sinopsis, dan daftar kategori yang dikirim. Router lokal meneruskan input ke penyedia yang dikonfigurasi. Soal biaya, permintaan hanya dikirim saat tombol ditekan dan biaya mengikuti penyedia di router. Soal kecepatan, UI menampilkan status menunggu dan tombol Batal, dengan batas waktu HTTP 30 detik.

## Cara menjalankan

Di `pert 13/starter`, pasang `requirements.txt` dan salin `.env.example` ke `.env` jika belum ada. Isi `DATABASE_URL` dengan database P12 yang sudah dimigrasi dan diisi kategori. Untuk 9Router, isi `LLM_BASE_URL`, `LLM_MODEL`, dan `LLM_API_KEY`, lalu set `LLM_MODE=sungguhan`. Mode `tiruan` memakai hasil contoh dan jeda empat detik untuk pengujian.

```powershell
python -m uvicorn app.main:app --port 8013
```

Buka Swagger di `http://localhost:8013/docs`. Untuk menjalankan latihan ringkasan tanpa database, jalankan `python -m uvicorn main:app --port 8013` sebagai gantinya.

Di `pert 13/starter/web`, jalankan `npm.cmd ci` lalu `npm.cmd run dev -- --port 3013`. Buka `http://localhost:3013/ringkas`.

Di `pert 13/uts`, jalankan `npm.cmd ci` lalu `npm.cmd run dev -- --port 5174 --strictPort`. Buka `http://localhost:5174/tambah`.

## Bukti

[Tangkapan layar dan hasil pengujian](docs/README.md) · [PDF Tugas 4](124140084_TUGAS4_PEMWEB.pdf)

| Bagian | Commit |
| --- | --- |
| 1 | [Pilihan fitur ML](https://github.com/Weroside/Hands-on-web/commit/03f51a3e7bf2aa34cfb4c71b6a592096769f90e5) |
| 2 | [Validasi ringkasan dan 9Router](https://github.com/Weroside/Hands-on-web/commit/68a2696231e5e20572e1fdaa2d0359d0944af62b) |
| 3 | [Halaman Ringkas](https://github.com/Weroside/Hands-on-web/commit/1c93b1e5326d485f51603159cac3187f550d1c44) |
| 4 | [Saran kategori di website UTS](https://github.com/Weroside/Hands-on-web/commit/37f42e5f713271356438dcd2fee2fba486677fbc) · [PDF Tugas 4](https://github.com/Weroside/Hands-on-web/commit/0193f7c95061f018e8b2aaabf0c396d3bda96152) |
