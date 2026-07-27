from fastapi import FastAPI

from app.api.routes import process

# Importar la Base y el Engine
from app.database.base import Base
from app.database.connection import engine

# Importar los modelos para que SQLAlchemy los registre
from app.models.process import Process

from app.exceptions.handlers import register_exception_handlers
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

# Crear todas las tablas que hereden de Base
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registrar el manejo global de excepciones
register_exception_handlers(app)

app.include_router(process.router)


@app.get("/")
def home():
    return {"message": "API Procesos funcionando 🚀"}