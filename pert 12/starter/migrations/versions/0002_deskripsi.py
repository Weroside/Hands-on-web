"""Tambahkan kolom deskripsi."""

from alembic import op
import sqlalchemy as sa

revision = "0002"
down_revision = "0001"


def upgrade():
    op.add_column("matkul", sa.Column("deskripsi", sa.Text(), nullable=True))


def downgrade():
    op.drop_column("matkul", "deskripsi")
