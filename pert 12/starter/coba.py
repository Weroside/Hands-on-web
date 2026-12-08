import argparse

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import engine
from app.models import Matkul

parser = argparse.ArgumentParser()
parser.add_argument("aksi", nargs="?", choices=["daftar", "tambah", "tanpa-commit"], default="daftar")
aksi = parser.parse_args().aksi

with Session(engine) as db:
    if aksi != "daftar":
        kode = "IF25-22901" if aksi == "tambah" else "IF25-22902"
        matkul = db.scalar(select(Matkul.id).where(Matkul.kode == kode))
        if matkul is None:
            db.add(Matkul(kode=kode, nama="Praktik SQLAlchemy", sks=3))
            if aksi == "tambah":
                db.commit()
            else:
                db.flush()
        else:
            print(f"{kode} sudah ada.")
    else:
        kode = None

with Session(engine) as db:
    if kode:
        ada = db.scalar(select(Matkul.id).where(Matkul.kode == kode)) is not None
        print(f"{kode} di sesi baru: {'ada' if ada else 'tidak ada'}")

    hasil = db.execute(
        select(Matkul.kode, Matkul.nama, Matkul.sks).where(Matkul.sks == 3).order_by(Matkul.nama)
    )
    for kode_matkul, nama, sks in hasil:
        print(f"{kode_matkul} | {nama} | {sks} SKS")
