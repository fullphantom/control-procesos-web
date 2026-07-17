from sqlalchemy.orm import sessionmaker, Session

from app.database.connection import engine

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


def get_db():
    """
    Crea una sesión de base de datos para cada petición.
    La sesión se cierra automáticamente al finalizar.
    """
    db: Session = SessionLocal()
    try:
        yield db
    finally:
        db.close()