from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="API KRS")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Content-Type"],
)

A = 4
DATA = [
    {"kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"kode": "IF25-21012", "nama": "Basis Data", "sks": 3},
    {"kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
]


def cari_indeks(kode: str) -> int:
    for indeks, matkul in enumerate(DATA):
        if matkul["kode"] == kode:
            return indeks
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")


@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}


@app.get("/halo/{nama}")
def halo(nama: str):
    return {"pesan": f"Halo, {nama}!"}


@app.get("/matkul")
async def daftar_matkul(sks: int | None = None, batas: int = Query(default=5 + A, ge=1)):
    hasil = [matkul for matkul in DATA if sks is None or matkul["sks"] == sks]
    return hasil[:batas]


@app.get("/matkul/{kode}")
async def detail_matkul(kode: str):
    return DATA[cari_indeks(kode)]
