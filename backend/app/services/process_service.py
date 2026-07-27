import math

from sqlalchemy.orm import Session

from app.repositories.process_repository import ProcessRepository
from app.schemas.pagination import Pagination
from app.schemas.process import ProcessCreate, ProcessRead


def create_process(db: Session, data: ProcessCreate):
    """
    Crear un nuevo proceso.
    """
    return ProcessRepository.create(db, data)


def get_processes(
    db: Session,
    page: int = 1,
    size: int = 10,
    search: str | None = None,
    estado: str | None = None,
    estado_flujo: str | None = None,
):
    skip = (page - 1) * size

    processes = ProcessRepository.get_all(
        db=db,
        skip=skip,
        limit=size,
        search=search,
        estado=estado,
        estado_flujo=estado_flujo,
    )

    total = ProcessRepository.count(
        db=db,
        search=search,
        estado=estado,
        estado_flujo=estado_flujo,
    )

    return Pagination[ProcessRead](
        items=processes,
        total=total,
        page=page,
        size=size,
        pages=math.ceil(total / size) if total else 1,
    )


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