from fastapi import FastAPI

from app.api.routes import process

# Importar la Base y el Engine
from app.database.base import Base
from app.database.connection import engine

# Importar los modelos para que SQLAlchemy los registre
from app.models.process import Process


# Crear todas las tablas que hereden de Base
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Control Procesos OSI",
    version="1.0.0"
)

app.include_router(process.router)


@app.get("/")
def home():
    return {"message": "API Procesos funcionando 🚀"}