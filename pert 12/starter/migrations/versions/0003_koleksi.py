"""Buat tabel kategori dan item koleksi tontonan."""

from alembic import op
import sqlalchemy as sa

revision = "0003"
down_revision = "0002"


def upgrade():
    op.create_table(
        "kategori",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("nama", sa.Text(), nullable=False, unique=True),
    )
    op.create_table(
        "item",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("kategori_id", sa.Integer(), sa.ForeignKey("kategori.id"), nullable=False),
        sa.Column("judul", sa.Text(), nullable=False),
        sa.Column("sutradara", sa.Text(), nullable=False),
        sa.Column("tahun_rilis", sa.Integer(), nullable=False),
        sa.Column("rating", sa.Float(), nullable=False),
        sa.CheckConstraint("btrim(judul) <> ''", name="item_judul_isi"),
        sa.CheckConstraint("tahun_rilis BETWEEN 1888 AND 2100", name="item_tahun_check"),
        sa.CheckConstraint("rating BETWEEN 0 AND 10", name="item_rating_check"),
    )


def downgrade():
    op.drop_table("item")
    op.drop_table("kategori")
