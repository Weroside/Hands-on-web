from itertools import count

from fastapi import FastAPI, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="API KRS")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Content-Type"],
)

A = 4
DATA = [
    {"id": 1, "kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"id": 2, "kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"id": 3, "kode": "IF25-21012", "nama": "Basis Data", "sks": 3},
    {"id": 4, "kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
]
ID_BARU = count(len(DATA) + 1)


class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF[0-9]{2}-[0-9]{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)


class MatkulOut(MatkulIn):
    id: int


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


@app.get("/matkul", response_model=list[MatkulOut])
async def daftar_matkul(sks: int | None = None, batas: int = Query(default=5 + A, ge=1)):
    hasil = [matkul for matkul in DATA if sks is None or matkul["sks"] == sks]
    return hasil[:batas]


@app.get("/matkul/{kode}", response_model=MatkulOut)
async def detail_matkul(kode: str):
    return DATA[cari_indeks(kode)]


@app.post("/matkul", response_model=MatkulOut, status_code=201)
async def tambah_matkul(matkul: MatkulIn):
    if any(item["kode"] == matkul.kode for item in DATA):
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")
    data_baru = {"id": next(ID_BARU), **matkul.model_dump()}
    DATA.append(data_baru)
    return data_baru


@app.put("/matkul/{kode}", response_model=MatkulOut)
async def ubah_matkul(kode: str, matkul: MatkulIn):
    indeks = cari_indeks(kode)
    if matkul.kode != kode and any(item["kode"] == matkul.kode for item in DATA):
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")
    data_baru = {"id": DATA[indeks]["id"], **matkul.model_dump()}
    DATA[indeks] = data_baru
    return data_baru


@app.delete("/matkul/{kode}", status_code=204)
async def hapus_matkul(kode: str):
    DATA.pop(cari_indeks(kode))
    return Response(status_code=204)
