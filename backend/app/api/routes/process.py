from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.process import (
    ProcessCreate,
    ProcessRead,
)
from app.services.process_service import (
    create_process,
    get_processes,
    get_process_by_id,
    update_process,
    delete_process,
)

router = APIRouter(
    prefix="/processes",
    tags=["Processes"],
)

@router.post("/", response_model=ProcessRead)
def create(
    data: ProcessCreate,
    db: Session = Depends(get_db),
):
    return create_process(db, data)

@router.get("/", response_model=list[ProcessRead])
def list_all(
    db: Session = Depends(get_db),
):
    return get_processes(db)

@router.get("/{process_id}", response_model=ProcessRead)
def get_one(
    process_id: int,
    db: Session = Depends(get_db),
):
    process = get_process_by_id(db, process_id)

    if not process:
        raise HTTPException(
            status_code=404,
            detail="Proceso no encontrado",
        )

    return process

@router.put("/{process_id}", response_model=ProcessRead)
def update(
    process_id: int,
    data: ProcessCreate,
    db: Session = Depends(get_db),
):
    process = update_process(db, process_id, data)

    if not process:
        raise HTTPException(
            status_code=404,
            detail="Proceso no encontrado",
        )

    return process

@router.delete("/{process_id}")
def delete(
    process_id: int,
    db: Session = Depends(get_db),
):
    deleted = delete_process(db, process_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Proceso no encontrado",
        )

    return {
        "message": "Proceso eliminado correctamente"
    }