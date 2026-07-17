from sqlalchemy.orm import Session

from app.models.process import Process
from app.schemas.process import ProcessCreate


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
    def get_all(db: Session):
        return db.query(Process).all()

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