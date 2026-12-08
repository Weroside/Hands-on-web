from alembic import context

from app import koleksi_models, models
from app.database import Base, engine

target_metadata = Base.metadata


def include_name(name, type_, parent_names):
    # Mahasiswa dan KRS dikelola lewat schema.sql.
    return type_ != "table" or name in target_metadata.tables


if context.is_offline_mode():
    context.configure(url=engine.url, target_metadata=target_metadata, literal_binds=True)
    with context.begin_transaction():
        context.run_migrations()
else:
    with engine.connect() as connection:
        context.configure(
            connection=connection, target_metadata=target_metadata, include_name=include_name
        )
        with context.begin_transaction():
            context.run_migrations()
