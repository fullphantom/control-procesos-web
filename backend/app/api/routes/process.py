from fastapi import APIRouter, HTTPException

from app.schemas.process import ProcessCreate
from app.services.process_service import (
    create_process,
    get_processes,
    get_process_by_id,
)

router = APIRouter()


@router.post("/")
def create(data: ProcessCreate):
    return create_process(data)


@router.get("/")
def list_all():
    return get_processes()


@router.get("/{process_id}")
def get_one(process_id: int):
    process = get_process_by_id(process_id)

    if not process:
        raise HTTPException(
            status_code=404,
            detail="Proceso no encontrado",
        )

    return process