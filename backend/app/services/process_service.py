from sqlalchemy.orm import Session

from app.repositories.process_repository import ProcessRepository
from app.schemas.process import ProcessCreate


def create_process(db: Session, data: ProcessCreate):
    """
    Crear un nuevo proceso.
    """
    return ProcessRepository.create(db, data)


def get_processes(db: Session):
    """
    Obtener todos los procesos.
    """
    return ProcessRepository.get_all(db)


def get_process_by_id(db: Session, process_id: int):
    """
    Obtener un proceso por ID.
    """
    return ProcessRepository.get_by_id(db, process_id)


def update_process(
    db: Session,
    process_id: int,
    data: ProcessCreate,
):
    """
    Actualizar un proceso.
    """
    process = ProcessRepository.get_by_id(db, process_id)

    if not process:
        return None

    return ProcessRepository.update(db, process, data)


def delete_process(
    db: Session,
    process_id: int,
):
    """
    Eliminar un proceso.
    """
    process = ProcessRepository.get_by_id(db, process_id)

    if not process:
        return False

    ProcessRepository.delete(db, process)

    return True