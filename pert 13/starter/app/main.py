from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .database import get_db
from .koleksi import router as koleksi_router
from .models import Matkul
from main import router as ringkas_router
from .saran import router as saran_router

app = FastAPI(title="API KRS dengan PostgreSQL")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3013", "http://localhost:5173", "http://localhost:5174"],
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Content-Type"],
)
app.include_router(koleksi_router)
app.include_router(ringkas_router)
app.include_router(saran_router)

DB = Annotated[Session, Depends(get_db)]


class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF[0-9]{2}-[0-9]{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)
    deskripsi: str | None = None


class MatkulOut(MatkulIn):
    model_config = ConfigDict(from_attributes=True)
    id: int


def cari_matkul(kode: str, db: Session):
    matkul = db.scalar(select(Matkul).where(Matkul.kode == kode))
    if matkul is None:
        raise HTTPException(404, "Mata kuliah tidak ditemukan")
    return matkul


def simpan_matkul(matkul: Matkul, db: Session):
    try:
        db.commit()
    except IntegrityError as error:
        db.rollback()
        if error.orig.sqlstate == "23505":
            raise HTTPException(409, "Kode mata kuliah sudah ada") from error
        raise
    db.refresh(matkul)
    return matkul


@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}


@app.get("/halo/{nama}")
def halo(nama: str):
    return {"pesan": f"Halo, {nama}!"}


@app.get("/matkul", response_model=list[MatkulOut])
def daftar_matkul(db: DB, sks: int | None = None, batas: int = Query(default=9, ge=1)):
    query = select(Matkul).order_by(Matkul.id).limit(batas)
    if sks is not None:
        query = query.where(Matkul.sks == sks)
    return db.scalars(query).all()


@app.get("/matkul/{kode}", response_model=MatkulOut)
def detail_matkul(kode: str, db: DB):
    return cari_matkul(kode, db)


@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah_matkul(data: MatkulIn, db: DB):
    matkul = Matkul(**data.model_dump())
    db.add(matkul)
    return simpan_matkul(matkul, db)


@app.put("/matkul/{kode}", response_model=MatkulOut)
def ubah_matkul(kode: str, data: MatkulIn, db: DB):
    matkul = cari_matkul(kode, db)
    for kolom, nilai in data.model_dump().items():
        setattr(matkul, kolom, nilai)
    return simpan_matkul(matkul, db)


@app.delete("/matkul/{kode}", status_code=204)
def hapus_matkul(kode: str, db: DB):
    db.delete(cari_matkul(kode, db))
    try:
        db.commit()
    except IntegrityError as error:
        db.rollback()
        if error.orig.sqlstate == "23503":
            raise HTTPException(409, "Mata kuliah masih dipakai di KRS") from error
        raise
    return Response(status_code=204)
