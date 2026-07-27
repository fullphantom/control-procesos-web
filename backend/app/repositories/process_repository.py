from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models.process import Process
from app.schemas.process import ProcessCreate
from sqlalchemy import or_, asc, desc


class ProcessRepository:
    """
    Repositorio encargado de todas las operaciones
    sobre la tabla procesos.
    """

    @staticmethod
    def create(db: Session, data: ProcessCreate):
        process = Process(**data.model_dump())

        db.add(process)
        db.commit()
        db.refresh(process)

        return process

    @staticmethod
    def get_all(
        db: Session,
        skip: int = 0,
        limit: int = 10,
        search: str | None = None,
        estado: str | None = None,
        estado_flujo: str | None = None,
        sort_by: str = "orden",
        sort_order: str = "asc",
    ):
        query = db.query(Process)

        if search:
            query = query.filter(
                or_(
                    Process.tema.ilike(f"%{search}%"),
                    Process.avance.ilike(f"%{search}%"),
                    Process.orfeo.ilike(f"%{search}%"),
                    Process.bandeja.ilike(f"%{search}%"),
                )
            )

        if estado:
            query = query.filter(Process.estado == estado)

        if estado_flujo:
            query = query.filter(
                Process.estado_flujo == estado_flujo
            )
        
        allowed_columns = {
            "id": Process.id,
            "tema": Process.tema,
            "fecha": Process.fecha,
            "estado": Process.estado,
            "orden": Process.orden,
            "bandeja": Process.bandeja,
        }

        column = allowed_columns.get(sort_by, Process.orden)

        if sort_order.lower() == "desc":
            query = query.order_by(desc(column))
        else:
            query = query.order_by(asc(column))

        return (
            query
            .offset(skip)
            .limit(limit)
            .all()
        )

    @staticmethod
    def count(
        db: Session,
        search: str | None = None,
        estado: str | None = None,
        estado_flujo: str | None = None,
    ):
        query = db.query(Process)

        if search:
            query = query.filter(
                or_(
                    Process.tema.ilike(f"%{search}%"),
                    Process.avance.ilike(f"%{search}%"),
                    Process.orfeo.ilike(f"%{search}%"),
                    Process.bandeja.ilike(f"%{search}%"),
                )
            )

        if estado:
            query = query.filter(Process.estado == estado)

        if estado_flujo:
            query = query.filter(
                Process.estado_flujo == estado_flujo
            )

        return query.count()

    @staticmethod
    def get_by_id(db: Session, process_id: int):
        return (
            db.query(Process)
            .filter(Process.id == process_id)
            .first()
        )

    @staticmethod
    def update(db: Session, process: Process, data: ProcessCreate):
        values = data.model_dump()

        for key, value in values.items():
            setattr(process, key, value)

        db.commit()
        db.refresh(process)

        return process

    @staticmethod
    def delete(db: Session, process: Process):
        db.delete(process)
        db.commit()