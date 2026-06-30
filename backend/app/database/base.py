from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    """
    Clase base para todos los modelos de SQLAlchemy.
    Todas las tablas de la aplicación heredarán de esta clase.
    """
    pass