from pydantic import BaseModel, ConfigDict


class ProcessBase(BaseModel):
    tema: str
    fecha: str
    avance: str
    orfeo: str
    bandeja: str
    estado: str = "EN PROCESO"
    orden: int = 0
    estado_flujo: str = "PROCESOS"


class ProcessCreate(ProcessBase):
    pass


class ProcessUpdate(ProcessBase):
    pass


class ProcessRead(ProcessBase):
    id: int

    model_config = ConfigDict(from_attributes=True)