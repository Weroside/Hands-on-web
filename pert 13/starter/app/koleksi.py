from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from .database import get_db
from .koleksi_models import Item, Kategori

router = APIRouter(tags=["Koleksi tontonan"])
DB = Annotated[Session, Depends(get_db)]
TeksIsi = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1)]


class KategoriOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    nama: str


class ItemIn(BaseModel):
    kategori_id: int = Field(gt=0)
    judul: TeksIsi
    sutradara: TeksIsi
    tahunRilis: int = Field(ge=1888, le=2100)
    rating: float = Field(ge=0, le=10)


class ItemOut(ItemIn):
    id: int
    kategori: str


def hasil(item: Item):
    return ItemOut(
        id=item.id, kategori_id=item.kategori_id, kategori=item.kategori.nama,
        judul=item.judul, sutradara=item.sutradara, tahunRilis=item.tahun_rilis, rating=item.rating,
    )


def cari_item(item_id: int, db: Session):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(404, "Tontonan tidak ditemukan")
    return item


def isi_item(item: Item, data: ItemIn, db: Session):
    kategori = db.get(Kategori, data.kategori_id)
    if kategori is None:
        raise HTTPException(422, "Kategori tidak ditemukan")
    item.kategori = kategori
    item.judul = data.judul
    item.sutradara = data.sutradara
    item.tahun_rilis = data.tahunRilis
    item.rating = data.rating
    db.add(item)
    db.commit()
    db.refresh(item)
    return hasil(item)


@router.get("/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: DB):
    return db.scalars(select(Kategori).order_by(Kategori.id)).all()


@router.get("/item", response_model=list[ItemOut])
def daftar_item(db: DB):
    return [hasil(item) for item in db.scalars(select(Item).order_by(Item.id))]


@router.get("/item/{item_id}", response_model=ItemOut)
def detail_item(item_id: int, db: DB):
    return hasil(cari_item(item_id, db))


@router.post("/item", status_code=201, response_model=ItemOut)
def tambah_item(data: ItemIn, db: DB):
    return isi_item(Item(), data, db)


@router.put("/item/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, data: ItemIn, db: DB):
    return isi_item(cari_item(item_id, db), data, db)


@router.delete("/item/{item_id}", status_code=204)
def hapus_item(item_id: int, db: DB):
    db.delete(cari_item(item_id, db))
    db.commit()
    return Response(status_code=204)
