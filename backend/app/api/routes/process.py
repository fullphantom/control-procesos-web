from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.schemas.response import ApiResponse
from app.schemas.pagination import Pagination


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

@router.post(
    "/",
    response_model=ApiResponse[ProcessRead],
)
def create(
    data: ProcessCreate,
    db: Session = Depends(get_db),
):
    process = create_process(db, data)

    return ApiResponse(
        success=True,
        message="Proceso creado correctamente",
        data=process,
    )

@router.get(
    "/",
    response_model=ApiResponse[Pagination[ProcessRead]],
)
def list_all(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    search: str | None = Query(None),
    estado: str | None = Query(None),
    estado_flujo: str | None = Query(None),
    db: Session = Depends(get_db),
):
    pagination = get_processes(
        db=db,
        page=page,
        size=size,
        search=search,
        estado=estado,
        estado_flujo=estado_flujo,
    )

    return ApiResponse(
        success=True,
        message="Procesos obtenidos correctamente",
        data=pagination,
    )

@router.get("/{process_id}", response_model=ApiResponse[ProcessRead],
)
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

    return ApiResponse(
        success=True,
        message="Proceso encontrado",
        data=process,
    )

@router.put(
    "/{process_id}",
    response_model=ApiResponse[ProcessRead],
)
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

    return ApiResponse(
        success=True,
        message="Proceso actualizado correctamente",
        data=process,
    )

@router.delete(
    "/{process_id}",
    response_model=ApiResponse[None],
)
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

    return ApiResponse(
        success=True,
        message="Proceso eliminado correctamente",
        data=None,
    )