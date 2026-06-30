from pydantic import BaseModel
from datetime import date


class ProcessBase(BaseModel):
    tema: str
    orfeo: str
    fecha: date
    bandeja: str
    estado_flujo: str
    avance: int
    orden: int


class ProcessCreate(ProcessBase):
    pass


class Process(ProcessBase):
    id: int