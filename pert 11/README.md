# Pertemuan 11 — FastAPI dan KRS

## Cara menjalankan

Buka terminal dari folder utama untuk menjalankan API.

```powershell
cd "pert 11/starter"
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\fastapi.exe dev main.py
```

Buka terminal kedua dari folder utama untuk menjalankan salinan halaman KRS P7.

```powershell
cd "pert 11/krs"
npm.cmd install
npm.cmd run dev
```

API ada di `http://localhost:8000`, Swagger UI di `http://localhost:8000/docs`, dan KRS di `http://localhost:3000`.

[Bukti pengujian dan catatan Console](docs/README.md)

## Bagian 1 — Mengenal FastAPI dan server pertama

1. Server dijalankan dari [starter/main.py](starter/main.py). Route `GET /` mengembalikan pesan untuk mengecek apakah API aktif.
2. Buka `/` untuk melihat JSON `{"pesan":"API KRS berjalan"}`. Di `/docs`, pilih **GET /**, klik **Try it out**, lalu **Execute**. Hasilnya HTTP 200 dengan JSON yang sama.
3. Saya memasang `CORSMiddleware` untuk origin `http://localhost:3000` agar JavaScript di halaman KRS bisa membaca respons API dari port 8000.
4. Untuk membandingkan Console, jalankan kedua server, komentari sementara blok `app.add_middleware(...)`, lalu muat ulang halaman KRS. Setelah itu aktifkan lagi middleware dan muat ulang.

   | Kondisi | Hasil yang diharapkan di Console dan Network |
   | --- | --- |
   | Sebelum CORS | Browser memblokir fetch. Contoh pesan Chrome adalah `No 'Access-Control-Allow-Origin' header is present on the requested resource`, lalu `TypeError: Failed to fetch`. |
   | Sesudah CORS | Pesan CORS hilang. Di Network, `GET /matkul` mendapat 200 dengan header `Access-Control-Allow-Origin: http://localhost:3000`. Daftar tampil di halaman. |

## Bagian 2 — Path dan query parameter

1. `GET /matkul` memakai query `sks` opsional untuk menyaring SKS yang sama persis. Nilai `batas` bawaan adalah 9 karena digit terakhir NIM 124140084 adalah 4, sehingga `5 + A = 9`. Contoh `/matkul?sks=3&batas=2` menampilkan paling banyak dua mata kuliah dengan 3 SKS.
2. `GET /matkul/{kode}` mencari mata kuliah berdasarkan kode. Kalau tidak ada, API mengembalikan 404 dengan `{"detail":"Mata kuliah tidak ditemukan"}`.
3. Saat `sks=tiga`, FastAPI mengembalikan 422 karena nilai teks itu tidak bisa diubah menjadi bilangan bulat.

   ```json
   {
     "detail": [
       {
         "type": "int_parsing",
         "loc": ["query", "sks"],
         "msg": "Input should be a valid integer, unable to parse string as an integer",
         "input": "tiga"
       }
     ]
   }
   ```

4. `GET /halo/Richard` memakai nama dari URL dan mengembalikan `{"pesan":"Halo, Richard!"}`.

## Bagian 3 — Request dan response model

1. `MatkulIn` memvalidasi kode dengan pola `IF00-00000` (setiap `0` mewakili satu digit), nama minimal tiga karakter, dan SKS bilangan bulat dari 1 sampai 6. `MatkulOut` mewarisi kolom dari `MatkulIn` dan menambahkan `id` yang dibuat server.
2. `POST /matkul` menambah data ke list dan membalas 201 dengan data beserta `id` baru. Kode yang sudah terpakai mendapat 409.
3. Gunakan body dasar `{"kode":"IF25-99998","nama":"Dasar Web","sks":3}`. Mulai dari body dasar untuk setiap percobaan dan lakukan satu perubahan sesuai tabel.

   | Perubahan pada body | `loc` | `msg` |
   | --- | --- | --- |
   | Hapus kolom `nama` | `["body","nama"]` | `Field required` |
   | `"kode":"ABC"` | `["body","kode"]` | `String should match pattern '^IF[0-9]{2}-[0-9]{5}$'` |
   | `"sks":"tiga"` | `["body","sks"]` | `Input should be a valid integer, unable to parse string as an integer` |
   | `"sks":9` | `["body","sks"]` | `Input should be less than or equal to 6` |

4. `PUT /matkul/{kode}` mengganti data berdasarkan kode di URL, mempertahankan `id`, dan mengembalikan 200. Kode di URL yang tidak ada mendapat 404. Kalau kode baru sudah dipakai mata kuliah lain, responsnya 409.

## Bagian 4 — REST, CORS, dan Next.js

1. Lima endpoint CRUD memakai list Python. Perubahan kembali ke isi awal saat server dijalankan ulang.
2. Di `/docs`, pilih endpoint, klik **Try it out**, isi parameter atau body, lalu klik **Execute**. Pakai urutan berikut agar kode uji tersedia saat diubah dan dihapus.

   | Permintaan | Data uji | Status |
   | --- | --- | --- |
   | GET `/matkul` | `sks=3`, `batas=2` | 200, dua mata kuliah dengan 3 SKS |
   | GET `/matkul/{kode}` | `IF25-22014` | 200 |
   | GET `/matkul/{kode}` | `IF25-99999` | 404 |
   | GET `/matkul` | `sks=tiga` | 422 |
   | POST `/matkul` | Body dasar dari Bagian 3 | 201 |
   | POST `/matkul` | Ulangi body yang sama | 409 |
   | POST `/matkul` | Body dasar dengan `sks=9` | 422 |
   | PUT `/matkul/{kode}` | `IF25-99998`, body dasar dengan `sks=4` | 200 |
   | PUT `/matkul/{kode}` | `IF25-99999`, body dasar | 404 |
   | DELETE `/matkul/{kode}` | `IF25-99998` | 204, respons kosong |
   | DELETE `/matkul/{kode}` | Ulangi kode yang sama | 404 |

3. [Halaman KRS](krs/app/page.js) mengambil daftar dengan GET ke `http://localhost:8000/matkul` dan mengirim data formulir dengan POST ke URL yang sama.
4. Saat POST mendapat 422, formulir membaca nama kolom dari `detail[0].loc` dan menaruh `detail[0].msg` di bawah kolom tersebut. Isi kode dan nama yang valid, lalu masukkan SKS 9 untuk melihat pesan di kolom SKS. Saat mendapat 201, mata kuliah baru muncul di daftar dan formulir menampilkan pesan berhasil.

## Ringkasan perubahan untuk soal kode

Saya melengkapi starter FastAPI P11 dengan routing, validasi, CRUD, dan CORS. Saya juga menyambungkan salinan halaman KRS P7 ke API dan menampilkan pesan validasi pada kolom yang sesuai.

| Bagian | Commit |
| --- | --- |
| 1 | [Server FastAPI dan CORS](https://github.com/Weroside/Hands-on-web/commit/f4c793e28a04714e91a67eeea1fb30ee1714531c) |
| 2 | [Routing daftar, detail, dan sapaan](https://github.com/Weroside/Hands-on-web/commit/0ca409542d9f67a13c671b9d5d31b193316994bc) |
| 3 | [Model, POST, dan PUT](https://github.com/Weroside/Hands-on-web/commit/de25d28d369a84aa93c6295600f1fc88fd08e9ca) |
| 4 | [CRUD dan formulir KRS](https://github.com/Weroside/Hands-on-web/commit/147e438d1d85610428b9d9da419cebad830bc9cd) |
