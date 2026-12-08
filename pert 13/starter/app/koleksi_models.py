from sqlalchemy import CheckConstraint, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base


class Kategori(Base):
    __tablename__ = "kategori"

    id: Mapped[int] = mapped_column(primary_key=True)
    nama: Mapped[str] = mapped_column(Text, unique=True)


class Item(Base):
    __tablename__ = "item"
    __table_args__ = (
        CheckConstraint("btrim(judul) <> ''", name="item_judul_isi"),
        CheckConstraint("tahun_rilis BETWEEN 1888 AND 2100", name="item_tahun_check"),
        CheckConstraint("rating BETWEEN 0 AND 10", name="item_rating_check"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    kategori_id: Mapped[int] = mapped_column(ForeignKey("kategori.id"))
    judul: Mapped[str] = mapped_column(Text)
    sutradara: Mapped[str] = mapped_column(Text)
    tahun_rilis: Mapped[int]
    rating: Mapped[float]
    kategori: Mapped[Kategori] = relationship(lazy="joined")
