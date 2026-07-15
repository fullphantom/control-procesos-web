from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class Process(Base):
    """
    Modelo de la tabla procesos.
    Equivale a la tabla 'temas' de la aplicación de escritorio.
    """

    __tablename__ = "procesos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    tema: Mapped[str] = mapped_column(String)

    fecha: Mapped[str] = mapped_column(String)

    avance: Mapped[str] = mapped_column(String)

    orfeo: Mapped[str] = mapped_column(String)

    bandeja: Mapped[str] = mapped_column(String)

    estado: Mapped[str] = mapped_column(
        String,
        default="EN PROCESO"
    )

    orden: Mapped[int] = mapped_column(
        Integer,
        default=0
    )

    estado_flujo: Mapped[str] = mapped_column(
        String,
        default="PROCESOS"
    )