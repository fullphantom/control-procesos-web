from fastapi import FastAPI
from app.api import process

app = FastAPI(
    title="Control Procesos OSI",
    version="1.0.0"
)

app.include_router(process.router)


@app.get("/")
def home():
    return {"message": "API Procesos funcionando 🚀"}