import json
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import engine
from app.koleksi_models import Item, Kategori

file = Path(__file__).resolve().parents[1] / "uts/public/data/koleksi.json"
data = json.loads(file.read_text(encoding="utf-8"))
nama_kategori = [
    "Drama", "Aksi", "Komedi", "Misteri", "Fiksi Ilmiah", "Fantasi",
    "Musikal", "Romansa", "Petualangan", "Dokumenter",
]

with Session(engine) as db:
    kategori = {row.nama: row for row in db.scalars(select(Kategori))}
    for nama in dict.fromkeys(nama_kategori + [item["kategori"] for item in data]):
        if nama not in kategori:
            kategori[nama] = Kategori(nama=nama)
            db.add(kategori[nama])

    judul_ada = set(db.scalars(select(Item.judul)))
    for item in data:
        if item["judul"] not in judul_ada:
            db.add(Item(
                kategori=kategori[item["kategori"]], judul=item["judul"],
                sutradara=item["sutradara"], tahun_rilis=item["tahunRilis"], rating=item["rating"],
            ))
            judul_ada.add(item["judul"])
    db.commit()
